// C3: the stay page's area word on tile 1 after the card-to-page morph: hidden while it runs, fades in over 200 ms after it ends; instant under reduced motion; a direct visit shows it at once.
import { serve, launchBrowser } from './lib.mjs';
const s = await serve(); const b = await launchBrowser();
let bad = 0;
try {
  for (const [w, h, reduced] of [[390, 844, false], [1440, 900, false], [390, 844, true], [1440, 900, true]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: w < 768, hasTouch: w < 768, deviceScaleFactor: 1, reducedMotion: reduced ? 'reduce' : 'no-preference', timezoneId: 'Asia/Dubai' });
    const page = await ctx.newPage();
    await page.addInitScript(() => { window.__w = []; const rec = (tag) => { const e = document.querySelector('.pdp-gal__word'); if (e) window.__w.push([tag, Math.round(performance.now()), +getComputedStyle(e).opacity, document.documentElement.classList.contains('vt-in')]); };
      addEventListener('pagereveal', (e) => { setTimeout(() => rec('pagereveal'), 0); const v = e.viewTransition; if (v) { window.__vt = true; v.finished.finally(() => { requestAnimationFrame(() => { rec('finished'); let n = 0; const tick = () => { rec('t'); if (++n < 16) setTimeout(tick, 20); }; tick(); }); }); } }); });
    await page.goto(s.base + '/stays/dubai/', { waitUntil: 'networkidle' }); await page.waitForTimeout(1200);
    await page.addStyleTag({ content: '[data-consent]{display:none!important}' });
    await page.evaluate(() => { const c = document.querySelector('[data-card][data-handle$="-5f300"]'); c.scrollIntoView({ block: 'center' }); }); await page.waitForTimeout(400);
    const nav = page.waitForURL((u) => u.pathname.includes('5f300'), { waitUntil: 'commit' });
    await page.evaluate(() => { const a = document.querySelector('[data-card][data-handle$="-5f300"] a'); a.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); a.click(); });
    await nav; await page.waitForLoadState('load'); await page.waitForTimeout(1500);
    const rec = await page.evaluate(() => ({ vt: !!window.__vt, w: window.__w || [], now: +getComputedStyle(document.querySelector('.pdp-gal__word')).opacity, cls: document.documentElement.className }));
    const fin = rec.w.find((x) => x[0] === 'finished'), ts = rec.w.filter((x) => x[0] === 't');
    const first1 = ts.find((x) => x[2] >= 0.99);
    const atReveal = rec.w.find((x) => x[0] === 'pagereveal');
    const ok = reduced ? rec.now === 1 && (!atReveal || atReveal[2] === 1) : rec.vt && atReveal && atReveal[2] === 0 && fin && fin[2] < 0.5 && first1 && first1[1] - fin[1] >= 120 && first1[1] - fin[1] <= 320 && rec.now === 1 && rec.cls.indexOf('vt-in') < 0;
    if (!ok) bad++;
    console.log(`${ok ? 'PASS' : 'FAIL'} ${w}x${h}${reduced ? ' reduced' : ''}: transition ${rec.vt}; opacity at pagereveal ${atReveal?.[2]}; at finish ${fin?.[2]}; reaches 1 ${first1 && fin ? first1[1] - fin[1] : 'n/a'} ms after finish; final ${rec.now}; class left "${rec.cls}"`);
    await ctx.close();
  }
  // a direct visit: no transition, word shown at once
  { const ctx = await b.newContext({ viewport: { width: 390, height: 844 } }); const page = await ctx.newPage();
    await page.goto(s.base + '/properties/1-bedroom-apartment-downtown-dubai-5f300/', { waitUntil: 'load' });
    const o = await page.evaluate(() => [+getComputedStyle(document.querySelector('.pdp-gal__word')).opacity, document.documentElement.classList.contains('vt-in')]);
    if (o[0] !== 1 || o[1]) bad++; console.log(`${o[0] === 1 && !o[1] ? 'PASS' : 'FAIL'} direct visit: opacity ${o[0]}, vt-in ${o[1]}`); await ctx.close(); }
  console.log('FAILS', bad);
} finally { await b.close(); await s.close(); }
