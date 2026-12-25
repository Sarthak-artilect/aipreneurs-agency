// Full-page screenshots at desktop 1440, mobile 390 and mobile 390 with reduced motion, after scrolling to trigger lazy content.
// Usage: node engine/tools/shoot.js <outDir> <name>=<url> [<name>=<url> ...] [--viewport-only]
import fs from 'node:fs/promises';
import path from 'node:path';
import { launchBrowser } from './launch.js';
const [outDir, ...rest] = process.argv.slice(2);
const viewportOnly = rest.includes('--viewport-only');
const targets = rest.filter((a) => a.includes('=')).map((a) => { const i = a.indexOf('='); return [a.slice(0, i), a.slice(i + 1)]; });
await fs.mkdir(outDir, { recursive: true });
// Chrome, then Playwright's bundled browser, then a preinstalled Chromium (see launch.js).
const browser = await launchBrowser();
// mobile-reduced: 390 px with prefers-reduced-motion: reduce, so the static fallbacks are checked every round.
const sizes = { desktop: { width: 1440, height: 900 }, mobile: { width: 390, height: 844, isMobile: true, deviceScaleFactor: 2 },
  'mobile-reduced': { width: 390, height: 844, isMobile: true, deviceScaleFactor: 2, reducedMotion: 'reduce' } };
for (const [name, url] of targets) {
  for (const [label, vp] of Object.entries(sizes)) {
    const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, isMobile: !!vp.isMobile, deviceScaleFactor: vp.deviceScaleFactor || 1, reducedMotion: vp.reducedMotion || 'no-preference' });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(String(e.message)));
    await page.goto(url, { waitUntil: 'load', timeout: 45000 }).catch((e) => errors.push('goto: ' + e.message));
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); } window.scrollTo(0, 0); });
    await page.waitForTimeout(1200);
    const file = path.join(outDir, `${name}-${label}.png`);
    // Chrome caps a capture at ~16,384 device px. Long pages fall back to 1x so the footer is not lost.
    const tall = await page.evaluate(() => document.documentElement.scrollHeight);
    if (!viewportOnly && tall * (vp.deviceScaleFactor || 1) > 16000 && (vp.deviceScaleFactor || 1) > 1) {
      await ctx.close();
      const ctx1 = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, isMobile: !!vp.isMobile, deviceScaleFactor: 1, reducedMotion: vp.reducedMotion || 'no-preference' });
      const p1 = await ctx1.newPage();
      await p1.goto(url, { waitUntil: 'load', timeout: 45000 }).catch(() => {});
      await p1.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); } window.scrollTo(0, 0); });
      await p1.waitForTimeout(1200);
      await p1.screenshot({ path: file, fullPage: true });
      const overflow1 = await p1.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
      console.log(JSON.stringify({ file, url, viewport: label, scale: 1, height: tall, horizontal_overflow: overflow1, errors }));
      await ctx1.close();
      continue;
    }
    await page.screenshot({ path: file, fullPage: !viewportOnly });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    console.log(JSON.stringify({ file, url, viewport: label, horizontal_overflow: overflow, errors }));
    await ctx.close();
  }
}
await browser.close();
