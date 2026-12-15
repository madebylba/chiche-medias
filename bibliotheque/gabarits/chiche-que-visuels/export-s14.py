# Exporte les stories du mar. 15 déc. (cadres 1, 3, 4 de instagram-story-20261214-2030) vers le clone de chiche-medias, avec leur planche d'aperçu.
# Usage : python3 export-s14.py [1 3 4]   (par défaut les trois)
from PIL import Image
import os, shutil, sys
S=os.path.dirname(os.path.abspath(__file__)); R='/home/user/chiche-medias'; M=R+'/2026-12'; A=R+'/apercu/2026-12'
cid='instagram-story-20261214-2030'; quoi=sys.argv[1:] or ['1','3','4']
for n in quoi: shutil.copy(f'{S}/out/s14-{n}.png',f'{M}/{cid}-{n}.png')
ims=[Image.open(f'{M}/{cid}-{n}.png').convert('RGB') for n in ['1','3','4'] if os.path.exists(f'{M}/{cid}-{n}.png')]; w=400; h=int(1920*w/1080)
sh=Image.new('RGB',(w*len(ims)+12*(len(ims)+1),h+24),(58,48,87))
for i,im in enumerate(ims): sh.paste(im.resize((w,h),Image.LANCZOS),(12+(w+12)*i,12))
sh.save(f'{A}/{cid}-planche.jpg',quality=88)
print('ok',quoi)
