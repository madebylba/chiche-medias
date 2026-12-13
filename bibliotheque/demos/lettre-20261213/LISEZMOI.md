# Vidéo de démo de la Lettre au Père Noël (Meringue · studio, 13 déc. 2026)

Sources de `2026-12/instagram-20261213-1200-cq-1.mp4` (avec le texte du haut), `-sans-texte.mp4` et `-couverture.jpg` : reel de 15 s, 1080 × 1920, 30 images/s, commande `taches/pistache-20261211-0135-d13`. Même gabarit que la démo du Sapin (`chiche-agence/outils/demo-video/`, à lire d'abord) : fond nuit, téléphone à droite, chiche à gauche.

| Fichier | Rôle |
| --- | --- |
| `capture-lettre.js` | Capture image par image de `chiche-agence/outils/demo-video/demos/lettre.html` (à lancer à côté du `lib.js` de l'outil, `REACT_DIR` = dossier de react 18.3.1). Filme 5 moments : B la lettre de Léo, C le dessin du vélo, D « Envoyer au pôle Nord », E « Avancer au 24 décembre, 21 h » et le décollage, A la fin du vol. |
| `plan-lettre.json` | Le montage : `[plan, segment, première image, nombre d'images, y0, y1, pose de chiche]`. |
| `compose-lettre.py` | La vidéo : `texte` (deux lignes du haut, `POV1` / `POV2`) ou `sans`. `IMAGES=0,45` ne sort que ces images ; `DY=40` descend le texte et le téléphone (couverture : image 48). |
| `son-lettre.py` | Bruitages discrets en code (grelots lointains, souffles, crayon, tapotements, un « ding »), puis `loudnorm=I=-16`. |

## Ce qu'il faut savoir sur cette démo
- **L'écran du jeu est `.cadre-telephone`** (358 × 698 px CSS), pas `.tel`. La barre « Avancer au 24 décembre, 21 h » est collée en bas du cadre : on filme le cadre entier (716 × 1396) et le montage recadre 716 × 1282, en haut (`y = 0`) ou en bas (`y = 114`, où se voit le bouton).
- **L'horloge de Playwright continue de tourner après `clock.install()`** : il faut `clock.pauseAt(...)`, sinon le vol du traîneau (15 s) passe en 14 images pendant les captures. Avec l'horloge figée, seul `runFor` fait avancer le jeu.
- **Le vrai ordre du jeu** : « Envoyer au pôle Nord » → « Ta lettre s'envole… » (3 s) → « Ta lettre est arrivée au pôle Nord ! » ; puis « Avancer au 24 décembre, 21 h » → « Le traîneau décolle du pôle Nord ! » (1,5 s) → « Le traîneau est en route », compte à rebours de 15 s → « Le traîneau est passé chez Léo ! ».
- **À ne jamais filmer** : l'écran « Le traîneau est passé chez Léo ! » (dessous : « Un dernier cadeau de Maison Flocon », −20 %, code MERCI20) et l'accueil côté parent (« Un cadeau de Maison Flocon »). Le script signale tout texte interdit (`INTERDIT`). L'écran « Ta lettre est arrivée au pôle Nord ! » nomme la Poste aux Lettres : on tapote « Avancer » pendant « Ta lettre s'envole… » pour l'éviter.
- **Le dessin** : « Autre chose » ouvre « Écris ou dessine ton souhait » (canvas de 300 × 120). Le vélo se trace à la souris, 2 gestes par image ; chaque début de trait est noté dans `taps.json`. Dans le montage, un trait = un petit point d'appui (une onde entière se lisait comme un cercle du dessin).
- **Le parcours filmé suit le déroulé de Pistache** : la lettre d'abord (premier souhait : un livre, pas un vélo, qui ferait doublon avec le dessin), puis « Changer mes souhaits », le dessin, la lettre avec le dessin, l'envoi.
- **Le défilement de l'écran du dessin** : le conteneur qui défile est `.po-tel`. Après « Autre chose », on le fait défiler pour que la rangée « Une poupée / Un ballon » commence en haut : rangées entières, panneau visible jusqu'à « C'est bon ».
- **Les tapotements** : un tapotement se joue entre l'image d'avant et la sienne (le jeu change d'écran dans la même image). Le montage montre un anneau clair cerné de nuit qui se resserre pendant 12 images sur le bouton (un anneau corail ne se voit pas sur le bouton corail), puis 3 images d'onde. Le bouton « Avancer » reste entier 0,8 s avant le tapotement (plans `Db`, `Dc`, `E1` recadrés en bas), puis coupe franche (`true` en 8e champ du plan).
- **La boucle** : les 10 dernières images se fondent dans l'image 0 (`BOUCLE=0` pour une image fixe comme la couverture). Le texte du haut et le téléphone sont posés après la neige : aucun flocon devant le titre.
- **La neige** : chaque flocon parcourt sa propre course en 15 s et recommence (fondu aux deux bouts), donc la boucle ne saute pas ; aucun flocon à la hauteur du titre (`ZT0`, `ZT1`). Les étincelles de chiche font 21 cycles en 15 s, et chiche ne sursaute pas à l'image 0 quand la dernière pose est la même que la première.
- **Les traits du dessin** : un petit anneau clair de 6 images au début de chaque trait (un point corail se lisait comme un moyeu de roue).
- **Seconde relecture, même grille** : 7 (anneau corail invisible sur le bouton corail, flocons collés au titre, saut de la mascotte et de la neige à la boucle), corrigés ensuite.
- **Relecture neuve, grille fixe de 10 points** : 5 sur le premier montage (ondes lues comme des cercles du dessin, bouton « Avancer » caché par la pastille, écran en double au fondu, cartes coupées, doublon du vélo, flocons sur le titre).
- Les périodes du flottement de chiche (1,5 s et 3 s) divisent 15 s : la boucle ne saute pas.
