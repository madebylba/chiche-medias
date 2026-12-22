// Vraie démo de La Roue des neiges, image par image, sans réduction à l'écran :
// dans l'onglet « Personnaliser » du jeu, les lots « −10 % » et « −15 % » sont renommés, puis on filme le tour de roue et on s'arrête avant le résultat.
// REACT_DIR=/tmp/npmreact KIT=<chiche-agence>/outils/demo-video node capture-roue.cjs <dossier des images>
const { chromium } = require('playwright'); const path = require('path');
const KIT = process.env.KIT, OUT = process.argv[2], AVANT = 12, TOUR = 100;
const LOTS = ['Un bonnet', 'Une surprise', null, 'Un mug', 'Un cadeau'];
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1.5 });
  await require(path.join(KIT, 'lib')).routes(ctx);
  const p = await ctx.newPage();
  await p.clock.install();
  await p.goto('file://' + path.join(KIT, 'demos', 'rouedesneiges.html'));
  await p.clock.runFor(700);
  await p.clock.pauseAt(new Date((await p.evaluate(() => Date.now())) + 1500));
  const clic = t => p.evaluate(t => [...document.querySelectorAll('button')].find(b => b.innerText.includes(t)).click(), t);
  await clic('Personnaliser');
  await p.clock.runFor(700);
  const lots = await p.evaluate(v => {
    const pose = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
    const l = [...document.querySelectorAll('input')].filter(e => e.type === 'text');
    l.forEach((e, i) => { if (v[i]) { pose.call(e, v[i]); e.dispatchEvent(new Event('input', { bubbles: true })); } });
    return l.map(e => e.value);
  }, LOTS);
  console.log('lots', lots.join(' | '));
  await p.clock.runFor(100);
  await clic('Côté client');
  await p.clock.runFor(700);
  await p.evaluate(() => { const e = document.querySelector('.demo-tel-cadre canvas'); window.scrollTo({ top: e.getBoundingClientRect().top + scrollY - 17, behavior: 'instant' }); });
  await p.clock.runFor(100);
  // cadrage : la roue et son bouton, sans la phrase du haut (qui parle de réduction)
  const haut = Math.round(await p.evaluate(() => document.querySelector('.demo-tel-cadre canvas').getBoundingClientRect().top)) - 14;
  console.log('cadrage à partir de', haut);
  for (let i = 0; i < AVANT + TOUR; i++) {
    if (i === AVANT) await clic('Faire tourner la roue');
    await p.clock.runFor(1000 / 30);
    await p.screenshot({ path: `${OUT}/r${String(i).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 93, clip: { x: 0, y: haut, width: 390, height: 530 } });
    if (i % 20 === 0) console.log(i, (await p.evaluate(() => [...document.querySelectorAll('.demo-tel-cadre button')].map(b => b.innerText).join('/'))));
  }
  await b.close();
})();
