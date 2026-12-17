// Couverture de l'épisode 8 « Chiche que ta salle affiche complet le 31 ? » (1080 × 1920, fond neige),
// faite le jeu. 17 déc. 2026 (passage de 7 h 35) sur le modèle de sc4 (neige) : texte nuit, pastille corail à texte et ombre nuit,
// un seul groupe de mots forts (« affiche complet ») en corail avec une ombre décalée nuit, bulle blanche à ombre corail,
// décor propre au fond neige (éclats et points corail, posés à la main loin des textes), halo corail doux derrière le titre.
// Fond neige : fondCouverture de la fiche et commande c8 (ven. 18 : carrousel corail à 12 h → ép. 8 neige à 18 h → reel nuit à 19 h 30).
// Après relecture neuve (grille fixe de 8 points) : le point corail de droite quitte la ligne de base du mot fort (il se lisait comme un point final),
// celui de gauche descend sous la 2e ligne (il faisait puce devant « affiche »), interlettrage du mot fort à .04em (le groupe « ffi » faisait masse).
// Aucune boisson, aucun verre, aucun prix à l'image.
const decorSc8=()=>{ const E=[[262,92,18],[922,206,15],[112,452,10],[968,448,9],[790,905,15],[236,930,14]];
  const P=[[150,236,8],[420,112,6],[700,128,9],[852,330,7],[58,748,7],[1024,590,8],[468,900,6],[90,860,9],[1000,860,6],[330,1090,7]];
  const Q=[[610,84,6],[330,250,5],[1012,300,6],[56,300,5]];
  return E.map(([x,y,r])=>eclat(x,y,r,C,.9)).join('')+P.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${C}" opacity=".7"/>`).join('')+Q.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${N}" opacity=".25"/>`).join(''); };
const FORT8=`<span class="fort" style="text-shadow:4px 5px 0 var(--nuit);letter-spacing:.04em">affiche complet</span>`;
Object.assign(VUES,{
'sc8':()=>({f:'neige',story:true,html:`<style>#neige .fl{display:none}</style>
 ${svgS(lueur(540,645,400,300,'#FF6B4A',.07)+lueur(400,1620,440,320,'#FF6B4A',.2)+lueur(870,1560,250,310,'#FF6B4A',.17))}
 ${svgS(decorSc8())}
 <div class="col" style="top:296px;left:40px;right:40px">
 <span class="etq" style="font:800 42px/1 'Bricolage Grotesque',sans-serif;letter-spacing:.05em;padding:22px 46px;border-width:6px;color:var(--nuit);box-shadow:9px 9px 0 var(--nuit)">Épisode 8</span>
 <h1 class="t" id="titreC" style="font-size:100px;margin-top:100px;line-height:1.02;text-wrap:initial;white-space:nowrap">Chiche que ta salle<br>${FORT8}<br>le 31 ?</h1></div>
 <p class="p" data-calme style="position:absolute;left:0;right:0;top:986px;text-align:center;font-size:39px;font-weight:600;white-space:nowrap">« Chiche que… ? » · la série de Noël de chiche!</p>
 <div data-calme style="position:absolute;left:652px;top:1070px;padding:16px 34px 20px;border-radius:26px;background:var(--blanc);border:6px solid var(--nuit);box-shadow:9px 9px 0 var(--corail);font:800 60px/1 'Bricolage Grotesque',sans-serif;letter-spacing:-.02em;color:var(--nuit);white-space:nowrap">Chiche <span style="color:var(--corail)">?</span></div>
 <img class="chi" data-calme src="a/pose1.png" style="left:56px;top:1160px;height:768px">
 ${chi('defi',716,1228,640)}`}),
});
