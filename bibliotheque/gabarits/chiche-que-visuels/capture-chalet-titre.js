// Capture réelle de la démo du Chalet des secrets (copie sans prix de chiche-agence/outils/demo-video/demos/chalet.html) :
// la télé du salon à l'accueil (l'écran titre « Le Mystère du réveillon · Le chalet des secrets »). Meringue · studio, 23 déc. 2026.
// Usage : REACT_DIR=<dossier npm de react> KIT=<chiche-agence/outils/demo-video> node capture-chalet-titre.js <dossier>
const { chromium } = require('playwright');
const KIT = process.env.KIT || '/home/user/chiche-agence/outils/demo-video'; const OUT = process.argv[2] || '.';
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, reducedMotion: process.env.RM ? 'reduce' : 'no-preference' }); await require(KIT + '/lib').routes(ctx);
  const p = await ctx.newPage(); await p.clock.install(); await p.goto('file://' + KIT + '/demos/chalet.html'); await p.clock.fastForward(1500); await p.clock.runFor(300);
  const tele = p.locator('.tele-cadre'); await tele.scrollIntoViewIfNeeded(); await p.clock.runFor(200);
  console.log('TELE:', JSON.stringify(await p.evaluate(() => document.querySelector('.tele-cadre').innerText)));
  console.log('BOX:', JSON.stringify(await tele.boundingBox()));
  console.log('ECRAN:', JSON.stringify(await p.evaluate(() => { const e = document.querySelector('#ecran'); const r = e.getBoundingClientRect(); const t = document.querySelector('.tele-cadre').getBoundingClientRect(); return { x: r.left - t.left, y: r.top - t.top, w: r.width, h: r.height, tw: t.width, th: t.height }; })));
  const tx = await p.evaluate(() => document.body.innerText);
  console.log(/\d\s?€|€\s?\d|\d\s?euros?\b/i.test(tx) ? 'ATTENTION PRIX' : 'aucun prix');
  await tele.screenshot({ path: OUT + '/chalet-tele-titre.png' });
  await p.screenshot({ path: OUT + '/chalet-page-accueil.png', fullPage: true });
  await b.close();
})();
