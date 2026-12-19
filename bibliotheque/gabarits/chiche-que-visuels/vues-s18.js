// Stories du sam. 19 déc. 2026 (instagram-story-20261218-2030 : cadres 5 et 6 ; l'ép. 9 a glissé au dim. 27, les cadres 1 à 4 sautent). Meringue · studio.
// Textes mot pour mot de la commande de Pistache (taches/pistache-20261211-0135-s18, carte pistache-20261211-0135-16 validée par Ludmila le 19 déc. à 15 h 11). Zones sûres de la commande : 250 px en haut, 340 px en bas.
// ---- pictos des fêtes (plats, gros contour nuit, ombre décalée ; aucune boisson)
// gâteau d'anniversaire à deux étages : base au sol en (x,y)
function gateau(x,y,s=1,o={}){ const om=o.ombre||OMB, fl=o.flamme||W;
  const glace=(x0,x1,yh,yb,n)=>{ const w=(x1-x0)/n; let d=`M ${x0} ${yh+12} Q ${x0} ${yh} ${x0+12} ${yh} L ${x1-12} ${yh} Q ${x1} ${yh} ${x1} ${yh+12} L ${x1} ${yb}`; for(let i=0;i<n;i++) d+=` q ${-w/2} ${i%2?20:14} ${-w} 0`; return `<path d="${d} Z" fill="${C}" stroke="${N}" stroke-width="6" stroke-linejoin="round"/>`; };
  let g=`<g transform="translate(${x} ${y}) scale(${s})">`;
  if(o.sol!==false) g+=`<ellipse cx="6" cy="10" rx="116" ry="13" fill="${N}" opacity=".16"/>`;
  if(o.ombre!=='sans') g+=`<g transform="translate(11 11)" fill="${om}"><rect x="-104" y="-10" width="208" height="18" rx="9"/><rect x="-86" y="-78" width="172" height="72" rx="12"/><rect x="-58" y="-140" width="116" height="66" rx="12"/></g>`;
  g+=`<rect x="-86" y="-78" width="172" height="72" rx="12" fill="${W}" stroke="${N}" stroke-width="7"/>`+glace(-86,86,-78,-52,6);
  g+=`<rect x="-58" y="-140" width="116" height="66" rx="12" fill="${W}" stroke="${N}" stroke-width="7"/>`+glace(-58,58,-140,-116,4);
  g+=[-52,-18,18,52].map(a=>`<circle cx="${a}" cy="-22" r="6" fill="${C}"/>`).join('');
  g+=`<rect x="-104" y="-10" width="208" height="18" rx="9" fill="${W}" stroke="${N}" stroke-width="6"/>`;
  g+=[-30,0,30].map((a,i)=>`<rect x="${a-6}" y="-176" width="12" height="36" rx="3" fill="${i%2?C:W}" stroke="${N}" stroke-width="5"/><path d="M ${a} -206 C ${a+10} -194 ${a+9} -184 ${a} -181 C ${a-9} -184 ${a-10} -194 ${a} -206 Z" fill="${fl}" stroke="${N}" stroke-width="4.5" stroke-linejoin="round"/>`).join('');
  return g+'</g>'; }
// future mariée : la petite personne de la série, un voile qui tombe du haut de la tête et un petit diadème
function mariee(x,y,k=1,o={}){ const om=o.ombre||OMB; const v=`M 0 -84 C -24 -84 -30 -62 -33 -44 C -38 -22 -50 -12 -57 2 Q -46 9 -36 3 Q -24 10 -12 4 L 12 4 Q 24 10 36 3 Q 46 9 57 2 C 50 -12 38 -22 33 -44 C 30 -62 24 -84 0 -84 Z`;
  return `<g transform="translate(${x} ${y}) scale(${k})">${o.sol===false?'':`<ellipse cx="3" cy="7" rx="62" ry="8" fill="${N}" opacity=".16"/>`}${o.ombre==='sans'?'':`<path d="${v}" fill="${om}" transform="translate(7 7)"/>`}<path d="${v}" fill="${W}" stroke="${N}" stroke-width="${6/k*2.2}" stroke-linejoin="round"/><path d="M -41 -18 Q -40 -8 -45 -1 M 41 -18 Q 40 -8 45 -1" fill="none" stroke="${N}" stroke-width="2.6" stroke-linecap="round" opacity=".3"/></g>`+
    bonhomme(x,y-3*k,o.c||C,k*.8,{sourire:true})+
    `<g transform="translate(${x} ${y-3*k}) scale(${k*.8})"><path d="M -15 -79 Q 0 -90 15 -79" fill="none" stroke="${N}" stroke-width="11" stroke-linecap="round"/><path d="M -15 -79 Q 0 -90 15 -79" fill="none" stroke="${W}" stroke-width="5" stroke-linecap="round"/><circle cx="0" cy="-90" r="6.5" fill="${W}" stroke="${N}" stroke-width="3.6"/><circle cx="-13" cy="-83" r="4.6" fill="${W}" stroke="${N}" stroke-width="3.2"/><circle cx="13" cy="-83" r="4.6" fill="${W}" stroke="${N}" stroke-width="3.2"/></g>`; }
// deux alliances entrelacées : base au sol en (x,y). L'anneau de gauche repasse devant celui de droite en bas (un arc redessiné, sans masque : un masque laisse un liseré gris à ses bords).
function alliances(x,y,s=1,o={}){ const om=o.ombre||OMB, c1=o.c1||W, c2=o.c2||W, cx=-36, cy=-66;
  const an=(X,c)=>`<circle cx="${X}" cy="${cy}" r="50" fill="none" stroke="${N}" stroke-width="30"/><circle cx="${X}" cy="${cy}" r="50" fill="none" stroke="${c}" stroke-width="17"/>`;
  const P=a=>`${(cx+50*Math.cos(a*Math.PI/180)).toFixed(2)} ${(cy+50*Math.sin(a*Math.PI/180)).toFixed(2)}`;
  const arc=(a,b,c,w)=>`<path d="M ${P(a)} A 50 50 0 0 1 ${P(b)}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">${o.sol===false?'':`<ellipse cx="6" cy="10" rx="104" ry="12" fill="${N}" opacity=".16"/>`}
   ${o.ombre==='sans'?'':`<g transform="translate(8 9)" fill="none" stroke="${om}" stroke-width="30"><circle cx="-36" cy="${cy}" r="50"/><circle cx="36" cy="${cy}" r="50"/></g>`}
   ${an(-36,c1)}${an(36,c2)}${arc(16,74,N,30)}${arc(14,76,c1,17)}
   <path d="M -52 -142 L -44 -156 L -28 -156 L -20 -142 L -36 -124 Z" fill="${o.gemme||W}" stroke="${N}" stroke-width="5" stroke-linejoin="round"/><path d="M -52 -142 L -20 -142" stroke="${N}" stroke-width="3.5"/></g>`; }
// lueur à bord doux pour une zone plate (le filtre flouL coupe net une ellipse très aplatie)
const lueurZ=(x,y,rx,ry,c,o)=>`<defs><filter id="flouZ" x="-100%" y="-300%" width="300%" height="700%"><feGaussianBlur stdDeviation="42"/></filter></defs><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" opacity="${o}" filter="url(#flouZ)"/>`;
// grande lueur sans bord coupé (région du filtre élargie)
const lueurG=(x,y,rx,ry,c,o)=>`<defs><filter id="flouG" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="46"/></filter></defs><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" opacity="${o}" filter="url(#flouG)"/>`;
// bouquet tenu devant la mariée (fleurs neige, cœur corail)
const bouquet=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M -3 8 L -6 26 L 6 26 L 3 8 Z" fill="${W}" stroke="${N}" stroke-width="3.4" stroke-linejoin="round"/>${[[-10,0],[10,0],[0,-10],[0,6]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="9" fill="${W}" stroke="${N}" stroke-width="3.4"/><circle cx="${a}" cy="${b}" r="2.6" fill="${C}"/>`).join('')}</g>`;
Object.assign(VUES,{
// cadre 5 · corail · « Ta fête, sur mesure » · zone libre du sticker LIEN (y 1 200 à 1 376)
's18-5':()=>({f:'corail',story:true,libre:[[190,1200,700,176],[0,260,1080,520],[60,800,960,360]],html:cptS(1516)+
 svgS(lueurG(540,1000,430,170,'#FFB8A6',.7)+lueurZ(540,1288,300,50,'#FFD2C6',.6))+
 `<div class="col" style="top:296px;left:60px;right:60px"><h1 class="t" style="font-size:150px;white-space:nowrap">Ta fête,<br><span class="fort" style="letter-spacing:0;text-shadow:4px 5px 0 var(--nuit)">sur mesure</span></h1>
 <p class="p" style="margin-top:40px;font-size:45px;line-height:1.28;font-weight:600;text-wrap:initial;white-space:nowrap">Un anniversaire, un EVJF, un mariage&nbsp;:<br>on crée le jeu de ta soirée.</p></div>
 ${svgS(gateau(226,1116,1.2)+mariee(546,1116,2.5)+bouquet(546,1062,2.1)+alliances(858,1116,1.2)+
   eclat(96,820,15,CR)+eclat(984,826,13,CR)+eclat(382,836,10,CR)+eclat(700,840,11,CR)+eclat(110,1290,12,CR)+eclat(970,1290,13,CR))}`}),
// cadre 6 · nuit · « Et après les fêtes ? » · grande zone claire du sondage au centre (y 556 à 1 010) · chiche qui pointe
's18-6':()=>({f:'nuit',story:true,libre:[[100,556,880,454],[0,250,1080,300],[60,1030,960,480]],html:cptS(1530)+`<div class="col" style="top:268px"><h1 class="t" style="font-size:126px;line-height:.98;white-space:nowrap">Et après<br><span class="fort">les fêtes&nbsp;?</span></h1></div>
 ${svgS(lueur(540,785,390,220,'#CFC6DD',.16)+lueur(540,785,250,130,'#FBF5EC',.13)+lueurG(640,1326,330,140,'#FF6B4A',.22)+
   eclat(78,640,14,CR)+eclat(1002,690,12,CR)+eclat(74,990,11,CR)+eclat(1004,1000,12,CR)+`<ellipse cx="846" cy="1440" rx="108" ry="11" fill="#0b0716" opacity=".5"/><ellipse cx="262" cy="1440" rx="130" ry="11" fill="#0b0716" opacity=".5"/><ellipse cx="548" cy="1440" rx="112" ry="11" fill="#0b0716" opacity=".5"/>`+
   gateau(256,1432,1.12,{sol:false})+alliances(548,1432,1.08,{sol:false,gemme:C}))}
 ${chi('pointe',746,1024,424,{rot:3})}`}),
});
