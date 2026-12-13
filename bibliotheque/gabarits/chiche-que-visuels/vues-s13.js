// Stories du dim. 13 déc. 2026 (instagram-story-20261213-2030-cq, cadres 1, 4 et 5). Meringue · studio.
// Textes mot pour mot de la commande de Pistache (taches/pistache-20261211-0135-s13). Zones sûres de la commande : rien d'important au-dessus de 250 px ni sous 1 580 px.
const MENTION_LUTIN_STORY='Démo créée pour Maison Flocon, une marque imaginée par chiche!';
Object.assign(VUES,{
// cadre 1 · neige · rappel de la question d'hier soir · aucun sticker
's13-1':()=>({f:'neige',story:true,html:cpt+`<div class="col" style="top:286px"><p class="p" style="font-size:56px;font-weight:700;white-space:nowrap">Hier soir, une question :</p>
 <h1 class="t" style="font-size:104px;margin-top:34px;text-wrap:initial;white-space:nowrap">Ton lutin secret<br>cette année :<br><span class="fort">au bureau<br>ou en famille ?</span></h1></div>
 ${svgS(lueur(540,1130,400,240,'#FFFFFF',.95)+`<ellipse cx="354" cy="1362" rx="150" ry="15" fill="${N}" opacity=".13"/>`+
   cadeau(704,1360,216,170,{kn:1.15})+etiquette(834,1280,.84,10)+
   eclat(140,960,19,C)+eclat(930,984,15,C)+eclat(160,1270,13,C)+eclat(948,1200,11,C))}
 ${chi('joie',198,858,504)}`}),
// cadre 4 · nuit · vraie capture du tirage du Lutin · zone libre du sticker LIEN sous la mention (y 1 304 à 1 480)
's13-4':()=>({f:'nuit',story:true,libre:[190,1304,700,176],html:`<div class="compte" style="top:1506px;bottom:auto">@playwithchiche</div><div class="col" style="top:255px"><h1 class="t" style="font-size:110px;line-height:.98;white-space:nowrap">Ton lutin,<br><span class="fort">en famille.</span></h1>
 <p class="p" style="margin-top:26px;font-size:44px;line-height:1.26;font-weight:500;text-wrap:initial;white-space:nowrap">Le tirage se fait en secret,<br>sur l’écran de chacun.</p></div>
 ${svgS(lueur(540,900,380,300,'#FF6B4A',.26)+eclat(150,760,14,C)+eclat(930,800,12,C)+eclat(176,1090,11,C)+eclat(912,1120,13,C))}
 <div class="tel" data-calme style="left:295px;top:644px;width:490px"><div class="ecran" style="height:470px"><img src="a/lutin-tirage.png" style="width:537px;max-width:none;margin-left:-43.5px;margin-top:-186px"></div></div>
 <p class="p" data-calme style="position:absolute;left:0;right:0;top:1196px;text-align:center;font-size:31px;line-height:1.3;font-weight:600;text-wrap:initial;white-space:nowrap">Démo créée pour Maison Flocon,<br>une marque imaginée par chiche!</p>`}),
// cadre 5 · neige · zone claire du sondage au centre (y 556 à 1 010)
's13-5':()=>({f:'neige',story:true,libre:[[190,556,700,454],[0,270,1080,280]],html:`<div class="compte" style="top:1506px;bottom:auto">@playwithchiche</div><div class="col" style="top:300px"><h1 class="t" style="font-size:106px;text-wrap:initial;white-space:nowrap">Demain, un réveillon<br><span class="fort">entre amis.</span></h1></div>
 ${svgS(lueur(540,785,350,200,'#FFFFFF',1)+eclat(150,640,16,C)+eclat(932,676,13,C)+eclat(140,1010,12,C)+`<ellipse cx="856" cy="1400" rx="86" ry="10" fill="${N}" opacity=".13"/>`+
   cadeau(214,1396,190,150,{kn:1.15})+cadeau(420,1396,150,112,{fond:N,ruban:C,kn:1.2})+eclat(120,1150,11,C)+eclat(950,1100,10,C))}
 <p class="p" data-calme style="position:absolute;left:0;right:0;top:1440px;text-align:center;font-size:36px;font-weight:600;white-space:nowrap">Les réponses demain soir</p>
 ${chi('pointe',778,1052,356,{rot:3})}`}),
});
