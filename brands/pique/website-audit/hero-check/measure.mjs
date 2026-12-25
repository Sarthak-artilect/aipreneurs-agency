// Hero idle → payoff pixel change (same method as engine/tools/motion-parity.js: 96 px wide downscale, RGB sum > 48).
// Usage (from repo root): node clients/pique/audit/hero-check/measure.mjs <outDir> [auto]
import { preview } from 'vite';
import { launchBrowser } from '../../../../engine/tools/launch.js';
import sharp from 'sharp';
import path from 'node:path';
const out = process.argv[2]; const auto = process.argv[3] === 'auto';
const root = path.resolve('clients/pique/preview');
const server = await preview({ root, configFile: path.join(root, 'vite.config.js'), preview: { port: 4391, strictPort: false } });
const url = server.resolvedUrls.local[0];
const browser = await launchBrowser();
async function diff(a, b) {
  const meta = await sharp(a).metadata(); const w = 96, h = Math.round(96 * meta.height / meta.width);
  const [da, db] = await Promise.all([a, b].map((f) => sharp(f).resize(w, h).removeAlpha().raw().toBuffer()));
  let n = 0; for (let i = 0; i < da.length; i += 3) if (Math.abs(da[i] - db[i]) + Math.abs(da[i + 1] - db[i + 1]) + Math.abs(da[i + 2] - db[i + 2]) > 48) n++;
  return n / (w * h);
}
for (const [label, vp, mob] of [['desk', { width: 1440, height: 900 }, false], ['phone', { width: 390, height: 844 }, true]]) {
  const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 1, isMobile: mob, hasTouch: mob });
  const page = await ctx.newPage();
  const errs = []; page.on('pageerror', (e) => errs.push(e.message));
  await page.goto(url, { waitUntil: 'load' }); await page.waitForTimeout(600);
  const idle = `${out}/${label}-idle.png`; await page.screenshot({ path: idle });
  if (auto) await page.waitForTimeout(4600); else { await page.click('.hw__chip[data-kw="guide"]'); await page.waitForTimeout(2200); }
  const pay = `${out}/${label}-payoff${auto ? '-auto' : ''}.png`; await page.screenshot({ path: pay });
  const info = await page.evaluate(() => {
    const r = (s) => { const e = document.querySelector(s); if (!e) return null; const b = e.getBoundingClientRect(); return [Math.round(b.top), Math.round(b.bottom), Math.round(b.left), Math.round(b.right)]; };
    return { cta: r('.hw__join'), toasts: r('.hw__toasts'), out: r('.hw__out'), wall: r('.hw__wall'), post: r('.hw__post'), overflow: document.documentElement.scrollWidth - innerWidth,
      gathered: document.querySelectorAll('.cmt.is-gathered').length, toastsN: document.querySelectorAll('.hw .tst:not(.is-leaving)').length, count: document.querySelector('.hw__count-live')?.textContent, more: document.querySelector('.hw__more')?.textContent };
  });
  console.log(label, 'pixel change', (100 * await diff(idle, pay)).toFixed(1) + ' %', JSON.stringify(info), errs.length ? 'ERR ' + errs.join(' | ') : '');
  await ctx.close();
}
await browser.close(); await server.close();
