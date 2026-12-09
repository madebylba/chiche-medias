const { chromium } = require('playwright');
(async()=>{ const [page_,nom,...ts]=process.argv.slice(2);
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const p=await b.newPage({viewport:{width:1080,height:1920}}); p.on('pageerror',e=>console.log('ERR',e.message)); p.on('console',m=>{if(m.type()==='error')console.log('CONSOLE',m.text())});
 await p.goto('http://127.0.0.1:8765/'+page_); await p.waitForFunction(()=>window.pret,null,{timeout:120000});
 for(const t of ts){ await p.evaluate(async t=>{await window.renderFrame(t)}, +t); await p.screenshot({path:`/tmp/ap_${nom}_${t}.png`}); }
 await b.close(); })();
