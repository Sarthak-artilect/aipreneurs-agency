// B18 + B19: the refundable rule with a fake clock (Playwright page.clock), Dubai time zone, plus one case on each side of Dubai midnight from a non-Dubai time zone.
import { serve, launchBrowser } from './lib.mjs';
const s = await serve(); const b = await launchBrowser();
async function run({ now, tz = 'Asia/Dubai', q = '', w = 390, h = 844, label }) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: w < 768, hasTouch: w < 768, timezoneId: tz });
  const page = await ctx.newPage();
  await page.clock.install({ time: new Date(now) });
  await page.goto(s.base + '/stays/dubai/' + q, { waitUntil: 'load' });
  await page.clock.resume?.();
  await page.waitForTimeout(1500);
  await page.evaluate(() => document.querySelector('[data-load-more]')?.click()); await page.waitForTimeout(1500);
  const r = await page.evaluate(() => {
    const cards = [...document.querySelectorAll('[data-list="a"] .card, [data-list="b"] .card')];
    const on = cards.filter((c) => { const f = c.querySelector('[data-free]'); return f && !f.hasAttribute('data-off'); }).map((c) => c.dataset.handle.slice(-5));
    const off = cards.filter((c) => { const f = c.querySelector('[data-free]'); return f && f.hasAttribute('data-off'); });
    const first24 = cards.slice(0, 24).filter((c) => { const f = c.querySelector('[data-free]'); return f && !f.hasAttribute('data-off'); }).map((c) => c.dataset.handle.slice(-5));
    const gridA = cards.slice(0, 8).filter((c) => { const f = c.querySelector('[data-free]'); return f && !f.hasAttribute('data-off'); }).length;
    const rows = new Set(cards.map((c) => c.querySelector('.card__free').getBoundingClientRect().height));
    const ri = [...document.querySelectorAll('.coll-next .card')].map((c) => { const f = c.querySelector('[data-free]'); return !f.hasAttribute('data-off'); });
    const hidA = off.every((c) => c.querySelector('[data-free]').getAttribute('aria-hidden') === 'true' && getComputedStyle(c.querySelector('[data-free]')).visibility === 'hidden');
    const get = (k) => cards.find((c) => c.dataset.handle.endsWith(k)); const vis = (k) => { const c = get(k); if (!c) return 'absent'; const f = c.querySelector('[data-free]'); return f.hasAttribute('data-off') ? 'hidden' : 'shows'; };
    return { total: cards.length, on: on.length, onH: on, first24, gridA, rowH: [...rows], riyadh: ri, hiddenFromReaders: hidA, d95c1: vis('d95c1'), s57dfc: vis('57dfc'), s7bb17: vis('7bb17'), s8a805: vis('8a805'), s8f022: vis('8f022'), s2c1ec: vis('2c1ec'), text: cards[8].querySelector('[data-free]').textContent.trim() };
  });
  console.log(`${label}: ${r.on} of ${r.total} priced cards show the line; grid-a ${r.gridA}; first load ${r.first24.length}: ${r.first24.join(',')}; row heights ${r.rowH}; Riyadh shows ${r.riyadh}; hidden text hidden from readers ${r.hiddenFromReaders}; d95c1 ${r.d95c1}; 57dfc ${r.s57dfc}; 7bb17 ${r.s7bb17}; 8a805 ${r.s8a805}; 8f022 ${r.s8f022}; 2c1ec ${r.s2c1ec}`);
  await ctx.close();
  return r;
}
try {
  await run({ now: '2026-11-29T10:00:00+04:00', label: '29 Nov (10:00 Dubai)' });
  await run({ now: '2026-11-30T10:00:00+04:00', label: '30 Nov' });
  await run({ now: '2026-12-01T10:00:00+04:00', label: '1 Dec' });
  await run({ now: '2026-11-29T10:00:00+04:00', q: '?in=2026-12-03&out=2026-12-06', label: '29 Nov, check-in picked 3 Dec' });
  await run({ now: '2026-11-29T10:00:00+04:00', q: '?in=2026-12-20&out=2026-12-23', label: '29 Nov, check-in picked 20 Dec' });
  // Dubai's date, not the browser's: 21:00 UTC on 29 Nov is 01:00 on 30 Nov in Dubai; 19:59 UTC is 23:59 on 29 Nov
  for (const tz of ['America/Los_Angeles', 'Pacific/Auckland']) {
    await run({ now: '2026-11-29T19:59:00Z', tz, label: `${tz}, 23:59 29 Nov in Dubai (Dubai date 29 Nov)` });
    await run({ now: '2026-11-29T20:01:00Z', tz, label: `${tz}, 00:01 30 Nov in Dubai (Dubai date 30 Nov)` });
  }
} finally { await b.close(); await s.close(); }
