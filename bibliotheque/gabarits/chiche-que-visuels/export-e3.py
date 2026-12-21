# Exporte le carrousel e3 (mer. 23 déc. 2026, 12 h 30, neige) vers le clone de chiche-medias : 5 JPEG et la planche d'aperçu.
from PIL import Image
import os
S=os.path.dirname(os.path.abspath(__file__)); R='/home/user/chiche-medias'; M=R+'/2026-12'; A=R+'/apercu/2026-12'
os.makedirs(M,exist_ok=True); os.makedirs(A,exist_ok=True)
cid='instagram-20261223-1230'; srcs=[]
for i in range(1,6):
    s=f'{S}/out/e3-{i}.png'; im=Image.open(s).convert('RGB'); assert im.size==(1080,1350), im.size
    im.save(f'{M}/{cid}-{i}.jpg',quality=95,subsampling=0); srcs.append(s)
w=480; ims=[Image.open(s).convert('RGB') for s in srcs]; h=int(1350*w/1080)
sh=Image.new('RGB',(w*5+12*6,h+24),(58,48,87))
for i,im in enumerate(ims): sh.paste(im.resize((w,h),Image.LANCZOS),(12+(w+12)*i,12))
sh.save(f'{A}/{cid}-planche.jpg',quality=88)
print('ok')
