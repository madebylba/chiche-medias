# Bruitages discrets de la vidéo du cadeau parfait : un « pop » à chaque tapotement, un scintillement quand le cadeau s'ouvre, un « ding » au résultat. Pas de musique.
import sys, json, wave, numpy as np
SR=44100; info=json.load(open(sys.argv[2])); DUREE=info['total']/30
sfx=np.zeros(int(DUREE*SR),np.float32); rng=np.random.default_rng(7)
def env(n,att=0.003,dec=0.08): t=np.arange(n)/SR; return np.minimum(1,t/att)*np.exp(-t/dec)
def place(t,son,g):
    i=int(t*SR); j=min(len(sfx),i+len(son)); sfx[i:j]+=son[:j-i]*g
def pop(f0=900,f1=320,d=0.09):
    n=int(d*SR); t=np.arange(n)/SR; f=f1+(f0-f1)*np.exp(-t/0.02); ph=2*np.pi*np.cumsum(f)/SR
    return np.sin(ph)*env(n,0.002,d/3.5)
def tic(f=2600):
    n=int(0.018*SR); t=np.arange(n)/SR; return np.sin(2*np.pi*f*t)*env(n,0.0005,0.004)
def ding(f=1318.5,d=1.1):
    n=int(d*SR); t=np.arange(n)/SR; return (np.sin(2*np.pi*f*t)+0.45*np.sin(2*np.pi*2*f*t)+0.2*np.sin(2*np.pi*3.01*f*t))*env(n,0.002,0.35)/1.6
def scintille(d=0.6,k=9):
    n=int(d*SR); o=np.zeros(n,np.float32)
    for i in range(k):
        f=2200+rng.random()*2600; m=int(0.12*SR); t=np.arange(m)/SR; s=np.sin(2*np.pi*f*t)*env(m,0.001,0.03)
        a=int(i/k*(n-m)); o[a:a+m]+=s*(0.6+0.4*rng.random())
    return o/2
for t in info['taps']:
    x=t['frame']/30; place(x-0.02,pop(1100,380,0.09),0.22); place(x,tic(2200),0.16)
r=info['resultat']/30
place(r-0.5,scintille(0.7,12),0.09); place(r-0.02,ding(1568,1.2),0.13)
mix=sfx/max(1.0,np.abs(sfx).max()/0.97)
o=wave.open(sys.argv[1],'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(SR); o.writeframes((mix*32767).astype(np.int16).tobytes()); o.close()
