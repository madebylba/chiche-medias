// Couverture du reel « La galette a choisi » (1080 × 1920, fond corail), contenu instagram-20270102-1800 (sam. 2 janv. 2027 à 18 h),
// commande taches/pistache-20261224-0145-m2. Meringue · studio, jeu. 24 déc. 2026 (passage de 3 h 35).
// Ce n'est pas un épisode de la série : ni pastille « Épisode N », ni ligne de la série, ni bulle « Chiche ? », ni avatar (aucune étiquette IA).
// Même famille que sce1 : logo du Kit Noël au-dessus, première partie en nuit, mots forts en neige à ombre décalée nuit.
// Le décret (texteCouverture de la fiche, mot pour mot) : « Votre Majesté » en très gros. Dessous, petit : « La galette a choisi ».
// Une galette et sa couronne, plates, gros contour ; le soleil (#FFC93C) seulement sur la couronne et la fève. Ni verre, ni bouteille, ni prix.
// Tout tient dans les deux recadrages : grille 3:4 (y 240 à 1680) et fil 4:5 (y 285 à 1635).
const SOL='#FFC93C', BLOND='#EFC585', CROUTE='#D9994C', MIE='#FBE7BF';
function couronneG(x,y,k=1,rot=0){ const pts='M -150 6 L -150 -108 L -92 -44 L -50 -150 L 0 -58 L 50 -150 L 92 -44 L 150 -108 L 150 6 Q 0 40 -150 6 Z';
  const perles=[[-150,-108],[-50,-150],[50,-150],[150,-108]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="15" fill="${CR}" stroke="${N}" stroke-width="6"/>`).join('');
  const joyaux=[[-96,-24,C],[0,-12,CR],[96,-24,C]].map(([a,b,c])=>`<circle cx="${a}" cy="${b}" r="15" fill="${c}" stroke="${N}" stroke-width="6"/>`).join('');
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})"><path d="${pts}" fill="${N}" transform="translate(11 11)"/><path d="${pts}" fill="${SOL}" stroke="${N}" stroke-width="8" stroke-linejoin="round"/>${joyaux}${perles}</g>`; }
// Galette des rois vue de trois quarts : dessus blond, croûte plus soutenue, rayage en losanges, bord entaillé,
// une part entrouverte à droite : la fève (soleil) se voit dans la tranche. Tous les traits en nuit, deux graisses (8 et 5).
function galetteG(x,y,k=1){ const RX=300, RY=118, EP=58, T1=20, T2=66, DX=62, DY=40; const rad=t=>t*Math.PI/180;
  const P=t=>[RX*Math.cos(rad(t)),RY*Math.sin(rad(t))]; const [x1,y1]=P(T1), [x2,y2]=P(T2);
  const ray=(dx=0,dy=0)=>{ let h=''; for(let i=-3;i<=3;i++){ const a=i*118; h+=`<path d="M ${a-170+dx} ${-RY-10+dy} L ${a+170+dx} ${RY+10+dy}"/><path d="M ${a+170+dx} ${-RY-10+dy} L ${a-170+dx} ${RY+10+dy}"/>`; } return h; };
  const entailles=(t0,t1,dx=0,dy=0)=>{ let e=''; for(let t=t0;t<=t1;t+=10){ const c=Math.cos(rad(t)), s=Math.sin(rad(t)); e+=`<path d="M ${((RX-8)*c+dx).toFixed(1)} ${((RY-5)*s+dy).toFixed(1)} L ${((RX-27)*c+dx).toFixed(1)} ${((RY-15)*s+dy).toFixed(1)}"/>`; } return e; };
  const part=`M 0 0 L ${x1} ${y1} A ${RX} ${RY} 0 0 1 ${x2} ${y2} Z`;
  const cote=`M ${x1} ${y1} A ${RX} ${RY} 0 0 1 ${x2} ${y2} L ${x2} ${y2+EP} A ${RX} ${RY} 0 0 0 ${x1} ${y1+EP} Z`;
  const tranche=`M 0 0 L ${x2} ${y2} L ${x2} ${y2+EP} L 0 ${EP} Z`;
  const fx=x2*.5, fy=y2*.5+EP*.5;
  return `<g transform="translate(${x} ${y}) scale(${k})"><defs><clipPath id="gDessus"><ellipse cx="0" cy="0" rx="${RX-36}" ry="${RY-18}"/></clipPath><clipPath id="gPart"><path d="${part}"/></clipPath></defs>
   <path d="M ${-RX} 0 A ${RX} ${RY} 0 0 1 ${RX} 0 L ${RX} ${EP} A ${RX} ${RY} 0 0 1 ${-RX} ${EP} Z" fill="${N}" transform="translate(14 14)"/>
   <path d="M ${-RX} 0 L ${-RX} ${EP} A ${RX} ${RY} 0 0 0 ${RX} ${EP} L ${RX} 0 Z" fill="${CROUTE}" stroke="${N}" stroke-width="8" stroke-linejoin="round"/>
   <path d="M ${-RX+3} ${EP*.36} A ${RX} ${RY} 0 0 0 ${-30} ${RY+EP*.36-1} M ${-RX+3} ${EP*.68} A ${RX} ${RY} 0 0 0 ${-120} ${RY+EP*.68-8}" fill="none" stroke="${N}" stroke-width="5" stroke-linecap="round"/>
   <ellipse cx="0" cy="0" rx="${RX}" ry="${RY}" fill="${BLOND}" stroke="${N}" stroke-width="8"/>
   <ellipse cx="0" cy="0" rx="${RX-24}" ry="${RY-11}" fill="none" stroke="${N}" stroke-width="5"/><g stroke="${N}" stroke-width="6" stroke-linecap="round" fill="none"><g clip-path="url(#gDessus)">${ray()}</g></g>
   <path d="${part}" fill="${N}" stroke="${N}" stroke-width="8" stroke-linejoin="round"/><path d="${cote}" fill="${N}" stroke="${N}" stroke-width="8" stroke-linejoin="round"/>
   <g transform="translate(${DX} ${DY})"><path d="${cote} ${tranche}" fill="${N}" transform="translate(12 12)"/>
    <path d="${cote}" fill="${CROUTE}" stroke="${N}" stroke-width="8" stroke-linejoin="round"/>
    <path d="${tranche}" fill="${MIE}" stroke="${N}" stroke-width="8" stroke-linejoin="round"/>
    <path transform="translate(${fx} ${fy}) scale(.86) rotate(10)" d="M 0 -30 L 8.8 -12 L 28.5 -9.3 L 14.3 4.6 L 17.6 24.3 L 0 15 L -17.6 24.3 L -14.3 4.6 L -28.5 -9.3 L -8.8 -12 Z" fill="${SOL}" stroke="${N}" stroke-width="6" stroke-linejoin="round"/>
    <path d="${part}" fill="${BLOND}" stroke="${N}" stroke-width="8" stroke-linejoin="round"/>
    <g clip-path="url(#gPart)" stroke="${N}" stroke-linecap="round" fill="none"><ellipse cx="0" cy="0" rx="${RX-24}" ry="${RY-11}" stroke-width="5"/><g clip-path="url(#gDessus)" stroke-width="6">${ray()}</g></g></g></g>`; }
const SCG_Y=1388, SCG_K=.86;
const SCG=()=>({f:'corail',story:true,graine:7117,marge:70,libre:[[0,200,1080,960],[100,1120,880,520],[0,1640,1080,280]],html:`
 ${svgS(lueurG(540,SCG_Y,430,190,'#FFB8A6',.42))}
 <img data-calme src="a/chiche-noel-logo-fond-corail.png" style="position:absolute;left:432px;top:345px;width:216px">
 <div class="col" style="top:466px;left:30px;right:30px">
 <h1 class="t" id="titreC" style="font-size:68px;line-height:1.08;text-wrap:initial;white-space:nowrap;word-spacing:.05em;letter-spacing:-.025em">Toute phrase adressée<br>à Sa Majesté commence par</h1>
 <h1 class="t" id="titreM" style="font-size:166px;line-height:.96;margin-top:32px;text-wrap:initial;white-space:nowrap"><span class="fort" style="text-shadow:.034em .042em 0 var(--nuit);letter-spacing:-.012em">«&nbsp;Votre<br>Majesté&nbsp;».</span></h1>
 <span class="etq" style="margin-top:62px;font:800 38px/1 'Bricolage Grotesque',sans-serif;letter-spacing:.04em;text-transform:none;padding:20px 40px;border-width:6px;color:var(--nuit);box-shadow:8px 8px 0 var(--nuit)">La galette a choisi</span></div>
 ${svgS(eclat(952,330,13,W)+eclat(92,1250,15,W)+eclat(990,1500,12,W)+eclat(150,640,11,W)
   +`<g data-calme>`+galetteG(530,SCG_Y,SCG_K)+couronneG(468,SCG_Y-34,1.08*SCG_K,-6)+`</g>`)}`});
Object.assign(VUES,{ 'scg':()=>SCG() });
