// Capture réelle de la démo « L'étoile du sapin a disparu » (copie sans prix, chiche-agence/outils/demo-video/demos/etoile.html) :
// la télé du salon à l'accueil (« Le mystère du réveillon · L'étoile du sapin a disparu »). Meringue · studio, 16 déc. 2026.
// Usage : REACT_DIR=<dossier npm de react> KIT=<chiche-agence/outils/demo-video> node capture-etoile-tele.js <dossier>
const { chromium } = require('playwright');
const KIT = process.env.KIT || '/home/user/chiche-agence/outils/demo-video'; const OUT = process.argv[2] || '.';
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3 }); await require(KIT + '/lib').routes(ctx);
  const p = await ctx.newPage(); await p.clock.install(); await p.goto('file://' + KIT + '/demos/etoile.html'); await p.clock.fastForward(1500); await p.clock.runFor(300);
  const tele = p.locator('.tele-cadre'); await tele.scrollIntoViewIfNeeded(); await p.clock.runFor(200);
  console.log('TELE:', JSON.stringify(await p.evaluate(() => document.querySelector('.tele-cadre').innerText)));
  console.log('BOX:', JSON.stringify(await tele.boundingBox()));
  const tx = await p.evaluate(() => document.body.innerText);
  console.log(/\d\s?€|€\s?\d|\d\s?euros?\b/i.test(tx) ? 'ATTENTION PRIX' : 'aucun prix');
  await tele.screenshot({ path: OUT + '/tele-accueil.png' });
  await p.screenshot({ path: OUT + '/page-accueil.png', fullPage: true });
  await b.close();
})();
