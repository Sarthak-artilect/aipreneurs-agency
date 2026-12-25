// Capture Seven Stamps frames on the product page: node clients/onlywhatsneeded/audit/stamps-frames.mjs <outDir>
// Desktop 1440: scroll through the 150 vh pin; phone 390: scroll the rows under the sticky line; plus reduced motion.
import { build, preview } from 'vite';
import path from 'node:path';
import { launchBrowser } from '../../../engine/tools/launch.js';
const [out] = process.argv.slice(2);
const root = path.resolve('clients/onlywhatsneeded/preview');
if (!process.env.NOBUILD) await build({ root, configFile: path.join(root, 'vite.config.js'), logLevel: 'warn' });
const server = await preview({ root, configFile: path.join(root, 'vite.config.js'), preview: { port: 4357, strictPort: false } });
const base = server.resolvedUrls.local[0].replace(/\/$/, '');
const browser = await launchBrowser();
for (const [label, vp, rm] of [['1440', { width: 1440, height: 900 }, 'no-preference'], ['390', { width: 390, height: 844 }, 'no-preference'], ['390rm', { width: 390, height: 844 }, 'reduce']]) {
  const phone = label.startsWith('390');
  const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 1, isMobile: phone, hasTouch: phone, reducedMotion: rm });
  const page = await ctx.newPage();
  page.on('console', (m) => { if (m.type() === 'error') console.log(label, 'console', m.text()); });
  page.on('pageerror', (e) => console.log(label, 'pageerror', e.message));
  await page.goto(`${base}/products/whey-protein-2/`, { waitUntil: 'load' }); await page.waitForTimeout(2500);
  const top = await page.evaluate(() => { const s = document.querySelector('[data-stamps]'); return Math.round(s.getBoundingClientRect().top + scrollY); });
  const steps = phone ? [-500, -200, 100, 300, 500, 700, 1000] : [0, 150, 350, 550, 750, 950, 1350];
  for (const [i, d] of steps.entries()) {
    // step in small increments so scroll-linked triggers see every position
    const target = Math.max(0, top + d);
    await page.evaluate(async (t) => { const y0 = scrollY; const n = 12; for (let k = 1; k <= n; k++) { scrollTo(0, y0 + ((t - y0) * k) / n); await new Promise((r) => setTimeout(r, 40)); } }, target);
    await page.waitForTimeout(900);
    const st = await page.evaluate(() => ({ c: document.querySelector('[data-stamp-counter]')?.innerText.replace(/\s/g, ''), p: document.querySelectorAll('[data-stamp-row].is-pressed').length, cls: document.querySelector('[data-stamps]').className }));
    console.log(label, i, d, JSON.stringify(st));
    await page.screenshot({ path: `${out}/stamps-${label}-${i}.png` });
    if (rm === 'reduce') break;
  }
  await ctx.close();
}
await browser.close(); await server.close(); process.exit(0);
