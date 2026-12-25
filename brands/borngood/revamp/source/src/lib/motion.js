// Motion helpers on GSAP + ScrollTrigger (DESIGN-DIRECTION §3–4, "One Good Bottle": liquid, not bouncy).
// Rules: entrances 600 ms, room changes 1100 ms, UI feedback 240 ms; transforms / opacity / clip-path / SVG stroke only;
// nothing moves at rest (no loops, no idle timers); every helper renders its END frame under prefers-reduced-motion.
// Lenis smooth scroll is desktop-only and dynamically imported, so phones never download it.
// SSR-safe: section modules import this file during the build-time prerender (Node has no window / matchMedia).
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export const IS_BROWSER = typeof window !== 'undefined';
if (IS_BROWSER) gsap.registerPlugin(ScrollTrigger);
// Flip (ships inside the gsap package) is a lazy chunk: only the collection's grid reflow uses it, so it stays out of
// every page's first JS (§4 budget). loadFlip() is called by that section's mount(); until it lands, a reflow is instant.
export let Flip = null;
let flipLoading = null;
export const loadFlip = () => (flipLoading ||= import('gsap/Flip').then((m) => { Flip = m.Flip; gsap.registerPlugin(Flip); return Flip; }));
gsap.defaults({ ease: 'expo.out', duration: 1.1 }); // expo.out ~ cubic-bezier(.16,1,.3,1)
export { gsap, ScrollTrigger };

/** CSS easings as GSAP eases (tokens.css --ease-wave / --ease-out). */
export const EASE_WAVE = 'power2.inOut';  // ≈ cubic-bezier(.45, 0, .2, 1): slow start, soft settle
export const EASE_OUT = 'expo.out';      // ≈ cubic-bezier(.16, 1, .3, 1)

const mq = (q) => (IS_BROWSER ? matchMedia(q) : { matches: false, addEventListener() {} });
const rmq = mq('(prefers-reduced-motion: reduce)');
export const prefersReduced = () => rmq.matches;
/** Desktop = wide + fine pointer. Phones and tablets keep native scroll. */
export const DESKTOP_MQ = '(min-width: 1024px) and (hover: hover) and (pointer: fine)';
export const isDesktop = () => mq(DESKTOP_MQ).matches;
/** Phones (< 768 px): CSS-sticky stages, never a GSAP pin (§3 Stack). */
export const PHONE_MQ = '(max-width: 767px)';
export const isPhone = () => mq(PHONE_MQ).matches;
/** Pinned / horizontal travel is allowed only at >= 768 px (phones get their own translation, MOBILE-PARITY.md). */
export const PIN_MQ = '(min-width: 768px) and (prefers-reduced-motion: no-preference)';
export const PHONE_MOTION_MQ = '(max-width: 767px) and (prefers-reduced-motion: no-preference)';
/** Shared gsap.matchMedia: mm.add(PIN_MQ, …) and mm.add(PHONE_MOTION_MQ, …) in one section file (both variants). */
export const mm = IS_BROWSER ? gsap.matchMedia() : null;
// §3 Stack: the iOS address bar must never re-measure the sticky hero.
if (IS_BROWSER) ScrollTrigger.config({ ignoreMobileResize: true });
/** Save-Data (§3): motion stays, extra media waits for the first interaction. */
export const saveData = () => IS_BROWSER && !!navigator.connection?.saveData;

/* ---------- Lenis (desktop only, dynamic import) ---------- */
export let lenis = null;
let lenisLoading = null;
export function initLenis() {
  if (lenis || lenisLoading || !IS_BROWSER || prefersReduced() || !isDesktop()) return lenisLoading || Promise.resolve(lenis);
  lenisLoading = import('lenis').then(({ default: Lenis }) => {
    lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis && lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
    if (document.documentElement.classList.contains('dialog-open')) lenis.stop();
    return lenis;
  });
  return lenisLoading;
}
export const stopScroll = () => (lenis ? lenis.stop() : document.documentElement.style.setProperty('overflow', 'hidden'));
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

/* ---------- Word rise (founder's line, "We suggest buying our bottle only ONCE.") ---------- */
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
export function wordRise(el, { stagger = 0.035, start = 'top 82%', duration = 0.6 } = {}) {
  if (prefersReduced()) return null;
  const words = splitWords(el);
  return gsap.from(words, { yPercent: 110, opacity: 0, duration, stagger, ease: EASE_OUT,
    scrollTrigger: { trigger: el, start, once: true } });
}

/* ---------- Scroll scrub (outer wrappers only) ---------- */
/** gsap timeline scrubbed by scroll. Returns null under reduced motion, so callers render the end state. */
export function scrub(trigger, vars = {}, build) {
  if (prefersReduced()) return null;
  const tl = gsap.timeline({ scrollTrigger: { trigger, start: 'top bottom', end: 'bottom top', scrub: 0.6, ...vars } });
  build?.(tl);
  return tl;
}

/**
 * Variable-font "breathing": axes follow scroll (or a paused tween you add to a timeline).
 * Backward compatible: `from`/`to` = [wght, opsz] pairs as before. NEW (§4.1, §4.8): `axes` = { wdth: [75, 100],
 * wght: [300, 800], opsz: [96, 96] } animates any axes; one element at a time, inside `contain: layout paint`.
 * `scrollTrigger: false` returns a paused tween to place on your own timeline (phone playInView scenes).
 * Reduced motion: sets the END values and returns null.
 */
export function breatheType(el, { from = [400, 96], to = [900, 6], axes, scrollTrigger, ...vars } = {}) {
  if (!el) return null;
  const spec = axes || { wght: [from[0], to[0]], opsz: [from[1], to[1]] };
  const keys = Object.keys(spec);
  const s = Object.fromEntries(keys.map((k) => [k, spec[k][0]]));
  const apply = () => (el.style.fontVariationSettings = keys.map((k) => `"${k}" ${Number(s[k]).toFixed(k === 'opsz' ? 1 : 0)}`).join(', '));
  if (prefersReduced()) { keys.forEach((k) => (s[k] = spec[k][1])); apply(); return null; }
  apply();
  const end = Object.fromEntries(keys.map((k) => [k, spec[k][1]]));
  if (scrollTrigger === false) return gsap.to(s, { ...end, ease: EASE_OUT, duration: 0.7, ...vars, onUpdate: apply, paused: true });
  return gsap.to(s, { ...end, ease: 'none', onUpdate: apply, ...vars,
    scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.8, ...(scrollTrigger || {}) } });
}

/**
 * NEW HELPER maskWipe (§3 Properties, §4.1/4.5/4.6/4.8): reveal content behind a moving edge with two counter
 * transforms, so the edge moves while the content stays still and nothing repaints. Markup:
 *   <div class="wipe"> <div class="wipe__in"> …content… </div> </div>   (.wipe has overflow: hidden)
 * `from` / `to` are the HIDDEN share (1 = fully hidden, 0 = fully shown). `dir` 1 = the content enters from the bottom
 * (y) or the right (x); -1 = from the top or the left (a fill growing left → right uses axis 'x', dir -1).
 * Works inside a scrubbed timeline (tl.add(maskWipe(...))). Reduced motion: sets `to` at once and returns null.
 */
export function maskWipe(outer, { axis = 'y', from = 1, to = 0, dir = 1, inner = outer?.firstElementChild, ...tweenVars } = {}) {
  if (!outer) return null;
  const prop = axis === 'x' ? 'xPercent' : 'yPercent';
  const at = (v) => [{ [prop]: dir * v * 100 }, { [prop]: -dir * v * 100 }];
  if (prefersReduced()) {
    const [o, i] = at(to);
    gsap.set(outer, o); if (inner) gsap.set(inner, i);
    return null;
  }
  const [o0, i0] = at(from), [o1, i1] = at(to);
  const tl = gsap.timeline({ defaults: { duration: 1.1, ease: EASE_WAVE, ...tweenVars } });
  tl.fromTo(outer, o0, { ...o1, immediateRender: true }, 0);
  if (inner) tl.fromTo(inner, i0, { ...i1, immediateRender: true }, 0);
  return tl;
}

/**
 * NEW HELPER countUp (§4.3, §4.4): the HTML always holds the FINAL value (no "000" flash, Koparo's bug); aria-label
 * keeps it for screen readers while the digits tween. `from` → `to` (defaults: 0 → the number in the text).
 * `decimals` defaults to the decimals written in the HTML. Pass `scrollTrigger` to start on scroll, or add the tween
 * to a timeline. Reduced motion: no-op (the final value stays) and returns null.
 */
export function countUp(el, { from = 0, to, duration = 1.1, decimals, format, scrollTrigger, ...vars } = {}) {
  if (!el) return null;
  const text = el.textContent.trim();
  const num = to ?? parseFloat(text.replace(/[^\d.-]/g, ''));
  if (!Number.isFinite(num)) return null;
  const dec = decimals ?? ((text.match(/\.(\d+)/) || [])[1]?.length || 0);
  const fmt = format || ((n) => n.toLocaleString('en-IN', { minimumFractionDigits: dec, maximumFractionDigits: dec }));
  const prefix = text.match(/^[^\d-]*/)[0], suffix = text.match(/[^\d.,]*$/)[0];
  if (!el.hasAttribute('aria-label')) el.setAttribute('aria-label', text);
  if (prefersReduced()) return null;
  const s = { v: from };
  const write = () => { el.textContent = `${prefix}${fmt(s.v)}${suffix}`; };
  return gsap.fromTo(s, { v: from }, { v: num, duration, ease: EASE_OUT, ...vars, onUpdate: write, onComplete: () => { s.v = num; write(); },
    ...(scrollTrigger ? { scrollTrigger: { trigger: el, start: 'top 85%', once: true, ...scrollTrigger } } : {}) });
}

/** Start loading lazy images ~800 px before they scroll in, so fast scrolls never meet an empty card. */
export function preloadNear(root = document, margin = '800px 0px') {
  if (saveData()) return; // §3 Save-Data: lazy stays lazy
  // starts after the load event, so the photos below the fold never share the first second with the LCP photo
  const start = () => {
    const imgs = [...root.querySelectorAll('img[loading="lazy"]:not(.card__img--alt)')];
    if (!('IntersectionObserver' in window) || !imgs.length) return;
    const pio = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.loading = 'eager'; pio.unobserve(e.target); }
    }, { rootMargin: margin });
    imgs.forEach((i) => pio.observe(i));
  };
  afterFirstPaint(start);
}

/** Run `fn` once the page has loaded AND painted its first frame (load event, then two frames, then a task), so
 *  prefetches never share the first paint's bandwidth or main thread. */
export function afterFirstPaint(fn) {
  const go = () => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(fn, 0)));
  if (document.readyState === 'complete') go(); else addEventListener('load', go, { once: true });
}

/** Re-measure triggers once fonts and images settle (layout shifts move pin points). */
export function settle() {
  const refresh = () => ScrollTrigger.refresh();
  document.fonts?.ready.then(refresh);
  window.addEventListener('load', refresh, { once: true });
}

/* =====================================================================================================
   Interaction helpers proven on earlier brands (library/motion/RECIPES.md). Every helper renders the END state under
   prefers-reduced-motion. Not used here on purpose: lightSweep (it has an idle sweep; "nothing moves at rest", §3).
   ===================================================================================================== */

/**
 * Grid reflow (collection chips, §4.6 wave sort). `mutate()` changes the DOM; Flip animates from the old layout to
 * the new one. Items that leave fade out, items that arrive fade in. Reduced motion: mutate() only.
 */
export function flipReflow(items, mutate, { duration = 0.6, onComplete } = {}) {
  const targets = typeof items === 'string' ? document.querySelectorAll(items) : items;
  if (prefersReduced() || !Flip) { mutate(); onComplete?.(); if (!Flip) loadFlip(); return null; }
  const state = Flip.getState(targets);
  mutate();
  return Flip.from(state, {
    duration, ease: 'power3.out', absolute: false, nested: true, scale: false,
    onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration, ease: 'power3.out' }),
    onLeave: (els) => gsap.to(els, { opacity: 0, duration: duration * 0.5, ease: 'power1.out' }),
    onComplete,
  });
}

/** Crossfade in place (reason line, pack photo swaps). `swap()` runs at the midpoint. Reduced motion: swap() only. */
export function crossfade(el, swap, { duration = 0.24 } = {}) {
  if (prefersReduced() || !el) { swap(); return null; }
  const half = duration / 2;
  return gsap.timeline()
    .to(el, { opacity: 0, y: 6, duration: half, ease: 'power1.in' })
    .add(swap)
    .to(el, { opacity: 1, y: 0, duration: half, ease: 'power3.out', clearProps: 'opacity,transform' });
}

/**
 * Header that hides on scroll down and shows on scroll up. Toggles .is-hidden / .is-scrolled, writing to the DOM
 * only when a state changes. Reduced motion: the header still hides/shows, CSS makes it instant.
 */
export function hideOnScroll(el, { offset = 160, tolerance = 6 } = {}) {
  let last = scrollY, hidden = false, scrolled = null, raf = 0;
  const run = () => {
    raf = 0;
    const y = Math.max(0, scrollY);
    const s = y > 8;
    if (s !== scrolled) { scrolled = s; el.classList.toggle('is-scrolled', s); }
    const html = document.documentElement;
    if (el.matches(':focus-within') || html.classList.contains('dialog-open')) { last = y; return; }
    if (Math.abs(y - last) < tolerance) return;
    const h = y > last && y > offset;
    if (h !== hidden) { hidden = h; el.classList.toggle('is-hidden', h); }
    last = y;
  };
  const onScroll = () => { raf ||= requestAnimationFrame(run); };
  addEventListener('scroll', onScroll, { passive: true });
  run();
  return () => removeEventListener('scroll', onScroll);
}

/**
 * Phone translation of a pinned/scrubbed scene (library/motion/MOBILE-PARITY.md §1): play a scene timeline when the
 * element is ≥ `threshold` in view, pause it off-screen, replay on re-entry (unless replay: false), tap to replay.
 * `build()` returns a gsap timeline. Reduced motion: jumps to the finished frame and never plays.
 */
export function playInView(el, build, { threshold = 0.5, replay = true, tapToReplay = true } = {}) {
  const tl = build().pause(0);
  if (prefersReduced()) { tl.progress(1); return () => tl.kill(); }
  let seen = false;
  const io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { if (!seen || replay) tl.restart(); else if (tl.progress() < 1) tl.play(); seen = true; } else tl.pause();
  }, { threshold });
  io.observe(el);
  const tap = () => tl.restart();
  if (tapToReplay) el.addEventListener('click', tap);
  return () => { io.disconnect(); el.removeEventListener('click', tap); tl.kill(); };
}
