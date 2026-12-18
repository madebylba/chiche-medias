# Bruitages discrets de la démo de L'Horloge de Minuit (aucune musique, aucune mélodie). Usage : python3 son-horloge.py <reperes.json du montage> sfx.wav
# Les instants viennent de reperes.json : chaque secousse = un petit choc sourd et un froissement de neige court ;
# à 0 s (la boule éclate) un scintillement et un « ding » doux ; un souffle léger au retour à la boule calme (plan B).
import sys, json, wave, numpy as np
R = json.load(open(sys.argv[1])); P = R['plans']; SEC = R['secousses']; DUREE = R['duree']
SR=44100
sfx=np.zeros(int(DUREE*SR),np.float32); rng=np.random.default_rng(18)
def env(n,att=0.003,dec=0.08): t=np.arange(n)/SR; return np.minimum(1,t/att)*np.exp(-t/dec)
def lp(x,a):
    y=np.empty_like(x); s=0.0
    for i in range(len(x)): s+=a*(x[i]-s); y[i]=s
    return y
def place(t,son,g):
    i=max(0,int(t*SR)); j=min(len(sfx),i+len(son)); sfx[i:j]+=son[:j-i]*g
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
def secoue(d=0.6):   # la boule qu'on secoue : un froissement de neige (bruit filtré, pas de note), deux allers-retours
    n=int(d*SR); b=rng.standard_normal(n).astype(np.float32); b=lp(b,0.25)-lp(b,0.04)
    t=np.arange(n)/n; e=np.minimum(1,t/0.05)*np.exp(-t*3.6)*(0.55+0.45*np.sin(2*np.pi*7*t*d)**2); return b*e/(np.abs(b).max()+1e-6)
def toc(f=420):
    n=int(0.05*SR); t=np.arange(n)/SR; return np.sin(2*np.pi*f*t)*env(n,0.001,0.012)
place(0.04,scintille(1.4,18),0.075); place(0.08,ding(1318.5,1.3),0.11)   # la vidéo s'ouvre sur la boule qui éclate (la 5e secousse est tout à la fin : la boucle l'enchaîne)
if 'B' in P: place(P['B']-0.14,whoosh(0.3),0.07)
for i,(t,nom) in enumerate(SEC):
    place(t,toc(380+30*i),0.16); place(t+0.01,secoue(0.62),0.17+0.012*i)
mix=sfx/max(1.0,np.abs(sfx).max()/0.97)
o=wave.open(sys.argv[2],'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(SR); o.writeframes((mix*32767).astype(np.int16).tobytes()); o.close()
