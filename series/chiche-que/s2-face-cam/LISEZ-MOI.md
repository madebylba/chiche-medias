# Saison 2 · test « l'avatar répond » en face caméra (16 déc. 2026)

Test demandé par Ludmila le 16 déc. 2026 (version « hybride » choisie sur la carte) : l'avatar parle face caméra, bouche animée, sur l'accroche et sur l'appel MAQUETTE ; le milieu reste en poses comme la saison 1. Sujet : l'épisode 1 du pilote (`chiche-agence/docs/strategie-contenu-16-dec.md`, section 6), question « Mes clients de Noël, je les revois quand ? », levier : la deuxième commande. Rien n'est publié.

## Les deux vidéos (1080 × 1920, 30 i/s, 40,8 s, voix + bruitages, pas de musique)
- `test-face-cam-hybride.mp4` : avatar qui parle (lip-sync) de 0 à 6,2 s et de 31,2 à 39,2 s.
- `test-face-cam-100-poses.mp4` : la même vidéo avec la pose 2 (tasse) immobile à la place, pour comparer (première version, sans le décor de boutique).

**Choix de Ludmila (16 déc. 2026, 1 h 40) : la version hybride**, avec un décor derrière l'avatar quand il le faut (« vitrine, boutique, restaurant, café… un environnement »). Ici : `decorBoutique(t)` dans `motion.html`, l'intérieur d'une boutique (mur crème rayé, grande vitrine sur la rue de nuit qui neige, guirlande, étagères, comptoir corail), dessiné en code derrière les deux face cam. Les sous-titres et l'appel restent dans la vitrine (fond nuit) pour rester lisibles.

## Fabrication
- Voix : clone « Ludmila - chiche! » (`azSSkq5Ipn3VozDHlYFP`, eleven_v4), 3 morceaux, une prise chacun (313 crédits) : accroche (`voix/hook.mp3`), milieu (`voix/milieu.mp3`), appel (`voix/cta.mp3`). Placés à 0 s, 9,00 s et 31,30 s (`mots.json`).
- Lip-sync : HeyGen Avatar 6 Turbo dans ElevenLabs (flow `WiUVLCj5PCy0sHhVus47`), image = pose 2 (generation `eMRNfu4Ftm7fSNhxs538`), audio = l'accroche coupée à 6,2 s (nœud « Couper l'accroche à 6,2 s », gratuit) et l'appel. Generations `FF0AA61zmxKeaC6BVzMM` (6,08 s, 1 060 cr.) et `59IrBgRxrVKZTlLeARe8` (7,57 s, 1 212 cr.), remise MCP de 50 % comprise. Total du test : 2 585 crédits.
- Coût mesuré du lip-sync (plein tarif, avant remise) : HeyGen 6 Turbo ≈ 303 cr./s, le moins cher ; Aurora 2 480p ≈ 343 ; HeyGen 6 ≈ 612 ; OmniHuman ≈ 970.
- Décor, sous-titres et montage en code (`motion.html`, même socle que la saison 1). `?mode=hybride` laisse la place de l'avatar vide pendant les face cam, `?mode=poses` y dessine la pose 2.
- `scripts/incruste.py` : détoure les vidéos lip-sync (fond vert), ajoute le contour nuit et l'ombre corail, les pose sur les images ; pose aussi 3 s du vrai jeu « La carte à gratter du colis » (chiche-jeux `jeux-du-jour/site/gratter`, vidéo `gratter-reel-sans-texte.mp4`) dans le téléphone, de 18,65 à 21,70 s.
- `scripts/son.py` : la voix (le son des vidéos lip-sync pendant les face cam, pour garder la synchro des lèvres) + bruitages discrets ; puis `loudnorm=I=-16:TP=-1.5`.

## Refaire
```
python3 -m http.server 8765                       # dans ce dossier
node scripts/rendu.cjs "http://127.0.0.1:8765/motion.html?mode=hybride" /tmp/hyb
node scripts/rendu.cjs "http://127.0.0.1:8765/motion.html?mode=poses" /tmp/pos   # (ou seulement 0-6.2 et 31.1-39.2, le reste est identique)
python3 scripts/incruste.py /tmp/hyb /tmp/pos fc1.mp4 fc2.mp4 gratter-reel-sans-texte.mp4
python3 scripts/son.py fc1.wav hook.wav milieu.wav fc2.wav mix.wav   # wav mono 44,1 kHz
ffmpeg -i mix.wav -af loudnorm=I=-16:TP=-1.5 mixn.wav
ffmpeg -framerate 30 -i /tmp/hyb/f%04d.jpg -i mixn.wav -c:v libx264 -pix_fmt yuv420p -crf 19 -c:a aac -b:a 192k -shortest test-face-cam-hybride.mp4
```
