# Monte la vidéo du cadre 5 de la rubrique « Marques » : le jeu filmé (capture-cadeau.js) posé dans le téléphone du fond corail (vue sum-5 du gabarit).
# Usage : python3 compose-cadeau.py <fond sum-5.png> <dossier des images capturées> <dossier de sortie>
import sys, json, os
from PIL import Image, ImageDraw
FOND, FR, OUT = sys.argv[1:4]; os.makedirs(OUT, exist_ok=True)
X, Y, W, H, R = 280, 300, 520, 1125, 44          # l'écran du téléphone dans le fond
fond = Image.open(FOND).convert('RGB'); assert fond.size == (1080, 1920)
info = json.load(open(os.path.join(FR, 'taps.json'))); taps = info['taps']; total = info['total']
masque = Image.new('L', (W * 2, H * 2), 0); ImageDraw.Draw(masque).rounded_rectangle([0, 0, W * 2 - 1, H * 2 - 1], R * 2, fill=255); masque = masque.resize((W, H), Image.LANCZOS)
k = W / 390
for i in range(total):
    ecran = Image.open(os.path.join(FR, f'f{i:04d}.png')).convert('RGB').resize((W, H), Image.LANCZOS)
    # onde du tapotement : un point puis un anneau qui s'ouvre (12 images)
    for t in taps:
        d = i - t['frame']
        if -3 <= d < 12:
            cal = Image.new('RGBA', (W * 2, H * 2), (0, 0, 0, 0)); g = ImageDraw.Draw(cal); cx, cy = t['x'] * k * 2, t['y'] * k * 2
            if d < 0: g.ellipse([cx - 26, cy - 26, cx + 26, cy + 26], fill=(255, 253, 248, 120 + 30 * (d + 3)))
            else:
                r = 30 + d * 13; a = int(230 * (1 - d / 12)); g.ellipse([cx - r, cy - r, cx + r, cy + r], outline=(255, 253, 248, a), width=10)
                if d < 4: g.ellipse([cx - 24, cy - 24, cx + 24, cy + 24], fill=(255, 253, 248, 200 - 45 * d))
            ecran.paste(cal.resize((W, H), Image.LANCZOS), (0, 0), cal.resize((W, H), Image.LANCZOS))
    im = fond.copy(); im.paste(ecran, (X, Y), masque)
    # l'encoche du téléphone
    ImageDraw.Draw(im).rounded_rectangle([540 - 64, Y + 12, 540 + 64, Y + 40], 14, fill=(30, 22, 51))
    im.save(os.path.join(OUT, f'f{i:04d}.jpg'), quality=95)
print('ok', total)
