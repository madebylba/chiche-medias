// rendu image par image (JPEG) : node scripts/rendu.cjs <url> <dossier> [debut s] [fin s]
// les images gardent leur numéro global (f0000 = 0 s), pour pouvoir rendre une partie seulement
const { chromium } = require('playwright'); const fs=require('fs');
(async()=>{ const [url,dir,deb,fin]=process.argv.slice(2); fs.mkdirSync(dir,{recursive:true});
  const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1080,height:1920}});
  p.on('pageerror',e=>console.log('ERR',e.message));
  await p.goto(url); await p.waitForFunction(()=>window.pret,null,{timeout:120000});
  const n=Math.round((await p.evaluate(()=>window.DUREE_TOTALE))*30);
  const i0=deb?Math.round(+deb*30):0, i1=fin?Math.min(n,Math.round(+fin*30)):n; const t0=Date.now();
  for(let i=i0;i<i1;i++){ await p.evaluate(async t=>{await window.renderFrame(t)}, i/30); await p.screenshot({path:`${dir}/f${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:93}); if(i%150==0) console.log(i,'/',i1, ((Date.now()-t0)/1000).toFixed(0)+'s'); }
  await b.close(); console.log('fini', i1-i0);
})();
