// e3 · carrousel épinglé n° 3 « Vos invités se parlent. » · neige · mer. 23 déc. 2026, 12 h 30 (Meringue · studio, 21 déc. 2026).
// Textes mot pour mot de la commande de Pistache (taches/pistache-20261218-0135-e3, contenu instagram-20261223-1230). 5 vues JPEG 1080 × 1350.
// Sans chiche ni avatar. Aucun verre, aucune bouteille, aucune boisson, aucun prix. Capture réelle de l'accueil du Sapin (a/cap-accueil.png) et QR code de sapin.playwithchiche.com (a/qr-sapin.png, testé).
// mot fort corail sur neige : ombre décalée nuit proportionnelle au corps (à 4 px 5 px fixes, elle empâtait les lignes sous 90 px)
const FORTN=(t,ls='.03em')=>`<span class="fort" style="text-shadow:.036em .046em 0 var(--nuit);letter-spacing:${ls}">${t}</span>`;
const MENTION_E3='Démo créée pour Maison Flocon, marque imaginée par chiche!';
// deux bulles de dialogue qui se répondent : (x,y) = centre du groupe
function bulles(x,y,k=1,o={}){
  const b=(w,h,f,cote,om)=>{ const q=cote<0? `M ${-w/2+56} ${h/2-4} L ${-w/2+34} ${h/2+52} L ${-w/2+112} ${h/2-4} Z` : `M ${w/2-56} ${h/2-4} L ${w/2-34} ${h/2+52} L ${w/2-112} ${h/2-4} Z`;
    return `<g fill="${om}" transform="translate(12 12)"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${h*.36}"/><path d="${q}"/></g>
    <path d="${q}" fill="${f}" stroke="${N}" stroke-width="8" stroke-linejoin="round"/><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${h*.36}" fill="${f}" stroke="${N}" stroke-width="8"/>
    <path d="${cote<0? `M ${-w/2+62} ${h/2-4} L ${-w/2+106} ${h/2-4}` : `M ${w/2-62} ${h/2-4} L ${w/2-106} ${h/2-4}`}" stroke="${f}" stroke-width="9"/>`; };
  return `<g transform="translate(${x} ${y}) scale(${k})">
  <g transform="translate(-112 -56) rotate(-4)">${b(330,196,o.f1||N,-1,C)}${[-76,0,76].map(a=>`<circle cx="${a}" cy="0" r="19" fill="${o.f1?N:W}"/>`).join('')}</g>
  <g transform="translate(128 78) rotate(3)">${b(300,180,C,1,N)}<path d="M -74 -22 L 74 -22 M -74 22 L 30 22" stroke="${W}" stroke-width="17" stroke-linecap="round"/></g></g>`; }
// visage posé sur un bonhomme (même repère) : 'neutre', 'bas' (regarde son téléphone), 'rire'
function visage(x,y,c,k,type,dx=0,bonnet=false){ const enc=c===N?W:N; const dy=bonnet?8:0;
  const yeux= type==='rire'? `<path d="M ${-13+dx} -60 q 5 -6 10 0 M ${4+dx} -60 q 5 -6 10 0" fill="none" stroke="${enc}" stroke-width="3.6" stroke-linecap="round"/>` : `<circle cx="${-8+dx}" cy="${type==='bas'?-55:-60}" r="3" fill="${enc}"/><circle cx="${9+dx}" cy="${type==='bas'?-55:-60}" r="3" fill="${enc}"/>`;
  const bouche= type==='rire'? `<path d="M ${-10+dx} -52 Q ${0.5+dx} -38 ${11+dx} -52 Z" fill="${enc}" stroke="${enc}" stroke-width="3" stroke-linejoin="round"/>` : (type==='bas'? `<path d="M ${-4+dx} -44 L ${6+dx} -44" stroke="${enc}" stroke-width="3.4" stroke-linecap="round"/>` : `<path d="M ${-7+dx} -48 L ${8+dx} -48" stroke="${enc}" stroke-width="3.4" stroke-linecap="round"/>`);
  return `<g transform="translate(${x} ${y}) scale(${k})">${bonnet?'':`<circle cx="-8" cy="-66" r="8.4" fill="${c}"/>`}<g transform="translate(0 ${dy})">${yeux}${bouche}</g></g>`; }
const perso=(x,y,c,k,type,o={},dx=0)=>bonhomme(x,y,c,k,o)+(type==='dos'?'':visage(x,y,c,k,type,dx,!!o.bonnet));
// petit téléphone tenu devant soi (picto, écran clair)
const petitTel=(x,y,k=1,rot=0)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})"><ellipse cx="0" cy="-4" rx="34" ry="40" fill="#FFF3D6" opacity=".55" filter="url(#flou4)"/><rect x="-17" y="-30" width="34" height="58" rx="8" fill="${W}" stroke="${N}" stroke-width="5"/><rect x="-7" y="-24" width="14" height="4" rx="2" fill="${N}"/></g>`;
// photo souvenir (polaroid) : (x,y) = centre
function photoSouvenir(x,y,k=1,rot=0,o={}){ const om=o.omb||OMB;
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})"><rect x="-96" y="-112" width="192" height="224" rx="12" fill="${om}" transform="translate(10 10)"/><rect x="-96" y="-112" width="192" height="224" rx="12" fill="${W}" stroke="${N}" stroke-width="7"/>
  <rect x="-76" y="-92" width="152" height="140" rx="6" fill="#2E2450" stroke="${N}" stroke-width="5"/>
  <clipPath id="ph${PLN}"><rect x="-76" y="-92" width="152" height="140" rx="6"/></clipPath><g clip-path="url(#ph${PLN++})">
  ${bonhomme(-40,52,C,.86,{trait:N,sourire:true})}${bonhomme(40,52,CR,.86,{trait:N,sourire:true})}${bonhomme(0,58,W,.98,{trait:N,sourire:true})}
  ${eclat(-52,-66,9,'#FFF3D6')}${eclat(54,-70,7,'#FFF3D6')}${eclat(4,-76,6,C)}</g>
  <path d="M -40 80 Q -20 68 0 80 T 40 80" fill="none" stroke="${C}" stroke-width="6" stroke-linecap="round"/></g>`; }
// confettis plats (rubans et points), graine fixe
function confettis(x,y,w,h,n,g0,pal){ let g=g0; const r=()=>(g=(g*16807)%2147483647)/2147483647; let o='';
  for(let i=0;i<n;i++){ const a=x-w/2+r()*w, b=y-h/2+r()*h, t=r(), c=(pal||[C,N,C,W])[i%4], rot=r()*180;
    o+= t<.5? `<rect x="-11" y="-4.5" width="22" height="9" rx="4.5" fill="${c}" ${c===W?`stroke="${N}" stroke-width="3"`:''} transform="translate(${a.toFixed(0)} ${b.toFixed(0)}) rotate(${rot.toFixed(0)})"/>` : `<circle cx="${a.toFixed(0)}" cy="${b.toFixed(0)}" r="${(5+r()*4).toFixed(1)}" fill="${c}" ${c===W?`stroke="${N}" stroke-width="3"`:''}/>`; }
  return o; }

// cloison entre deux invités (chacun dans son coin)
const cloison=(x,y0,y1)=>`<rect x="${x-9}" y="${y0}" width="18" height="${y1-y0}" rx="6" fill="${CR}" stroke="${N}" stroke-width="6"/>`;
Object.assign(VUES,{
'e3-1':()=>({f:'neige',marge:70,graine:9137,libre:[[0,110,1080,600],[160,700,760,560]],html:pied(1,5)+`<div class="col" style="top:132px;left:70px;right:70px">
 <h1 class="t" style="font-size:156px;text-wrap:initial;line-height:.98;word-spacing:.07em">Vos invités<br>${FORTN('se parlent.','.03em')}</h1>
 <p class="p" style="margin-top:40px;font-size:43px;max-width:880px;text-wrap:initial">Le pire dans une soirée ?<br><b>Les invités qui ne se parlent pas.</b></p></div>
 ${svg(bulles(540,912,1.2)+eclat(170,742,15,C)+eclat(912,800,13,C)+eclat(196,1110,11,C))}`}),

'e3-2':()=>({f:'neige',marge:70,libre:[[0,120,1080,560]],html:pied(2,5)+`<div class="col" style="top:150px;left:80px;right:80px">
 <h1 class="t" style="font-size:84px;line-height:1.04;text-wrap:initial;word-spacing:.07em">Ceux qui restent<br>${FORTN('dans leur coin,','.03em')}<br>ceux qui regardent<br>leur téléphone…</h1></div>
 ${svg(carte(540,912,880,440,guirlande(-410,410,-198,16)+sol(440,148)+
   cloison(-213,-120,148)+cloison(0,-120,148)+cloison(213,-120,148)+
   perso(-322,148,N,1.86,'dos',{echarpe:W})+
   perso(-106,148,C,1.86,'bas',{bonnet:N})+petitTel(-106,128,1.3,-6)+
   perso(106,148,N,1.86,'bas',{echarpe:W})+petitTel(106,124,1.3,6)+
   perso(322,148,C,1.86,'neutre',{bonnet:N},5)))}`}),

'e3-3':()=>({f:'neige',marge:70,libre:[[0,100,1080,1140]],html:pied(3,5)+`<div class="col" style="top:118px;left:76px;right:76px">
 <h1 class="t" style="font-size:76px;line-height:1.04;text-wrap:initial;word-spacing:.07em">Avec chiche!,<br>${FORTN('un QR code suffit :','.02em')}</h1>
 <p class="p" style="margin-top:26px;font-size:42px;font-weight:700;text-wrap:initial">le jeu commence,<br>les équipes se mélangent.</p></div>
 ${svg(carte(264,788,312,312,`<image href="a/qr-sapin.png" x="-120" y="-120" width="240" height="240" image-rendering="pixelated"/>`,{neige:true})+fleche(492,788,1.12)+eclat(110,556,13,C)+eclat(416,1010,11,C)+eclat(140,1030,9,C)+eclat(1002,500,11,C))}
 ${tel2('sapin-accueil-21dec.png',562,452,400,{ombre:'#ff6b4a'})}
 <span class="mention" data-calme style="top:1176px;font-size:26px">${MENTION_E3}</span>`}),

'e3-4':()=>({f:'neige',marge:70,libre:[[0,120,1080,440]],html:pied(4,5)+`<div class="col" style="top:184px;left:70px;right:70px">
 <h1 class="t" style="font-size:70px;line-height:1.07;text-wrap:initial;white-space:nowrap;word-spacing:.07em">Des défis, des rires,<br>et des gens qui repartent<br>avec ${FORTN('un souvenir commun.','.025em')}</h1></div>
 ${svg(carte(540,862,880,560,guirlande(-410,410,-258,16)+sol(560,196)+confettis(-150,-110,500,190,24,77)+
   perso(-318,196,C,1.72,'rire',{bonnet:N})+perso(-200,196,N,1.72,'rire',{echarpe:W})+perso(-82,196,C,1.72,'rire',{echarpe:N})+perso(36,196,N,1.72,'rire',{bonnet:C})+
   photoSouvenir(266,-28,1.04,6,{omb:C})+
   eclat(-386,-190,12,C)+eclat(150,-200,10,C)+eclat(392,-200,10,C)))}`}),

'e3-5':()=>({f:'neige',marge:70,graine:5151,libre:[[0,950,1080,140],[150,380,780,470],[760,40,320,130],[0,60,1080,340]],html:pied(5,5)+`<div class="col" style="top:142px;left:60px;right:60px">
 <h1 class="t" style="font-size:110px;text-wrap:initial;line-height:1;word-spacing:.08em">Anniversaire,<br><span style="letter-spacing:.01em">EVJF,</span> ${FORTN('entreprise','.03em')} :</h1></div>
 ${svg(gateau(540,744,1.5,{sol:false})+confettis(262,600,200,240,9,31)+confettis(822,600,200,240,9,91)+eclat(250,452,15,C)+eclat(834,470,13,C))}
 <div class="col" style="top:842px"><span class="bouton" style="font-size:44px;padding:30px 46px">Écrivez <b>FÊTE</b> en message privé</span>
 <p class="raison" style="margin-top:38px;font-size:46px;font-weight:700">je vous montre.</p></div>
 <img data-calme src="a/chiche-noel-logo-fond-clair.png" style="position:absolute;left:395px;top:1118px;width:290px">`}),
});
