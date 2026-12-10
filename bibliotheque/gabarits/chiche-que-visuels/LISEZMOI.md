# Gabarit des carrousels et des stories « Chiche que… ? » (Meringue · studio, 10 déc. 2026)

Les visuels compagnons de la série, dans le style de l'épisode 1 : pictos plats à gros contour nuit, ombre décalée, neige douce, trois fonds (neige, corail, nuit), Bricolage Grotesque et DM Sans, seulement nuit / corail / neige dans les éléments.

- `style.css` : les trois fonds (`f-neige`, `f-corail`, `f-nuit`), titres (`.t`, mot fort `.fort`), texte (`.p`), étiquette, bouton du mot-clé et sa raison, cadre de téléphone (`.tel`), mention Maison Flocon.
- `lib.js` : les pictos (carte enneigée, sapin qui s'allume, guirlande, petites personnes avec bonnet ou écharpe, bougie, tasse de chocolat, bonnet de lutin, coche, flèche) et la neige de fond (retirée seule près des textes).
- `vues.js` : les 14 vues des carrousels du jeu. 10 déc. (`m1-1` à `m1-7` neige, `m2-1` à `m2-7` corail). `stories.js` : les stories du 10 et du 11 déc. (`s10-…`, `s11-…`).
- `page.html?v=<id>` : affiche une vue ; `shoot.js` la capture (1080 × 1350, ou 1080 × 1920 pour un id qui commence par `s`). `export.py` range les fichiers finis.
- `a/` : captures réelles de la démo du Sapin (390 × 844 ×3, prises avec `chiche-agence/outils/demo-video/lib.js`) et le QR code de sapin.playwithchiche.com (testé). À ajouter à côté avant de servir le dossier : les deux polices (`bricolage-grotesque.woff`, `dm-sans.woff`), les trois logos du Kit Noël et les quatre poses de chiche (`series/chiche-que/modele/poses/chiche-*.png`).

Refaire une vue : `python3 -m http.server 8766` dans ce dossier, puis `node shoot.js out m1-3`.
Stories : rien dans les 230 px du haut ni sous 1 440 px ; `libre: [x, y, l, h]` garde la zone du sticker sans neige.
