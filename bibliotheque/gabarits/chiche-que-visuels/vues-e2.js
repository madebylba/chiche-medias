// e2 · carrousel épinglé n° 2 « Vos clients reviennent. » · corail · lun. 21 déc. 2026, 18 h (Meringue · studio, 21 déc. 2026).
// Textes mot pour mot de la commande de Pistache (taches/pistache-20261218-0135-e2, contenu instagram-20261221-1800). 5 vues JPEG 1080 × 1350.
// Sans chiche ni avatar. Aucun prix, code, pourcentage. Captures réelles du jeu de boutique « Le cadeau parfait » (jeux.playwithchiche.com/cadeau/, 390 × 844 ×3).
const MENTION_E2='Boutique de démo : Maison Flocon, imaginée par chiche!';
// ---- pictos de boutique
// sac de boutique : (x,y) = milieu du bas
function sacBoutique(x,y,k=1,o={}){ const om=o.omb||OMB, f=o.fond||W;
  return `<g transform="translate(${x} ${y}) scale(${k}) rotate(${o.rot||0})">${o.sol===false?'':`<ellipse cx="4" cy="2" rx="96" ry="9" fill="${N}" opacity=".13"/>`}
  <path d="M -40 -168 C -40 -236 40 -236 40 -168" fill="none" stroke="${N}" stroke-width="8" stroke-linecap="round"/>
  <path d="M -72 -170 L 72 -170 L 84 0 L -84 0 Z" fill="${om}" transform="translate(11 11)"/>
  <path d="M -72 -170 L 72 -170 L 84 0 L -84 0 Z" fill="${f}" stroke="${N}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M -72 -170 L 72 -170 L 74.4 -136 L -74.4 -136 Z" fill="${o.bande||C}" stroke="${N}" stroke-width="7" stroke-linejoin="round"/>
  <circle cx="-40" cy="-153" r="6" fill="${N}"/><circle cx="40" cy="-153" r="6" fill="${N}"/>
  ${o.motif===undefined?flocon(0,-66,1.12,o.cm||C):o.motif}</g>`; }
// page de calendrier : (x,y) = centre ; o.mois = texte du bandeau
function pageCalendrier(x,y,k=1,o={}){ const om=o.omb||OMB, w=196, h=214; let g='';
  for(let r=0;r<3;r++) for(let c=0;c<5;c++){ const cx=-64+c*32, cy=-8+r*34; const sel=(r===1&&c===2);
    g+= sel? `<circle cx="${cx}" cy="${cy}" r="14" fill="${C}" stroke="${N}" stroke-width="4"/>` : `<circle cx="${cx}" cy="${cy}" r="7" fill="${N}" opacity=".22"/>`; }
  return `<g transform="translate(${x} ${y}) scale(${k}) rotate(${o.rot||0})">
  <rect x="${-w/2+11}" y="${-h/2+11}" width="${w}" height="${h}" rx="18" fill="${om}"/>
  <rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="18" fill="${W}" stroke="${N}" stroke-width="7"/>
  <path d="M ${-w/2} ${-h/2+62} L ${-w/2} ${-h/2+18} Q ${-w/2} ${-h/2} ${-w/2+18} ${-h/2} L ${w/2-18} ${-h/2} Q ${w/2} ${-h/2} ${w/2} ${-h/2+18} L ${w/2} ${-h/2+62} Z" fill="${N}" stroke="${N}" stroke-width="7" stroke-linejoin="round"/>
  <text x="0" y="${-h/2+44}" text-anchor="middle" font-family="'Bricolage Grotesque',sans-serif" font-weight="800" font-size="31" letter-spacing="1.5" fill="${W}">${o.mois||'JANVIER'}</text>
  <rect x="-56" y="${-h/2-16}" width="13" height="34" rx="6.5" fill="${W}" stroke="${N}" stroke-width="5"/><rect x="43" y="${-h/2-16}" width="13" height="34" rx="6.5" fill="${W}" stroke="${N}" stroke-width="5"/>
  ${g}</g>`; }
// porte de boutique avec son store : (x,y) = milieu du seuil
function porteBoutique(x,y,k=1){ const L=196; let st='';
  for(let i=0;i<7;i++){ const x0=-L+i*(2*L/7), x1=x0+2*L/7; st+=`<path d="M ${x0} -372 L ${x1} -372 L ${x1} -316 A ${L/7} 22 0 0 1 ${x0} -316 Z" fill="${i%2?W:C}" stroke="${N}" stroke-width="6" stroke-linejoin="round"/>`; }
  const vitr=(cx)=>`<rect x="${cx-44}" y="-232" width="88" height="128" rx="10" fill="#2E2450" stroke="${N}" stroke-width="6"/><path d="M ${cx-26} -214 L ${cx-4} -214" stroke="${W}" stroke-width="5" stroke-linecap="round" opacity=".3"/><circle cx="${cx}" cy="-150" r="30" fill="#FFF3D6" opacity=".16"/><g transform="translate(${cx} -116) scale(.36)">${sacBoutique(0,0,1,{sol:false,omb:'#2E2450',fond:CR,cm:C})}</g><rect x="${cx-54}" y="-106" width="108" height="14" rx="7" fill="${W}" stroke="${N}" stroke-width="5"/>`;
  return `<g transform="translate(${x} ${y}) scale(${k})"><ellipse cx="0" cy="6" rx="230" ry="10" fill="${N}" opacity=".12"/>
  <rect x="-178" y="-318" width="356" height="318" fill="${CR}" stroke="${N}" stroke-width="7"/>
  ${vitr(-116)}${vitr(116)}
  <rect x="-58" y="-250" width="116" height="250" rx="10" fill="${C}" stroke="${N}" stroke-width="7"/>
  <rect x="-38" y="-228" width="76" height="112" rx="8" fill="#2E2450" stroke="${N}" stroke-width="5"/><path d="M -24 -212 L -2 -212" stroke="${W}" stroke-width="5" stroke-linecap="round" opacity=".3"/>
  <g transform="translate(0 -166)">${flocon(0,0,.62,CR)}</g>
  <path d="M -38 -96 L 38 -96 M -38 -22 L 38 -22" stroke="${N}" stroke-width="4" opacity=".28"/>
  <circle cx="36" cy="-70" r="9" fill="${W}" stroke="${N}" stroke-width="4.5"/>
  <rect x="-92" y="-6" width="184" height="16" rx="6" fill="${W}" stroke="${N}" stroke-width="6"/>
  ${st}<rect x="${-L-6}" y="-386" width="${2*L+12}" height="20" rx="8" fill="${N}"/>
  ${neigeCap(0,-386,2*L)}</g>`; }
// carte du QR code (vrai QR, à plat, testé)
const carteQR=(x,y,c,src,o={})=>carte(x,y,c,c,`<image href="a/${src}" x="${-c/2+36}" y="${-c/2+36}" width="${c-72}" height="${c-72}" image-rendering="pixelated"/>`,{neige:true,...o});
// téléphone en portrait avec sa capture réelle : encoche, ombre décalée au choix (sur corail : corail foncé, l'ombre nuit se fondait dans le corps)
const tel2=(src,l,t,w,o={})=>`<div class="tel" data-calme style="left:${l}px;top:${t}px;width:${w}px;border-radius:52px;box-shadow:13px 13px 0 ${o.ombre||'#C8472A'},0 34px 50px rgba(30,22,51,.26)"><div class="ecran" style="position:relative;border-radius:34px"><img src="a/${src}"><div style="position:absolute;left:50%;top:9px;width:92px;height:20px;margin-left:-46px;border-radius:10px;background:#1e1633"></div></div></div>`;
// téléphone en picto, écran clair, avec un motif (pas une capture)
const telPicto=(x,y,k,rot,inner)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})"><rect x="-56" y="-96" width="112" height="192" rx="26" fill="#C8472A" transform="translate(10 10)"/><rect x="-56" y="-96" width="112" height="192" rx="26" fill="${N}" stroke="${N}" stroke-width="6"/><rect x="-45" y="-82" width="90" height="164" rx="14" fill="${W}"/><rect x="-16" y="-76" width="32" height="8" rx="4" fill="${N}"/>${inner}</g>`;

Object.assign(VUES,{
'e2-1':()=>({f:'corail',marge:70,libre:[[0,110,1080,560],[0,690,130,150]],html:pied(1,5)+`<div class="col" style="top:132px;left:70px;right:70px">
 <h1 class="t" style="font-size:158px;text-wrap:initial;line-height:.98">Vos clients<br><span class="fort" style="text-shadow:6px 7px 0 var(--nuit);letter-spacing:.035em">reviennent.</span></h1>
 <p class="p" style="margin-top:38px;font-size:43px;max-width:860px;text-wrap:initial">Vos clients ont acheté pour Noël.<br><b>Et en janvier, ils reviennent pour quoi ?</b></p></div>
 ${svg(carte(540,972,860,440,guirlande(-400,400,-198,18)+sol(440,134)+
   sacBoutique(-214,134,1.2,{omb:C})+
   `<g transform="translate(-22 104) scale(.6)">${sacBoutique(0,50,1,{omb:C,fond:C,bande:N,cm:W,rot:4})}</g>`+
   pageCalendrier(214,-14,1.05,{omb:C,rot:3})+
   eclat(-380,-110,12,C)+eclat(30,-128,10,C)+eclat(392,30,10,C)+eclat(64,10,8,C)))}`}),

'e2-2':()=>({f:'corail',marge:70,libre:[[0,520,1080,130],[860,50,220,110],[940,380,140,150]],html:pied(2,5)+`<div class="col" style="top:128px;left:80px;right:80px">
 <p class="t" style="font-size:66px;line-height:1.06;text-wrap:initial;letter-spacing:-.03em">Le problème n’est pas<br>de vendre une fois.</p>
 <h1 class="t" style="font-size:98px;margin-top:30px;text-wrap:initial">C’est de donner une<br>${FORTC('raison de revenir.','.03em')}</h1></div>
 ${svg(carte(540,930,860,500,sol(500,170)+
   porteBoutique(0,170,.92)+
   [-306,306].map(x=>`<ellipse cx="${x}" cy="172" rx="66" ry="8" fill="${N}" opacity=".13"/><g transform="translate(${x} 170) scale(.9)">${sansSol(sapinPot(0,-1,1.5))}</g>`).join('')+
   eclat(-340,-176,12,C)+eclat(346,-166,10,C)+eclat(-226,-130,8,C)+eclat(236,-112,9,C)))}`}),

'e2-3':()=>({f:'corail',marge:70,libre:[[0,430,1080,760]],html:pied(3,5)+`<div class="col" style="top:118px;left:76px;right:76px">
 <h1 class="t" style="font-size:72px;line-height:1.04;text-wrap:initial">chiche! crée une animation<br>interactive ${FORTC('à l’image<br>de votre marque.','.02em')}</h1>
 <p class="p" style="margin-top:28px;font-size:42px;font-weight:700">Un QR code, un téléphone, le jeu commence.</p></div>
 ${svg(carteQR(262,790,276,'qr-cadeau-jdj.png')+fleche(476,790,1.02,0,W)+eclat(112,560,13,CR)+eclat(404,1010,11,CR)+eclat(150,1040,9,CR)+eclat(1008,520,11,CR))}
 ${tel2('cadeau-accueil.png',552,452,400)}
 <span class="mention" data-calme style="top:1166px;font-size:26px;border-color:rgba(30,22,51,.6)">${MENTION_E2}</span>`}),

'e2-4':()=>({f:'corail',marge:70,libre:[[0,430,1080,760]],html:pied(4,5)+`<div class="col" style="top:118px;left:76px;right:76px">
 <h1 class="t" style="font-size:72px;line-height:1.04;text-wrap:initial">Vos clients découvrent<br>vos produits ${FORTC('en jouant,','.03em')}</h1>
 <p class="p" style="margin-top:26px;font-size:42px;font-weight:700;text-wrap:initial">complètent leur panier,<br>et reviennent pour la suite.</p></div>
 ${svg(`<g transform="translate(180 900)">${sacBoutique(0,0,.94,{omb:N})}</g>`+pageCalendrier(896,800,.86,{omb:N,rot:4})+eclat(112,620,13,CR)+eclat(250,1010,10,CR)+eclat(972,600,11,CR)+eclat(850,1000,12,CR))}
 ${tel2('cadeau-produit.png',340,446,400)}
 <span class="mention" data-calme style="top:1186px;font-size:26px;border-color:rgba(30,22,51,.6)">${MENTION_E2}</span>`}),

'e2-5':()=>({f:'corail',marge:70,graine:4242,libre:[[880,940,200,170],[0,440,1080,460]],html:pied(5,5)+`<div class="col" style="top:150px;left:40px;right:40px">
 <h1 class="t" style="font-size:102px;text-wrap:initial;white-space:nowrap;word-spacing:.06em">Curieux de voir<br>le rendu ${FORTC('chez vous','.03em')} ?</h1>
 <p class="p" style="margin-top:34px;font-size:46px;font-weight:700">Maquette offerte, sans engagement.</p></div>
 ${svg(telPicto(540,706,1.74,-6,`<g transform="translate(0 62) scale(.5)">${sacBoutique(0,0,1,{sol:false,omb:C})}</g>`)+eclat(312,560,19,CR)+eclat(772,640,15,CR)+eclat(352,838,12,CR)+eclat(724,808,10,CR)+eclat(250,700,9,CR))}
 <div class="col" style="top:938px"><span class="bouton" style="font-size:44px;padding:30px 46px">Écrivez <b>MAQUETTE</b> en message privé</span></div>
 <img data-calme src="a/chiche-noel-logo-fond-corail.png" style="position:absolute;left:395px;top:1104px;width:290px">`}),
});
