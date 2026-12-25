// Motion helpers on GSAP + ScrollTrigger. Lenis smooth scroll on desktop only.
// Rules (DESIGN-DIRECTION §3): slow (600-1100 ms, ease-out), entrances on INNER wrappers,
// scroll scrub on OUTER wrappers, no scrub/parallax under prefers-reduced-motion.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip'; // ships inside the gsap package (no new dependency)

gsap.registerPlugin(ScrollTrigger, Flip);
gsap.defaults({ ease: 'expo.out', duration: 1.1 }); // expo.out ~ cubic-bezier(.16,1,.3,1)
export { gsap, ScrollTrigger, Flip };

const rmq = matchMedia('(prefers-reduced-motion: reduce)');
export const prefersReduced = () => rmq.matches;
/** Desktop = wide + fine pointer. Phones and tablets keep native scroll. */
export const DESKTOP_MQ = '(min-width: 1024px) and (hover: hover) and (pointer: fine)';
export const isDesktop = () => matchMedia(DESKTOP_MQ).matches;
/** Pinned / horizontal travel is allowed only at >= 768 px (phones get snap rails). */
export const PIN_MQ = '(min-width: 768px) and (prefers-reduced-motion: no-preference)';
/** Shared gsap.matchMedia: use mm.add(PIN_MQ, () => {...}) so tweens auto-revert on breakpoint change. */
export const mm = gsap.matchMedia();

export let lenis = null;
/** Lenis is fetched by dynamic import on desktop only (performance budget §4: not in the phone bundle). */
export async function initLenis() {
  if (lenis || prefersReduced() || !isDesktop()) return lenis;
  const { default: Lenis } = await import('lenis');
  if (lenis) return lenis;
  lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis && lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  return lenis;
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
  if (prefersReduced()) return null;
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

/**
 * Phone translation of a pinned/scrubbed scene (library/motion/MOBILE-PARITY.md §1): play a scene timeline when the
 * element is ≥ `threshold` in view, pause it off-screen, replay from the start on re-entry, tap to replay.
 * `build()` returns a paused gsap timeline. Reduced motion: jumps to the finished frame and never plays.
 * Returns a cleanup function (use inside mm.add for the < 768 px branch).
 */
export function playInView(el, build, { threshold = 0.5, replay = true, tapToReplay = true, finishOnLeave = false } = {}) {
  const tl = build().pause(0);
  if (prefersReduced()) { tl.progress(1); return () => tl.kill(); }
  let seen = false;
  const io = new IntersectionObserver(([e]) => {
    // finishOnLeave: a play cut short by scrolling away lands on its last frame, never a half-built state.
    if (e.isIntersecting) { if (!seen || replay) tl.restart(); seen = true; } else if (finishOnLeave && seen) tl.progress(1); else tl.pause();
  }, { threshold });
  io.observe(el);
  const tap = () => tl.restart();
  if (tapToReplay) el.addEventListener('click', tap);
  return () => { io.disconnect(); el.removeEventListener('click', tap); tl.kill(); };
}

/* =====================================================================================================
   Sleep to Slay helpers (DESIGN-DIRECTION §4 "New helpers for the starter"). Generic: candidates for engine/starter.
   All three animate only transform, opacity, clip-path and variable-font axes inside a fixed `contain` box, and
   render the finished frame under prefers-reduced-motion.
   ===================================================================================================== */
const axesCss = (a) => `"wdth" ${(+a.wdth).toFixed(1)}, "wght" ${(+a.wght).toFixed(0)}`;
const letterSpans = (s, cls) => [...s].map((ch) => `<span class="k-l ${cls}">${ch === ' ' ? '&nbsp;' : ch.replace(/</g, '&lt;')}</span>`).join('');
const commonPrefix = (a, b) => { let i = 0; while (i < a.length && i < b.length && a[i].toUpperCase() === b[i].toUpperCase()) i++; return i; };

/**
 * NEW HELPER morphWord: kinetic word swap ("SLEEP" → "SLAY"). Keeps the shared leading letters ("SL"), tips the rest
 * back out of the baseline (rotateX 0 → −90°, fade), raises the new letters from 60 % below, and tweens the variable
 * axes from axes[0] to axes[1]. Returns a PAUSED timeline (scrub it, play it, reverse it). Screen readers get `to`.
 * Markup: any element; give it a fixed-size line box (e.g. .kinetic) so nothing around it reflows.
 * Reduced motion: final word at final axes; the returned timeline is empty.
 */
export function morphWord(el, { from, to, keep = 'auto', axes = [{ wdth: 50, wght: 200 }, { wdth: 150, wght: 900 }], duration = 0.6, stagger = 0.03 } = {}) {
  if (!el) return gsap.timeline({ paused: true });
  from = from ?? el.textContent.trim();
  const n = keep === 'auto' ? commonPrefix(from, to) : Number(keep) || 0;
  const head = to.slice(0, n), outT = from.slice(n), inT = to.slice(n);
  el.setAttribute('aria-label', to);
  if (prefersReduced()) {
    el.innerHTML = `<span aria-hidden="true">${letterSpans(to, '')}</span>`;
    el.style.fontVariationSettings = axesCss(axes[1]);
    return gsap.timeline({ paused: true });
  }
  el.innerHTML = `<span class="mw" aria-hidden="true">${letterSpans(head, 'mw-keep')}<span class="mw-tail" style="display:inline-grid;vertical-align:top">`
    + `<span class="mw-out" style="grid-area:1/1;white-space:nowrap">${letterSpans(outT, '')}</span>`
    + `<span class="mw-in" style="grid-area:1/1;white-space:nowrap">${letterSpans(inT, '')}</span></span></span>`;
  const outL = el.querySelectorAll('.mw-out .k-l');
  const inL = el.querySelectorAll('.mw-in .k-l');
  const ax = { ...axes[0] };
  const paint = () => { el.style.fontVariationSettings = axesCss(ax); };
  paint();
  gsap.set(el, { perspective: 600 });
  gsap.set(inL, { yPercent: 60, opacity: 0 });
  const tl = gsap.timeline({ paused: true, defaults: { ease: 'expo.out' } });
  tl.to(ax, { ...axes[1], duration, ease: 'power2.inOut', onUpdate: paint }, 0)
    .to(outL, { rotateX: -90, opacity: 0, transformOrigin: '50% 100%', duration: duration * 0.6, stagger, ease: 'power2.in' }, 0)
    .to(inL, { yPercent: 0, opacity: 1, duration: duration * 0.75, stagger }, duration * 0.25);
  return tl;
}

/**
 * NEW HELPER kineticSet: a one-shot variable-font "set" for a display word (SLEEP sinks in narrow-thin, SLAY punches
 * out wide-heavy, MATCH steps in pairs). Returns a PAUSED timeline; pair it with playInView({ replay: false }) and a
 * pointerenter / tap replay. The axes live in --wdth / --wght (read by .kinetic in styles/type.css).
 * letters: 'each' (stagger per letter, y from below), 'pairs' (pairs from x ±16), 'none' (whole word, scaleX .92 → 1).
 * Reduced motion: final axes, no transforms.
 */
export function kineticSet(el, { from = { wdth: 100, wght: 500 }, to = { wdth: 150, wght: 900 }, letters = 'each', y = 24, x = 16, duration = 1.1, stagger = 0.12, scaleX = 0.92, fade = true } = {}) {
  if (!el) return gsap.timeline({ paused: true });
  const setAx = (a) => { el.style.setProperty('--wdth', (+a.wdth).toFixed(1)); el.style.setProperty('--wght', (+a.wght).toFixed(0)); };
  if (!el.dataset.kSplit && letters !== 'none') {
    const word = el.textContent.trim();
    el.dataset.kSplit = '1';
    el.innerHTML = letters === 'pairs'
      ? (word.match(/.{1,2}/g) || []).map((p) => `<span class="k-l">${p.replace(/</g, '&lt;')}</span>`).join('')
      : letterSpans(word, '');
  }
  if (prefersReduced()) { setAx(to); return gsap.timeline({ paused: true }); }
  const ax = { ...from };
  const parts = el.querySelectorAll('.k-l');
  const tl = gsap.timeline({ paused: true, defaults: { ease: 'expo.out' }, onStart: () => setAx(from) });
  tl.fromTo(ax, { ...from }, { ...to, duration, ease: 'power3.out', onUpdate: () => setAx(ax) }, 0);
  // fade: false keeps every letter visible (offset only), so a paused frame never shows half a word.
  const o0 = fade ? { opacity: 0 } : {}, o1 = fade ? { opacity: 1 } : {};
  if (letters === 'each') tl.fromTo(parts, { y, ...o0 }, { y: 0, ...o1, duration, stagger }, 0);
  else if (letters === 'pairs') tl.fromTo(parts, { x: (i) => (i % 2 ? x : -x), ...o0 }, { x: 0, ...o1, duration, stagger }, 0);
  else tl.fromTo(el, { scaleX, transformOrigin: '0% 50%' }, { scaleX: 1, duration, clearProps: 'transform' }, 0);
  return tl;
}

/**
 * NEW HELPER windowReveal: a round "print window" on a two-image card. Image 2 (.card__img--alt, data-src until
 * needed) sits under clip-path: circle(0 at origin); the card gets .is-window to open it (CSS transition on clip-path,
 * no GSAP tick). Modes carry their own phone translation (MOBILE-PARITY §1):
 *   'hover' – pointerenter / focus-visible opens, leave / blur closes (fine pointers)
 *   'snap'  – inside a scroll-snap rail: the card in the rail's centre band opens, others close
 *   'band'  – in a grid: the card crossing the screen's centre band (rootMargin −42 %) opens
 *   'auto'  – hover on fine pointers, else snap inside [data-rail], else band
 * Image 2 loads only when the card is within one screen (or on first hover). Reduced motion or Save-Data: nothing.
 * Returns cleanup().
 */
export function windowReveal(card, { origin = [50, 36], mode = 'auto', open = 0.6, close = 0.4 } = {}) {
  const alt = card?.querySelector('.card__img--alt');
  if (!alt || prefersReduced() || navigator.connection?.saveData) return () => {};
  card.style.setProperty('--ox', `${origin[0]}%`); card.style.setProperty('--oy', `${origin[1]}%`);
  card.style.setProperty('--win-open', `${open * 1000}ms`); card.style.setProperty('--win-close', `${close * 1000}ms`);
  const rail = card.closest('[data-rail]');
  if (mode === 'auto') mode = matchMedia('(hover: hover) and (pointer: fine)').matches ? 'hover' : rail ? 'snap' : 'band';
  let ready = !alt.dataset.src, want = false;
  const load = () => {
    if (ready || alt.dataset.loading) return;
    alt.dataset.loading = '1';
    alt.src = alt.dataset.src; alt.removeAttribute('data-src');
    (alt.decode ? alt.decode() : Promise.resolve()).catch(() => {}).then(() => { ready = true; card.classList.add('has-alt'); sync(); });
  };
  const sync = () => card.classList.toggle('is-window', want && ready);
  const set = (on) => { want = on; if (on) load(); sync(); };
  const offs = [];
  if (mode === 'hover') {
    const on = () => set(true), off = () => set(false);
    const fin = (e) => { if (e.target.matches?.(':focus-visible')) set(true); };
    const fout = (e) => { if (!card.contains(e.relatedTarget)) set(false); };
    card.addEventListener('pointerenter', on); card.addEventListener('pointerleave', off);
    card.addEventListener('focusin', fin); card.addEventListener('focusout', fout);
    offs.push(() => { card.removeEventListener('pointerenter', on); card.removeEventListener('pointerleave', off); card.removeEventListener('focusin', fin); card.removeEventListener('focusout', fout); });
  } else {
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { load(); near.disconnect(); } }, { rootMargin: '100% 0px' });
    near.observe(card);
    // 'band': driven only by the visitor's own scroll. A card already in the band at load stays on image 1 (calm until
    // touched; nothing in the first screen moves by itself) until the page has been scrolled.
    let seen = false, armed = mode !== 'band' || scrollY > 40;
    if (!armed) addEventListener('scroll', () => { armed = true; set(seen); }, { once: true, passive: true });
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (armed) set(seen); },
      mode === 'snap' ? { root: rail, rootMargin: '0px -38% 0px -38%', threshold: 0 } : { rootMargin: '-42% 0px -42% 0px', threshold: 0 });
    io.observe(card);
    offs.push(() => { near.disconnect(); io.disconnect(); });
  }
  return () => { offs.forEach((f) => f()); card.classList.remove('is-window'); };
}
