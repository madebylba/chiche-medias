// Capture image par image (horloge simulée) de la démo de L'Horloge de Minuit. Meringue · studio, 18 déc. 2026.
// Usage : REACT_DIR=<dossier react 18.3.1> DEMO=<…/demos/horloge.html> node capture-horloge.js <dossier des images>   (à lancer à côté du lib.js de l'outil demo-video)
// La démo est réglée pour le Black Friday d'une boutique imaginaire (ven. 27 nov. 2026 à 9 h) : l'horloge simulée part de 8 h 59 min 20 s ce jour-là.
// On s'inscrit (la surprise est réservée aux inscrits), on avance jusqu'à l'heure H, puis on envoie de vraies secousses (événements devicemotion) :
// 5 secousses remplissent la jauge « La neige monte », puis la boule s'illumine. hasTouch = pointeur « coarse » : sans lui, la page propose « Ouvrir » au lieu de « Secouez votre téléphone ! ».
// On filme la fenêtre (page remontée en haut à chaque image, sinon la barre collante passe devant la boule) ; ecrans-horloge.py y découpe la boule et le bloc de texte.
// JAMAIS dans le montage : l'étiquette « Black Friday · c'est l'heure » (entre la boule et le titre), l'heure 9 h, l'écran de la surprise (−30 %, code), le panneau « Tournage ».
const { chromium } = require('playwright');
const fs = require('fs');
const OUT = process.argv[2]; fs.mkdirSync(OUT, { recursive: true });
const DEMO = process.env.DEMO || '/tmp/kit/outils/demo-video/demos/horloge.html';
const FPS = 30, DT = 1000 / FPS;
const CLIP = { x: 0, y: 140, width: 390, height: 650 };
const secousses = [], etats = {};
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true }); await require('./lib').routes(ctx);
  await ctx.addInitScript((graine) => { let s = graine >>> 0; Math.random = () => { s = (s + 0x6D2B79F5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }, +(process.env.GRAINE || 20261218));
  const p = await ctx.newPage(); p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.clock.install({ time: new Date('2026-11-27T08:59:20+01:00') });
  await p.goto('file://' + DEMO);
  await p.clock.runFor(1500);
  await p.evaluate(() => document.fonts.ready);
  await p.clock.pauseAt(new Date((await p.evaluate(() => Date.now())) + 500));
  // inscription (adresse d'exemple, rien n'est envoyé : « votre adresse reste sur ce navigateur »)
  await p.locator('.mf-corps input[type=email]').fill('lea@exemple.fr');
  const cb = p.locator('.mf-corps input[type=checkbox]'); if (await cb.count()) await cb.first().check({ force: true });
  await p.clock.runFor(200);
  await p.evaluate(() => { const bt = [...document.querySelectorAll('.mf-corps button')].find(e => e.innerText.includes('inscris')); bt && bt.click(); });
  await p.clock.runFor(600);
  await p.clock.fastForward(36000);      // l'heure H
  await p.clock.runFor(2500);
  const haut = () => p.evaluate(() => window.scrollTo(0, 0));
  const etat = () => p.evaluate(() => { const c = document.querySelector('.mf-corps'); const j = document.querySelector('.hm-jauge i'); return { classe: c.className.replace('mf-corps hm ', ''), h1: (c.querySelector('h1') || {}).innerText || '', chapeau: (c.querySelector('.mf-chapeau') || {}).innerText || '', jauge: j ? j.style.width : '' }; });
  const rects = () => p.evaluate(() => { const r = s => { const e = document.querySelector(s); if (!e) return null; const q = e.getBoundingClientRect(); return [q.x, q.y, q.width, q.height]; };
    return { nom: r('.mf-nom'), inventee: r('.mf-inventee'), boule: r('.hm-boule'), etiquette: r('.mf-corps .etiquette'), h1: r('.mf-corps h1'), chapeau: r('.mf-corps .mf-chapeau'), jauge: r('.hm-jauge'), actions: r('.mf-corps .mf-actions') }; });
  const secoue = () => p.evaluate(() => { const e = new Event('devicemotion'); e.acceleration = { x: 12, y: 9, z: 3 }; window.dispatchEvent(e); return true; });
  // la neige décorative de la page (.ambiance-neige, des points qui tombent sur tout le site) passe devant le petit texte du jeu et y fait de faux signes (« monte; ») :
  // on la masque pour la capture. La neige de la boule (dans la scène 3D) n'est pas touchée.
  await p.addStyleTag({ content: '.ambiance-neige{display:none !important}' });
  console.log('scène 3D', JSON.stringify(await p.evaluate(() => { const c = document.querySelector('.hm-boule canvas'); const q = c.getBoundingClientRect(); return { canvas: [c.width, c.height], css: [q.width, q.height], dpr: devicePixelRatio }; })));
  await haut(); await p.clock.runFor(DT);
  const R = await rects(); console.log('rects', JSON.stringify(R));
  fs.writeFileSync(OUT + '/rects.json', JSON.stringify({ clip: CLIP, ...R }, null, 1));
  async function rec(name, nFrames, actions = {}) {
    etats[name] = []; let dernier = '';
    for (let i = 0; i < nFrames; i++) {
      if (actions[i]) { await actions[i](); secousses.push({ seg: name, frame: i }); }
      await p.clock.runFor(DT); await haut();
      const e = await etat(); etats[name].push(e); const cle = JSON.stringify(e); if (cle !== dernier) { console.log('  ', name, i, cle); dernier = cle; }
      if (!process.env.TEST || i % 15 === 0) await p.screenshot({ path: `${OUT}/${name}-${String(i).padStart(4, '0')}.png`, clip: CLIP, animations: 'allow' });
    }
    console.log('seg', name, nFrames);
  }
  await rec('P', 100);                                                        // la boule calme, « Secouez votre téléphone ! », jauge vide
  await rec('Q', 120, { 8: secoue, 36: secoue, 64: secoue, 92: secoue });     // 4 secousses : la jauge monte à 80 %
  await rec('R', 90);                                                         // la boule presque pleine
  await rec('S', 150, { 20: secoue });                                        // la 5e secousse : la boule s'illumine (le texte devient celui de la surprise : on ne garde alors que la boule)
  fs.writeFileSync(OUT + '/secousses.json', JSON.stringify(secousses, null, 1));
  fs.writeFileSync(OUT + '/etats.json', JSON.stringify(etats));
  await b.close();
})();
