# Exporte la couverture du reel « Ton 31, en mystère » (vue sc26, fond nuit) vers le clone de chiche-medias,
# avec son aperçu « entière + recadrée dans la grille (3:4 puis 4:5) + vignette de 130 px ».
# Usage : python3 export-sc26.py [dossier du clone de chiche-medias]   (sans argument : aperçu seulement, dans out/)
from PIL import Image
import os, sys
S=os.path.dirname(os.path.abspath(__file__)); R=sys.argv[1] if len(sys.argv)>1 else None
c=Image.open(f'{S}/out/sc26.png').convert('RGB')
g=c.crop((0,240,1080,1680)); g2=c.crop((0,285,1080,1635)); sh=Image.new('RGB',(12+400+12+300+12+300+12,711+24),(58,48,87))
sh.paste(c.resize((400,711),Image.LANCZOS),(12,12)); sh.paste(g.resize((300,400),Image.LANCZOS),(424,12)); sh.paste(g2.resize((300,375),Image.LANCZOS),(736,12))
sh.paste(g.resize((130,173),Image.LANCZOS),(424,430))
if R:
    M=R+'/2026-12'; A=R+'/apercu/2026-12'
    c.save(f'{M}/instagram-20261226-1800-couverture.jpg',quality=95,subsampling=0)
    sh.save(f'{A}/instagram-20261226-1800-couverture-grille.jpg',quality=88)
else:
    sh.save(f'{S}/out/sc26-grille.jpg',quality=90)
print('ok')
