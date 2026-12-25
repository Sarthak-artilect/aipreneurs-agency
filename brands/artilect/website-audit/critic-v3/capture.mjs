// Critic captures: real wheel, film live, mid-scroll frames (no settling) plus settled. node capture.mjs
import { chromium } from 'playwright';
import path from 'node:path';
import fs from 'node:fs';
const here = path.dirname(new URL(import.meta.url).pathname);
const browser = await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch());
for (const [w,h] of [[1440,900],[1920,1080],[390,844]]) {
  const phone = w<768, tag=`${w}x${h}`, dir=path.join(here,tag); fs.mkdirSync(dir,{recursive:true});
  const ctx = await browser.newContext({viewport:{width:w,height:h},deviceScaleFactor:1,hasTouch:phone,
    userAgent: phone?'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1':undefined});
  const page = await ctx.newPage(); const errs=[];
  page.on('pageerror',e=>errs.push(e.message));
  await page.goto('http://localhost:4380/',{waitUntil:'load'});
  await page.waitForTimeout(3500);
  const m = await page.evaluate(()=>({H:document.documentElement.scrollHeight,sw:document.documentElement.scrollWidth,
    secs:[...document.querySelectorAll('main > *, section')].slice(0,14).map(e=>[e.id||e.className.toString().slice(0,24),Math.round(e.getBoundingClientRect().top+scrollY),Math.round(e.offsetHeight)]),
    firstText:document.querySelector('.doors-stage')?.innerText?.slice(0,300), font:getComputedStyle(document.querySelector('h1')).fontFamily}));
  console.log(tag,JSON.stringify(m));
  await page.screenshot({path:path.join(dir,'00-first.jpg'),type:'jpeg',quality:80});
  await page.mouse.move(w/2,h/2);
  let i=1, y=0;
  const step = Math.round(h*(phone?.26:.28));
  for (;;) {
    await page.mouse.wheel(0,step);
    await page.waitForTimeout(110);
    const s=await page.evaluate(()=>scrollY);
    await page.screenshot({path:path.join(dir,`${String(i).padStart(3,'0')}-y${Math.round(s)}.jpg`),type:'jpeg',quality:72});
    i++;
    if (s>=m.H-h-10 || i>90) break;
  }
  console.log(tag,'frames',i,'errors',errs.slice(0,5));
  await ctx.close();
}
await browser.close();
