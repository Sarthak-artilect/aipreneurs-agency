import { launchBrowser } from '../../../../engine/tools/launch.js'; import sharp from 'sharp';
const UA='Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1';
const b=await launchBrowser();
for (const [n,cfg] of [['1440',{viewport:{width:1440,height:900}}],['390',{viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2,userAgent:UA}]]) {
 const c=await b.newContext(cfg); const p=await c.newPage(); await p.goto('http://localhost:4380/',{waitUntil:'load'}); await p.waitForTimeout(2000);
 const top=await p.evaluate(()=>{const e=document.querySelector('#interior-design');return e.getBoundingClientRect().top+scrollY});
 const vh=cfg.viewport.height; let y=await p.evaluate(()=>scrollY); const target=top-vh*0.6; const files=[];
 await p.mouse.move(cfg.viewport.width/2, vh/2);
 while (y<target) { await p.mouse.wheel(0,400); await p.waitForTimeout(250); y=await p.evaluate(()=>scrollY); }
 for (let k=0;k<12;k++){ const f=`id-${n}-${String(k).padStart(2,'0')}.jpg`; await p.screenshot({path:f,type:'jpeg',quality:75}); files.push(f); await p.mouse.wheel(0,Math.round(vh*0.15)); await p.waitForTimeout(700);}
 const vw=cfg.viewport.width, tw=n==='390'?240:360, th=Math.round(tw*vh/vw);
 const tiles=await Promise.all(files.map(f=>sharp(f).resize(tw,th).toBuffer()));
 await sharp({create:{width:6*(tw+6),height:2*(th+6),channels:3,background:'#888'}}).composite(tiles.map((t,k)=>({input:t,left:(k%6)*(tw+6),top:Math.floor(k/6)*(th+6)}))).jpeg({quality:78}).toFile(`_id-${n}.jpg`);
 await c.close(); }
await b.close();
