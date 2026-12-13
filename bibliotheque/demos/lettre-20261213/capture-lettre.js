// Capture image par image (horloge simulée) des moments de la démo de la Lettre au Père Noël. Meringue · studio, 13 déc. 2026.
// Usage : REACT_DIR=<dossier react 18.3.1> node capture-lettre.js <dossier des images>
// La Lettre n'a pas de .tel : l'écran du jeu est .cadre-telephone (358 × 697 px CSS, barre « Avancer au 24 décembre, 21 h » collée en bas). On filme le cadre entier ; compose-lettre.py choisit le haut ou le bas.
const { chromium } = require('playwright');
const fs = require('fs');
const OUT = process.argv[2]; fs.mkdirSync(OUT, { recursive: true });
const DEMO = process.env.DEMO || '/home/user/chiche-agence/outils/demo-video/demos/lettre.html';
const FPS = 30, DT = 1000 / FPS;
const taps = [];
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 }); await require('./lib').routes(ctx);
  const p = await ctx.newPage(); p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.clock.install();
  await p.goto('file://' + DEMO);
  await p.clock.runFor(2500);
  await p.evaluate(() => document.fonts.ready);
  // l'horloge de Playwright continue de tourner après install() : on la fige, seul runFor() fait avancer le jeu (sinon le vol du traîneau, 15 s, passe en 14 images)
  await p.clock.pauseAt(new Date((await p.evaluate(() => Date.now())) + 1000));
  const tel = p.locator('.cadre-telephone');
  const telText = () => p.evaluate(() => document.querySelector('.cadre-telephone').innerText);
  const cale = () => p.evaluate(() => { const r = document.querySelector('.cadre-telephone').getBoundingClientRect(); window.scrollTo(0, window.scrollY + r.top - 20); });
  const click = (txt) => p.evaluate((txt) => {
    const bt = [...document.querySelectorAll('button')].filter(e => e.offsetParent && !e.disabled && e.innerText.includes(txt))[0];
    if (!bt) return null;
    const t = document.querySelector('.cadre-telephone').getBoundingClientRect(), r = bt.getBoundingClientRect();
    bt.click();
    return { x: r.x + r.width / 2 - t.x, y: r.y + r.height / 2 - t.y, inside: bt.closest('.cadre-telephone') != null };
  }, txt);
  const INTERDIT = /\d\s?€|€\s?\d|\d\s?euros?\b|%|MERCI20|cadeau de Maison Flocon|réduction/i;
  async function rec(name, nFrames, actions = {}) {
    for (let i = 0; i < nFrames; i++) {
      if (actions[i]) { const r = await actions[i](); if (r && r.inside) taps.push({ seg: name, frame: i, x: r.x, y: r.y }); }
      await p.clock.runFor(DT);
      if (i % 15 === 0 || i === nFrames - 1) { const tx = await telText(); if (INTERDIT.test(tx)) console.log('ATTENTION INTERDIT à l\'écran', name, i, tx.replace(/\n+/g, ' | ').slice(0, 300)); if (i % 30 === 0 || i === nFrames - 1) console.log('  ', name, i, tx.replace(/\n+/g, ' | ').slice(0, 150)); }
      if (name === 'E' && i % 5 === 0) console.log('  E', i, (await telText()).replace(/\n+/g, ' | ').slice(0, 90));
      await tel.screenshot({ path: `${OUT}/${name}-${String(i).padStart(4, '0')}.png`, animations: 'allow' });
    }
    console.log('seg', name, nFrames);
  }
  async function ff(ms) { for (let t = 0; t < ms; t += 100) await p.clock.runFor(100); }
  async function until(pred, maxMs = 30000, pas = 100) { for (let t = 0; t < maxMs; t += pas) { if (pred(await telText())) return true; await p.clock.runFor(pas); } console.log('TIMEOUT'); return false; }
  // le parent passe le téléphone, l'enfant écrit : prénom, « très sage », un vélo
  await click('Passer le téléphone'); await ff(1500);
  await click('Écrire ma lettre'); await ff(1000);
  await p.locator('.cadre-telephone input').first().fill('Léo', { force: true }); await ff(300);
  await click('C’est moi'); await ff(1500);
  await click('Très sage'); await ff(500); await click('La suite'); await ff(1500);
  await click('Un livre'); await ff(500);   // pas « un vélo » : le dessin sera un vélo, il ferait doublon dans la lettre
  await cale();
  // B : la lettre de Léo (« Cher Père Noël, »)
  await click('Relire ma lettre');
  await rec('B', 100);
  // retour aux souhaits : « Autre chose », le dessin
  await click('Changer mes souhaits'); await ff(1300);
  await click('Autre chose'); await ff(1200); await cale(); await ff(200);
  // on fait défiler l'intérieur du cadre pour montrer des rangées entières et tout le panneau du dessin (jusqu'à « C'est bon »)
  const defile = await p.evaluate(() => { const c = document.querySelector('.cadre-telephone'); const cv = [...c.querySelectorAll('canvas')].pop();
    let e = cv.parentElement, sc = null; while (e && e !== c.parentElement) { const st = getComputedStyle(e); if (e.scrollHeight > e.clientHeight + 4 && /auto|scroll/.test(st.overflowY)) { sc = e; break; } e = e.parentElement; }
    if (!sc) return 'aucun conteneur défilant';
    const t = c.getBoundingClientRect().top, cartes = [...c.querySelectorAll('button')].filter(b => /Une poupée/.test(b.innerText))[0].getBoundingClientRect().top - t;
    const avant = sc.scrollTop; sc.scrollTop += Math.round(cartes - 8); return { avant, apres: sc.scrollTop, cartes, classe: sc.className }; });
  console.log('défilement', JSON.stringify(defile)); await ff(300);
  const cv = p.locator('.cadre-telephone canvas').last();
  const bx = await cv.boundingBox(); console.log('canvas', JSON.stringify(bx));
  const tb = await tel.boundingBox();
  // un vélo : deux roues, un cadre, une selle, un guidon (coordonnées dans le canvas de 300 × 120)
  const cercle = (cx, cy, r, n = 22) => Array.from({ length: n + 1 }, (_, i) => [cx + r * Math.cos(-Math.PI / 2 + i * 2 * Math.PI / n), cy + r * Math.sin(-Math.PI / 2 + i * 2 * Math.PI / n)]);
  const ligne = (pts, pas = 7) => { const o = []; for (let k = 0; k < pts.length - 1; k++) { const [a, c] = [pts[k], pts[k + 1]]; const n = Math.max(1, Math.round(Math.hypot(c[0] - a[0], c[1] - a[1]) / pas)); for (let i = (k ? 1 : 0); i <= n; i++) o.push([a[0] + (c[0] - a[0]) * i / n, a[1] + (c[1] - a[1]) * i / n]); } return o; };
  const K = bx.width / 300;
  const traits = [cercle(92, 74, 30), cercle(208, 74, 30), ligne([[92, 74], [128, 36], [190, 36], [208, 74]]), ligne([[128, 36], [150, 74], [92, 74]]), ligne([[150, 74], [190, 36]]), ligne([[116, 28], [140, 28]]), ligne([[190, 36], [184, 20], [200, 18]])];
  const gestes = []; // une action souris par pas
  traits.forEach(t => { t.forEach(([x, y], i) => gestes.push({ x: bx.x + x * K, y: bx.y + y * K, t: i === 0 ? 'down' : (i === t.length - 1 ? 'up' : 'move') })); });
  console.log('gestes', gestes.length);
  const DEB = 14, PAR = Math.ceil(gestes.length / 68); let gi = 0; const actsC = {};
  for (let f = DEB; gi < gestes.length; f++) { const lot = gestes.slice(gi, gi + PAR); gi += PAR;
    actsC[f] = async () => { let r = null; for (const g of lot) { await p.mouse.move(g.x, g.y); if (g.t === 'down') { await p.mouse.down(); r = { x: g.x - tb.x, y: g.y - tb.y, inside: true, trait: true }; } if (g.t === 'up') await p.mouse.up(); } return r; }; }
  await rec('C', 100, actsC);
  console.log('après dessin:', (await telText()).replace(/\n+/g, ' | ').slice(-200));
  (await click('Ajouter ce souhait')) || (await click('C’est bon')); await ff(700);
  await click('Relire ma lettre'); await ff(2600); await cale();
  console.log('lettre:', (await telText()).replace(/\n+/g, ' | ').slice(0, 400));
  // D : la lettre avec le dessin, « Envoyer au pôle Nord »
  await rec('D', 100, { 34: () => click('Envoyer au pôle Nord') });
  // E : « Avancer au 24 décembre, 21 h », le traîneau décolle
  await rec('E', 170, { 16: () => click('Avancer au 24') });
  // A : le traîneau arrive chez Léo (la fin du vol, montrée en premier)
  await until(tx => /00:05/.test(tx), 20000, 50);
  await rec('A', 120);
  console.log('fin:', (await telText()).slice(0, 300).replace(/\n+/g, ' | '));
  fs.writeFileSync(OUT + '/taps.json', JSON.stringify(taps, null, 1));
  await b.close();
})();
