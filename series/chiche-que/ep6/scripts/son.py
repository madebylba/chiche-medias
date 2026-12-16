# épisode 6 : voix (prise unique du 16 déc. 2026, +2 s de silence après « Et ils tournent en rond. ») + bruitages discrets faits en code
import sys, wave, numpy as np
SR=44100; voix_wav, sortie = sys.argv[1], sys.argv[2]
DUREE=28.6; CUT=9.64; DECAL=2.0
w=wave.open(voix_wav); v=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
c=int(CUT*SR); voix=np.concatenate([v[:c], np.zeros(int(DECAL*SR),np.float32), v[c:]])
piste=np.zeros(int(DUREE*SR),np.float32); piste[:len(voix)]+=voix
sfx=np.zeros_like(piste); rng=np.random.default_rng(7)
def env(n,att=0.003,dec=0.08): t=np.arange(n)/SR; return np.minimum(1,t/att)*np.exp(-t/dec)
def lp(x,a):  # passe-bas une pôle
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
    t=np.arange(n)/n; e=np.sin(np.pi*t)**2; return b*e/ (np.abs(b).max()+1e-6)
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
def non():
    n=int(0.13*SR); t=np.arange(n)/SR; s=np.sign(np.sin(2*np.pi*190*t))*0.5*env(n,0.003,0.06); s=lp(s.astype(np.float32),0.25)
    return np.concatenate([s,np.zeros(int(0.03*SR)),s*0.9])
def boing():
    n=int(0.35*SR); t=np.arange(n)/SR; f=300+180*np.sin(2*np.pi*9*t)*np.exp(-t/0.12); return np.sin(2*np.pi*np.cumsum(f)/SR)*env(n,0.003,0.12)
def froisse(d=0.22):
    n=int(d*SR); b=rng.standard_normal(n).astype(np.float32); b=b-lp(b,0.3)
    t=np.arange(n)/n; e=(np.sin(np.pi*t)**1.5)*(0.6+0.4*np.abs(np.sin(t*40))); return b*e/(np.abs(b).max()+1e-6)
# scènes (temps vidéo)
def grelots(d=1.4):  # grelots lointains du traîneau
    n=int(d*SR); o=np.zeros(n,np.float32)
    for k in range(int(d*9)):
        a=int(k/9*SR); m=int(0.16*SR); t=np.arange(m)/SR; f=2900+(k%3)*230
        s=(np.sin(2*np.pi*f*t)+0.5*np.sin(2*np.pi*f*1.51*t))*env(m,0.001,0.04)
        if a+m<n: o[a:a+m]+=s*(0.5+0.5*rng.random())
    t=np.arange(n)/n; return lp(o,0.5)*np.sin(np.pi*t)**1.2/1.5
def grillon():  # un grillon discret (silence gêné)
    n=int(0.16*SR); t=np.arange(n)/SR; s=np.sin(2*np.pi*4300*t)*(0.5+0.5*np.sign(np.sin(2*np.pi*38*t)))*env(n,0.004,0.08); return s
def coup():  # un petit coup de pendule très doux
    n=int(0.5*SR); t=np.arange(n)/SR; return (np.sin(2*np.pi*660*t)+0.35*np.sin(2*np.pi*1320*t))*env(n,0.002,0.12)/1.3
def pas():  # un petit pas feutré sur le tapis
    n=int(0.07*SR); b=rng.standard_normal(n).astype(np.float32); b=lp(b,0.06); return b*env(n,0.004,0.02)/(np.abs(b).max()+1e-6)
def hou(f=410):  # « hou hou » très doux de la chouette (deux notes rondes)
    o=[]
    for k,(ff,d) in enumerate([(f,0.26),(f*0.92,0.38)]):
        n=int(d*SR); t=np.arange(n)/SR; e=np.sin(np.pi*np.arange(n)/n)**1.6; o.append(np.sin(2*np.pi*ff*t+0.6*np.sin(2*np.pi*5*t))*e); o.append(np.zeros(int(0.10*SR)))
    return np.concatenate(o).astype(np.float32)
for t in [3.85,6.62,8.15,11.64,17.16,18.90,20.76]: place(t-0.08,whoosh(),0.10)
place(0.20,pop(),0.14)                                                                               # la carte du sapin
place(1.45,scintille(0.5,7),0.07)                                                                    # l'anneau vide scintille
place(1.95,pop(520,200,0.12),0.16)                                                                   # le « ? »
for i,t in enumerate([6.80,7.30,7.80]): place(t,tic(2600 if i%2==0 else 1900),0.12)                  # tic-tac lent de la pendule
for i in range(6): place(8.30+i*0.21,pas(),0.10)                                                     # petits pas autour du sapin
place(9.80,boing(),0.16); place(9.82,scintille(0.7,10),0.10)                                         # tadam discret : chiche arrive
place(10.08,pop(),0.14)                                                                              # bulle
place(11.78,pop(),0.14); place(12.48,pop(520,200,0.12),0.14); place(13.22,pop(1100,380,0.11),0.10)  # téléphone, tapotement, télé
place(15.04,pop(),0.10); place(16.18,hou(),0.07); place(16.28,pop(520,200,0.12),0.10)               # l'étoile, « hou hou » d'Hulotte, le « ? »
place(15.32,tic(2600),0.09)                                                                          # le grelot des soupçons à l'écran
place(17.30,grelots(1.4),0.07)                                                                       # grelots lointains
place(18.98,scintille(0.5,8),0.07); place(19.44,ding(),0.11); place(19.46,scintille(0.8,12),0.07)   # l'étoile remonte, « ding »
place(20.80,pop(),0.12); place(22.10,pop(1300,500,0.12),0.16); place(22.64,ding(),0.10)             # fin, bouton, « ding » sur FÊTE
place(24.02,scintille(0.5,7),0.06); place(26.97,ding(1568,1.2),0.10); place(26.99,scintille(0.8,12),0.07)  # raison, logo du Kit Noël
# « Chiche ? » de chiche (voix Céline, prise validée du modèle) : 2e partie du fichier (1,25-2,15 s), calée à 10,45 s, 0,7 s après l'arrivée de chiche (bulle à 10,08 s)
if len(sys.argv)>3:
    wc=wave.open(sys.argv[3]); ch=np.frombuffer(wc.readframes(wc.getnframes()),np.int16).astype(np.float32)/32768
    a0=float(sys.argv[4]) if len(sys.argv)>4 else 1.25; a1=float(sys.argv[5]) if len(sys.argv)>5 else 2.15
    seg_=ch[int(a0*SR):int(a1*SR)]; f=np.ones_like(seg_); r=int(0.01*SR); f[:r]=np.linspace(0,1,r); f[-r:]=np.linspace(1,0,r)
    g=np.sqrt((voix[:c]**2).mean())/np.sqrt((seg_**2).mean()+1e-9)*(float(sys.argv[7]) if len(sys.argv)>7 else 0.95)
    i=int((float(sys.argv[6]) if len(sys.argv)>6 else 12.22)*SR); piste[i:i+len(seg_)]+=seg_*f*min(g,4)
mix=piste+sfx; mix/=max(1.0,np.abs(mix).max()/0.97)
o=wave.open(sortie,'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(SR); o.writeframes((mix*32767).astype(np.int16).tobytes()); o.close()
print('ok', len(mix)/SR)
