// Couverture de l'épisode 5 « Chiche que personne ne trouve le coupable avant minuit ? » (1080 × 1920, fond corail),
// faite le dim. 13 déc. 2026 (passage de 7 h 35) sur le modèle de sc3 (corail) : pastille neige à ombre nuit,
// texte nuit, un seul groupe de mots forts (« le coupable ») en neige avec une ombre décalée nuit (relecture : deux groupes clairs noyaient le titre),
// aucun flocon à la hauteur du titre (libre), bulle neige à ombre nuit, lueurs claires derrière les personnages.
// Fond corail : l'ép. 4 est sur neige, la grille alterne (fondGrille de la fiche ; point de Madeleine du 13 déc.).
Object.assign(VUES,{
'sc5':()=>({f:'corail',story:true,libre:[[0,470,1080,370]],html:`<div class="col" style="top:296px;left:40px;right:40px">
 <span class="etq" style="font:800 42px/1 'Bricolage Grotesque',sans-serif;letter-spacing:.05em;padding:22px 46px;border-width:6px;box-shadow:9px 9px 0 var(--nuit)">Épisode 5</span>
 <h1 class="t" id="titreC" style="font-size:100px;margin-top:100px;line-height:1.02;text-wrap:initial;white-space:nowrap">Chiche que personne<br>ne trouve <span class="fort" style="text-shadow:5px 6px 0 var(--nuit);letter-spacing:.012em">le coupable</span><br>avant minuit ?</h1></div>
 <p class="p" data-calme style="position:absolute;left:0;right:0;top:986px;text-align:center;font-size:39px;font-weight:600;white-space:nowrap">« Chiche que… ? » · la série de Noël de chiche!</p>
 ${svgS(lueur(400,1560,420,330,'#FFB8A6',.6)+lueur(870,1560,230,300,'#FFB8A6',.5))}
 <div data-calme style="position:absolute;left:652px;top:1070px;padding:16px 34px 20px;border-radius:26px;background:var(--neige);border:6px solid var(--nuit);box-shadow:9px 9px 0 var(--nuit);font:800 60px/1 'Bricolage Grotesque',sans-serif;letter-spacing:-.02em;color:var(--nuit);white-space:nowrap">Chiche <span style="color:var(--corail)">?</span></div>
 ${avatarImg(1,56,1160,768)}
 ${chi('defi',716,1228,640)}`}),
});
