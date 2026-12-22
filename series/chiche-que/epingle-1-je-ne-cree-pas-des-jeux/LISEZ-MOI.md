# Reel épinglé n° 1 · « Je ne crée pas des jeux. » (22 déc. 2026)

Script de Ludmila du 15 déc., tel quel, validé le 22 déc. (carte `framboise-20261218-0050-1`), version entière. Sortie prévue mer. 23 déc. 2026 à 18 h (Instagram, partagé sur Facebook), publiée par Ludmila après validation de la vidéo. Fiche : `contenus/instagram-20261223-1800`.

## La vidéo
- `je-ne-cree-pas-des-jeux.mp4` : 1080 × 1920, 30 i/s, 107,5 s, 15,6 Mo, -16,1 LUFS, voix et bruitages discrets, pas de musique.
- `images-cles/` : 12 images et leur planche. La couverture est à part : `2026-12/instagram-20261223-1800-couverture.jpg`.
- Avatar et voix clonée : étiquette IA à cocher.

## Fabrication
- Voix : clone « Ludmila - chiche! » (`azSSkq5Ipn3VozDHlYFP`, eleven_v4), 4 morceaux, une prise chacun (833 crédits) : `voix/hook.mp3`, `milieu1.mp3`, `milieu2.mp3`, `fin.mp3`, placés à 0 s, 4,15 s, 49,65 s et 95,25 s. « chiche! » est envoyé sans « ! » à la voix. `mots.json` : les mots et leurs temps, pour les sous-titres.
- Bouche animée : HeyGen Avatar 6 Turbo dans ElevenLabs (flow `WiUVLCj5PCy0sHhVus47`), pose 2 (tasse), sur l'accroche et sur la fin : generations `9F3uinC7QkVtvQh3AiuF` (3,9 s, 606 crédits) et `UiFAStU9ruWQgmCyILZS` (8,2 s, 1 364 crédits), remise de 50 % comprise. Vidéos brutes sur fond vert : `face-cam/`.
- Total : 2 803 crédits (3 700 annoncés au plus).
- Les 11 scènes, le décor « atelier de chiche! », le téléphone et les sous-titres sont en code : `motion.html` (socle de la saison 1), `base.js`, `personnages2d.js`, `reel.js`. `window.renderFrame(t)` dessine l'image à t secondes.
- Le QR code dessiné est un vrai : il ouvre https://playwithchiche.com.

## Les vrais jeux (`captures/`)
- `roue.mp4` : un vrai tour de La Roue des neiges (copie de `chiche-agence/outils/demo-video`). Les lots qui affichaient une réduction sont renommés dans l'onglet « Personnaliser » du jeu (« Un bonnet », « Un cadeau »…), et la capture s'arrête avant le résultat (`scripts/capture-roue.cjs`).
- `accueil-sapin.jpg` et `sapin-boule.mp4` : le vrai Sapin qui s'illumine. `sapin-etoile.mp4` : l'étoile s'allume, repris de la démo du Sapin du 10 déc.

## Refaire
```
# 1. remettre les captures en images (reel.js les lit dans captures/roue et captures/sapin)
mkdir -p captures/roue captures/sapin; cp captures/accueil-sapin.jpg captures/sapin/H-0000.jpg
ffmpeg -i captures/roue.mp4 -q:v 2 -start_number 0 captures/roue/r%04d.jpg
ffmpeg -i captures/sapin-boule.mp4 -q:v 2 -start_number 0 captures/sapin/D-%04d.jpg
ffmpeg -i captures/sapin-etoile.mp4 -q:v 2 -start_number 0 captures/sapin/E-%04d.jpg
# 2. les images (4 rendus en parallèle : 0 27, 27 54, 54 81, 81 107.5 ; environ 1 min 30)
python3 -m http.server 8765
node scripts/rendu.cjs http://127.0.0.1:8765/motion.html /tmp/hyb 0 107.5
python3 scripts/incruste.py /tmp/hyb face-cam/fc1.mp4 face-cam/fc2.mp4
# 3. le son (wav mono 44,1 kHz : fc1 et fc2 = le son des vidéos face cam)
python3 scripts/son.py fc1.wav milieu1.wav milieu2.wav fc2.wav mix.wav
ffmpeg -i mix.wav -af loudnorm=I=-15.3:TP=-1.5 -ar 44100 mixn.wav
# 4. la vidéo
ffmpeg -framerate 30 -i /tmp/hyb/f%04d.jpg -i mixn.wav -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:v libx264 -preset fast -crf 25.5 -maxrate 3500k -bufsize 7000k -c:a aac -b:a 160k -shortest -movflags +faststart je-ne-cree-pas-des-jeux.mp4
```
