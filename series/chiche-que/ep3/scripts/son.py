# épisode 3 : voix (prise unique, +2 s de silence après « qui. ») + bruitages discrets faits en code
import sys, wave, numpy as np
SR=44100; voix_wav, sortie = sys.argv[1], sys.argv[2]
DUREE=29.6; CUT=9.96; DECAL=2.0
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
for t in [3.07,5.52,7.70,9.96,12.0,16.0,17.55,19.15]: place(t-0.08,whoosh(),0.10)
place(0.40,pop(),0.16); place(0.98,pop(1100,380,0.11),0.18); place(1.65,pop(520,200,0.12),0.10)   # paquet, bonnet, étoiles
for t in [3.78,4.18,4.58,4.98]: place(t,froisse(),0.07)                                              # papiers qui sortent du bonnet
for i,t in enumerate([7.82,7.88,7.94,8.0,8.06,8.12]): place(t,pop(1400,700,0.05),0.07)              # pastilles
for i in range(6): place(8.34+i*0.08,tic(2600 if i%2 else 2000),0.10)                               # une flèche, un tic
place(8.47,pop(700,240,0.12),0.16); place(8.87,pop(700,240,0.12),0.16)                              # TOUT LE MONDE / SAIT DÉJÀ
place(10.08,boing(),0.16); place(10.10,scintille(0.7,10),0.10)                                      # tadam discret : chiche arrive
place(10.42,pop(),0.14)                                                                              # bulle
place(12.10,pop(),0.14); place(12.97,pop(520,200,0.12),0.14)                                        # téléphone, tapotement « Secoue ! »
place(13.12,scintille(0.5,8),0.07); place(14.57,pop(520,200,0.12),0.12); place(14.92,ding(),0.12)  # neige, tapotement, ding de l'indice
place(17.88,ding(1568,0.9),0.12); place(17.90,scintille(0.9,14),0.08); place(18.12,boing(),0.10)    # tadam de la révélation
place(19.25,pop(),0.12); place(20.64,pop(1300,500,0.12),0.16); place(21.10,pop(),0.12)              # fin, bouton, MAQUETTE
place(22.82,scintille(0.5,7),0.06); place(27.82,ding(1568,1.2),0.10); place(27.84,scintille(0.8,12),0.07)  # raison, logo du Kit Noël
# « Chiche ? » de chiche (voix Céline, prise validée du modèle) : 2e partie du fichier (1,25-2,15 s), calée sur la bulle à 12,25 s
if len(sys.argv)>3:
    wc=wave.open(sys.argv[3]); ch=np.frombuffer(wc.readframes(wc.getnframes()),np.int16).astype(np.float32)/32768
    a0=float(sys.argv[4]) if len(sys.argv)>4 else 1.25; a1=float(sys.argv[5]) if len(sys.argv)>5 else 2.15
    seg_=ch[int(a0*SR):int(a1*SR)]; f=np.ones_like(seg_); r=int(0.01*SR); f[:r]=np.linspace(0,1,r); f[-r:]=np.linspace(1,0,r)
    g=np.sqrt((voix[:c]**2).mean())/np.sqrt((seg_**2).mean()+1e-9)*(float(sys.argv[7]) if len(sys.argv)>7 else 0.95)
    i=int((float(sys.argv[6]) if len(sys.argv)>6 else 12.22)*SR); piste[i:i+len(seg_)]+=seg_*f*min(g,4)
mix=piste+sfx; mix/=max(1.0,np.abs(mix).max()/0.97)
o=wave.open(sortie,'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(SR); o.writeframes((mix*32767).astype(np.int16).tobytes()); o.close()
print('ok', len(mix)/SR)
