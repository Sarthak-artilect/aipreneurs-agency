// Reading audit of test D across screen sizes: at each resting frame (cover, stage, offer, film end) every visible text is
// measured and checked against the rules: nothing under 14 px, nothing off screen or under the header strip, no text on
// top of another text, no text on top of the mark (the page publishes the box it framed the mark in), no sideways scroll. Also saves one contact sheet per screen.
// node tools/layout-d.mjs [base=http://localhost:4414] [outDir] [only=name,name]
import { chromium } from 'playwright';
import sharp from 'sharp';
import fs from 'node:fs'; import path from 'node:path';
const [base = 'http://localhost:4414', out = '', only = ''] = process.argv.slice(2);
if (out) fs.mkdirSync(out, { recursive: true });
const SIZES = [
  ['desk 1920x1080', 1920, 1080], ['mac 1728x1000', 1728, 1000], ['win 1536x730', 1536, 730], ['mba 1470x840', 1470, 840], ['laptop 1440x900', 1440, 900], ['short 1440x760', 1440, 760],
  ['win 1366x768', 1366, 768], ['small 1280x720', 1280, 720], ['short 1280x620', 1280, 620], ['tablet 1024x768', 1024, 768], ['tablet 820x1180', 820, 1180], ['tablet 768x1024', 768, 1024],
  ['phone 430x932', 430, 932, 1], ['phone 414x896', 414, 896, 1], ['phone 390x844', 390, 844, 1], ['phone 390x664', 390, 664, 1], ['phone 375x667', 375, 667, 1], ['phone 360x740', 360, 740, 1], ['phone 360x640', 360, 640, 1], ['phone 320x568', 320, 568, 1],
].filter(([n]) => !only || only.split(',').some((o) => n.includes(o)));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// runs in the page: every element that holds visible text of its own, with its box and font size
const collect = (scope) => {
  const vw = innerWidth, vh = innerHeight, res = [];
  const seen = (el) => { for (let n = el; n && n !== document.documentElement; n = n.parentElement) { const s = getComputedStyle(n); if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity < 0.05) return false; if (s.overflow !== 'visible' && n.clientWidth <= 2 && n.clientHeight <= 2) return false; } return true; }; // hidden, faded out, or kept for screen readers only
  for (const el of document.querySelectorAll(scope)) {
    if (![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
    if (!seen(el)) continue;
    const range = document.createRange(); range.selectNodeContents(el); const r = range.getBoundingClientRect();
    if (r.width < 2 || r.height < 2 || r.bottom < 0 || r.top > vh) continue;
    const block = el.closest('.cover__h, .cover__meta, .s2__eyebrow, .s2__title, .s2__sub, .s2__trust, .s2__btn, .s2__note, .s2__hint, .s2__scroll, .s2__fixes li, .lead__say, .lead__label, .end__title, .btn, .band__cta, .tk, .cover__wm') || el;
    res.push({ text: el.textContent.trim().slice(0, 28), block: (block.className.split(' ')[0] || block.tagName) + (block.tagName === 'LI' ? [...block.parentNode.children].indexOf(block) : ''), size: parseFloat(getComputedStyle(el).fontSize), x: r.left, y: r.top, r: r.right, b: r.bottom, ticker: !!el.closest('.band__track') });
  }
  const mark = (document.getElementById('stage').dataset.mark || '').split(',').map(Number);
  return { vw, vh, items: res, mark: mark.length === 4 ? mark : null, sideways: document.documentElement.scrollWidth - vw, strip: parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--strip-h')), gutter: Math.min(56, Math.max(16, vw * 0.04)) };
};
const hit = (a, b, pad = 0) => a.x < b.r + pad && b.x < a.r + pad && a.y < b.b + pad && b.y < a.b + pad;
function judge(frame, d, phone) {
  const bad = []; const it = d.items.filter((i) => !i.ticker);
  if (d.sideways > 1) bad.push(`page scrolls sideways by ${Math.round(d.sideways)} px`);
  for (const i of d.items) if (i.size < 13.99) bad.push(`"${i.text}" is ${i.size} px`);
  for (const i of it) {
    if (i.x < d.gutter - 1 || i.r > d.vw - d.gutter + 1) bad.push(`"${i.text}" leaves the side margin (${Math.round(i.x)}..${Math.round(i.r)} of ${d.vw})`);
    if (i.b > d.vh - 10) bad.push(`"${i.text}" runs off the bottom`);
    if (frame !== 'cover' && i.block !== 'band__cta' && i.y < d.strip + 10 && i.b > 0) bad.push(`"${i.text}" sits under the header strip`);
  }
  for (let a = 0; a < it.length; a++) for (let b = a + 1; b < it.length; b++) if (it[a].block !== it[b].block && hit(it[a], it[b], 6)) bad.push(`"${it[a].text}" touches "${it[b].text}"`);
  if (frame === 'stage' && !d.mark) bad.push('the 3D stage did not start (fallback logo shown)');
  if (frame === 'stage' && d.mark) { // the box the mark rests in, as the page framed it
    const [x, y, w, h] = d.mark; const m = { x, y, r: x + w, b: y + h };
    for (const i of it) if (i.block.startsWith('s2__') && hit(i, m, 0)) bad.push(`"${i.text}" overlaps the mark`);
    if (m.x < 0 || m.r > d.vw || m.y < d.strip || m.b > d.vh) bad.push(`the mark leaves the stage (${Math.round(m.x)},${Math.round(m.y)} ${Math.round(w)} x ${Math.round(h)})`);
    if (h < 150) bad.push(`the mark is only ${Math.round(h)} px tall`);
  }
  return bad;
}
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', args: ['--autoplay-policy=no-user-gesture-required', '--use-angle=metal', '--ignore-gpu-blocklist'] });
const report = [];
for (const [name, width, height, phone] of SIZES) {
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1, isMobile: !!phone, hasTouch: !!phone });
  const pg = await ctx.newPage(); const errs = []; pg.on('pageerror', (e) => errs.push(e.message)); pg.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.text().slice(0, 140)); });
  const t0 = Date.now(); await pg.goto(`${base}/d-trio.html`, { waitUntil: 'commit' });
  const shots = []; const row = { screen: name, issues: [] };
  const frame = async (label, scope) => { const d = await pg.evaluate(collect, scope); const bad = judge(label, d, !!phone); row[label] = bad.length ? `${bad.length} issue(s)` : 'ok'; row.issues.push(...bad.map((b) => `${label}: ${b}`)); shots.push(await pg.screenshot({ type: 'jpeg', quality: 78 })); };
  await sleep(Math.max(0, 3250 - (Date.now() - t0))); await frame('cover', '.cover *');
  await sleep(Math.max(0, 8700 - (Date.now() - t0))); await frame('stage', '.cover *, .s2 *');
  await pg.evaluate(() => { const l = document.querySelector('.lead'); scrollTo(0, l.getBoundingClientRect().top + scrollY); }); await sleep(900); await frame('offer', '.cover *, .lead *');
  await pg.evaluate(() => { const g = document.getElementById('grow'); scrollTo(0, g.getBoundingClientRect().top + scrollY + innerHeight * 0.5); }); await sleep(1100); await frame('film', '.cover *, .end *');
  if (errs.length) row.issues.push(...errs.map((e) => `error: ${e}`));
  report.push(row);
  if (out) { const w = phone ? 240 : 480; const tiles = await Promise.all(shots.map((s) => sharp(s).resize({ width: w }).toBuffer())); const h = (await sharp(tiles[0]).metadata()).height;
    await sharp({ create: { width: w * tiles.length, height: h, channels: 3, background: '#222' } }).composite(tiles.map((input, i) => ({ input, left: i * w, top: 0 }))).jpeg({ quality: 78 }).toFile(path.join(out, `${name.replace(/\s+/g, '-')}.jpg`)); }
  await ctx.close();
}
await browser.close();
console.table(report.map(({ issues, ...r }) => ({ ...r, total: issues.length })));
for (const r of report) for (const i of r.issues) console.log(`${r.screen}  ·  ${i}`);
if (out) fs.writeFileSync(path.join(out, 'layout.json'), JSON.stringify(report, null, 1));
process.exitCode = report.some((r) => r.issues.length) ? 1 : 0;
