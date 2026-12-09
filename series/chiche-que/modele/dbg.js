const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const p=await b.newPage({viewport:{width:1080,height:1920}}); const t0=Date.now();
 p.on('console',m=>console.log(((Date.now()-t0)/1000).toFixed(1),'C',m.type(),m.text().slice(0,200))); p.on('pageerror',e=>console.log('ERR',e.message));
 p.on('requestfailed',r=>console.log('FAIL',r.url()));
 await p.goto('http://127.0.0.1:8765/'+process.argv[2]);
 for(let i=0;i<16;i++){ await p.waitForTimeout(5000); const r=await p.evaluate(()=>({pret:!!window.pret, f:document.fonts.status})); console.log(((Date.now()-t0)/1000).toFixed(0), JSON.stringify(r)); if(r.pret) break; }
 await b.close(); })();
