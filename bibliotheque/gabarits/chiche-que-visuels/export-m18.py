# Exporte le carrousel m18 (ven. 18 déc. 2026, 12 h, corail) vers le clone de chiche-medias : 7 JPEG et la planche d'aperçu.
from PIL import Image
import os
S=os.path.dirname(os.path.abspath(__file__)); R='/home/user/chiche-medias'; M=R+'/2026-12'; A=R+'/apercu/2026-12'
os.makedirs(M,exist_ok=True); os.makedirs(A,exist_ok=True)
cid='instagram-20261218-1200'; srcs=[]
for i in range(1,8):
    s=f'{S}/out/m18-{i}.png'; im=Image.open(s).convert('RGB'); assert im.size==(1080,1350), im.size
    im.save(f'{M}/{cid}-{i}.jpg',quality=95,subsampling=0); srcs.append(s)
w=480; ims=[Image.open(s).convert('RGB') for s in srcs]; h=int(1350*w/1080)
sh=Image.new('RGB',(w*4+12*5,h*2+12*3),(58,48,87))
for i,im in enumerate(ims): sh.paste(im.resize((w,h),Image.LANCZOS),(12+(w+12)*(i%4),12+(h+12)*(i//4)))
sh.save(f'{A}/{cid}-planche.jpg',quality=88)
print('ok')
