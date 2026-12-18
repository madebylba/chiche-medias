# Fabrique les écrans 716 × 1100 du montage à partir des images de capture-horloge.js (fenêtre 780 × 1300, origine y = 140 px CSS).
# Usage : python3 ecrans-horloge.py <dossier des captures> <dossier des écrans>   (le dossier des captures contient rects.json, etats.json et mention.png)
# L'écran du téléphone est un montage de vrais morceaux de la page, sur toute sa largeur et dans leur ordre : la barre « Maison Flocon · Imaginée par chiche! »,
# la boule à neige, puis le titre « Secouez votre téléphone ! », sa phrase et la jauge « La neige monte ». On saute seulement l'étiquette
# « Black Friday · c'est l'heure » (entre la boule et le titre) et le bouton « Ouvrir ». Dès que le texte n'est plus « Secouez votre téléphone ! »
# (la surprise : −30 %, code), on ne garde que la boule : elle glisse au centre et grossit (× 1,5) en 12 images pendant que l'ancien texte s'efface ; au retour (début de P), le même mouvement à l'envers.
# Un flocon qui passe tout près de la caméra 3D fait un éclat blanc d'une image : ces images reprennent la boule de l'image d'avant.
import json, os, sys
import numpy as np
from PIL import Image
RAW, OUT = sys.argv[1], sys.argv[2]; os.makedirs(OUT, exist_ok=True)
R = json.load(open(f'{RAW}/rects.json')); E = json.load(open(f'{RAW}/etats.json'))
Y0 = R['clip']['y']; CW, CH = 716, 1100; LW = 780; K = CW / LW   # écran moins haut qu'un vrai téléphone : pas de vide sous la jauge, et le téléphone du montage peut être plus large
px = lambda v: int(round(v * 2))
hb0, hb1 = px(R['boule'][1] - Y0 - 22), px(R['boule'][1] + R['boule'][3] - Y0 + 10)          # la boule, avec un peu d'air
hb1b = px(R['boule'][1] + R['boule'][3] - Y0 - 2)
ht0, ht1 = px(R['h1'][1] - Y0 - 6), px(R['jauge'][1] + R['jauge'][3] - Y0 + 14)              # titre, phrase, jauge (sans l'étiquette ni le bouton)
assert px(R['etiquette'][1] + R['etiquette'][3] - Y0) <= ht0 and px(R['actions'][1] - Y0) >= ht1 and px(R['etiquette'][1] - Y0) >= hb1
bx = (px(R['boule'][0]), px(R['boule'][1] - Y0), px(R['boule'][0] + R['boule'][2]), px(R['boule'][1] + R['boule'][3] - Y0))
men = Image.open(f'{RAW}/mention.png').convert('RGB'); men = men.resize((CW, round(men.height * CW / men.width)), Image.LANCZOS)
YM, YJ = 66, 66 + men.height + 18          # y de la barre, y du bloc en vue « jeu »
def fondu(h, w, haut, bas):
    m = np.ones((h, w), np.float32)
    for i in range(haut): m[i, :] *= i / haut
    for i in range(bas): m[h - 1 - i, :] *= i / bas
    return m
red = lambda im: im.resize((CW, round(im.height * K)), Image.LANCZOS)
ease = lambda u: u * u * (3 - 2 * u)
ZOOM = 1.5; hauteur0 = round((hb1b - hb0) * K)
def fond(bloc, y):   # fond de l'écran : au-dessus du bloc, les couleurs de sa première ligne (colonne par colonne : aucune arête) ; dessous, la couleur des bords de sa dernière ligne, qui retombe vers la nuit en 240 px
    a = np.asarray(bloc).astype(np.float32); h0 = a[:4].mean(axis=0); nuit = np.median(h0, axis=0)
    h1 = np.zeros_like(h0) + np.median(np.concatenate([a[-4:, :90], a[-4:, -90:]], axis=1).reshape(-1, 3), axis=0)   # la couleur des deux bords de la dernière ligne (jamais celle du socle, au milieu)
    yy = np.arange(CH)[:, None, None]; bas = np.clip((yy - y - bloc.height) / 240, 0, 1)
    out = np.where(yy < y + bloc.height // 2, h0[None], h1[None] * (1 - bas) + nuit * bas)
    return Image.fromarray(np.clip(out, 0, 255).astype(np.uint8))
def ecran(im, jeu, texte=None, u=1.0, at=0.0):
    # jeu : la boule puis le texte. Sinon la boule seule, à la place u (0 = sa place de la vue « jeu », 1 = au centre, en gros plan), avec le texte donné à l'opacité at.
    haut = red(im.crop((0, hb0, LW, hb1 if jeu else hb1b)))
    if jeu:
        bas = red(im.crop((0, ht0, LW, ht1))); R_ = 18   # le texte recouvre les 18 dernières lignes du bloc de la boule, en fondu : pas de couture là où l'étiquette est sautée
        bloc = Image.new('RGB', (CW, haut.height + bas.height - R_)); bloc.paste(haut, (0, 0)); bloc.paste(bas, (0, haut.height - R_), Image.fromarray((fondu(bas.height, CW, R_, 1) * 255).astype(np.uint8)))
        base = fond(bloc, YJ); base.paste(bloc, (0, YJ), Image.fromarray((fondu(bloc.height, CW, 2, 26) * 255).astype(np.uint8)))
    else:
        z = 1 + (ZOOM - 1) * ease(u)   # la boule grossit en glissant au centre : gros plan assumé (les côtés de son cadre sortent de l'écran)
        h0 = haut.height
        if z > 1.001: g = haut.resize((round(CW * z), round(haut.height * z)), Image.LANCZOS); l = (g.width - CW) // 2; haut = g.crop((l, 0, l + CW, g.height))
        yc = YJ + (CH - YJ - 40 - round(hauteur0 * ZOOM)) // 2; y = round(YJ + (yc - YJ) * ease(u)); base = fond(haut, y)
        if texte is not None and at > 0.01:
            bas = red(texte.crop((0, ht0, LW, ht1))); base.paste(bas, (0, y + haut.height - 18), Image.fromarray((fondu(bas.height, CW, 18, 26) * 255 * at).astype(np.uint8)))
        base.paste(haut, (0, y), Image.fromarray((fondu(haut.height, CW, 2, round(20 + 50 * ease(u))) * 255).astype(np.uint8)))   # en gros plan, le bas du socle se fond dans la nuit (le rendu 3D s'arrête net sous lui)
    base.paste(men, (0, YM), Image.fromarray((fondu(men.height, CW, 10, 16) * 255).astype(np.uint8)))
    return base
RETOUR = 10   # au retour à la boule calme (début du segment P), le gros plan se défait en 10 images pendant que le texte revient : pas de fondu entre deux boules
n = 0; eclats = []
for seg, liste in E.items():
    ims = [f'{RAW}/{seg}-{i:04d}.png' for i in range(len(liste))]
    v = np.array([(np.asarray(Image.open(f).convert('L').crop(bx)) > 225).sum() for f in ims]).astype(np.float32)
    med = np.array([np.median(v[max(0, i - 6):i + 7]) for i in range(len(v))]); eclat = v > med * 1.35 + 1500
    jeux = [e['classe'] == 'hm-moment' and e['h1'].startswith('Secouez') for e in liste]
    r0 = jeux.index(False) if False in jeux else None; bon = None; dernier_jeu = None
    for i, e in enumerate(liste):
        if not eclat[i] or bon is None: bon = i
        else: eclats.append(f'{seg}-{i:04d}')
        im = Image.open(ims[bon]).convert('RGB')
        if jeux[i]:
            for mot in ['black', '9 h', '%', 'code', 'flocon30']: assert mot not in (e['h1'] + ' ' + e['chapeau']).lower(), (seg, i, e)
            dernier_jeu = im
        if seg == 'P' and i < RETOUR: v = (i + 1) / (RETOUR + 1); sortie = ecran(im, False, im, 1 - ease(v), v)
        elif jeux[i]: sortie = ecran(im, True)
        else: u = min(1.0, (i - r0 + 1) / 12); sortie = ecran(im, False, dernier_jeu, u, max(0.0, 1 - 4 * u))
        sortie.save(f'{OUT}/{seg}-{i:04d}.png'); n += 1
json.dump(eclats, open(f'{OUT}/eclats-remplaces.json', 'w'))
print('écrans', n, '· éclats blancs remplacés :', eclats)
