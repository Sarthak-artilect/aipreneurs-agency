// Responsive audit of the built home page on phones and laptops. Waits for the opening, then walks the whole page in
// steps of ~0.8 screens and, at every stop, measures each visible text (visible = on top at one of three sample points): under 14 px, off the side edges, touching another
// text block, buttons under 44 px tall; plus sideways scroll and page errors. Saves a contact sheet per screen.
// node audit/tools/responsive-site.mjs [url=http://localhost:4415/] [outDir] [only=390x844,1440x900]
import { chromium } from 'playwright';
import sharp from 'sharp';
import fs from 'node:fs'; import path from 'node:path';
const [url = 'http://localhost:4415/', out = '', only = ''] = process.argv.slice(2);
if (out) fs.mkdirSync(out, { recursive: true });
const SIZES = [
  [320, 568, 1], [360, 640, 1], [360, 740, 1], [375, 667, 1], [390, 664, 1], [390, 844, 1], [414, 896, 1], [430, 932, 1],
  [1280, 620], [1280, 720], [1366, 768], [1440, 760], [1440, 900], [1470, 840], [1536, 730], [1728, 1000], [1920, 1080],
].filter(([w, h]) => !only || only.split(',').includes(`${w}x${h}`));
const collect = () => {
  const vw = innerWidth, vh = innerHeight, res = [];
  const seen = (el) => { for (let n = el; n && n !== document.documentElement; n = n.parentElement) { const s = getComputedStyle(n); if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity < 0.2) return false; if (s.overflow !== 'visible' && n.clientWidth <= 2 && n.clientHeight <= 2) return false; } return true; };
  for (const el of document.querySelectorAll('body *')) {
    if (el.closest('svg, script, style, noscript, .cursor-disc, .skip-link')) continue;
    if (![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
    const range = document.createRange(); range.selectNodeContents(el); const r = range.getBoundingClientRect();
    if (r.width < 2 || r.height < 2 || r.bottom < 4 || r.top > vh - 4 || r.right < 0 || r.left > vw) continue;
    if (!seen(el)) continue;
    // on top: the text must be what the screen shows at one of its sample points (drops text behind other layers, closed panels, the header's own backdrop)
    const pts = [0.2, 0.5, 0.8].map((f) => [Math.min(vw - 1, Math.max(0, r.left + r.width * f)), Math.min(vh - 1, Math.max(0, r.top + r.height / 2))]);
    if (!pts.some(([x, y]) => { const hit = document.elementFromPoint(x, y); return hit && (hit === el || el.contains(hit) || hit.contains(el)); })) continue;
    const sec = el.closest('[data-section]')?.dataset.section || el.closest('header,footer')?.tagName.toLowerCase() || '?';
    const block = el.closest('p,h1,h2,h3,h4,li,a,button,figcaption,dt,dd,span[class]') || el;
    const ticker = !!el.closest('.hd-band__track, [class*="marquee"], [class*="ticker"]');
    res.push({ t: el.textContent.trim().replace(/\s+/g, ' ').slice(0, 34), sec, cls: (block.className?.baseVal ?? block.className ?? '').toString().split(' ')[0], size: parseFloat(getComputedStyle(el).fontSize), x: r.left, y: r.top, r: r.right, b: r.bottom, ticker, key: block });
  }
  const bad = [];
  for (const i of res) {
    if (i.size < 13.99) bad.push(`${i.sec}: "${i.t}" is ${i.size} px`);
    if (!i.ticker && (i.x < -1 || i.r > vw + 1)) bad.push(`${i.sec}: "${i.t}" runs off the side (${Math.round(i.x)}..${Math.round(i.r)})`);
  }
  for (let a = 0; a < res.length; a++) for (let b = a + 1; b < res.length; b++) {
    const A = res[a], B = res[b]; if (A.key === B.key || A.key.contains(B.key) || B.key.contains(A.key) || A.ticker || B.ticker) continue;
    const ox = Math.min(A.r, B.r) - Math.max(A.x, B.x), oy = Math.min(A.b, B.b) - Math.max(A.y, B.y);
    if (ox > 2 && oy > 2) bad.push(`${A.sec}/${B.sec}: "${A.t}" overlaps "${B.t}"`);
  }
  for (const a of document.querySelectorAll('a, button')) { const r = a.getBoundingClientRect(); if (r.width && r.height && r.top >= 0 && r.bottom <= vh && seen(a) && r.height < 43.5 && innerWidth < 768 && !a.closest('.site-footer, .site-menu, .skip-link')) bad.push(`tap target "${a.textContent.trim().slice(0, 24)}" is ${Math.round(r.height)} px tall`); }
  return { bad, sideways: document.documentElement.scrollWidth - vw, H: document.documentElement.scrollHeight };
};
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', args: ['--use-angle=metal', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
const report = [];
for (const [w, h, phone] of SIZES) {
  const name = `${w}x${h}`;
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: !!phone, hasTouch: !!phone });
  const pg = await ctx.newPage(); const errs = [];
  pg.on('pageerror', (e) => errs.push('pageerror: ' + e.message.slice(0, 120))); pg.on('console', (m) => { if (m.type() === 'error') errs.push('console: ' + m.text().slice(0, 120)); });
  await pg.goto(url, { waitUntil: 'load' }); await pg.waitForTimeout(3300);
  const issues = new Map(); const shots = []; let sideways = 0;
  const stop = async (label) => { const d = await pg.evaluate(collect); sideways = Math.max(sideways, d.sideways); for (const b of d.bad) if (!issues.has(b)) issues.set(b, label); shots.push(await pg.screenshot({ type: 'jpeg', quality: 60 })); return d; };
  await stop('cover'); await pg.waitForTimeout(5200); const first = await stop('hero');
  const H = first.H; const step = Math.round(h * 0.8);
  for (let y = step; y < H; y += step) { await pg.evaluate((y) => scrollTo(0, y), y); await pg.waitForTimeout(650); await stop(`y${y}`); }
  report.push({ screen: name, issues: [...issues].map(([b, at]) => `${at}: ${b}`), sideways, errs: [...new Set(errs)] });
  if (out) { const tw = phone ? 160 : 320; const tiles = await Promise.all(shots.map((s) => sharp(s).resize({ width: tw }).toBuffer())); const th = (await sharp(tiles[0]).metadata()).height; const cols = phone ? 12 : 6;
    await sharp({ create: { width: cols * tw, height: Math.ceil(tiles.length / cols) * th, channels: 3, background: '#222' } }).composite(tiles.map((input, i) => ({ input, left: (i % cols) * tw, top: Math.floor(i / cols) * th }))).jpeg({ quality: 72 }).toFile(path.join(out, `${name}.jpg`)); }
  console.log(name, 'stops', shots.length, 'issues', issues.size, 'sideways', sideways, 'errors', errs.length);
  await ctx.close();
}
await browser.close();
if (out) fs.writeFileSync(path.join(out, 'report.json'), JSON.stringify(report, null, 1));
for (const r of report) { for (const i of r.issues) console.log(`${r.screen} · ${i}`); for (const e of r.errs) console.log(`${r.screen} · ${e}`); if (r.sideways > 1) console.log(`${r.screen} · sideways scroll ${r.sideways}px`); }
