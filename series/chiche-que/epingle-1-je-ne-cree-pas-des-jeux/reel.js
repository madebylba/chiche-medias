// Reel épinglé n° 1 « Je ne crée pas des jeux. » : les 11 scènes, calées sur mots.json (voix clonée de Ludmila).
// window.renderFrame(t) dessine l'image à t secondes. L'avatar qui parle (scènes 1 et 10) est posé après, par scripts/incruste.py.
// Les deux vrais jeux (dossier captures/) sont affichés dans le téléphone dessiné.
const QR='1111111010110010001111111,1000001011000110101000001,1011101010010100101011101,1011101001110100101011101,1011101011110110101011101,1000001000101000101000001,1111111010101010101111111,0000000001100100000000000,1001111110101010110010111,0011000111001011000111110,0101111001100111000011001,0001110110011010011001111,0011001101011001001000001,1110110100001011100010010,1110001010000101001011111,1001000100100010111101101,1000101010101100111110110,0000000011000000100010110,1111111010110100101010001,1000001011010101100010000,1011101010011001111110000,1011101011010111011000011,1011101000110100000011111,1000001000101001010110111,1111111011111000101001001'.split(',');  // https://playwithchiche.com
const SCENES=[[0,'atelier'],[4.10,'nuit'],[14.25,'creme'],[30.90,'corail'],[45.25,'nuit'],[49.50,'creme'],[61.60,'corail'],[72.00,'nuit'],[82.15,'creme'],[95.15,'atelier'],[103.45,'corail']];
const sceneDe=t=>{ let k=0; SCENES.forEach(([a],i)=>{ if(t>=a) k=i; }); return k; };

// ---------- sous-titres mot à mot : [premier mot, dernier mot, options]
const PAGES=[[0,7,{y:615,fs:62,lh:70}],[23,29],[30,35],[36,40],[41,49],[50,59],[60,66],[67,73],[74,77],[78,82],[83,86],[87,93],[94,95],[98,101],[102,106],[107,109],[110,115],[116,121],[122,125],[126,130],[131,134],[135,138],[139,145],[155,159],[160,163],
  [164,168,{fin:64.25,nl:[167]}],[171,173],[174,178],[179,184],[185,190],[191,193],[194,198,{fin:74.95,nl:[197]}],[201,203],[204,207],[208,215],[216,220],[221,224],[225,229],[230,233,{fin:88.5}],[238,245],[246,248],[249,254],[255,257],
  [258,264,{y:565,fs:76,lh:86}],[265,269,{y:565,fs:76,lh:86}],[270,274,{y:565,fs:76,lh:86}],[275,276,{y:640,fs:120,lh:120,fin:103.45}]];
const CLES=new Set([5,7,24,26,29,31,35,40,49,58,59,61,64,66,68,70,77,82,83,86,93,95,101,106,109,112,121,122,125,126,130,131,134,138,142,145,157,159,163,166,173,178,182,184,187,190,193,196,203,207,214,219,223,229,232,245,248,250,254,257,260,264,265,268,271,274,276]);
let MOTS=[], LAYOUT=[];
function prepareSousTitres(){ const svg=document.getElementById('s'), te=document.createElementNS('http://www.w3.org/2000/svg','text');
  te.setAttribute('font-family',F1); te.setAttribute('font-weight','800'); te.setAttribute('letter-spacing','-1.5'); svg.appendChild(te);
  const larg=(m,fs)=>{ te.setAttribute('font-size',fs); te.textContent=m; return te.getComputedTextLength(); };
  LAYOUT=PAGES.map(([i0,i1,o={}],p)=>{ const fs=o.fs||86, lh=o.lh||100, y0=o.y||300, esp=fs*0.27; const lignes=[[]]; let lw=0;
    for(let i=i0;i<=i1;i++){ const w=larg(MOTS[i][0],fs); if((lw+w>900||(o.nl||[]).includes(i))&&lignes.at(-1).length){ lignes.push([]); lw=0; } lignes.at(-1).push([i,w]); lw+=w+esp; }
    const mots=[]; lignes.forEach((l,li)=>{ let x=540-(l.reduce((s,[,w])=>s+w,0)+esp*(l.length-1))/2; l.forEach(([i,w])=>{ mots.push({i,x:x+w/2,y:y0+li*lh}); x+=w+esp; }); });
    const suiv=PAGES[p+1]?MOTS[PAGES[p+1][0]][1]-0.08:999; return {fs,mots,debut:MOTS[i0][1]-0.08,fin:o.fin||Math.min(suiv,MOTS[i1][2]+0.7),n:lignes.length}; });
  te.remove(); }
function sousTitres(t){ let o=''; for(const p of LAYOUT){ if(t<p.debut||t>=p.fin) continue;
    for(const {i,x,y} of p.mots){ const a=MOTS[i][1]-0.04; if(t<a) continue; const cle=CLES.has(i), u=(t-a)/(cle?0.22:0.16);
      const k=cle?outBack(u)*0.55+0.45:outBack(u)*0.25+0.75, rot=cle?(1-clamp(u))*-8:0, parle=t<MOTS[i][2]+0.05;
      o+=`<text transform="translate(${x} ${y}) rotate(${rot}) scale(${k*(parle?1.05:1)})" text-anchor="middle" font-family="${F1}" font-weight="800" font-size="${p.fs}" letter-spacing="-1.5" fill="${cle?ACC:INK}" opacity="${clamp((t-a)/0.08)}">${MOTS[i][0]}</text>`; } }
  return o; }
// grand titre de la fiche (remplace les sous-titres de sa phrase)
const titre=(y,t,a,txt,col,fs=118)=>{ const k=a<0?1:pop(t,a,0.3); return grosTexte(540,y,k,[[txt,col]],fs); };

// ---------- briques nouvelles
const groupe=(x,y,k,inner,rot=0,op=1)=> k<=0.01||op<=0?'':`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})" opacity="${op}">${inner}</g>`;
const etincelles=(x,y,t,a,n=12,r0=60,r1=170,d=0.6)=>{ const v=seg(t,a,a+d); if(v<=0||v>=1) return ''; let o=''; for(let i=0;i<n;i++){ const g=i/n*Math.PI*2+0.3, r=r0+v*(r1-r0); o+=`<circle cx="${x+Math.cos(g)*r}" cy="${y+Math.sin(g)*r}" r="${11*(1-v)+3}" fill="${i%2?SOLEIL:BLANC}" stroke="${NUIT}" stroke-width="3" opacity="${1-v}"/>`; } return o; };
const LOGOS={corail:'logo-corail',nuit:'logo-nuit',creme:'logo-clair'};
const logo=(x,y,k,larg,fondL)=>groupe(x,y,k,`<image href="poses/${LOGOS[fondL]}.png" x="${-larg/2}" y="${-larg*709/2443/2}" width="${larg}" height="${larg*709/2443}"/>`);
const GLYPHES=[ // icônes d'applis imaginaires, sans marque
  c=>`<path d="M -14 26 L -14 -24 L 26 -32 L 26 16" fill="none" stroke="${c}" stroke-width="9" stroke-linejoin="round"/><circle cx="-24" cy="26" r="12" fill="${c}"/><circle cx="16" cy="17" r="12" fill="${c}"/>`,
  c=>`<path d="M -18 -30 L 32 0 L -18 30 Z" fill="${c}"/>`,
  c=>`<path d="M 0 32 C -54 -4 -34 -40 0 -14 C 34 -40 54 -4 0 32 Z" fill="${c}"/>`,
  c=>`<path d="M 8 -38 L -24 6 L -2 6 L -8 38 L 26 -8 L 4 -8 Z" fill="${c}"/>`,
  c=>`<rect x="-30" y="-30" width="60" height="60" rx="13" fill="none" stroke="${c}" stroke-width="8"/>${[[-13,-13],[13,13],[0,0],[13,-13],[-13,13]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="6" fill="${c}"/>`).join('')}`,
  c=>`<path d="M -36 -26 H 36 V 16 H 4 L -14 34 V 16 H -36 Z" fill="${c}" stroke="${c}" stroke-width="4" stroke-linejoin="round"/>`,
  c=>`<path d="M -26 -14 H 26 Q 44 -14 40 16 Q 34 34 20 18 L 14 12 H -14 L -20 18 Q -34 34 -40 16 Q -44 -14 -26 -14 Z" fill="${c}"/><circle cx="20" cy="-2" r="5" fill="${NUIT}"/><path d="M -20 -10 V 6 M -28 -2 H -12" stroke="${NUIT}" stroke-width="5"/>`,
  c=>`<path d="M 0 -34 L 10 -12 L 34 -9 L 16 7 L 21 31 L 0 19 L -21 31 L -16 7 L -34 -9 L -10 -12 Z" fill="${c}"/>`];
const FA=[[CORAIL,BLANC],[CREME,CORAIL],['#4A3D6E',CREME],[SOLEIL,NUIT]];
const appli=(x,y,k,i,rot=0)=>{ const [f,c]=FA[(i*3+(i>>2))%4]; return groupe(x,y,k,`<rect x="-62" y="-56" width="130" height="130" rx="32" fill="${NUIT}"/><rect x="-65" y="-65" width="130" height="130" rx="32" fill="${f}" stroke="${NUIT}" stroke-width="6"/><path d="M -48 -40 Q -44 -52 -30 -52 L 30 -52" stroke="#FFFFFF" stroke-width="6" fill="none" stroke-linecap="round" opacity=".45"/>${GLYPHES[i%8](c)}`,rot); };
const corbeille=(x,y,k,sq=0)=>groupe(x,y,k,`<g transform="scale(${1+sq*0.08} ${1-sq*0.1})"><ellipse cx="0" cy="4" rx="130" ry="16" fill="#000" opacity=".3"/><path d="M -118 -200 L 118 -200 L 94 0 L -94 0 Z" fill="${CREME}" stroke="${NUIT}" stroke-width="8" stroke-linejoin="round"/>${[-62,-21,21,62].map(a=>`<path d="M ${a*1.15} -176 L ${a*0.9} -22" stroke="${CORAIL}" stroke-width="9" stroke-linecap="round"/>`).join('')}<rect x="-134" y="-224" width="268" height="34" rx="17" fill="${CORAIL}" stroke="${NUIT}" stroke-width="7"/></g>`);
const croix=(x,y,k)=>groupe(x,y,k,`<circle r="66" fill="${NUIT}" transform="translate(7 8)"/><circle r="66" fill="${CORAIL}" stroke="${NUIT}" stroke-width="7"/><path d="M -25 -25 L 25 25 M 25 -25 L -25 25" stroke="${BLANC}" stroke-width="16" stroke-linecap="round"/>`);
const coeur=(x,y,k,rot=0)=>groupe(x,y,k,`<path d="M 0 44 C -76 -8 -48 -58 0 -20 C 48 -58 76 -8 0 44 Z" fill="${NUIT}" transform="translate(6 7)"/><path d="M 0 44 C -76 -8 -48 -58 0 -20 C 48 -58 76 -8 0 44 Z" fill="${CORAIL}" stroke="${NUIT}" stroke-width="7" stroke-linejoin="round"/><path d="M -34 -16 Q -32 -28 -20 -29" stroke="${BLANC}" stroke-width="7" fill="none" stroke-linecap="round"/>`,rot);
const sac=(x,y,k,rot=0,f=CORAIL)=>groupe(x,y,k,`<path d="M -28 -62 Q -28 -104 0 -104 Q 28 -104 28 -62" fill="none" stroke="${NUIT}" stroke-width="9"/><path d="M -58 -70 L 58 -70 L 66 58 L -66 58 Z" fill="${f}" stroke="${NUIT}" stroke-width="7" stroke-linejoin="round"/><path d="M -48 -58 L -52 40" stroke="#FFFFFF" stroke-width="7" opacity=".4" stroke-linecap="round"/><g transform="translate(0 -2) scale(.8)"><path d="M 0 34 C -54 -2 -34 -40 0 -14 C 34 -40 54 -2 0 34 Z" fill="${f===CORAIL?BLANC:CORAIL}"/></g>`,rot);
const petiteBulle=(x,y,k,f,pts,gauche)=>groupe(x,y,k,`<path d="M -70 -50 H 70 Q 90 -50 90 -30 V 24 Q 90 44 70 44 H ${gauche?-10:40} L ${gauche?-44:44} 78 L ${gauche?-40:10} 44 H -70 Q -90 44 -90 24 V -30 Q -90 -50 -70 -50 Z" fill="${f}" stroke="${NUIT}" stroke-width="7" stroke-linejoin="round"/>${pts}`);
const points=(c,t,d=0)=>[-34,0,34].map((x,i)=>`<circle cx="${x}" cy="${-3-7*Math.max(0,Math.sin(t*7-i*0.9+d))}" r="9" fill="${c}"/>`).join('');
const wifi=(x,y,k,t)=>groupe(x,y,k,[0,1,2].map(i=>`<path d="M ${-16-i*15} ${-10-i*15} Q 0 ${-32-i*22} ${16+i*15} ${-10-i*15}" fill="none" stroke="${CORAIL}" stroke-width="9" stroke-linecap="round" opacity="${Math.sin(t*6-i)>-0.3?1:0.3}"/>`).join('')+`<circle cy="4" r="8" fill="${CORAIL}"/>`);
// un invité ou un client avec un petit téléphone allumé
const perso=(x,y,k,type,o={})=>invite(x,y,k,type,o)+(o.tel?groupe(x+(o.telX||0)*k,y-26*k,k,`<circle r="34" fill="${SOLEIL}" opacity=".35"/><rect x="-12" y="-21" width="24" height="42" rx="6" fill="${NUIT}"/><rect x="-8" y="-15" width="16" height="28" rx="2" fill="#FFE7A8"/>`):'');
// le téléphone : inner est dessiné dans un écran de 460 x 824
const TW=460, TH=824; let nTel=0;
function telephone(x,y,k,inner,rot=0){ const id='ecran'+(nTel++); return groupe(x,y,k,`<rect x="${-TW/2-22+16}" y="${-TH/2-22+16}" width="${TW+44}" height="${TH+44}" rx="70" fill="${OMBRE}"/><rect x="${-TW/2-22}" y="${-TH/2-22}" width="${TW+44}" height="${TH+44}" rx="70" fill="${NUIT}" stroke="${BLANC}" stroke-width="5"/><clipPath id="${id}"><rect x="${-TW/2}" y="${-TH/2}" width="${TW}" height="${TH}" rx="50"/></clipPath><g clip-path="url(#${id})"><rect x="${-TW/2}" y="${-TH/2}" width="${TW}" height="${TH}" fill="#1b1430"/>${inner}</g><rect x="-40" y="${-TH/2-15}" width="80" height="9" rx="4.5" fill="#4A3D6E"/>`,rot); }
const im=(src,x,y,w,h,op=1)=>`<image href="${src}" x="${x}" y="${y}" width="${w}" height="${h}" opacity="${op}" preserveAspectRatio="none"/>`;
const num=(n,l=4)=>String(n).padStart(l,'0');
const N_ROUE=112, N_D=60, N_E=74, TAP=12;
const ecranSapin=(seg_,i)=>im(`captures/sapin/${seg_}-${num(i)}.jpg`,-TW/2,-TH/2,TW,TH);
// la roue et son bouton (capture de 390 x 530, marges de la page rognées), sous la barre du haut
const ecranRoue=i=>`<rect x="${-TW/2}" y="${-TH/2}" width="${TW}" height="${TH}" fill="#1e1633"/><svg x="${-TW/2}" y="${-TH/2+110}" width="${TW}" height="${TW*462/344}" viewBox="23 0 344 462">${im(`captures/roue/r${num(i)}.jpg`,0,0,390,530)}</svg>`;
const qrVrai=(x,y,k,c)=>{ const n=QR.length; let p=''; QR.forEach((l,r)=>[...l].forEach((b,q)=>{ if(b==='1') p+=`M ${q} ${r}h1v1h-1z`; })); return `<g transform="translate(${x-c*n/2} ${y-c*n/2}) scale(${c})"><path d="${p}" fill="${NUIT}" shape-rendering="crispEdges"/></g>`; };
const carteQR=(x,y,k,rot=0)=>carte(x,y,400,470,k,`<g>${qrVrai(0,-28,1,12)}</g><rect x="-120" y="166" width="240" height="30" rx="15" fill="${CORAIL}"/>${etoile(-160,181,0.7)}${etoile(160,181,0.7)}`,BLANC,rot,false);

// ---------- l'atelier de chiche! (décor des face caméra)
let ATELIER_FIXE='';
function atelierFixe(){ let o=`<linearGradient id="mur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1E1633"/><stop offset=".6" stop-color="#2F2450"/><stop offset="1" stop-color="#3A2C5E"/></linearGradient><radialGradient id="lampe"><stop offset="0" stop-color="#FFD98A" stop-opacity=".85"/><stop offset=".35" stop-color="#FFB25E" stop-opacity=".38"/><stop offset="1" stop-color="#FF6B4A" stop-opacity="0"/></radialGradient><linearGradient id="bois" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF9A80"/><stop offset=".12" stop-color="#FF6B4A"/><stop offset="1" stop-color="#C9452B"/></linearGradient>
  <rect width="1080" height="1920" fill="url(#mur)"/>`;
  for(let x=0;x<1080;x+=90) o+=`<path d="M ${x} 0 V 1560" stroke="#1E1633" stroke-width="3" opacity=".35"/>`;
  // panneau d'idées épinglées, à droite : ticket, étoile, flocon, bulles
  o+=`<g transform="translate(890 960)"><rect x="-150" y="-210" width="312" height="420" rx="16" fill="#120C22" opacity=".55"/><rect x="-160" y="-222" width="312" height="420" rx="16" fill="#E0B489" stroke="${NUIT}" stroke-width="8"/>`;
  const fiche=(x,y,r,f,g)=>`<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-54" y="-54" width="112" height="112" rx="6" fill="${NUIT}" opacity=".35"/><rect x="-58" y="-58" width="112" height="112" rx="6" fill="${f}" stroke="${NUIT}" stroke-width="5"/>${g}<circle cx="-2" cy="-50" r="9" fill="${CORAIL}" stroke="${NUIT}" stroke-width="4"/></g>`;
  o+=fiche(-82,-130,-5,CREME,`<g transform="translate(-2 4)">${flocon(0,0,1.05,NUIT)}</g>`)+fiche(66,-120,6,SOLEIL,`<path d="M -40 -14 H 36 V 6 A 9 9 0 0 0 36 24 V 36 H -40 V 24 A 9 9 0 0 0 -40 6 Z" fill="${CREME}" stroke="${NUIT}" stroke-width="5"/>`)+fiche(-78,14,4,CORAIL,`<g transform="translate(-2 6)">${etoile(0,0,1.15,CREME)}</g>`)+fiche(72,26,-4,CREME,`<g transform="translate(-2 6) scale(.62)">${GLYPHES[2](CORAIL)}</g>`)+fiche(-60,136,-3,CREME,`<g transform="translate(-2 4) scale(1.05)">${GLYPHES[4](NUIT)}</g>`)+`</g>`;
  // étagère à gauche, sous la fenêtre
  o+=`<rect x="0" y="1330" width="300" height="22" rx="6" fill="#120C22"/><rect x="0" y="1322" width="300" height="22" rx="6" fill="${CORAIL}" stroke="${NUIT}" stroke-width="5"/>`;
  o+=cadeau(70,1320,0.62,SOLEIL,CORAIL,-3)+cadeau(196,1322,0.46,CREME,CORAIL,4);
  // bureau
  o+=`<rect x="0" y="1560" width="1080" height="360" fill="url(#bois)"/><rect x="0" y="1546" width="1080" height="34" fill="#FFB59F" stroke="${NUIT}" stroke-width="6"/>`;
  return o; }
function atelier(t){ let o=ATELIER_FIXE||(ATELIER_FIXE=atelierFixe());
  // fenêtre sur la nuit qui neige
  const X=60,Y=740,W=330,H=500;
  o+=`<clipPath id="vitre"><rect x="${X}" y="${Y}" width="${W}" height="${H}" rx="18"/></clipPath><rect x="${X+12}" y="${Y+14}" width="${W}" height="${H}" rx="18" fill="#120C22" opacity=".6"/><g clip-path="url(#vitre)"><rect x="${X}" y="${Y}" width="${W}" height="${H}" fill="#151030"/><circle cx="${X+250}" cy="${Y+90}" r="70" fill="#FFE7A8" opacity=".14"/><circle cx="${X+250}" cy="${Y+90}" r="38" fill="#FFF3D6"/>`;
  [[0,330,110],[104,280,120],[216,350,120]].forEach(([x,h,w],i)=>{ o+=`<path d="M ${X+x} ${Y+h+40} L ${X+x+w/2} ${Y+h-20} L ${X+x+w} ${Y+h+40} V ${Y+H} H ${X+x} Z" fill="#2B2147"/><path d="M ${X+x-4} ${Y+h+42} L ${X+x+w/2} ${Y+h-22} L ${X+x+w+4} ${Y+h+42}" stroke="#FFFFFF" stroke-width="10" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`; for(let q=0;q<2;q++) o+=`<rect x="${X+x+22+q*40}" y="${Y+h+62}" width="26" height="32" rx="4" fill="#FFC93C" opacity="${0.65+0.2*Math.sin(t*2+i+q*2)}"/>`; });
  for(let i=0;i<46;i++){ const y=(rnd(i+300)*H+t*(38+rnd(i+400)*46))%H; o+=`<circle cx="${X+rnd(i+200)*W+Math.sin(t*1.4+i)*8}" cy="${Y+y}" r="${2+rnd(i+500)*4}" fill="#FFFFFF" opacity="${0.5+0.4*rnd(i+600)}"/>`; }
  o+=`</g><path d="M ${X+W/2} ${Y} V ${Y+H} M ${X} ${Y+230} H ${X+W}" stroke="${CORAIL}" stroke-width="12"/><rect x="${X}" y="${Y}" width="${W}" height="${H}" rx="18" fill="none" stroke="${NUIT}" stroke-width="30"/><rect x="${X}" y="${Y}" width="${W}" height="${H}" rx="18" fill="none" stroke="${CORAIL}" stroke-width="18"/>`+neige(X+W/2,Y+H-4,W-10);
  // lampe chaude posée sur le bureau, et son halo qui respire
  const h=1+Math.sin(t*1.7)*0.02; o+=`<circle cx="955" cy="1330" r="${430*h}" fill="url(#lampe)"/><path d="M 955 1556 V 1360" stroke="${NUIT}" stroke-width="20"/><path d="M 955 1556 V 1360" stroke="${SOLEIL}" stroke-width="9"/><ellipse cx="955" cy="1552" rx="76" ry="18" fill="${SOLEIL}" stroke="${NUIT}" stroke-width="7"/><path d="M 905 1240 H 1005 L 1050 1378 H 860 Z" fill="${CREME}" stroke="${NUIT}" stroke-width="8" stroke-linejoin="round"/><path d="M 878 1378 H 1032" stroke="#FFD98A" stroke-width="12" stroke-linecap="round"/>`;
  // guirlande en haut du mur, sur deux arcs
  o+=guirlande(-20,560,120,t,40)+guirlande(540,1100,120,t+0.5,40);
  INK=CREME; ACC=CORAIL; OMBRE=CORAIL; return o; }
const fondDe=(nom,t)=>nom==='atelier'?atelier(t):fond(nom,t);

// ---------- les scènes
const S={};
// 1. face cam : le titre est là dès la première image
S[0]=t=>{ const a=2.45, b=t>a&&t<a+0.5?1+Math.sin(seg(t,a,a+0.5)*Math.PI)*0.07:1; let o='';
  o+=groupe(540,370,b,`<text text-anchor="middle" font-family="${F1}" font-weight="800" letter-spacing="-4" font-size="136" fill="${CREME}"><tspan x="0" y="-22">JE NE CRÉE PAS</tspan><tspan x="0" y="122" fill="${CORAIL}">DES JEUX.</tspan></text>`);
  return o; };
// 2. les applis qui s'empilent puis partent à la corbeille ; le petit écran qui s'allume une fois
const PILE=[[-225,0],[-75,0],[75,0],[225,0],[-150,-138],[0,-138],[150,-138],[-75,-276],[75,-276],[0,-414]];
const PLOPS=PILE.map((_,i)=>4.75+i*0.31);
S[1]=t=>{ let o='';
  if(t<6.38) o+=titre(320,t,4.2,'DES JEUX,',CREME,122)+titre(440,t,5.2,'IL Y EN A PARTOUT',CORAIL,100);
  const kb=pop(t,8.05,0.3)*(1-inOut(seg(t,9.25,9.5))); const X=560,Y=1190;
  let sq=0; PILE.forEach((_,i)=>{ const f=8.5+(9-i)*0.055+0.3; const v=seg(t,f,f+0.12); if(v>0&&v<1) sq=Math.max(sq,Math.sin(v*Math.PI)); });
  const vol=[]; PILE.forEach(([dx,dy],i)=>{ const a=PLOPS[i], f=8.5+(9-i)*0.055; if(t<a) return;
    const v=seg(t,a,a+0.26), chute=v<0.75?Math.pow(v/0.75,2):1-Math.sin((v-0.75)/0.25*Math.PI)*0.05; let x=X+dx, y=lerp(500,Y+dy,chute), k=Math.min(1,v*4), r=(rnd(i+3)-0.5)*14;
    if(t>f){ const w=inOut(seg(t,f,f+0.32)); if(w>=1) return; x=lerp(x,850,w); y=lerp(y,1180,w)-Math.sin(w*Math.PI)*170; k=1-0.45*w; r+=w*160; }
    vol.push(appli(x,y,k,i,r)); });
  o+=vol.join('')+corbeille(850,1390,kb*1.05,sq);
  const kt=pop(t,9.45,0.3); if(kt>0.01){ const on=seg(t,9.75,9.9), off=seg(t,11.35,11.55), W=600,H=380;
    let ec=`<rect x="${-W/2}" y="${-H/2}" width="${W}" height="${H}" rx="24" fill="#120C22"/>`;
    if(on>0&&off<1){ const cl=off>0?`scale(${1-off*0.2} ${Math.max(0.02,1-off)})`:`scale(1 ${on})`; let c=`<rect x="${-W/2}" y="${-H/2}" width="${W}" height="${H}" rx="24" fill="${CORAIL}"/>`;
      for(let i=0;i<12;i++) c+=`<path transform="rotate(${i*30+t*40})" d="M 0 0 L -60 -420 L 60 -420 Z" fill="${i%2?'#FF8A6E':CORAIL}"/>`;
      for(let i=0;i<16;i++){ const y=((rnd(i)*380+t*230)%380)-190; c+=`<rect x="${-270+rnd(i+20)*540}" y="${y}" width="20" height="12" rx="3" fill="${[CREME,SOLEIL,NUIT][i%3]}" transform="rotate(${t*200+i*40} ${-270+rnd(i+20)*540} ${y})"/>`; }
      c+=groupe(0,6,1.9+0.18*Math.sin(t*9),`<g>${etoile(0,0,1.7,SOLEIL)}</g>`,Math.sin(t*5)*10); ec+=`<g transform="${cl}">${c}</g>`; }
    if(off>=1&&t<11.75) ec+=`<rect x="${-200*(1-seg(t,11.55,11.75))}" y="-3" width="${400*(1-seg(t,11.55,11.75))}" height="6" rx="3" fill="${CREME}"/>`;
    ec+=`<path d="M ${-W/2+30} ${-H/2+26} H -120" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".16"/>`;
    const lum=on*(1-off); if(lum>0) o+=`<ellipse cx="590" cy="930" rx="560" ry="420" fill="url(#haloC)" opacity="${0.9*lum}"/>`;
    o+=groupe(590,930,kt,`<path d="M -70 ${H/2+20} L -96 ${H/2+84} M 70 ${H/2+20} L 96 ${H/2+84}" stroke="${CREME}" stroke-width="14" stroke-linecap="round"/><rect x="${-W/2-14}" y="${-H/2-12}" width="${W+52}" height="${H+52}" rx="42" fill="${CORAIL}"/><rect x="${-W/2-26}" y="${-H/2-26}" width="${W+52}" height="${H+52}" rx="42" fill="${CREME}" stroke="${NUIT}" stroke-width="7"/><clipPath id="tv2"><rect x="${-W/2}" y="${-H/2}" width="${W}" height="${H}" rx="24"/></clipPath><g clip-path="url(#tv2)">${ec}</g>`);
    // un flocon de poussière se pose, plus personne ne regarde
    if(t>12){ const v=seg(t,12,13.6); o+=neigeFine(590,712,v*560); } }
  o+=avatar(240,1950,pop(t,4.25,0.35),3,balance(t,0.8),500,t); return o; };
const neigeFine=(x,y,w)=>w<60?'':neige(x,y,w);
// 3. trois loisirs cochés ; deux personnes qui se ratent ; le client qui s'en va ; le salon où chacun reste de son côté
S[2]=t=>{ let o='';
  const s1=1-inOut(seg(t,17.2,17.45));
  if(s1>0.01) [[210,0,14.95],[540,1,15.45],[870,6,15.95]].forEach(([x,g,a],i)=>{ const k=pop(t,a,0.3)*s1; const f=[CORAIL,NUIT,CORAIL][i];
    o+=carte(x,900,280,330,k,`<g transform="translate(0 -14) scale(2.3)">${GLYPHES[g](f)}</g>`,BLANC,[-4,2,5][i],true)+coche(x+96,1052,0.92*pop(t,a+0.5,0.25)*s1); });
  const s2=pop(t,17.45,0.32)*(1-inOut(seg(t,20.2,20.45)));
  if(s2>0.01){ const app=inOut(seg(t,17.6,18.6)), ecart=inOut(seg(t,19.0,19.9)); const xa=lerp(150,330,app)-ecart*70, xb=lerp(930,750,app)+ecart*70;
    let d=carte(540,900,900,520,1,'',BLANC,0,true);
    d+=`<path d="M ${xa+110} 930 H ${lerp(540,xa+130,ecart)} M ${xb-110} 930 H ${lerp(540,xb-130,ecart)}" stroke="${CORAIL}" stroke-width="14" stroke-dasharray="4 30" stroke-linecap="round"/>`;
    d+=perso(xa,1090,2.3,'a',{regard:ecart>0.3?-6:6,moue:ecart>0.3})+perso(xb,1090,2.3,'f',{regard:ecart>0.3?6:-6,moue:ecart>0.3,bonnetCol:CORAIL});
    if(ecart>0.1) d+=coeurBrise(540,900,1.35*pop(t,19.55,0.3));
    o+=groupe(540,900,s2,`<g transform="translate(-540 -900)">${d}</g>`); }
  if(t>20.45&&t<23.75){ const k=pop(t,20.5,0.32)*(1-inOut(seg(t,23.45,23.7))); const m=seg(t,21.3,23.5), x=lerp(470,1220,m), pas=Math.abs(Math.sin(t*9))*14*(m>0&&m<1?1:0);
    o+=`<rect x="0" y="1196" width="1080" height="10" rx="5" fill="${NUIT}" opacity="${0.18*clamp(k)}"/>`;
    o+=groupe(395,930,k*2.0,`<g transform="translate(0 0)">${boutique(0,0,1)}</g>`);
    if(t>20.95){ const kk=pop(t,20.95,0.25); o+=perso(x,1210-pas,1.95*kk,'a',{regard:8})+sac(x+92,1180-pas,0.82*pop(t,21.0,0.3),Math.sin(t*9)*6); }
    if(t>22.75) o+=groupe(lerp(700,840,m),850-seg(t,22.75,23.6)*50,pop(t,22.75,0.25),`<g opacity="${1-seg(t,23.1,23.6)}">${petiteBulle(0,0,1,BLANC,`<g transform="scale(.42) translate(0 -12)">${boutique(0,0,0.9)}</g>`,true)}</g>`); }
  if(t>=23.68){ const k=pop(t,23.7,0.35); const X0=80,X1=1000,Y0=600,Y1=1180; let d=`<rect x="${X0+14}" y="${Y0+14}" width="${X1-X0}" height="${Y1-Y0}" rx="26" fill="${NUIT}"/><clipPath id="salon"><rect x="${X0}" y="${Y0}" width="${X1-X0}" height="${Y1-Y0}" rx="26"/></clipPath><g clip-path="url(#salon)"><rect x="${X0}" y="${Y0}" width="${X1-X0}" height="${Y1-Y0}" fill="#FFE3D6"/><rect x="${X0}" y="1090" width="${X1-X0}" height="120" fill="#E0B489"/><path d="M ${X0} 1090 H ${X1}" stroke="${NUIT}" stroke-width="6"/><ellipse cx="540" cy="1138" rx="330" ry="30" fill="${CORAIL}" opacity=".55"/>`;
    d+=`<rect x="440" y="680" width="200" height="190" rx="12" fill="#2A2145" stroke="${NUIT}" stroke-width="7"/><path d="M 540 680 V 870 M 440 770 H 640" stroke="${CREME}" stroke-width="8"/>`+guirlande(X0,X1,622,t,24)+sapin(885,1000,1.75,t);
    [[0,'a',150,715,0.0],[1,'f',930,366,0.15],[2,'a',560,983,0.3],[3,'f',420,99,0.1]].forEach(([i,ty,xa,xb,dl])=>{ const m=inOut(seg(t,23.9+dl,27.0+dl)), x=lerp(xa,xb,m)*0.86+75, dir=xb>xa?1:-1, bouge=m>0&&m<1; const y=(i%2?1128:1166)-Math.abs(Math.sin(t*7+i))*9*(bouge?1:0);
      d+=perso(x,y,1.75,ty,{regard:dir*8,moue:t>26.2,bas:t>27?6:0,bonnetCol:CORAIL,tel:t>27.05+i*0.12,telX:0}); if(t>27.4) d+=wifi(x,y-232,0.7*pop(t,27.4+i*0.12,0.25)*(1-seg(t,28.5,28.8)),t+i); });
    if(t>28.55){ [0,1,2].forEach(i=>{ const u=pop(t,28.6+i*0.22,0.25); if(u>0.01){ const xm=[275,540,805][i]; d+=`<path d="M ${xm} 1150 V ${1150-250*clamp(u)}" stroke="${NUIT}" stroke-width="9" stroke-dasharray="20 18" stroke-linecap="round"/>`; } }); }
    d+=`</g><rect x="${X0}" y="${Y0}" width="${X1-X0}" height="${Y1-Y0}" rx="26" fill="none" stroke="${NUIT}" stroke-width="8"/>`+neige(540,Y0,X1-X0);
    o+=groupe(540,890,k,`<g transform="translate(-540 -890)">${d}</g>`)+etiquette(540,1240,pop(t,24.3,0.3),'CHACUN DE SON CÔTÉ',CORAIL,BLANC,52); }
  o+=avatar(250,1950,pop(t,14.35,0.35),4,balance(t,0.6),620,t); return o; };
const coeurBrise=(x,y,k)=>groupe(x,y,k,`<g transform="translate(-9 0) rotate(-8)"><path d="M 0 44 C -76 -8 -48 -58 0 -20 L -10 0 L 6 14 Z" fill="${CORAIL}" stroke="${NUIT}" stroke-width="7" stroke-linejoin="round"/></g><g transform="translate(9 0) rotate(8)"><path d="M 0 44 L 6 14 L -10 0 L 0 -20 C 48 -58 76 -8 0 44 Z" fill="${CORAIL}" stroke="${NUIT}" stroke-width="7" stroke-linejoin="round"/></g>`);
// 4. le ticket doré « un prétexte » s'ouvre en deux ; le logo se pose, chiche surgit
const TKW=860,TKH=400;
const formeTicket=`M ${-TKW/2+30} ${-TKH/2} H ${TKW/2-30} Q ${TKW/2} ${-TKH/2} ${TKW/2} ${-TKH/2+30} V -52 A 52 52 0 0 0 ${TKW/2} 52 V ${TKH/2-30} Q ${TKW/2} ${TKH/2} ${TKW/2-30} ${TKH/2} H ${-TKW/2+30} Q ${-TKW/2} ${TKH/2} ${-TKW/2} ${TKH/2-30} V 52 A 52 52 0 0 0 ${-TKW/2} -52 V ${-TKH/2+30} Q ${-TKW/2} ${-TKH/2} ${-TKW/2+30} ${-TKH/2} Z`;
function ticket(t){ const reflet=((t-34.3)*700)%1800-900; return `<path d="${formeTicket}" fill="url(#or)" stroke="${NUIT}" stroke-width="9" stroke-linejoin="round"/><clipPath id="tk"><path d="${formeTicket}"/></clipPath><g clip-path="url(#tk)"><path d="M ${reflet} -220 l 90 0 l -160 440 l -90 0 Z" fill="#FFFFFF" opacity=".5"/></g><path d="M -330 -150 H 330 M -330 150 H 330" stroke="${NUIT}" stroke-width="5" stroke-dasharray="2 18" stroke-linecap="round"/><path d="M 0 ${-TKH/2+14} V ${TKH/2-14}" stroke="${NUIT}" stroke-width="5" stroke-dasharray="14 14" opacity=".35"/><text y="42" text-anchor="middle" font-family="${F1}" font-weight="800" font-size="116" letter-spacing="-3" fill="${NUIT}">UN PRÉTEXTE</text>${etoile(-300,-100,0.8)}${etoile(300,100,0.8)}${flocon(300,-100,0.7)}${flocon(-300,100,0.7)}`; }
function moitie(cote,t){ // une moitié du ticket qui se retourne : cote -1 (porte de boutique) ou 1 (deux bulles)
  const v=seg(t,cote<0?35.45:35.55,cote<0?36.2:36.3), w=inOut(v), f=cote<0?inOut(seg(t,35.95,36.35)):inOut(seg(t,37.35,37.75)); const x=540+cote*lerp(215,242,w), sx=Math.abs(Math.cos(f*Math.PI)); const recto=f<0.5;
  const demi=`<clipPath id="d${cote}"><rect x="${cote<0?-TKW/2-10:0}" y="-230" width="${TKW/2+10}" height="460"/></clipPath>`;
  let c; if(recto) c=`${demi}<g transform="translate(${-cote*215} 0)"><g clip-path="url(#d${cote})">${ticket(t)}</g></g>`;
  else { const W=430,H=520; c=`<rect x="${-W/2+12}" y="${-H/2+12}" width="${W}" height="${H}" rx="26" fill="${NUIT}"/><rect x="${-W/2}" y="${-H/2}" width="${W}" height="${H}" rx="26" fill="url(#or)" stroke="${NUIT}" stroke-width="8"/>`;
    if(cote<0){ const ouv=inOut(seg(t,36.4,36.9)); // la porte s'ouvre, la lumière sort, le client revient
      c+=`<rect x="-120" y="-150" width="240" height="350" rx="10" fill="${NUIT}"/><rect x="-104" y="-134" width="208" height="334" fill="#FFF3D6"/>`+groupe(0,196,1.5*pop(t,36.75,0.3),invite(0,0,1,'a',{rire:1}))+groupe(62,186,0.55*pop(t,36.85,0.3),sac(0,0,1));
      const L=208*(1-ouv*0.82); c+=`<path d="M -104 -134 L ${-104+L} ${-134-ouv*22} V ${200+ouv*22} L -104 200 Z" fill="${CORAIL}" stroke="${NUIT}" stroke-width="6" stroke-linejoin="round"/><rect x="${-104+L*0.2}" y="-96" width="${L*0.6}" height="110" rx="6" fill="#BFE3EE" stroke="${NUIT}" stroke-width="5"/><circle cx="${-104+L*0.84}" cy="50" r="9" fill="${NUIT}"/>`;
      for(let i=0;i<5;i++) c+=`<path d="M ${-150+i*60} -186 h 60 v 28 q -30 34 -60 0 Z" fill="${i%2?BLANC:CORAIL}" stroke="${NUIT}" stroke-width="5" stroke-linejoin="round"/>`; }
    else { c+=petiteBulle(-46,-92,1.35*pop(t,37.75,0.28),CORAIL,points(BLANC,t),true)+petiteBulle(52,96,1.35*pop(t,38.35,0.28),BLANC,points(CORAIL,t,1.5),false); } }
  const sort=inOut(seg(t,39.15,39.4)); return groupe(x+cote*sort*700,870-Math.sin(v*Math.PI)*30,1,`<g transform="scale(${Math.max(0.02,sx)} 1)">${c}</g>`,cote*(3*w+sort*20)+Math.sin(t*2+cote)*w); }
S[3]=t=>{ let o=`<linearGradient id="or" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE08A"/><stop offset=".5" stop-color="#FFC93C"/><stop offset="1" stop-color="#F2A81D"/></linearGradient>`;
  if(t<34.5){ const k=pop(t,31.2,0.35)*(1-seg(t,34.3,34.45)), p=1+Math.sin(t*4)*0.02; o+=groupe(540,870,k*p,`<path d="${formeTicket}" fill="${CREME}" fill-opacity=".22" stroke="${CREME}" stroke-width="9" stroke-dasharray="34 24" stroke-dashoffset="${-t*60}" stroke-linecap="round"/>`+[0,1,2].map(i=>groupe(-150+i*150,0,0.6+0.5*Math.max(0,Math.sin(t*4-i)),`<circle r="20" fill="${CREME}"/>`)).join('')); }
  if(t>=34.3&&t<35.5) o+=groupe(540,870,pop(t,34.32,0.36),`<path d="${formeTicket}" fill="${NUIT}" transform="translate(14 16)"/>`+ticket(t),Math.sin((t-34.3)*5)*2)+etincelles(540,870,t,34.4,18,260,520,0.8);
  if(t>=35.5&&t<39.45) o+=moitie(-1,t)+moitie(1,t);
  const ka=pop(t,31.0,0.35)*(1-inOut(seg(t,39.1,39.35))); o+=avatar(540,1950,ka,5,balance(t,0.6),800,t);
  if(t>39.9){ const kl=pop(t,39.95,0.42); o+=etincelles(540,690,t,40.05,20,240,520,0.9)+logo(540,690,kl*(1+0.012*Math.sin(t*3)),800,'corail');
    const m=seg(t,40.55,40.95), prep=seg(t,43.95,44.5), saut=seg(t,44.5,45.1); const y=1935+(1-outBack(m))*1100-Math.sin(saut*Math.PI)*120, sy=1-Math.sin(prep*Math.PI/2)*(saut>0?0:0.09)+0.05*Math.sin(saut*Math.PI)+(m>=1&&prep<=0?Math.sin(t*3)*0.008:0);
    if(m>0) o+=etincelles(540,1500,t,40.7,16,240,520,0.7)+chicheImg(540,y,1,'surgit',0,960,2-sy,sy); }
  return o; };
// 5. trois défis, trois pictos qui s'allument
S[4]=t=>{ let o=''; const P=[[215,45.42],[540,46.66],[865,48.16]];
  P.forEach(([x,a],i)=>{ const k=pop(t,45.3+i*0.05,0.3), on=clamp((t-a)/0.15), b=1+0.14*Math.sin(seg(t,a,a+0.35)*Math.PI); const cx=x, cy=790;
    if(on>0) o+=`<circle cx="${cx}" cy="${cy}" r="${(300+8*Math.sin(t*4+i))*on}" fill="url(#haloO)"/>`+etincelles(cx,cy,t,a,12,130,230,0.6);
    const saut=i===2&&on?Math.abs(Math.sin((t-a)*7))*46*Math.max(0.35,1-(t-a)*0.4):0;
    const ic=i===0?sac(0,26,1.05,on?Math.sin((t-a)*8)*6*Math.max(0,1-(t-a)):0):i===1?petiteBulle(-22,-34,0.72,CORAIL,points(BLANC,on?t:0),true)+petiteBulle(26,48,0.72,CREME,points(NUIT,on?t:0,1.5),false):groupe(0,20-saut,1.9,flocon(0,0,1,CORAIL))+`<ellipse cx="0" cy="96" rx="${50-saut*0.4}" ry="8" fill="${NUIT}" opacity=".18"/>`;
    o+=groupe(cx,cy,k*b,`<rect x="-126" y="-126" width="270" height="270" rx="40" fill="${on?CORAIL:'#120C22'}"/><rect x="-135" y="-135" width="270" height="270" rx="40" fill="${on?BLANC:'#3A3057'}" stroke="${NUIT}" stroke-width="7"/><g opacity="${0.22+0.78*on}">${ic}</g>`); });
  const h=t>45.4?Math.sin(t*3)*0.01:0; o+=avatar(265,1950,pop(t,45.4,0.35),8,balance(t,0.8),510,t)+chicheImg(780,1935,pop(t,45.5,0.36),'defi',Math.sin(t*2.2)*2,930,1-h,1+h); return o; };
// 6. la pelote qui devient un simple « ! » ; ni appli ni compte ; le QR code, le téléphone, le vrai accueil du Sapin
const PEL=(()=>{ const a=[]; for(let i=0;i<=220;i++){ const u=i/220, g=u*Math.PI*2; a.push([300*Math.sin(g*5+1.1)*(0.62+0.38*Math.sin(g*3)),215*Math.sin(g*7+0.4)*(0.7+0.3*Math.cos(g*2)),u]); } return a; })();
function pelote(t){ const a=inOut(seg(t,51.35,52.7)), b=inOut(seg(t,52.95,53.55)); let d=''; const pts=PEL.map(([x,y,u])=>{ const ld=(u-0.5)*640; let X=lerp(x+Math.sin(t*2+u*30)*6*(1-a),ld,a), Y=lerp(y+Math.cos(t*2+u*26)*6*(1-a),0,a); const ang=b*Math.PI/2, f=lerp(1,0.52,b); return [X*f*Math.cos(ang)-Y*Math.sin(ang),X*f*Math.sin(ang)+Y*Math.cos(ang)-b*70]; });
  d='M '+pts.map(p=>p.map(v=>v.toFixed(1)).join(' ')).join(' L '); const l=lerp(16,96,b);
  return groupe(560,880,pop(t,49.75,0.35)*(1-inOut(seg(t,54.05,54.25))),`<path d="${d}" fill="none" stroke="${NUIT}" stroke-width="${l+16}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${CORAIL}" stroke-width="${l}" stroke-linecap="round" stroke-linejoin="round"/>`+groupe(0,215,pop(t,53.5,0.28),`<circle r="60" fill="${NUIT}"/><circle r="52" fill="${CORAIL}"/>`),b*8)+etincelles(560,900,t,53.55,16,170,380,0.6); }
S[5]=t=>{ let o='';
  if(t<54.3) o+=pelote(t);
  if(t>=54.2&&t<57.65){ const s=1-inOut(seg(t,57.35,57.55)); o+=titre(330,t,54.35,'SANS APPLI,',NUIT,124)+titre(455,t,56.2,'SANS COMPTE',CORAIL,124);
    const c1=pop(t,54.4,0.32)*s, c2=pop(t,56.15,0.32)*s;
    o+=carte(320,900,400,440,c1,`<g transform="translate(0 -20) scale(1.25)"><path d="M -78 34 V 84 H 78 V 34" fill="none" stroke="${NUIT}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/><path d="M 0 -96 V 30 M -46 -14 L 0 34 L 46 -14" fill="none" stroke="${CORAIL}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/></g>`,BLANC,-4,true)+croix(480,1090,1.15*pop(t,55.25,0.26)*s);
    o+=carte(770,920,400,440,c2,`<circle cy="-120" r="42" fill="${CORAIL}" stroke="${NUIT}" stroke-width="7"/><path d="M -76 -14 Q -70 -68 0 -68 Q 70 -68 76 -14 Z" fill="${CORAIL}" stroke="${NUIT}" stroke-width="7" stroke-linejoin="round"/>${[36,116].map((y,j)=>`<rect x="-140" y="${y}" width="280" height="58" rx="16" fill="${CREME}" stroke="${NUIT}" stroke-width="6"/>${[0,1,2,3,4].map(i=>`<circle cx="${-104+i*34}" cy="${y+29}" r="9" fill="${NUIT}" opacity="${j?0.9:0.35}"/>`).join('')}`).join('')}`,BLANC,4,true)+croix(920,1110,1.15*pop(t,56.95,0.26)*s); }
  if(t>=57.5){ const g=inOut(seg(t,59.75,60.2)); const kq=pop(t,57.62,0.34); o+=carteQR(lerp(330,250,g),lerp(890,860,g),kq*lerp(1,0.78,g),lerp(-3,-8,g));
    const kt=pop(t,58.78,0.34); if(kt>0.01){ const v=inOut(seg(t,58.8,59.2)), x=lerp(lerp(860,700,v),700,g), k=lerp(0.62,0.98,g), ouv=pop(t,59.68,0.35);
      const vis=seg(t,59.15,59.6), y=-150+Math.abs(Math.sin(vis*Math.PI*1.5))*300; // le viseur, sa ligne de lecture
      let e=`<rect x="-230" y="-412" width="460" height="824" fill="#2A2145"/>${`<g transform="scale(.82)">${carteQR(0,0,1,0)}</g>`}<path d="M -210 -170 v -60 h 60 M 150 -230 h 60 v 60 M 210 170 v 60 h -60 M -150 230 h -60 v -60" fill="none" stroke="${CORAIL}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>`+(vis>0&&vis<1?`<rect x="-215" y="${y}" width="430" height="10" rx="5" fill="${CORAIL}"/><rect x="-215" y="${y-34}" width="430" height="78" fill="${CORAIL}" opacity=".22"/>`:'');
      if(ouv>0.01) e+=groupe(0,0,Math.min(1.0,ouv),ecranSapin('H',0));
      o+=telephone(x,lerp(980,975,g),kt*k,e,lerp(-5,2,g))+(t>59.65?etincelles(x,960,t,59.65,18,300,560,0.7):''); } }
  o+=avatar(250,1950,pop(t,49.6,0.35),6,balance(t,0.8),490,t); return o; };
// 7. le colis et sa carte ; le vrai tour de La Roue des neiges ; la page du calendrier qui passe au mois suivant
const T_TAP=65.55;
S[6]=t=>{ let o='';
  if(t<64.35) o+=titre(525,t,63.3,'UN RENDEZ-VOUS',CREME,122);
  const sc=1-inOut(seg(t,64.1,64.3)); if(t<64.35) o+=colis(560,1130,1.12*pop(t,61.8,0.34)*sc,seg(t,62.35,62.75),inOut(seg(t,62.7,63.3)));
  const sp=1-inOut(seg(t,69.15,69.4)); if(t>64.3&&sp>0){ const kt=pop(t,64.4,0.34), i=Math.max(0,Math.min(N_ROUE-1,TAP+Math.floor((t-T_TAP)*30)));
    o+=telephone(690,975,kt*sp*0.98,ecranRoue(i)+tapote(0,-412+110+411*TW/344,seg(t,T_TAP-0.12,T_TAP+0.4)),2);
    [['cadeau',205,700,67.5,-6],['bonnet',235,960,68.0,5],['tasse',200,1210,68.45,-4]].forEach(([ty,x,y,a,r])=>{ o+=produit(x,y,1.12*pop(t,a,0.3)*sp,ty,r+Math.sin(t*2+x)*2); }); }
  if(t>69.3){ const k=pop(t,69.4,0.35), v=seg(t,70.1,70.62), X=540,Y=900,K=1.32; // la page de décembre se soulève et laisse voir janvier
    o+=groupe(X,Y,k*K,calendrier(0,0,1,'JANVIER',9,seg(t,70.75,71.3),0)+(v<1?`<g transform="translate(0 ${-215+20}) scale(1 ${Math.max(0.01,Math.cos(v*Math.PI/2))}) skewX(${v*-14}) translate(0 ${215-20})" opacity="${1-seg(v,0.85,1)}">${calendrier(0,0,1,'DÉCEMBRE',-1,0,0)}</g>`:''),-2);
    o+=coeur(790,1120,1.1*pop(t,71.0,0.28),8)+colis(850,1500,0.8*pop(t,69.75,0.3),1,1); }
  o+=avatar(255,1950,pop(t,61.7,0.35),1,balance(t,0.7),510,t); return o; };
// 8. les invités se rapprochent ; le vrai Sapin s'illumine ; la photo souvenir
S[7]=t=>{ let o='';
  if(t<75.0) o+=titre(525,t,73.95,'UN RITUEL',CORAIL,130);
  const rap=inOut(seg(t,76.4,77.7)), app=inOut(seg(t,78.6,79.3)), photo=t>=80.42; const ph=inOut(seg(t,80.42,80.9));
  const G=[['a',120,205,330,72.25],['f',360,395,445,72.45],['a',720,685,635,72.65],['f',960,875,750,72.85]];
  const sTel=1-inOut(seg(t,78.65,78.95));
  if(t>74.95&&sTel>0){ const kt=pop(t,75.05,0.34); let e; if(t<76.35) e=ecranSapin('H',0); else if(t<77.35) e=ecranSapin('D',Math.min(N_D-1,Math.floor((t-76.35)*45))); else e=ecranSapin('E',Math.min(N_E-1,Math.floor((t-77.35)*30)));
    const l=seg(t,77.35,77.8); o+=`<ellipse cx="540" cy="900" rx="620" ry="640" fill="url(#haloO)" opacity="${l*sTel}"/>`+telephone(540,898,kt*sTel*0.84,e,Math.sin(t*1.5)*1)+etincelles(540,880,t,77.4,22,300,560,0.9); }
  let scene=''; const sap=pop(t,78.95,0.4);
  if(sap>0.01) scene+=`<ellipse cx="540" cy="860" rx="520" ry="480" fill="url(#haloO)" opacity="${0.9+0.1*Math.sin(t*4)}"/>`+groupe(540,1010,sap*3.9,`<g transform="translate(0 -20)"><path d="M 0 -76 L 40 -20 L 24 -20 L 54 24 L 34 24 L 64 56 L -64 56 L -34 24 L -54 24 L -24 -20 L -40 -20 Z" fill="${CREME}"/>${sapin(0,0,1,t)}</g>`);
  G.forEach(([ty,x0,x1,x2,a],i)=>{ const x=lerp(lerp(x0,x1,rap),x2+(i<2?-90:90),app), y=1330-(t>77.4?Math.abs(Math.sin(t*6+i*1.3))*16*(photo?0:1):0); const vers=x<540?6:-6;
    scene+=perso(x,y,(1.95+0.25*app)*pop(t,a,0.3),ty,{regard:rap>0.1?vers:-vers*0.8,rire:rap>0.8?1:0,moue:rap<0.1,trait:NUIT,bonnetCol:CORAIL}); });
  if(!photo) o+=scene; else { // le cliché : cadre blanc, il se pose de travers
    const W=960,H=800; o+=groupe(540,lerp(960,930,ph),lerp(1.12,0.88,ph),`<rect x="${-W/2+14}" y="${-H/2-26+16}" width="${W}" height="${H+110}" rx="16" fill="${CORAIL}"/><rect x="${-W/2}" y="${-H/2-26}" width="${W}" height="${H+110}" rx="16" fill="${BLANC}" stroke="${NUIT}" stroke-width="8"/><clipPath id="cliche"><rect x="${-W/2+34}" y="${-H/2+8}" width="${W-68}" height="${H-30}" rx="8"/></clipPath><g clip-path="url(#cliche)"><rect x="${-W/2}" y="${-H/2}" width="${W}" height="${H}" fill="#2A2145"/><g transform="translate(-540 -968)">${scene}</g></g>${coeur(0,H/2+30,0.72)}`,lerp(0,-3,ph)); }
  o+=avatar(540,1950,pop(t,72.1,0.35),7,balance(t,1),430,t);
  const fl=1-seg(t,80.42,80.72); if(photo&&fl>0) o+=`<rect width="1080" height="1920" fill="#FFFFFF" opacity="${0.85*fl}"/>`;
  return o; };
// 9. pas un jeu : la boutique choisie, le rendez-vous au calendrier, la soirée qu'on raconte le lendemain
S[8]=t=>{ let o='';
  const a1=1-inOut(seg(t,84.85,85.05)); if(a1>0) o+=carte(540,900,520,470,pop(t,82.45,0.35)*a1,`<g transform="scale(4.1)">${GLYPHES[6](CORAIL)}</g>`,BLANC,Math.sin(t*2)*2,true)+croix(760,1090,1.4*pop(t,84.35,0.27)*a1);
  if(t>85.0&&t<88.65){ const s=1-inOut(seg(t,88.4,88.6)); o+=titre(420,t,85.98,'CHOISI,',CORAIL,130)+titre(540,t,86.88,'ENCORE ET ENCORE',NUIT,102);
    const ch=inOut(seg(t,86.0,86.3)); [[190,85.15],[890,85.25],[540,85.35]].forEach(([x,a],i)=>{ const m=i===2; o+=groupe(x,lerp(1010,m?1040:990,ch),pop(t,a,0.3)*s*lerp(1.02,m?1.42:0.8,ch),m?boutique(0,0,1):boutique(0,0,1).replace('TA BOUTIQUE',''),0,m?1:lerp(1,0.45,ch)); });
    [[540,770,86.05],[395,800,86.95],[685,800,87.72]].forEach(([x,y,a],i)=>{ o+=coeur(x,y-Math.abs(Math.sin((t-a)*4))*12,(i?1.0:1.35)*pop(t,a,0.28)*s,i?(i===1?-12:12):0)+etincelles(x,y,t,a,10,50,130,0.5); }); }
  if(t>88.55&&t<92.3){ const s=1-inOut(seg(t,92.0,92.2)); o+=groupe(330,1010,pop(t,88.65,0.33)*s*1.78,boutique(0,0,1))+calendrier(770,850,1.02*pop(t,89.6,0.33)*s,'JANVIER',9,seg(t,90.95,91.4),4)+coeur(890,1010,0.95*pop(t,91.2,0.28)*s,10); }
  if(t>=92.2){ const k=pop(t,92.25,0.34); let d=`<rect x="94" y="624" width="920" height="640" rx="26" fill="${NUIT}"/><clipPath id="demain"><rect x="80" y="610" width="920" height="640" rx="26"/></clipPath><g clip-path="url(#demain)"><rect x="80" y="610" width="920" height="640" fill="#FFE3D6"/><rect x="705" y="650" width="230" height="230" rx="14" fill="#BFE3EE" stroke="${NUIT}" stroke-width="8"/><circle cx="820" cy="${800-40*seg(t,92.3,94)}" r="46" fill="${SOLEIL}" stroke="${NUIT}" stroke-width="6"/><rect x="705" y="846" width="230" height="34" fill="${BLANC}" stroke="${NUIT}" stroke-width="6"/><path d="M 820 650 V 880" stroke="${NUIT}" stroke-width="7"/>`;
    const r=t>93.9?1:0; [[250,'a',0],[540,'f',1],[815,'a',2]].forEach(([x,ty,i])=>{ d+=invite(x,1130-(r?Math.abs(Math.sin(t*7+i))*10:0),1.9,ty,{regard:[6,0,-6][i],rire:r,bonnetCol:CORAIL}); });
    d+=table(540,1118,820,t,tasse(-250,2)+tasse(0,2)+tasse(250,2))+`</g><rect x="80" y="610" width="920" height="640" rx="26" fill="none" stroke="${NUIT}" stroke-width="8"/>`;
    d+=bulleDial(250,740,0.86*pop(t,92.95,0.28),`<g transform="scale(1.05)">${sapin(0,8,1,t)}</g>`,10)+bulleDial(545,700,0.86*pop(t,94.05,0.28),etoile(0,0,2,SOLEIL),0)+bulleDial(820,760,0.86*pop(t,94.4,0.28),`<g transform="scale(1.15)">${coeur(0,0,1.1)}</g>`,-10);
    o+=groupe(540,930,k,`<g transform="translate(-540 -930)">${d}</g>`); }
  o+=avatar(540,1950,pop(t,82.25,0.35),5,balance(t,0.6),760,t); return o; };
// 10. retour face cam : le logo sur « en une phrase »
S[9]=t=>{ const k=pop(t,96.72,0.42); return etincelles(540,330,t,96.8,18,200,460,0.8)+logo(540,330,k*(1+0.012*Math.sin(t*3)),690,'nuit'); };
// 11. les deux boutons et leur raison
function bouton(y,t,a,avant,mot,h=184){ const k=pop(t,a,0.32), b=1+0.018*Math.max(0,Math.sin((t-a)*5)); return groupe(540,y,k*b,`<rect x="-470" y="${-h/2}" width="960" height="${h}" rx="56" fill="${NUIT}"/><rect x="-480" y="${-h/2-10}" width="960" height="${h}" rx="56" fill="${CREME}" stroke="${NUIT}" stroke-width="8"/><g text-anchor="middle" font-family="${F1}" font-weight="800" letter-spacing="-1.5"><text y="-14" font-size="64" fill="${NUIT}">${avant} Écris <tspan fill="${CORAIL}">${mot}</tspan></text><text y="54" font-size="56" fill="${NUIT}">en message privé</text></g>`); }
const raison=(y,t,a,lignes)=>groupe(540,y,pop(t,a,0.3),lignes.map((l,i)=>`<text y="${i*56}" text-anchor="middle" font-family="${F2}" font-weight="700" font-size="46" fill="${NUIT}">${l}</text>`).join(''));
S[10]=t=>{ const a=103.45, borne=v=>Math.min(1,Math.max(0,v)); let o='';
  for(let i=0;i<26;i++){ const y=((rnd(i+70)*2000+t*(60+rnd(i)*60))%2000)-40; const x=rnd(i+71)*1080+Math.sin(t*1.3+i)*14;
    const lisible=x<150||x>930?1:Math.min(...[[470,650],[860,960]].map(([h,b])=>borne((Math.abs(y-(h+b)/2)-(b-h)/2)/60)));   // la neige s'efface derrière les petites lignes
    o+=`<circle cx="${x}" cy="${y}" r="${4+rnd(i+72)*6}" fill="#FFFFFF" opacity="${(0.75*lisible).toFixed(2)}"/>`; }
  o+=chicheImg(330,1935,pop(t,a+0.1,0.36),'pointe',Math.sin(t*2.4)*2,900)+logo(755,1290,pop(t,a+0.55,0.35),420,'corail');
  o+=bouton(340,t,a+0.08,'Une marque ?','MAQUETTE')+raison(496,t,a+0.3,['La démo du jeu, puis ta maquette','personnalisée, offerte, sous 48 h.']);
  o+=bouton(730,t,a+0.35,'Une fête ?','FÊTE')+raison(886,t,a+0.55,['La démo à tester avant ta soirée.']);
  return o; };

const halo=(id,c,op)=>`<radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity="${op}"/><stop offset=".5" stop-color="${c}" stop-opacity="${op*0.45}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
const HALOS=halo('haloC',CORAIL,0.5)+halo('haloO','#FFE7A8',0.45);

window.renderFrame=async function(t){ TT=t; nTel=0; const si=sceneDe(t), [t0,nom]=SCENES[si]; let o=DEFS+HALOS; const u=seg(t,t0,t0+0.24);
  if(si>0&&u<1){ o+=fondDe(SCENES[si-1][1],t)+`<clipPath id="cw"><circle cx="540" cy="960" r="${1150*(1-Math.pow(1-u,3))}"/></clipPath><g clip-path="url(#cw)">${fondDe(nom,t)}</g>`; } else o+=fondDe(nom,t);
  o+=S[si](t)+sousTitres(t); document.getElementById('s').innerHTML=o; return true; };
window.SCENES=SCENES; window.PLOPS=PLOPS;
(async()=>{ await document.fonts.load('800 60px "Bricolage Grotesque"'); await document.fonts.load('700 30px "DM Sans"');
  MOTS=await (await fetch('mots.json')).json(); prepareSousTitres(); window.debordent=LAYOUT.map((p,i)=>[PAGES[i][0],p.n]).filter(p=>p[1]>3);
  const srcs=['poses/logo-corail.png','poses/logo-nuit.png']; for(let n=1;n<=8;n++) srcs.push(`poses/pose${n}.png`,`poses/ombre${n}-nuit.png`,`poses/ombre${n}-corail.png`);
  for(const n of ['defi','pointe','surgit']) srcs.push(`poses/chiche-${n}.png`,`poses/ombre-chiche-${n}-nuit.png`,`poses/ombre-chiche-${n}-corail.png`);
  for(let i=0;i<N_ROUE;i++) srcs.push(`captures/roue/r${num(i)}.jpg`); srcs.push('captures/sapin/H-0000.jpg'); for(let i=0;i<N_D;i++) srcs.push(`captures/sapin/D-${num(i)}.jpg`); for(let i=0;i<N_E;i++) srcs.push(`captures/sapin/E-${num(i)}.jpg`);
  window.images=await Promise.all(srcs.map(async s=>{ const m=new Image(); m.src=s; try{ await m.decode(); }catch(e){ console.log('image absente',s); } return m; }));
  await renderFrame(0); window.pret=true; })();
