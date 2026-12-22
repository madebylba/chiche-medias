# Pose l'avatar qui parle (vidéos lip-sync HeyGen Turbo sur fond vert) sur les images rendues, scènes 1 et 10.
# python3 scripts/incruste.py <dossier des images> <fc1.mp4> <fc2.mp4> [numéro d'image à traiter seul ...]
# Détourage, contour nuit et ombre corail : comme dans s2-face-cam. En plus, l'avatar suit le cercle des transitions.
import sys, os, subprocess, numpy as np
from PIL import Image, ImageFilter, ImageDraw
IMGS, FC1, FC2 = sys.argv[1:4]; SEULES = {int(x) for x in sys.argv[4:]}
FPS = 30; NUIT = (0x1E, 0x16, 0x33); CORAIL = (0xFF, 0x6B, 0x4A)
# vidéo, son début, début de l'apparition (None : déjà là), cercle d'entrée, cercle de sortie
FACECAMS = [(FC1, 0.00, None, None, 4.10), (FC2, 95.25, 95.17, 95.15, 103.45)]
CX, BAS, ECH = 540, 1932, 1.04
CROP = (440, 0, 1480, 1072)

def images_video(path):
    x0, y0, x1, y1 = CROP; w, h = x1 - x0, y1 - y0
    p = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-vf', f'crop={w}:{h}:{x0}:{y0}', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(p, np.uint8).reshape(-1, h, w, 3)

def sticker(rgb):
    r, g, b = [rgb[..., i].astype(np.int16) for i in range(3)]
    gs = g - np.maximum(r, b)
    a = (255 - np.clip((gs.astype(np.int32) - 40) * 255 // 70, 0, 255)).astype(np.uint8)
    g2 = np.where(gs > 0, np.maximum(r, b), g).astype(np.uint8)
    im = Image.fromarray(np.dstack([rgb[..., 0], g2, rgb[..., 2], a]), 'RGBA')
    W, H = int(im.width * ECH), int(im.height * ECH); im = im.resize((W, H), Image.BILINEAR)
    d = im.getchannel('A').resize((W // 2, H // 2)).filter(ImageFilter.MaxFilter(7)).resize((W, H), Image.BILINEAR).filter(ImageFilter.GaussianBlur(0.8))
    return im, d

def outback(x):
    x = min(1, max(0, x)); c1 = 2.2; c3 = c1 + 1; return 1 + c3 * (x - 1) ** 3 + c1 * (x - 1) ** 2

def cercle(t, t0):
    u = min(1, max(0, (t - t0) / 0.24)); return 1150 * (1 - (1 - u) ** 3)

for path, t_vid, t_pop, entree, sortie in FACECAMS:
    fr = images_video(path); n = 0
    for i in range(int(np.ceil((entree or 0) * FPS)), int(np.ceil((sortie + 0.24) * FPS))):
        if SEULES and i not in SEULES: continue
        t = i / FPS; j = min(len(fr) - 1, max(0, int((t - t_vid) * 25 + 1e-6)))
        k = 1 if t_pop is None else outback((t - t_pop) / 0.35)
        if k <= 0.01: continue
        im, d = sticker(fr[j]); W, H = im.size
        couche = Image.new('RGBA', (W + 30, H + 30), (0, 0, 0, 0))
        omb = Image.new('RGBA', (W, H), CORAIL + (0,)); omb.putalpha(d); couche.alpha_composite(omb, (12, 14))
        tr = Image.new('RGBA', (W, H), NUIT + (0,)); tr.putalpha(d); couche.alpha_composite(tr, (0, 0))
        couche.alpha_composite(im, (0, 0))
        if abs(k - 1) > 0.002: couche = couche.resize((max(1, int(couche.width * k)), max(1, int(couche.height * k))), Image.BILINEAR)
        x, y = int(CX - W * k / 2), int(BAS - H * k)
        f = f'{IMGS}/f{i:04d}.jpg'; base = Image.open(f).convert('RGB')
        plein = Image.new('L', base.size, 0); plein.paste(couche.getchannel('A'), (x, y))
        if t < (entree or -1) + 0.24 or t >= sortie:   # pendant une transition en cercle : dedans à l'entrée, dehors à la sortie
            m = Image.new('L', base.size, 255 if t >= sortie else 0); r = cercle(t, sortie if t >= sortie else entree)
            ImageDraw.Draw(m).ellipse((540 - r, 960 - r, 540 + r, 960 + r), fill=0 if t >= sortie else 255)
            plein = Image.fromarray(np.minimum(np.asarray(plein), np.asarray(m)))
        dessus = Image.new('RGB', base.size); dessus.paste(couche.convert('RGB'), (x, y))
        base.paste(dessus, (0, 0), plein); base.save(f, quality=94); n += 1
    print('face cam', os.path.basename(path), n, 'images')
