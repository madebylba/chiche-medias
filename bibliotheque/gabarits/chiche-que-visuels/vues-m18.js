// m18 · « Le 31, on s'endort avant minuit ? » · corail · carrousel du 31 (prévu le ven. 18 déc. 2026, à reprogrammer) (Meringue · studio).
// 19 déc. 2026 : titre de la vue 1 refait (remarque de Ludmila ; nouveau titre de Pistache, taches/pistache-20261219-0725-m18b). Avant : « Ton 31 va s'endormir avant minuit ? ». Vues 2 à 7 inchangées.
// Textes mot pour mot de la commande de Pistache (taches/pistache-20261211-0135-m18, contenu instagram-20261218-1200). 7 vues JPEG 1080 × 1350.
// Sans chiche ni avatar (pas d'étiquette IA). Aucune boisson, aucun verre, aucun prix, pas de capture de l'Horloge.
let PLN=0;
// ---- pictos du 31 à la maison
// pendule murale : (x,y) centre, r rayon, aiguilles à h heures m minutes ; o.num = chiffres 12, 3, 6, 9
function pendule(x,y,r,h,m,o={}){ const am=m*6, ah=((h%12)+m/60)*30, sw=Math.max(6,r*.065); let tk='';
  for(let i=0;i<12;i++){ if(o.num&&i%3===0) continue; const a=i*30*Math.PI/180, r1=r*(i%3?.8:.74), r2=r*.88;
    tk+=`<path d="M ${(Math.sin(a)*r1).toFixed(1)} ${(-Math.cos(a)*r1).toFixed(1)} L ${(Math.sin(a)*r2).toFixed(1)} ${(-Math.cos(a)*r2).toFixed(1)}" stroke="${N}" stroke-width="${i%3?r*.04:r*.07}" stroke-linecap="round" opacity="${i%3?.55:1}"/>`; }
  if(o.num) tk+=[[12,0,-.6],[3,.66,.11],[6,0,.82],[9,-.66,.11]].filter(q=>!(o.sans12&&q[0]===12)).map(([n,a,b])=>`<text x="${a*r}" y="${b*r}" text-anchor="middle" font-family="'Bricolage Grotesque',sans-serif" font-weight="800" font-size="${r*(n===12?.36:.27)}" fill="${n===12?C:N}">${n}</text>`).join('');
  return `<g transform="translate(${x} ${y})">${o.ombre===false?'':`<circle cx="${r*.1}" cy="${r*.1}" r="${r}" fill="${o.omb||OMB}"/>`}
  <circle r="${r}" fill="${o.fond||W}" stroke="${N}" stroke-width="${sw}"/>${tk}
  <path d="M 0 ${r*.1} L 0 ${-r*.42}" transform="rotate(${ah})" stroke="${N}" stroke-width="${r*.1}" stroke-linecap="round"/>
  <path d="M 0 ${r*.12} L 0 ${-r*.68}" transform="rotate(${am})" stroke="${C}" stroke-width="${r*.07}" stroke-linecap="round"/>
  <circle r="${r*.09}" fill="${N}"/><circle r="${r*.035}" fill="${W}"/></g>`; }
// plaid à carreaux (nuit, rayures corail et neige), franges en bas ; (x,y) = milieu du bord haut
function plaid(x,y,w,h,o={}){ const id='pl'+(PLN++), f=o.fond||N, l1=o.l1||C, l2=o.l2||CR, r=o.r||12, a=w/2; let car='', d=o.d;
  if(o.drape){ const n=o.drape, st=(w+8)/n; d=`M ${-a} 18 Q ${-a} 0 ${-a+18} 0 L ${a-18} 0 Q ${a} 0 ${a} 18 L ${a+4} ${h-8}`; for(let i=0;i<n;i++) d+=` q ${-st/2} ${i%2?-13:15} ${-st} 0`; d+=' Z'; }
  const forme=(att)=>d?`<path d="${d}" ${att}/>`:`<rect x="${-a}" y="0" width="${w}" height="${h}" rx="${r}" ${att}/>`;
  const n=Math.max(2,Math.round(w/46)); for(let i=1;i<n;i++){ const xx=-a+i*w/n; car+=`<path d="M ${xx} -4 L ${xx} ${h+16}" stroke="${i%2?l1:l2}" stroke-width="${i%2?9:4}" opacity="${i%2?.95:.6}"/>`; }
  const m=Math.max(2,Math.round(h/46)); for(let j=1;j<m;j++){ const yy=j*h/m; car+=`<path d="M ${-a-8} ${yy} L ${a+8} ${yy}" stroke="${j%2?l2:l1}" stroke-width="${j%2?4:9}" opacity="${j%2?.6:.95}"/>`; }
  let fr=''; if(o.franges!==false){ const k=Math.round(w/15); for(let i=0;i<=k;i++){ const xx=-a+9+i*(w-18)/k; fr+=`<path d="M ${xx} ${h-12} l ${i%2?3:-3} ${(o.fl||17)+12}" stroke="${N}" stroke-width="5" stroke-linecap="round"/>`; } }
  return `<g transform="translate(${x} ${y}) rotate(${o.rot||0})">${fr}<clipPath id="${id}">${forme('')}</clipPath>${forme(`fill="${f}"`)}<g clip-path="url(#${id})">${car}${o.pli?`<path d="M ${-a} ${o.pli} Q 0 ${o.pli+10} ${a+6} ${o.pli-4} L ${a+6} ${o.pli+10} Q 0 ${o.pli+24} ${-a} ${o.pli+14} Z" fill="#0d0820" opacity=".38"/>`:''}</g>${forme(`fill="none" stroke="${N}" stroke-width="7" stroke-linejoin="round"`)}</g>`; }
// canapé : (x,y) = milieu des pieds, au sol ; o.hw = demi-largeur du dossier ; o.inner = ce qu'on pose dessus (repère : sol à y = 214)
function canape(x,y,k=1,o={}){ const f=o.fond||C, a=o.assise||CL, hw=o.hw||160;
  return `<g transform="translate(${x} ${y}) scale(${k}) translate(0 -214)"><ellipse cx="0" cy="213" rx="${hw+34}" ry="11" fill="${N}" opacity=".13"/>
  <rect x="${-hw}" y="60" width="${2*hw}" height="110" rx="26" fill="${f}" stroke="${N}" stroke-width="7"/>
  <path d="M ${-hw+34} 76 Q ${-hw+60} 68 ${-hw+96} 70" fill="none" stroke="${CL}" stroke-width="7" stroke-linecap="round" opacity=".9"/>
  <rect x="${-hw-16}" y="104" width="52" height="96" rx="20" fill="${f}" stroke="${N}" stroke-width="7"/><rect x="${hw-36}" y="104" width="52" height="96" rx="20" fill="${f}" stroke="${N}" stroke-width="7"/>
  <rect x="${-hw+32}" y="132" width="${2*hw-64}" height="62" rx="16" fill="${a}" stroke="${N}" stroke-width="7"/>${o.pli===false?'':`<path d="M 0 137 L 0 189" stroke="${N}" stroke-width="5" opacity=".45"/>`}
  <rect x="${-hw+48}" y="196" width="14" height="18" fill="${N}"/><rect x="${hw-62}" y="196" width="14" height="18" fill="${N}"/>${o.inner||''}</g>`; }
// coussin
const coussin=(x,y,s=1,rot=0,f=CR)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M -34 -30 Q 0 -22 34 -30 Q 26 0 34 30 Q 0 22 -34 30 Q -26 0 -34 -30 Z" fill="${f}" stroke="${N}" stroke-width="6" stroke-linejoin="round"/><path d="M -18 -9 Q 0 -4 18 -9 M -18 9 Q 0 4 18 9" fill="none" stroke="${C}" stroke-width="5" stroke-linecap="round"/></g>`;
// télé sur son pied : écran w × h, pied au sol en (x,y) ; inner = l'image, centrée sur l'écran
function tele(x,y,w,h,inner='',o={}){ const p=o.pied===undefined?34:o.pied, id='tv'+(PLN++);
  return `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="2" rx="${w*.24}" ry="8" fill="${N}" opacity=".14"/>
  <rect x="-12" y="${-p-4}" width="24" height="${p}" fill="${N}"/><rect x="${-w*.2}" y="-13" width="${w*.4}" height="13" rx="6.5" fill="${N}"/>
  <rect x="${-w/2}" y="${-p-h}" width="${w}" height="${h}" rx="20" fill="${N}" stroke="${N}" stroke-width="7"/>
  <clipPath id="${id}"><rect x="${-w/2+15}" y="${-p-h+15}" width="${w-30}" height="${h-30}" rx="9"/></clipPath>
  <rect x="${-w/2+15}" y="${-p-h+15}" width="${w-30}" height="${h-30}" rx="9" fill="${o.ecran||'#2E2450'}"/>
  <g clip-path="url(#${id})"><g transform="translate(0 ${-p-h/2})">${inner}</g></g>
  <path d="M ${-w/2+34} ${-p-h+34} L ${-w/2+78} ${-p-h+34}" stroke="${W}" stroke-width="5" stroke-linecap="round" opacity=".28"/>
  <circle cx="${w/2-30}" cy="${-p-6}" r="0" fill="${C}"/></g>`; }
const telecommande=(x,y,k=1,rot=0)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})"><rect x="-28" y="-68" width="56" height="136" rx="20" fill="${N}" transform="translate(8 9)" opacity=".9"/><rect x="-28" y="-68" width="56" height="136" rx="20" fill="${W}" stroke="${N}" stroke-width="6"/><circle cx="0" cy="-40" r="10" fill="${C}" stroke="${N}" stroke-width="4"/>${[0,1,2].map(r=>[0,1].map(q=>`<circle cx="${-10+q*20}" cy="${-8+r*22}" r="6" fill="${N}"/>`).join('')).join('')}</g>`;
// « z z z » du sommeil
const zzz=(x,y,s=1,c=C)=>`<g transform="translate(${x} ${y}) scale(${s})" font-family="'Bricolage Grotesque',sans-serif" font-weight="800" fill="${c}" stroke="${N}" stroke-width="5" stroke-linejoin="round" paint-order="stroke">${[[0,0,44],[34,-42,58],[78,-96,76]].map(([a,b,f],i)=>`<text x="${a}" y="${b}" font-size="${f}" transform="rotate(${-8+i*4} ${a} ${b})">z</text>`).join('')}</g>`;
// petite bûche sur son assiette
const buche=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="150" ry="17" fill="${W}" stroke="${N}" stroke-width="7"/>
  <g transform="translate(-14 -58)"><rect x="-104" y="-46" width="208" height="92" rx="46" fill="${N}" stroke="${N}" stroke-width="7"/>
  <path d="M -74 -18 q 34 -12 68 0 t 66 0 M -70 16 q 34 -12 68 0 t 58 0" fill="none" stroke="${NL}" stroke-width="6" stroke-linecap="round"/>
  <ellipse cx="104" cy="0" rx="28" ry="45" fill="${CR}" stroke="${N}" stroke-width="7"/><path d="M 104 0 m -3 0 a 7 10 0 1 1 7 3 a 13 21 0 1 1 -13 -12 a 19 32 0 0 1 18 -18" fill="none" stroke="${N}" stroke-width="4.5" stroke-linecap="round"/>
  ${neigeCap(-8,-46,150)}<circle cx="-40" cy="-52" r="9" fill="${C}" stroke="${N}" stroke-width="4"/><circle cx="-24" cy="-58" r="9" fill="${C}" stroke="${N}" stroke-width="4"/></g></g>`;
// petit guéridon rond
const gueridon=(x,y,w=150,h=96)=>`<g transform="translate(${x} ${y})"><ellipse cx="0" cy="1" rx="${w*.36}" ry="8" fill="${N}" opacity=".13"/><rect x="-7" y="${-h}" width="14" height="${h}" fill="${N}"/><rect x="${-w*.26}" y="-10" width="${w*.52}" height="10" rx="5" fill="${N}"/><rect x="${-w/2}" y="${-h-12}" width="${w}" height="18" rx="9" fill="${W}" stroke="${N}" stroke-width="6"/></g>`;
// petite personne qui lève les yeux (dx = -1 vers la gauche, 1 vers la droite, 0 droit devant)
function quiRegarde(x,y,c,k,dx,o={}){ const enc=c===N?W:N;
  return bonhomme(x,y,c,k,o)+`<g transform="translate(${x} ${y}) scale(${k})"><circle cx="-8" cy="-66" r="8.2" fill="${c}"/><circle cx="${-8+dx*5}" cy="-66" r="3.4" fill="${enc}"/><circle cx="${9+dx*5}" cy="-66" r="3.4" fill="${enc}"/><path d="M ${-6+dx*4} -51 Q ${0.5+dx*4} -46.5 ${7+dx*4} -51" fill="none" stroke="${enc}" stroke-width="3.4" stroke-linecap="round"/></g>`; }
// téléphone en picto avec un grand chiffre (pas une capture)
const telChiffre=(x,y,k,rot,ch)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})"><rect x="-56" y="-96" width="112" height="192" rx="26" fill="#C8472A" transform="translate(10 10)"/><rect x="-56" y="-96" width="112" height="192" rx="26" fill="${N}" stroke="${N}" stroke-width="6"/><rect x="-45" y="-82" width="90" height="164" rx="14" fill="${W}"/><rect x="-16" y="-76" width="32" height="8" rx="4" fill="${N}"/><text x="0" y="40" text-anchor="middle" font-family="'Bricolage Grotesque',sans-serif" font-weight="800" font-size="112" fill="${C}">${ch}</text></g>`;
// le sol d'une carte : une ligne et une bande crème sous elle (carte de hauteur h, sol à ys)
const sol=(h,ys)=>`<rect x="-423" y="${ys+3}" width="846" height="${h/2-ys-10}" rx="10" fill="${CR}"/><path d="M -426 ${ys} L 426 ${ys}" stroke="${N}" stroke-width="6"/>`;
const FORTC=(t,ls='.03em')=>`<span class="fort" style="text-shadow:4px 5px 0 var(--nuit);letter-spacing:${ls}">${t}</span>`;

// fenêtre sur la nuit (neige dehors, rebord enneigé)
const fenetre=(x,y,w,h)=>`<g transform="translate(${x} ${y})"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="12" fill="#2E2450" stroke="${N}" stroke-width="7"/>${[[-.3,-.24,4],[.22,-.3,3.5],[-.1,.08,3],[.3,.14,4.5],[-.34,.28,3.5],[.08,.32,3],[.36,-.08,3]].map(([a,b,r])=>`<circle cx="${a*w}" cy="${b*h}" r="${r}" fill="${W}" opacity=".9"/>`).join('')}<path d="M 0 ${-h/2} L 0 ${h/2} M ${-w/2} 0 L ${w/2} 0" stroke="${N}" stroke-width="6"/><rect x="${-w/2-12}" y="${h/2-4}" width="${w+24}" height="14" rx="7" fill="${W}" stroke="${N}" stroke-width="5"/>${neigeCap(0,h/2-4,w+6)}</g>`;
// tête d'enfant endormi (bonnet nuit, yeux fermés) ; (x,y) = centre de la tête
const teteDort=(x,y,k=1,rot=0)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k}) translate(0 58)"><circle cx="0" cy="-58" r="24" fill="${C}" stroke="${N}" stroke-width="6"/><circle cx="-13" cy="-46" r="5" fill="${CL}" opacity=".9"/><circle cx="15" cy="-46" r="5" fill="${CL}" opacity=".9"/>
  <path d="M -14 -54 q 5 5 10 0 M 5 -54 q 5 5 10 0" fill="none" stroke="${N}" stroke-width="3.4" stroke-linecap="round"/><path d="M -4 -44 q 4.5 4 9 0" fill="none" stroke="${N}" stroke-width="3" stroke-linecap="round"/>
  <path d="M -24 -66 Q -18 -100 14 -96 Q 30 -92 34 -74 L 24 -70 Q 4 -78 -24 -66 Z" fill="${N}" stroke="${N}" stroke-width="5" stroke-linejoin="round"/><rect x="-27" y="-72" width="52" height="13" rx="6.5" fill="#FFFFFF" stroke="${N}" stroke-width="4"/><circle cx="34" cy="-74" r="8" fill="#FFFFFF" stroke="${N}" stroke-width="4"/></g>`;
Object.assign(VUES,{
'm18-1':()=>({f:'corail',html:pied(1,7)+`<div class="col" style="top:122px"><span class="etq">5 signes du 31</span>
 <h1 class="t" style="font-size:122px;margin-top:44px;text-wrap:initial;word-spacing:.07em">Le 31, on<br>s’endort<br>avant ${FORTC('minuit')} ?</h1></div>
 ${svg(carte(540,972,860,440,guirlande(-400,400,-198,18)+sol(440,134)+
   canape(-150,164,1.46,{inner:plaid(-58,44,150,130,{rot:-2,drape:4,pli:90,fl:10})+coussin(96,112,1,8)})+
   pendule(268,-28,116,23,50,{num:true,omb:C})+
   zzz(-52,-40,.64)+eclat(-384,-120,12,C)+eclat(398,138,10,C)+eclat(110,-150,9,C)))}`}),
'm18-2':()=>({f:'corail',html:pied(2,7)+`<div class="col" style="top:158px"><h1 class="t" style="font-size:108px;text-wrap:initial">Le plaid sort<br><span class="fort">dès 22 h</span></h1>
 <p class="p" style="margin-top:30px">Le canapé gagne, tout doucement.</p></div>
 ${svg(carte(540,885,860,500,guirlande(-400,400,-228,18)+sol(500,160)+
   fenetre(-292,-136,140,96)+
   canape(-86,192,1.56,{hw:172,inner:plaid(66,44,200,130,{rot:2,drape:4,pli:90,fl:10})+coussin(-108,112,1.05,-10)})+
   pendule(312,-84,88,22,0,{num:true,sans12:true,omb:C})+
   eclat(-64,-140,12,C)+eclat(398,120,10,C)+eclat(150,-96,9,C)))}`}),
'm18-3':()=>({f:'corail',html:pied(3,7)+`<div class="col" style="top:158px"><h1 class="t" style="font-size:100px;text-wrap:initial">La télé choisit<br><span class="fort">le programme</span></h1>
 <p class="p" style="margin-top:30px;max-width:800px">On regarde ce qui passe, en attendant minuit.</p></div>
 ${svg(carte(540,885,860,500,guirlande(-400,400,-228,18)+sol(500,160)+
   `<g transform="translate(-112 190)"><ellipse cx="0" cy="1" rx="262" ry="9" fill="${N}" opacity=".13"/><rect x="-232" y="-14" width="14" height="14" fill="${N}"/><rect x="218" y="-14" width="14" height="14" fill="${N}"/><rect x="-256" y="-84" width="512" height="72" rx="12" fill="${W}" stroke="${N}" stroke-width="7"/><path d="M 0 -80 L 0 -16" stroke="${N}" stroke-width="5" opacity=".5"/><circle cx="-22" cy="-48" r="6" fill="${C}" stroke="${N}" stroke-width="3.5"/><circle cx="22" cy="-48" r="6" fill="${C}" stroke="${N}" stroke-width="3.5"/></g>`+
   tele(-112,104,440,252,
     `<circle cx="112" cy="-52" r="34" fill="${CR}"/><circle cx="126" cy="-60" r="30" fill="#2E2450"/>`+
     `<path d="M -230 70 Q -150 6 -70 48 Q 0 84 70 40 Q 150 -8 230 46 L 230 140 L -230 140 Z" fill="${NL}"/><path d="M -230 96 Q -120 54 -10 92 Q 100 126 230 84 L 230 140 L -230 140 Z" fill="${CR}" opacity=".92"/>`+
     `<g transform="translate(-112 34) scale(.5)"><path d="M 0 -70 L 34 -22 L 18 -22 L 48 20 L 28 20 L 58 50 L -58 50 L -28 20 L -48 20 L -18 -22 L -34 -22 Z" fill="${CR}"/><rect x="-8" y="50" width="16" height="22" fill="${CR}"/></g>`+
     [[-150,-70,5],[-60,-84,4],[-10,-40,3.5],[40,-76,4.5],[176,-14,3.5],[-186,-22,3.5]].map(([a,b,r])=>`<circle cx="${a}" cy="${b}" r="${r}" fill="${W}" opacity=".85"/>`).join(''),{pied:22})+
   gueridon(296,190,190,116)+telecommande(292,36,1.16,-82)+
   eclat(250,-150,12,C)+eclat(398,-110,9,C)+eclat(-396,-70,10,C)+eclat(330,-40,8,C)))}`}),
'm18-4':()=>({f:'corail',html:pied(4,7)+`<div class="col" style="top:158px"><h1 class="t" style="font-size:100px;text-wrap:initial">Le petit dort<br><span class="fort">sur le canapé</span></h1>
 <p class="p" style="margin-top:30px;max-width:820px">Il voulait voir minuit. Il a tenu jusqu’à la bûche.</p></div>
 ${svg(carte(540,885,860,500,guirlande(-400,400,-228,18)+sol(500,160)+
   fenetre(196,-116,150,116)+
   canape(-98,192,1.42,{hw:196,pli:false,inner:
     `<path d="M -156 98 Q -120 86 -86 98 Q -80 122 -86 146 Q -120 154 -156 146 Q -162 122 -156 98 Z" fill="${CR}" stroke="${N}" stroke-width="6" stroke-linejoin="round"/>`+
     plaid(52,96,300,100,{franges:false,d:'M -150 100 L -150 46 Q -150 2 -92 2 L 84 12 Q 150 18 150 62 L 150 100 Z'})+
     teteDort(-124,112,1.24,-9)})+
   zzz(-250,-28,.92)+
   gueridon(312,192,178,96)+buche(312,86,.58)+
   eclat(396,-150,12,C)+eclat(-392,60,10,C)+eclat(40,-160,9,C)))}`}),
'm18-5':()=>({f:'corail',html:pied(5,7)+`<div class="col" style="top:158px"><h1 class="t" style="font-size:100px;text-wrap:initial">Tout le monde<br><span class="fort">fixe la pendule</span></h1>
 <p class="p" style="margin-top:30px;max-width:800px">Comme si elle allait avancer plus vite.</p></div>
 ${svg(carte(540,885,860,500,guirlande(-400,400,-228,18)+
   pendule(0,-34,118,23,52,{num:true,omb:C})+
   quiRegarde(-320,216,C,1.38,1,{echarpe:N})+quiRegarde(-160,216,N,1.38,1,{echarpe:W})+quiRegarde(0,216,C,1.38,0,{echarpe:N})+quiRegarde(160,216,N,1.38,-1,{echarpe:W})+quiRegarde(320,216,C,1.38,-1,{echarpe:N})+
   eclat(-250,-120,13,C)+eclat(252,-130,11,C)+eclat(-330,-10,9,C)+eclat(336,0,10,C)))}`}),
'm18-6':()=>({f:'corail',html:pied(6,7)+`<div class="col" style="top:158px"><h1 class="t" style="font-size:100px;text-wrap:initial">Les douze coups,<br><span class="fort">à la télé</span></h1>
 <p class="p" style="margin-top:30px;max-width:800px">Minuit sonne chez quelqu’un d’autre.</p></div>
 ${svg(carte(540,885,860,500,guirlande(-400,400,-228,11)+
   tele(0,90,500,236,
     pendule(0,0,70,0,0,{ombre:false,fond:CR})+
     [[-160,-54,21,C],[160,-50,19,CR],[-188,40,15,CR],[184,48,17,C],[-112,70,10,C],[118,-86,9,C],[-104,-84,11,CR],[116,78,9,CR]].map(([a,b,r,c])=>eclat(a,b,r,c)).join(''))+
   bonhomme(-326,216,C,1.38,{bonnet:N})+bonhomme(-158,216,N,1.38,{echarpe:W})+bonhomme(158,216,C,1.38,{bonnet:N})+bonhomme(326,216,N,1.38,{echarpe:W})+
   eclat(-376,-120,12,C)+eclat(380,-104,10,C)+eclat(-366,40,9,C)+eclat(372,56,11,C)))}`}),
'm18-7':()=>({f:'corail',html:pied(7,7)+`<div class="col" style="top:110px"><h1 class="t" style="font-size:86px;text-wrap:initial">Et si toute la maison<br><span class="fort">comptait ensemble</span> ?</h1>
 <p class="p" style="margin-top:24px;max-width:840px">Un compte à rebours sur l’écran de chacun, et minuit arrive d’un coup.</p></div>
 ${svg(telChiffre(346,594,.98,-10,'3')+telChiffre(540,578,1.06,0,'2')+telChiffre(734,594,.98,10,'1')+eclat(208,512,16,CR)+eclat(872,516,14,CR)+eclat(190,668,11,CR)+eclat(890,664,12,CR))}
 <div class="col" style="top:742px"><h1 class="t" style="font-size:124px">Alors… <span class="fort">chiche ?</span></h1>
 <span class="bouton" style="margin-top:38px">Écris <b>FÊTE</b> en commentaire</span>
 <p class="raison" style="margin-top:36px;max-width:780px">je t’envoie la démo à tester avant ta soirée.</p></div>
 <img data-calme src="a/chiche-noel-logo-fond-corail.png" style="position:absolute;left:400px;top:1134px;width:280px">`}),
});
