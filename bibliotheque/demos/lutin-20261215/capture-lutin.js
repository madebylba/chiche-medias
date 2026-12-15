// Capture image par image (horloge simulée) des moments de la démo du Lutin secret. Meringue · studio, 15 déc. 2026.
// Usage : REACT_DIR=<dossier react 18.3.1> DEMO=<…/demos/lutin.html> node capture-lutin.js <dossier des images>   (à lancer à côté du lib.js de l'outil demo-video)
// L'écran du jeu est .tel (358 × 641 px CSS). Les trois vues (client, organisateur, écran partagé) sont dans la même page :
// les étapes de l'organisateur (tirage, indices, devinettes, révélation) se déclenchent dans son onglet, par un aller-retour sans avancer l'horloge.
const { chromium } = require('playwright');
const fs = require('fs');
const OUT = process.argv[2]; fs.mkdirSync(OUT, { recursive: true });
const DEMO = process.env.DEMO || '/tmp/kit/outils/demo-video/demos/lutin.html';
const FPS = 30, DT = 1000 / FPS;
const taps = [], journal = {};
const SEGS = (process.env.SEGS || 'B,C,D,E,F,G').split(',');   // segments à enregistrer en images (les autres sont joués au même pas, sans capture : deux captures en parallèle restent identiques)
// les abonnés de la démo et leur premier indice : on sait qui est le lutin dès le premier indice, pour choisir exprès un mauvais suspect
const src = fs.readFileSync(DEMO, 'utf8');
const dec = s => s.replace(/\\x([0-9A-Fa-f]{2})/g, (_, h) => String.fromCharCode(parseInt(h, 16))).replace(/\\u([0-9A-Fa-f]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16)));
const MEMBRES = [...src.matchAll(/nom:"([^"]+)",soi:"[^"]*",envies:\[[^\]]*\],indices:\["([^"]+)"/g)].map(m => ({ nom: dec(m[1]), indice: dec(m[2]) }));
console.log('abonnés', MEMBRES.map(m => m.nom).join(', '));
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 }); await require('./lib').routes(ctx);
  // tirage reproductible d'une capture à l'autre
  await ctx.addInitScript((graine) => { let s = graine >>> 0; window.__resemer = (n) => { s = n >>> 0; }; Math.random = () => { s = (s + 0x6D2B79F5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }, +(process.env.GRAINE || 20261215));
  const p = await ctx.newPage(); p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.clock.install();
  await p.goto('file://' + DEMO);
  await p.clock.runFor(2500);
  await p.evaluate(() => document.fonts.ready);
  // l'horloge de Playwright continue de tourner après install() : on la fige, seul runFor() fait avancer le jeu (sinon le tirage, 3,9 s, passe en une image)
  await p.clock.pauseAt(new Date((await p.evaluate(() => Date.now())) + 1000));
  const tel = p.locator('.tel');
  const telText = () => p.evaluate(() => document.querySelector('.tel').innerText);
  // seulement ce qui se voit dans l'écran du jeu (la carte « Le petit plus » et son code sont plus bas, hors champ)
  const visible = () => p.evaluate(() => { const t = document.querySelector('.tel'), R = t.getBoundingClientRect(); const w = document.createTreeWalker(t, NodeFilter.SHOW_TEXT); const o = []; let n;
    while ((n = w.nextNode())) { if (!n.nodeValue.trim()) continue; const r = document.createRange(); r.selectNodeContents(n); const q = r.getBoundingClientRect(); if (q.width && q.bottom > R.top + 2 && q.top < R.bottom - 2) o.push(n.nodeValue.trim()); } return o.join(' | '); });
  const cale = () => p.evaluate(() => { const r = document.querySelector('.tel').getBoundingClientRect(); window.scrollTo(0, window.scrollY + r.top - 20); });
  const click = (txt, exact = false) => p.evaluate(([txt, exact]) => {
    const bt = [...document.querySelectorAll('.tel button')].filter(e => e.offsetParent && !e.disabled && (exact ? e.innerText.split('\n').map(s => s.trim()).includes(txt) : e.innerText.includes(txt)))[0];
    if (!bt) return null;
    const t = document.querySelector('.tel').getBoundingClientRect(), r = bt.getBoundingClientRect();
    bt.click();
    return { x: r.x + r.width / 2 - t.x, y: r.y + r.height / 2 - t.y, inside: true, txt: bt.innerText.replace(/\n+/g, ' / ').slice(0, 40) };
  }, [txt, exact]);
  // l'organisateur : son panneau n'existe que dans son onglet. On y va, on appuie, on revient, en laissant un peu de temps simulé à chaque pas
  // (un aller-retour instantané laisse la boule à neige 3D sans son décor au retour). resemer = le tirage part d'une graine fixe : même partie à chaque capture.
  const onglet = (txt) => p.evaluate((txt) => { const bt = [...document.querySelectorAll('.cadre-vues button')].filter(e => e.innerText.includes(txt))[0]; if (!bt) return false; bt.click(); return true; }, txt);
  async function ff(ms) { for (let t = 0; t < ms; t += 100) await p.clock.runFor(100); }
  const orga = async (resemer) => { await onglet('organisateur'); await ff(300);
    const r = await p.evaluate((g) => { const bt = document.querySelector('.lu-orga .cs-maintenant button'); if (!bt || bt.disabled) return null; const t = bt.innerText; if (g) window.__resemer(g); bt.click(); return t; }, resemer || 0);
    await ff(200); await onglet('client'); await ff(400); await cale(); console.log('  organisateur :', r); return r ? { inside: false, txt: r } : null; };
  const INTERDIT = /\d\s?€|€\s?\d|\d\s?euros?\b|%|RUBANSECRET|CODE|réduction|offert|petit plus/i;
  async function rec(name, nFrames, actions = {}) {
    journal[name] = [];
    for (let i = 0; i < nFrames; i++) {
      if (actions[i]) { const r = await actions[i](); if (r && r.inside) taps.push({ seg: name, frame: i, x: r.x, y: r.y, txt: r.txt }); if (!r) console.log('ACTION SANS EFFET', name, i); }
      await p.clock.runFor(DT);
      if (i % 5 === 0 || i === nFrames - 1) { const tx = await visible(); if (INTERDIT.test(tx)) console.log('ATTENTION INTERDIT à l\'écran', name, i, tx.slice(0, 300)); const d = journal[name]; if (!d.length || d[d.length - 1][1] !== tx) { d.push([i, tx]); console.log('  ', name, i, tx.slice(0, 260)); } }
      if (SEGS.includes(name) && (!process.env.TEST || i % 30 === 0 || i === nFrames - 1)) await tel.screenshot({ path: `${OUT}/${name}-${String(i).padStart(4, '0')}.png`, animations: 'allow' });
    }
    console.log('seg', name, nFrames);
  }
  // inscription, liste d'envies
  await p.locator('.tel input').first().fill('Camille', { force: true }); await ff(200);
  await click('Je m’inscris'); await ff(1200); await click('Remplir avec des idées'); await ff(700); await cale();
  await rec('B', 40);                                           // « Avant le tirage · Ta liste d'envies »
  await click('Envoyer ma liste'); await ff(1500);
  if (!(await orga(+(process.env.TIRAGE || 1215)))) throw new Error('bouton de l\'organisateur introuvable');   // Lancer le tirage, graine fixe
  await ff(900); await cale();
  await rec('C', 195, { 15: () => click('Secoue') });           // le tirage à la boule à neige, puis « Tu gâtes en secret … »
  const gate = ((await telText()).match(/Tu gâtes en secret\s+(\S+)/) || [])[1]; console.log('je gâte', gate);
  await click('Mon lutin secret'); await ff(900);
  await rec('D', 20);                                           // « Ses indices arriveront au fil des jours »
  await orga();                                                 // « Passer aux indices » (0,9 s passe pendant l'aller-retour)
  await rec('E', 130);                                          // « Pas encore d'indice… », puis le premier indice arrive (1,8 à 2,5 s après le passage aux indices)
  const tE = await telText(); const lutin = (MEMBRES.find(m => tE.includes(m.indice)) || {}).nom; console.log('mon lutin (d\'après son premier indice) :', lutin);
  if (!lutin) throw new Error('lutin non reconnu');
  await orga(); await ff(1000);                                 // « Passer aux devinettes »
  const suspect = ['Inès', 'Margaux', 'Sofia'].find(n => n !== lutin); console.log('suspect choisi (faux exprès) :', suspect);
  if (process.env.FIN_APRES === 'E') { fs.writeFileSync(OUT + `/taps-${SEGS.join('')}.json`, JSON.stringify(taps, null, 1)); fs.writeFileSync(OUT + `/journal-${SEGS.join('')}.json`, JSON.stringify({ gate, lutin, suspect, journal }, null, 1)); await b.close(); return; }
  await rec('F', 145, { 46: () => click(suspect, true), 76: () => click('Valider mon suspect') });   // 1,5 s pour lire les suspects, le geste, 1 s, « Valider mon suspect »
  if (process.env.FIN_APRES === 'F') { fs.writeFileSync(OUT + `/taps-${SEGS.join('')}.json`, JSON.stringify(taps, null, 1)); fs.writeFileSync(OUT + `/journal-${SEGS.join('')}.json`, JSON.stringify({ gate, lutin, suspect, journal }, null, 1)); await b.close(); return; }
  await orga();                                                 // « Lancer la révélation en direct » : je suis toujours la 8e et dernière révélation
  for (let k = 0; k < 5; k++) await orga();                     // « Lutin suivant » : révélations 2 à 6 ; la 7e se joue seule (5,2 s), la mienne arrive pendant qu'on regarde le téléphone
  let moi = false;
  for (let k = 0; k < 900 && !moi; k++) { if (/Ton lutin secret était/.test(await telText())) { moi = true; break; } await p.clock.runFor(DT); }
  if (!moi) throw new Error('ma révélation n\'est pas arrivée');
  await rec('G', 125);                                          // une révélation dure 5,2 s ; le nom apparaît 0,8 s après le titre
  console.log('fin:', (await visible()).slice(0, 300));
  fs.writeFileSync(OUT + `/taps-${SEGS.join('')}.json`, JSON.stringify(taps, null, 1));
  fs.writeFileSync(OUT + `/journal-${SEGS.join('')}.json`, JSON.stringify({ gate, lutin, suspect, journal }, null, 1));
  await b.close();
})();
