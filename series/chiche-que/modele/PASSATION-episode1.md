# Passation · épisode 1 « Chiche que la compta et le service client finissent dans la même équipe ? » (motion design)

État au 9 déc. 2026, 6 h 30 (Paris). À lire avant de reprendre le montage.

## Décisions de Ludmila (9 déc.)
- Style : motion design explicatif (kinetic typo, cartes plates à gros contour + ombre décalée, avatar sticker qui change de pose). Pour les vidéos animées seulement.
- Fond : les 3 couleurs de la charte (nuit #1E1633, corail #FF6B4A, crème #FBF5EC), version fêtes. PAS le fond crème quadrillé des références.
- Personnages principaux : son avatar + chiche (le « ! » du Kit Noël). D'autres possibles.
- Avatar : UNIQUEMENT le buste (cadrage de son avatar actuel), mains dans l'image. Plus AUCUN bras/main dessiné en code (décalage de qualité jugé visible). Tenue : blouse satin corail (pas de pull).
- Voix off : sa voix clonée « Ludmila - chiche! », voice_id azSSkq5Ipn3VozDHlYFP. Le « Chiche ? » du milieu est dit par chiche (voix à choisir), pas par Ludmila.
- Pas de musique de fond ; bruitages discrets faits en code OK.
- ElevenLabs dépense ses crédits : rien générer sans son accord.

## ElevenLabs (flow hFXGiRuZYz8yNVyBpLgr)
Les fichiers pleine résolution sont sur elevenlabsusercontent.com (domaine autorisé dans l'environnement « ElevenLabs » env_01Qb34KNXg4wPugDvJKstSFh, pas dans l'ancien fil). Les récupérer avec creative_get_generations (champ full_res_url) ou creative_get_flow_run_status (content_url / master_url), URL signées à durée limitée.

Poses en buste, nano-banana-2.1, 1376×768, fond vert #00FF00 + contour blanc (à détourer en chroma key) :
| Pose | Scène | generation_id |
|---|---|---|
| 1 main au menton | accroche | 7zCMHMVnSvgumDwET7N5 |
| 2 tasse de chocolat | pot de Noël | eMRNfu4Ftm7fSNhxs538 |
| 3 bras croisés | deux clans | niFbBbofPjYz9xjHbj4A |
| 4 main au front | personne ne traverse | M7WfNHovszLqiSV2rivr |
| 5 surprise mains ouvertes | chiche surgit | z2cgZ3LKTm3CRCrS4XKo |
| 6 téléphone écran vers nous | jeu Le Sapin | FxfBgh9wF4HlPxNLedFW |
| 7 applaudit | une seule équipe | 4XvKF0xnccvWI2kN1ltO |
| 8 clin d'œil qui pointe | fin | mM2Og3jfxpLbdit91yV9 |
Aperçus basse déf : poses-blouse/. (Anciennes poses pull, écartées : jWr7oMm2lsRTVYxEi4R8, lj2ZlkeBMfFJeKsVKKH9, 9fNsUTeGgefcIjevaa1t.)

Voix off eleven_v4, 2 prises (Ludmila choisit) :
- prise 1 : tpK0PiYYMf4qRnaqPo4o (20,8 s), session TRIBOvSBsfaz8JSyYs7h
- prise 2 : zEbZb6rCrCAlyb5eOeGe (20,56 s), session Deqsf1SD8EvlhmQT17uY
Les horodatages mot à mot sont dans creative_get_flow_run_status (champ words) : s'en servir pour caler sous-titres et scènes.
Texte : « Chiche que la compta et le service client finissent dans la même équipe ? Au pot de Noël, c'est toujours pareil. La compta d'un côté… le service client de l'autre. Et personne ne traverse. Un jeu sur leurs téléphones. Des équipes mélangées. Dix minutes plus tard… une seule équipe ! Alors… chiche ? Écris MAQUETTE en commentaire. »
Repères prise 1 : « ? » 3,76 · fin « pareil » 6,08 · fin « l'autre » 9,28 · fin « traverse » 11,76 · fin « mélangées » 14,76 · fin « tard » 16,0 · fin « équipe ! » 17,37 · « Alors… chiche ? » 17,44-18,93 · fin 20,88.
Il faut insérer ~2 s de silence après « traverse » pour l'apparition de chiche (« Chiche ? »).

## Code (sources/)
- motion.html (+ timeline.js, personnages2d.js) : renderFrame(t) en SVG ; rendu.js = Playwright frame par frame puis ffmpeg, 1080×1920, 30 i/s ; serveur local `python3 -m http.server 8765` dans le dossier.
- Ne pas redéclarer NUIT/CORAIL/CREME/SOLEIL/LILAS, clamp, seg (viennent des scripts). Polices en apostrophes simples dans les attributs SVG.
- À faire : remplacer `avatar()` (tête PNG + bras vectoriels) par les 8 poses détourées ; recaler PHRASES et SCENES sur la prise choisie ; ajouter la voix + bruitages discrets ; fin « Alors… chiche ? » + bouton « Écris MAQUETTE en commentaire ».
- Essai 1 (sans voix, ancien avatar) : motion-episode1-essai1.mp4.

## Montage du 9 déc. 2026, 6 h 40 (fil « Monter l'épisode 1 en motion design »)
- Ludmila a choisi la **prise 1**. Fichiers : voix/prise-1.mp3, voix/prise-2.mp3.
- Vidéo complète : **episode1-chiche-que-2026-12-09.mp4** (24,3 s, 1080×1920, 30 i/s, voix + bruitages, sous-titres mot à mot).
- Silence de 2 s inséré à 11,70 s de la voix (zone muette 11,52-11,80) pour l'apparition de chiche. Temps vidéo = temps voix (+2 s après 11,70).
- Scènes (temps vidéo) : 0 nuit accroche pose 1 · 3,80 crème pot de Noël pose 2 · 6,12 corail deux clans pose 3 · 9,32 crème personne ne traverse pose 4 · 11,70 nuit chiche « Chiche ? » pose 5 · 13,80 corail jeu Le Sapin pose 6 · 16,80 crème +10 min (chiche, sans avatar) · 18,00 nuit une seule équipe pose 7 · 19,40 corail fin pose 8 + bouton MAQUETTE.
- « Chiche ? » de chiche : voix Philippine (voice_id Yx2a8qp2EqI9c5i8MzBo), eleven_v4, generation PmJPLSYFOQBruV2ASyUA (31 crédits, accord de Ludmila), fichier voix/chiche-philippine.mp3 ; on utilise la 2e partie du fichier (1,25-2,15 s), calée à 12,22 s vidéo. son.py prend ce wav en 3e argument.
- Sources : sources/motion.html (renderFrame), sources/poses/ (poses détourées + contour nuit + ombres), sources/scripts/ (detoure.py chroma key, cuire.py contour/ombre, son.py mixage voix+bruitages, rendu.js images → ffmpeg), sources/mots_prise1.json (horodatages).
- Refaire : `python3 -m http.server 8765` dans sources/, `node scripts/rendu.js http://127.0.0.1:8765/motion.html /tmp/frames`, `python3 scripts/son.py voix1.wav mix.wav` (voix1.wav = prise-1.mp3 en wav mono 44,1 kHz), loudnorm -16 LUFS, puis ffmpeg images + son.

## Retouches demandées par Ludmila (9 déc., 6 h 47)
- 1re pose « défi » REJETÉE (« on dirait un méchant ») ; 2 variantes douces et joueuses relancées (9 déc. 9 h 56, 610 cr.).
- Chiche doit avoir la même qualité visuelle que l'avatar → poses illustrées générées (nano-banana-2.1, référence de style = pose 1 de l'avatar, node oXnumfKwlcYQZCErO5c6 ; chiche décrite en texte car le Kit Noël ne peut pas être envoyé au flow). Essai validé à faire valider : pose « défi » generation VxC5TfQytfV4caiVK5nl (305 cr.), essai-chiche/.
- VOIX A CHOISIE par Ludmila (9 déc. 9 h 56).
- Ton du « Chiche ? » jugé pas adapté → 2 prises défi taquin, Philippine, prompt « [cheeky, confident, daring a friend] Chiche ?! » : A hf3TUQE3KSYh4bxhUlss (parole 0,20-1,12 s), B Cu9mrC4e7yNSSYRFcIGh (0,26-1,20 s), 46 cr. chacune. Clips d'essai : essai-chiche/essai-chiche-voix-A.mp4 / B.
- « 0 TRAVERSÉE » remplacé par « CHACUN DANS SON COIN » (fait dans sources/motion.html du fil, pas encore recopié).
- Reste si validé : 3 poses chiche (surgit, joie bras levés, te pointe clin d'œil) ≈ 920 cr., puis remplacer chicheSt() par chicheImg() partout et rendre.
- 2 variantes douces (teTT6WJvlzdIe9MQnxv5 = « 1 », Nc6ER3Zfp8N3wDgopDdV = « 2 ») ; Ludmila : bien, mais la neige doit faire vraie neige → retouche de la 1 : dvZSOO4eF4tQyg212sny (node 4sbuCjy7vN7j5ufCAfrw, 305 cr.), aperçu essai-chiche/chiche-neige.png. C'est la référence de chiche pour les autres poses.
- Allonger chiche : version code (scripts/allonge.py + x0,88) = essai-chiche/chiche-allongee.png (à droite). 2 essais IA ratés (ngc6K4aJkqYMNEAiRTV9, REtsemEDLdu2ETQ09oEB, 305 cr. chacun) : point collé au corps, pas plus haute. Cause probable : format 16:9 (768 px de haut), le personnage remplit déjà la hauteur → essayer en format portrait 9:16.
- RÉUSSI en portrait 9:16 : G4o0VgreHCMpwYGkd4TG (node kzolBUW0BjF1J5culiXB, 305 cr.), vrai « ! » avec point séparé. Aperçu essai-chiche/chiche-portrait.png. → modèle de chiche pour les autres poses (toujours en 9:16).
- 3 poses générées (9:16, réf. node kzolBUW0BjF1J5culiXB) : surgit PZqZz9jGnNL6ntvPzi3k, joie Cfsm8R2fJdeaVDMyjXcF, te pointe MwjSROR0r5qiuOaZsu3Q (305 cr. chacune). Pose défi = G4o0VgreHCMpwYGkd4TG.
- VIDÉO V2 (9 déc. ~10 h 15) : episode1-chiche-que-2026-12-09.mp4 remplacé. chiche illustrée partout (chicheImg(x,y,k,nom,rot,hauteur) ; surgit→défi en scène 5, défi en 7, joie en 8, pointe en 9), voix A (voix/chiche-philippine-defi-A.mp3, extrait 0,20-1,12 s calé à 12,22 s : `son.py voix1.wav mix.wav voixA.wav 0.20 1.12`), « CHACUN DANS SON COIN ».
- Voix de chiche CHANGÉE (9 déc. 11 h 20) : Philippine trop aiguë et trop soudaine → Céline (voice_id F8x6XjxKvssqR6OCDaUc), 2 prises : 1 idWG0lTNrJLsFXcp7uzd, 2 4URMXSAZu2GqGfAUblji (46 cr. chacune), voix/chiche-celine-1/2.mp3. Calée plus tard (12,45 s, après la bulle) et plus fort (gain 1,2) : `son.py voix1.wav mix.wav chiche-celine-N.wav 0.03 <fin> 12.45 1.2`. Deux vidéos : episode1-chiche-que-2026-12-09-celine-prise1/2.mp4, Ludmila choisit.
- VALIDÉ par Ludmila (9 déc. 11 h 23). Version finale = prise 1 de Céline, copiée dans episode1-chiche-que-2026-12-09.mp4.

## Retouches visuelles, en code, sans crédits (9 déc., après validation)
- Demandé par Ludmila (« ok oui stp ») après la critique des visuels ; la vraie capture du jeu Sapin est mise de côté pour l'instant.
- episode1-chiche-que-2026-12-09.mp4 remplacé (25,0 s). L'ancienne version validée est gardée dans essai-chiche/episode1-avant-retouches-visuelles-2026-12-09.mp4.
- Plus de lilas ni de jaune dans les éléments : équipe compta = nuit (EQA), service client = corail (EQB). Pictos calculette / casque au lieu des textes « COMPTA » / « SERVICE CLIENT ».
- Profondeur : ombre douce floutée sous les cartes (filtre #flou), reflets, petits personnages modelés.
- Détails de Noël : neige douce posée sur les cartes (neige()), guirlande lumineuse qui clignote (guirlande()), sapin (sapin()), bonnets de Noël en scène 8, étoile / flocon pour les équipes du jeu.
- Étiquettes supprimées : LA COMPTA / LE SERVICE CLIENT / MÊME ÉQUIPE ? (scène 1, remplacées par 2 pastilles qui se rapprochent + « ? »), TOUJOURS PAREIL, en-tête « UNE SEULE ÉQUIPE ».
- Sous-titres plus grands (FS 86, LH 100, y 300), mots clés qui rebondissent plus fort avec une petite rotation.
- Petits textes retirés ou agrandis : barre d'adresse de l'agenda vide, « vendredi · 18 h » en 40 px, téléphone agrandi (prénoms 38 px, titres 40 px, ÉTOILE / FLOCON).
- Fin : le logo officiel du Kit Noël (chiche-noel-logo-fond-corail.png, réduit à 760 px, non modifié) remplace « Alors… chiche ? » à 23,1 s, avec un petit « ding ». T_FIN = 25,0, son.py DUREE = 25,0.
- Commande du son inchangée : `son.py voix1.wav mix.wav dl4/c1.wav 0.03 0.96 12.45 1.2`.
- 3 corrections (9 déc., 12 h 41, accord de Ludmila) : accroche du début agrandie (pastilles ×1,25, plus bas) ; téléphone : bouton « Jouer » en bas de l'écran + tapotement à 15,55 s juste avant le mélange des équipes ; neige plus fine et irrégulière, avec quelques flocons qui tombent sur les cartes (variable TT = temps courant). Vidéo principale remplacée.
- Voix off corrigée (9 déc., 13 h, choix de Ludmila, 30 cr.) : « Et personne ne traverse » remplacé par « Et chacun reste dans son coin. » (clone azSSkq5Ipn3VozDHlYFP, eleven_v4, generation FbxB84D7OVCu8RodKQ47, voix/chacun-dans-son-coin.mp3). Collé dans la prise 1 à 9,82 s (0-1,88 s du fichier, gain 0,85), zone 9,80-11,80 vidée → voix1b.wav. Commande du son : `son.py voix1b.wav mix.wav dl4/c1.wav 0.03 0.96 12.45 1.2`. Sous-titres de cette phrase masqués (le gros texte CHACUN / DANS SON COIN calé sur les mots les remplace) ; croix à 10,6 s.
- Raison du CTA ajoutée sous le bouton (22,2 s) : « Je t'envoie la démo du jeu, puis ta maquette à tes couleurs, offerte, sous 48 h. » Durée : 26,0 s (T_FIN et son.py DUREE).
