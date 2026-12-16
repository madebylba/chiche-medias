# Incruste l'avatar qui parle (vidéos lip-sync HeyGen Turbo sur fond vert) et 3 s du vrai jeu (carte à gratter) dans les images rendues.
# python3 scripts/incruste.py <images hybride> <images poses> <fc1.mp4> <fc2.mp4> <gratter-sans-texte.mp4>
import sys, os, subprocess, numpy as np
from PIL import Image, ImageFilter, ImageDraw
HYB, POS, FC1, FC2, JEU = sys.argv[1:6]
FPS=30; NUIT=(0x1E,0x16,0x33); CORAIL=(0xFF,0x6B,0x4A)
# fenêtres face cam (temps vidéo) : début de la vidéo lip-sync, début de l'apparition, fin
FACECAMS=[(FC1, 0.00, 0.00, 6.20), (FC2, 31.30, 31.20, 39.20)]
CX, BAS, ECH = 540, 1932, 1.04     # centre x, bas de l'image, échelle (1072 px de haut -> 1115)
CROP=(440,0,1480,1072)              # zone du buste dans la vidéo 1920 x 1072 (marge pour les mouvements de tête)

def images_video(path):
    w,h=1920,1072
    p=subprocess.run(['ffmpeg','-v','error','-i',path,'-vf',f'crop={CROP[2]-CROP[0]}:{CROP[3]-CROP[1]}:{CROP[0]}:{CROP[1]}','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True,check=True).stdout
    cw,ch=CROP[2]-CROP[0],CROP[3]-CROP[1]; n=len(p)//(cw*ch*3)
    return np.frombuffer(p,np.uint8).reshape(n,ch,cw,3)

def sticker(rgb):
    r,g,b=[rgb[...,i].astype(np.int32) for i in range(3)]
    gs=g-np.maximum(r,b)
    a=(255-np.clip((gs-40)*255//70,0,255)).astype(np.uint8)
    g2=np.where(gs>0,np.maximum(r,b),g).astype(np.uint8)
    im=Image.fromarray(np.dstack([rgb[...,0],g2,rgb[...,2],a]),'RGBA')
    W,H=int(im.width*ECH),int(im.height*ECH); im=im.resize((W,H),Image.BILINEAR)
    al=im.getchannel('A')
    d=al.resize((W//2,H//2)).filter(ImageFilter.MaxFilter(7)).resize((W,H),Image.BILINEAR).filter(ImageFilter.GaussianBlur(0.8))
    return im,d

def outback(x):
    x=min(1,max(0,x)); c1=2.2; c3=c1+1; return 1+c3*(x-1)**3+c1*(x-1)**2

for path,t_vid,t_pop,t_fin in FACECAMS:
    fr=images_video(path); nv=len(fr)
    i0,i1=int(round(t_pop*FPS)),int(round(t_fin*FPS))
    for i in range(i0,i1):
        t=i/FPS; j=min(nv-1,max(0,int((t-t_vid)*25)))
        im,d=sticker(fr[j]); W,H=im.size
        k=outback((t-t_pop)/0.35)
        if k<=0.01: continue
        base=Image.open(f'{HYB}/f{i:04d}.jpg').convert('RGBA')
        couche=Image.new('RGBA',(W+30,H+30),(0,0,0,0))
        omb=Image.new('RGBA',(W,H),CORAIL+(0,)); omb.putalpha(d); couche.alpha_composite(omb,(12,14))
        tr=Image.new('RGBA',(W,H),NUIT+(0,)); tr.putalpha(d); couche.alpha_composite(tr,(0,0))
        couche.alpha_composite(im,(0,0))
        if abs(k-1)>0.002:
            couche=couche.resize((max(1,int(couche.width*k)),max(1,int(couche.height*k))),Image.BILINEAR)
        x=int(CX-W*k/2); y=int(BAS-H*k)
        base.alpha_composite(couche,(x,y))
        base.convert('RGB').save(f'{HYB}/f{i:04d}.jpg',quality=93)
    print('face cam', path, i1-i0, 'images')

# le vrai jeu : écran du téléphone (440 x 800, coins arrondis) centré en (700, 930), de 18,65 à 21,70 s ; source 1,50 s ->
T0,T1,S0=18.65,21.70,1.50
p=subprocess.run(['ffmpeg','-v','error','-ss',str(S0),'-i',JEU,'-t',str(T1-T0+0.1),'-vf','crop=608:1105:236:428,scale=440:800,fps=30','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True,check=True).stdout
jeu=np.frombuffer(p,np.uint8).reshape(-1,800,440,3)
masque=Image.new('L',(440,800),0); ImageDraw.Draw(masque).rounded_rectangle((0,0,439,799),34,fill=255)
for dossier in (HYB,POS):
    for i in range(int(round(T0*FPS)),int(round(T1*FPS))):
        f=f'{dossier}/f{i:04d}.jpg'
        if not os.path.exists(f): continue
        t=i/FPS; j=min(len(jeu)-1,int((t-T0)*30)); op=min(1,(t-T0)/0.15)
        base=Image.open(f).convert('RGB'); ecran=Image.fromarray(jeu[j])
        m=masque.point(lambda v:int(v*op))
        base.paste(ecran,(700-220,930-400),m); base.save(f,quality=93)
print('jeu ok')
