# Exporte les stories du sam. 12 déc. (cadres 1, 4, 5) et la couverture de l'ép. 3 vers le clone de chiche-medias, avec leurs planches d'aperçu.
from PIL import Image
import os, shutil
S=os.path.dirname(os.path.abspath(__file__)); R='/home/user/chiche-medias'; M=R+'/2026-12'; A=R+'/apercu/2026-12'
cid='instagram-story-20261212-2030-cq'; srcs=[]
for v,n in [('s12-1','1'),('s12-4','4'),('s12-5','5')]:
    s=f'{S}/out/{v}.png'; shutil.copy(s,f'{M}/{cid}-{n}.png'); srcs.append(s)
ims=[Image.open(s).convert('RGB') for s in srcs]; w=400; h=int(1920*w/1080)
sh=Image.new('RGB',(w*3+12*4,h+24),(58,48,87))
for i,im in enumerate(ims): sh.paste(im.resize((w,h),Image.LANCZOS),(12+(w+12)*i,12))
sh.save(f'{A}/{cid}-planche.jpg',quality=88)
c=Image.open(f'{S}/out/sc3.png').convert('RGB'); c.save(f'{M}/chiche-que-ep3-couverture.jpg',quality=95,subsampling=0)
# aperçu de la couverture telle qu'elle sera recadrée dans la grille (4:5 au centre) à côté de l'image entière
g=c.crop((0,285,1080,1635)); sh=Image.new('RGB',(400+12*3+int(1350*711/1920*1080/1350*0+400),711+24),(58,48,87))
sh.paste(c.resize((400,711),Image.LANCZOS),(12,12)); sh.paste(g.resize((400,500),Image.LANCZOS),(424,12+105))
sh.save(f'{A}/chiche-que-ep3-couverture-grille.jpg',quality=88)
print('ok')
