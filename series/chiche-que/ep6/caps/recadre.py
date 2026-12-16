# recadre les captures brutes : écran du téléphone au format 440:760 (haut de l'écran), télé au format 716:520 (haut de la télé)
import sys, glob, os
from PIL import Image
d=sys.argv[1] if len(sys.argv)>1 else '.'
for f in glob.glob(os.path.join(d,'brut-*.png')):
    im=Image.open(f); w,h=im.size; H=round(w*760/440); c=im.crop((0,0,w,min(h,H)))
    if c.height<H:  # écran plus court : on complète avec la couleur du bas de l'écran, sans étirer
        fond=Image.new(c.mode,(w,H),c.getpixel((w//2,c.height-2))); fond.paste(c,(0,0)); c=fond
    c.resize((692,1196)).save(f.replace('brut-','cap-'))
for f in glob.glob(os.path.join(d,'tele-*.png')):
    im=Image.open(f); w,h=im.size; H=round(w*520/716); im.crop((0,0,w,min(h,H))).resize((716,520)).save(f.replace('tele-','tv-'))
