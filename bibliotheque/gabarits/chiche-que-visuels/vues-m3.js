// m3 · « Ton lutin, secret jusqu'au bout » · neige · carrousel du sam. 12 déc. 2026 (Meringue · studio). Textes mot pour mot de la commande de Pistache.
const MENTION_LUTIN='Démo : Maison Flocon · imaginée par chiche!';
// ---- pictos du Lutin
// paquet cadeau fermé : base au sol en (x,y), largeur w, hauteur h
function cadeau(x,y,w,h,o={}){ const f=o.fond||W, rub=o.ruban||C, lh=Math.round(h*0.25), rw=o.rw||Math.round(w*0.15), bw=w-26;
  let s=`<g transform="translate(${x} ${y}) rotate(${o.rot||0})">`;
  if(o.sol!==false) s+=`<ellipse cx="6" cy="6" rx="${w/2+6}" ry="12" fill="${N}" opacity=".16"/>`;
  if(o.ombre!=='sans') s+=`<rect x="${-bw/2+12}" y="${-h+lh+12}" width="${bw}" height="${h-lh}" rx="10" fill="${o.ombre||OMB}"/><rect x="${-w/2+12}" y="${-h+12}" width="${w}" height="${lh}" rx="10" fill="${o.ombre||OMB}"/>`;
  s+=`<rect x="${-bw/2}" y="${-h+lh-6}" width="${bw}" height="${h-lh+6}" rx="10" fill="${f}" stroke="${N}" stroke-width="7"/>`;
  s+=`<rect x="${-rw/2}" y="${-h+lh}" width="${rw}" height="${h-lh-3.5}" fill="${rub}" stroke="${N}" stroke-width="5"/>`;
  s+=`<rect x="${-bw/2+4}" y="${-h+lh+3}" width="${bw-8}" height="16" fill="${N}" opacity=".10"/>`;
  s+=`<rect x="${-w/2}" y="${-h}" width="${w}" height="${lh}" rx="10" fill="${f}" stroke="${N}" stroke-width="7"/>`;
  s+=`<rect x="${-rw/2}" y="${-h+3.5}" width="${rw}" height="${lh-7}" fill="${rub}" stroke="${N}" stroke-width="5"/>`;
  if(o.noeud!==false){ const k=(o.kn||1)*w/300; s+=`<g transform="translate(0 ${-h}) scale(${k})"><path d="M 0 0 C -18 -62 -92 -66 -84 -22 C -78 6 -30 2 0 0 Z" fill="${rub}" stroke="${N}" stroke-width="${6/k}" stroke-linejoin="round"/><path d="M 0 0 C 18 -62 92 -66 84 -22 C 78 6 30 2 0 0 Z" fill="${rub}" stroke="${N}" stroke-width="${6/k}" stroke-linejoin="round"/><circle cx="0" cy="-6" r="15" fill="${rub}" stroke="${N}" stroke-width="${6/k}"/></g>`; }
  if(o.neige) s+=neigeCap(0,-h,w-10);
  return s+(o.inner||'')+'</g>'; }
// étiquette de cadeau : face « ? » ou dos (retournée)
function etiquette(x,y,s=1,rot=0,o={}){ return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M 0 -62 Q -6 -84 4 -104" fill="none" stroke="${N}" stroke-width="4" stroke-linecap="round"/><path d="M -44 -40 L 0 -70 L 44 -40 L 44 62 Q 44 72 34 72 L -34 72 Q -44 72 -44 62 Z" fill="${OMB}" transform="translate(8 8)"/><path d="M -44 -40 L 0 -70 L 44 -40 L 44 62 Q 44 72 34 72 L -34 72 Q -44 72 -44 62 Z" fill="${o.fond||W}" stroke="${N}" stroke-width="6" stroke-linejoin="round"/><circle cx="0" cy="-42" r="7" fill="${N}"/>${o.dos?`<path d="M -24 0 L 24 0 M -24 22 L 24 22 M -24 44 L 8 44" stroke="${N}" stroke-width="5" stroke-linecap="round" opacity=".22"/>`:`<text x="0" y="50" text-anchor="middle" font-family="'Bricolage Grotesque',sans-serif" font-weight="800" font-size="92" fill="${C}">?</text>`}</g>`; }
// papier plié (un nom tiré au sort, qu'on ne lit pas)
function papier(x,y,s=1,rot=0,o={}){ return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><rect x="-28" y="-36" width="56" height="70" rx="6" fill="${OMB}" transform="translate(7 7)"/><rect x="-28" y="-36" width="56" height="70" rx="6" fill="${o.fond||W}" stroke="${N}" stroke-width="5"/><path d="M -28 -2 L 28 -2" stroke="${N}" stroke-width="3.5" opacity=".35"/>${o.lignes===false?'':`<path d="M -16 -20 L 14 -20 M -16 14 L 16 14 M -16 24 L 4 24" stroke="${o.trait||C}" stroke-width="4.5" stroke-linecap="round"/>`}</g>`; }
// le bonnet retourné, plein de papiers pliés
function bonnetPapiers(x,y,s=1,o={}){ return `<g transform="translate(${x} ${y}) scale(${s}) rotate(${o.rot||0})">${o.sol===false?'':`<ellipse cx="14" cy="176" rx="120" ry="13" fill="${N}" opacity=".16"/>`}
  ${papier(-56,-34,1.05,-20)}${papier(54,-30,1.05,17)}${papier(-2,-52,1.1,4,{trait:N})}
  <path d="M -96 8 Q -94 112 -30 152 Q 30 186 96 164 Q 138 148 146 108 Q 118 132 84 112 Q 98 70 98 8 Z" fill="${C}" stroke="${N}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M -66 44 Q -60 104 -18 134" fill="none" stroke="${CL}" stroke-width="8" stroke-linecap="round" opacity=".95"/>
  <circle cx="150" cy="98" r="19" fill="${W}" stroke="${N}" stroke-width="6"/>
  <path d="M -108 -6 L 110 -6 L 110 14 l -22 22 l -22 -22 l -22 22 l -22 -22 l -22 22 l -22 -22 l -22 22 l -22 -22 l -22 22 l -20 -22 Z" fill="${W}" stroke="${N}" stroke-width="6" stroke-linejoin="round"/></g>`; }
// petit sapin de bureau, dans son pot
function sapinPot(x,y,s=1){ const B=[[-12,-28],[14,-4],[-22,14],[26,30],[-30,32],[2,24]];
  return `<g transform="translate(${x} ${y}) scale(${s})"><g transform="translate(0 -96)"><rect x="-9" y="38" width="18" height="20" rx="3" fill="${N}"/><path d="M 0 -70 L 34 -22 L 18 -22 L 48 20 L 28 20 L 58 50 L -58 50 L -28 20 L -48 20 L -18 -22 L -34 -22 Z" fill="${N}" stroke="${N}" stroke-width="5" stroke-linejoin="round"/><path d="M -28 -8 Q 0 6 28 -10 M -40 28 Q 0 42 42 26" stroke="${CR}" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".55"/>${B.map(([a,c],i)=>`<circle cx="${a}" cy="${c}" r="7" fill="${i%2?C:W}"/>`).join('')}${etoile(0,-74,0.62,C)}</g><path d="M -34 -42 L 34 -42 L 26 0 L -26 0 Z" fill="${C}" stroke="${N}" stroke-width="6" stroke-linejoin="round"/><rect x="-40" y="-52" width="80" height="16" rx="6" fill="${C}" stroke="${N}" stroke-width="6"/></g>`; }
const sansSol=t=>t.replace(/<ellipse[^>]*opacity="\.18"\/>/,'');

Object.assign(VUES,{
'm3-1':()=>({f:'neige',html:`<div class="page-n">1/7</div><div class="compte" style="left:64px;right:auto;top:64px;bottom:auto;text-align:left">@playwithchiche</div>
 <div class="col" style="top:124px"><span class="etq">Le Lutin secret, écran par écran</span>
 <h1 class="t" style="font-size:112px;margin-top:42px">Ton lutin, <span class="fort">secret</span><br>jusqu’au bout</h1></div>
 ${svg(`<defs><filter id="flouLg" x="-40%" y="-60%" width="180%" height="220%"><feGaussianBlur stdDeviation="34"/></filter></defs><ellipse cx="540" cy="1010" rx="330" ry="210" fill="${C}" opacity=".16" filter="url(#flouLg)"/>`+
   cadeau(540,1236,470,372,{noeud:false,rw:74})+
   `<g transform="translate(520 868) rotate(-7)">${sansSol(bonnetLutin(0,0,1.62,C))}</g>`+
   etiquette(742,1062,1.5,9)+
   eclat(206,792,17,C)+eclat(872,742,13,C)+eclat(166,1090,11,C)+eclat(930,1130,12,C)+eclat(250,960,9,C)+eclat(846,930,9,C))}`}),
'm3-2':()=>({f:'neige',html:pied(2,7)+`<div class="col" style="top:132px"><h1 class="t" style="font-size:98px">Au bureau, tout le monde <span class="fort">sait déjà</span></h1>
 <p class="p" style="margin-top:30px;max-width:820px">Le voisin a lu le papier par-dessus ton épaule. À midi, tout l’étage savait.</p></div>
 ${svg(carte(540,905,860,470,guirlande(-400,400,-212,20)+
   // deux collègues penchés l'un sur l'autre, derrière le bureau
   `<g transform="translate(104 190) rotate(7)">${bonhomme(0,0,N,2.25,{sourire:true})}</g><g transform="translate(316 190) rotate(-12)">${bonhomme(0,0,C,2.25,{sourire:true})}</g>`+
   // le bureau : un plateau sur toute la largeur
   `<rect x="-426" y="178" width="852" height="53" fill="${CR}"/><path d="M -426 178 L 426 178" stroke="${N}" stroke-width="7"/><path d="M -426 192 L 426 192" stroke="${N}" stroke-width="4" opacity=".14"/><ellipse cx="-222" cy="198" rx="120" ry="9" fill="${N}" opacity=".14"/>`+
   bonnetPapiers(-250,2,1.06,{sol:false,rot:-5})+
   papier(210,128,1.62,-7)+
   `<g stroke="${C}" stroke-width="8" stroke-linecap="round" fill="none"><path d="M 352 -52 l 20 -32 M 384 -18 l 36 -20 M 314 -74 l 4 -38"/></g>`+
   eclat(-64,-140,12,C)+eclat(-40,70,10,C)))}`}),
'm3-3':()=>({f:'neige',html:pied(3,7)+`<div class="col" style="top:108px"><h1 class="t" style="font-size:88px">Le tirage se fait<br><span class="fort">en secret</span></h1>
 <p class="p" style="margin-top:26px;max-width:840px">Chacun découvre son lutin sur son écran, et personne d’autre.</p></div>
 ${tel('lutin-tirage.png',260,446,560,{h:621})}
 ${svg(etiquette(136,820,1.2,-8)+`<g transform="translate(918 880) rotate(6)">${bonnetLutin(0,0,.88,C)}</g>`+eclat(130,620,13,C)+eclat(946,640,12,C))}
 <span class="mention" data-calme style="top:1188px">${MENTION_LUTIN}</span>`}),
'm3-4':()=>({f:'neige',html:pied(4,7)+`<div class="col" style="top:108px"><h1 class="t" style="font-size:88px">Puis les <span class="fort">indices</span><br>arrivent</h1>
 <p class="p" style="margin-top:26px;max-width:840px">Un par un, pour deviner sans jamais tout dire.</p></div>
 ${tel('lutin-indice.png',260,400,560,{h:674})}
 ${svg(papier(132,700,1.5,-9)+papier(160,880,1.25,8,{trait:N})+papier(950,740,1.4,10,{trait:N})+papier(926,910,1.2,-7)+eclat(140,560,12,C)+eclat(944,590,12,C)+eclat(150,1040,13,C)+eclat(934,1050,12,C))}
 <span class="mention" data-calme style="top:1188px">${MENTION_LUTIN}</span>`}),
'm3-5':()=>({f:'neige',html:pied(5,7)+`<div class="col" style="top:124px"><h1 class="t" style="font-size:98px">La grande <span class="fort">révélation</span></h1>
 <p class="p" style="margin-top:26px;max-width:840px">Le jour des cadeaux, tout le monde découvre en même temps.</p></div>
 ${tel('lutin-revelation.png',296,392,488,{h:663})}
 ${svg(cadeau(150,900,168,144,{rot:-5,kn:1.1})+cadeau(934,900,168,144,{rot:5,fond:C,ruban:W,ombre:'sans',kn:1.1})+eclat(140,640,15,C)+eclat(940,630,13,C)+eclat(214,560,10,C)+eclat(880,550,10,C))}
 <span class="mention" data-calme style="top:1188px">${MENTION_LUTIN}</span>`}),
'm3-6':()=>({f:'neige',html:pied(6,7)+`<div class="col" style="top:124px"><h1 class="t" style="font-size:96px">Pour une équipe<br>ou <span class="fort">une famille</span></h1></div>
 ${svg(carte(540,612,860,400,guirlande(-400,400,-178,20)+
   sapinPot(-6,172,1.5)+
   cadeau(-262,172,196,150,{sol:false,noeud:false})+etiquette(-176,128,.6,14,{dos:true})+
   cadeau(-300,26,120,96,{sol:false,fond:C,ruban:W,ombre:'sans',kn:1.2,rot:-3})+
   cadeau(236,172,170,128,{sol:false,fond:C,ruban:W,ombre:'sans',kn:1.1})+etiquette(166,134,.56,-12,{dos:true})+
   cadeau(340,172,110,170,{sol:false,fond:N,ruban:C,kn:1.3})+etiquette(388,104,.5,10,{dos:true})+
   eclat(-150,-110,12,C)+eclat(170,-96,11,C))+[0,1,2,3].map(i=>coche(250,912+i*86,.92)).join(''))}
 <div style="position:absolute;left:304px;top:882px;font:700 43px/86px 'DM Sans',sans-serif;color:var(--nuit);white-space:nowrap" data-calme>
 <div>Un lien ou un QR code</div><div>Un tirage secret</div><div>Des indices</div><div>Une révélation, ensemble</div></div>`}),
'm3-7':()=>({f:'neige',html:pied(7,7)+`<div class="col" style="top:150px"><h1 class="t" style="font-size:150px;line-height:.96">Alors…<br><span class="fort">chiche ?</span></h1>
 <span class="bouton" style="margin-top:58px">Écris <b>MAQUETTE</b> en commentaire</span>
 <p class="raison" style="margin-top:44px;max-width:800px">Je t’envoie la démo du jeu, puis ta maquette personnalisée, <b>offerte</b>, sous 48 h.</p></div>
 ${svg(`<defs><filter id="flouLg" x="-40%" y="-60%" width="180%" height="220%"><feGaussianBlur stdDeviation="30"/></filter></defs><ellipse cx="682" cy="1012" rx="250" ry="92" fill="${C}" opacity=".2" filter="url(#flouLg)"/>`)}
 ${chi('pointe',262,806,430,{rot:-4})}
 <img data-calme src="a/chiche-noel-logo-fond-clair.png" style="position:absolute;left:500px;top:958px;width:360px">`}),
});
