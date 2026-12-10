// Les vues : m1 (carrousel neige), m2 (carrousel corail), s10 et s11 (stories). Textes mot pour mot des commandes de Pistache.
const pied=(n,T)=>`<div class="page-n">${n}/${T}</div><div class="compte">@playwithchiche</div>`;
const tel=(src,l,t,w,o={})=>`<div class="tel" data-calme style="left:${l}px;top:${t}px;width:${w}px;${o.rot?`transform:rotate(${o.rot}deg);`:''}"><div class="ecran" style="${o.h?`height:${o.h}px`:''}"><img src="a/${src}"></div></div>`;
const chi=(nom,l,t,h,o={})=>`<img class="chi" data-calme src="a/chiche-${nom}.png" style="left:${l}px;top:${t}px;height:${h}px;${o.rot?`transform:rotate(${o.rot}deg);`:''}">`;
const MENTION='Démo créée pour Maison Flocon, boutique imaginée par chiche!';
const E=s=>`<span class="emo">${s}</span>`;

// ---- briques d'illustration
// le pot de Noël (m1) : melange=false → deux groupes séparés ; true → alternés autour du sapin
function potDeNoel(y,h,o={}){ const w=840, k=o.k||1.3, sol=h/2-34, xs=o.xs||[148,250,352]; let s='';
  s+=guirlande(-390,390,-h/2+22,20);
  const ks=o.ks||1.6;
  if(!o.melange){
    s+=sapin(0,sol-58*ks+4,ks,{lit:o.lit===undefined?2:o.lit,halo:false});
    s+=pastille(-240,sol-85*k-74,50,calculette(0,0,.78))+pastille(240,sol-85*k-74,50,casque(0,-5,.82,N,W));
    s+=xs.map(x=>bonhomme(-x,sol,N,k)).join('')+xs.map(x=>bonhomme(x,sol,C,k)).join('');
  } else {
    s+=sapin(0,sol-58*ks+4,ks,{lit:o.lit===undefined?'tout':o.lit});
    const X=[-xs[2],-xs[1],-xs[0],xs[0],xs[1],xs[2]], cols=[N,C,N,C,N,C];
    s+=X.map((x,i)=>bonhomme(x,sol,cols[i],k,o.bonnet?{bonnet:cols[i]===C?N:C}:{})).join('');
    if(o.etoiles) s+=etoile(-270,-h/2+112,.8,C)+etoile(270,-h/2+112,.8,W)+eclat(-150,-h/2+140,13,C)+eclat(160,-h/2+160,10,C);
  }
  return carte(540,y,w,h,s); }
// la tablée (m2) : famille (corail, bonnets nuit) à gauche, amis (nuit, écharpes neige) à droite, une place vide au milieu
const famille=(x,y,k,o={})=>bonhomme(x,y,C,k,{bonnet:N,...o}), amis=(x,y,k,o={})=>bonhomme(x,y,N,k,{echarpe:W,...o});
function table(x,y,w,o={}){ // table vue de face : nappe, assiettes, petites bougies
  let s=`<g transform="translate(${x} ${y})"><ellipse cx="0" cy="92" rx="${w/2-20}" ry="12" fill="${N}" opacity=".14"/>
  <rect x="${-w/2+44}" y="40" width="16" height="50" fill="${N}"/><rect x="${w/2-60}" y="40" width="16" height="50" fill="${N}"/>
  <path d="M ${-w/2} 0 L ${w/2} 0 L ${w/2} 34 ${Array.from({length:Math.round(w/52)},(_,i)=>`q -26 26 -${w/Math.round(w/52)} 0`).join(' ')} Z" fill="${W}" stroke="${N}" stroke-width="6" stroke-linejoin="round"/>
  <rect x="${-w/2-10}" y="-14" width="${w+20}" height="20" rx="8" fill="${W}" stroke="${N}" stroke-width="6"/>`;
  (o.assiettes||[]).forEach(a=>{ s+=`<ellipse cx="${a}" cy="-16" rx="34" ry="7" fill="${W}" stroke="${N}" stroke-width="5"/>`; });
  (o.bougies||[]).forEach(a=>{ s+=bougie(a,-14,44,.62); });
  return s+'</g>'; }
function chaiseVide(x,y,k=1){ return `<g transform="translate(${x} ${y}) scale(${k})"><rect x="-34" y="-104" width="68" height="104" rx="16" fill="none" stroke="${N}" stroke-width="6" stroke-dasharray="14 10" stroke-linecap="round"/><path d="M -14 -78 L -14 -22 M 14 -78 L 14 -22" stroke="${N}" stroke-width="5" stroke-dasharray="10 9" stroke-linecap="round" opacity=".6"/></g>`; }

const VUES={
// ================= m1 · « Personne ne reste dans son coin » · neige =================
'm1-1':()=>({f:'neige',html:`<div class="page-n">1/7</div><div class="compte" style="left:64px;right:auto;top:64px;bottom:auto;text-align:left">@playwithchiche</div>
 <div class="col" style="top:124px"><span class="etq">Épisode 1 · écran par écran</span>
 <h1 class="t" style="font-size:104px;margin-top:40px">Personne ne reste<br><span class="fort">dans son coin</span></h1>
 <p class="p" style="margin-top:26px">Ce qui se passe sur les écrans, au pot de Noël</p></div>
 ${tel('cap-finlong.png',236,656,560)}
 ${chi('defi',806,852,430,{rot:5})}`}),
'm1-2':()=>({f:'neige',html:pied(2,7)+`<div class="col" style="top:132px"><h1 class="t" style="font-size:98px">La compta d’un côté,<br>le service client<br><span class="fort">de l’autre</span></h1>
 <p class="p" style="margin-top:30px;max-width:820px">Au pot de Noël, chacun reste avec les siens. On se dit bonsoir, et on repart avec les mêmes.</p></div>
 ${svg(potDeNoel(940,440,{lit:2}))}`}),
'm1-3':()=>({f:'neige',html:pied(3,7)+`<div class="col" style="top:132px"><h1 class="t" style="font-size:98px">Chacun <span class="fort">ouvre</span> le jeu</h1>
 <p class="p" style="margin-top:26px">Un lien ou un QR code, sans rien installer.</p></div>
 ${svg(carte(176,830,196,196,`<g transform="rotate(-45)" fill="none" stroke="${N}" stroke-width="15" stroke-linecap="round"><rect x="-64" y="-23" width="74" height="46" rx="23"/><rect x="-10" y="-23" width="74" height="46" rx="23" stroke="${C}"/></g>`,{rot:-5})+carte(904,830,196,196,`<image href="a/qr-sapin.png" x="-84" y="-84" width="168" height="168"/>`,{rot:5,neige:true}))}
 ${tel('cap-accueil.png',345,470,390)}
 <span class="mention" data-calme style="top:1168px">${MENTION}</span>`}),
'm1-4':()=>({f:'neige',html:pied(4,7)+`<div class="col" style="top:140px"><h1 class="t" style="font-size:124px">Des équipes <span class="fort">mélangées</span></h1>
 <p class="p" style="margin-top:30px;max-width:800px">Le jeu mélange les services :<br>dans chaque équipe, un peu de tout le monde.</p></div>
 ${svg(potDeNoel(930,440,{melange:true,lit:2}))}`}),
'm1-5':()=>({f:'neige',html:pied(5,7)+`<div class="col" style="top:132px"><h1 class="t" style="font-size:88px">Un défi réussi,<br>une boule <span class="fort">s’allume</span></h1>
 <p class="p" style="margin-top:26px">Le sapin se remplit devant toute la salle.</p></div>
 ${tel('cap-defi.png',104,520,360,{rot:-3,h:482})}${tel('cap-boule.png',616,520,360,{rot:3,h:482})}
 ${svg(fleche(540,790,.86))}
 <span class="mention" data-calme style="top:1168px">${MENTION}</span>`}),
'm1-6':()=>({f:'neige',html:pied(6,7)+`<div class="col" style="top:124px"><h1 class="t" style="font-size:96px">Au pot de Noël,<br>avec <span class="fort">chiche!</span></h1></div>
 ${svg(potDeNoel(590,400,{melange:true,lit:'tout',bonnet:true,etoiles:true,k:1.2,ks:1.55,xs:[140,238,336]})+[0,1,2,3].map(i=>coche(196,902+i*86,.92)).join(''))}
 <div style="position:absolute;left:250px;top:872px;font:700 43px/86px 'DM Sans',sans-serif;color:var(--nuit);white-space:nowrap" data-calme>
 <div>Un lien ou un QR code</div><div>Des équipes mélangées</div><div>Un sapin qu’on allume ensemble</div><div>Un jeu pensé pour ton entreprise</div></div>`}),
'm1-7':()=>({f:'neige',html:pied(7,7)+`<div class="col" style="top:150px"><h1 class="t" style="font-size:150px;line-height:.96">Alors…<br><span class="fort">chiche ?</span></h1>
 <span class="bouton" style="margin-top:58px">Écris <b>MAQUETTE</b> en commentaire</span>
 <p class="raison" style="margin-top:44px;max-width:800px">Je t’envoie la démo du jeu, puis ta maquette personnalisée, <b>offerte</b>, sous 48 h.</p></div>
 ${svg(`<defs><filter id="flouLg" x="-40%" y="-60%" width="180%" height="220%"><feGaussianBlur stdDeviation="30"/></filter></defs><ellipse cx="682" cy="1012" rx="250" ry="92" fill="${C}" opacity=".2" filter="url(#flouLg)"/>`)}
 ${chi('pointe',262,806,430,{rot:-4})}
 <img data-calme src="a/chiche-noel-logo-fond-clair.png" style="position:absolute;left:500px;top:958px;width:360px">`}),

// ================= m2 · « Ta tablée, coupée en deux ? » · corail =================
'm2-1':()=>({f:'corail',html:pied(1,7)+`<div class="col" style="top:128px"><span class="etq">5 signes du réveillon</span>
 <h1 class="t" style="font-size:128px;margin-top:44px">Ta tablée, <span class="fort">coupée en deux</span> ?</h1></div>
 ${svg(carte(540,960,860,400,guirlande(-400,400,-178,20)+
   [0,1,2].map(i=>famille(-322+i*100,66,1.16)).join('')+chaiseVide(0,70,1.12)+[0,1,2].map(i=>amis(122+i*100,66,1.16)).join('')+
   table(0,70,800,{assiettes:[0],bougies:[-172,172]})))}`}),
'm2-2':()=>({f:'corail',html:pied(2,7)+`<div class="col" style="top:136px"><h1 class="t" style="font-size:92px">La famille à gauche, les amis <span class="fort">à droite</span></h1>
 <p class="p" style="margin-top:30px">Une seule table, deux réveillons.</p></div>
 ${svg(carte(540,865,860,440,
   [0,1].map(i=>famille(-300+i*128,62,1.5,{sourire:true})).join('')+chaiseVide(0,66,1.5)+[0,1].map(i=>amis(172+i*128,62,1.5,{sourire:true})).join('')+
   `<path d="M 0 -150 L 0 -112" stroke="${C}" stroke-width="7" stroke-dasharray="16 14" stroke-linecap="round"/>`+
   table(0,66,790,{assiettes:[0],bougies:[-86,86]})+guirlande(-400,400,-198,18),{neige:true}))}`}),
'm2-3':()=>({f:'corail',html:pied(3,7)+`<div class="col" style="top:136px"><h1 class="t" style="font-size:98px">Les mêmes places, <span class="fort">chaque année</span></h1>
 <p class="p" style="margin-top:30px;max-width:800px">Personne n’a rien décidé. Chacun s’assoit pourtant au même endroit.</p></div>
 ${svg(carte(540,925,860,420,guirlande(-400,400,-188,18)+
   `<path d="M -424 128 L 424 128" stroke="${N}" stroke-width="6"/><rect x="-420" y="131" width="840" height="76" fill="${CR}"/>`+
   [-262,0,262].map((x,i)=>`<g transform="translate(${x} 0) rotate(${[-3,0,3][i]})">
   <ellipse cx="4" cy="132" rx="118" ry="10" fill="${N}" opacity=".16"/>
   <path d="M -96 -62 L -112 126 L 112 126 L 96 -62 Z" fill="${CR}" stroke="${N}" stroke-width="6" stroke-linejoin="round" transform="translate(0 -14)"/>
   <rect x="-112" y="-62" width="224" height="186" rx="12" fill="${W}" stroke="${N}" stroke-width="6"/>
   <rect x="-96" y="-46" width="192" height="154" rx="6" fill="none" stroke="${C}" stroke-width="3.5" stroke-dasharray="2 11" stroke-linecap="round"/>
   <text x="0" y="62" text-anchor="middle" font-family="'Bricolage Grotesque',sans-serif" font-weight="800" font-size="128" fill="${C}">?</text>
   <path d="M -40 92 L 40 92" stroke="${N}" stroke-width="4" stroke-linecap="round" opacity=".28"/>
   ${etoile(-84,-34,.36,C)}</g>`).join('')+eclat(-131,-118,12,C)+eclat(131,-118,12,C)))}`}),
'm2-4':()=>({f:'corail',html:pied(4,7)+`<div class="col" style="top:136px"><h1 class="t" style="font-size:98px">La cuisine pleine, <span class="fort">le salon vide</span></h1>
 <p class="p" style="margin-top:30px;max-width:800px">Les uns aident, les autres attendent. On se croise entre deux plats.</p></div>
 ${svg(carte(540,925,860,470,
   // la cuisine : une porte éclairée, pleine de monde
   `<g transform="translate(-205 10)"><path d="M -150 210 L -150 -60 Q -150 -190 0 -190 Q 150 -190 150 -60 L 150 210 Z" fill="#FFE7DF" stroke="${N}" stroke-width="7" stroke-linejoin="round"/>
   <path d="M -112 210 L -112 -56 Q -112 -152 0 -152 Q 112 -152 112 -56 L 112 210" fill="#FFF7E6" stroke="${N}" stroke-width="4" opacity=".9"/>
   <path d="M -34 -72 q -14 -16 0 -32 t 0 -30 M 6 -64 q -14 -16 0 -32 t 0 -30 M 44 -72 q -14 -16 0 -32 t 0 -30" fill="none" stroke="${N}" stroke-width="5" stroke-linecap="round" opacity=".4"/>
   ${famille(-58,120,.96)}${amis(52,120,.96)}${famille(-84,204,1.12)}${amis(6,204,1.12)}${famille(90,204,1.12)}</g>`+
   // le salon : un canapé vide, une seule personne
   `<g transform="translate(205 10)"><ellipse cx="0" cy="212" rx="170" ry="11" fill="${N}" opacity=".12"/>
   <rect x="-160" y="60" width="320" height="110" rx="26" fill="${C}" stroke="${N}" stroke-width="7"/><rect x="-176" y="104" width="52" height="96" rx="20" fill="${C}" stroke="${N}" stroke-width="7"/><rect x="124" y="104" width="52" height="96" rx="20" fill="${C}" stroke="${N}" stroke-width="7"/>
   <rect x="-128" y="132" width="256" height="62" rx="16" fill="${CL}" stroke="${N}" stroke-width="7"/><path d="M 0 136 L 0 190" stroke="${N}" stroke-width="5" opacity=".5"/>
   <rect x="-112" y="196" width="14" height="18" fill="${N}"/><rect x="98" y="196" width="14" height="18" fill="${N}"/>
   ${sapin(118,-34,.78,{lit:3,halo:false})}
   <path d="M -96 -150 L -96 -96" stroke="${N}" stroke-width="5"/><path d="M -136 -96 L -56 -96 L -70 -40 L -122 -40 Z" fill="${W}" stroke="${N}" stroke-width="6" stroke-linejoin="round"/></g>`+
   `<path d="M 0 -196 L 0 196" stroke="${N}" stroke-width="5" stroke-dasharray="4 16" stroke-linecap="round" opacity=".35"/>`,{neige:true}))}`}),
'm2-5':()=>({f:'corail',html:pied(5,7)+`<div class="col" style="top:136px"><h1 class="t" style="font-size:98px">Le silence <span class="fort">avant le dessert</span></h1>
 <p class="p" style="margin-top:30px;max-width:780px">Entre le plat et la bûche, on regarde les bougies.</p></div>
 ${svg(carte(540,915,860,450,
   bougie(-338,150,150,1.05)+bougie(-262,150,104,1.05)+
   // la bûche entière, sur son plat
   `<g transform="translate(-30 100) scale(.92)"><ellipse cx="0" cy="62" rx="236" ry="20" fill="${W}" stroke="${N}" stroke-width="6"/>
   <rect x="-190" y="-58" width="350" height="112" rx="56" fill="${N}" stroke="${N}" stroke-width="7"/>
   <path d="M -150 -26 q 60 -14 120 0 t 120 0 M -140 14 q 60 -14 120 0 t 110 0" fill="none" stroke="${NL}" stroke-width="6" stroke-linecap="round"/>
   <ellipse cx="160" cy="-2" rx="34" ry="56" fill="${CR}" stroke="${N}" stroke-width="7"/><path d="M 160 -2 m -4 0 a 8 12 0 1 1 8 4 a 16 26 0 1 1 -16 -14 a 24 40 0 0 1 22 -22" fill="none" stroke="${N}" stroke-width="5" stroke-linecap="round"/>
   ${neigeCap(-22,-58,250)}
   <path d="M -70 -64 q -22 -26 -44 -8 q 22 16 44 8 q 22 -26 46 -8 q -24 16 -46 8" fill="${N}" stroke="${N}" stroke-width="4" stroke-linejoin="round"/><circle cx="-76" cy="-58" r="9" fill="${C}" stroke="${N}" stroke-width="4"/><circle cx="-62" cy="-66" r="9" fill="${C}" stroke="${N}" stroke-width="4"/><circle cx="-66" cy="-50" r="9" fill="${C}" stroke="${N}" stroke-width="4"/></g>`+
   tasse(232,160,1.0)+tasse(336,160,.86)+eclat(140,-150,13,C)+eclat(-120,-120,10,C)+guirlande(-400,400,-204,18)))}`}),
'm2-6':()=>({f:'corail',html:pied(6,7)+`<div class="col" style="top:136px"><h1 class="t" style="font-size:98px">La photo <span class="fort">en deux clans</span></h1>
 <p class="p" style="margin-top:30px;max-width:780px">Personne ne l’a fait exprès. Ça se voit quand même.</p></div>
 ${svg(`<path d="M 380 690 L 540 600 L 700 690" fill="none" stroke="${N}" stroke-width="5"/><circle cx="540" cy="598" r="11" fill="${N}"/>`+
   `<g transform="translate(540 925) rotate(-2.5)"><rect x="-386" y="-224" width="800" height="476" rx="16" fill="#B93F24"/><rect x="-400" y="-238" width="800" height="476" rx="16" fill="${N}" stroke="${N}" stroke-width="7"/>
   <rect x="-366" y="-204" width="732" height="408" rx="6" fill="${W}"/><rect x="-336" y="-174" width="672" height="348" fill="#FFE7DF" stroke="${N}" stroke-width="5"/>
   <g transform="translate(0 0)">${guirlande(-330,330,-172,16)}${sapin(0,40,.82,{lit:'tout',halo:false})}
   ${[0,1,2].map(i=>famille(-290+i*88,[146,158,146][i],1.18,{sourire:true})).join('')}${[0,1,2].map(i=>amis(114+i*88,[146,158,146][i],1.18,{sourire:true})).join('')}</g>
   <rect x="-336" y="150" width="672" height="24" fill="${N}" opacity=".1"/></g>`+eclat(170,640,14,CR)+eclat(905,700,11,CR))}`}),
'm2-7':()=>({f:'corail',html:pied(7,7)+`<div class="col" style="top:120px"><h1 class="t" style="font-size:86px">Et si un jeu <span class="fort">les mélangeait</span> ?</h1>
 <p class="p" style="margin-top:24px">Un défi réussi, une boule du sapin s’allume.</p></div>
 ${svg(pastille(540,560,104,sapin(0,8,1.02,{lit:[1],rayons:[1],halo:false}),W,N))}
 <div class="col" style="top:700px"><h1 class="t" style="font-size:132px">Alors… <span class="fort">chiche ?</span></h1>
 <span class="bouton" style="margin-top:44px">Écris <b>FÊTE</b> en commentaire</span>
 <p class="raison" style="margin-top:40px;max-width:760px">Je t’envoie la démo à tester avant ta soirée.</p></div>
 <img data-calme src="a/chiche-noel-logo-fond-corail.png" style="position:absolute;left:385px;top:1150px;width:310px">`}),
};
