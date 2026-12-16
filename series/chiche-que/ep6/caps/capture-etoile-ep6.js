// Captures réelles de la démo « L'étoile du sapin a disparu » (copie sans prix, chiche-agence outils/demo-video/demos/etoile.html) pour l'ép. 6
// Joueuse « Léa », « Elle », « un enfant de 7 à 12 ans » (la démo lui donne la fabricante de jouets, avec sa boule de vérité).
// Usage : node capture-etoile-ep6.js <dossier> ; puis python3 recadre.py <dossier> (écran 440:760, télé 716:520)
const { chromium } = require('playwright'); const fs=require('fs');
const KIT=process.env.KIT||'/tmp/kit/outils/demo-video'; const OUT=process.argv[2]||'.';
(async () => {
  fs.mkdirSync(OUT,{recursive:true});
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 }); await require(KIT + '/lib').routes(ctx);
  const p = await ctx.newPage(); await p.clock.install(); await p.goto('file://' + KIT + '/demos/etoile.html'); await p.clock.fastForward(1000); await p.clock.runFor(50);
  const click = (txt) => p.evaluate((txt) => { const bt = [...document.querySelectorAll('button')].filter(e => e.offsetParent && !e.disabled && e.innerText.includes(txt))[0]; if (!bt) return false; bt.click(); return true; }, txt);
  const avance = async()=>{ await p.clock.fastForward(3000); await p.clock.runFor(100); };
  const ecran = async(nom)=>{ const el=p.locator('#mobile'); await el.scrollIntoViewIfNeeded(); const r=await el.boundingBox(); await el.screenshot({path:`${OUT}/brut-${nom}.png`}); return r; };
  const tele = async(nom)=>{ const el=p.locator('.tele-cadre'); await el.scrollIntoViewIfNeeded(); await el.screenshot({path:`${OUT}/tele-${nom}.png`}); };
  await p.locator('#prenom').fill('Léa', { force: true });
  await p.evaluate(() => { for (const id of ['genre-f','age-enfant']) { const e=document.getElementById(id); e && e.click(); } }); await p.clock.runFor(100);
  const r0=await ecran('accueil'); await tele('accueil'); const bb=await p.locator('#demarrer').boundingBox(); const H=r0.width*760/440;
  const taps={recevoir:{x:(bb.x+bb.width/2-r0.x)/r0.width, y:(bb.y+bb.height/2-r0.y)/H}};
  console.log('recevoir', await click('Recevoir mon personnage')); await avance();
  console.log((await p.evaluate(()=>document.querySelector('#mobile').innerText)).match(/Ce soir, tu es [^.\n]*/)[0]);
  await ecran('perso'); await tele('hulotte');
  console.log('entree', await click("Servir l'entrée")); await avance();
  console.log('grelot', await click('grelot')); await avance(); await ecran('vote'); await tele('vote');
  const tx = await p.evaluate(() => document.body.innerText);
  console.log(/\d\s?€|€\s?\d|\d\s?euros?\b/i.test(tx) ? 'ATTENTION PRIX' : 'aucun prix');
  fs.writeFileSync(`${OUT}/taps.json`, JSON.stringify(taps)); console.log(JSON.stringify(taps), r0.width, H);
  await b.close();
})();
