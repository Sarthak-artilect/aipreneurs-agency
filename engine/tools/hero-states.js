// Viewport shots of a page at several scroll positions (to judge scroll-driven moments).
// Usage: node engine/tools/hero-states.js <url> <outPrefix> [fractionsOfFirstSection...]
import { launchBrowser } from './launch.js';
const [url, out, ...fr] = process.argv.slice(2);
const steps = fr.length ? fr.map(Number) : [0, 0.5, 1];
const browser = await launchBrowser();
for (const [label, vp] of [['desktop', { width: 1440, height: 900 }], ['mobile', { width: 390, height: 844 }]]) {
  const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 1, isMobile: label === 'mobile' });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'load' }); await page.waitForTimeout(2200);
  const run = await page.evaluate(() => { const h = document.querySelector('[data-unfold], section.hero, main section:not([hidden])') || document.querySelector('section'); return h ? h.offsetHeight - innerHeight : innerHeight; });
  for (const f of steps) {
    await page.evaluate((y) => window.scrollTo(0, y), Math.round(run * f)); await page.waitForTimeout(1300);
    await page.screenshot({ path: `${out}-${label}-${Math.round(f * 100)}.png` });
  }
  await ctx.close();
}
await browser.close();
console.log('done');
