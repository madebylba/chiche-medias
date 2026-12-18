# Exporte les couvertures de l'ép. 9 (vue sc9, fond neige) et de la saison 2 ép. 1 (vue sc21, fond nuit) vers le clone de chiche-medias,
# chacune avec son aperçu « entière + recadrée dans la grille ».
from PIL import Image
import os
S=os.path.dirname(os.path.abspath(__file__)); R='/home/user/chiche-medias'; M=R+'/2026-12'; A=R+'/apercu/2026-12'
for vue,nom in [('sc9','chiche-que-ep9-couverture'),('sc21','chiche-que-s2-ep1-couverture')]:
    c=Image.open(f'{S}/out/{vue}.png').convert('RGB'); assert c.size==(1080,1920); c.save(f'{M}/{nom}.jpg',quality=95,subsampling=0)
    g=c.crop((0,285,1080,1635)); sh=Image.new('RGB',(400+12*3+400,711+24),(58,48,87))
    sh.paste(c.resize((400,711),Image.LANCZOS),(12,12)); sh.paste(g.resize((400,500),Image.LANCZOS),(424,12+105))
    sh.save(f'{A}/{nom}-grille.jpg',quality=88)
print('ok')
