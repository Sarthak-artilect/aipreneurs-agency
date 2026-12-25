// Motion helpers on GSAP + ScrollTrigger. Lenis smooth scroll on desktop only.
// Rules (DESIGN-DIRECTION §3): slow (600-1100 ms, ease-out), entrances on INNER wrappers,
// scroll scrub on OUTER wrappers, no scrub/parallax under prefers-reduced-motion.
// Brand changes (rohitkhatri): Flip + flipReflow removed (unused in this motion plan, saves ~9 KB gz, DESIGN-DIRECTION
// §4.12); SSR-safe at import (the build prerenders hero markup in Node); three new helpers at the end: stickyScene,
// drawStroke, chapterTint (DESIGN-DIRECTION §4.13).
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

const HAS_DOM = typeof window !== 'undefined' && typeof document !== 'undefined';
if (HAS_DOM) gsap.registerPlugin(ScrollTrigger);
gsap.defaults({ ease: 'expo.out', duration: 0.56 }); // --ease-out / --t-base
export { gsap, ScrollTrigger };

const rmq = HAS_DOM ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
export const prefersReduced = () => rmq.matches;
/** Desktop = wide + fine pointer. Phones and tablets keep native scroll. */
export const DESKTOP_MQ = '(min-width: 1024px) and (hover: hover) and (pointer: fine)';
export const isDesktop = () => HAS_DOM && matchMedia(DESKTOP_MQ).matches;
/** Phone layout breakpoint used by the scenes (DESIGN-DIRECTION §4: phone < 768 px). */
export const PHONE_MQ = '(max-width: 767.98px)';
/** Pinned / horizontal travel is allowed only at >= 768 px (phones get snap rails). */
export const PIN_MQ = '(min-width: 768px) and (prefers-reduced-motion: no-preference)';
/** Shared gsap.matchMedia: use mm.add(PIN_MQ, () => {...}) so tweens auto-revert on breakpoint change. */
export const mm = HAS_DOM ? gsap.matchMedia() : { add() {}, revert() {} };

export let lenis = null;
export function initLenis() {
  if (lenis || prefersReduced() || !isDesktop()) return lenis;
  // lerp (no duration/easing): one light smoothing stage; scrubs run scrub: true on top of it (no double smoothing).
  lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9, smoothWheel: true }); // same glide as the V2 reference
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis && lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  return lenis;
}
export const stopScroll = () => (lenis ? lenis.stop() : document.documentElement.style.setProperty('overflow', 'hidden'));
/** Scrub value for scroll-linked tweens: raw (true) when Lenis already smooths the scroll, a short catch-up otherwise. */
export const scrubFor = (phone = 0.3) => (lenis ? true : phone);
export const startScroll = () => (lenis ? lenis.start() : document.documentElement.style.removeProperty('overflow'));
/** Smooth scroll to an element or y, respecting Lenis and reduced motion. */
export function smoothScrollTo(target, opts = {}) {
  if (lenis) return lenis.scrollTo(target, opts);
  const y = typeof target === 'number' ? target : target.getBoundingClientRect().top + scrollY + (opts.offset || 0);
  window.scrollTo({ top: y, behavior: prefersReduced() ? 'auto' : 'smooth' });
}

/* ---------- Reveals: [data-reveal] (CSS transition in base.css), staggered inside [data-reveal-group] ---------- */
let io;
export function initReveals(root = document) {
  if (prefersReduced() || !('IntersectionObserver' in window)) {
    root.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-in'));
    return;
  }
  document.documentElement.classList.add('motion-ok');
  io ??= new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  root.querySelectorAll('[data-reveal-group]').forEach((g) => {
    const step = Number(g.dataset.revealGroup) || 90;
    g.querySelectorAll('[data-reveal]').forEach((el, i) => el.style.setProperty('--reveal-delay', `${i * step}ms`));
  });
  root.querySelectorAll('[data-reveal]:not(.is-in)').forEach((el) => io.observe(el));
}

/* ---------- Word rise (manifesto, founder's note) ---------- */
/** Splits an element's text into masked words. Screen readers get one clean copy. Returns the inner spans. */
export function splitWords(el) {
  if (el.dataset.split) return [...el.querySelectorAll('.word > span')];
  const text = el.textContent.trim().replace(/\s+/g, ' ');
  el.dataset.split = '1';
  el.innerHTML = `<span class="visually-hidden">${text.replace(/</g, '&lt;')}</span><span aria-hidden="true">${
    text.split(' ').map((w) => `<span class="word"><span>${w.replace(/</g, '&lt;')}</span></span>`).join(' ')}</span>`;
  return [...el.querySelectorAll('.word > span')];
}
/** Words rise into place once, when the element enters. No-op (text stays visible) under reduced motion. */
export function wordRise(el, { stagger = 0.035, start = 'top 82%', duration = 1.1 } = {}) {
  if (prefersReduced()) return null;
  const words = splitWords(el);
  return gsap.from(words, { yPercent: 110, opacity: 0, duration, stagger, ease: 'expo.out',
    scrollTrigger: { trigger: el, start, once: true } });
}

/* ---------- Scroll scrub (outer wrappers only) ---------- */
/** gsap timeline scrubbed by scroll. Returns null under reduced motion, so callers render the end state. */
export function scrub(trigger, vars = {}, build) {
  if (prefersReduced()) return null;
  const tl = gsap.timeline({ scrollTrigger: { trigger, start: 'top bottom', end: 'bottom top', scrub: scrubFor(), ...vars } });
  build?.(tl);
  return tl;
}
/** Variable-font "breathing" for kinetic wordmarks: weight and optical size follow scroll. */
export function breatheType(el, { from = [400, 96], to = [900, 6], ...vars } = {}) {
  if (prefersReduced()) return null;
  const s = { w: from[0], o: from[1] };
  const apply = () => (el.style.fontVariationSettings = `"wght" ${s.w.toFixed(0)}, "opsz" ${s.o.toFixed(1)}`);
  apply();
  return gsap.to(s, { w: to[0], o: to[1], ease: 'none', onUpdate: apply,
    scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: scrubFor(), ...vars } });
}

/* ---------- Light sweep on metal (.sweep in base.css) ---------- */
/**
 * Highlight follows the cursor on desktop. On touch: it follows the phone's tilt (DeviceOrientation,
 * where the browser grants it without a prompt), sweeps once when a card enters view, and every 6 s
 * an idle auto-sweep crosses the visible cards so the effect is always seen on phones.
 */
export function lightSweep(el) {
  el.classList.add('sweep');
  if (prefersReduced()) return;
  if (matchMedia('(hover: hover)').matches) {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
      el.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
    });
  } else {
    touchSweep.add(el);
  }
}

const touchSweep = (() => {
  const visible = new Set();
  let io = null, lastTilt = 0, timer = 0;
  const sweep = (el, delay = 0) => {
    const pos = { x: -20 };
    el.classList.add('is-sweeping');
    gsap.to(pos, { x: 120, duration: 1.6, delay, ease: 'power2.inOut',
      onUpdate: () => el.style.setProperty('--mx', `${pos.x}%`),
      onComplete: () => { if (performance.now() - lastTilt > 1500) el.classList.remove('is-sweeping'); } });
  };
  const onTilt = (e) => {
    if (e.gamma == null) return;
    lastTilt = performance.now();
    const x = Math.max(-35, Math.min(35, e.gamma)); // left-right tilt
    const y = Math.max(-20, Math.min(60, (e.beta ?? 45) - 20)); // front-back tilt, held ~45deg
    for (const el of visible) {
      el.classList.add('is-sweeping');
      el.style.setProperty('--mx', `${50 + (x / 35) * 55}%`);
      el.style.setProperty('--my', `${(y / 60) * 70 + 10}%`);
    }
  };
  const idle = () => {
    if (performance.now() - lastTilt > 3000 && !document.hidden) [...visible].forEach((el, i) => sweep(el, i * 0.12));
  };
  return {
    add(el) {
      if (!io) {
        io = new IntersectionObserver((entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              if (!e.target.dataset.swept) { e.target.dataset.swept = '1'; sweep(e.target, 0.2); }
              visible.add(e.target);
            } else { visible.delete(e.target); e.target.classList.remove('is-sweeping'); }
          }
        }, { threshold: 0.35 });
        // iOS needs a permission prompt for orientation; we never prompt, the idle sweep covers it.
        if ('DeviceOrientationEvent' in window && typeof DeviceOrientationEvent.requestPermission !== 'function') {
          addEventListener('deviceorientation', onTilt, { passive: true });
        }
        timer = setInterval(idle, 6000);
      }
      io.observe(el);
    },
  };
})();

/** Start loading lazy images ~800 px before they scroll in, so fast scrolls never meet an empty card. */
export function preloadNear(root = document, margin = '800px 0px') {
  const imgs = [...root.querySelectorAll('img[loading="lazy"]:not(.card__img--alt):not(.pcard__img--alt)')];
  if (!('IntersectionObserver' in window) || !imgs.length) return;
  const pio = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.loading = 'eager'; pio.unobserve(e.target); }
  }, { rootMargin: margin });
  imgs.forEach((i) => pio.observe(i));
}

/** Re-measure triggers ONCE, after both fonts and the load event (layout shifts move pin points). Scenes are built
 *  eagerly, so nothing else calls refresh() mid-scroll. */
export function settle() {
  const loaded = document.readyState === 'complete' ? Promise.resolve() : new Promise((r) => addEventListener('load', r, { once: true }));
  Promise.all([document.fonts?.ready, loaded]).then(() => requestAnimationFrame(() => ScrollTrigger.refresh()));
}

/* =====================================================================================================
   Interaction helpers proven on earlier brands (see library/motion/RECIPES.md). Slow ease-out, small distances, no bounce.
   Every helper renders the END state under prefers-reduced-motion.
   ===================================================================================================== */

/**
 * Clip-path wipe: reveals an element (e.g. a brand graphic) left to right, once. Built for Underneat's swirl line.
 * Markup: <img class="swirl" ...> (or any element). Reduced motion: shown at once, no wipe.
 */
export function swirlWipe(el, { delay = 0.25, duration = 2.2 } = {}) {
  if (!el) return null;
  if (prefersReduced()) { el.style.clipPath = 'none'; return null; }
  return gsap.fromTo(el, { clipPath: 'inset(0 100% 0 0)' },
    { clipPath: 'inset(0 0% 0 0)', duration, delay, ease: 'power2.inOut', clearProps: 'clipPath' });
}

/**
 * Crossfade in place (state toggles, colour galleries; built for Underneat's 9 AM / 9 PM toggle). Fades `from` out and `to` in over --t-base.
 * `swap()` runs at the midpoint (e.g. toggles [hidden]). Reduced motion: swap() only.
 */
export function crossfade(el, swap, { duration = 0.6 } = {}) {
  if (prefersReduced() || !el) { swap(); return null; }
  const half = duration / 2;
  return gsap.timeline()
    .to(el, { opacity: 0, y: 8, duration: half, ease: 'power1.in' })
    .add(swap)
    .to(el, { opacity: 1, y: 0, duration: half, ease: 'power3.out', clearProps: 'opacity,transform' });
}

/**
 * Meter fill: adds .is-filled to each .cmeter when it enters the viewport; the section CSS
 * runs the fill animation (built for Underneat's compression meter). Reduced motion: filled from the start, no sweep.
 */
let meterIO;
export function meterFill(root = document) {
  const meters = [...root.querySelectorAll('.cmeter:not(.is-filled)')];
  if (!meters.length) return;
  if (prefersReduced() || !('IntersectionObserver' in window)) { meters.forEach((m) => m.classList.add('is-filled', 'no-anim')); return; }
  meterIO ??= new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-filled'); meterIO.unobserve(e.target); }
  }, { threshold: 0.6 });
  meters.forEach((m) => meterIO.observe(m));
}

/**
 * Header that hides on scroll down and shows on scroll up. Toggles .is-hidden / .is-scrolled.
 * Uses Lenis when present. Reduced motion: the header still hides/shows, CSS makes it instant.
 */
export function hideOnScroll(el, { offset = 120, tolerance = 6 } = {}) {
  let last = scrollY;
  const onScroll = () => {
    const y = Math.max(0, scrollY);
    el.classList.toggle('is-scrolled', y > 8);
    if (el.matches(':focus-within') || document.documentElement.classList.contains('menu-open')) { last = y; return; }
    if (Math.abs(y - last) < tolerance) return;
    el.classList.toggle('is-hidden', y > last && y > offset);
    last = y;
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  return () => removeEventListener('scroll', onScroll);
}

/**
 * Phone translation of a pinned/scrubbed scene (library/motion/MOBILE-PARITY.md §1): play a scene timeline when the
 * element is ≥ `threshold` in view, pause it off-screen, replay from the start on re-entry, tap to replay.
 * `build()` returns a paused gsap timeline. Reduced motion: jumps to the finished frame and never plays.
 * Returns a cleanup function (use inside mm.add for the < 768 px branch).
 */
export function playInView(el, build, { threshold = 0.5, replay = true, tapToReplay = true } = {}) {
  const tl = build().pause(0);
  if (prefersReduced()) { tl.progress(1); return () => tl.kill(); }
  let seen = false;
  const io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { if (!seen || replay) tl.restart(); seen = true; } else tl.pause();
  }, { threshold });
  io.observe(el);
  const tap = () => tl.restart();
  if (tapToReplay) el.addEventListener('click', tap);
  return () => { io.disconnect(); el.removeEventListener('click', tap); tl.kill(); };
}

/* =====================================================================================================
   NEW HELPERS (DESIGN-DIRECTION §4.13): stickyScene · drawStroke · chapterTint. Generic, no brand values inside.
   Each one renders the finished frame under prefers-reduced-motion.
   ===================================================================================================== */

const toEls = (t, root = document) =>
  !t ? [] : typeof t === 'string' ? [...root.querySelectorAll(t)] : t.length !== undefined && !t.tagName ? [...t] : [t];
/** `?scrub=raw` forces scrub: true on phones too, so smoothing lag never hides long frames (parity gate). */
const RAW_SCRUB = HAS_DOM && new URLSearchParams(location.search).get('scrub') === 'raw';

/**
 * Sticky scene: a real section `height: calc(100svh + var(--scene-len))` whose child `.scene__stage` is
 * `position: sticky; top: 0; height: 100svh` (CSS in base.css). No ScrollTrigger pin, no pin-spacer.
 * A scrubbed timeline runs over the section from 'top top' to 'bottom bottom'; build it in progress units 0..1
 * (`tl.to(x, {...}, 0.22)`): the helper pads the timeline to exactly 1.
 *
 *   stickyScene(section, { length: { desktop: 1.4, phone: 1.6 }, scrub: { desktop: true, phone: 0.4 },
 *     beats: [{ at: 0.68, play: () => gsap.timeline()..., rewind?: (tl) => {} }] }, (tl, { phone }) => { ... })
 *
 * - Length is written as --scene-desktop / --scene-phone (author the same values inline in the markup so the
 *   height is right at first paint and nothing shifts).
 * - Beats are time-based timelines fired when progress crosses `at` going forward; going back rewinds them
 *   (`rewind(tl)` or tl.timeScale(2).reverse()). Jumping into the scene past a beat plays it.
 * - Built eagerly by default (`lazy: false`): a lazy build forced a mid-scroll ScrollTrigger.refresh(). `lazy: true`
 *   still builds within 1.5 screens, without refreshing (settle() re-measures once after fonts + load).
 * - Reduced motion: --scene-len 0, `onReduced()` runs (show the final frame), returns null.
 * Returns { tl, st, revert } (tl/st are getters: they change when the breakpoint changes) or null.
 */
export function stickyScene(section, { length = { desktop: 1.4, phone: 1.6 }, scrub = { desktop: true, phone: 0.3 },
  beats = [], lazy = false, onReduced } = {}, build) {
  if (!section) return null;
  section.style.setProperty('--scene-desktop', length.desktop);
  section.style.setProperty('--scene-phone', length.phone);
  if (prefersReduced()) {
    section.style.setProperty('--scene-len', '0px');
    section.classList.add('is-final');
    onReduced?.();
    return null;
  }
  const state = { tl: null, st: null, ctx: null };
  const setup = () => {
    state.ctx = gsap.matchMedia();
    state.ctx.add({ phone: PHONE_MQ, desktop: '(min-width: 768px)' }, (c) => {
      const { phone } = c.conditions;
      const fired = beats.map(() => null);
      let last = 0;
      const onUpdate = (self) => {
        const p = self.progress;
        beats.forEach((b, i) => {
          if (last < b.at && p >= b.at) { fired[i] = fired[i] ? fired[i].timeScale(1).play() : b.play?.() || null; }
          else if (last >= b.at && p < b.at && fired[i]) {
            if (b.rewind) b.rewind(fired[i]); else fired[i].timeScale(2).reverse();
          }
        });
        last = p;
      };
      const tl = gsap.timeline({
        defaults: { ease: 'none', duration: 0.1 },
        scrollTrigger: {
          trigger: section, start: 'top top', end: 'bottom bottom',
          scrub: phone ? (RAW_SCRUB ? true : scrub.phone) : scrub.desktop,
          invalidateOnRefresh: true, onUpdate,
        },
      });
      build?.(tl, c.conditions);
      if (tl.duration() < 1) tl.set({}, {}, 1); // progress units: total = 1
      state.tl = tl; state.st = tl.scrollTrigger;
      return () => { fired.forEach((f) => f?.kill()); };
    });
  };
  if (lazy && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); setup(); } },
      { rootMargin: '150% 0px 150% 0px' });
    io.observe(section);
  } else setup();
  return {
    get tl() { return state.tl; },
    get st() { return state.st; },
    revert() { state.ctx?.revert(); },
  };
}

/**
 * Draw (or erase) SVG strokes: sets pathLength="1" and a 1-on/2-off dash, then tweens stroke-dashoffset
 * 1.01 → 0 (draw) or 0 → -1.01 (erase, `reverse: true`). The extra 0.01 keeps round caps from leaving a dot.
 * Works standalone or inside a timeline (`tl.add(drawStroke(paths, {...}), 0.05)`).
 * Use <path> elements (Safari ignores pathLength on some basic shapes).
 * Reduced motion: strokes stay drawn (or erased, when reverse), returns null.
 */
export const STROKE_HIDDEN = 1.01;
export function prepareStrokes(paths, { hidden = true } = {}) {
  const els = toEls(paths);
  els.forEach((p) => {
    p.setAttribute('pathLength', '1');
    p.style.strokeDasharray = '1 2';
    p.style.strokeDashoffset = hidden ? STROKE_HIDDEN : 0;
  });
  return els;
}
export function drawStroke(paths, { duration = 0.8, stagger = 0.03, ease = 'none', reverse = false, delay = 0 } = {}) {
  const els = toEls(paths);
  if (!els.length) return null;
  els.forEach((p) => { p.setAttribute('pathLength', '1'); p.style.strokeDasharray = '1 2'; });
  if (prefersReduced()) {
    els.forEach((p) => { p.style.strokeDashoffset = reverse ? -STROKE_HIDDEN : 0; });
    return null;
  }
  return reverse
    ? gsap.fromTo(els, { strokeDashoffset: 0 }, { strokeDashoffset: -STROKE_HIDDEN, duration, stagger, ease, delay, immediateRender: false })
    : gsap.fromTo(els, { strokeDashoffset: STROKE_HIDDEN }, { strokeDashoffset: 0, duration, stagger, ease, delay, immediateRender: false });
}

/**
 * Chapter tint: each section carries data-tint (a colour, a token like "--t-learn", or "var(--t-learn)").
 * Each section keeps its OWN fixed `--bg` (so art inside never restyles while scrolling); the page colour is one fixed
 * backdrop element (`.tint-backdrop`, position: fixed; z-index: -1) whose background-color alone scrubs from the
 * previous section's tint to this one across each section's top edge, over `edge` (svh/vh of viewport, ending when
 * the section top is `edge` up from the bottom). `onTint(colour)` fires discretely at each edge's midpoint (e.g. the
 * header bar colour). Skin/hair are never derived from it (CHARACTER.md §4).
 * Reduced motion: the tint swaps instantly when a section's top crosses mid-screen.
 * Returns a cleanup function.
 */
export function chapterTint(sections, { edge = '40svh', onTint } = {}) {
  const els = toEls(sections).filter((s) => s.dataset.tint);
  if (!els.length || !HAS_DOM) return () => {};
  const rootStyle = getComputedStyle(document.documentElement);
  const resolve = (t) => {
    const name = t.startsWith('var(') ? t.slice(4, -1).trim() : t;
    return name.startsWith('--') ? rootStyle.getPropertyValue(name).trim() : name;
  };
  const tints = els.map((s) => resolve(s.dataset.tint));
  els.forEach((s, i) => s.style.setProperty('--bg', tints[i]));
  const pct = Math.max(1, Math.min(100, parseFloat(edge) || 40));
  const back = document.querySelector('.tint-backdrop') || document.body.insertBefore(
    Object.assign(document.createElement('div'), { className: 'tint-backdrop' }), document.body.firstChild);
  back.setAttribute('aria-hidden', 'true');
  back.style.backgroundColor = tints[0];
  onTint?.(tints[0]);
  const created = [];
  els.forEach((s, i) => {
    if (i === 0) return;
    const from = tints[i - 1], to = tints[i];
    if (prefersReduced()) {
      created.push(ScrollTrigger.create({ trigger: s, start: 'top 50%',
        onEnter: () => { back.style.backgroundColor = to; onTint?.(to); },
        onLeaveBack: () => { back.style.backgroundColor = from; onTint?.(from); } }));
      return;
    }
    const tw = gsap.fromTo(back, { backgroundColor: from }, { backgroundColor: to, ease: 'none', immediateRender: false,
      scrollTrigger: { trigger: s, start: 'top bottom', end: `top ${100 - pct}%`, scrub: true } });
    created.push(tw.scrollTrigger, tw);
    if (onTint) created.push(ScrollTrigger.create({ trigger: s, start: `top ${100 - pct / 2}%`,
      onEnter: () => onTint(to), onLeaveBack: () => onTint(from) }));
  });
  return () => created.forEach((c) => c.kill());
}
