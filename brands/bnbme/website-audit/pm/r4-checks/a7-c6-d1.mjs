// A7: every guest picker stops at its limit, in the browser. C6: the consent bar is <= 64 px and never over Reserve, all three page types.
// D1: gallery tile 1 starts at the photo's top left (logo corner) on the three named homes, with a crop saved to look at.
import fs from 'node:fs';
import { serve, launchBrowser, open, SHOTS } from './lib.mjs';
const s = await serve(); const b = await launchBrowser(); const out = [];
const products = JSON.parse(fs.readFileSync(new URL('../../../source/products.json', import.meta.url)));
const H = (id) => products.find((p) => p.handle.endsWith('-' + id));
const L = {}; for (const p of products) if (p.stay?.city) L[p.stay.city] = Math.max(L[p.stay.city] || 0, p.stay.sleeps || 0);
const any = Math.max(...Object.values(L));
const say = (ok, t) => { out.push(`${ok ? 'PASS' : 'FAIL'} ${t}`); };
try {
  { const { ctx, page } = await open(b, s.base, '/', 390, 844); await page.waitForTimeout(700);
    const sel = await page.evaluate(() => [...document.querySelectorAll('select[name="guests"]')].map((e) => [e.closest('[data-section]')?.dataset.section || '?', Math.max(...[...e.options].map((o) => Number(o.value) || 0))]));
    say(sel.length >= 2 && sel.every(([, n]) => n === L.Dubai), `A7 home guest menus ${JSON.stringify(sel)} (Dubai ${L.Dubai}, any city ${any})`);
    await ctx.close(); }
  for (const [label, url] of [['home', '/'], ['collection', '/stays/dubai/']]) {
    const { ctx, page } = await open(b, s.base, url, 390, 844); await page.waitForTimeout(700);
    const opened = await page.evaluate(() => { const e = document.querySelector('[data-dates-open]') || document.querySelector('[data-when]'); if (!e) return false; e.click(); return true; });
    if (!opened) { out.push(`NOTE A7 ${label}: no [data-dates-open] control`); await ctx.close(); continue; }
    await page.waitForTimeout(700);
    const n = await page.evaluate(async () => { const plus = document.querySelector('[data-g="1"]'); let k = 0; while (plus && !plus.disabled && k++ < 30) { plus.click(); await new Promise((r) => setTimeout(r, 15)); } const t = plus?.parentElement?.textContent || ''; return { clicks: k, text: t.replace(/\s+/g, ' ').trim() }; });
    say(new RegExp(`\\b${L.Dubai}\\b`).test(n.text) && n.clicks === L.Dubai - 2, `A7 ${label} dates sheet stops at ${JSON.stringify(n)} (Dubai ${L.Dubai}, starts at 2)`);
    await ctx.close(); }
  { const { ctx, page } = await open(b, s.base, '/stays/dubai/?guests=12', 390, 844); await page.waitForTimeout(900);
    const t = await page.evaluate(() => document.querySelector('.coll-pill__btn')?.textContent.replace(/\s+/g, ' ').trim());
    say(/\b9 guests/.test(t) && !/12 guests/.test(t), `A7 ?guests=12 pill reads "${t}"`);
    await ctx.close(); }
  { const { ctx, page } = await open(b, s.base, '/stays/dubai/', 390, 844); await page.waitForTimeout(700);
    await page.evaluate(() => document.querySelector('[data-track="header_search"]')?.click()); await page.waitForTimeout(900);
    const m = await page.evaluate(() => document.querySelector('input[name="guests"][type="number"]')?.max);
    say(Number(m) === L.Dubai, `A7 Find a home max ${m}`); await ctx.close(); }
  for (const id of ['c6fbb', '5f300', '57dfc']) { const p = H(id); const { ctx, page } = await open(b, s.base, `/properties/${p.handle}/`, 390, 844); await page.waitForTimeout(700);
    const r = await page.evaluate(async () => { const plus = document.querySelector('[data-pdp-guests="1"]'); let k = 0; while (plus && !plus.disabled && k++ < 30) { plus.click(); await new Promise((r) => setTimeout(r, 15)); } return { clicks: k, text: (plus?.parentElement?.textContent || '').replace(/\s+/g, ' ').trim() }; });
    say(new RegExp(`\\b${p.stay.sleeps}\\b`).test(r.text), `A7 stay page ${id} stops at ${JSON.stringify(r)} (sleeps ${p.stay.sleeps})`); await ctx.close(); }
  const reserveSel = { '/': null, '/stays/dubai/': null };
  for (const [label, url] of [['home', '/'], ['collection', '/stays/dubai/'], ['stay', `/properties/${H('c6fbb').handle}/`]]) for (const [w, h] of [[390, 844], [390, 664], [375, 553], [360, 640], [768, 1024], [1440, 900], [1470, 840]]) {
    const { ctx, page } = await open(b, s.base, url, w, h); await page.waitForTimeout(900);
    const r = await page.evaluate(async () => {
      const bar = document.querySelector('[data-consent]').getBoundingClientRect(); const hits = [];
      const check = (where) => { for (const e of document.querySelectorAll('[data-reserve-main], .reserve-bar button, .reserve-bar a, [data-track="pdp_bar_reserve"]')) { const q = e.getBoundingClientRect(); const cs = getComputedStyle(e.closest('.reserve-bar') || e); if (!q.height || cs.visibility === 'hidden' || q.bottom < 0 || q.top > innerHeight) continue; if (q.bottom > bar.top + .5 && q.top < bar.bottom - .5 && q.right > bar.left && q.left < bar.right) hits.push(`${where}: ${(e.dataset.track || e.className).slice(0, 20)} ${Math.round(q.top)}-${Math.round(q.bottom)}`); } };
      check('rest'); return { h: bar.height, hits };
    });
    // the sticky Reserve bar after scrolling past the buy block
    const sticky = await page.evaluate(async () => { scrollTo(0, document.documentElement.scrollHeight * .35); await new Promise((r) => setTimeout(r, 900)); const bar = document.querySelector('[data-consent]').getBoundingClientRect(); const e = document.querySelector('[data-track="pdp_bar_reserve"]'); if (!e) return null; const q = e.getBoundingClientRect(); return { top: Math.round(q.top), bottom: Math.round(q.bottom), bar: Math.round(bar.top), over: q.height > 0 && q.bottom > bar.top + .5 && q.top < bar.bottom - .5 && q.top < innerHeight }; });
    say(r.h <= 64.05 && !r.hits.length && !(sticky && sticky.over), `C6 ${label} ${w}x${h}: bar ${r.h.toFixed(1)} px; over Reserve at rest: ${r.hits.join(', ') || 'no'}; sticky ${sticky ? JSON.stringify(sticky) : 'none'}`);
    await ctx.close(); }
  for (const id of ['5f300', 'e8b42', '06e17']) { const p = H(id); for (const [w, h] of [[390, 844], [1440, 900]]) {
    const { ctx, page } = await open(b, s.base, `/properties/${p.handle}/`, w, h); await page.waitForTimeout(900);
    const r = await page.evaluate(() => { const im = [...document.querySelectorAll('.pdp-gal__i--first img, .pdp-photos__f img')].find((e) => e.getBoundingClientRect().height > 40); if (!im) return null; const q = im.getBoundingClientRect(); return { x: q.x, y: q.y, w: q.width, h: q.height, nat: `${im.naturalWidth}x${im.naturalHeight}`, pos: getComputedStyle(im).objectPosition }; });
    if (!r) { out.push(`FAIL D1 ${id} ${w}: no tile 1 found (page ${p ? 'in data' : 'missing'})`); await ctx.close(); continue; }
    await page.screenshot({ path: `${SHOTS}/d1-${id}-${w}.png`, clip: { x: Math.max(0, r.x), y: Math.max(0, r.y), width: Math.min(r.w, 360), height: Math.min(r.h, 170) } });
    say(r.pos === '0% 0%' || r.pos === '0px 0px', `D1 ${id} ${w}: tile ${Math.round(r.w)}x${Math.round(r.h)}, photo ${r.nat}, object-position ${r.pos}`); await ctx.close(); } }
} finally { await b.close(); await s.close(); }
console.log(out.join('\n')); console.log(`FAILS: ${out.filter((x) => x.startsWith('FAIL')).length} of ${out.filter((x) => !x.startsWith('NOTE')).length}`);
