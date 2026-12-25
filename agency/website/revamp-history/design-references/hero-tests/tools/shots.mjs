// Frames of both tests at desktop and phone widths, at set runway positions, into one contact sheet per test.
// node tools/shots.mjs http://localhost:4414 out   (needs the brand repo's playwright; CHROMIUM env overrides the browser)
import { chromium } from 'playwright';
import fs from 'node:fs'; import path from 'node:path';
const [base = 'http://localhost:4414', out = 'out'] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--autoplay-policy=no-user-gesture-required'] });
const STOPS = [0, 0.18, 0.42, 0.56, 0.72, 0.95];
for (const page of ['a-cards', 'b-scene', 'c-sketch']) {
  for (const [name, vp] of [['desk', { width: 1440, height: 900 }], ['phone', { width: 390, height: 844 }]]) {
    const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 1, isMobile: name === 'phone', hasTouch: name === 'phone' });
    const pg = await ctx.newPage();
    await pg.goto(`${base}/${page}.html`, { waitUntil: 'networkidle' });
    await pg.waitForTimeout(2200); // landing
    for (const p of STOPS) {
      await pg.evaluate((p) => { const h = document.getElementById('hero'); scrollTo(0, p * (h.offsetHeight - innerHeight)); }, p);
      await pg.waitForTimeout(1100);
      await pg.screenshot({ path: path.join(out, `${page}-${name}-${String(Math.round(p * 100)).padStart(3, '0')}.png`) });
    }
    await ctx.close();
  }
}
await browser.close();
console.log('done');
