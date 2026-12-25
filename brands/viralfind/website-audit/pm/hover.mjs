import { chromium } from '<workspace>/01_Projects/viralfind-revamp/node_modules/playwright/index.mjs';
const OUT = process.argv[2];
const W = Number(process.argv[3] || 1440), H = Number(process.argv[4] || 900);
const url = 'https://viralfind-preview.vercel.app/';
const browser = await chromium.launch({ channel: 'chrome' });
const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 2 });
const page = await ctx.newPage();
await page.goto(url, { waitUntil: 'networkidle' });
await page.waitForTimeout(1200);
const all = await page.$$('button, a');
const targets = [];
for (const b of all) {
  const t = (await b.innerText().catch(() => '')).trim();
  if (/get early access|register interest/i.test(t)) targets.push(b);
}
console.log('buttons found', targets.length, 'viewport', W, H);
const props = ['background-color', 'background-image', 'color', 'border-color', 'box-shadow', 'transform', 'opacity', 'outline-style', 'text-decoration-line'];
const read = (el, props) => {
  const cs = getComputedStyle(el); const r = el.getBoundingClientRect(); const o = {};
  for (const p of props) o[p] = cs.getPropertyValue(p);
  o.rect = [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)];
  o.text = el.innerText; o.cls = String(el.className);
  o.ground = (el.closest('[data-ground]') || {}).getAttribute ? el.closest('[data-ground]').getAttribute('data-ground') : '';
  const s = el.closest('section,header,footer'); o.sec = s ? String(s.className) : '';
  const hd = document.querySelector('.hd'); o.hdClass = hd ? String(hd.className) : '';
  return o;
};
let i = 0;
for (const b of targets) {
  i++;
  await page.mouse.move(2, H - 2);
  await b.scrollIntoViewIfNeeded().catch(() => {});
  await page.waitForTimeout(800);
  if (!(await b.isVisible())) { console.log(i, 'hidden'); continue; }
  const before = await b.evaluate(read, props);
  const box = await b.boundingBox();
  const clip = { x: Math.max(0, box.x - 24), y: Math.max(0, box.y - 24), width: Math.min(W - Math.max(0, box.x - 24), box.width + 48), height: box.height + 48 };
  await page.screenshot({ path: `${OUT}/w${W}-b${i}-before.png`, clip });
  await b.hover();
  await page.waitForTimeout(600);
  const after = await b.evaluate(read, props);
  await page.screenshot({ path: `${OUT}/w${W}-b${i}-hover.png`, clip });
  const diff = {};
  for (const k of Object.keys(after)) if (JSON.stringify(after[k]) !== JSON.stringify(before[k])) diff[k] = [before[k], after[k]];
  console.log(i, JSON.stringify({ text: before.text, cls: before.cls, sec: before.sec, ground: before.ground, hd: before.hdClass, rect: before.rect, bg: before['background-color'], color: before.color }));
  console.log('   HOVER DIFF', JSON.stringify(diff));
}
await browser.close();
