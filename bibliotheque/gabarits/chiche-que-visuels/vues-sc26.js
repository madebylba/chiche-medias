// Couverture du reel « Ton 31, en mystère » (1080 × 1920, fond nuit), le jeu en action du sam. 26 déc. 2026, contenu instagram-20261226-1800,
// commande taches/pistache-20261218-0135-c26. Meringue · studio, mer. 23 déc. 2026 (passage de 11 h 35).
// Ce n'est pas un épisode de la série : ni pastille, ni ligne de la série, ni bulle « Chiche ? ». Même famille que sce1 (logo du Kit Noël, titre en gros),
// sur nuit : titre crème, « mystère » en or (soleil, en touche), la télé du salon avec la vraie capture de l'écran titre du chalet des secrets
// (a/chalet-titre.png, capture-chalet-titre.js), chiche qui surgit derrière la télé. Aucun prix, aucune boisson.
// Tout ce qui compte tient dans les deux recadrages : grille 3:4 (y 240 à 1680) et fil 4:5 (y 285 à 1635).
const SC26_OR='#FFC93C';
// meuble bas sous la télé : aplat ciel (#2A2145), liseré crème, ombre décalée corail ; il sort franchement des deux recadrages
const meubleTele=(x,y,w,h)=>`<g transform="translate(${x} ${y})"><rect x="${-w/2+13}" y="13" width="${w}" height="${h}" rx="18" fill="${C}"/>
  <rect x="${-w/2}" y="0" width="${w}" height="${h}" rx="18" fill="#2A2145" stroke="${CR}" stroke-width="6"/>
  <path d="M 0 3 L 0 ${h-3}" stroke="${CR}" stroke-width="6"/>
  <rect x="-160" y="46" width="100" height="14" rx="7" fill="${CR}"/><rect x="60" y="46" width="100" height="14" rx="7" fill="${CR}"/></g>`;
// petit cadeau posé sur le meuble (crème, ruban corail, sans contour nuit : à cette taille, le picto « cadeau » du Lutin se brouillait)
const petitCadeau26=(x,y)=>`<g transform="translate(${x} ${y})"><rect x="-31" y="-46" width="62" height="46" rx="7" fill="${CR}"/><rect x="-36" y="-62" width="72" height="20" rx="7" fill="${W}"/><rect x="-36" y="-44" width="72" height="4" fill="${N}" opacity=".14"/>
  <rect x="-7" y="-62" width="14" height="62" fill="${C}"/><path d="M 0 -62 C -8 -86 -34 -84 -26 -68 C -22 -60 -8 -60 0 -62 C 8 -86 34 -84 26 -68 C 22 -60 8 -60 0 -62 Z" fill="${C}"/></g>`;
// Réglages : haut de chiche (440 px de haut), haut de la télé, haut du meuble. chiche surgit derrière la télé : seuls la neige, les yeux et les mains dépassent.
// Le bord de la télé passe entre le bas des yeux (rangée 449 de la pose) et le haut des joues (rangée 465) : plus bas, un bout de joue corail fait tache.
const SC26_CH=855, SC26_TV=1022, SC26_MB=1534;
const SC26=()=>({f:'nuit',story:true,graine:2631,marge:70,libre:[[0,300,1080,560],[60,840,960,960],[740,60,300,180]],html:`
 <style>.cadre.f-nuit{background:radial-gradient(78% 40% at 50% 108%,rgba(255,107,74,.40),transparent 72%),radial-gradient(60% 42% at 12% 6%,rgba(207,198,221,.13),transparent 70%),linear-gradient(180deg,#2A2145 0%,#231A3C 30%,#1E1633 58%,#170F2A 100%)}</style>
 <img data-calme src="a/chiche-noel-logo-fond-nuit.png" style="position:absolute;left:395px;top:343px;width:290px">
 <div class="col" style="top:430px;left:20px;right:20px">
 <h1 class="t" id="titreC" style="font-size:190px;line-height:1.02;text-wrap:initial;white-space:nowrap;word-spacing:.07em;color:var(--neige)"><span style="position:relative;left:10px">Ton 31<span style="margin-left:.035em">,</span></span><br>en <span style="color:${SC26_OR}">mystère</span></h1></div>
 ${svgS(lueurG(540,SC26_TV+240,430,270,'#FF6B4A',.20)+lueurG(540,SC26_TV+240,250,170,'#FFC93C',.10)+lueurG(640,SC26_CH+100,170,110,'#FF6B4A',.28)+eclat(92,930,15,'#FFE9A3')+eclat(1000,1130,13,'#FFE9A3')+eclat(84,1400,12,'#FFE9A3')+eclat(968,392,12,'#FFE9A3')+eclat(128,372,10,'#FFE9A3')+eclat(262,912,12,'#FFE9A3')+eclat(404,982,8,'#FFE9A3')+eclat(888,138,12,'#FFE9A3')+eclat(206,172,10,'#FFE9A3'))}
 ${chi('surgit',503,SC26_CH,440)}
 ${svgS(meubleTele(540,SC26_MB,920,270))}
 <div class="tel" data-calme style="left:207px;top:${SC26_TV}px;width:666px;padding:20px 20px 40px;background:#3A3060;border-radius:44px;box-shadow:0 0 0 3px #1E1633,10px 10px 0 3px #ff6b4a,0 0 90px rgba(255,150,90,.22),0 30px 44px rgba(8,5,18,.5)"><div class="ecran" style="height:413px;border-radius:22px"><img src="a/chalet-titre.png" style="width:614px"></div><i style="position:absolute;right:46px;bottom:13px;width:14px;height:14px;border-radius:50%;background:var(--corail)"></i></div>
 ${svgS(`<rect x="290" y="${SC26_MB-22}" width="110" height="22" rx="8" fill="${CR}"/><rect x="680" y="${SC26_MB-22}" width="110" height="22" rx="8" fill="${CR}"/>`+petitCadeau26(940,SC26_MB-3))}`});
Object.assign(VUES,{ 'sc26':()=>SC26() });
