// Capture Colour Code frames on the collection page: node clients/onlywhatsneeded/audit/ccode-frames.mjs <outDir> [scrollY...]
// Also logs failed requests / 4xx responses and console errors (desktop and mobile).
import { build, preview } from 'vite';
import path from 'node:path';
import { launchBrowser } from '../../../engine/tools/launch.js';
const [out, ...ys] = process.argv.slice(2);
const steps = ys.length ? ys.map(Number) : [0, 120, 240, 360, 480, 700];
const root = path.resolve('clients/onlywhatsneeded/preview');
if (!process.env.NOBUILD) await build({ root, configFile: path.join(root, 'vite.config.js'), logLevel: 'warn' });
const server = await preview({ root, configFile: path.join(root, 'vite.config.js'), preview: { port: 4337, strictPort: false } });
const base = server.resolvedUrls.local[0].replace(/\/$/, '');
const browser = await launchBrowser();
for (const [label, vp] of [['1440', { width: 1440, height: 900 }], ['390', { width: 390, height: 844 }]]) {
  const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 1, isMobile: label === '390', hasTouch: label === '390' });
  const page = await ctx.newPage();
  page.on('response', (r) => { if (r.status() >= 400) console.log(label, 'HTTP', r.status(), r.url()); });
  page.on('requestfailed', (r) => console.log(label, 'FAILED', r.url()));
  page.on('console', (m) => { if (m.type() === 'error') console.log(label, 'console', m.text(), JSON.stringify(m.location())); });
  await page.goto(`${base}/collections/shop-all/`, { waitUntil: 'load' }); await page.waitForTimeout(2000);
  for (const y of steps) {
    await page.evaluate((v) => window.scrollTo(0, v), y); await page.waitForTimeout(1200);
    await page.screenshot({ path: `${out}/ccode-${label}-${String(y).padStart(3, '0')}.png` });
  }
  const ov = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  const first = await page.evaluate(() => { const c = document.querySelector('.scard'); return c ? Math.round(c.getBoundingClientRect().top + scrollY) : null; });
  console.log(label, 'overflow', ov, 'firstCardTop', first);
  await ctx.close();
}
await browser.close(); await server.close(); process.exit(0);
