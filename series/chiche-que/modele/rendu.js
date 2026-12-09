// rend toutes les images d'une page puis assemble la vidéo
const { chromium } = require('playwright'); const fs=require('fs'); const {execSync}=require('child_process');
(async()=>{
  const page_=process.argv[2], out=process.argv[3], dir='/tmp/frames_'+out; fs.rmSync(dir,{recursive:true,force:true}); fs.mkdirSync(dir);
  const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
  const p=await b.newPage({viewport:{width:1080,height:1920}});
  p.on('pageerror',e=>console.log('ERR',e.message));
  await p.goto((process.env.BASE||'file:///home/claude/essai/')+page_); await p.waitForFunction(()=>window.pret||(!document.querySelector('script[type=module]')&&window.renderFrame),null,{timeout:120000});
  const n=Math.round((await p.evaluate(()=>window.DUREE_TOTALE||6.5))*30); const t0=Date.now();
  for(let i=0;i<n;i++){ await p.evaluate(async t=>{await window.renderFrame(t)}, i/30); await p.screenshot({path:`${dir}/f${String(i).padStart(4,'0')}.png`}); if(i%30==0) console.log(i, ((Date.now()-t0)/1000).toFixed(1)+'s'); }
  await b.close();
  execSync(`ffmpeg -y -loglevel error -framerate 30 -i ${dir}/f%04d.png -c:v libx264 -pix_fmt yuv420p -crf 18 -movflags +faststart /home/claude/essai/${out}.mp4`);
  console.log('ok');
})();
