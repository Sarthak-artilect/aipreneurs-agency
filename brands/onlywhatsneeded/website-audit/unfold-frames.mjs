// Capture Unfold frames: node clients/onlywhatsneeded/audit/unfold-frames.mjs <outDir> [fractions...]
import { build, preview } from 'vite';
import path from 'node:path';
import { launchBrowser } from '../../../engine/tools/launch.js';
const [out, ...fr] = process.argv.slice(2);
const steps = fr.length ? fr.map(Number) : [0, 0.15, 0.25, 0.5, 0.75, 0.82, 0.9, 1];
const root = path.resolve('clients/onlywhatsneeded/preview');
if (!process.env.NOBUILD) await build({ root, configFile: path.join(root, 'vite.config.js'), logLevel: 'warn' });
const server = await preview({ root, configFile: path.join(root, 'vite.config.js'), preview: { port: 4327, strictPort: false } });
const base = server.resolvedUrls.local[0];
const browser = await launchBrowser();
for (const [label, vp] of [['1440', { width: 1440, height: 900 }], ['390', { width: 390, height: 844 }]]) {
  const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: label === '390' ? 2 : 1, isMobile: label === '390', hasTouch: label === '390' });
  const page = await ctx.newPage();
  await page.goto(base, { waitUntil: 'load' }); await page.waitForTimeout(2500);
  const run = await page.evaluate(() => { const h = document.querySelector('section.hero[data-unfold]'); return { top: h.getBoundingClientRect().top + scrollY, len: h.offsetHeight - innerHeight }; });
  for (const f of steps) {
    await page.evaluate((y) => window.scrollTo(0, y), Math.max(0, Math.round(run.top + run.len * f))); await page.waitForTimeout(1400);
    await page.screenshot({ path: `${out}/unfold-${label}-${String(Math.round(f * 100)).padStart(3, '0')}.png` });
  }
  await ctx.close();
}
await browser.close(); await server.close(); process.exit(0);
