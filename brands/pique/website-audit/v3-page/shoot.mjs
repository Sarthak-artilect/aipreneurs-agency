// V3 full page (step 6b, design/v3/PAGE-PLAN.md) audit: section screenshots + measurements.
// Usage (from the repo root): node clients/pique/audit/v3-page/shoot.mjs [--no-build] [--only shots|measure|flows] [--lh]
// Builds the preview (unless --no-build), serves dist with vite preview, drives installed Chrome (engine/tools/launch.js).
// Shots: every section at 1440×900, 390×844 and 375×667 (element shots, fixed bars hidden, after its in-view scene has
// played), the first screen of each view, reduced-motion section shots (1440 + 390), interaction states (by-hand both
// states, how-it-works 03, audience tabs, FAQ open, sheet open + joined, final form joined, phone sticky bar, no-JS).
// Measures: CLS whole page (load + a slow scroll to the bottom) and hero (load + one ~11 s autoplay cycle at the top),
// scrollWidth at every section stop (390 / 375 / 1440), text < 14 px, tap targets < 44 px, page errors, keyboard order,
// #5 auto-advance + pause, reduced motion (end states present, no invisible text), data-track coverage (PAGE-PLAN §4),
// the waitlist flow end to end (sheet + final form; nothing posted, no other origin requested), the sticky bar rules,
// the no-JS #waitlist fallback, anchors, the recipe → hero setKeyword hand-off, font weight.
// Fix round 1: one solid button per phone screen at every scroll stop (390 + 375; the sticky bar counts when shown);
// demo_autoplay vs demo_keyword (autoplay pushes only demo_autoplay; a chip pushes demo_keyword); one waitlist_submit a
// visit (a second #11 submit pushes waitlist_change_email).
// Fix round 2: the #11 double tap (2 taps 120 ms apart with the phone keyboard "open" -> 1 waitlist_submit); the first
// screen at 375×667, 390×664, 393×659 and 390×844 (CTA and "Freemium entry" end above 100svh − 8; the 390×844 CTA
// bottom stays <= 730; the phone's DM bubble stays clear of the top fade at ② and the step-③ card clear of it); desktop:
// one solid button per screen at every half-screen stop below the hero, the header CTA outline while #8 / #9 / #11's
// own ask is >= 50 % in view.
// --lh: Lighthouse mobile (npx lighthouse@12.8.2, installed Chrome) against the served build.
// Writes PNGs + report.json next to this file.
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { launchBrowser } from '../../../../engine/tools/launch.js';

const here = path.dirname(new URL(import.meta.url).pathname);
const repo = path.resolve(here, '../../../..');
const root = path.resolve(here, '../../preview');
const argv = process.argv.slice(2);
const only = argv.includes('--only') ? argv[argv.indexOf('--only') + 1] : null;
const run = (k) => !only || only === k;
const log = (...a) => console.error(`[${new Date().toISOString().slice(11, 19)}]`, ...a);
process.on('unhandledRejection', (e) => { log('unhandled', e); process.exit(1); });
const { build, preview } = await import('vite');
if (!argv.includes('--no-build')) await build({ root, configFile: path.join(root, 'vite.config.js'), logLevel: 'warn' });
const server = await preview({ root, configFile: path.join(root, 'vite.config.js'), preview: { port: 4394, strictPort: false } });
const url = server.resolvedUrls.local[0];
const origin = new URL(url).origin;
const browser = await launchBrowser();
const reportFile = path.join(here, 'report.json');
const report = fs.existsSync(reportFile) && only ? JSON.parse(fs.readFileSync(reportFile, 'utf8')) : {};
Object.assign(report, { date: new Date().toISOString(), url });
const UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1';
const VIEWS = {
  desktop: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
  phone: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: UA },
  se: { viewport: { width: 375, height: 667 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: UA },
};
const SECTIONS = ['hero-demo', 'surfaces', 'by-hand', 'recipes', 'how-it-works', 'audience', 'safety', 'why', 'plans', 'faq', 'waitlist', 'footer'];
const sel = (id) => `[data-section="${id}"]`;
const pad = (n) => String(n).padStart(2, '0');
const shotPath = (name) => path.join(here, `${name}.png`);

const INIT = () => {
  window.__cls = []; // { v, t, input, nodes }
  new PerformanceObserver((l) => l.getEntries().forEach((e) => window.__cls.push({ v: e.value, t: Math.round(e.startTime), input: e.hadRecentInput,
    nodes: (e.sources || []).map((s) => { const n = s.node; const el = n && (n.nodeType === 1 ? n : n.parentElement); return el ? `${el.closest('[data-section]')?.dataset.section || 'page'}:${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]}` : '?'; }) }))).observe({ type: 'layout-shift', buffered: true });
};

async function open(view, extra = {}) {
  log('open', view);
  const ctx = await browser.newContext({ ...VIEWS[view], ...extra });
  await ctx.addInitScript(INIT);
  const page = await ctx.newPage();
  const errors = [], requests = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('request', (r) => requests.push({ method: r.method(), url: r.url() }));
  await page.goto(url, { waitUntil: 'load' });
  if (extra.javaScriptEnabled !== false) await page.evaluate(() => document.fonts.ready);
  return { ctx, page, errors, requests };
}
const hideBars = (page, hide = true) => page.evaluate((h) => document.querySelectorAll('.nav, .sbar, .skip-link, .toast').forEach((n) => { n.style.visibility = h ? 'hidden' : ''; }), hide);
const top = (page, id) => page.evaluate((s) => { const el = document.querySelector(s); return el.getBoundingClientRect().top + scrollY; }, sel(id));
async function visit(page, id, { settle = 1600 } = {}) {
  // Land with the section top under the nav, then walk through it so every in-view scene inside it plays.
  const y = await top(page, id);
  const nav = await page.evaluate(() => document.querySelector('.nav__bar')?.offsetHeight || 0);
  const h = await page.evaluate((s) => document.querySelector(s).offsetHeight, sel(id));
  const vh = await page.evaluate(() => innerHeight);
  await page.evaluate((v) => scrollTo(0, v), Math.max(0, y - nav));
  await page.waitForTimeout(settle);
  if (h > vh * 0.8) {
    for (let s = y - nav + vh * 0.5; s < y + h - vh * 0.5; s += vh * 0.5) { await page.evaluate((v) => scrollTo(0, v), s); await page.waitForTimeout(700); }
    await page.evaluate((v) => scrollTo(0, v), Math.max(0, y - nav));
    await page.waitForTimeout(400);
  }
}
async function sectionShot(page, id, name) {
  await hideBars(page, true);
  await page.locator(sel(id)).first().screenshot({ path: shotPath(name), animations: 'disabled', caret: 'hide' });
  await hideBars(page, false);
}

const M = {
  overflow: () => {
    const W = innerWidth;
    const clipped = (el) => { for (let n = el.parentElement; n && n !== document.body; n = n.parentElement) { const o = getComputedStyle(n); if (o.overflowX !== 'visible') return true; } return false; };
    const off = [...document.querySelectorAll('body *')].filter((el) => { const b = el.getBoundingClientRect(); return b.width && (b.right > W + 0.5 || b.left < -0.5) && !clipped(el) && getComputedStyle(el).position !== 'fixed' && !el.closest('dialog:not([open])'); })
      .slice(0, 8).map((el) => `${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]} ${Math.round(el.getBoundingClientRect().right)}`);
    return { innerWidth: W, scrollWidth: document.documentElement.scrollWidth, offenders: off };
  },
  smallText: () => [...document.querySelectorAll('body *')].filter((el) => {
    if (el.closest('dialog:not([open]), script, style, svg, .visually-hidden, [hidden]')) return false;
    if (![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) return false;
    const r = el.getBoundingClientRect(); if (!r.width || !r.height) return false;
    return parseFloat(getComputedStyle(el).fontSize) < 13.95;
  }).map((el) => `${el.closest('[data-section]')?.dataset.section}: ${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]} ${getComputedStyle(el).fontSize} "${el.textContent.trim().slice(0, 24)}"`),
  taps: () => [...document.querySelectorAll('a, button, input, [role="tab"]')].filter((el) => {
    if (el.closest('dialog:not([open]), [inert], [aria-hidden="true"], .visually-hidden, .skip-link')) return false;
    const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || cs.display === 'none') return false;
    const r = el.getBoundingClientRect(); if (!r.width || !r.height) return false;
    const b = getComputedStyle(el, '::before'); let w = r.width, h = r.height;
    if (b.content !== 'none' && b.position === 'absolute') { const px = (v) => (v === 'auto' ? 0 : -parseFloat(v) || 0); w += px(b.left) + px(b.right); h += px(b.top) + px(b.bottom); }
    return w < 43.5 || h < 43.5;
  }).map((el) => `${el.closest('[data-section]')?.dataset.section}: ${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]} ${Math.round(el.getBoundingClientRect().width)}×${Math.round(el.getBoundingClientRect().height)} "${el.textContent.trim().slice(0, 20)}"`),
  // Text left invisible: a visible-by-layout text element whose opacity chain is ~0 while its visibility is visible.
  invisible: () => [...document.querySelectorAll('#app *, #footer-root *')].filter((el) => {
    if (![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) return false;
    if (el.closest('[hidden], .visually-hidden, .hd, [aria-hidden="true"]')) return false;
    const r = el.getBoundingClientRect(); if (!r.width || !r.height) return false;
    if (getComputedStyle(el).visibility === 'hidden') return false;
    let o = 1; for (let n = el; n && n.nodeType === 1; n = n.parentElement) o *= +getComputedStyle(n).opacity;
    return o < 0.05;
  }).map((el) => `${el.closest('[data-section]')?.dataset.section}: ${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]} "${el.textContent.trim().slice(0, 24)}"`),
};

const cls = (page) => page.evaluate(() => {
  const list = window.__cls.filter((e) => !e.input);
  const sum = list.reduce((a, e) => a + e.v, 0);
  const by = {};
  list.forEach((e) => e.nodes.forEach((n) => { by[n] = +((by[n] || 0) + e.v).toFixed(4); }));
  return { total: +sum.toFixed(4), shifts: list.length, by };
});
const ymap = (page) => page.evaluate(() => {
  const b = (s) => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return [Math.round(r.top), Math.round(r.bottom)]; };
  return { h1: b('.hd__h1'), cta: b('.hd__join'), more: b('.hd__more'), chips: b('.hd__chips') };
});

/* ================================= Shots + per-view measurements ================================= */
if (run('shots')) {
  for (const view of ['desktop', 'phone', 'se']) {
    log('shots', view);
    const { ctx, page, errors } = await open(view);
    const r = (report[view] ||= {});
    await page.waitForTimeout(600);
    await page.screenshot({ path: shotPath(`${view}-00-first-screen`) });
    r.ymap = await ymap(page);
    r.overflow = [];
    for (const [i, id] of SECTIONS.entries()) {
      await visit(page, id, { settle: id === 'by-hand' ? 3600 : id === 'hero-demo' ? 400 : 1700 });
      r.overflow.push({ id, ...(await page.evaluate(M.overflow)) });
      await sectionShot(page, id, `${view}-${pad(i + 1)}-${id}`);
    }
    r.overflowMax = Math.max(...r.overflow.map((o) => o.scrollWidth - o.innerWidth));
    r.smallText = await page.evaluate(M.smallText);
    r.tapTargets = await page.evaluate(M.taps);
    r.pageHeight = await page.evaluate(() => document.documentElement.scrollHeight);
    r.screens = +(r.pageHeight / VIEWS[view].viewport.height).toFixed(1);

    // Interaction states.
    await visit(page, 'by-hand', { settle: 300 });
    await page.click('.bh__opt[data-v="0"]'); await page.waitForTimeout(900);
    await sectionShot(page, 'by-hand', `${view}-state-by-hand-0`);
    await page.click('.bh__opt[data-v="1"]'); await page.waitForTimeout(1000);
    await sectionShot(page, 'by-hand', `${view}-state-by-hand-1`);
    await visit(page, 'how-it-works', { settle: 300 });
    await page.click('#hw-tab-1'); await page.waitForTimeout(1200);
    await sectionShot(page, 'how-it-works', `${view}-state-how-02`);
    await page.click('#hw-tab-2'); await page.waitForTimeout(1200);
    await sectionShot(page, 'how-it-works', `${view}-state-how-03`);
    await visit(page, 'audience', { settle: 300 });
    for (const t of [1, 2, 3]) { await page.click(`#au-tab-${t}`); await page.waitForTimeout(1300); await sectionShot(page, 'audience', `${view}-state-audience-${t + 1}`); }
    await visit(page, 'faq', { settle: 300 });
    await page.click('#fq-q-3'); await page.waitForTimeout(600);
    await sectionShot(page, 'faq', `${view}-state-faq-open`);
    if (view !== 'desktop') {
      // Sticky bar visible mid-page (viewport shot).
      await page.evaluate((y) => scrollTo(0, y), (await top(page, 'recipes')) - 40); await page.waitForTimeout(900);
      await page.screenshot({ path: shotPath(`${view}-state-sticky-bar`) });
    }
    r.errors = errors;
    await ctx.close();
  }

  // Reduced motion: every section's end state from markup.
  for (const view of ['desktop', 'phone']) {
    const { ctx, page, errors } = await open(view, { reducedMotion: 'reduce' });
    const r = (report[`${view}ReducedMotion`] = {});
    for (const [i, id] of SECTIONS.entries()) { await visit(page, id, { settle: 200 }); await sectionShot(page, id, `${view}-rm-${pad(i + 1)}-${id}`); }
    r.invisibleText = await page.evaluate(M.invisible);
    r.endStates = await page.evaluate(() => ({
      surfacesDmShown: [...document.querySelectorAll('.sf__dm')].every((d) => +getComputedStyle(d).opacity === 1),
      byHandWithPique: document.querySelector('.bh__card').classList.contains('is-pique') && document.querySelectorAll('.bh .cmt.is-hit').length === 4,
      recipesFinished: [...document.querySelectorAll('.rc__res')].every((d) => +getComputedStyle(d).opacity === 1),
      howStep01: document.querySelector('#hw-tab-0').getAttribute('aria-selected') === 'true',
      audienceMatched: document.querySelectorAll('.au .cmt.is-hit').length,
      whyTicksDrawn: [...document.querySelectorAll('.wy .tick__path')].every((p) => parseFloat(getComputedStyle(p).strokeDashoffset) === 0),
      snapshotFinal: [...document.querySelectorAll('.wl__n')].map((n) => n.textContent).join(' '),
    }));
    r.errors = errors;
    await ctx.close();
  }
}

/* ================================= CLS ================================= */
if (run('measure')) {
  report.cls = {};
  for (const view of ['desktop', 'phone']) {
    log('cls', view);
    // Hero: load + one full autoplay cycle at the top (~11.5 s).
    let { ctx, page } = await open(view);
    await page.waitForTimeout(11500);
    report.cls[`${view}Hero`] = await cls(page);
    await ctx.close();
    // Whole page: load, then a slow scroll to the bottom (scenes play on the way), then rest.
    ({ ctx, page } = await open(view));
    await page.waitForTimeout(1500);
    const H = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y <= H; y += 160) { await page.evaluate((v) => scrollTo(0, v), y); await page.waitForTimeout(110); }
    await page.waitForTimeout(2000);
    report.cls[`${view}Page`] = await cls(page);
    await ctx.close();
  }

  /* Keyboard order (desktop): Tab from the top; the section of each focus stop, in order. */
  log('keyboard');
  {
    const { ctx, page } = await open('desktop');
    const seq = [];
    for (let i = 0; i < 140; i++) {
      await page.keyboard.press('Tab');
      const s = await page.evaluate(() => { const a = document.activeElement; if (!a || a === document.body) return null; return { sec: a.closest('[data-section]')?.dataset.section || (a.classList.contains('skip-link') ? 'skip' : 'page'), el: `${a.tagName.toLowerCase()}.${String(a.className).split(' ')[0]}`, track: a.dataset.track || a.closest('form')?.dataset.track || '' }; });
      if (!s) continue;
      if (seq.length && (s.sec === 'skip' || s.sec === 'nav') && seq.some((x) => x.sec === 'footer')) break; // wrapped
      seq.push(s);
    }
    const order = seq.map((s) => s.sec).filter((s, i, a) => s !== a[i - 1]);
    const idx = (s) => (s === 'skip' ? -2 : s === 'nav' ? -1 : SECTIONS.indexOf(s));
    const mono = order.every((s, i) => i === 0 || idx(s) >= idx(order[i - 1]));
    const heroCta = seq.findIndex((s) => s.track === 'cta_waitlist_hero');
    const firstAfterHero = seq.findIndex((s) => idx(s.sec) > 0);
    const formInput = seq.findIndex((s) => s.el === 'input.wl__input');
    const footer = seq.findIndex((s) => s.sec === 'footer');
    report.keyboard = { order, monotonic: mono, heroCtaStop: heroCta, firstSectionStop: firstAfterHero, finalFormStop: formInput, footerStop: footer,
      pass: mono && heroCta >= 0 && heroCta < firstAfterHero && formInput > firstAfterHero && formInput < footer };
    await ctx.close();
  }

  /* #5 auto-advance + pause (phone and desktop). */
  report.howTabs = {};
  for (const view of ['desktop', 'phone']) {
    log('howTabs', view);
    const { ctx, page } = await open(view);
    const st = () => page.evaluate(() => ({ tab: [...document.querySelectorAll('.hw__tab')].findIndex((t) => t.getAttribute('aria-selected') === 'true'),
      p: +getComputedStyle(document.querySelector('.hw__tab[aria-selected="true"] .hw__prog i')).getPropertyValue('--p') || 0,
      btn: document.querySelector('.hw__pause').getAttribute('aria-label') }));
    const y = await page.evaluate(() => document.querySelector('.hw__stage').getBoundingClientRect().top + scrollY - 80);
    await page.evaluate((v) => scrollTo(0, v), y);
    await page.waitForTimeout(5600);
    const advanced = await st();
    await page.click('.hw__pause');
    const p1 = await st();
    await page.waitForTimeout(2200);
    const p2 = await st();
    await page.click('.hw__pause');
    await page.waitForTimeout(1200);
    const p3 = await st();
    await page.click('#hw-tab-0');
    const picked = await st();
    await page.waitForTimeout(6000);
    const stays = await st();
    report.howTabs[view] = { afterOneDwell: advanced, paused: p1, after2s: p2, resumed: p3, visitorPicked01: picked, sixSecondsLater: stays,
      pass: advanced.tab === 1 && p1.btn === 'Play' && p2.tab === p1.tab && Math.abs(p2.p - p1.p) < 0.02 && p3.p > p2.p && p3.btn === 'Pause' && stays.tab === 0 && stays.btn === 'Play' };
    await ctx.close();
  }

  /* One solid button per phone screen (fix round 1, H3): every half screen from the top to the bottom. */
  report.solidPerScreen = {};
  for (const view of ['phone', 'se']) {
    const { ctx, page } = await open(view);
    await page.waitForTimeout(600);
    const H = await page.evaluate(() => document.documentElement.scrollHeight);
    const vh = VIEWS[view].viewport.height;
    const stops = [];
    for (let y = 0; y <= H - vh + vh / 2; y += Math.round(vh / 2)) {
      await page.evaluate((v) => scrollTo(0, v), y);
      await page.waitForTimeout(450);
      stops.push(await page.evaluate(() => {
        const ink = 'rgb(12, 42, 32)';
        const vis = (el) => { for (let n = el; n && n.nodeType === 1; n = n.parentElement) { const c = getComputedStyle(n); if (c.display === 'none' || c.visibility === 'hidden' || +c.opacity < 0.05) return false; } return true; };
        const solid = [...document.querySelectorAll('.btn, button, a')].filter((b) => {
          const r = b.getBoundingClientRect();
          return r.width && r.height >= 30 && r.bottom > 0 && r.top < innerHeight && getComputedStyle(b).backgroundColor === ink && vis(b) && !b.closest('[inert], dialog:not([open])');
        });
        return { y: Math.round(scrollY), n: solid.length, which: solid.map((b) => b.dataset.track || b.className.split(' ')[1] || b.className) };
      }));
    }
    report.solidPerScreen[view] = { stops: stops.length, notOne: stops.filter((s) => s.n !== 1), pass: stops.every((s) => s.n === 1) };
    await ctx.close();
  }

  /* Round 2 (M2): two taps 120 ms apart while the keyboard is closing -> one waitlist_submit. */
  {
    const { ctx, page } = await open('phone');
    await visit(page, 'waitlist', { settle: 600 });
    await page.fill('#wl-email', 'quick.taps@example.com');
    // Emulation has no on-screen keyboard: report a half-height visual viewport, so the form waits its full 300 ms.
    await page.evaluate(() => Object.defineProperty(window.visualViewport, 'height', { configurable: true, get: () => innerHeight * 0.5 }));
    await page.tap('.wl__submit');
    await page.waitForTimeout(120);
    await page.tap('.wl__submit');
    await page.waitForTimeout(900);
    const ev = await page.evaluate(() => (window.dataLayer || []).map((e) => e.event));
    report.doubleTap = { waitlist_submit: ev.filter((e) => e === 'waitlist_submit').length, waitlist_change_email: ev.filter((e) => e === 'waitlist_change_email').length,
      label: await page.evaluate(() => document.querySelector('.wl__lbl').textContent.trim()) };
    report.doubleTap.pass = report.doubleTap.waitlist_submit === 1 && report.doubleTap.waitlist_change_email === 0;
    await ctx.close();
  }

  /* Round 2 (M3): the first phone screen on short phones (and 390×844 unchanged). */
  report.firstScreen = {};
  for (const [w, h] of [[375, 667], [390, 664], [393, 659], [390, 844]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: UA });
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: 'load' }); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(300);
    const f = await page.evaluate(() => {
      const b = (s) => { const r = document.querySelector(s).getBoundingClientRect(); return [Math.round(r.top), Math.round(r.bottom)]; };
      const svh = innerHeight; // emulation: 100svh = the viewport height
      const more = b('.hd__more'), text = b('.hd__more > span'), cta = b('.hd__join');
      return { svh, cta, moreBox: more, freemiumText: text, chips: b('.hd__chips'), crop: b('.hd .ph'), sub: b('.hd__sub'), capTxt: document.querySelector('.scr__cap').textContent,
        capFull: document.querySelector('.scr__cap').scrollHeight <= document.querySelector('.scr__cap').clientHeight + 1,
        sw: document.documentElement.scrollWidth };
    });
    // The GUIDE autoplay story: ② the DM bubble below the top fade; ③ the card clear of the bubble.
    await page.waitForFunction(() => document.querySelector('.hd').dataset.step === '2', null, { timeout: 12000, polling: 50 });
    await page.waitForTimeout(1900);
    f.step2 = await page.evaluate(() => { const b = document.querySelector('.hd .dm__in').getBoundingClientRect(), d = document.querySelector('.hd .dm').getBoundingClientRect(); return { bubbleTop: Math.round(b.top), threadTop: Math.round(d.top), clearOfFade: b.top >= d.top + 8 }; });
    await page.waitForFunction(() => document.querySelector('.hd').dataset.step === '3', null, { timeout: 8000, polling: 50 });
    await page.waitForTimeout(800);
    f.step3 = await page.evaluate(() => { const b = document.querySelector('.hd .dm__in').getBoundingClientRect(), w = document.querySelector('.hd .dm-win').getBoundingClientRect(), c = document.querySelector('.hd .ph3').getBoundingClientRect();
      return { bubble: [Math.round(b.top), Math.round(b.bottom)], fadeTop: Math.round(w.top + 8), card: [Math.round(c.top), Math.round(c.bottom)], firstLineClear: b.top + 4 >= w.top + 8, cardClearOfBubble: c.top >= b.bottom }; });
    const lim = f.svh - 8;
    f.pass = h === 844 ? f.cta[1] <= 730 : f.cta[1] <= lim && f.freemiumText[1] <= lim && f.moreBox[1] <= lim;
    f.pass = f.pass && f.capFull && f.step2.clearOfFade && f.step3.firstLineClear && f.step3.cardClearOfBubble && f.sw === w;
    report.firstScreen[`${w}x${h}`] = f;
    await ctx.close();
  }

  /* Round 2 (L2): desktop, one solid button per screen below the hero; the header CTA outline over #8 / #9 / #11. */
  {
    const { ctx, page } = await open('desktop');
    await page.waitForTimeout(600);
    const H = await page.evaluate(() => document.documentElement.scrollHeight);
    const stops = [];
    for (let y = 0; y <= H - 900 + 450; y += 450) {
      await page.evaluate((v) => scrollTo(0, v), y);
      await page.waitForTimeout(450);
      stops.push(await page.evaluate(() => {
        const ink = 'rgb(12, 42, 32)';
        // A button counts when at least half of it is on screen (the header's L2 swap uses the same 50 %).
        const half = (r) => Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, 0)) >= r.height / 2;
        const solid = [...document.querySelectorAll('.btn')].filter((b) => { const r = b.getBoundingClientRect(); const c = getComputedStyle(b); return r.width && half(r) && c.backgroundColor === ink && c.visibility !== 'hidden' && c.display !== 'none' && !b.closest('[inert], dialog:not([open])'); });
        return { y: Math.round(scrollY), n: solid.length, which: solid.map((b) => b.dataset.track), headerQuiet: document.querySelector('.nav').classList.contains('is-quiet') };
      }));
    }
    const below = stops.filter((s) => !s.which.includes('cta_waitlist_hero')); // the hero zone keeps the approved header + hero CTA
    report.desktopSolid = { stops: stops.length, firstScreen: stops[0], notOneBelowHero: below.filter((s) => s.n !== 1), quietStops: stops.filter((s) => s.headerQuiet).map((s) => s.y), pass: below.every((s) => s.n === 1) };
    await ctx.close();
  }

  /* Tracking semantics (fix round 1, M6). */
  {
    const { ctx, page } = await open('phone');
    await page.waitForTimeout(4500); // the first autoplay story has started
    const auto = await page.evaluate(() => (window.dataLayer || []).map((e) => e.event));
    await page.click('.hd .chip[data-kw="link"]');
    await page.waitForTimeout(300);
    const afterChip = await page.evaluate(() => (window.dataLayer || []).map((e) => `${e.event}${e.source ? ':' + e.source : ''}`));
    await visit(page, 'waitlist', { settle: 800 });
    await page.fill('#wl-email', 'first.try@example.com'); await page.click('.wl__submit'); await page.waitForTimeout(1200);
    const btnAfter = await page.evaluate(() => ({ label: document.querySelector('.wl__lbl').textContent.trim(), solid: getComputedStyle(document.querySelector('.wl__submit')).backgroundColor }));
    await page.fill('#wl-email', 'second.try@example.com'); await page.click('.wl__submit'); await page.waitForTimeout(900);
    const all = await page.evaluate(() => (window.dataLayer || []).map((e) => e.event));
    const name = await page.evaluate(() => document.querySelector('.wl .fc__who').textContent);
    const count = (k) => all.filter((e) => e === k).length;
    report.trackingSemantics = { autoplayEvents: auto.filter((e) => /demo_/.test(e)), afterChip: afterChip.filter((e) => /demo_/.test(e)), buttonAfterJoin: btnAfter, waitlist_submit: count('waitlist_submit'), waitlist_change_email: count('waitlist_change_email'), cardName: name,
      pass: auto.includes('demo_autoplay') && !auto.includes('demo_keyword') && afterChip.some((e) => e.startsWith('demo_keyword')) && count('waitlist_submit') === 1 && count('waitlist_change_email') === 1 && btnAfter.label === 'Change email' };
    await ctx.close();
  }

  /* data-track coverage (PAGE-PLAN §4). */
  {
    const { ctx, page } = await open('phone');
    report.tracking = await page.evaluate(() => {
      const all = [...document.querySelectorAll('[data-track]')].map((e) => e.dataset.track);
      const joins = [...document.querySelectorAll('[data-join]')];
      return {
        events: [...new Set(all)].sort(),
        joinButtons: joins.length, joinUntracked: joins.filter((b) => !b.dataset.track).map((b) => b.className),
        forms: [...document.querySelectorAll('form')].map((f) => `${f.className.split(' ')[0]}:${f.dataset.track || 'UNTRACKED'}`),
        joinFallback: joins.every((b) => b.getAttribute('href') === '#waitlist'),
      };
    });
    const need = ['cta_waitlist_nav', 'cta_waitlist_hero', 'cta_waitlist_sticky', 'cta_waitlist_why', 'cta_waitlist_plans', 'waitlist_submit', 'waitlist_submit_sheet', 'cta_how_hero', 'link_safety', 'recipe_try', 'demo_keyword', 'tab_step', 'tab_audience'];
    report.tracking.missing = need.filter((n) => !report.tracking.events.includes(n));
    await ctx.close();
  }
}

/* ================================= Flows ================================= */
if (run('flows')) {
  report.flows = {};
  // Sheet (phone + desktop): hero CTA → sheet → email → success; posts nowhere.
  for (const view of ['phone', 'desktop']) {
    const { ctx, page, requests, errors } = await open(view);
    const before = requests.length;
    await page.click('.hd__join');
    await page.waitForTimeout(500);
    const opened = await page.evaluate(() => ({ open: document.querySelector('#join-sheet').open, focus: document.activeElement?.id, barHidden: !document.querySelector('.sbar').classList.contains('is-on') }));
    await page.screenshot({ path: shotPath(`${view}-flow-sheet-open`) });
    await page.fill('#js-email', 'not-an-email');
    await page.click('.jsh__submit');
    const err = await page.evaluate(() => document.querySelector('.jsh__err').textContent);
    await page.fill('#js-email', 'maya.kapoor@example.com');
    await page.click('.jsh__submit');
    await page.waitForTimeout(900);
    const done = await page.evaluate(() => ({ ok: !document.querySelector('.jsh__done').hidden, name: document.querySelector('.jsh .fc__who').textContent,
      whyCard: document.querySelector('.wy .fc__who').textContent, finalForm: document.querySelector('.wl__lbl').textContent.trim(),
      events: (window.dataLayer || []).map((e) => e.event) }));
    await page.screenshot({ path: shotPath(`${view}-flow-sheet-joined`) });
    const later = requests.slice(before);
    report.flows[`${view}Sheet`] = { ...opened, invalidEmailError: err, ...done,
      postedNothing: later.every((q) => q.method === 'GET'), otherOrigins: later.filter((q) => !q.url.startsWith(origin) && !q.url.startsWith('data:')).map((q) => q.url), errors };
    await ctx.close();
  }
  // Final form (#11): fill + submit → card + marked name + toast.
  for (const view of ['phone', 'desktop']) {
    const { ctx, page, requests, errors } = await open(view);
    await visit(page, 'waitlist', { settle: 1200 });
    const before = requests.length;
    await page.fill('#wl-email', 'arjun_mehta@example.com');
    await page.click('.wl__submit');
    await page.waitForTimeout(1300);
    const r = await page.evaluate(() => ({ label: document.querySelector('.wl__lbl').textContent.trim(), card: !document.querySelector('.wl__slot').hidden,
      name: document.querySelector('.wl .fc__who').textContent, marked: document.querySelector('.wl .fc__who').classList.contains('is-hit'),
      toast: document.querySelector('.toast')?.textContent || '', toastOn: document.querySelector('.toast')?.classList.contains('is-on') || false,
      sheetInSync: !document.querySelector('.jsh__done').hidden, events: (window.dataLayer || []).map((e) => e.event) }));
    await hideBars(page, true); await page.evaluate(() => { document.querySelector('.toast').style.visibility = ''; });
    await page.screenshot({ path: shotPath(`${view}-flow-final-joined`) });
    const later = requests.slice(before);
    report.flows[`${view}Final`] = { ...r, postedNothing: later.every((q) => q.method === 'GET'), otherOrigins: later.filter((q) => !q.url.startsWith(origin) && !q.url.startsWith('data:')).map((q) => q.url), errors };
    await ctx.close();
  }
  // Sticky bar rules (390).
  {
    const { ctx, page } = await open('phone');
    const on = () => page.evaluate(() => document.querySelector('.sbar').classList.contains('is-on'));
    const at = async (y) => { await page.evaluate((v) => scrollTo(0, v), y); await page.waitForTimeout(500); return on(); };
    const s = {};
    s.atTop = await at(0);
    s.afterHero = await at(await top(page, 'by-hand'));
    s.overWhyCta = await at(await page.evaluate(() => document.querySelector('.wy__cta').getBoundingClientRect().top + scrollY - 300));
    s.overFinalForm = await at(await top(page, 'waitlist'));
    s.backAtRecipes = await at(await top(page, 'recipes'));
    await page.click('.sbar__btn'); await page.waitForTimeout(500);
    s.sheetOpen = await page.evaluate(() => document.querySelector('#join-sheet').open);
    s.whileSheetOpen = await on();
    s.sheetTopLayer = await page.evaluate(() => { const r = document.querySelector('.jsh__panel').getBoundingClientRect(); const e = document.elementFromPoint(r.left + r.width / 2, r.bottom - 30); return !!e?.closest('.jsh__panel'); });
    await page.keyboard.press('Escape'); await page.waitForTimeout(500);
    s.afterSheetClosed = await on();
    s.pass = !s.atTop && s.afterHero && !s.overWhyCta && !s.overFinalForm && s.backAtRecipes && s.sheetOpen && !s.whileSheetOpen && s.sheetTopLayer && s.afterSheetClosed;
    report.stickyBar = s;
    await ctx.close();
  }
  // Anchors + recipe → hero hand-off (phone).
  {
    const { ctx, page } = await open('phone');
    await page.click('.hd__more .tlink'); await page.waitForTimeout(1400);
    const how = await page.evaluate(() => ({ top: Math.round(document.getElementById('how-it-works').getBoundingClientRect().top), focus: document.activeElement?.id, hash: location.hash }));
    await visit(page, 'recipes', { settle: 600 });
    await page.click('.rc__try[data-kw="link"]');
    await page.waitForTimeout(3600);
    const hand = await page.evaluate(() => ({ scrollY: Math.round(scrollY), pressed: document.querySelector('.hd .chip[data-kw="link"]').getAttribute('aria-pressed'),
      step: document.querySelector('.hd').dataset.step, line: document.querySelector('.st__l')?.textContent, focus: document.activeElement?.dataset.kw,
      events: (window.dataLayer || []).filter((e) => /recipe|demo_keyword/.test(e.event)) }));
    await page.screenshot({ path: shotPath('phone-flow-recipe-to-hero') });
    await page.waitForTimeout(4000);
    hand.stillLinkAfter7s = await page.evaluate(() => document.querySelector('.st__l')?.textContent);
    report.anchorsAndRecipe = { seeHowItWorks: how, recipeTryLink: hand,
      pass: Math.abs(how.top - 56) < 40 && how.focus === 'how-it-works' && hand.scrollY < 4 && hand.pressed === 'true' && /LINK/.test(hand.line) && /LINK/.test(hand.stillLinkAfter7s) };
    await ctx.close();
  }
  // No JS: the prerendered page; the hero CTA lands on the final form.
  {
    const { ctx, page } = await open('phone', { javaScriptEnabled: false });
    await page.click('.hd__join');
    await page.waitForTimeout(500);
    const r = await page.evaluate(() => ({ hash: location.hash, formTop: Math.round(document.querySelector('#waitlist').getBoundingClientRect().top), hasForm: !!document.querySelector('#waitlist form'), sections: [...document.querySelectorAll('[data-section]')].map((s) => s.dataset.section) }));
    await page.screenshot({ path: shotPath('phone-flow-nojs-waitlist') });
    report.noJs = { ...r, pass: r.hash === '#waitlist' && r.hasForm && Math.abs(r.formTop) < 120 };
    await ctx.close();
  }
}

/* Fonts (weight on the wire) */
report.fonts = Object.fromEntries(fs.readdirSync(path.join(root, 'public/fonts')).map((f) => [f, fs.statSync(path.join(root, 'public/fonts', f)).size]));
report.fontsKB = +(Object.values(report.fonts).reduce((a, b) => a + b, 0) / 1024).toFixed(1);

/* Lighthouse mobile (optional) */
if (argv.includes('--lh')) {
  const out = path.join(here, 'lighthouse-mobile.json');
  try {
    // Async (not execFileSync): the preview server runs in this process and must keep answering while Lighthouse loads.
    const code = await new Promise((resolve) => spawn('npx', ['-y', 'lighthouse@12.8.2', url, '--quiet', '--only-categories=performance,accessibility,best-practices', '--output=json', `--output-path=${out}`, '--chrome-flags=--headless=new'],
      { stdio: 'inherit', env: { ...process.env, CHROME_PATH: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' }, cwd: repo }).on('exit', resolve));
    if (code) throw new Error(`lighthouse exited ${code}`);
    const lh = JSON.parse(fs.readFileSync(out, 'utf8'));
    const a = lh.audits;
    report.lighthouseMobile = { performance: Math.round(lh.categories.performance.score * 100), accessibility: Math.round(lh.categories.accessibility.score * 100),
      bestPractices: Math.round(lh.categories['best-practices'].score * 100), lcp: a['largest-contentful-paint'].displayValue, fcp: a['first-contentful-paint'].displayValue,
      tbt: a['total-blocking-time'].displayValue, cls: a['cumulative-layout-shift'].displayValue, si: a['speed-index'].displayValue,
      lcpElement: a['largest-contentful-paint-element']?.details?.items?.[0]?.items?.[0]?.node?.snippet || '' };
  } catch (err) { report.lighthouseMobile = { error: String(err.message || err) }; }
}

fs.writeFileSync(reportFile, JSON.stringify(report, null, 2));
await browser.close();
await server.close();
console.log(JSON.stringify({
  overflow: Object.fromEntries(['desktop', 'phone', 'se'].map((v) => [v, report[v]?.overflowMax])),
  smallText: Object.fromEntries(['desktop', 'phone', 'se'].map((v) => [v, report[v]?.smallText?.length])),
  taps: Object.fromEntries(['desktop', 'phone', 'se'].map((v) => [v, report[v]?.tapTargets?.length])),
  errors: Object.fromEntries(['desktop', 'phone', 'se'].map((v) => [v, report[v]?.errors?.length])),
  cls: report.cls, keyboard: report.keyboard?.pass, howTabs: report.howTabs && Object.fromEntries(Object.entries(report.howTabs).map(([k, v]) => [k, v.pass])),
  rm: ['desktopReducedMotion', 'phoneReducedMotion'].map((k) => report[k] && { invisible: report[k].invisibleText.length, ...report[k].endStates }),
  tracking: report.tracking && { missing: report.tracking.missing, untracked: report.tracking.joinUntracked }, sticky: report.stickyBar?.pass,
  anchorsRecipe: report.anchorsAndRecipe?.pass, noJs: report.noJs?.pass,
  doubleTap: report.doubleTap, firstScreen: report.firstScreen && Object.fromEntries(Object.entries(report.firstScreen).map(([k, v]) => [k, { pass: v.pass, cta: v.cta[1], text: v.freemiumText[1], box: v.moreBox[1], lim: v.svh - 8 }])),
  desktopSolid: report.desktopSolid && { pass: report.desktopSolid.pass, first: report.desktopSolid.firstScreen.n, off: report.desktopSolid.notOneBelowHero },
  solidPerScreen: report.solidPerScreen && Object.fromEntries(Object.entries(report.solidPerScreen).map(([k, v]) => [k, v.pass ? `${v.stops} stops, all 1` : v.notOne])), trackingSemantics: report.trackingSemantics?.pass, fontsKB: report.fontsKB, lh: report.lighthouseMobile,
}, null, 1));
