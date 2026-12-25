// B16 timing: when the opening starts and ends (performance.now since navigation start), 390x844 and 1440x900, plus a 4x CPU slowdown on the phone.
import { serve, launchBrowser } from './lib.mjs';
const s = await serve(); const b = await launchBrowser();
try {
  for (const [w, h, slow] of [[390, 844, 1], [390, 844, 4], [1440, 900, 1]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: w < 768, hasTouch: w < 768, deviceScaleFactor: 2, timezoneId: 'Asia/Dubai' });
    const page = await ctx.newPage();
    if (slow > 1) { const c = await ctx.newCDPSession(page); await c.send('Emulation.setCPUThrottlingRate', { rate: slow }); }
    await page.addInitScript(() => { window.__t = []; let last = ''; const tick = () => { const c = document.documentElement ? document.documentElement.className : ''; if (c !== last) { last = c; window.__t.push([Math.round(performance.now()), c]); } requestAnimationFrame(tick); }; requestAnimationFrame(tick); });
    await page.goto(s.base + '/stays/dubai/', { waitUntil: 'load' });
    await page.waitForTimeout(3500);
    const t = await page.evaluate(() => window.__t);
    console.log(`${w}x${h} cpu x${slow}:`, JSON.stringify(t));
    await ctx.close();
  }
} finally { await b.close(); await s.close(); }
