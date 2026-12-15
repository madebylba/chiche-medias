# Bruitages discrets de la démo du Lutin secret (aucune musique, aucune mélodie). Usage : python3 son-lutin.py <reperes.json du montage> sfx.wav
# Les instants viennent de reperes.json (plans et tapotements) et de INDICE (seconde où le premier indice arrive, dans la vidéo).
import sys, json, os, wave, numpy as np
R = json.load(open(sys.argv[1])); P = R['plans']; TAPS = R['taps']; DUREE = R['duree']
SR=44100
sfx=np.zeros(int(DUREE*SR),np.float32); rng=np.random.default_rng(11)
def env(n,att=0.003,dec=0.08): t=np.arange(n)/SR; return np.minimum(1,t/att)*np.exp(-t/dec)
def lp(x,a):
    y=np.empty_like(x); s=0.0
    for i in range(len(x)): s+=a*(x[i]-s); y[i]=s
    return y
def place(t,son,g):
    i=max(0,int(t*SR)); j=min(len(sfx),i+len(son)); sfx[i:j]+=son[:j-i]*g
def pop(f0=900,f1=320,d=0.09):
    n=int(d*SR); t=np.arange(n)/SR; f=f1+(f0-f1)*np.exp(-t/0.02); ph=2*np.pi*np.cumsum(f)/SR
    return np.sin(ph)*env(n,0.002,d/3.5)
def whoosh(d=0.32):
    n=int(d*SR); b=rng.standard_normal(n).astype(np.float32); b=lp(b,0.08)-lp(b,0.01)
    t=np.arange(n)/n; e=np.sin(np.pi*t)**2; return b*e/(np.abs(b).max()+1e-6)
def ding(f=1318.5,d=1.1):
    n=int(d*SR); t=np.arange(n)/SR; return (np.sin(2*np.pi*f*t)+0.45*np.sin(2*np.pi*2*f*t)+0.2*np.sin(2*np.pi*3.01*f*t))*env(n,0.002,0.35)/1.6
def scintille(d=0.6,k=9):
    n=int(d*SR); o=np.zeros(n,np.float32)
    for i in range(k):
        f=2200+rng.random()*2600; m=int(0.12*SR); t=np.arange(m)/SR; s=np.sin(2*np.pi*f*t)*env(m,0.001,0.03)
        a=int(i/k*(n-m)); o[a:a+m]+=s*(0.6+0.4*rng.random())
    return o/2
def tic(f=2600):
    n=int(0.018*SR); t=np.arange(n)/SR; return np.sin(2*np.pi*f*t)*env(n,0.0005,0.004)
def secoue(d=1.3):   # la boule qu'on secoue : un froissement de neige qui retombe (bruit filtré, pas de note)
    n=int(d*SR); b=rng.standard_normal(n).astype(np.float32); b=lp(b,0.25)-lp(b,0.04)
    t=np.arange(n)/n; e=np.minimum(1,t/0.06)*np.exp(-t*3.2)*(0.7+0.3*np.sin(2*np.pi*9*t*d)**2); return b*e/(np.abs(b).max()+1e-6)
tap = lambda nom: [t for t, n in TAPS if n == nom]
# la révélation (image 0) : un scintillement et un « ding » doux
place(0.05,scintille(0.9,12),0.07); place(0.12,ding(1318.5,1.2),0.11)
# changements d'écran
for nom in ['C0','Fa']:
    if nom in P: place(P[nom]-0.12,whoosh(),0.08)
# « Secoue ! » : le geste, puis la neige
for t in tap('Ca'): place(t-0.02,pop(1100,380,0.09),0.22); place(t,tic(2200),0.14); place(t+0.03,secoue(1.4),0.16)
# le nom se dessine sous la neige, puis « Tu gâtes en secret »
if 'Cb' in P: place(P['Cb']+0.25,scintille(0.8,10),0.06)
if 'Cc' in P: place(P['Cc']+0.02,ding(1568,0.9),0.08)
# l'onglet « Mon lutin secret »
for t in tap('Cc'): place(t-0.02,pop(1000,420,0.07),0.14); place(t,tic(2400),0.10)
# le premier indice arrive : un petit « pop » de message
ti = float(os.environ.get('INDICE', P.get('Eb', 0)))
if ti: place(ti-0.02,pop(700,1250,0.11),0.20); place(ti+0.10,tic(3000),0.10)
# le suspect, puis « Valider mon suspect »
tf = tap('Fa')
if tf: place(tf[0]-0.02,pop(1100,380,0.09),0.20); place(tf[0],tic(2200),0.13)
if len(tf)>1: place(tf[1]-0.02,pop(1100,380,0.09),0.22); place(tf[1],tic(2200),0.15); place(tf[1]+0.12,whoosh(0.4),0.07)
mix=sfx/max(1.0,np.abs(sfx).max()/0.97)
o=wave.open(sys.argv[2],'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(SR); o.writeframes((mix*32767).astype(np.int16).tobytes()); o.close()
