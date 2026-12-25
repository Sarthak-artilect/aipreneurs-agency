// v6 frames for the owner (DIRECTION-v6). node clients/artilect/audit/frames-v6.mjs [--url http://127.0.0.1:4380/] [--only hero,pm,...]
// Writes audit/after-v6/: hero first screen, hero mid-press, PM start/mid/handover, Green Thread ×3, Work mid ride-up/settled,
// the hero-grounds board (apricot / sand / cream) and the full-page sheets (finished state, reduced motion).
import { chromium } from 'playwright';
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
const here = path.dirname(new URL(import.meta.url).pathname);
const out = path.join(here, 'after-v6');
fs.mkdirSync(out, { recursive: true });
const arg = (n, d) => { const i = process.argv.indexOf(`--${n}`); return i < 0 ? d : process.argv[i + 1]; };
const url = arg('url', 'http://127.0.0.1:4380/');
const only = arg('only', '').split(',').filter(Boolean);
const want = (n) => !only.length || only.includes(n);
const UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1';
const V = { desktop: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 }, phone: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: UA } };
const b = await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch());
const open = async (view, { query = '?probe=1', wait = 3200, extra = {} } = {}) => {
  const ctx = await b.newContext({ ...V[view], ...extra });
  await ctx.addInitScript(() => { try { sessionStorage.setItem('al-press-in', '1'); } catch {} });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => console.log('ERR', view, e.message));
  await page.goto(url + query, { waitUntil: 'load' });
  await page.waitForTimeout(wait); // past the 1.4 s breath
  return { ctx, page };
};
const shot = async (page, name) => { const f = path.join(out, `${name}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 82 }); console.log('→', path.relative(process.cwd(), f)); return f; };
const scrollTo = (page, sel, frac = 0, off = 0) => page.evaluate(([s, f, o]) => { const e = document.querySelector(s); const r = e.getBoundingClientRect(); window.scrollTo(0, r.top + scrollY + r.height * f + o); }, [sel, frac, off]);

for (const view of ['desktop', 'phone']) {
  if (want('hero')) {
    const { ctx, page } = await open(view);
    await shot(page, `hero-first-${view}`); // the film playing, as a visitor sees it
    await page.evaluate(() => window.__press.freeze(7)); await page.waitForTimeout(400);
    await page.evaluate(() => window.__press.seek(0.3)); await page.waitForTimeout(300);
    await shot(page, `hero-mid-press-${view}`);
    await ctx.close();
  }
  if (want('header')) { // v6.2: the pill is out on the first screen and back once the logo has pressed off
    const { ctx, page } = await open(view);
    const T = await page.evaluate(() => window.__press.T);
    await page.evaluate((y) => window.scrollTo(0, y), T + 260); await page.waitForTimeout(900);
    await page.evaluate((y) => window.scrollTo(0, y), T + 200); await page.waitForTimeout(1300); // a small scroll up: the pill returns (it still hides on scroll down)
    await shot(page, `header-after-hero-${view}`);
    await ctx.close();
  }
  if (want('pm')) {
    const { ctx, page } = await open(view);
    await scrollTo(page, '#design-pm .svc__frame', 0, view === 'phone' ? -230 : -150); await page.waitForTimeout(900);
    for (const [p, n] of [[0, 'start'], [0.5, 'mid-markup'], [0.7, 'ticks'], [1, 'handover']]) {
      await page.evaluate((p) => window.__walk.seek(p), p); await page.waitForTimeout(250);
      await shot(page, `pm-${n}-${view}`);
    }
    await ctx.close();
  }
  if (want('thread')) {
    const { ctx, page } = await open(view);
    const run = await page.evaluate(() => { const g = document.querySelector('.gt'); return { top: g.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(document.querySelector('.gt__stage')).top) || 0), len: g.offsetHeight - document.querySelector('.gt__stage').offsetHeight }; });
    for (const [k, f] of [[1, 0.02], [2, 0.42], [3, 0.97]]) {
      await page.evaluate((y) => window.scrollTo(0, y), run.top + run.len * f); await page.waitForTimeout(1600);
      await shot(page, `thread-step${k}-${view}`);
    }
    await ctx.close();
  }
  if (want('allframes')) { // contact sheet: the 7 Green Thread frames as seen in-page (frame + caption + counter)
    const { ctx, page } = await open(view);
    const run = await page.evaluate(() => { const g = document.querySelector('.gt'); return { top: g.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(document.querySelector('.gt__stage')).top) || 0), len: g.offsetHeight - document.querySelector('.gt__stage').offsetHeight }; });
    await page.evaluate((y) => window.scrollTo(0, y), run.top + run.len * 0.5); await page.waitForTimeout(1200);
    const tiles = [];
    for (let i = 0; i < 7; i++) {
      await page.evaluate((p) => window.__thread.seek(p), 0.04 + (i / 6) * 0.9 + 0.005); await page.waitForTimeout(1300);
      const box = await page.evaluate(() => { const r = document.querySelector('.gt__media').getBoundingClientRect(); return { x: Math.max(0, r.left), y: Math.max(0, r.top), width: Math.min(r.width, innerWidth - Math.max(0, r.left)), height: r.height }; });
      tiles.push(await sharp(await page.screenshot({ clip: box })).resize({ width: view === 'desktop' ? 560 : 340 }).toBuffer());
    }
    const metas = await Promise.all(tiles.map((t) => sharp(t).metadata()));
    const tw = metas[0].width, th = Math.max(...metas.map((m) => m.height)), cols = view === 'desktop' ? 4 : 4, gap = 16;
    const rowsN = Math.ceil(tiles.length / cols);
    const f = path.join(out, `thread-all-frames-${view}.jpg`);
    await sharp({ create: { width: cols * tw + (cols + 1) * gap, height: rowsN * th + (rowsN + 1) * gap, channels: 3, background: '#ffffff' } })
      .composite(tiles.map((t, i) => ({ input: t, left: gap + (i % cols) * (tw + gap), top: gap + Math.floor(i / cols) * (th + gap) }))).jpeg({ quality: 84 }).toFile(f);
    console.log('→', path.relative(process.cwd(), f));
    await ctx.close();
  }
  if (want('work')) {
    const { ctx, page } = await open(view);
    const tops = await page.evaluate(() => [...document.querySelectorAll('.plate')].map((p) => p.getBoundingClientRect().top + scrollY));
    const H = V[view].viewport.height;
    await page.evaluate((y) => window.scrollTo(0, y), tops[1] - H * 0.55); await page.waitForTimeout(1400);
    await shot(page, `work-mid-rideup-${view}`);
    const stick = await page.evaluate(() => parseFloat(getComputedStyle(document.querySelectorAll('.plate')[2]).top)); // the moment plate 3 lands
    await page.evaluate((y) => window.scrollTo(0, y), tops[2] - stick + 2); await page.waitForTimeout(1400);
    await shot(page, `work-settled-${view}`);
    await ctx.close();
  }
}

/* hero-grounds.jpg: first screen on apricot, sand (default) and cream; desktop row and phone row */
if (want('grounds')) {
  const tiles = [];
  for (const view of ['desktop', 'phone']) for (const g of ['apricot', 'sand', 'cream']) {
    const { ctx, page } = await open(view, { query: `?probe=1&ground=${g}` });
    await page.evaluate(() => window.__press.freeze(7)); await page.waitForTimeout(400);
    const buf = await page.screenshot({ type: 'png' });
    const w = view === 'desktop' ? 720 : 300;
    const img = await sharp(buf).resize({ width: w }).toBuffer();
    const meta = await sharp(img).metadata();
    const label = Buffer.from(`<svg width="${w}" height="40"><rect width="100%" height="100%" fill="#fff"/><text x="0" y="27" font-family="Helvetica, Arial" font-size="20" fill="#2A1A13">${view === 'phone' ? (g === 'sand' ? 'Sand (default)' : g === 'apricot' ? 'Apricot (v5)' : 'Cream') : (g === 'sand' ? 'Sand #E8D7BE (built default)' : g === 'apricot' ? 'Apricot #F2994A (v5)' : 'Cream #F5EDE0') + ' · desktop'}</text></svg>`);
    tiles.push({ view, g, img, w, h: meta.height, label });
    await ctx.close();
  }
  const gap = 24, pad = 32;
  const rowD = tiles.filter((t) => t.view === 'desktop'), rowP = tiles.filter((t) => t.view === 'phone');
  const W = pad * 2 + rowD.reduce((a, t) => a + t.w, 0) + gap * 2;
  const H = pad * 2 + 40 + rowD[0].h + gap + 40 + rowP[0].h;
  const comp = [];
  let x = pad; for (const t of rowD) { comp.push({ input: t.label, left: x, top: pad }, { input: t.img, left: x, top: pad + 40 }); x += t.w + gap; }
  const y2 = pad + 40 + rowD[0].h + gap;
  const pw = rowP.reduce((a, t) => a + t.w, 0) + gap * 2; x = Math.round((W - pw) / 2);
  for (const t of rowP) { comp.push({ input: t.label, left: x, top: y2 }, { input: t.img, left: x, top: y2 + 40 }); x += t.w + gap; }
  const f = path.join(out, 'hero-grounds.jpg');
  await sharp({ create: { width: W, height: H, channels: 3, background: '#ffffff' } }).composite(comp).jpeg({ quality: 84 }).toFile(f);
  console.log('→', path.relative(process.cwd(), f));
}

/* full-page sheets: the finished state (reduced motion), dock hidden, cut into columns */
if (want('sheets')) for (const [view, colW, cols] of [['desktop', 560, 4], ['phone', 300, 7]]) {
  const { ctx, page } = await open(view, { query: '', wait: 1500, extra: { reducedMotion: 'reduce', deviceScaleFactor: 1 } }); // 1×: a 2× phone page passes Chrome's capture height and tiles
  await page.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); } window.scrollTo(0, 0); });
  await page.waitForTimeout(1500);
  await page.addStyleTag({ content: '.dock, .pill { display: none !important; }' });
  const png = await page.screenshot({ fullPage: true, type: 'png' });
  await ctx.close();
  const meta = await sharp(png, { limitInputPixels: false }).metadata();
  const s = colW / meta.width, h = Math.round(meta.height * s);
  const scaled = await sharp(png, { limitInputPixels: false }).resize({ width: colW, height: h, fit: 'fill' }).toBuffer();
  const ch = Math.ceil(h / cols), comp = [];
  for (let i = 0; i < cols; i++) {
    const top = i * ch, hh = Math.min(h, top + ch) - top;
    if (hh <= 0) break;
    comp.push({ input: await sharp(scaled).extract({ left: 0, top, width: colW, height: hh }).toBuffer(), left: i * (colW + 16), top: 0 });
  }
  const f = path.join(out, `final-sheet-${view}.jpg`);
  await sharp({ create: { width: cols * colW + (cols - 1) * 16, height: ch, channels: 3, background: '#ffffff' } }).composite(comp).jpeg({ quality: 84 }).toFile(f);
  console.log('→', path.relative(process.cwd(), f));
}
await b.close();
