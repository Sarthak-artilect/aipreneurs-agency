// Checks the desktop "Scroll" cursor disc over the hero (black, white and green stages), over the CTA, and past the hero.
// node tools/cursor-check.mjs [url] [outDir]   (run from full-site/preview so playwright resolves)
import { chromium } from 'playwright';
const URL = process.argv[2] || 'http://localhost:4520/';
const OUT = process.argv[3] || '../../shots/qa';
const b = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
const pg = await b.newPage({ viewport: { width: 1440, height: 900 }, hasTouch: false });
const errs = []; pg.on('pageerror', e => errs.push(String(e))); pg.on('console', m => m.type() === 'error' && errs.push(m.text()));
await pg.goto(URL, { waitUntil: 'networkidle' }); await pg.waitForTimeout(1500);
const state = async (tag) => pg.evaluate((tag) => {
  const d = document.querySelector('.cursor-disc'); if (!d) return { tag, disc: 'none' };
  const cs = getComputedStyle(d), hero = document.querySelector('#hero');
  return { tag, opacity: +(+cs.opacity).toFixed(2), label: d.textContent.trim(), scheme: d.dataset.scheme, aside: d.classList.contains('is-aside'),
    heroScheme: hero && hero.dataset.scheme, zoneCursor: getComputedStyle(hero).cursor, under: (document.elementFromPoint(720, 660)?.closest('[data-cursor]') || {}).id || 'none' };
}, tag);
const wiggle = async (x, y) => { for (let i = 0; i < 20; i++) { await pg.mouse.move(x + i, y + i); await pg.waitForTimeout(50); } await pg.waitForTimeout(700); };
const log = [];
await wiggle(700, 600); log.push(await state('hero-top')); await pg.screenshot({ path: `${OUT}/cursor-hero-top.jpg`, type: 'jpeg', quality: 80 });
const btn = await pg.$('#hero .c-btn'); if (btn) { const bb = await btn.boundingBox(); await wiggle(bb.x + bb.width / 2 - 10, bb.y + bb.height / 2 - 10); log.push(await state('hero-cta')); }
const runway = await pg.evaluate(() => document.querySelector('#hero').getBoundingClientRect().height);
await pg.evaluate((y) => window.scrollTo(0, y), runway * 0.4); await pg.waitForTimeout(400);
await wiggle(700, 640); log.push(await state('hero-white')); await pg.screenshot({ path: `${OUT}/cursor-hero-white.jpg`, type: 'jpeg', quality: 80 });
await pg.evaluate((y) => window.scrollTo(0, y), runway * 0.78); await pg.waitForTimeout(400);
await wiggle(700, 640); log.push(await state('hero-green')); await pg.screenshot({ path: `${OUT}/cursor-hero-green.jpg`, type: 'jpeg', quality: 80 });
await pg.evaluate(() => document.querySelector('#hero').nextElementSibling.scrollIntoView()); await pg.waitForTimeout(400);
await wiggle(700, 500); log.push(await state('after-hero'));
console.log(JSON.stringify({ errs, log }, null, 1));
await Promise.race([b.close(), new Promise(r => setTimeout(r, 3000))]); process.exit(0);
