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

## Ajout du 12 déc. 2026 (passage de 11 h 35) : stories du sam. 12 et couverture de l'ép. 3 (`vues-s12.js`)
- `vues-s12.js` : les stories `s12-1` (neige), `s12-4` (nuit, zone du lien y 1 016 à 1 186), `s12-5` (neige, zone du sondage y 560 à 1 010) et **la couverture d'épisode `sc3`** (1080 × 1920, fond corail), sur le gabarit de la couverture de l'ép. 1 : pastille « ÉPISODE N » au-dessus du carré de la grille (y 296 à 394), titre sur 3 lignes entre y 490 et 820, ligne de la série à y 986, bulle « Chiche ? », avatar (pose 1) en bas à gauche, chiche (défi) en bas à droite. Pour un autre épisode : copier `sc3`, changer le numéro, le titre et le fond (`f:'nuit'`, `'corail'` ou `'neige'`). Sur corail, les mots forts sont en neige avec une ombre décalée nuit (sinon ils se lisent mal en vignette).
- À ajouter dans `a/` avant de servir : les 8 poses de l'avatar (`series/chiche-que/modele/poses/pose1.png` à `pose8.png`).
- **Correctif de `page.html`** : `libre: [x, y, l, h]` n'était pas lu (la boucle parcourait les 4 nombres) : les flocons restaient dans la zone du sticker. Corrigé : `libre` accepte une zone ou une liste de zones. Les stories du 10 et du 11 déc. avaient donc quelques flocons dans leur zone libre.
- `export-s12.py` range les 3 PNG, la couverture en JPEG et les deux planches.

## Ajout du 12 déc. 2026 (après-midi) : couverture de l'ép. 2 (`vues-sc2.js`)
- `sc2` : couverture de « Chiche que tes invités se parlent avant le dessert ? », fond nuit (le `fondGrille` de la fiche), copie de `sc3` avec les réglages de l'ép. 1 sur nuit : pastille corail à ombre neige, mots forts en corail sans ombre, bulle « Chiche ? » à ombre corail, lueurs corail douces derrière les personnages. Titre à 104 px (la 1re ligne est plus longue que celle de l'ép. 3).
- La commande `taches/pistache-20261210-0135-c2` n'avait jamais été fabriquée ; faite à la demande de Ludmila le 12 déc. Fichier : `2026-12/chiche-que-ep2-couverture.jpg`, aperçu grille dans `apercu/2026-12/`.

## Ajout du 12 déc. 2026 (passage de 20 h 35) : couverture de l'ép. 4 (`vues-sc4.js`)
- `sc4` : couverture de « Chiche que tes enfants y croient encore cette année ? », **première couverture sur fond neige** (la commande de Pistache et `fondCouverture` de la fiche disent neige ; `fondGrille` disait nuit, mais la démo de 12 h le même jour est sur nuit). Copie de `sc2` avec les réglages du neige : texte nuit, pastille corail à texte et ombre nuit, bulle blanche à ombre corail, titre à 98 px (la 1re ligne est la plus longue des quatre épisodes : marges de 78 px).
- **Sur neige, les mots forts en corail ont une ombre décalée nuit** (`text-shadow:4px 5px 0`), comme les mots forts de `sc3` : sans elle, le corail sur crème ne se lit pas en vignette (contraste d'environ 2,6).
- **Le décor du fond neige est propre à la vue** : les petits anneaux gris de `fondNeige('neige')` font « bulles » sur une couverture et disparaissent en vignette. Ils sont masqués (`#neige .fl{display:none}`) et remplacés par `decorSc4()` : 6 éclats à 4 branches (36 px au plus) et 11 points pleins en corail, 4 points nuit à 25 %, posés à la main loin des textes ; un halo corail très doux derrière le titre (revenu au neige avant les bords). Pas plus de motifs : au-delà, la vue fait « confettis » à côté de `sc2` et `sc3`.
- Relecture neuve à la grille fixe de 8 points : 6,5 sur la première version (décor, mots corail, fond plat), 8 après correction, puis décor allégé et halo resserré comme demandé.
- `export-sc4.py` range `2026-12/chiche-que-ep4-couverture.jpg` et l'aperçu grille dans `apercu/2026-12/`.

## Ajout du 13 déc. 2026 (passage de 7 h 35) : couverture de l'ép. 5 (`vues-sc5.js`)
- `sc5` : couverture de « Chiche que personne ne trouve le coupable avant minuit ? », fond corail (`fondGrille` de la fiche ; l'ép. 4 est sur neige, la grille alterne). Copie de `sc3` : pastille neige à ombre nuit, texte nuit, bulle neige à ombre nuit, titre à 100 px.
- **Un seul groupe de mots forts sur corail** (« le coupable », en neige avec ombre décalée nuit et un interlettrage de .012em). La première version en avait deux (« le coupable », « avant minuit ») : plus de la moitié du titre en clair, les mots forts ne ressortaient plus en vignette et l'ombre empâtait « minuit » (relecture neuve : 7 sur ce point). Règle à garder : sur corail, 2 ou 3 mots clairs au plus.
- `libre:[[0,470,1080,370]]` : aucun flocon à la hauteur du titre (un point isolé à gauche de « Chiche » se lisait comme une puce).
- `export-sc5.py` range `2026-12/chiche-que-ep5-couverture.jpg` et l'aperçu grille dans `apercu/2026-12/`.

## Ajout du 13 déc. 2026 (passage de 15 h 35) : stories du dim. 13 (`vues-s13.js`)
- `s13-1` (neige, rappel de la question de la veille, chiche joie et le paquet « ? »), `s13-4` (nuit, vraie capture du tirage du Lutin, zone du lien y 1 304 à 1 480), `s13-5` (neige, zone du sondage y 556 à 1 010, chiche qui pointe). Zones sûres de la commande : rien d'important au-dessus de 250 px ni sous 1 580 px.
- **La capture en story se recadre et s'agrandit** : `a/lutin-tirage.png` à 1,5× (image de 537 px de large dans un écran de 450 px, `margin-top:-186px`), resserrée sur la boule et « Tu gâtes en secret · Margaux ». À 1,26× (écran entier), les textes du jeu faisaient 17 px : illisibles sur un téléphone (relecture neuve).
- **La mention de la démo en story** : 31 px sur deux lignes, sans cartouche pointillé (« Démo créée pour Maison Flocon, / une marque imaginée par chiche! »). À 25 px dans le cartouche, elle était trop petite.
- Un petit cadeau à côté d'un grand : fond nuit, ruban corail, ombre corail (un cadeau corail sans ombre faisait dépareillé à côté d'un cadeau à ombre décalée).
- `libre` prend ici deux zones au cadre 5 (le sondage et la hauteur du titre : un flocon restait à 38 px du « D »).
- `export-s13.py` range les 3 PNG et la planche.

## Ajout du 14 déc. 2026 (passage de 7 h 35) : couverture de l'ép. 6 (`vues-sc6.js`)
- `sc6` : couverture de « Chiche que les enfants retrouvent l'étoile avant l'arrivée du Père Noël ? », fond corail (tableau `grille` de la ligne éditoriale et commande c6 ; le `fondGrille` de la fiche, nuit, vaut pour la vidéo). Copie de `sc5`.
- **Titre sur 4 lignes** (13 mots, le plus long de la saison) : corps 94 px, `margin-top:82px`, le titre va de y 476 à 860 ; la pastille, la ligne de la série (y 986), la bulle et les personnages ne bougent pas. Ne pas descendre sous 94 px : en vignette de 270 px, le titre se lit encore, pas en dessous.
- Un seul groupe de mots forts (« l'étoile », neige à ombre décalée nuit), comme `sc5`.
- `libre:[[0,450,1080,520]]` : aucun flocon entre la pastille et la ligne de la série (deux points restaient sous le titre).
- Faite avant la vidéo et avant la validation du script (filet de sécurité : épisode du lendemain sans couverture) ; le titre est celui de la saison validée le 8 déc.
- Relecture neuve : 8 au plus bas (lisibilité en vignette, finition), rien à refaire.
- `export-sc6.py` range `2026-12/chiche-que-ep6-couverture.jpg` et l'aperçu grille dans `apercu/2026-12/`.

## Ajout du 15 déc. 2026 (passage de 7 h 35) : stories du mar. 15 (`vues-s14.js`)
- `s14-1` (corail, « À ton réveillon, qui ferait le meilleur voleur de cadeau ? », chiche défi et le paquet « ? »), `s14-3` (nuit, vraie capture du Chalet des secrets, zone du lien y 1 334 à 1 510), `s14-4` (corail, « Et le 24 ? », zone du sondage y 556 à 1 010, sapin, deux paquets, chiche qui pointe). Contenu `instagram-story-20261214-2030` (séquence recalée d'un jour). Zones sûres de la commande : 250 px en haut, 340 px en bas.
- **La démo du Chalet n'a pas de `.tel`** : la page montre « la télé du salon » (`.tele-cadre` > `#ecran`) et l'écran du joueur (`#portable` > `#mobile`). Parcours : prénom, « Elle », « Recevoir mon personnage », « Servir l'entrée », « Lancer le vote de soupçon ». « Vote de soupçon n° 1 » est le titre de la télé (table des 8 invités) ; l'écran du joueur dit seulement « Vote de soupçon ». `capture-chalet-vote.js` refait la capture (`p.clock.fastForward` pour avancer : `runFor` par pas de 100 ms met plusieurs minutes sur cette page). `a/chalet-vote.png` = recadrage (42,112)-(1032,928) de la télé à ×3, affiché à 760 px de large : la pastille fait 25 px de haut, pas moins.
- Ne pas rogner le haut de la capture au ras d'un prénom (« Sam » à 9 px du bord paraissait collé au cadre).
- **Sur corail, en story** : mot fort en neige avec une ombre décalée courte (3 à 4 px) et un interlettrage à 0 ; à 5 ou 6 px avec l'interlettrage serré du titre, l'ombre bouche les blancs entre les lettres. Le `@` passe à 78 % d'opacité (`cptS(y)`), sinon son contraste tombe sous 3.
- Pictos côte à côte : au moins 38 px entre deux objets, une ombre au sol sous chacun (le sapin en pot n'en a pas d'office), la rangée centrée sur 540 avec la mascotte.
- `libre` prend une zone de plus autour des pictos et du halo : des flocons du fond s'y alignaient comme des points de suspension.
- Relecture neuve à la grille fixe de 10 points : 6, 7 et 5 sur la première version, 8, 7 et 8 après correction, puis la dernière retouche demandée au cadre 3 (air au-dessus de « Sam »).
- `export-s14.py` range les PNG (`python3 export-s14.py 1 3 4`) et la planche.

## Ajout du 16 déc. 2026 (passage de 7 h 35) : couverture de l'ép. 7 (`vues-sc7.js`)
- `sc7` : couverture de « Chiche que tes clients reviennent tout le mois ? », fond corail (`fondGrille` et `fondCouverture` de la fiche, commande c7). Copie de `sc5` : titre sur 3 lignes à 100 px, le mot fort (« reviennent ») seul sur sa ligne.
- **Ombre du mot fort sur corail : 4 px 5 px et interlettrage à .03em.** À 5 px 6 px et .012em (réglage de `sc5` et `sc6`), l'ombre bouchait les « nn » et « en » de « reviennent » (relecture neuve : 7 sur la lisibilité en taille réelle). À reprendre pour tout mot fort riche en « n », « m », « e ».
- **`graine` dans une vue** (`page.html`) : une vue peut fixer la graine de la neige de fond (`graine: 606`) au lieu de celle tirée de son id, quand les flocons tombent tous du même côté. Sans `graine`, rien ne change pour les autres vues.
- `libre:[[0,450,1080,520],[300,200,480,80]]` : aucun flocon entre le haut du titre et la ligne de la série, ni juste au-dessus de la pastille (trois points alignés y faisaient un pointillé).
- Faite avant la vidéo et avant la validation du script (filet de sécurité : épisode du lendemain sans couverture) ; le titre est celui de la saison validée le 8 déc.
- `export-sc7.py` range `2026-12/chiche-que-ep7-couverture.jpg` et l'aperçu grille dans `apercu/2026-12/`.

## Ajout du 16 déc. 2026 (passage de 15 h 35) : stories du mer. 16 (`vues-s15.js`)
- `s15-1` (nuit, rappel de la question de la veille « Le 24, tes enfants attendent comment ? », chiche joie et une carte enneigée avec le sapin en pot et un cadeau), `s15-4` (neige, vraie capture de L'étoile du sapin a disparu, zone du lien y 1 280 à 1 456), `s15-5` (nuit, « Une question pour les marques », zone du sondage y 556 à 1 010, l'appel MAQUETTE entier en bas à gauche, chiche qui pointe à droite). Contenu `instagram-story-20261215-2030` (séquence recalée d'un jour). Zones sûres de la commande : 250 px en haut, 340 px en bas.
- **Sur nuit, un picto à contour nuit disparaît** (sapin, pot, cadeau) : on le pose dans une `carte` blanche enneigée à ombre corail, comme dans les épisodes. `sapinPot` plutôt que `sapin` allumé : les halos des boules font des ronds gris sur une carte blanche.
- **La capture de l'Étoile** : `capture-etoile-tele.js` photographie la télé du salon à l'accueil (`.tele-cadre`, 390 × 844 ×3, copie sans prix `chiche-agence/outils/demo-video/demos/etoile.html`, React servi hors ligne par `REACT_DIR`). `a/etoile-accueil.png` = recadrage (40,43)-(1034,713) : le sapin, la pastille « Le mystère du réveillon » et le titre, coupé avant le paragraphe ; affiché à 800 px de large (titre du jeu à 48 px). L'étoile est encore allumée sur cet écran-titre : c'est le vrai écran du jeu, on ne le retouche pas.
- **Appel MAQUETTE en story** : 4 lignes coupées à la main à 38 px (« Réponds MAQUETTE à cette story : / je t'envoie la démo du jeu, / puis ta maquette personnalisée, / offerte, sous 48 h. »), le mot-clé en corail, « Tu tiens une marque ? » en Bricolage à 50 px au-dessus. En retour automatique, « 48 h. » restait seul sur sa ligne.
- Zone du sondage sur nuit : deux lueurs superposées (lilas à 16 %, neige à 13 %), aucun éclat entre x 100 et x 980 à sa hauteur (`libre` élargi), titre remonté à `top:266px` pour laisser 70 px entre ses jambages et le sticker.
- Relecture neuve à la grille fixe de 10 points : 8 au plus bas sur les trois cadres ; retouches de confort appliquées une fois (cadeau écarté du sapin, groupe recentré, ombre du mot fort sur neige à 3 px 4 px, mascotte du cadre 5 agrandie).
- `export-s15.py` range les PNG (`python3 export-s15.py 1 4 5`) et la planche.

## Ajout du 17 déc. 2026 (passage de 7 h 35) : couverture de l'ép. 8 (`vues-sc8.js`)
- `sc8` : couverture de « Chiche que ta salle affiche complet le 31 ? », fond neige (`fondCouverture` de la fiche et commande c8 ; ven. 18 : carrousel corail à 12 h → ép. 8 neige à 18 h → reel nuit à 19 h 30). Copie de `sc4` : titre sur 3 lignes à 100 px, le groupe fort (« affiche complet ») seul sur sa ligne, en corail à ombre décalée nuit 4 px 5 px.
- **Interlettrage du mot fort à .04em** : à .02em, le groupe « ffi » faisait masse (relecture neuve : 7).
- **Le décor de `sc4` se recale sur le titre** : un point à moins de 100 px de la fin d'une ligne, sur sa ligne de base, se lit comme un point final ; un point devant le début d'une ligne fait puce. Ici, le point de droite monte à (1024, 590) et celui de gauche descend à (58, 748), à la hauteur de la 3e ligne, qui est courte.
- Faite avant la vidéo et avant la validation du script (filet de sécurité : épisode du lendemain sans couverture) ; le titre est celui de la saison validée le 8 déc. Aucune boisson, aucun verre, aucun prix à l'image.
- Relecture neuve à la grille fixe de 8 points : 7 au plus bas sur la première version (mot fort, un point du décor), les deux corrigés une fois.
- `export-sc8.py` range `2026-12/chiche-que-ep8-couverture.jpg` et l'aperçu grille dans `apercu/2026-12/`.

## Ajout du 18 déc. 2026 (passage de 7 h 35) : couverture de l'ép. 9 (`vues-sc9.js`), couverture de la saison 2 ép. 1 (`vues-sc21.js`), carrousel du 31 (`vues-m18.js`)
- `sc9` : couverture de « Chiche que minuit arrive trop vite ? », fond neige (`fondCouverture` de la fiche et commande c9 ; sam. 19 : démo de la Lettre sur nuit à 12 h, puis l'ép. 9). Copie de `sc8`. **Titre court : 3 lignes à 118 px** (« Chiche que / minuit arrive / trop vite ? »), le groupe fort (« trop vite ») en corail à ombre décalée nuit, interlettrage .03em. Faite avant la vidéo et avant la validation du script (filet de sécurité). Aucune mention de fin de saison.
- `sc21` : couverture de la **saison 2, épisode 1** « Chiche que tes clients de Noël reviennent ? », fond nuit. Copie de `sc2` : pastille « Saison 2 · Épisode 1 » à 40 px, titre à 108 px, un seul mot fort (« reviennent »). **Aucun jaune** : les éclats dorés du fond nuit sont masqués (`#neige .fl{display:none}`) et remplacés par `decorSc21()` (éclats et points neige et corail). La ligne de la série devient « « Chiche que… ? » · la série de chiche! » (sans « de Noël » : la saison 2 court après les fêtes ; signalé dans la carte).
- `m18-1` à `m18-7` : carrousel « Ton 31 va s'endormir avant minuit ? », fond corail, 7 vues, sans chiche. Nouveaux pictos dans `vues-m18.js` : `pendule(x,y,r,h,m,{num,sans12})` (aiguilles à l'heure voulue ; `sans12` quand la grande aiguille est sur le 12), `plaid` (carreaux nuit, corail et neige ; `drape` = bord du bas ondulé, `pli` = l'ombre du pli, `d` = une forme libre), `canape`, `coussin`, `tele` (l'image se dessine centrée sur l'écran), `telecommande`, `gueridon`, `buche`, `fenetre`, `teteDort`, `zzz`, `quiRegarde` (bonhomme qui lève les yeux : le reflet du crâne est recouvert, sinon il double l'œil gauche), `telChiffre` (un téléphone en picto avec un chiffre, pas une capture), `sol`.
- Relecture neuve à la grille fixe de 10 points : 6 à 8 sur la première version. Corrigé une fois : pendule décollée de la guirlande, reflet sous les yeux, bonnets décollés de la télé, franges du plaid raccourcies (elles se fondaient dans le pied du canapé), espace « 31 va » rouverte (`word-spacing:.07em` : l'interlettrage serré du titre ferme l'espace après un chiffre), télé posée sur un meuble bas et télécommande sur un guéridon (le pouf rose ne se lisait pas), coussin à rayures (la croix faisait « fermer »).
- `export-m18.py` range les 7 JPEG et la planche ; `export-sc9.py` range les deux couvertures et leurs aperçus grille.

## Ajout du 19 déc. 2026 (passage de 7 h 35) : nouveau titre de la vue 1 du carrousel du 31
- `m18-1` : le titre devient « Le 31, on s'endort avant minuit ? » (remarque de Ludmila sur « Ton 31 va s'endormir avant minuit ? » ; phrase de Pistache, tâche `pistache-20261219-0725-m18b`). Même taille (122 px), mêmes trois lignes, « minuit » en neige ; rien d'autre ne bouge, les vues 2 à 7 sortent identiques au pixel.
- Fichiers : `2026-12/instagram-20261218-1200-1b.jpg` (l'ancienne vue 1 reste en ligne sous son nom) et la planche `apercu/2026-12/instagram-20261218-1200-planche-b.jpg` (vue 1b puis vues 2 à 7).

## Ajout du 19 déc. 2026 (passage de 15 h 35) : stories du sam. 19 (`vues-s18.js`)
- `s18-5` (corail, « Ta fête, sur mesure », un gâteau, une future mariée et deux alliances, zone du lien y 1 200 à 1 376) et `s18-6` (nuit, « Et après les fêtes ? », zone du sondage y 556 à 1 010, gâteau, alliances et chiche qui pointe). Contenu `instagram-story-20261218-2030` : l'ép. 9 a glissé au dim. 27, les cadres 1 à 4 sautent, seuls les cadres 5 et 6 sortent. Zones sûres de la commande : 250 px en haut, 340 px en bas.
- Nouveaux pictos dans `vues-s18.js` : `gateau(x,y,s,{flamme,sol,ombre})` (deux étages, glaçage corail, trois bougies), `mariee(x,y,k)` (la petite personne de la série en corail, un voile qui tombe du haut de la tête, un diadème de perles), `bouquet(x,y,k)`, `alliances(x,y,s,{c1,c2,gemme})`. Aucune boisson.
- **Une mariée sans bouquet se lit comme un fantôme ou une cloche** à la taille d'un téléphone (relecture neuve) : le voile seul ne suffit pas, le bouquet devant la robe règle la lecture. Personne en corail sur voile blanc : en nuit, elle faisait une silhouette sombre.
- **Alliances entrelacées sans masque** : un `clipPath` laisse un liseré gris à ses bords (chaque trait est découpé à part). L'anneau de gauche repasse devant celui de droite par un arc redessiné, l'arc clair un degré plus long que l'arc de contour à chaque bout.
- **Une lueur se dessine avant le texte** : posée après, elle délave la ligne qu'elle recouvre (« le jeu de ta » virait au gris). Dans `svgS`, le filtre `flouL` coupe net une ellipse aplatie (sa région ne dépasse que de 40 %) : `lueurG` et `lueurZ` élargissent la région du filtre.
- **Sur nuit, gâteau et alliances se posent sans carte** : leurs aplats sont blancs et corail, ils tiennent seuls avec une ombre décalée corail. La carte blanche enneigée (utile pour un picto à aplat nuit, voir `s15-1`) concurrençait la zone du sondage et sa neige faisait un trait au-dessus.
- Relecture neuve à la grille fixe de 8 points : 7 et 6 sur la première version, 8 et 8 après correction, puis les trois retouches de confort encore demandées (ombre de la mariée, lueur resserrée sur chiche, flammes blanches dans les deux cadres).
- `export-s18.py` range les 2 PNG et la planche.

## Ajout du 20 déc. 2026 (passage de 11 h 35) : stories du dim. 20 (`vues-s20.js`)
- `s20-1` et `s20-4` : retouche de `s15-1` et `s15-5` pour la séquence `instagram-story-20261215-2030`, recalée du mer. 16 au dim. 20. Le cadre 1 perd « Hier soir, une question : » ; le cadre 4 (ancien 5) perd « Les réponses demain soir ». Le cadre de l'étoile (`s15-4`) ne change pas.
- `s20-1` : le titre seul passe de 110 à 122 px (876 px de large, 102 px de marge), haut à y 368 ; le groupe du bas (chiche, carte, éclats, lueur) descend de 44 px, le compte à y 1 530. Trois réglages en tête du fichier : `S20T`, `S20F`, `S20D`.
- **Même graine de neige que la vue d'origine** (`graine:` dans la vue, calculée comme dans `page.html` sur l'ancien id) : `s20-4` sort identique à `s15-5` au pixel, sauf la ligne retirée.
- Dans la carte de `s20-1`, le sapin recule à x -58 et le cadeau avance à x 106 : à -50 et 100, la pointe basse du sapin touchait le couvercle du cadeau (relecture neuve à la grille fixe de 8 points : 7, corrigé une fois).
- `export-s20.py` range `…-1b.png`, `…-5b.png` et la planche `apercu/2026-12/instagram-story-20261215-2030-planche-b.jpg` (1b, étoile, 5b). Les anciennes images restent en ligne sous leur nom.

## Ajout du 21 déc. 2026 (passage de 11 h 35) : carrousel épinglé n° 2 « Vos clients reviennent. » (`vues-e2.js`)
- `e2-1` à `e2-5` : 5 vues corail, sans chiche ni avatar, contenu `instagram-20261221-1800`. Nouveaux pictos : `sacBoutique(x,y,k,{omb,fond,bande,cm,rot,sol})`, `pageCalendrier(x,y,k,{mois,omb,rot})`, `porteBoutique(x,y,k)` (store rayé, deux vitrines, porte corail), `carteQR`, `telPicto` (téléphone en picto avec un motif) et **`tel2`** : le téléphone en portrait pour une vraie capture, avec encoche et ombre décalée au choix.
- **Les captures viennent du vrai jeu de boutique « Le cadeau parfait »** (jeux.playwithchiche.com/cadeau/, 390 × 844 ×3, Playwright `isMobile`, `reducedMotion:'reduce'` : le jeu se dessine alors sans sa neige, qui tombait sur les textes et faisait ponctuation). `a/cadeau-accueil.png` = l'accueil, rogné à 675 px ; `a/cadeau-produit.png` = le résultat « Thé de Noël » après « Sous un plaid », « Un thé brûlant », « Tout doux », « Merci », rogné à 700 px. Aucun prix, code ni pourcentage sur ces deux écrans.
- **Un téléphone doit avoir la forme d'un téléphone** (relecture neuve : 5 sur la première version, où l'écran rogné faisait une tablette) : capture en portrait (rapport proche de 9:16), largeur 400, encoche. Sur corail, l'ombre décalée du téléphone est en corail foncé `#C8472A` : en nuit, elle se fondait dans le corps.
- **Le QR code se pose à plat** (rotation 0, marge blanche de 36 px), testé sur l'image rendue : `a/qr-cadeau-jdj.png` renvoie https://jeux.playwithchiche.com/cadeau/.
- `page.html` : `marge` dans une vue (ici 70) écarte les flocons du fond des bords ; sans `marge`, 34 px comme avant.
- Un objet accroché au mur reste à 25 px au moins au-dessus de la ligne de sol ; un objet posé a son ombre au sol. Deux objets voisins : soit 25 px d'air, soit un vrai chevauchement.
- Relecture neuve : 7, 6, 5, 6, 7 sur la première version ; corrigé une fois (téléphones, QR à plat, calendrier décollé du sol, sapins posés, flocons « point final » retirés par `libre`, titre de la vue 5 desserré, mention à 26 px).
- `export-e2.py` range les 5 JPEG et la planche.

## Ajout du 21 déc. 2026 (passage de 11 h 35) : carrousel épinglé n° 3 « Vos invités se parlent. » (`vues-e3.js`)
- `e3-1` à `e3-5` : 5 vues neige, sans chiche ni avatar, contenu `instagram-20261223-1230`. Nouveaux pictos : `bulles` (deux bulles de dialogue, ombre corail sous la bulle nuit et ombre nuit sous la bulle corail), `visage` et `perso` (un bonhomme avec un visage : `neutre`, `bas` qui regarde son téléphone, `rire`, ou `dos` sans visage), `petitTel`, `cloison`, `photoSouvenir` (polaroïd), `confettis` (graine fixe). Le gâteau vient de `vues-s18.js`. Aucun verre, aucune boisson.
- **Un visage sous un bonnet** : les yeux descendent de 8 px (le bandeau du bonnet les cachait) et la pastille qui masque le reflet du crâne ne se dessine pas (elle se posait sur le bandeau blanc comme une tache).
- **Mot fort corail sur neige : ombre proportionnelle au corps** (`FORTN` : .036em .046em). À 4 px 5 px fixes, elle empâtait les lignes sous 90 px (relecture neuve).
- **Espace entre les mots** : `word-spacing:.07em` sur les titres ; l'interlettrage serré du gabarit fermait « Vos invités ».
- **La capture du Sapin** : `a/sapin-accueil-21dec.png` = l'accueil de sapin.playwithchiche.com (`.tel`, 358 px ×3, `reducedMotion:'reduce'`, prénom « Léa »), rogné juste après « Rejoindre le direct », avec une bande d'état de 40 px ajoutée en haut pour loger l'encoche de `tel2` sans cacher l'en-tête du jeu. La démo du Sapin n'a pas d'écran « équipes » : c'est l'accueil (« Ensemble, faisons briller le grand sapin ») qui illustre la vue 3.
- QR code à plat, 240 px dans une carte de 312 px, testé sur l'image rendue (`a/qr-sapin.png` → https://sapin.playwithchiche.com).
- Relecture neuve : 8, 7, 6, 6,5 et 7,5 sur la première version ; corrigé une fois (QR à plat et agrandi, téléphone en portrait, cloisons entre les invités et un invité de dos, titre de la vue 4 sur un seul corps, polaroïd décollé des bords, flocons retirés autour des textes).
- `export-e3.py` range les 5 JPEG et la planche.

## Ajout du 21 déc. 2026 (passage de 11 h 35) : stories à la une Marques, Événements, Démos (`vues-su.js`)
- Contenu `instagram-story-20261223-2030`, commande u23. Ids : `suc-marques`, `suc-evenements`, `suc-demos` (couvertures : seule l'icône du centre compte), `sum-1` à `sum-6` (Marques, corail ; `sum-5` = le fond de la vidéo), `sue-1` à `sue-6` (Événements, nuit ; le cadre 5 est une vidéo), `sud-1` à `sud-7` (Démos, crème). Zones sûres : rien d'important au-dessus de 250 px ni sous 1 580 px.
- Aides : `titreU` (titre et sous-titre), `telU` (téléphone en portrait, encoche au choix, écran rogné par `h` et `img`), `teleU` (la télé du salon), `zoneLien(y)` (la zone vide du sticker LIEN, 700 × 176, avec une lueur), `mentionU`, `boutonU`, `telGrand` et `jouer` (téléphone en picto avec le triangle « jouer »), `qrPicto` (un QR dessiné, pour une icône seulement), `badge` (soirée d'entreprise). Les pictos de boutique viennent de `vues-e2.js`, les invités de `vues-e3.js`, le gâteau et la mariée de `vues-s18.js`.
- **Sur nuit, une bulle nuit disparaît** : `bulles(x,y,k,{f1:CR})` remplit la première bulle en crème (points nuit). Les confettis prennent une palette sans nuit : `confettis(x,y,l,h,n,graine,[C,CR,C,W])`.
- **La lueur se dessine avant le texte** (elle délavait la 2e ligne des sous-titres des Démos).
- **Zone du sticker LIEN** (Démos 2 à 5) : y 1 296 à 1 472 (1 330 à 1 506 pour le Chalet) ; la carte de la capture et son ombre s'arrêtent 30 px au moins au-dessus ; aucun flocon sur toute la largeur à cette hauteur.
- Captures : `a/sapin-brille.png` (la fin du Sapin, rognée du bas de l'en-tête à « Le sapin brille ! » : les petites lignes du dessous ne se lisaient pas et portaient la neige du jeu), `a/lutin-tirage.png` (recadrage de `s13-4`), `a/etoile-accueil.png`, `a/chalet-vote.png`. Jamais la Lettre, la Roue ni l'Horloge.
- Le triangle « jouer » se pose à 70 % et 4 px à gauche : plus grand, sa pointe touchait le bord de l'écran.
- Relecture neuve à la grille fixe : 8 visuels sous 8 sur la première version (pictos qui se touchent, bulle nuit sur nuit, zone du lien trop courte au Chalet, lueur sur le texte) ; corrigé une fois.
- `export-su.py <dossier des vidéos>` range les 20 PNG, les 2 vidéos et 4 planches. Vidéo du cadre 5 de Marques : `bibliotheque/demos/cadeau-20261221/`.

## Ajout du 22 déc. 2026 (passage de 7 h 35) : couverture du reel épinglé n° 1 « Je ne crée pas des jeux. » (`vues-sce1.js`)
- `sce1` : couverture 1080 × 1920 sur fond corail, contenu `instagram-20261223-1800`, commande c1. **Ce n'est pas un épisode** : ni pastille, ni ligne de la série, ni bulle « Chiche ? ». Même famille que les épinglés n° 2 et n° 3 : première ligne nuit, la suite en neige à ombre décalée nuit (proportionnelle au corps : .034em .042em). Titre sur 3 lignes à 174 px, le logo du Kit Noël (290 px) au-dessus, l'avatar (pose 1) et chiche (défi) en bas.
- **Deux recadrages à tenir** : la grille du profil en 3:4 (y 240 à 1680) et le fil en 4:5 (y 285 à 1635). Le logo est à 60 px du bord du 4:5 ; le menton de l'avatar est vers y 1 600 (le 4:5 passe dans la main, pas dans le visage) ; le corps de chiche est franchement coupé par les deux lignes. Une coupe qui tombe entre le corps de chiche et son point fait disparaître le « ! » (relecture neuve : 7 sur la première version).
- **Un buste doit sortir par le bas du cadre** : à sa taille d'origine (781 px), le menton tombait sous le 4:5. L'avatar fait donc 950 px de haut, depuis `a/pose1-g.png` (`prep-sce1.py` : agrandissement Lanczos à 960 px et légère accentuation ; agrandi par le navigateur, le liseré était mou). L'épaule gauche sort du cadre (`left:-110px`) : à 8 px du bord, la manche le frôlait.
- La lueur des personnages passe par `lueurG` (le filtre de `lueur` laissait un bord net au-dessus des têtes).
- `export-sce1.py` range `2026-12/instagram-20261223-1800-couverture.jpg` et l'aperçu (entière, 3:4, 4:5, vignette de 130 px) dans `apercu/2026-12/`.
