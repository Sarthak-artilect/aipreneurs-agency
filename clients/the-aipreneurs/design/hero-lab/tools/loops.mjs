// Counts the page's requestAnimationFrame callbacks per frame, before and after the things that break a loop:
// the hero scrolled out of view and back (fast), the tab hidden and shown, a long idle. A loop that is started twice
// shows up as more callbacks per frame than at rest, and the scene then runs that many times faster.
// node tools/loops.mjs [url=http://127.0.0.1:4520/] [desk|phone]
import { chromium } from 'playwright';
const [url = 'http://127.0.0.1:4520/', kind = 'desk'] = process.argv.slice(2); const phone = kind === 'phone';
// HEADFUL=1 opens a real window (Playwright's own Chromium, not the user's profile): only a real window hides a tab when
// another comes to the front, which is the case the fake hide below cannot reach.
const b = await chromium.launch({ headless: !process.env.HEADFUL, executablePath: process.env.CHROMIUM || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', args: ['--use-angle=metal', '--ignore-gpu-blocklist'] });
const ctx = await b.newContext({ viewport: phone ? { width: 390, height: 844 } : { width: 1440, height: 900 }, deviceScaleFactor: phone ? 2 : 1, isMobile: phone, hasTouch: phone });
await ctx.addInitScript(() => {
  // count callbacks per painted frame; keep the native scheduling
  const raf = window.requestAnimationFrame.bind(window); let n = 0; const hist = [];
  window.requestAnimationFrame = (cb) => raf((t) => { n++; cb(t); });
  let lastT = performance.now();
  const meter = () => { const t = performance.now(); if (t - lastT >= 1000) { hist.push(n); n = 0; lastT = t; if (hist.length > 60) hist.shift(); } raf(meter); };
  raf(meter);
  window.__rafPerSec = () => hist.slice(-3);
  // a fake tab hide / show: the page sees document.hidden flip and gets visibilitychange
  let hidden = false; Object.defineProperty(document, 'hidden', { get: () => hidden, configurable: true }); Object.defineProperty(document, 'visibilityState', { get: () => (hidden ? 'hidden' : 'visible'), configurable: true });
  window.__hide = (v) => { hidden = v; document.dispatchEvent(new Event('visibilitychange')); };
  // did the browser itself ever hide the page? (real tab switches)
  window.__vis = []; document.addEventListener('visibilitychange', () => window.__vis.push(document.visibilityState + '@' + Math.round(performance.now())));
});
const pg = await ctx.newPage(); const errs = []; pg.on('pageerror', (e) => errs.push(String(e).slice(0, 200)));
await pg.goto(url, { waitUntil: 'load' }); await pg.waitForTimeout(3500);
const read = async (label) => { const v = await pg.evaluate(() => window.__rafPerSec()); console.log(label.padEnd(44), 'rAF callbacks / s:', v.join(' ')); return v; };
const settle = (ms = 3200) => pg.waitForTimeout(ms);
const scrollTo = (y) => pg.evaluate((y) => scrollTo(0, y), y);
const heroH = await pg.evaluate(() => document.querySelector('#hero').offsetHeight);
await read('rest, hero on screen');
// 1. hero out of view and back, six times, fast (the stage leaves and re-enters the viewport within a frame or two)
for (let i = 0; i < 6; i++) { await scrollTo(heroH + 2000); await pg.waitForTimeout(40); await scrollTo(heroH * 0.3); await pg.waitForTimeout(40); }
await settle(); await read('after 6 fast out-and-back scrolls');
// 2. tab hidden and shown, six times, with the hero on screen
for (let i = 0; i < 6; i++) { await pg.evaluate(() => window.__hide(true)); await pg.waitForTimeout(60); await pg.evaluate(() => window.__hide(false)); await pg.waitForTimeout(60); }
await settle(); await read('after 6 hide/show cycles');
// 3. both at once: hide while the hero is off screen, show, then scroll back
for (let i = 0; i < 4; i++) { await scrollTo(heroH + 2000); await pg.evaluate(() => window.__hide(true)); await pg.waitForTimeout(60); await pg.evaluate(() => window.__hide(false)); await scrollTo(heroH * 0.3); await pg.waitForTimeout(60); }
await settle(); await read('after 4 hide-away-show-back cycles');
// 4. a real tab switch: another tab comes to the front, so requestAnimationFrame stops for this page (the fake hide above
//    cannot do that), then this page comes back. Six times, twice.
await scrollTo(heroH * 0.3); await settle(1500); await read('before real tab switches');
const other = await ctx.newPage(); await other.goto('about:blank');
for (let i = 0; i < 6; i++) { await other.bringToFront(); await other.waitForTimeout(400); await pg.bringToFront(); await pg.waitForTimeout(400); }
await settle(); await read('after 6 real tab switches');
for (let i = 0; i < 6; i++) { await other.bringToFront(); await other.waitForTimeout(400); await pg.bringToFront(); await pg.waitForTimeout(400); }
await settle(); await read('after 12 real tab switches');
await other.close();
// 5. the real sequence, as the page sees it: while a tab is hidden no frame runs at all, so "hidden" and "visible" arrive
//    with no animation frame between them. Six such pairs in one task.
await read('before hide+show with no frame between');
for (let i = 0; i < 6; i++) { await pg.evaluate(() => { window.__hide(true); window.__hide(false); }); await pg.waitForTimeout(300); }
await settle(); await read('after 6 hide+show pairs (no frame between)');
console.log('visibility events seen by the page:', await pg.evaluate(() => window.__vis.length), (await pg.evaluate(() => window.__vis.slice(-4))).join(' '));
console.log('page errors:', errs.length ? errs : 'none');
await Promise.race([ctx.close(), new Promise((r) => setTimeout(r, 3000))]); await Promise.race([b.close(), new Promise((r) => setTimeout(r, 3000))]); process.exit(0);
