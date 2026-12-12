// Couverture de l'épisode 4 « Chiche que tes enfants y croient encore cette année ? » (1080 × 1920, fond neige),
// faite le sam. 12 déc. 2026 (passage de 20 h 35) sur le modèle de sc2 et sc3. Première couverture de la série sur neige :
// texte nuit, mots forts en corail avec une ombre décalée nuit (comme sc3 : sans elle, le corail sur crème se lit mal en vignette),
// pastille corail à texte nuit et ombre nuit, bulle blanche à ombre corail.
// Décor propre à la vue (les petits anneaux gris du fond neige faisaient « bulles » à cette taille : masqués ici) :
// éclats à 4 branches et points pleins en corail, quelques points nuit à 25 %, posés à la main loin des textes ;
// (relecture : 6 éclats de 36 px au plus et 11 points, pas plus, sinon la vue fait « confettis » à côté de sc2 et sc3)
// halo corail doux derrière le titre et lueurs corail derrière les personnages.
const decorSc4=()=>{ const E=[[262,92,18],[922,206,15],[112,452,10],[968,448,9],[790,905,15],[236,930,14]];
  const P=[[150,236,8],[420,112,6],[700,128,9],[852,330,7],[70,640,7],[1020,680,8],[468,900,6],[90,860,9],[1000,860,6],[330,1090,7]];
  const Q=[[610,84,6],[330,250,5],[1012,300,6],[56,300,5]];
  return E.map(([x,y,r])=>eclat(x,y,r,C,.9)).join('')+P.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${C}" opacity=".7"/>`).join('')+Q.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${N}" opacity=".25"/>`).join(''); };
Object.assign(VUES,{
'sc4':()=>({f:'neige',story:true,html:`<style>#neige .fl{display:none}</style>
 ${svgS(lueur(540,645,400,300,'#FF6B4A',.07)+lueur(400,1620,440,320,'#FF6B4A',.2)+lueur(870,1560,250,310,'#FF6B4A',.17))}
 ${svgS(decorSc4())}
 <div class="col" style="top:296px;left:40px;right:40px">
 <span class="etq" style="font:800 42px/1 'Bricolage Grotesque',sans-serif;letter-spacing:.05em;padding:22px 46px;border-width:6px;color:var(--nuit);box-shadow:9px 9px 0 var(--nuit)">Épisode 4</span>
 <h1 class="t" id="titreC" style="font-size:98px;margin-top:105px;line-height:1.02;text-wrap:initial;white-space:nowrap">Chiche que tes <span class="fort" style="text-shadow:4px 5px 0 var(--nuit)">enfants</span><br><span class="fort" style="text-shadow:4px 5px 0 var(--nuit)">y croient encore</span><br>cette année ?</h1></div>
 <p class="p" data-calme style="position:absolute;left:0;right:0;top:986px;text-align:center;font-size:39px;font-weight:600;white-space:nowrap">« Chiche que… ? » · la série de Noël de chiche!</p>
 <div data-calme style="position:absolute;left:652px;top:1070px;padding:16px 34px 20px;border-radius:26px;background:var(--blanc);border:6px solid var(--nuit);box-shadow:9px 9px 0 var(--corail);font:800 60px/1 'Bricolage Grotesque',sans-serif;letter-spacing:-.02em;color:var(--nuit);white-space:nowrap">Chiche <span style="color:var(--corail)">?</span></div>
 <img class="chi" data-calme src="a/pose1.png" style="left:56px;top:1160px;height:768px">
 ${chi('defi',716,1228,640)}`}),
});
