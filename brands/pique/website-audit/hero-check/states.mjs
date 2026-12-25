// Section state shots for review: chapters played, waitlist submitted, features, plans, reduced-motion hero.
// Usage (repo root): node clients/pique/audit/hero-check/states.mjs <outDir>
import { preview } from 'vite';
import path from 'node:path';
import { launchBrowser } from '../../../../engine/tools/launch.js';
const out = process.argv[2];
const root = path.resolve('clients/pique/preview');
const server = await preview({ root, configFile: path.join(root, 'vite.config.js'), preview: { port: 4392, strictPort: false } });
const url = server.resolvedUrls.local[0];
const browser = await launchBrowser();
for (const [label, vp, mob] of [['desk', { width: 1440, height: 900 }, false], ['phone', { width: 390, height: 844 }, true]]) {
  const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 1, isMobile: mob, hasTouch: mob });
  const page = await ctx.newPage(); const errs = []; page.on('pageerror', (e) => errs.push(e.message));
  await page.goto(url, { waitUntil: 'load' }); await page.waitForTimeout(500);
  for (const n of [1, 2, 3]) {
    await page.locator(`#chp-${n}`).scrollIntoViewIfNeeded(); await page.waitForTimeout(300);
    await page.screenshot({ path: `${out}/${label}-ch${n}-before.png` });
    await page.locator(`#chp-${n} .chp__target`).click(); await page.waitForTimeout(2200);
    await page.screenshot({ path: `${out}/${label}-ch${n}-after.png` });
  }
  for (const s of ['#features', '#plans']) { await page.locator(s).scrollIntoViewIfNeeded(); await page.waitForTimeout(1500); await page.screenshot({ path: `${out}/${label}-${s.slice(1)}.png` }); }
  await page.locator('#waitlist').scrollIntoViewIfNeeded(); await page.evaluate(() => document.querySelector('#waitlist').scrollIntoView({ block: 'center' })); await page.waitForTimeout(1600);
  await page.fill('#wl-email', 'riya.sharma@example.com'); await page.click('.wl__submit'); await page.waitForTimeout(2000);
  await page.screenshot({ path: `${out}/${label}-waitlist-joined.png` });
  console.log(label, errs.length ? errs : 'no errors');
  await ctx.close();
}
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, reducedMotion: 'reduce' });
const p = await ctx.newPage(); await p.goto(url, { waitUntil: 'load' }); await p.waitForTimeout(800); await p.screenshot({ path: `${out}/phone-rm-hero.png` });
const ctx2 = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
const p2 = await ctx2.newPage(); await p2.goto(url, { waitUntil: 'load' }); await p2.waitForTimeout(800); await p2.screenshot({ path: `${out}/desk-rm-hero.png` });
await browser.close(); await server.close();
