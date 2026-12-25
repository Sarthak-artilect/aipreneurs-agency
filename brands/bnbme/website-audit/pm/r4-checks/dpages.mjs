// D2, D4, D5 (stay pages) and E1-E3 (home) on the real build. Usage: node dpages.mjs
import { serve, launchBrowser, SHOTS } from './lib.mjs';
import fs from 'node:fs';
import { createRequire } from 'node:module';
const S = JSON.parse(fs.readFileSync(new URL('../../../source/stay-prices.json', import.meta.url), 'utf8'));
const C6 = '1-bedroom-apartment-palm-jumeirah-dubai-c6fbb', F3 = '1-bedroom-apartment-downtown-dubai-5f300';
const s = await serve(); const b = await launchBrowser();
const NOW = '2026-11-29T10:00:00+04:00';
async function openPage(url, w, h, { clock = true, dpr } = {}) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: w < 768, hasTouch: w < 768, deviceScaleFactor: dpr ?? (w < 768 ? 2 : 1), timezoneId: 'Asia/Dubai' });
  const page = await ctx.newPage();
  if (clock) await page.clock.install({ time: new Date(NOW) });
  await page.goto(s.base + url, { waitUntil: 'load' }); if (clock) await page.clock.resume?.();
  await page.waitForTimeout(1500);
  return { ctx, page };
}
const R = (x) => Math.round(x * 10) / 10;
try {
  // D4 + D2 on c6fbb (13 Dec: 14 days away on 29 Nov)
  { const { ctx, page } = await openPage(`/properties/${C6}/`, 390, 844);
    const m = await page.evaluate(() => { const q = (s) => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return [R(r.top), R(r.bottom)]; }; const R = (x) => Math.round(x * 10) / 10;
      return { consent: q('[data-consent]'), h1: q('.pdp-h1'), rating: q('.pdp-rate'), price: q('[data-pdp-price]'), dates: q('.pdp-dates'), guests: q('.pdp-guests'), reserve: q('.pdp-reserve'), policy: q('.pdp-policy'), pay: q('.pdp-pay'), payText: document.querySelector('.pdp-pay').textContent, payOff: document.querySelector('.pdp-pay').hasAttribute('data-off'), priceText: document.querySelector('[data-pdp-price]').textContent, datesText: document.querySelector('.pdp-dates__v').textContent }; });
    const above = ['h1', 'rating', 'price', 'dates', 'guests', 'reserve', 'policy', 'pay'].map((k) => [k, m[k], m[k][1] <= m.consent[0]]);
    console.log('D4 c6fbb 390x844 (bar showing, bar top', m.consent[0] + '):', JSON.stringify(above), '| price:', m.priceText, '| dates:', m.datesText, '| 25% line:', m.payText, 'hidden:', m.payOff);
    await page.screenshot({ path: `${SHOTS}/stay-c6fbb-390x844.png` });
    // drawer on c6fbb
    await page.evaluate(() => document.querySelector('.pdp-reserve').click()); await page.waitForTimeout(800);
    const d1 = await page.evaluate(() => ({ checked: document.querySelector('.rates input:checked')?.value || 'none', tags: [...document.querySelectorAll('.bag .needs-input')].map((x) => x.textContent), in: document.querySelector('[data-date=in]').value }));
    console.log('D2 c6fbb drawer (29 Nov):', JSON.stringify(d1));
    await ctx.close(); }
  // 5f300 (30 Nov): the line hidden, space stays, no rate, Reserve asks
  { const { ctx, page } = await openPage(`/properties/${F3}/`, 390, 844);
    const pay = await page.evaluate(() => { const e = document.querySelector('.pdp-pay'); const r = e.getBoundingClientRect(); return { off: e.hasAttribute('data-off'), aria: e.getAttribute('aria-hidden'), vis: getComputedStyle(e).visibility, h: r.height, w: r.width }; });
    console.log('D2 5f300 25% line (29 Nov, check-in 30 Nov):', JSON.stringify(pay));
    await page.evaluate(() => document.querySelector('.pdp-reserve').click()); await page.waitForTimeout(800);
    const drawer = (tag) => page.evaluate((tag) => ({ step: tag, checked: document.querySelector('.rates input:checked')?.value || 'none', tags: [...document.querySelectorAll('.bag .needs-input')].map((x) => x.textContent), in: document.querySelector('[data-date=in]').value, alert: document.querySelector('.bag [role=alert]')?.textContent || null }), tag);
    console.log(' ', JSON.stringify(await drawer('open')));
    await page.evaluate(() => document.querySelector('[data-reserve]').click()); await page.waitForTimeout(400);
    const afterReserve = await page.evaluate(() => ({ open: !document.querySelector('.bag').hidden, alert: document.querySelector('.bag [role=alert]')?.textContent, focus: document.activeElement?.name + ':' + document.activeElement?.value }));
    console.log('  Reserve with no rate:', JSON.stringify(afterReserve));
    const setIn = async (v) => { await page.evaluate((v) => { const i = document.querySelector('[data-date=in]'); i.value = v; i.dispatchEvent(new Event('change', { bubbles: true })); }, v); await page.waitForTimeout(300); };
    await setIn('2026-12-20'); console.log(' ', JSON.stringify(await drawer('check-in 20 Dec (outside)')));
    await setIn('2026-12-02'); console.log(' ', JSON.stringify(await drawer('check-in 2 Dec (inside)')));
    await page.evaluate(() => document.querySelector('.rates input[value=nonrefundable]').click()); await page.waitForTimeout(300);
    console.log(' ', JSON.stringify(await drawer('non-refundable picked inside the limit')));
    await setIn('2026-12-22'); console.log(' ', JSON.stringify(await drawer('check-in 22 Dec (outside; non-refundable stays)')));
    await setIn('2026-12-01'); await page.evaluate(() => document.querySelector('.rates input[value=refundable]').click()); await page.waitForTimeout(200);
    console.log(' ', JSON.stringify(await drawer('refundable picked at 1 Dec (inside; stays until check-in changes)')));
    await setIn(''); console.log(' ', JSON.stringify(await drawer('check-in cleared')));
    await page.screenshot({ path: `${SHOTS}/stay-drawer-5f300-390.png` });
    await ctx.close(); }
  // D5: the sticky Reserve bar
  { const { ctx, page } = await openPage(`/properties/${C6}/`, 390, 844);
    await page.evaluate(() => { document.querySelector('[data-consent] [data-consent-accept], [data-consent] button')?.click(); });
    await page.evaluate(() => scrollTo(0, 1400)); await page.waitForTimeout(900);
    const bar = await page.evaluate(() => { const e = document.querySelector('.reserve-bar'); const r = e.getBoundingClientRect(); const c = document.querySelector('[data-consent]'); return { on: e.classList.contains('is-on'), h: R(r.height), top: R(r.top), text: e.textContent.trim().replace(/\s+/g, ' '), consent: c && getComputedStyle(c).display !== 'none' ? R(c.getBoundingClientRect().height) : 0 }; function R(x) { return Math.round(x * 10) / 10; } });
    console.log('D5 sticky Reserve bar:', JSON.stringify(bar));
    await ctx.close(); }
  // E: home
  { const { ctx, page } = await openPage('/', 390, 844, { clock: false });
    const e = await page.evaluate(() => {
      const R = (x) => Math.round(x * 10) / 10; const q = (s) => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return [R(r.top + scrollY), R(r.bottom + scrollY)]; };
      const fav = document.querySelector('[data-section="favourites"]'); const cards = fav.querySelector('.cards'); const gap = getComputedStyle(cards).rowGap;
      const first = fav.querySelector('.card').getBoundingClientRect(); const fp = fav.querySelector('.card__price').getBoundingClientRect();
      const rail = (id) => [...document.querySelectorAll(`[data-section="${id}"] .card`)].map((c) => c.dataset.handle.slice(-5));
      return { consent: q('[data-consent]'), h1: q('.hero__h1'), search: q('.hsearch'), proof: q('.hero__proof'), caption: document.querySelector('[data-caption]').textContent.trim().replace(/\s+/g, ' '), capBox: q('[data-caption]'), favH: R(fav.getBoundingClientRect().height), gap, firstCardTop: R(first.top + scrollY), firstPriceBottom: R(fp.bottom + scrollY), rails: { favourites: rail('favourites'), palm: rail('palm'), downtown: rail('downtown'), 'marina-bay': rail('marina-bay'), groups: rail('groups') }, riyadh: [...document.querySelectorAll('[data-section="riyadh"] .card')].map((c) => [c.dataset.handle.slice(-5), c.querySelector('[data-price]').textContent.trim()]), favPrices: [...fav.querySelectorAll('.card')].map((c) => [c.dataset.handle.slice(-5), c.querySelector('[data-price]').textContent.trim()]) };
    });
    console.log('E1 favourites row gap', e.gap, 'section height', e.favH, '(870 limit; plan 1.0 screen = 844)');
    console.log('E2 390x844 bar top', e.consent[0], 'h1', e.h1, 'search', e.search, 'proof', e.proof, 'first card top', e.firstCardTop, 'first price bottom', e.firstPriceBottom, '(1.2 screens = 1013)', 'caption:', e.caption, e.capBox);
    const P = (h) => Object.entries(S.homes).find(([k]) => k.endsWith('-' + h))[1].label;
    const bad = [...e.favPrices, ...e.riyadh].filter(([h, t]) => P(h) !== t);
    const counts = Object.fromEntries(Object.entries(e.rails).map(([k, v]) => [k, v.length]));
    const nightly = Object.values(e.rails).flat().filter((h) => ['8f022', 'f937f'].includes(h));
    console.log('E3 rail sizes', JSON.stringify(counts), 'with 8f022/f937f:', nightly.length, '| favourites + Riyadh prices vs stay-prices.json: mismatches', bad.length, JSON.stringify(bad), '| Riyadh', JSON.stringify(e.riyadh), '| favs', JSON.stringify(e.favPrices));
    await page.screenshot({ path: `${SHOTS}/home-390x844.png` });
    await ctx.close(); }
} finally { await b.close(); await s.close(); }
