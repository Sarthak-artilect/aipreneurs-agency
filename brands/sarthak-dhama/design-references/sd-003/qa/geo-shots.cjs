// Diagnostic-mode screenshots: the geometry overlay at each size, plus a zoomed look at each screen/frame group.
const { chromium } = require('playwright');
const URL = (process.env.URL || 'http://127.0.0.1:4532/') + '?geo=1';
const out = process.env.OUT || '.';
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  for (const [w, h] of [[1920, 1080], [1280, 720], [390, 844]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: w < 800 ? 2 : 1, isMobile: w < 800, hasTouch: w < 800 });
    const page = await ctx.newPage(); await page.goto(URL, { waitUntil: 'load' }); await page.waitForTimeout(1800);
    await page.screenshot({ path: `${out}/geo-${w}x${h}.jpg`, quality: 85 });
    if (w === 1920) for (const [id, fit, name] of [['monitor', .9, 'monitor'], ['frames', .9, 'frames'], ['frame4', .8, 'frame4'], ['tv', .9, 'tv'], ['laptop', .9, 'laptop'], ['pegboard', .9, 'pegboard']]) {
      await page.evaluate(([id, fit]) => window.__sd.frame(id, fit), [id, fit]); await page.waitForTimeout(500);
      await page.screenshot({ path: `${out}/geo-zoom-${name}.jpg`, quality: 85 });
    }
    await ctx.close();
  }
  await Promise.race([browser.close(), new Promise((r) => setTimeout(r, 3000))]); process.exit(0);
})();
