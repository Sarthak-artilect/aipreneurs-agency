// B2: the drawer's Reserve stays in view after the "Choose a rate" alert (5f300, fake clock 29 Nov: no rate picked). Also scrolls the drawer to the top and bottom.
import { serve, launchBrowser, SHOTS } from './lib.mjs';
const s = await serve(); const b = await launchBrowser();
let bad = 0;
try {
  for (const [w, h] of [[390, 844], [390, 664], [375, 553]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true, deviceScaleFactor: 2, timezoneId: 'Asia/Dubai' });
    const page = await ctx.newPage(); await page.clock.install({ time: new Date('2026-11-29T10:00:00+04:00') });
    await page.goto(s.base + '/properties/1-bedroom-apartment-downtown-dubai-5f300/', { waitUntil: 'load' }); await page.clock.resume?.(); await page.waitForTimeout(1500);
    await page.evaluate(() => document.querySelector('[data-reserve-main]').click()); await page.waitForTimeout(900);
    const m = () => page.evaluate(() => { const r = document.querySelector('[data-reserve]').getBoundingClientRect(); const p = document.querySelector('.bag__panel').getBoundingClientRect(); const a = document.querySelector('.bag [role=alert]'); const ar = a?.getBoundingClientRect(); const ft = document.querySelector('.bag__foot').getBoundingClientRect(); const sc = document.querySelector('.bag__scroll').getBoundingClientRect();
      return { reserve: [Math.round(r.top), Math.round(r.bottom)], panel: [Math.round(p.top), Math.round(p.bottom)], inView: r.top >= p.top && r.bottom <= Math.min(innerHeight, p.bottom) + 0.5, alert: a ? [Math.round(ar.top), Math.round(ar.bottom), getComputedStyle(a).color, ar.top >= sc.top && ar.bottom <= ft.top + 0.5] : null, scrollTop: document.querySelector('.bag__scroll').scrollTop }; });
    const open = await m();
    await page.evaluate(() => document.querySelector('[data-reserve]').click()); await page.waitForTimeout(400);
    const after = await m();
    await page.screenshot({ path: `${SHOTS}/drawer-alert-${w}x${h}.png` });
    await page.evaluate(() => { const e = document.querySelector('.bag__scroll'); e.scrollTop = e.scrollHeight; }); await page.waitForTimeout(150);
    const bottom = await m();
    await page.evaluate(() => { document.querySelector('.bag__scroll').scrollTop = 0; }); await page.waitForTimeout(150);
    const top = await m();
    const ok = after.inView && open.inView && bottom.inView && top.inView && after.alert && after.alert[3]; // after = right after the tap: Reserve and the alert both on screen
    if (!ok) bad++;
    console.log(`${ok ? 'PASS' : 'FAIL'} ${w}x${h}`, JSON.stringify({ open, after, bottom, top }));
    await ctx.close();
  }
  console.log('FAILS', bad);
} finally { await b.close(); await s.close(); }
