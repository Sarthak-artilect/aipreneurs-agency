// Acceptance checks that a screenshot cannot show (DESIGN-DIRECTION §4 Acceptance).
import { launchBrowser } from '../../../engine/tools/launch.js';
const URL_ = 'http://localhost:3460/';
const browser = await launchBrowser();
const log = (k, v) => console.log(k.padEnd(34), typeof v === 'string' ? v : JSON.stringify(v));
const phone = { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 3 };

// 1. No JS
{
  const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const p = await ctx.newPage(); await p.goto(URL_);
  const links = await p.$$eval('#as-built a', (a) => a.map((x) => x.getAttribute('href')));
  log('no-JS stage hrefs', links);
  log('no-JS text present', await p.$eval('#as-built', (e) => ['A drawing is only a promise', 'Interior Design', 'Project Management', 'Sustainability', 'One studio.'].every((t) => e.innerText.includes(t))));
  const shot = await p.$$eval('h1,h2,h3,p,li,a', (els) => els.filter((e) => { let n = e, o = 1; while (n && n.nodeType === 1) { o *= +getComputedStyle(n).opacity; n = n.parentElement; } return o < 0.05 && e.getBoundingClientRect().height > 0; }).map((e) => e.closest('section,footer')?.id + ':' + e.tagName + ':' + e.textContent.slice(0, 30)));
  log('no-JS hidden elements', shot.length + ' ' + JSON.stringify(shot.slice(0, 8)));
  await ctx.close();
}
// 2. Save-Data and landscape
{
  const ctx = await browser.newContext(phone);
  await ctx.addInitScript(() => Object.defineProperty(navigator, 'connection', { value: { saveData: true } }));
  const p = await ctx.newPage(); await p.goto(URL_); await p.waitForTimeout(1500);
  log('save-data: live / sticky', await p.evaluate(() => [document.documentElement.classList.contains('asb-live'), getComputedStyle(document.querySelector('.asb-stage')).position]));
  await ctx.close();
  const c2 = await browser.newContext({ viewport: { width: 844, height: 390 }, isMobile: true, hasTouch: true });
  const q = await c2.newPage(); await q.goto(URL_); await q.waitForTimeout(1500);
  log('landscape: live / overflow', await q.evaluate(() => [document.documentElement.classList.contains('asb-live'), document.documentElement.scrollWidth - innerWidth]));
  await c2.close();
}
// Network budget on phone at 3x, then keyboard
{
  const ctx = await browser.newContext(phone);
  const p = await ctx.newPage();
  const res = [];
  p.on('response', async (r) => { const u = r.url(); if (/_next\/image|\.mp4|\.webm/.test(u)) { const b = await r.body().catch(() => Buffer.alloc(0)); res.push([decodeURIComponent(u.split('url=')[1]?.split('&')[0] || u).split('/').pop(), u.match(/w=(\d+)/)?.[1], Math.round(b.length / 1024), r.headers()['content-type']]); } });
  await p.goto(URL_, { waitUntil: 'load' }); await p.waitForTimeout(3000);
  log('phone load, images', res.length); console.table(res);
  log('stage KB', res.reduce((a, r) => a + r[2], 0));
  log('video requests', res.filter((r) => /mp4|webm/.test(r[0])).length);
  const lcp = await p.evaluate(() => new Promise((ok) => { new PerformanceObserver((l) => { const e = l.getEntries().at(-1); ok({ t: Math.round(e.startTime), el: e.element?.tagName, url: (e.url || '').slice(0, 70) }); }).observe({ type: 'largest-contentful-paint', buffered: true }); setTimeout(() => ok(null), 800); }));
  log('LCP', lcp);
  await ctx.close();
}
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage(); await p.goto(URL_, { waitUntil: 'load' }); await p.waitForTimeout(3000);
  const seen = [];
  await p.evaluate(() => document.querySelector('#as-built a').focus());
  for (let i = 0; i < 14; i++) {
    await p.keyboard.press('Tab'); await p.waitForTimeout(250);
    const r = await p.evaluate(() => { const a = document.activeElement; return { href: a.getAttribute('href'), y: Math.round(scrollY), inStage: !!a.closest('#as-built'), ops: (() => { let n = a, o = 1; while (n && n.nodeType === 1) { o *= +getComputedStyle(n).opacity; n = n.parentElement; } return +o.toFixed(2); })(), pe: getComputedStyle(a).pointerEvents, outline: getComputedStyle(a).outlineStyle }; });
    seen.push(r);
    if (!r.inStage) break;
  }
  console.table(seen);
  await ctx.close();
}
// Leaving / and coming back, by client navigation
{
  const ctx = await browser.newContext(phone);
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  await p.goto(URL_, { waitUntil: 'load' }); await p.waitForTimeout(3000);
  const st = () => p.evaluate(() => ({ path: location.pathname, live: document.documentElement.classList.contains('asb-live'), snap: getComputedStyle(document.documentElement).scrollSnapType, ready: window.__asbReady, h: document.documentElement.scrollHeight }));
  log('on /', await st());
  await p.tap('.asb-service[href="/design-pm"]'); await p.waitForURL('**/design-pm', { timeout: 8000 }); await p.waitForTimeout(2500);
  log('on /design-pm', await st());
  await p.goBack(); await p.waitForTimeout(3000);
  log('back on /', await st());
  await p.evaluate(() => window.scrollTo({ top: 0.52 * 2.3 * document.querySelector('.asb-stage').offsetHeight, behavior: 'instant' })); await p.waitForTimeout(800);
  log('seam after return', await p.evaluate(() => document.querySelector('.asb-seam').style.transform));
  log('errors', errs);
  await ctx.close();
}
await browser.close();
