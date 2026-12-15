// Stories du mar. 15 déc. 2026 (instagram-story-20261214-2030, recalées d'un jour : cadres 1, 3 et 4). Meringue · studio.
// Textes mot pour mot de la commande de Pistache (taches/pistache-20261211-0135-s14, recalage du 15 déc.). Zones sûres de la commande : 250 px en haut, 340 px en bas.
const cptS=(y)=>`<div class="compte" style="top:${y}px;bottom:auto;opacity:.78">@playwithchiche</div>`;
Object.assign(VUES,{
// cadre 1 · corail · la question du soir · aucun sticker (texte de la carte pistache-20261215-0630-1)
's14-1':()=>({f:'corail',story:true,libre:[[0,260,1080,580],[150,860,790,640]],html:cptS(1478)+`<div class="col" style="top:322px"><p class="p" style="font-size:58px;font-weight:700;white-space:nowrap">À ton réveillon,</p>
 <h1 class="t" style="font-size:108px;margin-top:32px;text-wrap:initial;white-space:nowrap">qui ferait<br>le meilleur<br><span class="fort" style="letter-spacing:0;text-shadow:3px 4px 0 var(--nuit)">voleur de cadeau ?</span></h1></div>
 ${svgS(lueur(540,1166,400,250,'#FFB8A6',.8)+`<ellipse cx="372" cy="1398" rx="150" ry="15" fill="${N}" opacity=".16"/>`+
   cadeau(716,1396,224,176,{kn:1.15})+etiquette(850,1314,.86,10)+
   eclat(150,986,19,CR)+eclat(930,1016,15,CR)+eclat(170,1298,13,CR)+eclat(950,1232,11,CR))}
 ${chi('defi',246,882,516)}`}),
// cadre 3 · nuit · vraie capture de la démo du Chalet des secrets (télé du salon, « Vote de soupçon n° 1 ») · zone libre du sticker LIEN sous l'écran (y 1 334 à 1 510)
's14-3':()=>({f:'nuit',story:true,libre:[190,1334,700,176],html:cptS(1528)+`<div class="col" style="top:266px"><h1 class="t" style="font-size:104px;line-height:.98;white-space:nowrap">Un mystère pour<br><span class="fort">ton réveillon.</span></h1>
 <p class="p" style="margin-top:26px;font-size:44px;line-height:1.26;font-weight:500;text-wrap:initial;white-space:nowrap">Un cadeau a disparu.<br>Le coupable est à table.</p></div>
 ${svgS(lueur(540,950,440,330,'#FF6B4A',.26)+eclat(84,720,14,C)+eclat(1006,790,12,C)+eclat(80,1170,11,C)+eclat(1010,1110,13,C))}
 <div class="tel" data-calme style="left:140px;top:636px;width:800px;border-radius:44px"><div class="ecran" style="height:626px;border-radius:26px"><img src="a/chalet-vote.png" style="width:760px"></div></div>`}),
// cadre 4 · corail · grande zone claire du sondage au centre (y 556 à 1 010)
's14-4':()=>({f:'corail',story:true,libre:[[190,556,700,454],[0,270,1080,280],[90,1060,700,380]],html:cptS(1516)+`<div class="col" style="top:318px"><h1 class="t" style="font-size:150px;white-space:nowrap">Et <span class="fort" style="letter-spacing:.004em;text-shadow:4px 5px 0 var(--nuit)">le 24</span> ?</h1></div>
 ${svgS(lueur(540,785,400,230,'#FFC4B4',.8)+eclat(932,676,13,CR)+eclat(140,1010,12,CR)+`<ellipse cx="856" cy="1400" rx="86" ry="10" fill="${N}" opacity=".16"/><ellipse cx="200" cy="1402" rx="92" ry="11" fill="${N}" opacity=".16"/>`+
   sapinPot(196,1396,1.5)+cadeau(414,1396,170,132,{kn:1.15})+cadeau(618,1396,128,96,{fond:N,ruban:CR,ombre:'sans',kn:1.2}))}
 <p class="p" data-calme style="position:absolute;left:0;right:0;top:1436px;text-align:center;font-size:42px;font-weight:600;white-space:nowrap">Les réponses demain soir</p>
 ${chi('pointe',778,1052,356,{rot:3})}`}),
});
