// Opening view at every required size, plus enlarged crops of the character, the screens and the frames (desktop).
const { chromium } = require('playwright');
const URL = process.env.URL || 'http://127.0.0.1:4531/';
const out = process.env.OUT || '.';
const sizes = [[1920, 1080], [1440, 900], [1280, 720], [768, 1024], [390, 844], [320, 568]];
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  for (const [w, h] of sizes) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: w < 800 ? 2 : 1, isMobile: w < 800, hasTouch: w < 800 });
    const page = await ctx.newPage();
    await page.goto(URL, { waitUntil: 'load' }); await page.waitForTimeout(2600);
    await page.screenshot({ path: `${out}/open-${w}x${h}.jpg`, quality: 80 });
    await ctx.close();
  }
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  await page.goto(URL, { waitUntil: 'load' }); await page.waitForTimeout(2000);
  const zoomTo = async (id, fit) => { await page.evaluate(([id, fit]) => window.__sd?.frame(id, fit), [id, fit]); await page.waitForTimeout(900); };
  for (const [id, fit, name] of [['me', .9, 'character'], ['monitor', .95, 'monitor'], ['laptop', .95, 'laptop'], ['frames', .95, 'frames'], ['tv', .95, 'tv'], ['pegboard', .95, 'pegboard'], ['mug', .6, 'mug']]) {
    await zoomTo(id, fit); await page.screenshot({ path: `${out}/zoom-${name}.jpg`, quality: 85 });
  }
  await Promise.race([browser.close(), new Promise((r) => setTimeout(r, 3000))]);
  process.exit(0);
})().catch((e) => { console.error(e); process.exit(1); });
