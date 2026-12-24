# Exporte la couverture de la saison 2 ép. 2 (vue sc22, fond neige) et celle du reel « La galette a choisi » (vue scg, fond corail)
# vers le clone de chiche-medias, chacune avec son aperçu « entière + grille 3:4 + fil 4:5 + vignette de 130 px ».
# Usage : python3 export-sc22.py <clone de chiche-medias>
from PIL import Image
import os, sys
S=os.path.dirname(os.path.abspath(__file__)); R=sys.argv[1] if len(sys.argv)>1 else '/home/user/chiche-medias'
for vue,mois,nom in [('sc22','2026-12','chiche-que-s2-ep2-couverture'),('scg','2027-01','instagram-20270102-1800-couverture')]:
    M=f'{R}/{mois}'; A=f'{R}/apercu/{mois}'; os.makedirs(M,exist_ok=True); os.makedirs(A,exist_ok=True)
    c=Image.open(f'{S}/out/{vue}.png').convert('RGB'); assert c.size==(1080,1920); c.save(f'{M}/{nom}.jpg',quality=95,subsampling=0)
    g=c.crop((0,240,1080,1680)); g2=c.crop((0,285,1080,1635)); sh=Image.new('RGB',(12+400+12+300+12+300+12,711+24),(58,48,87))
    sh.paste(c.resize((400,711),Image.LANCZOS),(12,12)); sh.paste(g.resize((300,400),Image.LANCZOS),(424,12)); sh.paste(g2.resize((300,375),Image.LANCZOS),(736,12))
    sh.paste(g.resize((130,173),Image.LANCZOS),(424,430))
    sh.save(f'{A}/{nom}-grille.jpg',quality=88)
print('ok')
