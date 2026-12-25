import { chromium } from 'playwright';
const b = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
for (const vp of [{width:1440,height:900},{width:390,height:844,isMobile:true,hasTouch:true}]) {
  const ctx = await b.newContext({ viewport: vp, isMobile: !!vp.isMobile, hasTouch: !!vp.hasTouch });
  const pg = await ctx.newPage(); const errs=[]; pg.on('pageerror',e=>errs.push(e.message)); pg.on('console',m=>{ if(m.type()==='error') errs.push(m.text()); });
  await pg.goto('http://localhost:4380/', { waitUntil: 'load' }); await pg.waitForTimeout(6000);
  const r = await pg.evaluate(() => { const v=document.querySelector('video'); return { html: document.documentElement.className, hasVideo: !!v, src: v?.currentSrc||v?.src||v?.dataset.src, paused: v?.paused, rs: v?.readyState, t: v?.currentTime, err: v?.error?.code, muted: v?.muted, vis: v?getComputedStyle(v).opacity:null, conn: navigator.connection?.effectiveType }; });
  console.log(JSON.stringify({vp, r, errs: errs.slice(0,3)}));
  await ctx.close();
}
await b.close();
