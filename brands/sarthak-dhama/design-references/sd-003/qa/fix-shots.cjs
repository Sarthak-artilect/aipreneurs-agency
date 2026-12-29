const { chromium } = require('playwright');
const URL = process.env.URL || 'http://127.0.0.1:4532/'; const out = process.env.OUT || '.';
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });
  const shot = async (w, h, name, fn) => { const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: w < 800 ? 2 : 1, isMobile: w < 800, hasTouch: w < 800 }); const page = await ctx.newPage(); await page.goto(URL, { waitUntil: 'load' }); await page.waitForTimeout(2000); if (fn) await fn(page); await page.screenshot({ path: `${out}/${name}.jpg`, quality: 85 }); await ctx.close(); };
  await shot(768, 1024, 'fix-768', async (p) => p.waitForTimeout(8000));
  await shot(390, 844, 'fix-390-glint', async (p) => p.waitForTimeout(1300));
  await shot(390, 844, 'fix-390-glint2', async (p) => p.waitForTimeout(2900));
  await shot(1920, 1080, 'fix-1920-rest', async (p) => p.waitForTimeout(9000));
  await shot(1440, 900, 'fix-tv-rest', async (p) => { await p.evaluate(() => window.__sd.frame('tv', .95)); await p.waitForTimeout(1500); });
  await shot(1440, 900, 'fix-tv-film', async (p) => { await p.$eval('button.door.tv', (b) => b.click()); await p.waitForTimeout(4500); });
  await shot(1440, 900, 'fix-lab-viewer', async (p) => { await p.$eval('button.door.laptop', (b) => b.click()); await p.waitForTimeout(3600); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('Enter'); await p.waitForTimeout(2500); });
  await shot(1440, 900, 'fix-pegboard', async (p) => { await p.evaluate(() => window.__sd.frame('pegboard', .95)); await p.waitForTimeout(1200); });
  await shot(1440, 900, 'fix-wall', async (p) => { await p.evaluate(() => window.__sd.frame('monitor', .6)); await p.waitForTimeout(1200); });
  await shot(1440, 900, 'fix-frames', async (p) => { await p.evaluate(() => window.__sd.frame('frames', .95)); await p.waitForTimeout(1200); });
  await Promise.race([browser.close(), new Promise((r) => setTimeout(r, 3000))]); process.exit(0);
})().catch((e) => { console.error(e); process.exit(1); });
