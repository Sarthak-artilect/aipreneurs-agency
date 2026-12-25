// Motion helpers on GSAP + ScrollTrigger. Lenis smooth scroll on desktop only.
// Rules (DESIGN-DIRECTION §3): slow (600-1100 ms, ease-out), entrances on INNER wrappers,
// scroll scrub on OUTER wrappers, no scrub/parallax under prefers-reduced-motion.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip'; // ships inside the gsap package (no new dependency)
// Lenis is loaded by dynamic import on desktop only (DESIGN-DIRECTION §4 performance budget: −5.5 KB gz on phones).

gsap.registerPlugin(ScrollTrigger, Flip);
gsap.defaults({ ease: 'expo.out', duration: 1.1 }); // expo.out ~ cubic-bezier(.16,1,.3,1)
export { gsap, ScrollTrigger, Flip };

const rmq = matchMedia('(prefers-reduced-motion: reduce)');
export const prefersReduced = () => rmq.matches;
/**
 * Low-power gate (DESIGN-DIRECTION §3): reduced motion, Save-Data or deviceMemory <= 2 -> end state only, no sticky
 * travel, no scrub. The inline <head> script sets html.low-power / html.motion-allowed before first paint.
 */
export function lowPower() {
  const n = navigator;
  return prefersReduced() || !!n.connection?.saveData || (n.deviceMemory && n.deviceMemory <= 2)
    || document.documentElement.classList.contains('low-power');
}
export const motionAllowed = () => !lowPower();
/** Desktop = wide + fine pointer. Phones and tablets keep native scroll. */
export const DESKTOP_MQ = '(min-width: 1024px) and (hover: hover) and (pointer: fine)';
export const isDesktop = () => matchMedia(DESKTOP_MQ).matches;
/** Pinned / horizontal travel is allowed only at >= 768 px (phones get snap rails). */
export const PIN_MQ = '(min-width: 768px) and (prefers-reduced-motion: no-preference)';
/** Shared gsap.matchMedia: use mm.add(PIN_MQ, () => {...}) so tweens auto-revert on breakpoint change. */
export const mm = gsap.matchMedia();

export let lenis = null;
let lenisLoading = null;
/** Desktop only, loaded on demand. Resolves to the Lenis instance (or null on phones / low power). */
export function initLenis() {
  if (lenis) return Promise.resolve(lenis);
  if (lowPower() || !isDesktop()) return Promise.resolve(null);
  lenisLoading ??= import('lenis').then(({ default: Lenis }) => {
    lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis && lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
    return lenis;
  }).catch(() => null);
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
  if (lowPower()) return null;
  const tl = gsap.timeline({ scrollTrigger: { trigger, start: 'top bottom', end: 'bottom top', scrub: 0.6, ...vars } });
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
    scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.8, ...vars } });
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

/** Re-measure triggers once fonts and images settle (layout shifts move pin points). */
export function settle() {
  const refresh = () => ScrollTrigger.refresh();
  document.fonts?.ready.then(refresh);
  window.addEventListener('load', refresh, { once: true });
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
 * Grid reflow (filter chips; built for Underneat's outfit chips). `mutate()` changes the DOM (hide/show/reorder items); Flip animates from the old
 * layout to the new one in <= 600 ms. Items that leave fade out, items that arrive fade in.
 * Reduced motion: mutate() only, no animation.
 */
export function flipReflow(items, mutate, { duration = 0.6, onComplete } = {}) {
  const targets = typeof items === 'string' ? document.querySelectorAll(items) : items;
  if (prefersReduced()) { mutate(); onComplete?.(); return null; }
  const state = Flip.getState(targets);
  mutate();
  return Flip.from(state, {
    duration, ease: 'power3.out', absolute: false, nested: true, scale: false,
    onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration, ease: 'power3.out' }),
    onLeave: (els) => gsap.to(els, { opacity: 0, duration: duration * 0.5, ease: 'power1.out' }),
    onComplete,
  });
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

/* =====================================================================================================
   SARKAR engine (DESIGN-DIRECTION §3–4): accent thread, arm signal, piece toggles, The Piece Travels.
   ===================================================================================================== */

/**
 * Accent follows the piece: writes html[data-piece] only when it changes (no per-frame DOM writes).
 * null = house colour. Fires a "piece:change" event (header dot, rails). CSS eases --metal in --t-fast.
 */
let currentPiece = document.documentElement.dataset.piece || null;
export function setPiece(key = null) {
  if (key === currentPiece) return;
  currentPiece = key;
  const h = document.documentElement;
  if (key) h.dataset.piece = key; else delete h.dataset.piece;
  window.dispatchEvent(new CustomEvent('piece:change', { detail: { piece: key } }));
}
export const getPiece = () => currentPiece;

/**
 * Chapter toggles (§4.2): while `el` crosses the middle band of the viewport, the accent is its piece.
 * Leaving every chapter returns to the house colour. Works under reduced motion too (it is colour, not movement).
 */
const activeToggles = [];
export function pieceToggle(el, key, { start = 'top 55%', end = 'bottom 45%' } = {}) {
  const sync = () => setPiece(activeToggles.length ? activeToggles[activeToggles.length - 1] : null);
  return ScrollTrigger.create({
    trigger: el, start, end,
    onToggle: ({ isActive }) => {
      const i = activeToggles.indexOf(key);
      if (isActive && i < 0) activeToggles.push(key);
      if (!isActive && i >= 0) activeToggles.splice(i, 1);
      sync();
    },
  });
}

/**
 * Arm signal for the inline <head> gate: a hero that rewinds its prerendered end state calls markLive() once its
 * timeline is built. Without it, 3.5 s after DOMContentLoaded the gate swaps html.board-armed -> board-fallback.
 */
export function markLive() { document.documentElement.dataset.live = '1'; }
/** The section could not start: show the static end state (spec §4.1 "mount() throws"). */
export function disarm() {
  const h = document.documentElement;
  h.classList.remove('board-armed');
  h.classList.add('board-fallback');
  if (scrollY < 40) h.classList.add('board-collapsed');
}
export const isArmed = () => document.documentElement.classList.contains('board-armed');

/**
 * The Piece Travels (§4.6): shared-element page transition. On click, name only the clicked card's image "carry",
 * so the PDP's [data-carry-target] (CSS view-transition-name: carry) morphs from it. Cleared on pageshow (bfcache).
 * Reduced motion / unsupported browsers: plain navigation (base.css turns @view-transition off).
 * Markup: <a data-carry href=...><img data-carry-img ...></a>. Returns cleanup().
 */
export function carryOnNavigate(root = document, { link = 'a[data-carry]', img = '[data-carry-img]', name = 'carry' } = {}) {
  const clear = () => root.querySelectorAll(img).forEach((i) => { if (i.style.viewTransitionName === name) i.style.viewTransitionName = ''; });
  const onClick = (e) => {
    const a = e.target.closest?.(link);
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0 || a.dataset.unbuilt != null) return;
    if (prefersReduced()) return;
    clear();
    const im = a.querySelector(img) || a.closest('[data-carry-card]')?.querySelector(img);
    if (im) im.style.viewTransitionName = name;
  };
  root.addEventListener('click', onClick);
  addEventListener('pageshow', clear);
  return () => { root.removeEventListener('click', onClick); removeEventListener('pageshow', clear); clear(); };
}
