// Couverture de la saison 2, épisode 1 « Chiche que tes clients de Noël reviennent ? » (1080 × 1920, fond nuit),
// faite le ven. 18 déc. 2026 (passage de 7 h 35) pour la sortie du mar. 22 déc. à 18 h (tâche framboise-20261218-0050).
// Même gabarit que la saison 1 (« même nom, même couverture », stratégie du 16 déc.) : copie de sc2 (nuit),
// pastille « Saison 2 · Épisode 1 », un seul mot fort (« reviennent ») en corail, bulle « Chiche ? », avatar (pose 1) et chiche (défi).
// Jamais de jaune plein : aucun jaune ici (les éclats du fond nuit sont masqués et remplacés par des éclats neige et corail).
// La ligne de la série ne dit plus « de Noël » (la saison 2 court après les fêtes) : « Chiche que… ? » · la série de chiche! (signalé à Ludmila dans la carte)
const decorSc21=()=>{ const E=[[262,92,17,CR],[922,206,14,C],[112,452,10,C],[968,452,9,CR],[790,905,14,CR],[236,930,13,C]];
  const P=[[150,236,7,CR],[420,112,5,C],[700,128,8,CR],[852,330,6,C],[60,640,6,CR],[1022,690,7,C],[468,900,5,CR],[90,860,8,C],[1000,860,5,CR],[330,1090,6,C]];
  return E.map(([x,y,r,c])=>eclat(x,y,r,c,c===C?.9:.7)).join('')+P.map(([x,y,r,c])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${c===C?.75:.45}"/>`).join(''); };
Object.assign(VUES,{
'sc21':()=>({f:'nuit',story:true,html:`<style>#neige .fl{display:none}</style>
 ${svgS(lueur(540,650,420,300,'#FF6B4A',.10)+lueur(400,1620,420,300,'#FF6B4A',.22)+lueur(870,1560,230,300,'#FF6B4A',.18))}
 ${svgS(decorSc21())}
 <div class="col" style="top:296px;left:40px;right:40px">
 <span class="etq" style="font:800 40px/1 'Bricolage Grotesque',sans-serif;letter-spacing:.05em;padding:22px 44px;border-width:6px;color:var(--nuit);box-shadow:9px 9px 0 var(--neige)">Saison 2 · Épisode 1</span>
 <h1 class="t" id="titreC" style="font-size:108px;margin-top:92px;line-height:1.02;text-wrap:initial;white-space:nowrap">Chiche que tes<br>clients de Noël<br><span class="fort" style="letter-spacing:-.01em">reviennent</span> ?</h1></div>
 <p class="p" data-calme style="position:absolute;left:0;right:0;top:986px;text-align:center;font-size:39px;font-weight:500;white-space:nowrap">« Chiche que… ? » · la série de chiche!</p>
 <div data-calme style="position:absolute;left:652px;top:1070px;padding:16px 34px 20px;border-radius:26px;background:var(--neige);border:6px solid var(--nuit);box-shadow:9px 9px 0 var(--corail);font:800 60px/1 'Bricolage Grotesque',sans-serif;letter-spacing:-.02em;color:var(--nuit);white-space:nowrap">Chiche <span style="color:var(--corail)">?</span></div>
 <img class="chi" data-calme src="a/pose1.png" style="left:56px;top:1160px;height:768px">
 ${chi('defi',716,1228,640)}`}),
});
