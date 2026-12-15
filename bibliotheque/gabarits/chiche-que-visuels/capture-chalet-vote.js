// Capture réelle de la démo du Chalet des secrets (copie sans prix de chiche-agence/outils/demo-video/demos/chalet.html) :
// la télé du salon au moment du « Vote de soupçon n° 1 ». Meringue · studio, 15 déc. 2026.
// Usage : REACT_DIR=/tmp/npmreact node capture-chalet-vote.js <sortie.png>   puis recadrage : (42,112)-(1032,928) → a/chalet-vote.png
const { chromium } = require('playwright');
const KIT = process.env.KIT || '/home/user/chiche-agence/outils/demo-video';
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3 }); await require(KIT + '/lib').routes(ctx);
  const p = await ctx.newPage(); await p.clock.install(); await p.goto('file://' + KIT + '/demos/chalet.html'); await p.clock.runFor(1000);
  const click = (txt) => p.evaluate((txt) => { const bt = [...document.querySelectorAll('button')].filter(e => e.offsetParent && !e.disabled && e.innerText.includes(txt))[0]; if (!bt) return false; bt.click(); return true; }, txt);
  await p.locator('input[type=text], input:not([type])').first().fill('Léa', { force: true });
  await p.evaluate(() => { const l = [...document.querySelectorAll('label')].find(e => e.innerText.trim() === 'Elle'); l && l.click(); });
  for (const t of ['Recevoir mon personnage', "Servir l'entrée", 'Lancer le vote de soupçon']) { console.log(t, await click(t)); await p.clock.runFor(300); await p.clock.fastForward(2500); await p.clock.runFor(300); }
  const tx = await p.evaluate(() => document.querySelector('#ecran').innerText);
  if (/\d\s?€|€\s?\d|\d\s?euros?\b/i.test(tx)) console.log('ATTENTION PRIX à l\'écran');
  await p.locator('.tele-cadre').screenshot({ path: process.argv[2] || 'tele-vote.png' });   // écran du joueur : '#portable'
  await b.close();
})();
