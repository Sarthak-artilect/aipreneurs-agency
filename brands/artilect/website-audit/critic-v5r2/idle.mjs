import { launchBrowser } from '../../../../engine/tools/launch.js';
import sharp from 'sharp'; import fs from 'node:fs';
const UA='Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1';
const b = await launchBrowser();
const V={'1440x900':{viewport:{width:1440,height:900}},'390x844':{viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2,userAgent:UA},'390-reduced':{viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2,userAgent:UA,reducedMotion:'reduce'}};
for (const [n,cfg] of Object.entries(V)) {
  const c=await b.newContext(cfg); const p=await c.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  const t0=Date.now(); await p.goto('http://localhost:4380/',{waitUntil:'commit'});
  const files=[]; const film=[];
  for (const t of [300,800,1500,2500,3500,5000]) { const w=t-(Date.now()-t0); if(w>0) await p.waitForTimeout(w);
    const f=`idle-${n}-${t}.jpg`; await p.screenshot({path:f,type:'jpeg',quality:75}); files.push(f);
    film.push(await p.evaluate(()=>{const v=document.querySelector('video');return v?{t:+v.currentTime.toFixed(2),paused:v.paused,src:(v.currentSrc||'').split('/').pop(),rs:v.readyState}:null})); }
  const hidden = await p.evaluate(()=>[...document.querySelectorAll('h1,h2,h3,p,a,img')].filter(e=>{const r=e.getBoundingClientRect();const s=getComputedStyle(e);return r.width>0&&(+s.opacity<0.05||s.visibility==='hidden')}).length);
  console.log(n, JSON.stringify(film), 'hidden', hidden, errs);
  const vw=cfg.viewport.width, vh=cfg.viewport.height, tw=300, th=Math.round(tw*vh/vw);
  const tiles=await Promise.all(files.map(f=>sharp(f).resize(tw,th).toBuffer()));
  await sharp({create:{width:6*(tw+6),height:th,channels:3,background:'#888'}}).composite(tiles.map((t,k)=>({input:t,left:k*(tw+6),top:0}))).jpeg({quality:75}).toFile(`_idle-${n}.jpg`);
  await c.close(); }
await b.close();
