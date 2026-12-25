// Viewport captures with real wheel scrolling (Lenis and the scroll timelines run as for a visitor).
// node clients/artilect/audit/shots-v2.mjs [port] [views: 1440,1920,820,390] [stepRatio] [outDir]
import path from 'node:path';
import fs from 'node:fs';
import { launchBrowser } from '../../../engine/tools/launch.js';

const here = path.dirname(new URL(import.meta.url).pathname);
const [port = '3460', which = '1440,1920,820,390', stepArg = '0.7', outArg = 'after-v2'] = process.argv.slice(2);
const views = {
  1440: { viewport: { width: 1440, height: 900 } },
  1920: { viewport: { width: 1920, height: 1080 } },
  820: { viewport: { width: 820, height: 1100 }, isMobile: true, hasTouch: true },
  390: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
};
const out = path.join(here, outArg);
fs.mkdirSync(out, { recursive: true });
const browser = await launchBrowser();
for (const name of which.split(',')) {
  for (const f of fs.readdirSync(out)) if (f.startsWith(`${name}-`)) fs.rmSync(path.join(out, f));
  const ctx = await browser.newContext(views[name]);
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', (e) => errs.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  await page.goto(`http://localhost:${port}/`, { waitUntil: 'load' });
  await page.waitForTimeout(4500);
  const { width, height: vh } = views[name].viewport;
  await page.mouse.move(width / 2, vh / 2);
  const step = Math.round(vh * +stepArg);
  let i = 0;
  for (;;) {
    const y = await page.evaluate(() => Math.round(scrollY));
    await page.waitForFunction(() => [...document.images].every((im) => { const r = im.getBoundingClientRect(); return r.bottom < 0 || r.top > innerHeight || im.complete; }), null, { timeout: 8000 }).catch(() => {});
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(out, `${name}-${String(i++).padStart(2, '0')}-y${y}.jpg`), type: 'jpeg', quality: 82 });
    if (y + vh >= await page.evaluate(() => document.documentElement.scrollHeight) - 2) break;
    for (let k = 0; k < 6; k++) { await page.mouse.wheel(0, step / 6 / (name === '390' || name === '820' ? 1 : 0.9)); await page.waitForTimeout(40); }
    let last = -1;
    for (let t = 0; t < 40; t++) { await page.waitForTimeout(120); const now = await page.evaluate(() => scrollY); if (now === last) break; last = now; }
  }
  console.log(name, { pageHeight: await page.evaluate(() => document.documentElement.scrollHeight), shots: i, errors: errs.slice(0, 5) });
  await ctx.close();
}
await browser.close();
