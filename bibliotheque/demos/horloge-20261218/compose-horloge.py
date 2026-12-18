# Compose la vidéo verticale de la démo de L'Horloge de Minuit : téléphone + chiche animée (d'après compose-lutin.py, démo du Lutin).
# Usage : python3 compose-horloge.py texte|sans <dossier de sortie>
# Variables : FRAMES (écrans 716 × 1100 de ecrans-horloge.py ; téléphone de 600 px de large, plus grand que celui des autres démos : le texte du jeu se lit mieux), SECOUSSES (secousses.json de la capture), PLAN (plan-horloge.json), POSES, KIT, POV1 / POV2.
# Plan : [nom du plan, segment, première image, nombre d'images, pose de chiche (ou [avant, après la première secousse du plan]), fondu d'entrée ?]. Coupe franche sans le 6e champ.
# Une secousse = le téléphone tremble 14 images et des ondes partent de ses deux côtés (pas de tapotement dans ce jeu : on secoue).
import json, math, os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
W, H, FPS = 1080, 1920, 30
FR = os.environ.get('FRAMES'); POSES = os.environ.get('POSES', '/home/user/chiche-medias/series/chiche-que/modele/poses'); KIT = os.environ.get('KIT', '/home/user/chiche-medias/series/chiche-que/modele/kit')
avec_texte = sys.argv[1] == 'texte'
OUT = sys.argv[2]; os.makedirs(OUT, exist_ok=True)
NUIT=(30,22,51); CIEL=(42,33,69); CORAIL=(255,107,74); SOLEIL=(255,201,60); NEIGE=(251,245,236)
PLAN = json.load(open(os.environ.get('PLAN', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'plan-horloge.json'))))
SEC = json.load(open(os.environ['SECOUSSES']))
CW, CH_ = 716, 1100
SW = 600; SH = round(SW * CH_ / CW); BZ = 16
DY = int(os.environ.get('DY', '0'))   # couverture : texte et téléphone descendus (le titre reste dans le carré de la grille)
PX0 = 350; PY0 = (500 if avec_texte else 430) + DY
def rrect_mask(w, h, r):
    m = Image.new('L', (w, h), 0); ImageDraw.Draw(m).rounded_rectangle((0,0,w-1,h-1), r, fill=255); return m
screen_mask = rrect_mask(SW, SH, 52)
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
bg = np.zeros((H, W, 3), np.float32) + np.array(NUIT, np.float32)
g1 = np.exp(-(((xx-540)/700)**2 + ((yy-2050)/620)**2)); bg += g1[...,None]*(np.array(CORAIL)-np.array(NUIT))*0.38
g2 = np.exp(-(((xx-PX0-SW/2)/520)**2 + ((yy-PY0-SH/2)/700)**2)); bg += g2[...,None]*(np.array(CIEL)-np.array(NUIT))*1.2
BG = Image.fromarray(np.clip(bg,0,255).astype(np.uint8)).convert('RGBA')
# le téléphone (ombre + corps) sur un calque à part : il se décale à chaque secousse
MG = 80
tel = Image.new('RGBA', (SW+2*BZ+2*MG, SH+2*BZ+2*MG), (0,0,0,0)); d = ImageDraw.Draw(tel)
d.rounded_rectangle((MG+10, MG+30, MG+SW+2*BZ+10, MG+SH+2*BZ+30), 68, fill=(8,5,18,170))
tel = tel.filter(ImageFilter.GaussianBlur(26)); d = ImageDraw.Draw(tel)
d.rounded_rectangle((MG, MG, MG+SW+2*BZ, MG+SH+2*BZ), 68, fill=(14,10,26,255), outline=(92,80,122,255), width=3)
TITRE = Image.new('RGBA', (W, H), (0,0,0,0))
if avec_texte:
    l1, l2 = os.environ.get('POV1', 'POV : 23 h 59, et toute'), os.environ.get('POV2', 'la famille secoue en même temps')
    d = ImageDraw.Draw(TITRE); TAILLE = 66
    while TAILLE > 40:   # le plus grand corps (66 au plus, celui du Sapin) qui laisse 63 px de marge de chaque côté
        ft = ImageFont.truetype(f'{KIT}/bricolage-grotesque.woff', TAILLE)
        if max(d.textlength(l1, font=ft), d.textlength(l2, font=ft)) <= W - 126: break
        TAILLE -= 2
    print('corps du texte du haut', TAILLE, [round(d.textlength(t, font=ft)) for t in (l1, l2)])
    for txt, y, col in [(l1, 296 + DY, NEIGE), (l2, 296 + DY + round(TAILLE*1.36), SOLEIL)]:
        w_ = d.textlength(txt, font=ft); d.text(((W-w_)/2, y), txt, font=ft, fill=col)
ZT0, ZT1 = 290 + DY, 462 + DY   # hauteur du texte du haut
CH = {n: Image.open(f'{POSES}/chiche-{n}.png').convert('RGBA').transpose(Image.FLIP_LEFT_RIGHT) for n in ['defi','joie','pointe','surgit']}
CHH = 470
def chiche_img(n, k):
    im = CH[n]; h = int(CHH*k); w = int(im.width*h/im.height); return im.resize((w, h), Image.LANCZOS)
cache = {}
rng = np.random.default_rng(3); NF = 70
fl = [(rng.uniform(0,W), rng.uniform(0,H), rng.uniform(2,5.5), rng.uniform(25,60), rng.uniform(0,6.28)) for _ in range(NF)]
def star(d, cx, cy, r, col):
    pts = []
    for i in range(8):
        a = i*math.pi/4; rr = r if i%2==0 else r*0.32
        pts.append((cx + rr*math.sin(a), cy - rr*math.cos(a)))
    d.polygon(pts, fill=col)
T = 0; plans = []
for nom, seg, a, n, pose, *reste in PLAN: plans.append(dict(nom=nom, seg=seg, a=a, n=n, pose=pose, t0=T, fondu=bool(reste and reste[0]))); T += n
NTOT = T
def plan_at(f):
    for pl in plans:
        if pl['t0'] <= f < pl['t0'] + pl['n']: return pl
    raise ValueError(f)
# secousses -> images de la vidéo (la secousse est envoyée juste avant l'image « frame » de son segment)
SECS = []
for s in SEC:
    for pl in plans:
        j = s['frame'] - pl['a']
        if s['seg'] == pl['seg'] and 0 <= j < pl['n']: SECS.append((pl['t0'] + j, pl['nom']))
POSE_TL = []
for pl in plans:
    if isinstance(pl['pose'], str): (POSE_TL.append((pl['t0']/FPS, pl['pose'])) if not POSE_TL or POSE_TL[-1][1] != pl['pose'] else None)
    else:
        (POSE_TL.append((pl['t0']/FPS, pl['pose'][0])) if not POSE_TL or POSE_TL[-1][1] != pl['pose'][0] else None)
        sp = [t for t, n in SECS if n == pl['nom']]
        POSE_TL.append(((sp[0]/FPS + 0.03) if sp else (pl['t0']+pl['n']/2)/FPS, pl['pose'][1]))
if POSE_TL[-1][1] == POSE_TL[0][1]: POSE_TL[0] = (-1.0, POSE_TL[0][1])
def pose_at(t):
    for t0, n in reversed(POSE_TL):
        if t >= t0: return n, t - t0
    return POSE_TL[0][1], t
json.dump({'secousses':[[t/FPS, n] for t, n in SECS], 'plans':{pl['nom']:pl['t0']/FPS for pl in plans}, 'poses':POSE_TL, 'duree':NTOT/FPS}, open(os.path.join(OUT, 'reperes.json'),'w'), ensure_ascii=False)
def screen_frame(f):
    pl = plan_at(f); j = f - pl['t0']; im = Image.open(f"{FR}/{pl['seg']}-{pl['a'] + j:04d}.png").convert('RGB')
    if pl['fondu'] and j < 5 and pl['t0'] > 0: im = Image.blend(screen_frame(pl['t0'] - 1), im, (j + 1) / 6)   # fondu de 5 images avec le plan d'avant (6e champ du plan)
    return im
NS = 14
def tremble(f):   # décalage du téléphone (px) et force de l'onde, pour l'image f
    dx = dy = 0.0; ondes = []
    for fs, _ in SECS:
        k = (f - fs) % NTOT   # la secousse de la fin continue sur les premières images : la boucle ne coupe pas le geste
        if 0 <= k < NS:
            a = 1 - k/NS; dx += 20*math.sin(2*math.pi*k/4.6)*a; dy += 5*math.sin(2*math.pi*k/3.1 + 1)*a; ondes.append(k)
    return dx, dy, ondes
SEUL = os.environ.get('IMAGES')
todo = [int(x) for x in SEUL.split(',')] if SEUL else range(NTOT)
for f in todo:
    t = f / FPS
    fr = BG.copy(); d = ImageDraw.Draw(fr, 'RGBA')
    DUR = NTOT / FPS
    for x, y, r, v, ph in fl:
        u = (t / DUR + ph / 6.28) % 1.0
        yy_ = (y + v * DUR * u) % H; xx_ = x + 14*math.sin(2*math.pi*2*t/DUR + ph)
        al = 110 * min(1.0, 6*u, 6*(1-u))
        if avec_texte:
            dz = min(abs(yy_ - (ZT0 - 20)), abs(yy_ - (ZT1 + 20))) if not (ZT0 - 20 <= yy_ <= ZT1 + 20) else 0
            al *= min(1.0, dz / 40) if dz else 0
        if al > 2: d.ellipse((xx_-r, yy_-r, xx_+r, yy_+r), fill=(251,245,236,int(al)))
    dx, dy, ondes = tremble(f); ox, oy = int(round(dx)), int(round(dy))
    # ondes de la secousse, de chaque côté du téléphone, au-dessus de chiche
    for k in ondes:
        a = (1 - k/NS) ** 0.8; cy = PY0 + 300
        for i in range(3):
            r = 22 + 17*i + 0.8*k; al = int(245 * a * (1 - 0.18*i)); wd = 12 - 2*i
            for cx_, a0, a1 in [(PX0 + 6, 150, 210), (PX0 + SW + 2*BZ - 6, -30, 30)]:
                d.arc((cx_-r-2, cy-r-2, cx_+r+2, cy+r+2), a0, a1, fill=(30,22,51,int(al*0.7)), width=wd+4)
                d.arc((cx_-r, cy-r, cx_+r, cy+r), a0, a1, fill=(255,253,248,al), width=wd)
    fr.alpha_composite(tel, (PX0 - MG + ox, PY0 - MG + oy))
    fr.paste(screen_frame(f).resize((SW, SH), Image.LANCZOS), (PX0+BZ+ox, PY0+BZ+oy), screen_mask)
    fr.alpha_composite(TITRE); d = ImageDraw.Draw(fr, 'RGBA')
    n, since = pose_at(t)
    pop = 1 + 0.07*math.sin(min(since/0.28,1)*math.pi) if since < 0.28 else 1.0
    bob = 10*math.sin(2*math.pi*10*t/DUR); rot = 2.6*math.sin(2*math.pi*5*t/DUR)   # 10 et 5 cycles sur la durée : la boucle ne saute pas
    key = (n, round(pop, 3))
    if key not in cache: cache[key] = chiche_img(n, pop)
    ci = cache[key].rotate(rot, resample=Image.BICUBIC, expand=True)
    cx = 172; base = PY0 + BZ + SH - 10
    sh = Image.new('RGBA', (300, 60), (0,0,0,0)); ImageDraw.Draw(sh).ellipse((20,10,280,50), fill=(5,3,12,120))
    sh = sh.filter(ImageFilter.GaussianBlur(10)); fr.alpha_composite(sh, (int(cx - 150), int(base + 8)))
    fr.alpha_composite(ci, (int(cx - ci.width/2), int(base - ci.height + bob)))
    if n == 'joie':
        for i in (0, 2, 3, 4):   # pas l'étincelle n° 1 : elle tombait sur la bouche de chiche
            ph = (round(DUR*1.4)*t/DUR + i*0.2) % 1.0; a = math.sin(ph*math.pi)   # un nombre entier de cycles sur la durée
            sx = cx + 130*math.cos(i*1.25 + 0.4) ; sy = base - CHH*0.78 + 120*math.sin(i*1.25 + 0.4) - 40*ph
            star(d, sx, sy, 10 + 12*a, (255,201,60,int(230*a)))
    fr.convert('RGB').save(f'{OUT}/f{f:04d}.jpg', quality=93)
print('images', NTOT, 'durée', NTOT/FPS)
