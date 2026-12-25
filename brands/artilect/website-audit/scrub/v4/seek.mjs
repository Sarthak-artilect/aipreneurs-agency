// Dock frames at fixed progress (probe seek), 1440 and 390, film frozen at 7 s. node clients/artilect/audit/scrub/v4/seek.mjs
import path from 'node:path'; import fs from 'node:fs';
import { launchBrowser } from '../../../../../engine/tools/launch.js';
const here = path.dirname(new URL(import.meta.url).pathname);
const out = path.join(here, 'seek'); fs.mkdirSync(out, { recursive: true });
const UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1';
const V = { desk: { viewport: { width: 1440, height: 900 } }, phone: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2, userAgent: UA } };
const b = await launchBrowser();
for (const [k, cfg] of Object.entries(V)) {
  const ctx = await b.newContext(cfg); const p = await ctx.newPage();
  await p.goto('http://localhost:4380/?probe=1', { waitUntil: 'load' }); await p.waitForTimeout(2500);
  await p.evaluate(() => window.__walk.freeze(7)); await p.waitForTimeout(400);
  for (const q of [0, 0.1, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 1]) {
    await p.evaluate((q) => window.__walk.seek(q), q); await p.waitForTimeout(150);
    await p.screenshot({ path: path.join(out, `${k}-${String(q * 100).padStart(3, '0')}.jpg`), type: 'jpeg', quality: 75 });
  }
  await ctx.close();
}
await b.close();
