// Couverture de l'épisode 6 « Chiche que les enfants retrouvent l'étoile avant l'arrivée du Père Noël ? » (1080 × 1920, fond corail),
// faite le lun. 14 déc. 2026 (passage de 7 h 35) sur le modèle de sc5 (corail) : pastille neige à ombre nuit, texte nuit,
// un seul groupe de mots forts (« l'étoile ») en neige avec une ombre décalée nuit, aucun flocon à la hauteur du titre (libre),
// bulle neige à ombre nuit, lueurs claires derrière les personnages.
// Titre le plus long de la saison (13 mots) : 4 lignes au lieu de 3, corps 94 px, la pastille et la ligne de la série ne bougent pas.
// Fond corail : tableau « grille » de la ligne éditoriale (mar. 12 h démo nuit → mar. 18 h ép. 6 corail → mer. 11 h carrousel neige) et commande c6 ;
// le fondGrille de la fiche (nuit) vaut pour la vidéo.
Object.assign(VUES,{
'sc6':()=>({f:'corail',story:true,libre:[[0,450,1080,520]],html:`<div class="col" style="top:296px;left:40px;right:40px">
 <span class="etq" style="font:800 42px/1 'Bricolage Grotesque',sans-serif;letter-spacing:.05em;padding:22px 46px;border-width:6px;box-shadow:9px 9px 0 var(--nuit)">Épisode 6</span>
 <h1 class="t" id="titreC" style="font-size:94px;margin-top:82px;line-height:1.02;text-wrap:initial;white-space:nowrap">Chiche que les enfants<br>retrouvent <span class="fort" style="text-shadow:5px 6px 0 var(--nuit);letter-spacing:.012em">l’étoile</span><br>avant l’arrivée<br>du Père Noël ?</h1></div>
 <p class="p" data-calme style="position:absolute;left:0;right:0;top:986px;text-align:center;font-size:39px;font-weight:600;white-space:nowrap">« Chiche que… ? » · la série de Noël de chiche!</p>
 ${svgS(lueur(400,1560,420,330,'#FFB8A6',.6)+lueur(870,1560,230,300,'#FFB8A6',.5))}
 <div data-calme style="position:absolute;left:652px;top:1070px;padding:16px 34px 20px;border-radius:26px;background:var(--neige);border:6px solid var(--nuit);box-shadow:9px 9px 0 var(--nuit);font:800 60px/1 'Bricolage Grotesque',sans-serif;letter-spacing:-.02em;color:var(--nuit);white-space:nowrap">Chiche <span style="color:var(--corail)">?</span></div>
 ${avatarImg(1,56,1160,768)}
 ${chi('defi',716,1228,640)}`}),
});
