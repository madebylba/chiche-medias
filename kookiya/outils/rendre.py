#!/usr/bin/env python3
"""Rendu des visuels Kookiya Flavors (charte Marque Permanente v2.1).

Usage : python3 rendre.py post.json dossier_sortie
post.json : {"id": "...", "format": "carrousel" | "story", "slides": [
  {"type": "ivoire" | "encre" | "photo",
   "surtitre": "SORREL · TRINITÉ-ET-TOBAGO",
   "titre": "Le Noël des *maisons ouvertes*",
   "texte": "Deux à quatre lignes, Raleway.",
   "signature": true,            (facultatif : « Ludmila » en Pinyon Script, slide finale)
   "photo": "chemin/photo.jpg"   (type photo seulement)}
]}
Sort : <id>-1.png, <id>-2.png, ... (1080x1350 en carrousel 4:5, 1080x1920 en story) et planche.png pour vérifier.

Règles de la charte appliquées ici : fond Ivoire Chaud ou Encre Tropicale, Turquoise Caribéen toujours présent,
Or Solaire en filet seulement, 3 couleurs actives au plus, jamais de blanc ni de noir pur, aucun dégradé ni ombre ;
Cormorant Garamond pour les titres (seule italique autorisée : le *mot clé*), Raleway pour le texte,
Pinyon Script pour la signature « Ludmila » seulement.
"""
import html, json, re, sys
from pathlib import Path
from playwright.sync_api import sync_playwright

ICI = Path(__file__).resolve().parent
F = (ICI / "fonts").as_uri()
CSS = """
@font-face{font-family:Corm;font-weight:500;src:url(%(F)s/cormorant-garamond-latin-500-normal.woff2)}
@font-face{font-family:Corm;font-weight:600;src:url(%(F)s/cormorant-garamond-latin-600-normal.woff2)}
@font-face{font-family:Corm;font-weight:500;font-style:italic;src:url(%(F)s/cormorant-garamond-latin-500-italic.woff2)}
@font-face{font-family:Rale;font-weight:400;src:url(%(F)s/raleway-latin-400-normal.woff2)}
@font-face{font-family:Rale;font-weight:600;src:url(%(F)s/raleway-latin-600-normal.woff2)}
@font-face{font-family:Pinyon;src:url(%(F)s/pinyon-script-latin-400-normal.woff2)}
*{box-sizing:border-box}html,body{margin:0}
.s{width:1080px;height:%(H)spx;padding:80px 92px 100px;display:flex;flex-direction:column;position:relative;overflow:hidden;font-family:Rale,sans-serif}
.ivoire{background:#FBF3E3;color:#1A2744}
.encre{background:#1A2744;color:#FBF3E3}
.photo{background:#1A2744 center/cover no-repeat;color:#FBF3E3}
.cadre{position:absolute;inset:36px;border:2px solid #D4A84B;pointer-events:none}
.top{display:flex;justify-content:space-between;align-items:baseline;font-size:30px;font-weight:600;letter-spacing:.24em;text-transform:uppercase;position:relative;z-index:1;color:#1B7A78}
.encre .top{color:#FBF3E3}
.photo .top{color:#FBF3E3}
.b{margin-top:auto;display:flex;flex-direction:column;gap:36px;position:relative;z-index:1}
.photo .b{background:#1A2744;margin:auto -92px -100px;padding:56px 92px 84px}
.filet{width:120px;height:4px;background:#D4A84B}
.encre .filet,.photo .filet{width:160px;height:6px;background:#1B7A78}
.sur{margin:0;font-weight:600;font-size:32px;letter-spacing:.26em;text-transform:uppercase;color:#1B7A78}
.encre .sur,.photo .sur{color:#D4A84B}
.t{margin:0;font-family:Corm,serif;font-weight:600;font-size:%(T)spx;line-height:1.02;letter-spacing:-.01em;text-wrap:balance}
.t em{font-style:italic;font-weight:500;color:#1B7A78}
.encre .t em,.photo .t em{color:#D4A84B}
.p{margin:0;font-size:42px;line-height:1.5;max-width:860px}
.sig{margin:6px 0 0;font-family:Pinyon,cursive;font-size:120px;line-height:1;color:#1B7A78}
.encre .sig,.photo .sig{color:#D4A84B}
"""


def titre_html(t):
    t = html.escape(t or "")
    return re.sub(r"\*(.+?)\*", r"<em>\1</em>", t)


def slide_html(s, i, n):
    typ = s.get("type", "ivoire")
    if typ not in ("ivoire", "encre", "photo"):
        typ = "ivoire"
    style = ""
    if typ == "photo" and s.get("photo"):
        style = ' style="background-image:url(%s)"' % Path(s["photo"]).resolve().as_uri()
    long_titre = len(re.sub(r"\*", "", s.get("titre", ""))) > 40
    parts = ['<div class="cadre"></div>' if typ != "photo" else "",
             '<div class="top"><span>Kookiya Flavors</span><span>%s</span></div>' % ("%d/%d" % (i, n) if n > 1 else ""),
             '<div class="b">', '<div class="filet"></div>']
    if s.get("surtitre"):
        parts.append('<p class="sur">%s</p>' % html.escape(s["surtitre"]))
    if s.get("titre"):
        parts.append('<h2 class="t">%s</h2>' % titre_html(s["titre"]))
    if s.get("texte"):
        parts.append('<p class="p">%s</p>' % html.escape(s["texte"]).replace("\n", "<br>"))
    if s.get("signature"):
        parts.append('<p class="sig">Ludmila</p>')
    parts.append("</div>")
    return '<section class="s %s"%s>%s</section>' % (typ, style, "".join(parts)), long_titre


def main():
    post = json.load(open(sys.argv[1], encoding="utf-8"))
    out = Path(sys.argv[2]); out.mkdir(parents=True, exist_ok=True)
    H = 1920 if post.get("format") == "story" else 1350
    slides = post["slides"]
    fichiers = []
    with sync_playwright() as p:
        b = p.chromium.launch(args=["--no-sandbox"])
        pg = b.new_page(viewport={"width": 1080, "height": H})
        for i, s in enumerate(slides, 1):
            corps, long_titre = slide_html(s, i, len(slides))
            css = CSS % {"F": F, "H": H, "T": 92 if long_titre else 118}
            tmp = out / "_slide.html"
            tmp.write_text("<!doctype html><html lang=fr><head><meta charset=utf-8><style>%s</style></head><body>%s</body></html>" % (css, corps), encoding="utf-8")
            pg.goto(tmp.resolve().as_uri())
            pg.evaluate("document.fonts.ready")
            pg.wait_for_timeout(200)
            debord = pg.evaluate("(()=>{const b=document.querySelector('.b'),t=document.querySelector('.top');return !!(b&&t)&&b.getBoundingClientRect().top<t.getBoundingClientRect().bottom+24})()")
            f = out / ("%s-%d.png" % (post["id"], i))
            pg.screenshot(path=str(f))
            fichiers.append(f)
            if debord:
                print("ATTENTION : texte trop long sur la slide %d (il touche le haut). Raccourcis." % i)
        b.close()
    (out / "_slide.html").unlink(missing_ok=True)
    from PIL import Image
    w, h = 360, H // 3
    pl = Image.new("RGB", (w * len(fichiers) + 10 * (len(fichiers) + 1), h + 20), (251, 243, 227))
    for k, f in enumerate(fichiers):
        pl.paste(Image.open(f).convert("RGB").resize((w, h)), (10 + k * (w + 10), 10))
    pl.save(out / "planche.png")
    print("\n".join(str(f) for f in fichiers))
    print(out / "planche.png")


if __name__ == "__main__":
    main()
