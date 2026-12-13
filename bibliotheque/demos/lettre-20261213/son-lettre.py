# Bruitages discrets de la démo de la Lettre (aucune musique, aucune mélodie). Usage : python3 son-lettre.py sfx.wav
import sys, wave, numpy as np
SR=44100; DUREE=15.0
sfx=np.zeros(int(DUREE*SR),np.float32); rng=np.random.default_rng(7)
def env(n,att=0.003,dec=0.08): t=np.arange(n)/SR; return np.minimum(1,t/att)*np.exp(-t/dec)
def lp(x,a):
    y=np.empty_like(x); s=0.0
    for i in range(len(x)): s+=a*(x[i]-s); y[i]=s
    return y
def place(t,son,g):
    i=int(t*SR); j=min(len(sfx),i+len(son)); sfx[i:j]+=son[:j-i]*g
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
def crayon(d=0.22):  # frottement court d'un trait de crayon
    n=int(d*SR); b=rng.standard_normal(n).astype(np.float32); b=b-lp(b,0.3)
    t=np.arange(n)/n; e=(np.sin(np.pi*t)**1.5)*(0.6+0.4*np.abs(np.sin(t*40))); return b*e/(np.abs(b).max()+1e-6)
def grelots(d=1.4):  # grelots lointains du traîneau (pas une mélodie : une seule hauteur qui tinte)
    n=int(d*SR); o=np.zeros(n,np.float32)
    for k in range(int(d*9)):
        a=int(k/9*SR); m=int(0.16*SR); t=np.arange(m)/SR; f=2900+(k%3)*230
        s=(np.sin(2*np.pi*f*t)+0.5*np.sin(2*np.pi*f*1.51*t))*env(m,0.001,0.04)
        if a+m<n: o[a:a+m]+=s*(0.5+0.5*rng.random())
    t=np.arange(n)/n; return lp(o,0.5)*np.sin(np.pi*t)**1.2/1.5
# plans : A 0 · B 3,0 · C 5,5 · D 8,5 · E 11,5 · le traîneau décolle 12,07
place(0.10,grelots(1.6),0.10); place(0.08,scintille(0.9,12),0.06)                 # le traîneau arrive
for t in [3.0,5.5,8.5]: place(t-0.12,whoosh(),0.09)                               # changements d'écran
for t in [5.8,6.167,6.567,6.933,7.2,7.333,7.4]: place(t,crayon(0.2),0.05)         # les traits du dessin
place(9.5-0.02,pop(1100,380,0.09),0.22); place(9.5,tic(2200),0.16)                 # « Envoyer au pôle Nord »
place(9.62,whoosh(0.5),0.10); place(9.9,scintille(0.8,10),0.06)                    # la lettre s'envole
place(12.033-0.02,pop(1100,380,0.09),0.22); place(12.033,tic(2200),0.16)           # « Avancer au 24 décembre, 21 h »
place(12.2,ding(1568,1.2),0.12); place(12.3,grelots(1.6),0.09)                     # le traîneau décolle
mix=sfx/max(1.0,np.abs(sfx).max()/0.97)
o=wave.open(sys.argv[1],'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(SR); o.writeframes((mix*32767).astype(np.int16).tobytes()); o.close()
