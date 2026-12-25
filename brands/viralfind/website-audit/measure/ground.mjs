import { chromium } from '<workspace>/01_Projects/viralfind-revamp/node_modules/playwright/index.mjs';
import fs from 'fs';
const SITE = 'https://viralfind-preview.vercel.app/';
const RE = /get early access|register interest/i;
async function handles(p) { const all = await p.$$('button, a'); const out = []; for (const h of all) { const t = await h.evaluate((e) => e.innerText); if (RE.test(t)) out.push(h); } return out; }
// sample pixel colours around the button (left, right, above, below, 14 px out) from a real screenshot
async function sample(p, h) {
  const bx = await h.boundingBox();
  const vp = p.viewportSize();
  const pts = [[bx.x - 14, bx.y + bx.height / 2], [bx.x + bx.width + 14, bx.y + bx.height / 2], [bx.x + bx.width / 2, bx.y - 14], [bx.x + bx.width / 2, bx.y + bx.height + 14]].filter(([x, y]) => x > 0 && y > 0 && x < vp.width && y < vp.height);
  const buf = await p.screenshot();
  const b64 = buf.toString('base64');
  return await p.evaluate(async ({ b64, pts, dpr }) => {
    const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode();
    const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const g = c.getContext('2d'); g.drawImage(img, 0, 0);
    return pts.map(([x, y]) => { const d = g.getImageData(Math.round(x * dpr), Math.round(y * dpr), 1, 1).data; return [d[0], d[1], d[2]]; });
  }, { b64, pts, dpr: await p.evaluate(() => window.devicePixelRatio) });
}
const res = {};
const b = await chromium.launch({ channel: 'chrome' });
const d = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
const m = await (await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true })).newPage();
for (const [name, p] of [['d', d], ['m', m]]) {
  await p.goto(SITE, { waitUntil: 'networkidle' }); await p.waitForTimeout(1000);
  const N = (await handles(p)).length;
  for (let i = 0; i < N; i++) {
    const modes = i === 0 ? ['top', 'scrolled'] : ['x'];
    for (const mode of modes) {
      await p.goto(SITE, { waitUntil: 'networkidle' }); await p.waitForTimeout(700);
      const h = (await handles(p))[i];
      if (mode === 'scrolled') { await p.evaluate(() => window.scrollTo(0, 1600)); await p.waitForTimeout(900); }
      else if (i > 0) { await h.scrollIntoViewIfNeeded(); await p.evaluate(() => window.scrollBy(0, -200)); await p.waitForTimeout(900); }
      const vis = await h.evaluate((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; });
      if (!vis) { res[`${name}${i}${mode}`] = null; continue; }
      res[`${name}${i}${mode}`] = await sample(p, h);
    }
  }
}
await b.close();
fs.writeFileSync('ground.json', JSON.stringify(res, null, 1));
for (const [k, v] of Object.entries(res)) console.log(k, v ? v.map((c) => '#' + c.map((x) => x.toString(16).padStart(2, '0')).join('')).join(' ') : 'hidden');
