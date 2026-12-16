// Stories du mer. 16 déc. 2026 (instagram-story-20261215-2030, recalées d'un jour : cadres 1, 4 et 5). Meringue · studio.
// Textes mot pour mot de la commande de Pistache (taches/pistache-20261211-0135-s15, carte pistache-20261211-0135-8 validée par Ludmila le 16 déc.). Zones sûres de la commande : 250 px en haut, 340 px en bas.
Object.assign(VUES,{
// cadre 1 · nuit · rappel de la question d'hier soir · aucun sticker (Metricool 20 h 30)
's15-1':()=>({f:'nuit',story:true,libre:[[0,260,1080,560],[120,850,840,640]],html:cptS(1500)+`<div class="col" style="top:300px"><p class="p" style="font-size:56px;font-weight:700;white-space:nowrap">Hier soir, une question :</p>
 <h1 class="t" style="font-size:110px;margin-top:34px;text-wrap:initial;white-space:nowrap">Le 24, tes enfants<br><span class="fort">attendent<br>comment ?</span></h1></div>
 ${svgS(lueur(540,1150,440,280,'#FF6B4A',.34)+`<ellipse cx="321" cy="1404" rx="150" ry="14" fill="#0b0716" opacity=".5"/>`+
   carte(727,1214,336,352,sapinPot(-50,150,1.62)+cadeau(100,150,104,82,{fond:C,ruban:W,ombre:'sans',sol:false,kn:1.15}))+
   eclat(120,960,19,CR)+eclat(968,950,15,CR)+eclat(130,1290,13,CR)+eclat(560,948,11,C))}
 ${chi('joie',165,884,508)}`}),
// cadre 4 · neige · vraie capture de la démo « L'étoile du sapin a disparu » (télé du salon, accueil, version sans prix) · zone libre du sticker LIEN sous l'écran (y 1 280 à 1 456)
's15-4':()=>({f:'neige',story:true,libre:[[190,1280,700,176],[0,250,1080,400]],html:cptS(1506)+`<div class="col" style="top:270px"><h1 class="t" style="font-size:96px;line-height:1;white-space:nowrap">Une enquête en famille,<br><span class="fort" style="text-shadow:3px 4px 0 var(--nuit);letter-spacing:.02em">dès 7 ans.</span></h1>
 <p class="p" style="margin-top:30px;font-size:44px;line-height:1.26;font-weight:600;text-wrap:initial;white-space:nowrap">L’étoile du sapin a disparu.<br>À vous de la retrouver.</p></div>
 ${svgS(lueur(540,960,430,300,'#FFFFFF',.95)+eclat(78,760,15,C)+eclat(1004,820,12,C)+eclat(84,1150,11,C)+eclat(1000,1120,13,C))}
 <div class="tel" data-calme style="left:120px;top:650px;width:840px;border-radius:44px"><div class="ecran" style="height:539px;border-radius:26px"><img src="a/etoile-accueil.png" style="width:800px"></div></div>`}),
// cadre 5 · nuit · grande zone claire du sondage au centre (y 556 à 1 010) · l'appel MAQUETTE en bas, avec ce qu'on reçoit
's15-5':()=>({f:'nuit',story:true,libre:[[100,556,880,454],[0,250,1080,300],[60,1030,960,470]],html:cptS(1530)+`<div class="col" style="top:266px"><h1 class="t" style="font-size:112px;line-height:.98;white-space:nowrap">Une question<br><span class="fort">pour les marques</span></h1></div>
 ${svgS(lueur(540,785,390,220,'#CFC6DD',.16)+lueur(540,785,250,130,'#FBF5EC',.13)+lueur(836,1250,180,200,'#FF6B4A',.24)+eclat(78,640,14,CR)+eclat(1002,690,12,CR)+eclat(74,990,11,CR)+eclat(1004,1000,12,CR)+`<ellipse cx="850" cy="1428" rx="100" ry="10" fill="#0b0716" opacity=".5"/>`)}
 <div data-calme style="position:absolute;left:92px;top:1068px;width:640px">
  <p class="p" style="font-size:50px;line-height:1.1;font-weight:700;color:var(--neige);font-family:'Bricolage Grotesque',sans-serif;letter-spacing:-.02em;white-space:nowrap">Tu tiens une marque ?</p>
  <p class="p" style="margin-top:20px;font-size:38px;line-height:1.3;font-weight:500;text-wrap:initial;white-space:nowrap">Réponds <b style="color:var(--corail)">MAQUETTE</b> à cette story :<br>je t’envoie la démo du jeu,<br>puis ta maquette personnalisée,<br>offerte, sous 48&nbsp;h.</p></div>
 <p class="p" data-calme style="position:absolute;left:0;right:0;top:1462px;text-align:center;font-size:40px;font-weight:600;white-space:nowrap">Les réponses demain soir</p>
 ${chi('pointe',760,1034,398,{rot:3})}`}),
});
