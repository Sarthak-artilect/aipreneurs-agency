// Screenshots of one prototype at named states, desktop and phone, with page errors and layout checks.
// node tools/check.mjs <outDir> <name> <url> '<json steps>'   steps: [{label, wait?, eval?, scroll? (0..1 of the scroll range, or px if > 1)}]
//  -> <outDir>/<name>-desk-<label>.jpg, <name>-phone-<label>.jpg, prints a JSON report
import { chromium } from 'playwright';
import fs from 'node:fs'; import path from 'node:path';
const [out, name, url, stepsJson = '[{"label":"rest","wait":2600}]'] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const steps = JSON.parse(stepsJson); const kinds = (process.env.KINDS || 'desk,phone').split(',');
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', args: ['--use-angle=metal', '--ignore-gpu-blocklist'] });
const report = {};
for (const kind of kinds) {
  const phone = kind === 'phone', small = kind === 'small';
  const vp = phone ? { width: 390, height: 844 } : small ? { width: 320, height: 568 } : kind === 'laptop' ? { width: 1280, height: 620 } : { width: 1440, height: 900 };
  const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: phone || small ? 2 : 1, isMobile: phone || small, hasTouch: phone || small, reducedMotion: process.env.REDUCED ? 'reduce' : 'no-preference' });
  const pg = await ctx.newPage(); const errs = []; pg.on('pageerror', (e) => errs.push(String(e).slice(0, 200))); pg.on('console', (m) => { if (m.type() === 'error') errs.push('console: ' + m.text().slice(0, 160)); });
  await pg.goto(url, { waitUntil: 'load' });
  const r = { errors: errs, steps: {} };
  for (const s of steps) {
    if (s.scroll != null) await pg.evaluate((v) => { const max = document.documentElement.scrollHeight - innerHeight; scrollTo(0, v > 1 ? v : max * v); }, s.scroll);
    if (s.eval) await pg.evaluate(s.eval);
    await pg.waitForTimeout(s.wait ?? 900);
    await pg.screenshot({ path: path.join(out, `${name}-${kind}-${s.label}.jpg`), type: 'jpeg', quality: 80 });
    r.steps[s.label] = await pg.evaluate(() => { // sideways scroll, small text, a booking link in the first screen
      const vis = (el) => { const b = el.getBoundingClientRect(), cs = getComputedStyle(el); return b.width > 0 && b.height > 0 && cs.visibility !== 'hidden' && +cs.opacity > 0.05 && b.bottom > 0 && b.top < innerHeight && b.right > 0 && b.left < innerWidth; };
      let small = 0; const seen = new Set();
      for (const el of document.querySelectorAll('body *')) { if (!el.childNodes.length) continue; const own = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()); if (!own || !vis(el)) continue; const fs = parseFloat(getComputedStyle(el).fontSize); if (fs < 14 && !seen.has(el)) { small++; seen.add(el); } }
      const book = [...document.querySelectorAll('[data-book]')].filter(vis).map((a) => Math.round(a.getBoundingClientRect().bottom));
      return { sideways: document.documentElement.scrollWidth - innerWidth, textUnder14: small, bookInView: book, h1: (document.querySelector('h1') || {}).innerText };
    });
  }
  report[kind] = r; await Promise.race([ctx.close(), new Promise((res) => setTimeout(res, 4000))]);
}
console.log(JSON.stringify(report, null, 1));
// Chrome sometimes never confirms shutdown on this machine (Node 26), so the report is printed first and the wait is capped.
await Promise.race([b.close(), new Promise((res) => setTimeout(res, 4000))]); process.exit(0);
