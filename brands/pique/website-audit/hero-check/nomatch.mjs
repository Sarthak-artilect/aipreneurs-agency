import { preview } from 'vite';
import path from 'node:path';
import { launchBrowser } from '../../../../engine/tools/launch.js';
const root = path.resolve('clients/pique/preview');
const server = await preview({ root, configFile: path.join(root, 'vite.config.js'), preview: { port: 4393, strictPort: false } });
const url = server.resolvedUrls.local[0];
const browser = await launchBrowser();
const out = 'clients/pique/audit/hero-check/r3';
for (const [label, vp, mob] of [['desk', { width: 1440, height: 900 }, false], ['phone', { width: 390, height: 844 }, true]]) {
  const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 1, isMobile: mob, hasTouch: mob });
  const page = await ctx.newPage(); await page.goto(url, { waitUntil: 'load' }); await page.waitForTimeout(300);
  await page.fill('#hw-input', 'XYZ'); await page.waitForTimeout(400);
  await page.screenshot({ path: `${out}/${label}-nomatch.png` });
  const r = await page.evaluate(() => { const b = document.querySelector('.hw__join').getBoundingClientRect(); return [b.top, b.bottom, document.querySelector('.hw__help').textContent]; });
  console.log(label, r);
  // timing: first toast landing after a chip click
  await page.fill('#hw-input', ''); await page.waitForTimeout(300);
  const t = await page.evaluate(() => new Promise((res) => { const t0 = performance.now(); document.querySelector('.hw__chip[data-kw="guide"]').click();
    const iv = setInterval(() => { if (document.querySelector('.hw__k').textContent !== '0') { clearInterval(iv); res(Math.round(performance.now() - t0)); } }, 10); setTimeout(() => res('timeout'), 4000); }));
  console.log(label, 'first landing ms', t);
  await ctx.close();
}
await browser.close(); await server.close();
