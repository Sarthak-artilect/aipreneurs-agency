// v4 Walk-Through: real wheel-scrolled frames per viewport + contact sheets (copied from v3r2/wheel.mjs; finer steps through the walk).
import path from 'node:path'; import fs from 'node:fs'; import sharp from 'sharp';
import { launchBrowser } from '<workspace>/01_Projects/artilect-revamp/engine/tools/launch.js';
const here = '<workspace>/01_Projects/artilect-revamp/clients/artilect/audit/critic-v4r2';
const UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1';
const V = { '1440x900': {viewport:{width:1440,height:900}}, '1920x1080': {viewport:{width:1920,height:1080}},
 '390x844': {viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2,userAgent:UA},
 '390x657': {viewport:{width:390,height:657},isMobile:true,hasTouch:true,deviceScaleFactor:2,userAgent:UA},
 '820x1100': {viewport:{width:820,height:1100},isMobile:true,hasTouch:true,deviceScaleFactor:1,userAgent:UA} };
const only = process.argv[2]; const b = await launchBrowser();
for (const [name,cfg] of Object.entries(V)) { if (only && only!==name) continue;
  const dir = path.join(here,name); fs.rmSync(dir,{recursive:true,force:true}); fs.mkdirSync(dir,{recursive:true});
  const ctx = await b.newContext(cfg); const p = await ctx.newPage(); const errs=[];
  p.on('pageerror',e=>errs.push(e.message));
  await p.goto('http://localhost:4380/',{waitUntil:'load'}); await p.waitForTimeout(2500);
  const H = await p.evaluate(()=>document.documentElement.scrollHeight); const vh=cfg.viewport.height, vw=cfg.viewport.width;
  const ov = await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
  const files=[]; let i=0, y=-1;
  await p.mouse.move(vw/2, vh/2);
  while (i<120) { const f=path.join(dir,String(i).padStart(3,'0')+'.jpg'); await p.screenshot({path:f,type:'jpeg',quality:70}); files.push(f);
    let ny = await p.evaluate(()=>scrollY); if (ny===y && i>0) { await p.evaluate((d)=>scrollBy(0,d), Math.round(vh*0.6)); await p.waitForTimeout(500); ny = await p.evaluate(()=>scrollY); if (ny===y) break; } y=ny; // a wheel over the rail scrolls the rail
    const step = Math.round(vh*(ny < vh*5 ? 0.22 : 0.6)); await p.mouse.wheel(0, step); await p.waitForTimeout(650); i++; }
  console.log(name, {H, pages:(H/vh).toFixed(1), frames:files.length, overflow:ov, errs});
  // sheet
  const tw = 300, cols = 8; const th = Math.round(tw*vh/vw);
  const tiles = await Promise.all(files.map(f=>sharp(f).resize(tw,th).toBuffer()));
  const rows=Math.ceil(tiles.length/cols);
  await sharp({create:{width:cols*(tw+6),height:rows*(th+6),channels:3,background:'#888'}})
   .composite(tiles.map((t,k)=>({input:t,left:(k%cols)*(tw+6),top:Math.floor(k/cols)*(th+6)}))).jpeg({quality:72}).toFile(path.join(here,`_sheet-${name}.jpg`));
  await ctx.close(); }
await b.close();
