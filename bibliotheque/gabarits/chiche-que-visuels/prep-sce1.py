# Prépare a/pose1-g.png pour la couverture sce1 : la pose 1 de l'avatar agrandie à 960 px de haut (Lanczos + légère accentuation).
# Dans la vue, l'avatar fait 950 px de haut : agrandi par le navigateur depuis 781 px, son liseré devenait mou.
from PIL import Image, ImageFilter
import os
S=os.path.dirname(os.path.abspath(__file__))
im=Image.open(f'{S}/a/pose1.png').convert('RGBA'); h=960; w=round(im.width*h/im.height)
g=im.resize((w,h),Image.LANCZOS)
r,gr,b,a=g.split(); rgb=Image.merge('RGB',(r,gr,b)).filter(ImageFilter.UnsharpMask(radius=1.4,percent=70,threshold=2))
out=Image.merge('RGBA',(*rgb.split(),a)); out.save(f'{S}/a/pose1-g.png'); print(out.size)
