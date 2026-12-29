// Frames of the console boot and the sequence on the TV, plus a home shot: URL= OUT= [PHONE=1]
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const URL_ = process.env.URL || 'http://localhost:4179/', OUT = process.env.OUT || '/tmp/boot', PHONE = !!process.env.PHONE;
fs.mkdirSync(OUT, { recursive: true });
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true });
  const ctx = await b.newContext(PHONE ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true } : { viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 1 });
  const p = await ctx.newPage(); await p.goto(URL_, { waitUntil: 'load' }); await p.waitForTimeout(1200);
  await p.screenshot({ path: path.join(OUT, 'home.jpg'), quality: 85 });
  await p.evaluate(() => window.__sd.frame('ps5', 0.5)); await p.waitForTimeout(600); await p.screenshot({ path: path.join(OUT, 'ps5-close.jpg'), quality: 88 });
  await p.evaluate(() => window.__sd.lights(true)); await p.waitForTimeout(1500); await p.screenshot({ path: path.join(OUT, 'ps5-close-dark.jpg'), quality: 88 });
  await p.evaluate(() => window.__sd.lights(false)); await p.evaluate(() => window.__sd.home()); await p.waitForTimeout(800);
  const t0 = Date.now(); await p.evaluate(() => document.querySelector('#doors .door.ps5').click());
  for (const ms of [500, 1000, 1500, 2000, 2400, 3200, 6000, 10000, 14000, 17000]) { await p.waitForTimeout(Math.max(0, ms - (Date.now() - t0))); await p.screenshot({ path: path.join(OUT, `tv-${String(ms).padStart(5, '0')}.jpg`), quality: 85 }); }
  await Promise.race([b.close(), new Promise((r) => setTimeout(r, 3000))]); process.exit(0);
})().catch((e) => { console.error(e); process.exit(1); });
