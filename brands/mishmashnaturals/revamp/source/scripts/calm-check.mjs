// Calm until touched (OWNER-BRIEF §1, DESIGN-DIRECTION §3): on the BUILT pages, nothing runs at rest.
// Guards lib/motion.js calmWhenIdle (it parks ScrollTrigger's keep-alive frame loop and its 250 ms sync check, which it
// recognises by what they do, so a GSAP update could break it without an error) and every section's own listeners.
// Generic: the pages come from ../client.json. Per page, at 390 × 844 (native scroll) and 1440 × 900 (Lenis):
//   1. at rest (load, then nothing for `REST_MS`, default 4 s: the timed opening and the last reveal have ended, GSAP's
//      ticker has gone to sleep by itself and the 1.5 s park has passed): 0 animation frames requested and 0 DOM
//      writes over 3 s;
//   2. after a scroll to the middle of the page (it wakes ScrollTrigger and the sticky bar), then rest again: 0 frames
//      and 0 DOM writes over 3 s.
// Timer callbacks (setTimeout / setInterval firing) are counted and printed too: a 250 ms no-op sync tick is expected
// (lib/motion.js parks its work, not its timer).
// Page-specific checks (a timed opening that must finish with no input, a section parked mid-scene) can be added in
// CHECKS below, keyed by page: async (page, { phone }) => [{ name, ok, detail }].
// Run from the repo root after `npm run build -- mishmashnaturals`:
//   node clients/mishmashnaturals/preview/scripts/calm-check.mjs        (CALM_PAGES=home,product to limit)
// Exits 1 on any failure. (Ported from the Silwer preview; its page-specific checks are left out.)
import { preview } from 'vite';
import path from 'node:path';
import { readFileSync } from 'node:fs';
import { chromium } from 'playwright';

const here = path.dirname(new URL(import.meta.url).pathname);
const root = path.resolve(here, '..');
const client = JSON.parse(readFileSync(path.join(root, '../client.json'), 'utf8'));
const REST_MS = Number(process.env.REST_MS) || 4000;
const server = await preview({ root, configFile: path.join(root, 'vite.config.js'), logLevel: 'warn', preview: { port: 4391, strictPort: false } });
const base = server.resolvedUrls.local[0].replace(/\/$/, '');
const browser = await chromium.launch({ channel: process.env.PW_CHANNEL || 'chrome' }).catch(() => chromium.launch());

/** Page-specific checks (filled in by the page builders). */
const CHECKS = {
  // Home (DESIGN-DIRECTION §4.1, §4.2):
  //   a. the Name Print (the one timed opening) plays and ends printed with NO input (no scroll, no pointer);
  //   b. Out of the Pouch parked mid-runway (label .56, the crown piece just landed, its ingredient card and curl
  //      shown) and parked on the end frame (label .96, the buy card): 0 frames and 0 DOM writes over 3 s each, after
  //      the scrub, the snap and the 1 s park have settled. Then back to the top for the generic checks.
  home: async (p, { phone }) => {
    const out = [];
    await p.waitForTimeout(2600);
    const print = await p.evaluate(() => {
      const n = document.querySelector('[data-pouch] [data-pouch-name]');
      const ops = [...n.querySelectorAll('.pl__c')].map((c) => Number(getComputedStyle(c).opacity));
      return { state: n.dataset.print, letters: ops.length, minOpacity: Math.min(...ops), text: n.querySelector('.visually-hidden')?.textContent };
    });
    out.push({ name: 'the Name Print finishes with no input', ok: print.minOpacity === 1 && ['go', 'done'].includes(print.state), detail: JSON.stringify(print) });
    // The sections mount at idle or at the first input; wake the page once so the scene exists.
    await p.mouse.move(4, 4);
    await p.waitForFunction(() => document.querySelector('.hero')?._hero, null, { timeout: 10000 }).catch(() => {});
    for (const [label, at] of [['mid-runway (label .56)', 0.56], ['the end frame (label .96)', 0.96]]) {
      const y = await p.evaluate((a) => { const st = document.querySelector('.hero')._hero.tl.scrollTrigger; return Math.round(st.start + a * (st.end - st.start)); }, at);
      if (phone) await p.mouse.wheel(0, 1).catch(() => {});
      await p.evaluate((v) => window.scrollTo(0, v), y);
      await p.waitForTimeout(1500 + REST_MS);
      const r = await window3s(p);
      const prog = await p.evaluate(() => document.querySelector('.hero')._hero.tl.progress().toFixed(3));
      out.push({ name: `at rest on ${label}: 0 frames, 0 DOM writes`, ok: r.frames === 0 && r.writes === 0, detail: `progress ${prog}; ${fmt(r)}` });
    }
    await p.evaluate(() => window.scrollTo(0, 0));
    await p.waitForTimeout(800);
    return out;
  },
  // Collection (DESIGN-DIRECTION §4.3, §4.6; the grid's Flip reflow):
  //   a. the "Shop all" puff (the page's one timed opening) plays and ends at full weight with NO input;
  //   b. Block by Block parked mid-drop (desktop: the section's top at 52 % of the screen, the scrub half done; phones:
  //      a row that has just stacked) and further on: 0 frames and 0 DOM writes over 3 s;
  //   c. a chip tap (Flip reflow of the grid) and the Filters sheet opened and closed, then rest: 0 frames, 0 writes.
  //   Then back to "All" and the top for the generic checks.
  collection: async (p, { phone }) => {
    const out = [];
    await p.waitForTimeout(2600);
    const puff = await p.evaluate(() => {
      const n = document.querySelector('[data-coll-puff]');
      const cs = [...n.querySelectorAll('.pl__c')].map((c) => getComputedStyle(c));
      return { state: n.dataset.print, letters: cs.length, minOpacity: Math.min(...cs.map((c) => Number(c.opacity))), weight: Math.min(...cs.map((c) => Number(c.fontWeight))) };
    });
    out.push({ name: 'the "Shop all" puff finishes at weight 1000 with no input', ok: puff.minOpacity === 1 && puff.weight >= 1000 && ['go', 'done'].includes(puff.state), detail: JSON.stringify(puff) });
    // The sections mount at idle or at the first input: wake the page once.
    await p.mouse.move(4, 4);
    await p.waitForFunction(() => !document.documentElement.hasAttribute('data-type') && document.querySelector('[data-grid] [data-item][hidden]'), null, { timeout: 10000 }).catch(() => {});
    const H = await p.evaluate(() => innerHeight);
    const top = await p.evaluate(() => document.getElementById('ladder').getBoundingClientRect().top + scrollY);
    const stops = phone
      ? [['a row that has just stacked', top + 700], ['further down the ladder', top + 1500]]
      : [['mid-drop (its top at 52 %)', top - 0.52 * H], ['built (its top at 20 %)', top - 0.2 * H]];
    for (const [label, y] of stops) {
      if (phone) await p.mouse.wheel(0, 1).catch(() => {});
      await p.evaluate((v) => window.scrollTo(0, v), Math.round(y));
      await p.waitForTimeout(1500 + REST_MS);
      const r = await window3s(p);
      out.push({ name: `Block by Block at rest, ${label}: 0 frames, 0 DOM writes`, ok: r.frames === 0 && r.writes === 0, detail: fmt(r) });
    }
    await p.evaluate(() => window.scrollTo(0, 0));
    await p.waitForTimeout(600);
    await p.click('[data-chip="lips"]');
    await p.waitForTimeout(1200);
    await p.click('[data-filters-open]');
    await p.waitForTimeout(700);
    await p.keyboard.press('Escape');
    await p.waitForTimeout(1500 + REST_MS);
    const r = await window3s(p);
    out.push({ name: 'after a chip filter (Flip) and the Filters sheet: 0 frames, 0 DOM writes', ok: r.frames === 0 && r.writes === 0, detail: fmt(r) });
    await p.click('[data-chip="all"]');
    await p.evaluate(() => window.scrollTo(0, 0));
    await p.waitForTimeout(1200);
    return out;
  },
  // Product pages (DESIGN-DIRECTION §4.5, §4.7; the one template, so every product-* key runs it too):
  //   a. Into the Pouch (makeup kits): desktop parked mid-scrub (the third piece falling) and past the end (zip closed,
  //      name printed); phones: the 2.8 s scene played to its end in view. 0 frames and 0 DOM writes over 3 s each;
  //   b. the gallery swiped to its second photo (phones), the zoom sheet opened and closed; then rest;
  //   c. a piece card turned over (Turn It Over) and back; then rest;
  //   d. the sticky phone bar shown (the main Add to bag scrolled away); then rest (the generic checks follow).
  product: async (p, { phone }) => {
    const out = [];
    await p.mouse.move(4, 4);
    await p.waitForFunction(() => document.querySelector('[data-s]') && document.documentElement.classList.contains('motion-ok'), null, { timeout: 10000 }).catch(() => {});
    const H = await p.evaluate(() => innerHeight);
    const stage = await p.evaluate(() => { const s = document.querySelector('[data-ip-stage]'); if (!s || !document.querySelector('[data-ip-mode="into"]')) return null; const r = s.getBoundingClientRect(); return { top: r.top + scrollY, h: r.height }; });
    if (stage) {
      const a = stage.top - 0.7 * H, b = stage.top + stage.h / 2 - 0.45 * H;
      const stops = phone ? [['played to its end in view', stage.top - 120, 3600]] : [['parked mid-scrub (a piece falling)', a + 0.36 * (b - a), 0], ['past its end (zip closed, name printed)', b + 40, 0]];
      for (const [label, y, extra] of stops) {
        if (phone) await p.mouse.wheel(0, 1).catch(() => {});
        await p.evaluate((v) => window.scrollTo(0, v), Math.round(y));
        await p.waitForTimeout(1500 + extra + REST_MS);
        const r = await window3s(p);
        out.push({ name: `Into the Pouch ${label}: 0 frames, 0 DOM writes`, ok: r.frames === 0 && r.writes === 0, detail: fmt(r) });
      }
    }
    // gallery (phones: swipe to photo 2) + zoom open / close
    await p.evaluate(() => window.scrollTo(0, 0));
    await p.waitForTimeout(600);
    if (phone) await p.evaluate(() => { const t = document.querySelector('[data-gal-track]'); const i = t?.children[1]; if (i) t.scrollTo({ left: i.offsetLeft - 16 }); });
    await p.waitForTimeout(500);
    await p.click('[data-zoom="0"]').catch(() => {});
    await p.waitForTimeout(700);
    await p.keyboard.press('Escape');
    await p.waitForTimeout(1500 + REST_MS);
    let r = await window3s(p);
    out.push({ name: 'after a gallery swipe and the zoom sheet: 0 frames, 0 DOM writes', ok: r.frames === 0 && r.writes === 0, detail: fmt(r) });
    // Turn It Over: the first card with a back, turned and turned back
    const turn = await p.$('[data-pi-turn]');
    if (turn) {
      await turn.scrollIntoViewIfNeeded();
      await turn.click(); await p.waitForTimeout(600); await turn.click();
      await p.waitForTimeout(1500 + REST_MS);
      r = await window3s(p);
      out.push({ name: 'after Turn It Over (turned and back): 0 frames, 0 DOM writes', ok: r.frames === 0 && r.writes === 0, detail: fmt(r) });
    }
    // the sticky bar on: the main Add to bag above the viewport
    if (phone) {
      await p.mouse.wheel(0, 1).catch(() => {});
      await p.evaluate(() => { const b = document.querySelector('.pb__add'); window.scrollTo(0, b.getBoundingClientRect().bottom + scrollY + 200); });
      await p.waitForTimeout(1500 + REST_MS);
      const on = await p.evaluate(() => document.querySelector('.sbar')?.classList.contains('is-on'));
      r = await window3s(p);
      out.push({ name: `sticky bar shown (${on ? 'on' : 'OFF'}), then rest: 0 frames, 0 DOM writes`, ok: !!on && r.frames === 0 && r.writes === 0, detail: fmt(r) });
    }
    await p.evaluate(() => window.scrollTo(0, 0));
    await p.waitForTimeout(800);
    return out;
  },
};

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
const fmt = (r) => `${r.frames} frames, ${r.writes} writes, ${r.timers} timer calls${r.what.length ? ` (${r.what.join('; ')})` : ''}`;

const ONLY = process.env.CALM_PAGES ? process.env.CALM_PAGES.split(',') : null;
for (const [page, { route }] of Object.entries(client.pages).filter(([k]) => !ONLY || ONLY.includes(k))) {
  for (const [W, H, phone] of [[390, 844, true], [1440, 900, false]]) {
    console.log(`${page} ${W}×${H}`);
    const ctx = await browser.newContext({ viewport: { width: W, height: H }, ...(phone ? { isMobile: true, hasTouch: true } : {}) });
    await ctx.addInitScript(PROBE);
    const p = await ctx.newPage();
    await p.goto(base + route, { waitUntil: 'load' });
    const pageCheck = CHECKS[page] || (page.startsWith('product-') ? CHECKS.product : null);
    for (const c of (await pageCheck?.(p, { phone })) || []) check(c.name, c.ok, c.detail);

    await p.waitForTimeout(REST_MS);
    let r = await window3s(p);
    check('at rest: 0 frames, 0 DOM writes', r.frames === 0 && r.writes === 0, fmt(r));

    // Touch it: scroll to the middle of the page, let it answer, then rest again.
    if (phone) await p.mouse.wheel(0, 1).catch(() => {});
    await p.evaluate(() => window.scrollTo(0, Math.max(0, (document.documentElement.scrollHeight - innerHeight) / 2)));
    await p.waitForTimeout(1500);
    await p.waitForTimeout(REST_MS);
    r = await window3s(p);
    check('at rest again after a scroll: 0 frames, 0 DOM writes', r.frames === 0 && r.writes === 0, fmt(r));
    await ctx.close();
  }
}
await browser.close();
await server.close();
const bad = results.filter((ok) => !ok).length;
console.log(bad ? `✗ calm-check: ${bad} failed` : `✓ calm-check: all ${results.length} passed`);
process.exit(bad ? 1 : 0);
