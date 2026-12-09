# ajoute un contour nuit autour du sticker et fabrique les silhouettes d'ombre
import sys, numpy as np
from PIL import Image, ImageFilter
src_dir, out_dir = sys.argv[1], sys.argv[2]
NUIT=(0x1E,0x16,0x33); CORAIL=(0xFF,0x6B,0x4A)
for i in range(1,9):
    p = Image.open(f'{src_dir}/pose{i}.png').convert('RGBA')
    pad = 16
    big = Image.new('RGBA', (p.width+2*pad, p.height+pad), (0,0,0,0)); big.paste(p,(pad,pad))
    a = big.getchannel('A')
    d = a.filter(ImageFilter.MaxFilter(13)).filter(ImageFilter.GaussianBlur(0.8))
    trait = Image.new('RGBA', big.size, NUIT+(0,)); trait.putalpha(d)
    out = Image.alpha_composite(trait, big)
    out.save(f'{out_dir}/pose{i}.png')
    for nom,c in (('nuit',NUIT),('corail',CORAIL)):
        s = Image.new('RGBA', big.size, c+(0,)); s.putalpha(d); s.save(f'{out_dir}/ombre{i}-{nom}.png')
    print(i, out.size)
