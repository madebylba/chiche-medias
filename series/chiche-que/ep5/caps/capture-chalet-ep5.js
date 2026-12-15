// Captures réelles de la démo du Chalet des secrets (copie sans prix, chiche-agence outils/demo-video/demos/chalet.html) pour l'ép. 5
const { chromium } = require('playwright'); const fs=require('fs');
const KIT=process.env.KIT||'/tmp/kit/outils/demo-video'; const OUT=process.argv[2]||'caps';
(async () => {
  fs.mkdirSync(OUT,{recursive:true});
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 }); await require(KIT + '/lib').routes(ctx);
  const p = await ctx.newPage(); await p.clock.install(); await p.goto('file://' + KIT + '/demos/chalet.html'); await p.clock.runFor(1000);
  const click = (txt) => p.evaluate((txt) => { const bt = [...document.querySelectorAll('button')].filter(e => e.offsetParent && !e.disabled && e.innerText.includes(txt))[0]; if (!bt) return false; bt.click(); return true; }, txt);
  const avance = async()=>{ await p.clock.runFor(300); await p.clock.fastForward(2500); await p.clock.runFor(300); };
  let H=673; const taps={};
  const ecran = async(nom)=>{ const el=p.locator('#mobile'); await el.scrollIntoViewIfNeeded(); const r=await el.boundingBox(); await el.screenshot({path:`${OUT}/brut-${nom}.png`}); return r; };
  const tele = async(nom)=>{ await p.locator('.tele-cadre').screenshot({path:`${OUT}/tele-${nom}.png`}); };
  let r0; for(let essai=0;essai<15;essai++){ if(essai){ await p.goto('file://' + KIT + '/demos/chalet.html'); await p.clock.runFor(1000); }
  await p.locator('input[type=text], input:not([type])').first().fill('Léa', { force: true });
  await p.evaluate(() => { const l = [...document.querySelectorAll('label')].find(e => e.innerText.trim() === 'Elle'); l && l.click(); });
  await p.clock.runFor(400);
  H=Math.round((await p.locator("#mobile").boundingBox()).width*760/440); r0=await ecran('accueil'); const bb=await p.locator('#demarrer').boundingBox();
  taps.recevoir={x:(bb.x+bb.width/2-r0.x)/r0.width, y:(bb.y+bb.height/2-r0.y)/H}; await tele('accueil');
  console.log('recevoir', await click('Recevoir mon personnage')); await avance();
  const txm=await p.evaluate(()=>document.querySelector('#mobile').innerText); const role=(txm.match(/Ce soir, tu es [^.]*/)||[''])[0];
  console.log('essai',essai,role); if(/TOI SEUL|coupable|complice|pris le cadeau|prendre le cadeau/i.test(txm)) continue; break; }
  await ecran('perso'); await tele('gaspard');
  console.log('entree', await click("Servir l'entrée")); await avance();
  console.log('vote', await click('Lancer le vote de soupçon')); await avance(); await ecran('vote'); await tele('vote');
  const tx = await p.evaluate(() => document.body.innerText);
  console.log(/\d\s?€|€\s?\d|\d\s?euros?\b/i.test(tx) ? 'ATTENTION PRIX' : 'aucun prix');
  fs.writeFileSync(`${OUT}/taps.json`, JSON.stringify(taps)); console.log(JSON.stringify(taps), r0.width);
  await b.close();
})();
