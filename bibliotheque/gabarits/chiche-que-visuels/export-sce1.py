# Exporte la couverture du reel épinglé n° 1 « Je ne crée pas des jeux. » (vue sce1, fond corail) vers le clone de chiche-medias,
# avec son aperçu « entière + recadrée dans la grille (3:4 puis 4:5) ».
from PIL import Image
import os
S=os.path.dirname(os.path.abspath(__file__)); R='/home/user/chiche-medias'; M=R+'/2026-12'; A=R+'/apercu/2026-12'
c=Image.open(f'{S}/out/sce1.png').convert('RGB'); c.save(f'{M}/instagram-20261223-1800-couverture.jpg',quality=95,subsampling=0)
g=c.crop((0,240,1080,1680)); g2=c.crop((0,285,1080,1635)); sh=Image.new('RGB',(12+400+12+300+12+300+12,711+24),(58,48,87))
sh.paste(c.resize((400,711),Image.LANCZOS),(12,12)); sh.paste(g.resize((300,400),Image.LANCZOS),(424,12)); sh.paste(g2.resize((300,375),Image.LANCZOS),(736,12))
sh.paste(g.resize((130,173),Image.LANCZOS),(424,430))
sh.save(f'{A}/instagram-20261223-1800-couverture-grille.jpg',quality=88)
print('ok')
