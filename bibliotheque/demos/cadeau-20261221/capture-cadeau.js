// Capture image par image (horloge simulée) d'une partie du jeu de boutique « Le cadeau parfait » (jeux.playwithchiche.com/cadeau/). Meringue · studio, 21 déc. 2026.
// Usage : node capture-cadeau.js <dossier des images>. 390 × 844 ×2, 30 images/s. Écrit taps.json (positions des tapotements) et signale tout prix, code ou pourcentage à l'écran.
const { chromium } = require('playwright'); const fs=require('fs'); const path=require('path');
const OUT=process.argv[2]||'fr'; fs.mkdirSync(OUT,{recursive:true}); const DT=1000/30; const taps=[]; let idx=0;
(async()=>{ const b=await chromium.launch();
 const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true,isMobile:true,locale:'fr-FR'});
 const p=await c.newPage(); p.on('pageerror',e=>console.log('PAGEERR',e.message));
 await p.clock.install();
 await p.goto('https://jeux.playwithchiche.com/cadeau/?graine=1',{waitUntil:'networkidle'});
 await p.clock.runFor(2500); await p.evaluate(()=>document.fonts.ready);
 await p.clock.pauseAt(new Date((await p.evaluate(()=>Date.now()))+1000));
 const txt=()=>p.evaluate(()=>document.body.innerText);
 const click=(t)=>p.evaluate((t)=>{ const e=[...document.querySelectorAll('button,a')].filter(x=>x.offsetParent&&x.innerText.trim().replace(/\s+/g,' ')===t)[0]; if(!e) return null; const r=e.getBoundingClientRect(); e.click(); return {x:r.x+r.width/2,y:r.y+r.height/2}; },t);
 async function rec(n,actions={}){ for(let i=0;i<n;i++){ if(actions[i]){ const r=await actions[i](); if(r) taps.push({frame:idx,x:r.x,y:r.y}); else console.log('BOUTON INTROUVABLE à',idx); }
   await p.clock.runFor(DT); if(i%15===0){ const t=await txt(); if(/€|%|\bcode\b|\d\s?euros?/i.test(t)) console.log('ATTENTION prix/code/% :',idx,t.replace(/\n+/g,' | ').slice(0,160)); }
   await p.screenshot({path:path.join(OUT,'f'+String(idx).padStart(4,'0')+'.png'),animations:'allow'}); idx++; } }
 await rec(42,{30:()=>click("C'est parti")});
 await rec(34,{22:()=>click('Sous un plaid')});
 await rec(30,{20:()=>click('Un thé brûlant')});
 await rec(30,{20:()=>click('Tout doux')});
 await rec(30,{20:()=>click('Merci')});
 let vu=-1; for(let i=0;i<170;i++){ await rec(1); if(vu<0 && /Ajouter les deux au panier/.test(await txt())) vu=idx; if(vu>0 && idx-vu>=84) break; }
 console.log('images',idx,'résultat vu à',vu,'| fin :',(await txt()).replace(/\n+/g,' | ').slice(0,200));
 fs.writeFileSync(path.join(OUT,'taps.json'),JSON.stringify({taps,resultat:vu,total:idx},null,1)); await b.close(); })();
