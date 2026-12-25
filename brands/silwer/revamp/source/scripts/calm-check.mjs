// Calm until touched (DESIGN-DIRECTION §3, owner rule): on the BUILT home, collection and product page (Ink Blue; the
// other four product pages are the same template), nothing runs at rest.
// Guards lib/motion.js calmWhenIdle (it parks ScrollTrigger's keep-alive frame loop and its 250 ms sync check, which
// it recognises by what they do, so a GSAP update could break it without an error). Per page, at 390 × 844 (native
// scroll) and 1440 × 900 (Lenis):
//   1. home: the Settle (the timed opening, O → C) plays and finishes with NO input;
//   2. at rest (load, then nothing for 4 s: the last reveal has ended, GSAP's ticker has gone to sleep by itself, about
//      2 s after its last tween, and the 1.5 s park has passed): 0 animation frames requested and 0 DOM writes over 3 s;
//   3. after a scroll (it wakes ScrollTrigger), the page answers it (the sticky bar / Side by Side state / Measured: the
//      rows above the line drawn and the row being read lit), then parks
//      again: 0 frames and 0 DOM writes over 3 s;
//   4. product only, rest WITH THE SECTION ON SCREEN (fix round 1, B2): parked mid-Measured (the drop row half-way
//      across its line, its line half drawn) and parked on Tap a part after a tap (a part lifted, its tag shown): 0
//      frames and 0 DOM writes over 3 s each. Timer callbacks (setTimeout / setInterval firing) are counted and printed
//      too: a 250 ms no-op sync tick is expected (lib/motion.js parks its work, not its timer).
// Run from the repo root after `npm run build -- silwer`:  node clients/silwer/preview/scripts/calm-check.mjs
// Exits 1 on any failure.
import { preview } from 'vite';
import path from 'node:path';
import { chromium } from 'playwright';

const here = path.dirname(new URL(import.meta.url).pathname);
const root = path.resolve(here, '..');
const server = await preview({ root, configFile: path.join(root, 'vite.config.js'), logLevel: 'warn', preview: { port: 4391, strictPort: false } });
const base = server.resolvedUrls.local[0].replace(/\/$/, '');
const browser = await chromium.launch({ channel: process.env.PW_CHANNEL || 'chrome' }).catch(() => chromium.launch());

// Before any page script: count every frame request that gets past the page's own wrappers, and every DOM write.
const PROBE = () => {
  const raf = window.requestAnimationFrame.bind(window);
  window.__calm = { frames: 0, writes: 0, timers: 0, what: [] };
  window.requestAnimationFrame = (cb) => { window.__calm.frames++; return raf(cb); };
  const st = window.setTimeout, si = window.setInterval;
  window.setTimeout = (fn, ...a) => st(typeof fn === 'function' ? (...x) => { window.__calm.timers++; return fn(...x); } : fn, ...a);
  window.setInterval = (fn, ...a) => si(typeof fn === 'function' ? (...x) => { window.__calm.timers++; return fn(...x); } : fn, ...a);
  new MutationObserver((ms) => {
    window.__calm.writes += ms.length;
    for (const m of ms.slice(0, 3)) if (window.__calm.what.length < 6) window.__calm.what.push(`${m.type} ${m.target.nodeName?.toLowerCase?.() || ''}.${(m.target.className?.baseVal ?? m.target.className ?? '').toString().split(' ')[0]} ${m.attributeName || ''}`);
  }).observe(document, { subtree: true, childList: true, attributes: true, characterData: true });
};
const window3s = async (page) => {
  await page.evaluate(() => { window.__calm.frames = 0; window.__calm.writes = 0; window.__calm.timers = 0; window.__calm.what = []; });
  await page.waitForTimeout(3000);
  return page.evaluate(() => ({ ...window.__calm }));
};

const results = [];
const check = (name, ok, detail) => { results.push(ok); console.log(`  ${ok ? '✓' : '✗'} ${name}${detail ? ` · ${detail}` : ''}`); };

const ONLY = process.env.CALM_PAGES ? process.env.CALM_PAGES.split(',') : null; // e.g. CALM_PAGES=product
for (const [page, route] of [['home', '/'], ['collection', '/collections/all/'], ['product', '/products/silwer-active-ink-blue/']].filter(([k]) => !ONLY || ONLY.includes(k))) {
  for (const [W, H, phone] of [[390, 844, true], [1440, 900, false]]) {
    console.log(`${page} ${W}×${H}`);
    const ctx = await browser.newContext({ viewport: { width: W, height: H }, ...(phone ? { isMobile: true, hasTouch: true } : {}) });
    await ctx.addInitScript(PROBE);
    const p = await ctx.newPage();
    await p.goto(base + route, { waitUntil: 'load' });

    if (page === 'home') {
      // The Settle: the hero layers swap in and close O → C by themselves. Poll with timers only (no frames).
      const settle = await p.evaluate(() => new Promise((resolve) => {
        const stack = document.querySelector('#teardown .stack');
        const seen = new Set(); const t0 = performance.now();
        const poll = () => {
          const l = stack.querySelector('.stack__part--outsole');
          seen.add(getComputedStyle(l).transform);
          const done = stack.dataset.state === 'C' && !stack.classList.contains('is-pending');
          if (done || performance.now() - t0 > 9000) resolve({ done, ms: Math.round(performance.now() - t0), poses: seen.size });
          else setTimeout(poll, 40);
        };
        poll();
      }));
      check('the Settle plays and finishes with no input', settle.done && settle.poses >= 4, `${settle.ms} ms, ${settle.poses} poses of the outsole`);
    }

    await p.waitForTimeout(4000); // see 2. above
    let r = await window3s(p);
    check('at rest: 0 frames, 0 DOM writes', r.frames === 0 && r.writes === 0, `${r.frames} frames, ${r.writes} writes, ${r.timers} timer calls${r.what.length ? ` (${r.what.join('; ')})` : ''}`);

    // Touch it: scroll into the page's motion, check the page answered, then let it rest again.
    if (page === 'home') {
      // the trust strip at the top: the hero has ended above it and the rail (a CTA pair) is not yet on screen
      await p.evaluate(() => window.scrollTo(0, document.querySelector('#trust').getBoundingClientRect().top + scrollY));
      await p.waitForTimeout(900);
      if (phone) check('a scroll after rest still drives the page (sticky bar on)', await p.evaluate(() => document.querySelector('[data-sbar]').classList.contains('is-on')));
    } else if (page === 'collection') {
      await p.evaluate(() => { const r = document.querySelectorAll('[data-sbs-row]')[4]; window.scrollTo(0, r.getBoundingClientRect().top + scrollY - innerHeight * 0.5); });
      await p.waitForTimeout(1500);
      check('a scroll after rest still drives the page (Side by Side lit)', await p.evaluate(() => !!document.querySelector('#side-by-side').dataset.lit));
    } else {
      // Measured: the collar row at 40 % of the screen, so the rows above it have drawn their lines
      await p.evaluate(() => { const r = document.querySelector('[data-ms-row="collar"]'); window.scrollTo(0, r.getBoundingClientRect().top + scrollY - innerHeight * 0.4); });
      await p.waitForTimeout(1500);
      const ms = await p.evaluate(() => ({ lit: document.querySelector('.ms__row.is-on')?.dataset.msRow, drawn: getComputedStyle(document.querySelector('[data-ms-line="stack"] .ms__solid .ms__ln')).strokeDashoffset, bar: document.querySelector('[data-sbar]').classList.contains('is-on') }));
      check('a scroll after rest still drives the page (Measured drawn, a row lit)', !!ms.lit && parseFloat(ms.drawn) < 0.01, `lit ${ms.lit}, stack line offset ${ms.drawn}`);
      if (phone) check('the sticky buy bar is on below the buy block', ms.bar);
    }
    await p.waitForTimeout(4000);
    r = await window3s(p);
    check('at rest again after a scroll: 0 frames, 0 DOM writes', r.frames === 0 && r.writes === 0, `${r.frames} frames, ${r.writes} writes, ${r.timers} timer calls${r.what.length ? ` (${r.what.join('; ')})` : ''}`);

    if (page === 'product') {
      // 4a. parked mid-Measured: the drop row half-way across its line (phones 60 %, desktop 40 % of the screen since
      //     product fix round 2)
      await p.evaluate((line) => { const r = document.querySelector('[data-ms-row="drop"]').getBoundingClientRect(); window.scrollTo(0, r.top + scrollY + r.height / 2 - innerHeight * line); }, phone ? 0.6 : 0.4);
      await p.waitForTimeout(1200);
      const mid = await p.evaluate(() => ({ lit: document.querySelector('.ms__row.is-on')?.dataset.msRow, now: document.querySelector('.ms__g.is-now')?.dataset.msLine }));
      check('parked mid-Measured: the drop row lit, its line the one drawing', mid.lit === 'drop' && mid.now === 'drop', `lit ${mid.lit}, drawing ${mid.now}`);
      await p.waitForTimeout(4000);
      r = await window3s(p);
      check('at rest mid-Measured (section on screen): 0 frames, 0 DOM writes', r.frames === 0 && r.writes === 0, `${r.frames} frames, ${r.writes} writes, ${r.timers} timer calls${r.what.length ? ` (${r.what.join('; ')})` : ''}`);
      // 4b. parked on Tap a part, after a tap on Midsole (a part lifted, its tag shown)
      await p.evaluate(() => { const s = document.querySelector('#parts .tap__fig').getBoundingClientRect(); window.scrollTo(0, s.top + scrollY - 80); });
      await p.waitForTimeout(800);
      await p.click('#parts [data-tile="Midsole"]');
      await p.waitForTimeout(1200);
      const tap = await p.evaluate(() => ({ pressed: document.querySelector('#parts [data-tile="Midsole"]').getAttribute('aria-pressed'), tag: document.querySelector('#parts [data-tap-tag]')?.textContent || '' }));
      check('Tap a part answers a tap (Midsole pressed, its tag shown)', tap.pressed === 'true' && /midsole/i.test(tap.tag), `pressed ${tap.pressed}, tag "${tap.tag}"`);
      await p.waitForTimeout(4000);
      r = await window3s(p);
      check('at rest on Tap a part after a tap: 0 frames, 0 DOM writes', r.frames === 0 && r.writes === 0, `${r.frames} frames, ${r.writes} writes, ${r.timers} timer calls${r.what.length ? ` (${r.what.join('; ')})` : ''}`);
    }
    await ctx.close();
  }
}
await browser.close();
await server.close();
const bad = results.filter((ok) => !ok).length;
console.log(bad ? `✗ calm-check: ${bad} failed` : `✓ calm-check: all ${results.length} passed`);
process.exit(bad ? 1 : 0);
