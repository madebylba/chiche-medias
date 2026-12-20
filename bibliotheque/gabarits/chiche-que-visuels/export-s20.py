# Exporte les 2 images refaites des stories du dim. 20 déc. (instagram-story-20261215-2030 : cadre 1 → …-1b.png, cadre 4, ancien 5 → …-5b.png) et la planche de la séquence (1b, étoile inchangée, 5b).
from PIL import Image
import os, shutil
S=os.path.dirname(os.path.abspath(__file__)); R='/home/user/chiche-medias'; M=R+'/2026-12'; A=R+'/apercu/2026-12'
cid='instagram-story-20261215-2030'
shutil.copy(f'{S}/out/s20-1.png',f'{M}/{cid}-1b.png'); shutil.copy(f'{S}/out/s20-4.png',f'{M}/{cid}-5b.png')
ims=[Image.open(f'{M}/{cid}-{n}.png').convert('RGB') for n in ['1b','4','5b']]; w=400; h=int(1920*w/1080)
sh=Image.new('RGB',(w*len(ims)+12*(len(ims)+1),h+24),(58,48,87))
for i,im in enumerate(ims): sh.paste(im.resize((w,h),Image.LANCZOS),(12+(w+12)*i,12))
sh.save(f'{A}/{cid}-planche-b.jpg',quality=88)
print('ok')
