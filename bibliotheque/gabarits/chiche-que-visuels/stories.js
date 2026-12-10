// Stories 1080 × 1920 : rien dans les 230 px du haut ni sous 1 440 px ; zone libre du sticker au centre (700 × 450).
const cptG=`<div class="compte" style="top:1372px;bottom:auto;left:90px;right:auto;width:560px">@playwithchiche</div>`;
const cpt=`<div class="compte" style="top:1392px;bottom:auto">@playwithchiche</div>`;
const lueur=(x,y,rx,ry,c='#FFFFFF',o=.8)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" opacity="${o}" filter="url(#flouL)"/>`;
const svgS=inner=>`<svg class="abs" viewBox="0 0 1080 1920" width="1080" height="1920" xmlns="http://www.w3.org/2000/svg">${DEFS}<defs><filter id="flouL" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="46"/></filter></defs>${inner}</svg>`;
const tableeStory=(y)=>carte(540,y,880,420,guirlande(-410,410,-188,20)+
   [0,1,2].map(i=>famille(-330+i*104,72,1.22)).join('')+chaiseVide(0,76,1.18)+[0,1,2].map(i=>amis(122+i*104,72,1.22)).join('')+
   table(0,76,820,{assiettes:[-330,-226,-122,0,122,226,330],bougies:[-174,174]}));
Object.assign(VUES,{
// ---- jeu. 10 déc. (instagram-story-20261210-2030-cq)
's10-1':()=>({f:'neige',story:true,html:cpt+`<div class="col" style="top:300px"><h1 class="t" style="font-size:128px">Dans 14 jours,<br><span class="fort">le réveillon</span> ${picSapin(118)}</h1>
 <p class="p" style="margin-top:40px;font-size:52px">Petite question entre nous.</p></div>
 ${svgS(lueur(540,1070,330,300,'#FFFFFF',.95)+`<circle cx="540" cy="1050" r="318" fill="none" stroke="${C}" stroke-width="5" stroke-dasharray="3 26" stroke-linecap="round" opacity=".7"/>`+`<ellipse cx="540" cy="1352" rx="150" ry="16" fill="${N}" opacity=".13"/>`+eclat(214,820,20,C)+eclat(872,870,15,C)+eclat(246,1260,13,C)+eclat(850,1240,18,C))}
 ${chi('defi',394,748,600)}`}),
's10-2':()=>({f:'nuit',story:true,html:cpt+`<div class="col" style="top:286px"><h1 class="t" style="font-size:92px">Souvent, la famille s’assoit <span class="fort">d’un côté…</span></h1></div>
 ${svgS(lueur(540,900,470,260,'#FF6B4A',.22)+tableeStory(890))}
 <div class="col" style="top:1176px"><h1 class="t" style="font-size:92px">…et les amis <span class="fort">de l’autre.</span></h1></div>`}),
's10-3':()=>({f:'neige',story:true,libre:[190,560,700,450],html:cptG+`<div class="col" style="top:310px"><h1 class="t" style="font-size:150px">Et <span class="fort">chez toi</span> ?</h1></div>
 ${svgS(lueur(540,800,350,200,'#FFFFFF',1)+eclat(150,600,16,C)+eclat(932,640,13,C)+eclat(140,980,12,C)+`<ellipse cx="884" cy="1414" rx="96" ry="11" fill="${N}" opacity=".13"/>`)}
 <p class="p" data-calme style="position:absolute;left:90px;top:1186px;width:560px;text-align:center;font-size:44px;font-weight:600">Les réponses demain soir</p>
 ${chi('pointe',790,982,430,{rot:4})}`}),
's10-4a':()=>({f:'nuit',story:true,libre:[190,1200,700,170],html:cpt+`<div class="col" style="top:270px"><h1 class="t" style="font-size:78px;line-height:1.04">Demain 18 h : épisode 2 de <span class="fort">«&nbsp;Chiche que…&nbsp;?&nbsp;»</span> ${picClap(64)}</h1>
 <p class="p" style="margin-top:28px;font-size:46px">En attendant, joue avant tout le monde.</p></div>
 ${svgS(lueur(540,900,330,300,'#FF6B4A',.2))}
 ${tel('cap-moitie-s.png',320,628,440)}`}),
's10-4b':()=>({f:'nuit',story:true,libre:[190,1200,700,170],html:cpt+`<div class="col" style="top:290px"><h1 class="t" style="font-size:104px">Un jeu de réveillon, <span class="fort">à tester ce soir.</span></h1></div>
 ${svgS(lueur(540,900,330,300,'#FF6B4A',.2))}
 ${tel('cap-moitie-s.png',320,628,440)}`}),
// ---- ven. 11 déc. (instagram-story-20261211-2030-cq)
's11-1':()=>({f:'corail',story:true,html:cpt+`<div class="col" style="top:290px"><p class="p" style="font-size:56px;font-weight:700">Hier soir, une question :</p>
 <h1 class="t" style="font-size:108px;margin-top:34px">À ton réveillon, <span class="fort">tout le monde se connaît ?</span></h1></div>
 ${svgS(lueur(540,1090,320,260,'#FFB8A6',.75)+`<ellipse cx="540" cy="1356" rx="170" ry="16" fill="${N}" opacity=".16"/>`+eclat(190,900,20,CR)+eclat(884,930,16,CR)+eclat(238,1250,13,CR)+eclat(860,1270,17,CR))}
 ${chi('joie',364,810,550)}`}),
's11-4':()=>({f:'nuit',story:true,libre:[190,1200,700,170],html:cpt+`<div class="col" style="top:280px"><h1 class="t" style="font-size:150px">À <span class="fort">ton tour.</span></h1>
 <p class="p" style="margin-top:30px;font-size:48px">Le Sapin se joue ici, avant ta soirée.</p></div>
 ${svgS(lueur(540,900,330,300,'#FF6B4A',.2))}
 ${tel('cap-boule-s.png',320,628,440)}`}),
's11-5':()=>({f:'corail',story:true,libre:[190,560,700,450],html:cptG+`<div class="col" style="top:310px"><h1 class="t" style="font-size:132px">Demain, <span class="fort">ton lutin.</span></h1></div>
 ${svgS(lueur(540,812,340,180,'#FFB8A6',.7)+eclat(150,610,16,CR)+eclat(932,650,13,CR)+`<ellipse cx="880" cy="1414" rx="100" ry="11" fill="${N}" opacity=".16"/>`+bonnetLutin(672,1400,.74,N))}
 <p class="p" data-calme style="position:absolute;left:90px;top:1180px;width:560px;text-align:center;font-size:44px;font-weight:700">Les réponses demain soir</p>
 ${chi('defi',778,980,430,{rot:4})}`}),
});
