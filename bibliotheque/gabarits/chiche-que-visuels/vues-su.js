// su · stories à la une de @playwithchiche : Marques (corail), Événements (nuit), Démos (crème) · mer. 23 déc. 2026, 20 h 30 (Meringue · studio, 21 déc. 2026).
// Textes validés par Ludmila le 15 déc. (kit/docs/ligne-16-dec/posts-epingles-et-stories-a-la-une.md), mot pour mot, commande taches/pistache-20261218-0135-u23, contenu instagram-story-20261223-2030.
// 1080 × 1920, rien d'important au-dessus de 250 px ni sous 1 580 px. Aucun prix, code ni pourcentage ; aucun verre, aucune boisson ; jamais la Lettre, la Roue ni l'Horloge. Le jaune seulement en touche.
// ids : suc-* = couvertures (icône dans le cercle central) ; sum-* = Marques ; sue-* = Événements ; sud-* = Démos.
const EMO=s=>`<span class="emo">${s}</span>`;
const FC=(t,ls='.03em')=>`<span class="fort" style="text-shadow:.036em .046em 0 var(--nuit);letter-spacing:${ls}">${t}</span>`; // mot fort sur corail (neige) ou sur neige (corail)
const FN=(t)=>`<span class="fort">${t}</span>`; // mot fort sur nuit (corail, sans ombre)
const cptU=()=>cptS(1512);
const titreU=(html,o={})=>`<div class="col" style="top:${o.top||290}px;left:${o.g||64}px;right:${o.g||64}px"><h1 class="t" style="font-size:${o.s||96}px;line-height:${o.lh||1.02};text-wrap:initial;word-spacing:.07em">${html}</h1>${o.p?`<p class="p" style="margin-top:${o.mp||34}px;font-size:${o.sp||48}px;line-height:1.26;font-weight:700;text-wrap:initial">${o.p}</p>`:''}</div>`;
const mentionU=(y,t)=>`<p class="p" data-calme style="position:absolute;left:0;right:0;top:${y}px;text-align:center;font-size:31px;line-height:1.3;font-weight:600;text-wrap:initial;white-space:nowrap">${t}</p>`;
const MENTION_U='Démo créée pour Maison Flocon,<br>une marque imaginée par chiche!';
// téléphone en portrait (capture réelle), hauteur d'écran imposée si besoin
const telU=(src,l,t,w,o={})=>`<div class="tel" data-calme style="left:${l}px;top:${t}px;width:${w}px;border-radius:56px;box-shadow:14px 14px 0 ${o.ombre||'#C8472A'},0 34px 50px rgba(30,22,51,.26)"><div class="ecran" style="position:relative;border-radius:38px;${o.h?`height:${o.h}px;`:''}"><img src="a/${src}" style="${o.img||''}">${o.encoche===false?'':`<div style="position:absolute;left:50%;top:10px;width:104px;height:22px;margin-left:-52px;border-radius:11px;background:#1e1633"></div>`}</div></div>`;
// écran large (la télé du salon)
const teleU=(src,l,t,w,h,iw,o={})=>`<div class="tel" data-calme style="left:${l}px;top:${t}px;width:${w}px;border-radius:44px;box-shadow:14px 14px 0 ${o.ombre||'#ff6b4a'},0 34px 50px rgba(30,22,51,.26)"><div class="ecran" style="height:${h}px;border-radius:26px"><img src="a/${src}" style="width:${iw}px"></div></div>`;
// zone libre du sticker LIEN : une lueur douce, rien dedans
const zoneLien=(y,c='#FFFFFF',o=.9)=>svgS(lueurZ(540,y+88,300,50,c,o));
const boutonU=(html,o={})=>`<span class="bouton" style="font-size:${o.s||50}px;padding:34px 52px;${o.st||''}">${html}</span>`;
// triangle « jouer »
// badge d'entreprise (cordon, carte, silhouette)
const badge=(x,y,k=1,o={})=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M -34 -178 L 0 -112 L 34 -178" fill="none" stroke="${C}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><rect x="-62" y="-112" width="124" height="112" rx="14" fill="${o.omb||OMB}" transform="translate(10 10)"/><rect x="-62" y="-112" width="124" height="112" rx="14" fill="${W}" stroke="${N}" stroke-width="6"/><rect x="-14" y="-122" width="28" height="18" rx="6" fill="${N}"/><circle cx="-26" cy="-68" r="15" fill="${C}" stroke="${N}" stroke-width="5"/><path d="M -48 -24 Q -48 -46 -26 -46 Q -4 -46 -4 -24 Z" fill="${C}" stroke="${N}" stroke-width="5" stroke-linejoin="round"/><path d="M 10 -74 L 44 -74 M 10 -54 L 44 -54 M 10 -34 L 32 -34" stroke="${N}" stroke-width="7" stroke-linecap="round"/></g>`;
const jouer=(x,y,k=1,f=C)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M -30 -42 L 44 0 L -30 42 Z" fill="${N}" transform="translate(7 7)"/><path d="M -30 -42 L 44 0 L -30 42 Z" fill="${f}" stroke="${N}" stroke-width="7" stroke-linejoin="round"/></g>`;
// grand téléphone en picto (écran clair) : inner = motif centré
const telGrand=(x,y,k,rot,inner,omb)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})"><rect x="-56" y="-96" width="112" height="192" rx="26" fill="${omb||'#C8472A'}" transform="translate(9 9)"/><rect x="-56" y="-96" width="112" height="192" rx="26" fill="${N}" stroke="${N}" stroke-width="6"/><rect x="-45" y="-82" width="90" height="164" rx="14" fill="${W}"/><rect x="-16" y="-76" width="32" height="8" rx="4" fill="${N}"/>${inner}</g>`;
// petit QR dessiné (picto, pas un vrai code) pour une icône
const qrPicto=(x,y,s=1,o={})=>{ const c=o.c||N; const oeil=(a,b)=>`<rect x="${a}" y="${b}" width="34" height="34" rx="6" fill="none" stroke="${c}" stroke-width="9"/><rect x="${a+12}" y="${b+12}" width="10" height="10" fill="${c}"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-66" y="-66" width="132" height="132" rx="20" fill="${o.omb||OMB}" transform="translate(9 9)"/><rect x="-66" y="-66" width="132" height="132" rx="20" fill="${W}" stroke="${N}" stroke-width="7"/>${oeil(-46,-46)}${oeil(12,-46)}${oeil(-46,12)}<rect x="14" y="14" width="14" height="14" fill="${c}"/><rect x="34" y="34" width="14" height="14" fill="${C}"/><rect x="34" y="12" width="12" height="12" fill="${c}"/><rect x="12" y="36" width="12" height="12" fill="${c}"/></g>`; };

Object.assign(VUES,{
// ================= COUVERTURES (l'icône tient dans le cercle central, ~460 px) =================
'suc-marques':()=>({f:'corail',story:true,libre:[[0,0,1080,1920]],html:svgS(lueurG(540,960,330,330,'#FFB8A6',.55)+`<g transform="translate(540 1166)">${sacBoutique(0,0,2.3,{omb:N,sol:false})}</g>`)}),
'suc-evenements':()=>({f:'nuit',story:true,libre:[[0,0,1080,1920]],html:svgS(lueurG(540,960,330,330,'#FF6B4A',.2)+bulles(532,948,1.12,{f1:CR}))}),
'suc-demos':()=>({f:'neige',story:true,libre:[[0,0,1080,1920]],html:svgS(lueurG(540,960,330,330,'#FFFFFF',.95)+telGrand(470,950,2.0,-7,jouer(-4,6,.7),C)+qrPicto(646,1062,1.22,{omb:C}))}),

// ================= MARQUES · corail =================
'sum-1':()=>({f:'corail',story:true,marge:70,libre:[[0,250,1080,560]],html:cptU()+titreU(`Vous êtes une marque,<br>une boutique,<br>un commerce ?`,{s:98,top:292,p:`<span class="t" style="display:block;font-size:112px;line-height:1;margin-top:10px;letter-spacing:-.035em">Vous êtes ${FC('au bon endroit.')}</span>`,mp:40})+
 svgS(carte(540,1196,880,500,sol(500,170)+porteBoutique(0,170,.92)+
   [-306,306].map(x=>`<ellipse cx="${x}" cy="172" rx="66" ry="8" fill="${N}" opacity=".13"/><g transform="translate(${x} 170) scale(.9)">${sansSol(sapinPot(0,-1,1.5))}</g>`).join('')+
   eclat(-340,-176,12,C)+eclat(346,-166,10,C)+eclat(-226,-130,8,C)+eclat(236,-112,9,C)))}),
'sum-2':()=>({f:'corail',story:true,marge:70,libre:[[0,250,1080,760]],html:cptU()+titreU(`Le problème :<br>vos clients achètent<br>une fois… puis<br>${FC('disparaissent,')}<br>surtout en janvier.`,{s:102,top:296})+
 svgS(carte(540,1220,880,440,guirlande(-410,410,-198,18)+sol(440,134)+
   sacBoutique(-214,134,1.2,{omb:C})+`<g transform="translate(-22 104) scale(.6)">${sacBoutique(0,50,1,{omb:C,fond:C,bande:N,cm:W,rot:4})}</g>`+
   pageCalendrier(214,-14,1.05,{omb:C,rot:3})+eclat(-380,-110,12,C)+eclat(30,-128,10,C)+eclat(392,30,10,C)+eclat(64,10,8,C)))}),
'sum-3':()=>({f:'corail',story:true,marge:70,libre:[[0,250,1080,1300]],html:cptS(1530)+titreU(`chiche! crée une animation<br>interactive ${FC('qui raconte<br>votre marque :','.02em')}`,{s:78,top:280,lh:1.05,p:`un QR code, un téléphone,<br>le jeu commence.`,sp:48,mp:30})+
 svgS(carteQR(256,1048,300,'qr-cadeau-jdj.png')+fleche(484,1048,1.16,0,W)+eclat(96,790,14,CR)+eclat(420,1330,12,CR))+
 telU('cadeau-accueil.png',566,716,400)+mentionU(1412,MENTION_U)}),
'sum-4':()=>({f:'corail',story:true,marge:70,libre:[[0,250,1080,1300]],html:cptS(1530)+titreU(`Vos clients découvrent<br>vos produits ${FC('en jouant,')}`,{s:84,top:280,lh:1.05,p:`complètent leur panier<br>et reviennent pour la suite.`,sp:48,mp:30})+
 svgS(`<g transform="translate(186 1170)">${sacBoutique(0,0,.98,{omb:N})}</g>`+pageCalendrier(890,1050,.9,{omb:N,rot:4})+eclat(100,820,14,CR)+eclat(238,1330,11,CR)+eclat(984,800,12,CR)+eclat(860,1320,12,CR))+
 telU('cadeau-produit.png',340,694,400)+mentionU(1412,MENTION_U)}),
// cadre 5 : le fond de la vidéo (le jeu filmé se pose dans l'écran du téléphone, x 280 à 800, y 300 à 1 425 ; montage : bibliotheque/demos/cadeau-20261221/)
'sum-5':()=>({f:'corail',story:true,marge:70,libre:[[0,230,1080,1380]],html:
 svgS(lueurG(540,900,470,560,'#FFB8A6',.5)+eclat(120,470,17,CR)+eclat(962,560,14,CR)+eclat(150,900,12,CR)+eclat(944,1010,15,CR)+eclat(170,1330,13,CR)+eclat(930,1380,11,CR))+
 `<div class="tel" data-calme style="left:260px;top:280px;width:560px;border-radius:64px;box-shadow:16px 16px 0 #C8472A,0 40px 60px rgba(30,22,51,.28)"><div class="ecran" style="height:1125px;border-radius:44px;background:#1a1330"></div></div>`+mentionU(1482,MENTION_U)}),
'sum-6':()=>({f:'corail',story:true,marge:70,libre:[[0,250,1080,1260]],html:cptU()+titreU(`<span style="white-space:nowrap">Curieux de voir</span><br><span style="white-space:nowrap">le rendu ${FC('chez vous')} ?</span>`,{s:104,top:300,g:30,p:`Maquette offerte, sans engagement.`,sp:50,mp:38})+
 svgS(telGrand(540,890,1.66,-6,`<g transform="translate(0 62) scale(.5)">${sacBoutique(0,0,1,{sol:false,omb:C})}</g>`)+eclat(300,760,19,CR)+eclat(782,836,15,CR)+eclat(338,1040,12,CR)+eclat(736,1010,10,CR))+
 `<div class="col" style="top:1146px;left:40px;right:40px">${boutonU(`Écrivez <b>MAQUETTE</b> en message privé`,{s:48})}<div style="margin-top:34px;font-size:64px">${EMO('💛')}</div></div>
 <img data-calme src="a/chiche-noel-logo-fond-corail.png" style="position:absolute;left:400px;top:1392px;width:280px">`}),

// ================= ÉVÉNEMENTS · nuit =================
'sue-1':()=>({f:'nuit',story:true,marge:70,libre:[[0,250,1080,1260]],html:cptU()+
 svgS(lueurG(540,1180,460,190,'#FF6B4A',.22)+[214,540,866].map(x=>`<ellipse cx="${x}" cy="1300" rx="122" ry="11" fill="#0b0716" opacity=".5"/>`).join('')+
   gateau(214,1292,1.26,{sol:false})+mariee(540,1292,2.6)+bouquet(540,1236,2.2)+badge(866,1292,1.5,{omb:C})+
   eclat(90,940,15,CR)+eclat(990,960,13,CR)+eclat(378,960,10,CR)+eclat(706,966,11,CR))+
 titreU(`Vous préparez<br>${FN('un anniversaire,')}<br>${FN('un EVJF,')} une soirée<br>${FN('d’entreprise')} ?`,{s:108,top:300})}),
'sue-2':()=>({f:'nuit',story:true,marge:70,libre:[[0,250,1080,640]],html:cptU()+titreU(`Le pire dans<br>une soirée :<br>les invités qui<br>${FN('ne se parlent pas.')}`,{s:108,top:296})+
 svgS(lueurG(540,1210,440,200,'#FF6B4A',.2)+carte(540,1200,880,460,guirlande(-410,410,-208,16)+sol(460,158)+
   cloison(-213,-124,158)+cloison(0,-124,158)+cloison(213,-124,158)+
   perso(-322,158,N,1.9,'dos',{echarpe:W})+perso(-106,158,C,1.9,'bas',{bonnet:N})+petitTel(-106,138,1.3,-6)+
   perso(106,158,N,1.9,'bas',{echarpe:W})+petitTel(106,134,1.3,6)+perso(322,158,C,1.9,'neutre',{bonnet:N},5),{ombre:C}))}),
'sue-3':()=>({f:'nuit',story:true,marge:70,libre:[[0,250,1080,1300]],html:cptS(1530)+titreU(`Avec chiche!,<br>${FN('un QR code suffit :')}`,{s:96,top:286,p:`le jeu commence,<br>les équipes se mélangent.`,sp:50,mp:30})+
 svgS(lueurG(700,1050,360,330,'#FF6B4A',.22)+carte(256,1050,312,312,`<image href="a/qr-sapin.png" x="-120" y="-120" width="240" height="240" image-rendering="pixelated"/>`,{neige:true,ombre:C})+fleche(486,1050,1.16)+eclat(96,800,14,C)+eclat(424,1320,12,C))+
 telU('sapin-accueil-21dec.png',566,704,400,{ombre:'#ff6b4a'})+mentionU(1412,MENTION_U)}),
'sue-4':()=>({f:'nuit',story:true,marge:70,libre:[[0,250,1080,620]],html:cptU()+
 svgS(lueurG(540,1190,440,220,'#FF6B4A',.2)+carte(540,1170,880,540,guirlande(-410,410,-248,16)+sol(540,186)+confettis(-150,-110,480,170,16,123)+
   perso(-318,186,C,1.72,'rire',{bonnet:N})+perso(-200,186,N,1.72,'rire',{echarpe:W})+perso(-82,186,C,1.72,'rire',{echarpe:N})+perso(36,186,N,1.72,'rire',{bonnet:C})+
   photoSouvenir(266,-28,1.04,6,{omb:C})+eclat(-386,-180,12,C)+eclat(392,-190,10,C),{ombre:C}))+
 titreU(`Des défis, des rires,<br>et des invités<br>qui repartent avec<br>${FN('un souvenir commun.')}`,{s:100,top:300,lh:1.04})}),
'sue-6':()=>({f:'nuit',story:true,marge:70,libre:[[0,250,1080,1260]],html:cptU()+
 svgS(lueurG(540,540,400,220,'#FF6B4A',.2)+bulles(540,540,1.05,{f1:CR})+confettis(170,540,130,300,6,31,[C,CR,C,W])+confettis(910,540,130,300,6,203,[C,CR,C,W])+eclat(150,360,15,C)+eclat(930,380,13,C))+
 `<div class="col" style="top:790px;left:40px;right:40px"><h1 class="t" style="font-size:98px;line-height:1.16;text-wrap:initial;word-spacing:.07em">Écrivez <span style="display:inline-block;padding:.14em .28em .1em;line-height:1;border-radius:.3em;background:var(--corail);color:var(--blanc);box-shadow:.07em .07em 0 var(--neige);letter-spacing:0">FÊTE</span><br>en message privé,</h1>
 <p class="t" style="font-size:74px;line-height:1.1;margin-top:44px;text-wrap:initial;word-spacing:.07em;letter-spacing:-.03em">je vous montre ce qu’on<br>peut créer ${FN('pour la vôtre.')} ${EMO('💛')}</p></div>
 <img data-calme src="a/chiche-noel-logo-fond-nuit.png" style="position:absolute;left:400px;top:1380px;width:280px">`}),

// ================= DÉMOS · crème =================
'sud-1':()=>({f:'neige',story:true,marge:70,libre:[[0,250,1080,1260]],html:cptU()+titreU(`Ici, on ne<br>décrit pas.`,{s:150,top:330,lh:.98,p:`<span class="t" style="display:block;font-size:190px;line-height:1;letter-spacing:-.035em">${FC('On joue.')}</span>`,mp:30})+
 svgS(lueurG(540,1210,380,200,'#FF6B4A',.16)+telGrand(540,1170,2.1,-6,jouer(-4,6,.72),C)+eclat(250,1010,19,C)+eclat(836,1070,15,C)+eclat(286,1350,12,C)+eclat(800,1330,11,C))}),
'sud-2':()=>({f:'neige',story:true,marge:70,libre:[[0,1240,1080,260],[0,250,1080,1050]],html:cptS(1506)+
 svgS(lueur(540,960,420,300,'#FFFFFF',.95)+eclat(110,790,15,C)+eclat(972,840,12,C)+eclat(124,1130,11,C)+eclat(960,1110,13,C))+
 titreU(`Le Sapin<br>${FC('qui s’illumine')}`,{s:112,top:270,lh:1,p:`pour vos pots de Noël,<br>fêtes d’équipe et réveillons`,sp:44,mp:26})+
 telU('sapin-brille.png',260,694,560,{ombre:'#ff6b4a',encoche:false})+zoneLien(1296)}),
'sud-3':()=>({f:'neige',story:true,marge:70,libre:[[0,1240,1080,260],[0,250,1080,1050]],html:cptS(1506)+
 svgS(lueur(540,980,400,290,'#FFFFFF',.95)+eclat(110,800,15,C)+eclat(972,850,12,C)+eclat(124,1150,11,C)+eclat(960,1130,13,C))+
 titreU(`Le Lutin<br>${FC('secret')}`,{s:124,top:270,lh:1,p:`pour l’échange de cadeaux<br>d’une équipe ou d’une famille`,sp:44,mp:26})+
 telU('lutin-tirage.png',295,716,490,{ombre:'#ff6b4a',encoche:false,h:470,img:'width:537px;max-width:none;margin-left:-43.5px;margin-top:-186px'})+zoneLien(1296)}),
'sud-4':()=>({f:'neige',story:true,marge:70,libre:[[0,1230,1080,270],[0,250,1080,1050]],html:cptS(1506)+
 svgS(lueur(540,950,430,290,'#FFFFFF',.95)+eclat(78,760,15,C)+eclat(1004,720,12,C))+
 titreU(`L’étoile du sapin<br>${FC('a disparu')}`,{s:106,top:262,lh:1,p:`une enquête en famille,<br>dès 7 ans`,sp:44,mp:24})+
 teleU('etoile-accueil.png',140,668,800,512,760)+zoneLien(1296)}),
'sud-5':()=>({f:'neige',story:true,marge:70,libre:[[0,1270,1080,250],[0,250,1080,1080]],html:cptS(1524)+
 svgS(lueur(540,980,430,300,'#FFFFFF',.95)+eclat(70,760,14,C)+eclat(1010,740,12,C))+
 titreU(`Le chalet<br>${FC('des secrets')}`,{s:118,top:262,lh:1,p:`un mystère pour votre 31<br>entre amis`,sp:44,mp:24})+
 teleU('chalet-vote.png',163,680,754,584,714)+zoneLien(1330)}),
'sud-6':()=>({f:'neige',story:true,marge:70,libre:[[0,250,1080,1260]],html:cptU()+titreU(`Tous nos jeux<br>se testent<br>${FC('sans application')}<br>à télécharger.`,{s:116,top:310})+
 svgS(lueurG(540,1210,400,190,'#FF6B4A',.14)+qrPicto(270,1190,1.9,{omb:C})+fleche(520,1190,1.5)+telGrand(762,1190,1.74,5,jouer(-4,6,.7),C)+coche(896,1000,1.7)+eclat(130,980,15,C)+eclat(950,1410,13,C))}),
'sud-7':()=>({f:'neige',story:true,marge:70,libre:[[0,250,1080,1260]],html:cptU()+titreU(`Un jeu comme celui-ci,<br>${FC('pour votre marque')}<br>ou ${FC('pour votre fête')} ?`,{s:96,top:380,lh:1.08})+
 `<div class="col" style="top:826px;left:40px;right:40px"><div style="display:flex;gap:36px;align-items:center">${boutonU(`<b>MAQUETTE</b>`,{s:68})}<span class="t" style="font-size:64px">ou</span>${boutonU(`<b>FÊTE</b>`,{s:68})}</div>
 <p class="p" style="margin-top:60px;font-size:62px;font-weight:700">en message privé. ${EMO('💛')}</p></div>
 ${svgS(lueurG(540,900,420,150,'#FF6B4A',.12)+eclat(120,760,15,C)+eclat(960,740,13,C)+eclat(150,1180,12,C)+eclat(930,1200,13,C))}
 <img data-calme src="a/chiche-noel-logo-fond-clair.png" style="position:absolute;left:385px;top:1290px;width:310px">`}),
});
