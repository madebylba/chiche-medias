# Exporte les médias finis vers le clone de chiche-medias (JPEG pour les carrousels, PNG pour les stories) et leurs planches d'aperçu.
from PIL import Image
import os, shutil, sys
S=os.path.dirname(os.path.abspath(__file__)); R='/home/user/chiche-medias'; M=R+'/2026-12'; A=R+'/apercu/2026-12'
os.makedirs(M,exist_ok=True); os.makedirs(A,exist_ok=True)
def planche(srcs,dst,w,cols):
    ims=[Image.open(s).convert('RGB') for s in srcs]; h=int(ims[0].height*w/ims[0].width); rows=(len(ims)+cols-1)//cols
    sh=Image.new('RGB',(w*cols+12*(cols+1),h*rows+12*(rows+1)),(58,48,87))
    for i,im in enumerate(ims): sh.paste(im.resize((w,h),Image.LANCZOS),(12+(w+12)*(i%cols),12+(h+12)*(i//cols)))
    sh.save(dst,quality=88)
for tag,cid in [('m1','instagram-20261210-1530'),('m2','instagram-20261210-1900')]:
    srcs=[]
    for i in range(1,8):
        s=f'{S}/out/{tag}-{i}.png'; Image.open(s).convert('RGB').save(f'{M}/{cid}-{i}.jpg',quality=95,subsampling=0); srcs.append(s)
    planche(srcs,f'{A}/{cid}-planche.jpg',480,4)
for cid,vues in [('instagram-story-20261210-2030-cq',[('s10-1','1'),('s10-2','2'),('s10-3','3'),('s10-4a','4a'),('s10-4b','4b')]),('instagram-story-20261211-2030-cq',[('s11-1','1'),('s11-4','4'),('s11-5','5')])]:
    srcs=[]
    for v,n in vues:
        s=f'{S}/out/{v}.png'; shutil.copy(s,f'{M}/{cid}-{n}.png'); srcs.append(s)
    planche(srcs,f'{A}/{cid}-planche.jpg',400,len(vues))
print('ok')
