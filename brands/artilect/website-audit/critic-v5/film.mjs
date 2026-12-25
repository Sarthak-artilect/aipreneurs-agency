import { launchBrowser } from '../../../../engine/tools/launch.js';
const UA='Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1';
const b = await launchBrowser();
for (const [n,cfg] of [['1440',{viewport:{width:1440,height:900}}],['390',{viewport:{width:390,height:844},isMobile:true,hasTouch:true,userAgent:UA}],['390-reduced',{viewport:{width:390,height:844},isMobile:true,hasTouch:true,userAgent:UA,reducedMotion:'reduce'}]]) {
  const c = await b.newContext(cfg); const p = await c.newPage();
  await p.goto('http://localhost:4380/',{waitUntil:'load'}); await p.waitForTimeout(1500);
  const a = await p.evaluate(()=>{const v=document.querySelector('.film__video');return {t:v.currentTime,paused:v.paused,src:v.currentSrc.split('/').pop(),rs:v.readyState,w:v.videoWidth}});
  await p.waitForTimeout(2500);
  const b2 = await p.evaluate(()=>{const v=document.querySelector('.film__video');return {t:v.currentTime,paused:v.paused}});
  const hidden = await p.evaluate(()=>[...document.querySelectorAll('h1,h2,h3,p,a,img')].filter(e=>{const r=e.getBoundingClientRect();const s=getComputedStyle(e);return r.width>0&&(+s.opacity<0.05||s.visibility==='hidden')}).length);
  if (n==='390-reduced') await p.screenshot({path:'reduced-390.jpg',type:'jpeg',quality:70,fullPage:false});
  console.log(n, a, b2, 'invisible elems:', hidden);
  await c.close();
}
await b.close();
