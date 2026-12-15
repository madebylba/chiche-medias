# Compose la vidéo verticale de la démo du Lutin secret : téléphone + chiche animée (d'après compose-lettre.py, démo de la Lettre).
# Usage : python3 compose-lutin.py texte|sans <dossier de sortie>
# Variables : FRAMES (images de capture-lutin.js, 716 × 1283, avec taps.json), PLAN (plan-lutin.json), POSES, KIT, POV1 / POV2, TAILLE (corps du texte du haut).
# Plan : [nom du plan, segment, première image, nombre d'images, y0, y1, pose de chiche, coupe franche ?] ; y0 = y1 = 0 (l'écran du Lutin tient en entier).
import json, math, os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
W, H, FPS = 1080, 1920, 30
FR = os.environ.get('FRAMES'); POSES = os.environ.get('POSES', '/tmp/chiche-medias/series/chiche-que/modele/poses'); KIT = os.environ.get('KIT', '/tmp/chiche-medias/series/chiche-que/modele/kit')
avec_texte = sys.argv[1] == 'texte'
OUT = sys.argv[2]; os.makedirs(OUT, exist_ok=True)
NUIT=(30,22,51); CIEL=(42,33,69); CORAIL=(255,107,74); SOLEIL=(255,201,60); NEIGE=(251,245,236)
PLAN = json.load(open(os.environ.get('PLAN', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'plan-lutin.json'))))
taps = json.load(open(os.path.join(FR, 'taps.json')))
REMPLACE = json.load(open(os.environ['REMPLACE'])) if os.environ.get('REMPLACE') else {}
CW, CH_ = 716, 1282
SW = 540; SH = round(SW * CH_ / CW); BZ = 16
DY = int(os.environ.get('DY', '0'))   # couverture : texte et téléphone descendus (le titre reste dans le carré de la grille)
PX0 = 392; PY0 = (500 if avec_texte else 430) + DY
def rrect_mask(w, h, r):
    m = Image.new('L', (w, h), 0); ImageDraw.Draw(m).rounded_rectangle((0,0,w-1,h-1), r, fill=255); return m
screen_mask = rrect_mask(SW, SH, 52)
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
bg = np.zeros((H, W, 3), np.float32) + np.array(NUIT, np.float32)
g1 = np.exp(-(((xx-540)/700)**2 + ((yy-2050)/620)**2)); bg += g1[...,None]*(np.array(CORAIL)-np.array(NUIT))*0.38
g2 = np.exp(-(((xx-PX0-SW/2)/520)**2 + ((yy-PY0-SH/2)/700)**2)); bg += g2[...,None]*(np.array(CIEL)-np.array(NUIT))*1.2
BG = Image.fromarray(np.clip(bg,0,255).astype(np.uint8)).convert('RGBA')
body = Image.new('RGBA', (W, H), (0,0,0,0)); d = ImageDraw.Draw(body)
d.rounded_rectangle((PX0+10, PY0+30, PX0+SW+2*BZ+10, PY0+SH+2*BZ+30), 68, fill=(8,5,18,170))
body = body.filter(ImageFilter.GaussianBlur(26)); d = ImageDraw.Draw(body)
d.rounded_rectangle((PX0, PY0, PX0+SW+2*BZ, PY0+SH+2*BZ), 68, fill=(14,10,26,255), outline=(92,80,122,255), width=3)
OVER = body
if avec_texte:
    TAILLE = int(os.environ.get('TAILLE', '54'))   # la 2e ligne (« et tu soupçonnes la mauvaise personne ») fait 1 166 px en corps 66 : corps 54 pour tenir dans l'image avec 63 px de marge
    ft = ImageFont.truetype(f'{KIT}/bricolage-grotesque.woff', TAILLE)
    d = ImageDraw.Draw(OVER)
    l1, l2 = os.environ.get('POV1', 'POV : ton premier indice arrive'), os.environ.get('POV2', 'et tu soupçonnes la mauvaise personne')
    for txt, y, col in [(l1, 300 + DY, NEIGE), (l2, 374 + DY, SOLEIL)]:
        w_ = d.textlength(txt, font=ft); d.text(((W-w_)/2, y), txt, font=ft, fill=col)
ZT0, ZT1 = 290 + DY, 455 + DY   # hauteur du texte du haut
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
# plans dans la vidéo
T = 0; plans = []
for nom, seg, a, n, y0, y1, pose, *reste in PLAN: plans.append(dict(nom=nom, seg=seg, a=a, n=n, y0=y0, y1=y1, pose=pose, t0=T, coupe=bool(reste and reste[0]))); T += n
groupe = lambda nom: nom.rstrip('abc')
NTOT = T
ease = lambda u: u*u*(3-2*u)
def decal(pl, j): return pl['y0'] + (pl['y1']-pl['y0'])*ease(min(1, max(0, j/max(1, pl['n']-1))))
def plan_at(f):
    for pl in plans:
        if pl['t0'] <= f < pl['t0'] + pl['n']: return pl
    raise ValueError(f)
TAPS = []
for tp in taps:
    for pl in plans:
        j = tp['frame'] - 1 - pl['a']
        if tp['seg'] == pl['seg'] and 0 <= j < pl['n']:
            yc = tp['y']*2 - decal(pl, j)
            if 0 <= yc <= CH_: TAPS.append((pl['t0'] + j, PX0+BZ + tp['x']*2*SW/CW, PY0+BZ + yc*SW/CW, pl['nom']))
POSE_TL = []
for pl in plans:
    if isinstance(pl['pose'], str): (POSE_TL.append((pl['t0']/FPS, pl['pose'])) if not POSE_TL or POSE_TL[-1][1] != pl['pose'] else None)
    else:  # [pose avant, pose après le premier tapotement du plan]
        (POSE_TL.append((pl['t0']/FPS, pl['pose'][0])) if not POSE_TL or POSE_TL[-1][1] != pl['pose'][0] else None)
        tp = [t[0] for t in TAPS if groupe(t[3]) == groupe(pl['nom'])]
        POSE_TL.append(((tp[0]/FPS + 0.25) if tp else (pl['t0']+pl['n']/2)/FPS, pl['pose'][1]))
if POSE_TL[-1][1] == POSE_TL[0][1]: POSE_TL[0] = (-1.0, POSE_TL[0][1])
def pose_at(t):
    for t0, n in reversed(POSE_TL):
        if t >= t0: return n, t - t0
    return POSE_TL[0][1], t
json.dump({'taps':[[t[0]/FPS, t[3]] for t in TAPS], 'plans':{pl['nom']:pl['t0']/FPS for pl in plans}, 'poses':POSE_TL, 'duree':NTOT/FPS}, open(os.path.join(OUT, 'reperes.json'),'w'), ensure_ascii=False)
def screen_frame(f):
    pl = plan_at(f); j = f - pl['t0']
    nomf = f"{pl['seg']}-{pl['a'] + j:04d}"; nomf = REMPLACE.get(nomf, nomf)   # un éclat blanc d'une image (flocon tout près de la caméra 3D) est remplacé par l'image voisine
    im = Image.open(f"{FR}/{nomf}.png").convert('RGB')
    y = int(round(decal(pl, j))); l = (im.width - CW)//2
    im = im.crop((l, y, l + CW, y + CH_))
    if j < 5 and pl['t0'] > 0 and not pl['coupe']: im = Image.blend(screen_frame(pl['t0'] - 1), im, (j+1)/6)   # fondu de 5 images avec le plan précédent
    if f >= NTOT - 10 and os.environ.get('BOUCLE', '1') == '1': im = Image.blend(im, screen_frame(0), ease((f - (NTOT - 10) + 1)/10))   # les 10 dernières images rejoignent l'image 0 : la boucle ne saute pas
    return im
# Loupes : un morceau du vrai écran, agrandi par-dessus (ici la carte de l'indice, pour qu'on le lise sans effort).
# [plan, [x0, y0, x1, y1] dans la capture, largeur à l'écran, x, y, image du plan où elle apparaît]
LOUPES = json.load(open(os.environ['LOUPES'])) if os.environ.get('LOUPES') else []
def loupe(fr, f):
    pl = plan_at(f); j = f - pl['t0']
    for nom, (x0, y0, x1, y1), larg, lx, ly, deb in LOUPES:
        if nom != pl['nom'] or j < deb: continue
        u = ease(min(1.0, (j - deb + 1) / 5)); k = 0.86 + 0.14 * u
        src = Image.open(f"{FR}/{pl['seg']}-{pl['a'] + j:04d}.png").convert('RGB').crop((x0, y0, x1, y1))
        w = int(larg * k); h = int(larg * k * (y1 - y0) / (x1 - x0)); r = int(28 * k)
        cx, cy = lx + larg / 2, ly + larg * (y1 - y0) / (x1 - x0) / 2
        X, Y = int(cx - w / 2), int(cy - h / 2)
        # le cadre de la carte d'origine, sur le téléphone : on voit d'où vient l'agrandissement
        e = SW / CW; d = ImageDraw.Draw(fr, 'RGBA')
        d.rounded_rectangle((PX0+BZ + x0*e - 3, PY0+BZ + y0*e - 3, PX0+BZ + x1*e + 3, PY0+BZ + y1*e + 3), 16, outline=(255,201,60,int(210*u)), width=3)
        om = Image.new('RGBA', (w + 120, h + 120), (0,0,0,0)); ImageDraw.Draw(om).rounded_rectangle((60, 74, w + 60, h + 74), r, fill=(6,4,14,int(190*u)))
        fr.alpha_composite(om.filter(ImageFilter.GaussianBlur(22)), (X - 60, Y - 60))
        carte = src.resize((w, h), Image.LANCZOS).convert('RGBA'); carte.putalpha(rrect_mask(w, h, r).point(lambda v: int(v * u)))
        fr.alpha_composite(carte, (X, Y))
        ImageDraw.Draw(fr, 'RGBA').rounded_rectangle((X - 2, Y - 2, X + w + 1, Y + h + 1), r + 2, outline=(255,201,60,int(235*u)), width=4)
SEUL = os.environ.get('IMAGES')  # liste d'images à sortir (contrôle), sinon tout
todo = [int(x) for x in SEUL.split(',')] if SEUL else range(NTOT)
for f in todo:
    t = f / FPS
    fr = BG.copy(); d = ImageDraw.Draw(fr, 'RGBA')
    DUR = NTOT / FPS
    for x, y, r, v, ph in fl:
        u = (t / DUR + ph / 6.28) % 1.0                      # phase du flocon dans sa course (boucle exacte sur la durée)
        yy_ = (y + v * DUR * u) % H; xx_ = x + 14*math.sin(2*math.pi*2*t/DUR + ph)
        al = 110 * min(1.0, 6*u, 6*(1-u))                     # il apparaît et s'efface en douceur aux deux bouts
        if avec_texte:                                       # zone calme autour du titre (aucun flocon collé aux lettres)
            dz = min(abs(yy_ - (ZT0 - 20)), abs(yy_ - (ZT1 + 20))) if not (ZT0 - 20 <= yy_ <= ZT1 + 20) else 0
            al *= min(1.0, dz / 40) if dz else 0
        if al > 2: d.ellipse((xx_-r, yy_-r, xx_+r, yy_+r), fill=(251,245,236,int(al)))
    fr.alpha_composite(OVER); d = ImageDraw.Draw(fr, 'RGBA')
    sc = screen_frame(f).resize((SW, SH), Image.LANCZOS)
    fr.paste(sc, (PX0+BZ, PY0+BZ), screen_mask)
    ici = plan_at(f)['nom']
    for ft_, tx, ty, nomp in TAPS:
        k = f - ft_
        if groupe(nomp) != groupe(ici): continue          # l'onde ne déborde pas sur l'écran suivant
        def anneau(r, a, w):                    # anneau clair cerné de nuit : il se voit sur un bouton corail comme sur un bouton soleil
            d.ellipse((tx-r-2, ty-r-2, tx+r+2, ty+r+2), outline=(30,22,51,int(190*a)), width=w+4)
            d.ellipse((tx-r, ty-r, tx+r, ty+r), outline=(255,253,248,int(255*a)), width=w)
        if f - plan_at(f)['t0'] < 5 and not plan_at(f)['coupe'] and plan_at(f)['t0'] > 0: continue   # pas de geste dessiné pendant le fondu d'entrée du plan
        if -14 <= k < 0:                        # le doigt approche : un anneau vide qui se resserre sur le bouton, puis l'appui (2 images plus épaisses) ; rien après, l'écran a changé
            a = min(1.0, (k+14)/8); anneau(max(34, 52 + 1.5*k), a, 9 if k >= -2 else 6)
    loupe(fr, f); d = ImageDraw.Draw(fr, 'RGBA')
    n, since = pose_at(t)
    pop = 1 + 0.07*math.sin(min(since/0.28,1)*math.pi) if since < 0.28 else 1.0
    bob = 10*math.sin(2*math.pi*t/1.5); rot = 2.6*math.sin(2*math.pi*t/3.0)   # périodes qui divisent 15 s : la boucle ne saute pas
    key = (n, round(pop, 3))
    if key not in cache: cache[key] = chiche_img(n, pop)
    ci = cache[key].rotate(rot, resample=Image.BICUBIC, expand=True)
    cx = 205; base = PY0 + BZ + SH - 10
    sh = Image.new('RGBA', (300, 60), (0,0,0,0)); ImageDraw.Draw(sh).ellipse((20,10,280,50), fill=(5,3,12,120))
    sh = sh.filter(ImageFilter.GaussianBlur(10)); fr.alpha_composite(sh, (int(cx - 150), int(base + 8)))
    fr.alpha_composite(ci, (int(cx - ci.width/2), int(base - ci.height + bob)))
    if n == 'joie':
        for i in range(5):
            ph = (t*1.4 + i*0.2) % 1.0; a = math.sin(ph*math.pi)
            sx = cx + 130*math.cos(i*1.25 + 0.4) ; sy = base - CHH*0.78 + 120*math.sin(i*1.25 + 0.4) - 40*ph
            star(d, sx, sy, 10 + 12*a, (255,201,60,int(230*a)))
    fr.convert('RGB').save(f'{OUT}/f{f:04d}.jpg', quality=93)
print('images', NTOT, 'durée', NTOT/FPS)
