# Gabarit des carrousels et des stories « Chiche que… ? » (Meringue · studio, 10 déc. 2026)

Les visuels compagnons de la série, dans le style de l'épisode 1 : pictos plats à gros contour nuit, ombre décalée, neige douce, trois fonds (neige, corail, nuit), Bricolage Grotesque et DM Sans, seulement nuit / corail / neige dans les éléments.

- `style.css` : les trois fonds (`f-neige`, `f-corail`, `f-nuit`), titres (`.t`, mot fort `.fort`), texte (`.p`), étiquette, bouton du mot-clé et sa raison, cadre de téléphone (`.tel`), mention Maison Flocon.
- `lib.js` : les pictos (carte enneigée, sapin qui s'allume, guirlande, petites personnes avec bonnet ou écharpe, bougie, tasse de chocolat, bonnet de lutin, coche, flèche) et la neige de fond (retirée seule près des textes).
- `vues.js` : les 14 vues des carrousels du jeu. 10 déc. (`m1-1` à `m1-7` neige, `m2-1` à `m2-7` corail). `stories.js` : les stories du 10 et du 11 déc. (`s10-…`, `s11-…`).
- `page.html?v=<id>` : affiche une vue ; `shoot.js` la capture (1080 × 1350, ou 1080 × 1920 pour un id qui commence par `s`). `export.py` range les fichiers finis.
- `a/` : captures réelles de la démo du Sapin (390 × 844 ×3, prises avec `chiche-agence/outils/demo-video/lib.js`) et le QR code de sapin.playwithchiche.com (testé). À ajouter à côté avant de servir le dossier : les deux polices (`bricolage-grotesque.woff`, `dm-sans.woff`), les trois logos du Kit Noël et les quatre poses de chiche (`series/chiche-que/modele/poses/chiche-*.png`).

Refaire une vue : `python3 -m http.server 8766` dans ce dossier, puis `node shoot.js out m1-3`.
Stories : rien dans les 230 px du haut ni sous 1 440 px ; `libre: [x, y, l, h]` garde la zone du sticker sans neige.

## Ajout du 12 déc. 2026 : carrousel du Lutin (`vues-m3.js`)
- `vues-m3.js` : les 7 vues `m3-1` à `m3-7` (« Ton lutin, secret jusqu'au bout », neige) et les pictos du Lutin : `cadeau`, `etiquette` (face « ? » ou dos), `papier`, `bonnetPapiers`, `sapinPot`. `export-m3.py` range les 7 JPEG et la planche.
- `a/lutin-tirage.png`, `a/lutin-indice.png`, `a/lutin-revelation.png` : captures réelles de lutin.playwithchiche.com (écran `.tel`, 358 × 642 ×3). Parcours : prénom, « Je m'inscris », liste d'envies, côté organisateur « Lancer le tirage », côté client « Secoue ! » (espace insécable dans le libellé : chercher « Secoue »), « Passer aux indices », onglet « Mon lutin secret », « Passer aux devinettes », 3 suspects, « Valider », « Lancer la révélation ». La démo est celle de Maison Flocon (pas de famille Lambert) : mention « Démo : Maison Flocon · imaginée par chiche! ». Ne pas montrer le bas de l'écran « Tu gâtes » (code RUBANSECRET).
- `page.html` : les flocons du fond ne restent plus à moins de 34 px d'un bord.
- Un cadeau corail se dessine sans ombre décalée (`ombre:'sans'`) : corail sur corail fait une forme orpheline.
