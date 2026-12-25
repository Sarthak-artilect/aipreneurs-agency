// Fix-round check (product): entry FLIP frames, sticky gallery, picker states, phone bar, lightbox at 390.
// node clients/onlywhatsneeded/audit/pdp-fix-check.mjs [outDir]   (run from the brand root; expects a built dist:
// npm run build -- onlywhatsneeded). Paths resolve from this file, so the cwd does not matter. outDir defaults to
// clients/onlywhatsneeded/audit/pdp-fix.
import { preview } from 'vite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchBrowser } from '../../../engine/tools/launch.js';
const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../preview');
const out = path.resolve(process.argv[2] || path.join(here, 'pdp-fix'));
fs.mkdirSync(out, { recursive: true });
if (!fs.existsSync(path.join(root, 'dist/products/whey-protein-2/index.html'))) { console.error('no dist: run npm run build -- onlywhatsneeded first'); process.exit(1); }
const server = await preview({ root, configFile: path.join(root, 'vite.config.js'), preview: { port: 4359, strictPort: false } });
const base = server.resolvedUrls.local[0].replace(/\/$/, '');
const browser = await launchBrowser();
const slow = (page, t) => page.evaluate(async (t) => { const y0 = scrollY; for (let k = 1; k <= 12; k++) { scrollTo(0, y0 + ((t - y0) * k) / 12); await new Promise((r) => setTimeout(r, 40)); } }, t);
{ // desktop
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => console.log('pageerror', e.message));
  await page.goto(`${base}/products/whey-protein-2/`, { waitUntil: 'load' }); await page.waitForTimeout(2500);
  const bandAt = (label) => page.evaluate((label) => { const b = document.querySelector('[data-stamp-band]'), r = b.getBoundingClientRect(), g = document.querySelector('[data-gal]').getBoundingClientRect();
    return `${label} band op=${getComputedStyle(b).opacity} vis=${getComputedStyle(b).visibility} right=${Math.round(r.right)} galRight=${Math.round(g.right)} secTop=${Math.round(document.querySelector('[data-stamps]').getBoundingClientRect().top)}`; }, label).then(console.log);
  await slow(page, 700); await page.waitForTimeout(700); await page.screenshot({ path: `${out}/d-sticky.png` }); await bandAt('y700');
  const top = await page.evaluate(() => Math.round(document.querySelector('[data-stamps]').getBoundingClientRect().top + scrollY));
  await slow(page, top + 10); await page.waitForTimeout(900);
  console.log('pin fit', await page.evaluate(() => { const q = (s) => Math.round(document.querySelector(s).getBoundingClientRect().bottom);
    return `note=${q('[data-stamp-band] .sreport__note')} fail=${q('.stamps__fail')} limit=${innerHeight}`; }));
  for (const [i, d] of [-880, -650, -400, -150].entries()) { await slow(page, top + d); await page.waitForTimeout(800); await page.screenshot({ path: `${out}/d-entry-${i}.png` }); }
  await slow(page, top + 1400); await page.waitForTimeout(900); await page.screenshot({ path: `${out}/d-done.png` });
  await slow(page, 0); await page.waitForTimeout(600);
  const pickState = async (label) => console.log(label, JSON.stringify(await page.evaluate(() => ({
    h1: document.querySelector('#pdp-h').textContent.trim(), title: document.title,
    hl: [...document.querySelectorAll('[data-buy-hl] li')].map((li) => li.textContent.trim()).join(' | '),
    plabel: document.querySelector('[data-gal-plabel]').hidden ? '' : document.querySelector('[data-gal-plabel]').textContent,
    price: document.querySelector('[data-buy-price]').textContent, kg: document.querySelector('[data-buy-kg]')?.textContent,
    meta: document.querySelector('[data-buy-meta]').textContent.replace(/\s+/g, ' ').trim(), metaHidden: document.querySelector('[data-buy-meta]').hidden,
    shared: !document.querySelector('[data-buy-shared]').hidden, btn: document.querySelector('[data-order]').textContent, dis: document.querySelector('[data-order]').disabled,
    sizes: [...document.querySelectorAll('[data-kg]')].map((k) => k.hidden ? '-' : k.textContent).join(' | '),
    packs: [...document.querySelectorAll('[data-pick-packs] .pick__t')].map((t) => t.textContent).join(' | '),
    bar: [...document.querySelectorAll('[data-obar] [data-obar-n],[data-obar] [data-obar-v],[data-obar] [data-obar-p]')].map((e) => e.textContent).join(' / '),
    barDis: document.querySelector('[data-obar] button').disabled, barTitle: document.querySelector('[data-obar] button').dataset.title,
  }))));
  await pickState('default');
  const click = (name, v) => page.click(`input[name="pick-${name}"][value="${v}"]`, { force: true });
  await click('size', '2 Kg'); await pickState('2kg');
  await click('size', '500g'); await pickState('500g');
  await click('type', 'Isolate'); await pickState('isolate500');
  await click('size', '1 Kg'); await pickState('isolate1kg(null)');
  await page.locator('.buy').screenshot({ path: `${out}/d-null.png` });
  await click('type', 'Concentrate'); await click('flavour', 'Unflavoured'); await pickState('unflav1kg');
  await page.click('input[name="pick-pack"][value="1"]', { force: true }); await pickState('unflav1kg-nolecithin');
  await page.locator('.buy').screenshot({ path: `${out}/d-unflav.png` });
  await ctx.close();
}
{ // phone lightbox
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await page.goto(`${base}/products/whey-protein-2/`, { waitUntil: 'load' }); await page.waitForTimeout(1500);
  await page.click('.gal__zoom'); await page.waitForTimeout(800);
  await page.screenshot({ path: `${out}/m-lbox-1.png` });
  await page.click('.lbox [data-lb="1"]'); await page.waitForTimeout(500);
  console.log('lbox', await page.evaluate(() => { const d = document.querySelector('.lbox'), r = d.getBoundingClientRect(); return `${r.width}x${r.height} ${d.querySelector('.lbox__n').textContent} ${getComputedStyle(d.querySelector('.lbox__img')).touchAction}`; }));
  await page.screenshot({ path: `${out}/m-lbox-2.png` });
  await page.keyboard.press('Escape');
  await page.click('input[name="pick-size"][value="2 Kg"]', { force: true });
  await page.evaluate(() => scrollTo(0, 2600)); await page.waitForTimeout(900);
  await page.screenshot({ path: `${out}/m-bar.png` });
  await ctx.close();
}
await browser.close(); await server.close(); process.exit(0);
