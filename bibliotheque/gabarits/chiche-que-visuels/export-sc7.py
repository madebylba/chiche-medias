# Exporte la couverture de l'ép. 7 (vue sc7, fond corail) vers le clone de chiche-medias, avec son aperçu « entière + recadrée dans la grille ».
from PIL import Image
import os
S=os.path.dirname(os.path.abspath(__file__)); R='/home/user/chiche-medias'; M=R+'/2026-12'; A=R+'/apercu/2026-12'
c=Image.open(f'{S}/out/sc7.png').convert('RGB'); c.save(f'{M}/chiche-que-ep7-couverture.jpg',quality=95,subsampling=0)
g=c.crop((0,285,1080,1635)); sh=Image.new('RGB',(400+12*3+400,711+24),(58,48,87))
sh.paste(c.resize((400,711),Image.LANCZOS),(12,12)); sh.paste(g.resize((400,500),Image.LANCZOS),(424,12+105))
sh.save(f'{A}/chiche-que-ep7-couverture-grille.jpg',quality=88)
print('ok')
