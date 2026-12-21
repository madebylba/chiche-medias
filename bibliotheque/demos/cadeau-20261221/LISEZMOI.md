# Vidéo « un jeu de boutique joué » : Le cadeau parfait (Meringue · studio, 21 déc. 2026)

Cadre 5 de la rubrique « Marques » des stories à la une (`2026-12/instagram-story-20261223-2030-marques-5.mp4`, 1080 × 1920, 30 images/s, 10,4 s). Sans voix, sans crédit, sans chiche ni avatar.

- `capture-cadeau.js` : une partie de https://jeux.playwithchiche.com/cadeau/?graine=1 filmée image par image (Playwright, 390 × 844 ×2, `isMobile`, horloge simulée puis figée : seul `runFor` fait avancer le jeu). Parcours : « C'est parti », « Sous un plaid », « Un thé brûlant », « Tout doux », « Merci », le cadeau qui s'ouvre, puis le résultat (Thé de Noël, « Ajouter les deux au panier ») tenu 2,8 s. Le script signale tout prix, code ou pourcentage à l'écran : aucun. `taps.json` garde les tapotements.
- `compose-cadeau.py <fond> <images> <sortie>` : pose chaque image dans l'écran du téléphone du fond corail (vue `sum-5` de `bibliotheque/gabarits/chiche-que-visuels/vues-su.js` : écran x 280 à 800, y 300 à 1 425) et dessine l'onde de chaque tapotement.
- `son-cadeau.py <sortie.wav> <taps.json>` : un « pop » par tapotement, un scintillement quand le cadeau s'ouvre, un « ding » au résultat ; `loudnorm=I=-20`. Pas de musique.
- Rendu : `ffmpeg -framerate 30 -i comp/f%04d.jpg -i sfxn.wav -c:v libx264 -pix_fmt yuv420p -crf 17 -c:a aac -b:a 192k -shortest -movflags +faststart`.

Le cadre 5 de la rubrique « Événements » (`…-evenements-5.mp4`, 11,2 s) est la démo du Sapin sans texte du 11 déc. (`2026-12/instagram-20261211-1200-cq-sans-texte.mp4`), coupée avant l'écran « Le petit plus de Maison Flocon » (code VEILLEE).
