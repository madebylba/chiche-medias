# Exporte les stories à la une (mer. 23 déc. 2026, 20 h 30) vers le clone de chiche-medias : 3 couvertures, 17 cadres PNG, 2 vidéos (si présentes à côté) et 4 planches d'aperçu.
from PIL import Image
import os, shutil, sys
S=os.path.dirname(os.path.abspath(__file__)); R='/home/user/chiche-medias'; M=R+'/2026-12'; A=R+'/apercu/2026-12'
os.makedirs(M,exist_ok=True); os.makedirs(A,exist_ok=True)
cid='instagram-story-20261223-2030'
NOMS=[('suc-marques','couv-marques'),('suc-evenements','couv-evenements'),('suc-demos','couv-demos')]
NOMS+=[(f'sum-{i}',f'marques-{i}') for i in (1,2,3,4,6)]+[(f'sue-{i}',f'evenements-{i}') for i in (1,2,3,4,6)]+[(f'sud-{i}',f'demos-{i}') for i in range(1,8)]
for src,dst in NOMS:
    im=Image.open(f'{S}/out/{src}.png').convert('RGB'); assert im.size==(1080,1920),(src,im.size); im.save(f'{M}/{cid}-{dst}.png',optimize=True)
VID=sys.argv[1] if len(sys.argv)>1 else None
if VID:
    shutil.copy(f'{VID}/marques-5.mp4',f'{M}/{cid}-marques-5.mp4'); shutil.copy(f'{VID}/evenements-5.mp4',f'{M}/{cid}-evenements-5.mp4')
def planche(lst,nom,w=360):
    h=int(1920*w/1080); sh=Image.new('RGB',(w*len(lst)+12*(len(lst)+1),h+24),(58,48,87))
    for i,x in enumerate(lst): sh.paste(Image.open(f'{S}/out/{x}.png').convert('RGB').resize((w,h),Image.LANCZOS),(12+(w+12)*i,12))
    sh.save(f'{A}/{cid}-planche-{nom}.jpg',quality=86)
planche(['suc-marques','suc-evenements','suc-demos'],'couvertures'); planche(['sum-1','sum-2','sum-3','sum-4','sum-5','sum-6'],'marques')
planche(['sue-1','sue-2','sue-3','sue-4','sue-6'],'evenements'); planche([f'sud-{i}' for i in range(1,8)],'demos')
print('ok',len(NOMS))
