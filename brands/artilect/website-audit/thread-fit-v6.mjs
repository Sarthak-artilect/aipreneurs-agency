// Green Thread fit check across sizes (owner fix, v6). node clients/artilect/audit/thread-fit-v6.mjs [--shots]
// For each size: steps through the pinned runway and checks the thread fits: stage inside the screen and clear of the dock,
// no label overlaps, no horizontal overflow, caption and counter on one block, counter ≥ 12 px, frame swaps as the thread moves.
import { chromium } from 'playwright';
import sharp from 'sharp';
import path from 'node:path';
import fs from 'node:fs';
const here = path.dirname(new URL(import.meta.url).pathname);
const out = path.join(here, 'after-v6', 'thread-fit'); fs.mkdirSync(out, { recursive: true });
const shots = process.argv.includes('--shots');
const SIZES = [[360, 780, true], [375, 667, true], [390, 844, true], [414, 896, true], [430, 932, true], [768, 1024, true], [820, 1180, true], [1024, 768, true], [1024, 1366, true], [1280, 720, false], [1366, 768, false], [1440, 900, false], [1536, 864, false], [1920, 1080, false], [2560, 1440, false]];
const b = await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch());
let fails = 0;
for (const [w, h, touch] of SIZES) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: touch && w < 768, hasTouch: touch });
  await ctx.addInitScript(() => { try { sessionStorage.setItem('al-press-in', '1'); } catch {} });
  const page = await ctx.newPage();
  const errs = []; page.on('pageerror', (e) => errs.push(e.message));
  await page.goto('http://127.0.0.1:4380/?probe=1', { waitUntil: 'load' }); await page.waitForTimeout(1500);
  const run = await page.evaluate(() => { const g = document.querySelector('.gt'); return { top: g.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(document.querySelector('.gt__stage')).top) || 0), len: g.offsetHeight - document.querySelector('.gt__stage').offsetHeight, H: innerHeight }; });
  const rows = [], tiles = [];
  for (let k = 0; k <= 6; k++) {
    await page.evaluate((y) => window.scrollTo(0, y), run.top + run.len * (0.04 + k * 0.9 / 6) + 2); await page.waitForTimeout(1100);
    const r = await page.evaluate(() => {
      const st = document.querySelector('.gt__stage').getBoundingClientRect();
      const dock = document.querySelector('.dock').getBoundingClientRect();
      const els = [...document.querySelectorAll('.gt__item .gt__name, .gt__item .gt__no')].map((e) => e.getBoundingClientRect());
      let hits = 0; for (let i = 0; i < els.length; i++) for (let j = i + 1; j < els.length; j++) { const a = els[i], c = els[j]; if (a.left < c.right - 1 && c.left < a.right - 1 && a.top < c.bottom - 1 && c.top < a.bottom - 1) hits++; }
      const list = document.querySelector('.gt__list').getBoundingClientRect();
      const cap = document.querySelector('.gt__cap').getBoundingClientRect(), capT = document.querySelector('.gt__cap-t').getBoundingClientRect(), cnt = document.querySelector('.gt__count').getBoundingClientRect();
      const frame = document.querySelector('.gt__frame').getBoundingClientRect();
      const capHit = capT.right > cnt.left - 4 && capT.top < cnt.bottom && cnt.top < capT.bottom;
      const lastBottom = Math.max(...els.map((e) => e.bottom));
      return { idx: window.__thread.state().idx, stTop: Math.round(st.top), lastBottom: Math.round(lastBottom), dockTop: Math.round(dock.top), hits, capHit, cntFont: parseFloat(getComputedStyle(document.querySelector('.gt__count')).fontSize),
        over: document.documentElement.scrollWidth - innerWidth, listOver: Math.round(list.right - innerWidth), frameH: Math.round(frame.height), frameTop: Math.round(frame.top), cap: document.querySelector('.gt__cap-t').textContent };
    });
    rows.push(r);
    if (shots && (k === 0 || k === 3 || k === 6)) tiles.push(await sharp(await page.screenshot()).resize({ width: Math.round(w * 0.5) }).toBuffer());
  }
  const idxs = rows.map((r) => r.idx);
  const bad = [];
  if (new Set(idxs).size !== 7) bad.push(`frames ${idxs.join(',')}`);
  rows.forEach((r, i) => { if (r.hits) bad.push(`step${i} overlaps ${r.hits}`); if (r.capHit) bad.push(`step${i} caption hits counter`); if (r.over > 0 || r.listOver > 0) bad.push(`step${i} overflow ${r.over}/${r.listOver}`); if (r.lastBottom > r.dockTop - 4) bad.push(`step${i} list ${r.lastBottom} under dock ${r.dockTop}`); if (r.frameTop < 0) bad.push(`step${i} frame top ${r.frameTop}`); });
  if (rows[0].cntFont < 12) bad.push(`counter ${rows[0].cntFont}px`);
  if (errs.length) bad.push(errs[0]);
  if (bad.length) fails++;
  console.log(`${bad.length ? '✗' : '✓'} ${w}×${h}: pinned ${(run.len / run.H).toFixed(2)} screens; frame ${rows[0].frameH}px; list bottom ${Math.max(...rows.map((r) => r.lastBottom))} / dock ${rows[0].dockTop}; frames ${idxs.join('')}${bad.length ? ' — ' + bad.slice(0, 4).join('; ') : ''}`);
  if (shots) {
    const m = await sharp(tiles[0]).metadata();
    await sharp({ create: { width: m.width * 3 + 20, height: m.height, channels: 3, background: '#fff' } }).composite(tiles.map((t, i) => ({ input: t, left: i * (m.width + 10), top: 0 }))).jpeg({ quality: 78 }).toFile(path.join(out, `${w}x${h}.jpg`));
  }
  await ctx.close();
}
await b.close();
process.exit(fails ? 1 : 0);
