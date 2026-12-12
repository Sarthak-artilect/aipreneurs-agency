// Frames of the opening cover on its clock (no input), then one hurried run (a wheel tick at .6 s). Desktop or phone.
// node tools/cover-check.mjs [url] [outDir] [desk|phone]   (run from full-site/preview so playwright resolves)
import { chromium } from 'playwright';
const [url = 'http://127.0.0.1:4520/', out = '../../shots/qa', kind = 'desk'] = process.argv.slice(2); const phone = kind === 'phone';
const b = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
const ctx = await b.newContext({ viewport: phone ? { width: 390, height: 844 } : { width: 1440, height: 900 }, deviceScaleFactor: phone ? 2 : 1, isMobile: phone, hasTouch: phone });
const errs = []; const log = [];
const state = (pg) => pg.evaluate(() => { const c = document.querySelector('#cover'), hd = document.querySelector('#header-root'); const shown = (el) => { const m = new DOMMatrix(getComputedStyle(el).transform); return Math.abs(m.m41) < 2 && Math.abs(m.m42) < 2; }; return { cover: c ? c.className.replace('hd-cover', '').trim() : 'none', wm: c && shown(c.querySelector('.hd-cover__wm svg')), lines: [...document.querySelectorAll('.hd-ln > span')].filter(shown).length, bgScale: c && getComputedStyle(c.querySelector('.hd-cover__bg')).transform, header: hd && getComputedStyle(hd).opacity, covered: document.querySelector('.hc-root').classList.contains('is-covered'), copyOpacity: getComputedStyle(document.querySelector('.c-copy')).opacity, h1s: document.querySelectorAll('h1').length }; });
const slow = async (pg) => { if (!process.env.SLOW) return; const c = await ctx.newCDPSession(pg); await c.send('Network.enable'); await c.send('Network.emulateNetworkConditions', { offline: false, latency: 400, downloadThroughput: 50 * 1024, uploadThroughput: 20 * 1024 }); };
let pg = await ctx.newPage(); await slow(pg); pg.on('pageerror', (e) => errs.push(String(e))); pg.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
const t0 = Date.now(); await pg.goto(url, { waitUntil: process.env.SLOW ? 'commit' : 'domcontentloaded' });
for (const at of (process.env.SLOW ? [1000, 3000, 5000, 7000, 9000, 12000, 15000, 18000] : [400, 1200, 2400, 3300, 4100, 4600, 5300, 6500])) {
  const wait = at - (Date.now() - t0); if (wait > 0) await pg.waitForTimeout(wait);
  await pg.screenshot({ path: `${out}/cover-${kind}-${String(at).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 80 });
  log.push({ at, ...(await state(pg)) });
}
await pg.close();
// hurried: a wheel tick at .6 s
pg = await ctx.newPage(); await slow(pg); pg.on('pageerror', (e) => errs.push(String(e)));
const t1 = Date.now(); await pg.goto(url, { waitUntil: 'domcontentloaded' }); await pg.waitForTimeout(600);
if (phone) { await pg.touchscreen.tap(200, 600); } else { await pg.mouse.move(700, 500); await pg.mouse.wheel(0, 120); }
for (const at of [1000, 1600, 2400]) { const wait = at - (Date.now() - t1); if (wait > 0) await pg.waitForTimeout(wait); log.push({ hurried: at, ...(await state(pg)) }); }
await pg.screenshot({ path: `${out}/cover-${kind}-hurried.jpg`, type: 'jpeg', quality: 80 });
console.log(JSON.stringify({ errs, log }));
await Promise.race([b.close(), new Promise((r) => setTimeout(r, 3000))]); process.exit(0);
