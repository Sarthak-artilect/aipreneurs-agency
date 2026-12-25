// C1-C5: every priced card's price box against the consent bar box, first visit (bar showing), scrolled to the top.
// States per size: rest, sort price, sort rating, all 14 area picks (real chip clicks), and the same again with dates picked (?in=&out= arrival, then the same picks).
// Usage: node price.mjs <outfile.json> <WxH,WxH,...>
import fs from 'node:fs';
import { serve, launchBrowser, open } from './lib.mjs';
const [outFile, sz] = process.argv.slice(2);
const sizes = sz.split(',').map((s) => s.split('x').map(Number));
const DATES = '?in=2026-12-21&out=2026-12-24';
const s = await serve(); const b = await launchBrowser();
const results = [];
const measure = (page) => page.evaluate(() => {
  scrollTo(0, 0);
  const c = document.querySelector('[data-consent]'); const cr = c ? c.getBoundingClientRect() : null;
  const cards = [...document.querySelectorAll('[data-list="a"] .card, [data-list="b"] .card')].filter((x) => x.getBoundingClientRect().height > 0);
  const tops = [...new Set(cards.map((x) => Math.round(x.getBoundingClientRect().top)))].sort((a, b) => a - b);
  // the price itself = the text of its spans (amount, nights, date); the "Price for your dates on the next step" note is a ::after of the same element, so it is measured apart (noteBottom)
  const price = cards.map((card) => { const p = card.querySelector('.card__price'); const rg = document.createRange(); rg.selectNodeContents(p); const r = rg.getBoundingClientRect(); const box = p.getBoundingClientRect(); const row = tops.indexOf(Math.round(card.getBoundingClientRect().top)) + 1; return { row, top: r.top, bottom: r.bottom, boxBottom: box.bottom, note: card.hasAttribute('data-differs') }; });
  const over = (p) => cr && p.bottom > cr.top && p.top < cr.bottom;
  const r1 = price.filter((p) => p.row === 1), r2 = price.filter((p) => p.row === 2);
  const r1end = r1.length ? Math.max(...r1.map((p) => p.bottom)) : null, r2start = r2.length ? Math.min(...r2.map((p) => p.top)) : null, r2end = r2.length ? Math.max(...r2.map((p) => p.bottom)) : null;
  // any other row's price that sits under the bar
  const anyOver = price.filter((p) => over(p)).map((p) => p.row);
  const noteOver = price.filter((p) => p.note && cr && p.boxBottom > cr.top && p.top < cr.bottom && !over(p)).map((p) => p.row);
  return { n: cards.length, bar: cr ? [cr.top, cr.bottom] : null, row1: r1end, row2: r2start == null ? null : [r2start, r2end], row1Over: r1.filter(over).length, row2Over: r2.filter(over).length, noteReachesBar: noteOver.length, noteRow1: noteOver.filter((x) => x === 1).length, noteRow2: noteOver.filter((x) => x === 2).length, otherOver: anyOver.filter((x) => x > 2).length, firstTop: tops[0] ?? null, sw: document.documentElement.scrollWidth, iw: innerWidth };
});
const wait = (page, ms = 700) => page.waitForTimeout(ms);
async function runStates(page, tag, wide, areas) {
  const rows = [];
  const push = async (state) => { await wait(page, 750); const m = await measure(page); rows.push({ tag, state, ...m }); };
  await push('rest');
  for (const so of ['price', 'rating', 'avail']) {
    if (so === 'avail') { await page.evaluate((w) => { if (w) { const e = document.querySelector('[data-sort]'); e.value = 'avail'; e.dispatchEvent(new Event('change', { bubbles: true })); } else document.querySelector('[data-sort-opt="avail"]').click(); }, wide); await wait(page, 500); continue; }
    await page.evaluate(({ so, w }) => { if (w) { const e = document.querySelector('[data-sort]'); e.value = so; e.dispatchEvent(new Event('change', { bubbles: true })); } else document.querySelector(`[data-sort-opt="${so}"]`).click(); }, { so, w: wide });
    await push('sort:' + so);
  }
  for (const a of areas) {
    await page.evaluate((slug) => { scrollTo(0, 0); document.querySelector(`a[data-area="${slug}"]`).click(); }, a);
    await push('area:' + a);
    await page.evaluate((slug) => { scrollTo(0, 0); const c = document.querySelector(`a[data-area="${slug}"]`); if (c.getAttribute('aria-current')) c.click(); }, a); // clear
    await wait(page, 300);
  }
  return rows;
}
try {
  for (const [w, h] of sizes) {
    const wide = w >= 1024;
    for (const dates of [false, true]) {
      const { ctx, page } = await open(b, s.base, '/stays/dubai/' + (dates ? DATES : ''), w, h);
      await page.waitForTimeout(1200);
      const areas = await page.evaluate(() => [...document.querySelectorAll('[data-area-chips] a[data-area]')].map((a) => a.dataset.area));
      const rows = await runStates(page, dates ? 'dates' : 'plain', wide, areas);
      results.push({ size: `${w}x${h}`, areas: areas.length, rows });
      await ctx.close();
    }
    const last = results.slice(-2);
    const all = last.flatMap((x) => x.rows);
    const n = (f) => all.filter(f).length;
    console.log(`${w}x${h}: ${all.length} states (areas ${last[0].areas}); row1 overlap in ${n((r) => r.row1Over)}; row2 overlap in ${n((r) => r.row2Over)}; other rows under bar ${n((r) => r.otherOver)}; dates-note reaches the bar in ${n((r) => r.noteReachesBar)} (row 1: ${n((r) => r.noteRow1)}, row 2: ${n((r) => r.noteRow2)}); sideways ${n((r) => r.sw > r.iw)}; first-top range ${Math.min(...all.map((r) => r.firstTop ?? 1e9))}-${Math.max(...all.map((r) => r.firstTop ?? -1))}`);
  }
} finally { fs.writeFileSync(outFile, JSON.stringify(results)); await b.close(); await s.close(); }
