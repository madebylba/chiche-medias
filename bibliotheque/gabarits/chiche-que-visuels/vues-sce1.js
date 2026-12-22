// Couverture du reel épinglé n° 1 « Je ne crée pas des jeux. » (1080 × 1920, fond corail), contenu instagram-20261223-1800,
// commande taches/pistache-20261218-0135-c1. Meringue · studio, mar. 22 déc. 2026 (passage de 7 h 35).
// Ce n'est pas un épisode de la série : ni pastille « Épisode N », ni ligne de la série, ni bulle « Chiche ? ».
// Même famille que les épinglés n° 2 et n° 3 (première ligne nuit, suite en mot fort neige à ombre nuit) ; le logo du Kit Noël au-dessus du titre.
// Tout ce qui compte tient dans les deux recadrages : grille 3:4 (y 240 à 1680) et fil 4:5 (y 285 à 1635).
// Après relecture neuve (7, corrigé une fois) : le menton garde de l'air dans le 4:5 (avatar à 950 px de haut, a/pose1-g.png fait par prep-sce1.py),
// le corps de chiche est franchement coupé par les deux recadrages (comme sur sc7), l'épaule gauche sort du cadre, le logo est à 60 px du bord du 4:5.
const SCE1=()=>({f:'corail',story:true,graine:4242,marge:70,libre:[[0,300,1080,760],[500,960,240,240]],html:`
 <img data-calme src="a/chiche-noel-logo-fond-corail.png" style="position:absolute;left:395px;top:345px;width:290px">
 <div class="col" style="top:448px;left:30px;right:30px">
 <h1 class="t" id="titreC" style="font-size:174px;line-height:.95;text-wrap:initial;white-space:nowrap;word-spacing:.04em">Je ne crée<br><span class="fort" style="text-shadow:.034em .042em 0 var(--nuit);letter-spacing:-.012em">pas des<br>jeux.</span></h1></div>
 ${svgS(lueurG(330,1540,450,400,'#FFB8A6',.6)+lueurG(880,1560,230,320,'#FFB8A6',.5)+eclat(992,1020,15,W)+eclat(934,372,13,W)+eclat(146,392,11,W)+eclat(70,930,14,W))}
 <img class="chi" data-calme src="a/pose1-g.png" style="left:-110px;top:972px;height:950px">
 ${chi('defi',716,1210,660)}`});
Object.assign(VUES,{ 'sce1':()=>SCE1() });
