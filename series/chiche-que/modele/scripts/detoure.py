import sys, numpy as np
from PIL import Image, ImageFilter
src, dst = sys.argv[1], sys.argv[2]
im = np.asarray(Image.open(src).convert('RGB')).astype(np.float32)
r,g,b = im[...,0],im[...,1],im[...,2]
# "verdeur" : g dépasse max(r,b)
gs = g - np.maximum(r,b)
# alpha : 0 si très vert, 1 si pas vert, rampe entre
a = 1 - np.clip((gs - 40) / (110 - 40), 0, 1)
# ne garder que la plus grande composante connexe opaque (enlève les îlots)
mask = a > 0.5
from collections import deque
H,W = mask.shape
lab = np.zeros((H,W), np.int32); best=(0,0); cur=0
import sys as _s; _s.setrecursionlimit(10000)
ys,xs = np.nonzero(mask)
# flood fill par BFS via PIL : plus simple -> utiliser ImageDraw.floodfill sur un masque
m = Image.fromarray((mask*255).astype(np.uint8)).copy()
from PIL import ImageDraw
# point de départ : centre bas (le buste touche le bas)
seed = None
for x in range(W//2-50, W//2+50):
    if mask[H-3, x]: seed=(x,H-3); break
ImageDraw.floodfill(m, seed, 128)
keep = np.asarray(m)==128
# dilater keep un peu pour garder le bord adouci
keepd = np.asarray(Image.fromarray((keep*255).astype(np.uint8)).filter(ImageFilter.MaxFilter(5)))>0
a = a*keepd
# dé-verdir les bords : limiter g à max(r,b)
g2 = np.where(gs>0, np.maximum(r,b), g)
out = np.dstack([r,g2,b,a*255]).clip(0,255).astype(np.uint8)
o = Image.fromarray(out,'RGBA')
bb = o.getbbox(); o = o.crop(bb)
o.save(dst); print(dst, bb)
