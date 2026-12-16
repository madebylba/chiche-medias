// Couverture de l'épisode 7 « Chiche que tes clients reviennent tout le mois ? » (1080 × 1920, fond corail),
// faite le mer. 16 déc. 2026 (passage de 7 h 35) sur le modèle de sc5 (corail) : pastille neige à ombre nuit, texte nuit,
// un seul groupe de mots forts (« reviennent ») en neige avec une ombre décalée nuit, aucun flocon à la hauteur du titre (libre),
// bulle neige à ombre nuit, lueurs claires derrière les personnages.
// Après relecture neuve : ombre du mot fort à 4 px 5 px et interlettrage à .03em (à 5 px 6 px et .012em, les « nn » et « en » se bouchaient) ;
// graine de neige choisie (606) pour des flocons des deux côtés ; zones libres : du haut du titre à la ligne de la série, et au-dessus de la pastille.
// Fond corail : fondGrille et fondCouverture de la fiche, commande c7 (jeu. 17 : démo de l'Horloge nuit → ép. 7 corail → ép. 4 neige).
const SC7=(lignes,corps,mt,graine)=>({f:'corail',story:true,graine,libre:[[0,450,1080,520],[300,200,480,80]],html:`<div class="col" style="top:296px;left:40px;right:40px">
 <span class="etq" style="font:800 42px/1 'Bricolage Grotesque',sans-serif;letter-spacing:.05em;padding:22px 46px;border-width:6px;box-shadow:9px 9px 0 var(--nuit)">Épisode 7</span>
 <h1 class="t" id="titreC" style="font-size:${corps}px;margin-top:${mt}px;line-height:1.02;text-wrap:initial;white-space:nowrap">${lignes}</h1></div>
 <p class="p" data-calme style="position:absolute;left:0;right:0;top:986px;text-align:center;font-size:39px;font-weight:600;white-space:nowrap">« Chiche que… ? » · la série de Noël de chiche!</p>
 ${svgS(lueur(400,1560,420,330,'#FFB8A6',.6)+lueur(870,1560,230,300,'#FFB8A6',.5))}
 <div data-calme style="position:absolute;left:652px;top:1070px;padding:16px 34px 20px;border-radius:26px;background:var(--neige);border:6px solid var(--nuit);box-shadow:9px 9px 0 var(--nuit);font:800 60px/1 'Bricolage Grotesque',sans-serif;letter-spacing:-.02em;color:var(--nuit);white-space:nowrap">Chiche <span style="color:var(--corail)">?</span></div>
 ${avatarImg(1,56,1160,768)}
 ${chi('defi',716,1228,640)}`});
const FORT7=`<span class="fort" style="text-shadow:4px 5px 0 var(--nuit);letter-spacing:.03em">reviennent</span>`;
Object.assign(VUES,{
'sc7':()=>SC7(`Chiche que tes clients<br>${FORT7}<br>tout le mois ?`,100,100,606),
});
