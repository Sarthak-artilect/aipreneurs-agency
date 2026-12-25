// V3 hero amendment A ("Narrated story", design/v3/HERO-SPEC-A.md) audit: screenshots + measurements.
// Usage (from the repo root): node clients/pique/audit/v3-hero-a/shoot.mjs [--no-build] [--only desktop|phone|extra|weight]
// Builds the preview (unless --no-build), serves dist with vite preview, drives installed Chrome (engine/tools/launch.js).
// Shots (1440×900 and 390×844): idle, GUIDE steps ① ② (banner, then the DM with the viewer's "Open" tap) ③ (autoplay),
// LINK payoff, FREE payoff, no keyword ("hello" + Enter in the phone's comment box), reduced motion, waitlist sheet
// open; plus 1280×800 idle, 375×667 idle + ② + ③. Round 2 checks: who comments (composer initial, posted handle),
// autoplay never presses a chip, the DM banner's hold and that it is not truncated, screens never semi-transparent.
// Measures: tap -> comment posted, tap -> DM bubble on screen (desktop, 390, 390 at 4× CPU); CLS over a full
// GUIDE -> LINK -> FREE cycle; scrollWidth; 390 y-map (CTA bottom); step bar top -> chip row bottom (1440×900, 1280×800);
// hero DOM; text sizes; tap targets; page errors; hero JS gzip.
// Clarity (§1 P4, §5 finding 9), sampled every 100 ms across one story cycle: which hero regions change (only the
// active step's screen + the step bar may, plus both screens for 450 ms after a step change: the dim / undim); the
// 45 % dim; the same handles in phone and dashboard; moving elements over other elements' text ("garble" = text visible
// through or over a moving element; "cover" = an opaque surface sliding over, e.g. the DM screen push or the banner).
// Writes PNGs + report.json next to this file. (6b fix round 1: list queries are scoped to .hd, since #5 how-it-works
// now renders the hero's own phone and dashboard markup further down the page.)
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { build as esbuild } from 'esbuild';
import { launchBrowser } from '../../../../engine/tools/launch.js';

const here = path.dirname(new URL(import.meta.url).pathname);
const root = path.resolve(here, '../../preview');
const argv = process.argv.slice(2);
const only = argv.includes('--only') ? argv[argv.indexOf('--only') + 1] : null;
const { build, preview } = await import('vite');
if (!argv.includes('--no-build')) await build({ root, configFile: path.join(root, 'vite.config.js'), logLevel: 'warn' });
const server = await preview({ root, configFile: path.join(root, 'vite.config.js'), preview: { port: 4393, strictPort: false } });
const url = server.resolvedUrls.local[0];
const browser = await launchBrowser();
const reportFile = path.join(here, 'report.json');
const report = fs.existsSync(reportFile) && only ? JSON.parse(fs.readFileSync(reportFile, 'utf8')) : {};
Object.assign(report, { date: new Date().toISOString(), url });
const shot = (page, name) => page.screenshot({ path: path.join(here, `${name}.png`) });
const UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1';
const VIEWS = {
  desktop: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
  phone: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: UA },
  d1280: { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 },
  se: { viewport: { width: 375, height: 667 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: UA },
};
const LEAD = 480; // section.js: the story cycle begins LEAD ms before the typing (t = 0)

// In the page before any script: CLS, a log of step changes, and the clarity sampler (started on demand).
const INIT = () => {
  window.__cls = 0;
  new PerformanceObserver((l) => l.getEntries().forEach((e) => { if (!e.hadRecentInput) window.__cls += e.value; })).observe({ type: 'layout-shift', buffered: true });
  window.__steps = [];
  const region = (n) => {
    const el = n && (n.nodeType === 1 ? n : n.parentElement);
    if (!el || !el.closest) return null;
    if (el.closest('.st, .hd__cap')) return 'steps';
    if (el.closest('.ph3')) return 'card';
    if (el.closest('.hd__stage, .hd__try, .hd__lab--ph')) return 'phone';
    if (el.closest('.hd__dash, .hd__lab--db')) return 'dash';
    if (el.closest('.hd__copy')) return 'copy';
    return null;
  };
  const C = (window.__clar = { on: false, frames: [], muts: [], styled: new Set(), prev: new WeakMap() });
  addEventListener('DOMContentLoaded', () => {
    const hd = document.querySelector('.hd');
    new MutationObserver((list) => {
      for (const m of list) {
        if (m.target === hd && m.attributeName === 'data-step') window.__steps.push({ t: performance.now(), step: hd.dataset.step, line: document.querySelector('.st__l')?.textContent || '' });
        if (!C.on) continue;
        const r = region(m.target);
        if (r) C.muts.push(r);
        if (m.type === 'attributes' && m.attributeName === 'style' && m.target.nodeType === 1) C.styled.add(m.target);
      }
    }).observe(document.body, { subtree: true, childList: true, attributes: true, characterData: true });
  });
  const opac = (el) => { let o = 1; for (let n = el; n && n.nodeType === 1; n = n.parentElement) o *= +getComputedStyle(n).opacity; return o; };
  const opaqueBg = (el) => { const c = getComputedStyle(el).backgroundColor; const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return false; const p = m[1].split(/[ ,/]+/).filter(Boolean); return p.length < 4 || +p[3] >= 0.95; };
  const texts = () => [...document.querySelectorAll('.hd *')].filter((el) => [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()));
  C.sample = () => {
    const hd = document.querySelector('.hd');
    const regs = new Set(C.muts); C.muts = [];
    for (const a of document.getAnimations()) {
      if (a.playState !== 'running') continue;
      const t = a.effect?.target; const r = region(t);
      if (r) regs.add(r);
      if (t && /transform|translate|clip-path|opacity/.test(a.transitionProperty || a.animationName || '')) C.styled.add(t);
    }
    // Moving = an element whose box moved since the last sample (GSAP inline styles or CSS transitions).
    const moving = [];
    for (const el of C.styled) {
      if (!el.isConnected || !hd.contains(el)) continue;
      const r = el.getBoundingClientRect(); const p = C.prev.get(el); C.prev.set(el, r);
      if (p && (Math.abs(p.top - r.top) > 0.5 || Math.abs(p.left - r.left) > 0.5 || Math.abs(p.height - r.height) > 0.5) && r.width && opac(el) > 0.05) moving.push(el);
    }
    C.styled = new Set([...C.styled].filter((el) => el.isConnected));
    const over = [];
    if (moving.length) {
      const T = texts();
      const paints = (e) => opaqueBg(e) || [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
      const shown = (e) => opac(e) > 0.05 && getComputedStyle(e).visibility !== 'hidden' && e.getBoundingClientRect().height > 0;
      // A moving container that paints nothing itself (e.g. the DM <ol> lifting) is tested through its visible text.
      const parts = (m) => (paints(m) ? [m] : T.filter((t) => m.contains(t) && shown(t)));
      for (const mm of moving) for (const m of parts(mm)) {
        const mr = m.getBoundingClientRect();
        for (const x of T) {
          if (mm.contains(x) || x.contains(mm) || m.contains(x) || x.contains(m)) continue;
          const xr = x.getBoundingClientRect();
          const w = Math.min(mr.right, xr.right) - Math.max(mr.left, xr.left), h = Math.min(mr.bottom, xr.bottom) - Math.max(mr.top, xr.top);
          if (w < 2 || h < 2 || opac(x) < 0.05) continue;
          const cx = Math.max(mr.left, xr.left) + w / 2, cy = Math.max(mr.top, xr.top) + h / 2;
          const stack = document.elementsFromPoint(cx, cy);
          const iM = stack.findIndex((e) => m.contains(e) || e.contains(m) && mm.contains(e)), iX = stack.findIndex((e) => x.contains(e) || e === x);
          if (iM < 0 || iX < 0) continue; // one of them is clipped away at that point
          const top = Math.min(iM, iX), bottom = Math.max(iM, iX);
          let cover = false;
          for (let i = top; i < bottom; i++) if (opaqueBg(stack[i]) && opac(stack[i]) >= 0.95) { cover = true; break; }
          const name = (e) => `${e.tagName.toLowerCase()}.${String(e.className).split(' ')[0]}`;
          over.push({ kind: cover ? 'cover' : 'garble', moving: name(m), text: name(x), words: x.textContent.trim().slice(0, 28), area: Math.round(w * h) });
        }
      }
    }
    const op = (s) => { const e = document.querySelector(s); return e && e.getBoundingClientRect().width ? +(+getComputedStyle(e).opacity).toFixed(2) : null; };
    const so = (s) => +(+getComputedStyle(document.querySelector(s)).opacity).toFixed(2);
    C.frames.push({ t: Math.round(performance.now()), step: hd.dataset.step, regs: [...regs], over,
      dim: { ph: op('.ph'), db: op('.db'), stack: op('.ph__stack') }, scr: [so('.scr--reel'), so('.scr--dm')],
      chip: document.querySelector('.chip[aria-pressed="true"]')?.dataset.kw || null, who: document.querySelector('.comp__av').textContent });
  };
  C.start = () => { C.on = true; C.frames = []; C.muts = []; C.timer = setInterval(C.sample, 100); };
  C.stop = () => { C.on = false; clearInterval(C.timer); return C.frames; };
};

async function open(view, extra = {}) {
  const ctx = await browser.newContext({ ...VIEWS[view], ...extra });
  await ctx.addInitScript(INIT);
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(url, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  return { ctx, page, errors };
}
const now = (page) => page.evaluate(() => performance.now());
const until = async (page, t) => { const d = t - (await now(page)); if (d > 0) await page.waitForTimeout(d); };
/** Waits for the autoplay story of `word` to begin (step ① with that keyword's line); returns t0 (typing start). */
async function storyStart(page, word, timeout = 45000) {
  const h = await page.waitForFunction((w) => window.__steps.find((s) => s.step === '1' && s.line.includes(w) && !s.used && (s.used = true)), word, { timeout });
  const s = await h.jsonValue();
  return s.t + LEAD;
}

// Phone step ③: the card sits over the crop (full width, over the bezel), clear of every visible DM item, and the DM
// bubble's first line stays below the thread's top fade.
const PH3_CHECK = () => {
  const b = document.querySelector('.dm__in').getBoundingClientRect(), w = document.querySelector('.dm-win').getBoundingClientRect(), c = document.querySelector('.ph3').getBoundingClientRect(), ph = document.querySelector('.ph').getBoundingClientRect();
  const shown = [...document.querySelectorAll('.hd .dm > li:not([hidden])')].filter((n) => n.getBoundingClientRect().height && getComputedStyle(n).visibility !== 'hidden' && +getComputedStyle(n).opacity > 0.05);
  const last = shown[shown.length - 1].getBoundingClientRect();
  return { bubbleTop: Math.round(b.top), threadTop: Math.round(w.top), bubbleFirstLineClear: b.top + 4 >= w.top + 8, card: [Math.round(c.top), Math.round(c.bottom)], crop: [Math.round(ph.left), Math.round(ph.right), Math.round(ph.bottom)],
    cardSpansCrop: Math.abs(c.left - ph.left) < 1 && Math.abs(c.right - ph.right) < 1 && c.bottom <= ph.bottom + 0.5, lastDmItemBottom: Math.round(last.bottom), cardClearOfDm: c.top >= last.bottom,
    rows: [...document.querySelectorAll('.hd .ph3__r')].filter((r) => r.getBoundingClientRect().height).map((r) => r.innerText.replace(/\s+/g, ' ')), dmShown: shown.map((n) => n.className) };
};

const hero = {
  ymap: () => {
    const box = (s) => { const e = document.querySelector(s); if (!e) return null; const b = e.getBoundingClientRect(); return b.width ? [Math.round(b.top), Math.round(b.bottom)] : 'hidden'; };
    return { header: box('.nav__bar'), eyebrow: box('.hd__eyebrow'), h1: box('.hd__h1'), sub: box('.hd__sub'), stepCaption: box('.hd__cap'), stepBar: box('.st'), phoneLabel: box('.hd__lab--ph'),
      phone: box('.ph'), tryRow: box('.hd__try'), chips: box('.hd__chips'), cta: box('.hd__join'), more: box('.hd__more'), dashboard: box('.db') };
  },
  overflow: () => {
    const W = innerWidth;
    const clipped = (el) => { for (let n = el.parentElement; n && n !== document.body; n = n.parentElement) { const o = getComputedStyle(n); if (o.overflowX !== 'visible' || o.overflowY !== 'visible') return true; } return false; };
    const off = [...document.querySelectorAll('body *')].filter((el) => { const b = el.getBoundingClientRect(); return b.width && (b.right > W + 0.5 || b.left < -0.5) && !clipped(el) && getComputedStyle(el).position !== 'fixed'; })
      .slice(0, 8).map((el) => `${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]} ${Math.round(el.getBoundingClientRect().right)}`);
    return { innerWidth: W, scrollWidth: document.documentElement.scrollWidth, offenders: off };
  },
  // Every visible text-bearing element in the hero: computed size >= 14 px.
  smallText: () => [...document.querySelectorAll('.hd *')].filter((el) => {
    if (![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) return false;
    const r = el.getBoundingClientRect(); if (!r.width || !r.height || el.closest('[hidden],.visually-hidden')) return false;
    return parseFloat(getComputedStyle(el).fontSize) < 13.95;
  }).map((el) => `${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]} ${getComputedStyle(el).fontSize} "${el.textContent.trim().slice(0, 20)}"`),
  // Interactive elements on screen (not in an inert / hidden screen): box (or ::before hit area) >= 44 × 44.
  taps: () => [...document.querySelectorAll('.hd a, .hd button, .hd input')].filter((el) => {
    const r = el.getBoundingClientRect(); if (!r.width || el.closest('[inert],[aria-hidden="true"]')) return false;
    const b = getComputedStyle(el, '::before'); let w = r.width, h = r.height;
    if (b.content !== 'none' && b.position === 'absolute') { const px = (v) => (v === 'auto' ? 0 : -parseFloat(v) || 0); w += px(b.left) + px(b.right); h += px(b.top) + px(b.bottom); }
    return w < 43.5 || h < 43.5;
  }).map((el) => `${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]} ${Math.round(el.getBoundingClientRect().width)}×${Math.round(el.getBoundingClientRect().height)}`),
  handles: () => {
    const vis = (list) => [...document.querySelectorAll(`.hd ${list} .cmt`)].filter((r) => { const b = r.getBoundingClientRect(), p = r.parentElement.getBoundingClientRect(); return b.width && b.top >= p.top - 1 && b.bottom <= p.bottom + 1; }).map((r) => r.dataset.handle);
    return { phone: vis('.sheet__rows'), dashboard: vis('.db__rows') };
  },
};

// Tap a chip: time the comment post (row in the phone sheet with its reveal begun) and the DM bubble on screen.
async function tapTiming(view, throttle = 1) {
  const { ctx, page, errors } = await open(view);
  if (throttle > 1) { const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: throttle }); }
  await page.waitForTimeout(300); // before the first autoplay cycle (step ① at ~0.7 s after the hero is in view)
  await page.evaluate(() => {
    const chip = document.querySelector('.chip[data-kw="guide"]'), b = document.querySelector('.dm__in'), stack = document.querySelector('.ph__stack');
    window.__t = {};
    chip.addEventListener('click', (e) => { window.__t.t0 = e.timeStamp; }, { capture: true, once: true });
    const loop = () => {
      const now = performance.now(), t = window.__t;
      if (t.t0 != null) {
        const row = document.querySelector('.sheet__rows .is-posted');
        if (t.post == null && row && +getComputedStyle(row).opacity > 0.05) t.post = now - t.t0;
        const op = +getComputedStyle(b).opacity, br = b.getBoundingClientRect(), sr = stack.getBoundingClientRect();
        if (b.hidden || op < 0.05) t.reset = true;
        if (t.shown == null && t.reset && br.width > 0 && br.left >= sr.left - 1 && br.right <= sr.right + 1 && op > 0.05) t.shown = now - t.t0;
        if (t.full == null && t.shown != null && op >= 0.999) t.full = now - t.t0;
      }
      if (t.full == null || t.post == null) requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  });
  await page.click('.chip[data-kw="guide"]');
  await page.waitForFunction(() => window.__t.full != null && window.__t.post != null, null, { timeout: 15000 });
  const t = await page.evaluate(() => window.__t);
  await ctx.close();
  return { postMs: Math.round(t.post), bubbleShownMs: Math.round(t.shown), bubbleFullMs: Math.round(t.full), errors };
}

/** Clarity verdict for one story cycle: frames where a region outside the step's screen changed, and overlaps. */
function clarity(frames, view) {
  let last = null, since = 0;
  const bad = [], garble = [], cover = new Map(), dims = [];
  for (const f of frames) {
    if (f.step !== last) { last = f.step; since = f.t; }
    const dt = f.t - since;
    const active = f.step === '1' || f.step === '2' || f.step === 'n' ? ['phone'] : f.step === '3' ? (view === 'phone' ? ['card'] : ['dash']) : [];
    const allowed = new Set(['steps', ...active, ...(dt <= 450 ? ['phone', 'dash', 'card'] : [])]);
    if (view === 'phone') f.regs = f.regs.filter((r) => r !== 'dash'); // the dashboard is display: none on phones
    const extra = f.regs.filter((r) => !allowed.has(r));
    if (extra.length) bad.push({ t: f.t, step: f.step, dt, regions: f.regs });
    f.over.forEach((o) => { if (o.kind === 'garble') garble.push({ t: f.t, step: f.step, ...o }); else cover.set(`${o.moving} over ${o.text}`, (cover.get(`${o.moving} over ${o.text}`) || 0) + 1); });
    if (dt > 400) dims.push({ step: f.step, ...f.dim });
  }
  const dimAt = (s) => dims.find((d) => d.step === s) || null;
  const regionsPerFrame = frames.map((f) => f.regs.filter((r) => r !== 'steps').length);
  return {
    frames: frames.length,
    framesWithOffStepChange: bad.length, offStep: bad.slice(0, 12),
    maxScreensChangingAtOnce: Math.max(0, ...regionsPerFrame),
    garbleOverlaps: garble.length, garble: garble.slice(0, 12),
    opaqueCovers: Object.fromEntries(cover),
    dim: { step1: dimAt('1'), step2: dimAt('2'), step3: dimAt('3'), done: dimAt('4') },
    screensSemiTransparent: frames.filter((f) => f.scr.some((o) => o > 0.05 && o < 0.95)).length,
    chipPressedDuringAutoplay: frames.filter((f) => f.chip).length,
    composerInitials: [...new Set(frames.map((f) => f.who))],
  };
}

async function run(view) {
  const r = {};
  const { ctx, page, errors } = await open(view);
  await page.waitForTimeout(900);
  await shot(page, `${view}-1-idle`);
  r.ymap = await page.evaluate(hero.ymap);
  r.overflow = await page.evaluate(hero.overflow);
  r.smallText = await page.evaluate(hero.smallText);
  r.tapTargets = await page.evaluate(hero.taps);
  r.handlesAtRest = await page.evaluate(hero.handles);
  // GUIDE story (autoplay): shots at each step. Story times (section.js storyT('GUIDE')): post 1200, ② 2300 (banner),
  // push 3640 (dots already shown), bubble ~4310, "✓ Guide sent by Pique" ~4910, "Open" tap 5610, ③ 6060, done 7460,
  // next cycle ~9700.
  r.firstCycle = await page.evaluate(() => ({ heroInView: 'at load', step1At: Math.round(window.__steps.find((x) => x.step === '1')?.t || -1) }));
  let t0 = await storyStart(page, 'GUIDE');
  r.firstCycle.typingAt = Math.round(t0);
  // Banner: fully on screen for how long before the push, and its DM line not truncated.
  await page.evaluate(() => {
    const b = document.querySelector('.ph__banner'), sc = document.querySelector('.ph__screen');
    window.__ban = { on: null, off: null };
    const loop = () => { const full = Math.abs(new DOMMatrix(getComputedStyle(b).transform).m42) < 0.5;
      if (full && window.__ban.on == null) window.__ban.on = performance.now();
      if (!full && window.__ban.on != null && window.__ban.off == null) window.__ban.off = performance.now();
      if (window.__ban.off == null) requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  });
  // Round 3 tracker (every frame until t0 + 6600): chip -> press order and gap (R3), the press releases (R4), the DM
  // thread is never empty once the DM screen is in (R5) and the bubble lands after the push ends, typing visible (R6).
  await page.evaluate((t0) => {
    const q = (s) => document.querySelector(s), op = (e) => +getComputedStyle(e).opacity;
    const st = q('.ph__stack'), dm = q('.scr--dm'), open = q('.dm__open'), sys = q('.dm__sys'), bub = q('.dm__in');
    const items = ['.dm__dots', '.dm__ctx', '.dm__in', '.dm__card', '.dm__out', '.dm__sys'].map(q);
    const R = (window.__r3 = { chipAt: null, pressAt: null, releaseAt: null, pushEnd: null, bubbleAt: null, dmFrames: 0, emptyFrames: 0, typed: {} });
    const loop = () => {
      const now = performance.now(), s = st.getBoundingClientRect(), d = dm.getBoundingClientRect();
      const inView = d.left <= s.left + s.width * 0.5;
      if (inView) {
        R.dmFrames++;
        const any = items.some((e) => !e.hidden && e.getBoundingClientRect().height > 0 && getComputedStyle(e).display !== 'none' && getComputedStyle(e).visibility !== 'hidden' && op(e) > 0.5);
        if (!any) R.emptyFrames++;
      }
      if (R.pushEnd == null && Math.abs(d.left - s.left) < 1 && now > t0 + 1000) R.pushEnd = now;
      if (R.bubbleAt == null && R.pushEnd != null && op(bub) >= 0.99) R.bubbleAt = now;
      if (R.chipAt == null && inView && op(sys) > 0.5) R.chipAt = now;
      if (R.pressAt == null && open.classList.contains('is-pressed')) R.pressAt = now;
      if (R.pressAt != null && R.releaseAt == null && !open.classList.contains('is-pressed')) R.releaseAt = now;
      for (const ms of [300, 500, 900]) if (R.typed[ms] == null && now >= t0 + ms) R.typed[ms] = q('.comp__in').value;
      if (now < t0 + 6600) requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }, t0);
  await until(page, t0 + 1700); await shot(page, `${view}-2-guide-step1`);
  r.handlesStep1 = await page.evaluate(hero.handles);
  r.whoStep1 = await page.evaluate(() => ({ composer: document.querySelector('.comp__av').textContent, posted: document.querySelector('.sheet__rows .is-posted')?.dataset.handle, chipPressed: document.querySelector('.chip[aria-pressed="true"]')?.dataset.kw || null }));
  await until(page, t0 + 3100); await shot(page, `${view}-3-guide-step2-banner`);
  r.banner = await page.evaluate(() => { const m = document.querySelector('.ph__banner-m'), b = document.querySelector('.ph__banner').getBoundingClientRect(), s = document.querySelector('.ph__screen').getBoundingClientRect();
    return { text: m.textContent, truncated: m.scrollWidth > m.clientWidth + 1 || getComputedStyle(m).textOverflow === 'ellipsis' && getComputedStyle(m).whiteSpace === 'nowrap', lines: Math.round(m.getBoundingClientRect().height / parseFloat(getComputedStyle(m).lineHeight)), insideScreen: b.left >= s.left && b.right <= s.right }; });
  await until(page, t0 + 5350); await shot(page, `${view}-4-guide-step2-dm`);
  r.banner.heldMs = await page.evaluate(() => Math.round(window.__ban.off - window.__ban.on));
  await until(page, t0 + 6700);
  r.round3 = await page.evaluate(() => { const R = window.__r3;
    return { typedAt300_500_900: R.typed, chipBeforePressMs: R.chipAt && R.pressAt ? Math.round(R.pressAt - R.chipAt) : null, pressReleasedAfterMs: R.releaseAt && R.pressAt ? Math.round(R.releaseAt - R.pressAt) : null,
      openLooksNormalNow: !document.querySelector('.dm__open').classList.contains('is-pressed'), bubbleAfterPushEndMs: R.bubbleAt && R.pushEnd ? Math.round(R.bubbleAt - R.pushEnd) : null,
      dmFrames: R.dmFrames, emptyDmFrames: R.emptyFrames }; });
  await until(page, t0 + 6950); await shot(page, `${view}-5-guide-step3`);
  r.round3.underline = await page.evaluate(() => { const on = [document.querySelector('.st__i[data-st="on"] .st__l'), document.querySelector('.cap__t')].find((e) => e && e.getBoundingClientRect().width);
    return on ? getComputedStyle(on, '::after').transform : null; });
  r.round3.labels = await page.evaluate(() => ({ titles: [...document.querySelectorAll('.st__h')].map((n) => n.textContent), tryLabel: document.querySelector('.hd__try-t').textContent, chip: document.querySelector('.dm__chip').textContent }));
  r.round3.initials = await page.evaluate(() => { const m = {}; document.querySelectorAll('.hd .sheet__rows .cmt, .hd .db__rows .cmt').forEach((r) => { m[r.dataset.handle] = r.querySelector('.cmt__av').textContent; }); m.composer = document.querySelector('.comp__av').textContent; return m; });
  r.round3.dashMarks = await page.evaluate(() => [...document.querySelectorAll('.hd .db__rows .cmt')].map((r) => `${r.dataset.handle}:${r.querySelector('.mark')?.textContent || '-'}:${+getComputedStyle(r).opacity}`));
  if (view === 'phone') r.round3.card = await page.evaluate(() => { const c = document.querySelector('.ph3'), ph = document.querySelector('.ph').getBoundingClientRect(), b = c.getBoundingClientRect(), d = c.querySelector('.ph3__d');
    return { bg: getComputedStyle(c).backgroundColor, plusOne: `${getComputedStyle(d).fontSize} ${getComputedStyle(d).fontFamily.split(',')[0]}`, centerAt: +(((b.top + b.bottom) / 2 - ph.top) / ph.height).toFixed(2), gapToCropBottom: Math.round(ph.bottom - b.bottom), text: c.innerText.replace(/\s+/g, ' ') }; });
  r.tapTargetsStep3 = await page.evaluate(hero.taps);
  if (view === 'phone') r.step3Card = await page.evaluate(PH3_CHECK);
  await until(page, t0 + 7900);
  r.handlesDone = await page.evaluate(hero.handles);
  r.smallTextDone = await page.evaluate(hero.smallText);
  r.guideDone = await page.evaluate(() => ({ snap: [...document.querySelectorAll('.hd [data-snap]')].map((n) => n.textContent), step3: document.querySelectorAll('.st__l')[2].textContent,
    card: document.querySelector('.ph3').getBoundingClientRect().width && getComputedStyle(document.querySelector('.ph3')).visibility === 'visible' ? document.querySelector('.ph3').innerText.replace(/\s+/g, ' ') : 'hidden' }));
  r.domNodesHero = await page.evaluate(() => document.querySelector('.hd').querySelectorAll('*').length);
  // LINK and FREE payoff frames (the rest frame after ③).
  t0 = await storyStart(page, 'LINK');
  await until(page, t0 + 7900); await shot(page, `${view}-6-payoff-link`);
  r.link = await page.evaluate(() => ({ clicks: document.querySelector('[data-snap="3"]').textContent, pressed: document.querySelector('.dm__open').classList.contains('is-pressed') }));
  t0 = await storyStart(page, 'FREE');
  await until(page, t0 + 7900); await shot(page, `${view}-7-payoff-free`);
  r.free = await page.evaluate(() => ({ leads: document.querySelector('[data-snap="2"]').textContent, reply: !document.querySelector('.dm__out').hidden }));
  r.clsFullCycle = +(await page.evaluate(() => window.__cls)).toFixed(4);
  r.domNodesHeroMax = Math.max(r.domNodesHero, await page.evaluate(() => document.querySelector('.hd').querySelectorAll('*').length));
  // No keyword: back to the Reel, "hello" + Enter in the phone's own comment box.
  await page.click('.scr__back');
  await page.waitForTimeout(400);
  await page.fill('.comp__in', 'hello');
  await page.press('.comp__in', 'Enter');
  await page.waitForTimeout(1300);
  await shot(page, `${view}-8-nomatch`);
  r.nomatch = await page.evaluate(() => ({ plainRow: document.querySelector('.sheet__rows .cmt--you .cmt__no')?.textContent, screen: document.querySelector('.ph__stack').dataset.current,
    steps: [...document.querySelectorAll('.st__i')].map((li) => `${li.dataset.st}: ${li.querySelector('.st__l').textContent}`), caption: document.querySelector('.hd__cap').textContent,
    dbOpacity: getComputedStyle(document.querySelector('.db')).opacity, dbRows: [...document.querySelectorAll('.hd .db__rows .cmt')].map((x) => x.dataset.handle) }));
  // Waitlist sheet.
  await page.evaluate(() => scrollTo(0, 0));
  await page.click('.hd__join');
  await page.waitForTimeout(500);
  await shot(page, `${view}-10-sheet-open`);
  r.sheetFocus = await page.evaluate(() => document.activeElement?.id);
  r.dataLayer = await page.evaluate(() => (window.dataLayer || []).map((e) => e.event + (e.kw ? `:${e.kw}:${e.source || ''}` : '')));
  r.errors = errors;
  await ctx.close();
  // Reduced motion: the GUIDE end frame, no cycling.
  const rmv = await open(view, { reducedMotion: 'reduce' });
  await rmv.page.waitForTimeout(800);
  await shot(rmv.page, `${view}-9-reduced-motion`);
  await rmv.page.waitForTimeout(4000);
  r.reducedMotion = await rmv.page.evaluate(() => ({ step: document.querySelector('.hd').dataset.step, screen: document.querySelector('.ph__stack').dataset.current,
    steps: [...document.querySelectorAll('.st__i')].map((li) => li.dataset.st), chip: document.querySelector('.chip[aria-pressed="true"]')?.dataset.kw,
    phOpacity: getComputedStyle(document.querySelector('.ph')).opacity, dbOpacity: getComputedStyle(document.querySelector('.db')).opacity,
    dashTop: document.querySelector('.db__rows .cmt')?.dataset.handle, snap: [...document.querySelectorAll('.hd [data-snap]')].map((n) => n.textContent),
    card: document.querySelector('.ph3').getBoundingClientRect().width ? document.querySelector('.ph3').textContent.replace(/\s+/g, ' ').trim() : 'hidden',
    autotyping: document.querySelector('.hd').classList.contains('is-autotyping') }));
  r.reducedMotionErrors = rmv.errors;
  await rmv.ctx.close();
  // Clarity: one whole GUIDE story cycle (begin -> next begin) sampled every 100 ms in its own session, with no
  // screenshots (a screenshot makes ScrollTrigger re-render the scroll-exit transform, which reads as motion).
  const cl = await open(view);
  t0 = await storyStart(cl.page, 'GUIDE');
  await cl.page.evaluate(() => window.__clar.start());
  await until(cl.page, t0 + 9600);
  r.clarity = clarity(await cl.page.evaluate(() => window.__clar.stop()), view);
  r.clarity.errors = cl.errors;
  await cl.ctx.close();
  r.tap = await tapTiming(view);
  if (view === 'phone') r.tapCpu4x = await tapTiming(view, 4);
  return r;
}

async function extra() {
  const r = {};
  for (const v of ['d1280', 'se']) {
    const { ctx, page, errors } = await open(v);
    await page.waitForTimeout(900);
    await shot(page, `${v === 'd1280' ? 'desktop1280' : 'phone375x667'}-1-idle`);
    r[v] = { ymap: await page.evaluate(hero.ymap), overflow: await page.evaluate(hero.overflow), smallText: await page.evaluate(hero.smallText) };
    if (v === 'se') {
      const t0 = await storyStart(page, 'GUIDE');
      await until(page, t0 + 5350); await shot(page, 'phone375x667-3-guide-step2');
      r[v].step2 = await page.evaluate(() => { const b = document.querySelector('.dm__in').getBoundingClientRect(), d = document.querySelector('.dm').getBoundingClientRect(); return { bubbleTop: Math.round(b.top), threadTop: Math.round(d.top), clearOfFade: b.top >= d.top + 8 }; });
      await until(page, t0 + 6950); await shot(page, 'phone375x667-4-guide-step3');
      r[v].step3 = await page.evaluate(PH3_CHECK);
    } else {
      const y = r[v].ymap; r[v].fit = { stepBarTop: y.stepBar[0], chipRowBottom: y.chips[1], spare: 800 - y.chips[1] };
    }
    r[v].errors = errors;
    await ctx.close();
  }
  return r;
}

async function weight() {
  const aliases = { name: 'aliases', setup(b) {
    b.onResolve({ filter: /^@source\// }, (a) => ({ path: path.resolve(root, '../source', a.path.slice(8)) }));
    b.onResolve({ filter: /^@client$/ }, () => ({ path: path.resolve(root, '../client.json') }));
  } };
  const gzKB = (buf) => +(zlib.gzipSync(buf, { level: 9 }).length / 1024).toFixed(1);
  const bundle = async (opts) => (await esbuild({ bundle: true, minify: true, write: false, format: 'esm', plugins: [aliases], ...opts })).outputFiles[0].contents;
  const sized = (code) => ({ minKB: +(code.length / 1024).toFixed(1), gzKB: gzKB(code) });
  const heroOnly = await bundle({ entryPoints: [path.join(root, 'src/sections/hero-demo/section.js')], external: ['../../lib/*', 'gsap', 'gsap/*'] });
  const heroCode = await bundle({ entryPoints: [path.join(root, 'src/sections/hero-demo/section.js')], external: ['gsap', 'gsap/*'] });
  const gsapCode = await bundle({ stdin: { contents: `import gsap from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger'; gsap.registerPlugin(ScrollTrigger); export { gsap };`, resolveDir: root } });
  const distJs = fs.readdirSync(path.join(root, 'dist/assets')).filter((f) => f.endsWith('.js')).map((f) => fs.readFileSync(path.join(root, 'dist/assets', f)));
  const page = Buffer.concat(distJs);
  return { heroSectionOnly: sized(heroOnly), heroSectionWithItsLibs_noGsap: sized(heroCode), gsapPlusScrollTrigger: sized(gsapCode), wholePageJs_dist: sized(page), pageJsBeyondGsap_gzKB: +(gzKB(page) - gzKB(gsapCode)).toFixed(1) };
}

const jobs = { desktop: () => run('desktop'), phone: () => run('phone'), extra, weight };
const tasks = only ? [only] : ['desktop', 'phone', 'extra', 'weight'];
for (const k of tasks) report[k] = await jobs[k](); // one at a time, so timings are not skewed by a parallel run
fs.writeFileSync(reportFile, JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
await browser.close();
await server.close();
