// Quick state frames for the build loop: real scroll to the walk's key positions at 1440 and 390.
// node clients/artilect/audit/scrub/v4/quick.mjs [desk|phone]
import path from 'node:path'; import fs from 'node:fs';
import { launchBrowser } from '../../../../../engine/tools/launch.js';
const here = path.dirname(new URL(import.meta.url).pathname);
const out = path.join(here, 'quick'); fs.mkdirSync(out, { recursive: true });
const UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1';
const V = { desk: { viewport: { width: 1440, height: 900 } }, phone: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2, userAgent: UA } };
const b = await launchBrowser();
for (const [k, cfg] of Object.entries(V)) {
  if (process.argv[2] && process.argv[2] !== k) continue;
  const ctx = await b.newContext(cfg); const p = await ctx.newPage(); const errs = [];
  p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
  await p.goto('http://localhost:4380/?probe=1', { waitUntil: 'load' }); await p.waitForTimeout(2500);
  const st = await p.evaluate(() => ({ ...window.__walk.stops(), T: window.__walk.T, H: document.documentElement.scrollHeight }));
  console.log(k, st, errs);
  const ys = { p0: 0, p30: st.T * 0.3, p55: st.T * 0.55, p85: st.T * 0.85, p100: st.T, s1: st.s1 + 8, s2: st.s2 + 8, s3: st.s3 + 8, un: st.unstick + 200 };
  for (const [n, y] of Object.entries(ys)) {
    await p.evaluate((y) => window.scrollTo(0, y), y); await p.waitForTimeout(1300);
    await p.screenshot({ path: path.join(out, `${k}-${n}.jpg`), type: 'jpeg', quality: 72 });
  }
  console.log(JSON.stringify(await p.evaluate(() => window.__walk.state()), null, 0).slice(0, 1500));
  await ctx.close();
}
await b.close();
