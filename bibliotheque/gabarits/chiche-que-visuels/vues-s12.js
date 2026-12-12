// Stories du sam. 12 déc. 2026 (instagram-story-20261212-2030-cq, cadres 1, 4 et 5) et couverture de l'ép. 3 (fond corail, sur le modèle de la couverture de l'ép. 1).
// Meringue · studio. Textes mot pour mot de la commande de Pistache (taches/pistache-20261210-0135-s12 et -c3).
const avatarImg=(n,l,t,h)=>`<img class="chi" data-calme src="a/pose${n}.png" style="left:${l}px;top:${t}px;height:${h}px">`;
Object.assign(VUES,{
's12-1':()=>({f:'neige',story:true,libre:[330,270,420,120],html:cpt+`<div class="col" style="top:292px"><p class="p" style="font-size:56px;font-weight:700">Hier soir :</p>
 <h1 class="t" style="font-size:108px;margin-top:30px;text-wrap:initial;white-space:nowrap">Ton lutin de<br>l’an dernier,<br><span class="fort">tu l’avais deviné ?</span></h1></div>
 ${svgS(lueur(540,1110,380,250,'#FFFFFF',.95)+`<ellipse cx="400" cy="1356" rx="150" ry="15" fill="${N}" opacity=".13"/>`+
   `<g transform="translate(704 1348) rotate(4)">${bonnetLutin(0,0,1.28,C)}</g>`+
   eclat(150,930,19,C)+eclat(916,940,15,C)+eclat(170,1262,13,C)+eclat(940,1150,11,C))}
 ${chi('joie',240,842,512)}`}),
's12-4':()=>({f:'nuit',story:true,libre:[190,1016,700,170],html:cpt+`<div class="col" style="top:262px"><h1 class="t" style="font-size:124px;line-height:.98">Ton lutin,<br><span class="fort">sans tricher.</span></h1></div>
 ${svgS(lueur(540,770,430,250,'#FF6B4A',.2)+lueur(540,1100,330,70,'#FF6B4A',.3)+carte(540,768,720,424,
   guirlande(-340,340,-194,13)+
   sapinPot(-84,196,1.66)+
   cadeau(112,196,178,138,{sol:false,fond:C,ruban:W,ombre:'sans',kn:1.2})+
   etiquette(214,140,.78,11)+
   eclat(-272,-40,12,C)+eclat(286,-92,11,C)+eclat(-250,120,9,C)+eclat(110,-70,9,C)))}
 <p class="p" data-calme style="position:absolute;left:100px;right:100px;top:1212px;text-align:center;font-size:38px;line-height:1.3;font-weight:500">Pour ton équipe ? Réponds <b style="color:var(--corail)">MAQUETTE</b> à cette story : je t’envoie la démo, puis ta maquette personnalisée, offerte, sous 48 h.</p>`}),
's12-5':()=>({f:'neige',story:true,libre:[190,560,700,450],html:`<div class="compte" style="top:1376px;bottom:auto;left:452px;right:342px">@playwithchiche</div><div class="col" style="top:322px"><h1 class="t" style="font-size:122px;white-space:nowrap">Et <span class="fort">cette année</span> ?</h1></div>
 ${svgS(lueur(540,800,350,200,'#FFFFFF',1)+eclat(150,600,16,C)+eclat(932,640,13,C)+eclat(140,980,12,C)+`<ellipse cx="838" cy="1400" rx="92" ry="10" fill="${N}" opacity=".13"/>`+
   cadeau(246,1396,236,184,{kn:1.15})+etiquette(386,1306,.9,10)+eclat(120,1120,11,C)+eclat(950,1090,10,C))}
 ${chi('pointe',752,1018,384,{rot:3})}`}),
// ---- couverture de l'épisode 3 (1080 × 1920, fond corail)
'sc3':()=>({f:'corail',story:true,html:`<div class="col" style="top:296px;left:50px;right:50px">
 <span class="etq" style="font:800 42px/1 'Bricolage Grotesque',sans-serif;letter-spacing:.05em;padding:22px 46px;border-width:6px;box-shadow:9px 9px 0 var(--nuit)">Épisode 3</span>
 <h1 class="t" id="titreC" style="font-size:108px;margin-top:96px;line-height:1.02;text-wrap:initial;white-space:nowrap">Chiche que <span class="fort" style="text-shadow:5px 6px 0 var(--nuit)">personne</span><br>ne devine qui<br>est <span class="fort" style="text-shadow:5px 6px 0 var(--nuit)">son lutin</span> ?</h1></div>
 <p class="p" data-calme style="position:absolute;left:0;right:0;top:986px;text-align:center;font-size:39px;font-weight:600;white-space:nowrap">« Chiche que… ? » · la série de Noël de chiche!</p>
 ${svgS(lueur(400,1560,420,330,'#FFB8A6',.6)+lueur(870,1560,230,300,'#FFB8A6',.5))}
 <div data-calme style="position:absolute;left:652px;top:1070px;padding:16px 34px 20px;border-radius:26px;background:var(--neige);border:6px solid var(--nuit);box-shadow:9px 9px 0 var(--nuit);font:800 60px/1 'Bricolage Grotesque',sans-serif;letter-spacing:-.02em;color:var(--nuit);white-space:nowrap">Chiche <span style="color:var(--corail)">?</span></div>
 ${avatarImg(1,56,1160,768)}
 ${chi('defi',716,1228,640)}`}),
});
