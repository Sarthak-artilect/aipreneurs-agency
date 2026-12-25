// Records a slow scroll through the whole home page (phone 390×844 and desktop 1440×900) for the owner review:
// 7 s on the hero (one autoplay cycle), then a steady scroll with short dwells so each section's moment plays.
// Usage (from the repo root, after `npm run build -- pique`): node clients/pique/audit/v3-page/scroll-video.mjs
// Writes phone-scroll.webm / desktop-scroll.webm next to this file (not committed).
import fs from 'node:fs';
import path from 'node:path';
import { launchBrowser } from '../../../../engine/tools/launch.js';

const here = path.dirname(new URL(import.meta.url).pathname);
const root = path.resolve(here, '../../preview');
const { preview } = await import('vite');
const server = await preview({ root, configFile: path.join(root, 'vite.config.js'), preview: { port: 4395, strictPort: false } });
const url = server.resolvedUrls.local[0];
const browser = await launchBrowser();

const VIEWS = {
  phone: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, recordVideo: { dir: here, size: { width: 390, height: 844 } },
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1' },
  desktop: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, recordVideo: { dir: here, size: { width: 1440, height: 900 } } },
};

for (const view of Object.keys(VIEWS)) {
  const ctx = await browser.newContext(VIEWS[view]);
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'load' });
  await page.waitForTimeout(7000);
  const total = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  const vh = VIEWS[view].viewport.height;
  // Scroll ~0.55 screens at a time, easing between stops, with a 1.6 s dwell so in-view moments can play.
  for (let y = 0; y < total; ) {
    const next = Math.min(total, y + Math.round(vh * 0.55));
    await page.evaluate(([a, b]) => new Promise((done) => {
      const t0 = performance.now(), d = 700;
      const step = (t) => { const k = Math.min(1, (t - t0) / d); const e = 1 - Math.pow(1 - k, 3); scrollTo(0, a + (b - a) * e); k < 1 ? requestAnimationFrame(step) : done(); };
      requestAnimationFrame(step);
    }), [y, next]);
    y = next;
    await page.waitForTimeout(1600);
  }
  await page.waitForTimeout(1500);
  const video = page.video();
  await ctx.close();
  fs.renameSync(await video.path(), path.join(here, `${view}-scroll.webm`));
  console.log(view, 'done', total, 'px');
}
await browser.close();
await server.close();
