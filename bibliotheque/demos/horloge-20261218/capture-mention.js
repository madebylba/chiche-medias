// La barre « Maison Flocon · Imaginée par chiche! » du haut de la page, sur toute sa largeur (elle ne bouge pas) : une seule image, mention.png, dans le dossier des captures.
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true }); await require('./lib').routes(ctx);
  const p = await ctx.newPage(); await p.clock.install({ time: new Date('2026-11-27T08:59:20+01:00') }); await p.goto('file://' + (process.env.DEMO || '/tmp/kit/outils/demo-video/demos/horloge.html')); await p.clock.runFor(1500); await p.evaluate(() => document.fonts.ready);
  const r = await p.evaluate(() => { const a = document.querySelector('.mf-nom').getBoundingClientRect(), c = document.querySelector('.mf-inventee').getBoundingClientRect(); return { x: 0, y: Math.min(a.y, c.y) - 8, width: 390, height: Math.max(a.bottom, c.bottom) - Math.min(a.y, c.y) + 16 }; });
  await p.screenshot({ path: process.argv[2] + '/mention.png', clip: r }); console.log('mention', JSON.stringify(r)); await b.close(); })();
