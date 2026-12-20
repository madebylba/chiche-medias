// Stories du dim. 20 déc. 2026 (instagram-story-20261215-2030, séquence recalée du mer. 16 au dim. 20 : cadres 1 et 4). Meringue · studio.
const S20G1=21119, S20G4=21123; // graines de neige de s15-1 et s15-5 : le fond ne bouge pas
let S20T=368, S20F=122, S20D=44; // cadre 1 : haut du titre, corps du titre, descente du groupe du bas
// Retouche de s15-1 et s15-5 d'après la note de Madeleine sur les deux cartes visuel du 16 déc. et la carte de textes pistache-20261218-0135-1 :
// le cadre 1 perd « Hier soir, une question : », le cadre 4 (ancien 5) perd « Les réponses demain soir ». Le cadre 3 (ancien 4, l'étoile) ne change pas. Zones sûres : 250 px en haut, 340 px en bas.
Object.assign(VUES,{
// cadre 1 · nuit · la question aux parents, seule · aucun sticker (Metricool 20 h 30)
's20-1':()=>({f:'nuit',story:true,graine:S20G1,libre:[[0,260,1080,620],[120,900,840,640]],html:cptS(1530)+`<div class="col" style="top:${S20T}px"><h1 class="t" style="font-size:${S20F}px;text-wrap:initial;white-space:nowrap">Le 24, tes enfants<br><span class="fort">attendent<br>comment ?</span></h1></div>
 ${svgS(lueur(540,1150+S20D,440,280,'#FF6B4A',.34)+`<ellipse cx="321" cy="${1404+S20D}" rx="150" ry="14" fill="#0b0716" opacity=".5"/>`+
   carte(727,1214+S20D,336,352,sapinPot(-58,150,1.62)+cadeau(106,150,104,82,{fond:C,ruban:W,ombre:'sans',sol:false,kn:1.15}))+
   eclat(120,960+S20D,19,CR)+eclat(968,950+S20D,15,CR)+eclat(130,1290+S20D,13,CR)+eclat(560,948+S20D,11,C))}
 ${chi('joie',165,884+S20D,508)}`}),
// cadre 4 (ancien cadre 5) · nuit · zone claire du sondage au centre (y 556 à 1 010) · l'appel MAQUETTE en bas, avec ce qu'on reçoit · sans « Les réponses demain soir »
's20-4':()=>({f:'nuit',story:true,graine:S20G4,libre:[[100,556,880,454],[0,250,1080,300],[60,1030,960,470]],html:cptS(1530)+`<div class="col" style="top:266px"><h1 class="t" style="font-size:112px;line-height:.98;white-space:nowrap">Une question<br><span class="fort">pour les marques</span></h1></div>
 ${svgS(lueur(540,785,390,220,'#CFC6DD',.16)+lueur(540,785,250,130,'#FBF5EC',.13)+lueur(836,1250,180,200,'#FF6B4A',.24)+eclat(78,640,14,CR)+eclat(1002,690,12,CR)+eclat(74,990,11,CR)+eclat(1004,1000,12,CR)+`<ellipse cx="850" cy="1428" rx="100" ry="10" fill="#0b0716" opacity=".5"/>`)}
 <div data-calme style="position:absolute;left:92px;top:1068px;width:640px">
  <p class="p" style="font-size:50px;line-height:1.1;font-weight:700;color:var(--neige);font-family:'Bricolage Grotesque',sans-serif;letter-spacing:-.02em;white-space:nowrap">Tu tiens une marque ?</p>
  <p class="p" style="margin-top:20px;font-size:38px;line-height:1.3;font-weight:500;text-wrap:initial;white-space:nowrap">Réponds <b style="color:var(--corail)">MAQUETTE</b> à cette story :<br>je t’envoie la démo du jeu,<br>puis ta maquette personnalisée,<br>offerte, sous 48&nbsp;h.</p></div>
 ${chi('pointe',760,1034,398,{rot:3})}`}),
});
