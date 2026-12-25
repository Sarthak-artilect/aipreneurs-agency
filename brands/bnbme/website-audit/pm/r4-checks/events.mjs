// F3 (events): every collection event in MEASUREMENT.md, plus the stay page's Reserve events, clicked on the real build; reads window.dataLayer.
import { serve, launchBrowser, open } from './lib.mjs';
const s = await serve(); const b = await launchBrowser();
const log = [];
const last = (page) => page.evaluate(() => (window.dataLayer || []).slice());
async function t(page, name, action, expect, valueLike) {
  const before = (await last(page)).length;
  await action(); await page.waitForTimeout(350);
  const ev = (await last(page)).slice(before);
  const hit = ev.filter((e) => e.event === expect);
  const ok = hit.length === 1 && (valueLike == null || String(hit[0].value) === valueLike);
  log.push(`${ok ? 'PASS' : 'FAIL'} ${expect}${valueLike ? ' (' + valueLike + ')' : ''}: ${name} -> ${JSON.stringify(ev.map((e) => [e.event, e.value]))}`);
}
try {
  // phone: sheet controls
  { const { ctx, page } = await open(b, s.base, '/stays/dubai/', 390, 844);
    await page.waitForTimeout(800);
    const c = (sel) => () => page.evaluate((x) => document.querySelector(x).click(), sel);
    await t(page, 'dates pill', c('[data-dates-open]'), 'collection_dates_open');
    await page.fill('input[name=in]', '2026-12-21'); await page.fill('input[name=out]', '2026-12-24');
    await t(page, 'Show homes (dates)', c('.sheet form [data-track="collection_dates_apply"]'), 'collection_dates_apply'); await page.waitForTimeout(500);
    await t(page, 'dates pill (again)', c('[data-dates-open]'), 'collection_dates_open'); await page.waitForTimeout(400);
    await t(page, 'Clear dates', c('[data-ds-clear]'), 'collection_dates_clear'); await page.waitForTimeout(500);
    await t(page, 'area chip', c('a[data-area="downtown"]'), 'collection_filter', 'area:downtown');
    await t(page, 'Filter & sort', c('[data-filter-open]'), 'collection_filter_open'); await page.waitForTimeout(400);
    await t(page, 'sort chip price', c('[data-sort-opt="price"]'), 'collection_sort', 'price');
    await t(page, 'sort chip rating', c('[data-sort-opt="rating"]'), 'collection_sort', 'rating');
    await t(page, 'bedrooms chip', c('[data-bed="2"]'), 'collection_filter', 'bedrooms:2');
    await t(page, 'sleeps chip', c('[data-sleeps="4"]'), 'collection_filter', 'sleeps:4');
    await t(page, 'feature chip', c('[data-feature="pets"]'), 'collection_filter', 'feature:pets');
    await t(page, 'map in the sheet', async () => { await page.evaluate(() => document.querySelector('.fs__map').addEventListener('click', (e) => e.preventDefault(), { once: true })); await page.evaluate(() => document.querySelector('.fs__map').click()); }, 'collection_map');
    await t(page, 'Clear all (sheet)', c('[data-clear]'), 'collection_clear'); await page.waitForTimeout(300);
    await t(page, 'Show homes (sheet)', c('[data-fs-show]'), 'collection_filter_apply'); await page.waitForTimeout(500);
    // applied filters: Clear all at the rail's start
    await page.evaluate(() => document.querySelector('a[data-area="downtown"]').click()); await page.waitForTimeout(300);
    await page.evaluate(() => { document.querySelector('[data-filter-open]').click(); }); await page.waitForTimeout(400); await page.evaluate(() => document.querySelector('[data-bed="1"]').click()); await page.waitForTimeout(300); await page.evaluate(() => document.querySelector('[data-fs-close]').click()); await page.waitForTimeout(500);
    await t(page, 'Clear all (rail)', c('.coll-applied__clear'), 'collection_clear');
    await t(page, 'card', async () => { await page.evaluate(() => { const a = document.querySelector('[data-list="a"] .card__link'); a.addEventListener('click', (e) => e.preventDefault(), { once: true }); a.click(); }); }, 'collection_card_open');
    await t(page, 'Show 32 more', c('[data-load-more]'), 'collection_load_more');
    await t(page, 'Show all 17', c('[data-ask-all]'), 'collection_ask_all');
    await t(page, 'WhatsApp ask', async () => { await page.evaluate(() => { const a = document.querySelector('[data-wa-ask]'); a.addEventListener('click', (e) => e.preventDefault(), { once: true }); a.click(); }); }, 'collection_ask_whatsapp');
    await t(page, 'area directory', async () => { await page.evaluate(() => document.querySelector('[data-area-link="palm-jumeirah"]').click()); }, 'collection_area_link', 'palm-jumeirah');
    await ctx.close(); }
  // desktop: Sort select, Filter, Map, crumb
  { const { ctx, page } = await open(b, s.base, '/stays/dubai/', 1440, 900);
    await page.waitForTimeout(800);
    await t(page, 'Sort select (change to price)', async () => { await page.selectOption('[data-sort]', 'price'); }, 'collection_sort', 'price');
    await t(page, 'Sort select (change to rating)', async () => { await page.selectOption('[data-sort]', 'rating'); }, 'collection_sort', 'rating');
    await t(page, 'Filter', async () => { await page.evaluate(() => document.querySelector('.tool--filter').click()); }, 'collection_filter_open');
    await page.evaluate(() => document.querySelector('[data-fs-close]').click()); await page.waitForTimeout(500);
    await t(page, 'Map', async () => { await page.evaluate(() => { const a = document.querySelector('.tool--map'); a.addEventListener('click', (e) => e.preventDefault(), { once: true }); a.click(); }); }, 'collection_map');
    await t(page, 'crumb Home', async () => { await page.evaluate(() => { const a = document.querySelector('.coll-crumbs a'); a.addEventListener('click', (e) => e.preventDefault(), { once: true }); a.click(); }); }, 'collection_crumb', 'Home');
    await ctx.close(); }
  // stay page
  { const { ctx, page } = await open(b, s.base, '/properties/1-bedroom-apartment-palm-jumeirah-dubai-c6fbb/', 390, 844);
    await page.waitForTimeout(600);
    await t(page, 'Reserve', async () => { await page.evaluate(() => document.querySelector('[data-reserve-main]').click()); }, 'pdp_reserve');
    await page.waitForTimeout(600);
    await t(page, 'drawer Reserve (a rate is picked)', async () => { await page.evaluate(() => document.querySelector('[data-reserve]').click()); }, 'drawer_reserve');
    await page.evaluate(() => document.querySelector('button[data-bag-close]').click()); await page.waitForTimeout(500);
    await page.evaluate(() => scrollTo(0, 1500)); await page.waitForTimeout(700);
    await t(page, 'bar Reserve', async () => { await page.evaluate(() => document.querySelector('[data-bar-btn]').click()); }, 'pdp_bar_reserve');
    await ctx.close(); }
  // 5f300 (check-in 30 Nov, fake clock 29 Nov: no rate picked): blocked Reserve, then the two rate radios
  { const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2, timezoneId: 'Asia/Dubai' });
    const page = await ctx.newPage(); await page.clock.install({ time: new Date('2026-11-29T10:00:00+04:00') });
    await page.goto(s.base + '/properties/1-bedroom-apartment-downtown-dubai-5f300/', { waitUntil: 'load' }); await page.clock.resume?.(); await page.waitForTimeout(1500);
    await page.evaluate(() => document.querySelector('[data-reserve-main]').click()); await page.waitForTimeout(800);
    await t(page, 'drawer Reserve with no rate', async () => { await page.evaluate(() => document.querySelector('[data-reserve]').click()); }, 'drawer_reserve_blocked');
    const dl = await last(page); log.push(`${dl.some((e) => e.event === 'drawer_reserve') ? 'FAIL' : 'PASS'} no drawer_reserve for the blocked tap`);
    await t(page, 'rate radio refundable', async () => { await page.click('.rate:has(input[value=refundable])'); }, 'drawer_rate', 'refundable');
    await t(page, 'rate radio non-refundable', async () => { await page.click('.rate:has(input[value=nonrefundable])'); }, 'drawer_rate', 'nonrefundable');
    await t(page, 'drawer Reserve with a rate', async () => { await page.evaluate(() => document.querySelector('[data-reserve]').click()); }, 'drawer_reserve');
    await ctx.close(); }
  console.log(log.join('\n'));
  console.log('FAILS:', log.filter((x) => x.startsWith('FAIL')).length, 'of', log.length);
} finally { await b.close(); await s.close(); }
