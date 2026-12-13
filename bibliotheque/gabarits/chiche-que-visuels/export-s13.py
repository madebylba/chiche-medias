# Exporte les stories du dim. 13 déc. (cadres 1, 4, 5) vers le clone de chiche-medias, avec leur planche d'aperçu.
from PIL import Image
import os, shutil
S=os.path.dirname(os.path.abspath(__file__)); R='/home/user/chiche-medias'; M=R+'/2026-12'; A=R+'/apercu/2026-12'
cid='instagram-story-20261213-2030-cq'; srcs=[]
for v,n in [('s13-1','1'),('s13-4','4'),('s13-5','5')]:
    s=f'{S}/out/{v}.png'; shutil.copy(s,f'{M}/{cid}-{n}.png'); srcs.append(s)
ims=[Image.open(s).convert('RGB') for s in srcs]; w=400; h=int(1920*w/1080)
sh=Image.new('RGB',(w*3+12*4,h+24),(58,48,87))
for i,im in enumerate(ims): sh.paste(im.resize((w,h),Image.LANCZOS),(12+(w+12)*i,12))
sh.save(f'{A}/{cid}-planche.jpg',quality=88)
print('ok')
