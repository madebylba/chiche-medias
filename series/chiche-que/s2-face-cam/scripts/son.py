# voix (3 morceaux du clone + le son des deux vidéos lip-sync) + bruitages discrets faits en code
# python3 scripts/son.py <fc1.wav> <hook.wav> <milieu.wav> <fc2.wav> <sortie.wav>   (wav mono 44,1 kHz)
import sys, wave, numpy as np
SR=44100; DUREE=40.8
def lit(f): w=wave.open(f); return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
fc1,hook,mil,fc2=[lit(f) for f in sys.argv[1:5]]
piste=np.zeros(int(DUREE*SR),np.float32)
def pose(t,x,g=1.0):
    i=int(t*SR); j=min(len(piste),i+len(x)); piste[i:j]+=x[:j-i]*g
pose(0.0,fc1)                         # face cam 1 : le son de la vidéo lip-sync (même voix, synchro des lèvres)
r=hook[int(6.15*SR):]; f=np.ones_like(r); f[:int(0.02*SR)]=np.linspace(0,1,int(0.02*SR)); pose(6.15,r*f)   # « En janvier… plus de nouvelles. »
pose(9.0,mil); pose(31.30,fc2)
sfx=np.zeros_like(piste); rng=np.random.default_rng(7)
def env(n,att=0.003,dec=0.08): t=np.arange(n)/SR; return np.minimum(1,t/att)*np.exp(-t/dec)
def lp(x,a):
    y=np.empty_like(x); s=0.0
    for i in range(len(x)): s+=a*(x[i]-s); y[i]=s
    return y
def place(t,son,g):
    i=int(t*SR); j=min(len(sfx),i+len(son)); sfx[i:j]+=son[:j-i]*g
def pop(f0=900,f1=320,d=0.09):
    n=int(d*SR); t=np.arange(n)/SR; f=f1+(f0-f1)*np.exp(-t/0.02); return np.sin(2*np.pi*np.cumsum(f)/SR)*env(n,0.002,d/3.5)
def whoosh(d=0.32):
    n=int(d*SR); b=rng.standard_normal(n).astype(np.float32); b=lp(b,0.08)-lp(b,0.01); t=np.arange(n)/n; return b*np.sin(np.pi*t)**2/(np.abs(b).max()+1e-6)
def ding(f=1318.5,d=1.1):
    n=int(d*SR); t=np.arange(n)/SR; return (np.sin(2*np.pi*f*t)+0.45*np.sin(2*np.pi*2*f*t)+0.2*np.sin(2*np.pi*3.01*f*t))*env(n,0.002,0.35)/1.6
def scintille(d=0.6,k=9):
    n=int(d*SR); o=np.zeros(n,np.float32)
    for i in range(k):
        f=2200+rng.random()*2600; m=int(0.12*SR); t=np.arange(m)/SR; s=np.sin(2*np.pi*f*t)*env(m,0.001,0.03); a=int(i/k*(n-m)); o[a:a+m]+=s*(0.6+0.4*rng.random())
    return o/2
for t in [6.20,9.00,14.50,21.90,28.30,31.15,39.20]: place(t-0.08,whoosh(),0.10)
for t in [4.02,5.56,6.50,7.85,10.55,10.85,11.45,12.10,13.05,14.65,15.60,16.55,17.25,18.55,22.95,23.35,23.70,24.05,25.15,25.25,27.20,28.50,29.85,29.95,30.25,31.25]: place(t,pop(),0.14)
place(5.62,scintille(0.5,7),0.07); place(30.05,scintille(0.7,10),0.08); place(31.86,pop(1300,500,0.12),0.16)
place(39.32,ding(1568,1.2),0.10); place(39.34,scintille(0.8,12),0.07)
mix=piste+sfx; mix/=max(1.0,np.abs(mix).max()/0.97)
o=wave.open(sys.argv[5],'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(SR); o.writeframes((mix*32767).astype(np.int16).tobytes()); o.close()
print('ok', len(mix)/SR)
