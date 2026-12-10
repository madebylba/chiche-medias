const { chromium } = require('playwright'); const path=require('path');
(async()=>{ const ids=process.argv.slice(3); const out=process.argv[2]; const b=await chromium.launch();
 for(const id of ids){ const story=/^s/.test(id); const p=await b.newPage({viewport:{width:1080,height:story?1920:1350},deviceScaleFactor:1});
  p.on('console',m=>{ if(m.type()==='error') console.log(id,'ERR',m.text()); }); p.on('pageerror',e=>console.log(id,'PAGEERR',e.message));
  await p.goto('http://127.0.0.1:8766/page.html?v='+id); await p.waitForFunction('window.__pret===true',null,{timeout:30000});
  await p.locator('#cadre').screenshot({path:path.join(out,id+'.png')}); await p.close(); }
 await b.close(); })();
