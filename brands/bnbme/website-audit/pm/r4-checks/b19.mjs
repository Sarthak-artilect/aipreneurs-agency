// B19 + B20 + B2 line text: 8f022 after a date pick (real pick through the dates sheet), the results line text before/after/cleared, the coll-areas note, the coll:top offset.
import { serve, launchBrowser, open } from './lib.mjs';
const s = await serve(); const b = await launchBrowser();
try {
  const { ctx, page } = await open(b, s.base, '/stays/dubai/', 390, 844);
  await page.waitForTimeout(1200);
  const line = () => page.evaluate(() => ({ line: document.querySelector('[data-line]').textContent, count: document.querySelector('[data-count]').textContent, oneLine: document.querySelector('[data-line]').getBoundingClientRect().height <= 19 }));
  console.log('before pick:', JSON.stringify(await line()));
  await page.evaluate(() => document.querySelector('[data-dates-open]').click()); await page.waitForTimeout(500);
  await page.fill('input[name=in]', '2026-12-21'); await page.fill('input[name=out]', '2026-12-24');
  await page.evaluate(() => document.querySelector('.sheet form button[type=submit]').click()); await page.waitForTimeout(800);
  console.log('after pick (21-24 Dec):', JSON.stringify(await line()), 'pill:', await page.evaluate(() => document.querySelector('[data-pill-text]').textContent));
  await page.evaluate(() => document.querySelector('a[data-area="dubai-marina"]').click()); await page.waitForTimeout(1500);
  const n = await page.evaluate(() => { const c = document.querySelector('[data-list="a"] .card, [data-list="b"] .card'); const all = [...document.querySelectorAll('[data-list="a"] .card, [data-list="b"] .card')]; const x = all.find((c) => c.dataset.handle.endsWith('8f022')); return { cards: all.length, found: !!x, differs: x?.hasAttribute('data-differs'), note: x ? getComputedStyle(x.querySelector('[data-price]'), '::after').content : null, price: x?.querySelector('[data-price]').textContent, lastPriced: all.at(-1).dataset.handle.slice(-5) }; });
  console.log('Dubai Marina after a date pick:', JSON.stringify(n));
  await page.evaluate(() => document.querySelector('a[data-area="dubai-marina"]').click()); await page.waitForTimeout(800);
  await page.evaluate(() => { document.querySelector('[data-dates-open]').click(); }); await page.waitForTimeout(500);
  await page.evaluate(() => document.querySelector('[data-ds-clear]').click()); await page.waitForTimeout(600);
  console.log('after clear:', JSON.stringify(await line()));
  // B5/A5: Dubai Marina without dates: 8f022 is the last priced card
  await page.evaluate(() => document.querySelector('a[data-area="dubai-marina"]').click()); await page.waitForTimeout(1500);
  console.log('Dubai Marina (no dates):', JSON.stringify(await page.evaluate(() => { const all = [...document.querySelectorAll('[data-list="a"] .card, [data-list="b"] .card')]; return { n: all.length, order: all.map((c) => c.dataset.handle.slice(-5)), price8f022: all.at(-1).querySelector('[data-price]').textContent.trim() }; })));
  // B20
  console.log('coll-areas note:', await page.evaluate(() => document.querySelector('.coll-areas__other')?.textContent));
  // coll:top: scroll down, pick an area, the results line shows under the stuck pill
  await page.evaluate(() => document.querySelector('a[data-area="dubai-marina"]').click()); await page.waitForTimeout(800);
  await page.evaluate(() => scrollTo(0, 2500)); await page.waitForTimeout(500);
  await page.evaluate(() => { document.querySelector('[data-area-link="downtown"]').click(); }); await page.waitForTimeout(1200);
  console.log('after an area pick from the area directory (scrolled down): results line top', await page.evaluate(() => Math.round(document.querySelector('.coll-results').getBoundingClientRect().top)), 'pill stuck bottom', await page.evaluate(() => Math.round(document.querySelector('.coll-pill').getBoundingClientRect().bottom)), 'scrollY', await page.evaluate(() => Math.round(scrollY)));
  await ctx.close();
} finally { await b.close(); await s.close(); }
