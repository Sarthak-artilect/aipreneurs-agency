// Motion helpers on GSAP + ScrollTrigger + Flip (DESIGN-DIRECTION §3 "Stack"). Feel: toys set down on a table — things
// rise, glide on a short arc and settle once on back.out(0.6) (--ease-land), never a bounce, never chained, never looped.
// Scrubbed timelines run ease 'none'; entrances 600 ms expo.out. Phone and desktop variants live side by side in each
// section via `mm` (PHONE_MQ / WIDE_MQ). Every helper renders the END state under reduced motion.
// Not in this brand: lightSweep (its idle sweep breaks calm until touched), swirlWipe, meterFill (§4 "Existing helpers").
// GSAP lives only in this file. The entry chunk (main.js, the header, dialogs) imports lib/motion-core.js (the GSAP-free
// helpers, all re-exported here), so GSAP reaches the browser with the page's sections or the bag drawer (flyTo).
// Safe to import at build time (src/prerender.js): nothing touches window until a helper is called.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip'; // ships inside the gsap package (no new dependency)
import { prefersReduced, useScrollTrigger, splitWords, lettersHtml } from './motion-core.js';

export * from './motion-core.js';

const BROWSER = typeof window !== 'undefined';

/**
 * Calm until touched (owner rule; §3): no frame runs at rest. While it is enabled, ScrollTrigger keeps two kinds of
 * frame coming by itself: an empty requestAnimationFrame loop (its _rafBugFix) and, from a 250 ms sync interval, a frame
 * of trigger checks whenever the page is not scrolling. Both are parked 1 s after the last scroll or input and resume on
 * the next scroll, wheel, touch, pointer press, key or resize, before ScrollTrigger handles it (capture listeners on
 * window run first). Scrubs, toggles and refreshes run on scroll and resize events, so nothing they do waits on either.
 * No public GSAP hook does this (checked on GSAP 3.13): both are recognised by what they do, not by their source text:
 *   - the loop: a callback queued while the plugin registers that queues ITSELF again from inside its own frame;
 *   - the sync: the interval the plugin starts while it registers; its callback is skipped while parked.
 * GSAP's own ticker and every other frame pass straight through, so timed motion (the home Name Print) plays with no
 * input. scripts/calm-check.mjs asserts 0 frames and 0 DOM writes at rest on the built pages.
 * (Ported unchanged from the Silwer preview, where it was proven.)
 */
function calmWhenIdle(register) {
  const raf = window.requestAnimationFrame.bind(window);
  const every = window.setInterval;
  const born = new Set();
  let loop = null, running = null, again = false, capture = true, parked = false, dropped = false, timer = 0;
  window.requestAnimationFrame = (cb) => {
    if (typeof cb !== 'function') return raf(cb);
    if (cb === loop) { if (parked) { dropped = true; return 0; } return raf(cb); }
    if (capture) born.add(cb);
    if (!born.has(cb)) return raf(cb);
    if (running === cb) { again = true; return raf(cb); }
    return raf((t) => {
      const f = gsap.ticker.frame;
      running = cb; again = false;
      try { cb(t); } finally {
        running = null; born.delete(cb);
        if (again && gsap.ticker.frame === f) loop = cb;
      }
    });
  };
  window.setInterval = (fn, ms, ...args) => every(typeof fn === 'function' ? (...a) => { if (!parked) fn(...a); } : fn, ms, ...args);
  try { register(); } finally { capture = false; window.setInterval = every; }
  const park = () => { parked = true; };
  const wake = () => {
    clearTimeout(timer);
    timer = setTimeout(park, 1000);
    if (!parked) return;
    parked = false;
    if (dropped && loop) { dropped = false; raf(loop); }
  };
  ['scroll', 'wheel', 'touchstart', 'pointerdown', 'keydown', 'resize'].forEach((e) => addEventListener(e, wake, { passive: true, capture: true }));
  timer = setTimeout(park, 1500);
}

if (BROWSER) {
  calmWhenIdle(() => gsap.registerPlugin(ScrollTrigger, Flip));
  ScrollTrigger.config({ ignoreMobileResize: true }); // stages use svh; the URL bar must not re-measure them (§3)
  useScrollTrigger(ScrollTrigger); // settle() and Lenis in motion-core refresh / update it from now on
}
gsap.defaults({ ease: 'expo.out', duration: 0.6 }); // expo.out = --ease-out; 600 ms = --t-base
export { gsap, ScrollTrigger, Flip };
/** --ease-land in GSAP: one soft landing with a hint of give (settle ≤ 1.3 %). */
export const LAND = 'back.out(0.6)';

/** Shared gsap.matchMedia: mm.add(PHONE_MQ, …) and mm.add(WIDE_MQ, …) side by side; tweens revert on a breakpoint change. */
export const mm = BROWSER ? gsap.matchMedia() : { add() {}, revert() {} };

/* ---------- Word rise (founder line, home 02 FAQ line; once) ---------- */
/** Words rise into place once, when the element enters. No-op (text stays visible) under reduced motion. */
export function wordRise(el, { stagger = 0.035, start = 'top 82%', duration = 0.6 } = {}) {
  if (prefersReduced()) return null;
  const words = splitWords(el);
  return gsap.from(words, { yPercent: 110, opacity: 0, duration, stagger, ease: 'expo.out',
    scrollTrigger: { trigger: el, start, once: true } });
}

/* ---------- Scroll scrub (outer wrappers only) ---------- */
/** gsap timeline scrubbed by scroll. Returns null under reduced motion, so callers render the end state. */
export function scrub(trigger, vars = {}, build) {
  if (prefersReduced()) return null;
  const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger, start: 'top bottom', end: 'bottom top', scrub: 0.6, invalidateOnRefresh: true, ...vars } });
  build?.(tl);
  return tl;
}

/** Variable-font weight follows scroll (Puff type, §4.3): breatheType(word, { from: [300, 0], to: [1000, 0], start:
 *  'top 90%', end: 'top 50%', scrub: .5 }). Nunito has no opsz axis, so the second value is ignored. Writes only when
 *  the rounded weight changes. Reduced motion: null (the word stays at its CSS weight, 1000). */
export function breatheType(el, { from = [300, 0], to = [1000, 0], ...vars } = {}) {
  if (prefersReduced()) return null;
  const s = { w: from[0] };
  let last = -1;
  const apply = () => { const w = Math.round(s.w); if (w !== last) { last = w; el.style.fontVariationSettings = `"wght" ${w}`; } };
  apply();
  return gsap.to(s, { w: to[0], ease: 'none', onUpdate: apply,
    scrollTrigger: { trigger: el, start: 'top 90%', end: 'top 50%', scrub: 0.5, ...vars } });
}

/**
 * Grid reflow (collection chips). `mutate()` changes the DOM; Flip animates from the old layout to the new one (600 ms).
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

/** Crossfade in place (the ingredient card's 240 ms swap). `swap()` runs at the midpoint. Reduced motion: swap() only. */
export function crossfade(el, swap, { duration = 0.24 } = {}) {
  if (prefersReduced() || !el) { swap(); return null; }
  const half = duration / 2;
  return gsap.timeline()
    .to(el, { opacity: 0, duration: half, ease: 'power1.in' })
    .add(swap)
    .to(el, { opacity: 1, duration: half, ease: 'power3.out', clearProps: 'opacity' });
}

/* =====================================================================================================================
   NEW HELPERS (§4 "New starter helpers"). Generic: candidates for engine/starter/preview/src/lib/motion.js.
   ===================================================================================================================== */

/**
 * NEW HELPER puffLetters(el, { text, from = 300, to = 900, stagger = 0.045, duration = 0.42, startAt = 0 })
 * → gsap.core.Timeline | null. The Name Print (§4.2) and Puff type's one-shot (§4.3, collection "Shop all").
 *  1. Splits `text` into aria-hidden inline-block letters plus one visually hidden copy (lettersHtml). Prerendered
 *     letters with the same text are reused, so the server HTML (final state) is what animates.
 *  2. Locks each letter's width at weight `to` (measured now, and again once fonts are ready), so nothing reflows while
 *     the weight changes.
 *  3. Animates the letters from index `startAt` onward: scale .55 → 1, y 10 → 0, "wght" from → to (--pw), opacity
 *     0 → 1 within each letter's first 120 ms. `startAt` lets a name field puff only the letter just typed.
 * Reduced motion: letters at `to`; returns null.
 */
export function puffLetters(el, { text, from = 300, to = 900, stagger = 0.045, duration = 0.42, startAt = 0 } = {}) {
  if (!el) return null;
  const want = text ?? el.querySelector('.visually-hidden')?.textContent ?? el.textContent;
  let letters = [...el.querySelectorAll('.pl__c')];
  const have = el.querySelector('.visually-hidden')?.textContent;
  if (!letters.length || have !== want) { el.innerHTML = lettersHtml(want); letters = [...el.querySelectorAll('.pl__c')]; }
  const lock = () => {
    const was = letters.map((c) => c.style.getPropertyValue('--pw'));
    letters.forEach((c) => { c.style.width = ''; c.style.setProperty('--pw', String(to)); });
    const widths = letters.map((c) => parseFloat(getComputedStyle(c).width) || c.offsetWidth); // one read pass; layout width, so an in-flight scale() is ignored
    letters.forEach((c, i) => { c.style.width = `${widths[i]}px`; if (was[i]) c.style.setProperty('--pw', was[i]); else c.style.removeProperty('--pw'); });
  };
  lock();
  if (BROWSER && document.fonts && document.fonts.status !== 'loaded') document.fonts.ready.then(lock);
  el.classList.add('is-puffed');
  if (prefersReduced()) { letters.forEach((c) => { c.style.setProperty('--pw', String(to)); c.style.opacity = '1'; }); return null; }
  const go = letters.slice(startAt);
  const tl = gsap.timeline();
  tl.fromTo(go, { scale: 0.55, y: 10, '--pw': from }, { scale: 1, y: 0, '--pw': to, duration, ease: 'expo.out', stagger }, 0);
  tl.fromTo(go, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: 'none', stagger }, 0);
  return tl;
}

/**
 * NEW HELPER drawOn(path, { duration = 0.7, ease = 'expo.out', delay = 0, scrollTrigger }) → gsap.core.Tween | null.
 * SVG stroke draw-on: stroke-dasharray = the path's length, stroke-dashoffset from the length to 0. For a DASHED stroke
 * (the curls by the ingredient stickers) the path keeps its dashes and is revealed through an auto-made mask whose solid
 * copy draws, so the dash pattern survives. The returned tween can be added to a scrubbed timeline (tl.add(tween, at)).
 * Reduced motion: drawn; returns null.
 */
let maskId = 0;
export function drawOn(path, { duration = 0.7, ease = 'expo.out', delay = 0, scrollTrigger } = {}) {
  if (!path) return null;
  if (prefersReduced()) { path.style.strokeDashoffset = ''; return null; }
  const len = path.getTotalLength();
  const dashed = (path.getAttribute('stroke-dasharray') || getComputedStyle(path).strokeDasharray || 'none') !== 'none';
  let target = path;
  if (dashed) {
    const svg = path.ownerSVGElement;
    const NS = 'http://www.w3.org/2000/svg';
    let defs = svg.querySelector('defs');
    if (!defs) { defs = document.createElementNS(NS, 'defs'); svg.prepend(defs); }
    const mask = document.createElementNS(NS, 'mask');
    const id = `draw-mask-${++maskId}`;
    mask.setAttribute('id', id);
    mask.setAttribute('maskUnits', 'userSpaceOnUse');
    const solid = path.cloneNode(false);
    solid.removeAttribute('stroke-dasharray'); solid.removeAttribute('class'); solid.removeAttribute('id');
    const sw = parseFloat(getComputedStyle(path).strokeWidth) || 2;
    Object.entries({ fill: 'none', stroke: '#fff', 'stroke-width': sw + 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })
      .forEach(([k, v]) => solid.setAttribute(k, v));
    solid.style.cssText = '';
    mask.append(solid);
    defs.append(mask);
    path.setAttribute('mask', `url(#${id})`);
    target = solid;
  }
  target.style.strokeDasharray = `${len} ${len}`;
  target.style.strokeDashoffset = String(len);
  return gsap.to(target, { strokeDashoffset: 0, duration, ease, delay, ...(scrollTrigger ? { scrollTrigger } : {}) });
}

/**
 * NEW HELPER flyTo(src, target, { duration = 0.42, lift = 60, onLand }) → gsap.core.Timeline | null. Into the bag (§4.8):
 * clones `src` (an image) into a fixed layer and flies it into `target`'s box on an arc — x on power2.inOut, y up by
 * `lift` then down — scaling to fit, then removes the clone. The target's box is read every frame, so it may move
 * (the drawer is still sliding in while the clone flies). Reduced motion: no clone; calls onLand.
 */
export function flyTo(src, target, { duration = 0.42, lift = 60, onLand } = {}) {
  if (!src || !target || prefersReduced()) { onLand?.(); return null; }
  const a = src.getBoundingClientRect();
  if (!a.width || !a.height) { onLand?.(); return null; }
  const clone = src.cloneNode(true);
  clone.removeAttribute('id'); clone.removeAttribute('loading'); clone.removeAttribute('srcset'); clone.removeAttribute('sizes');
  if (src.currentSrc) clone.src = src.currentSrc;
  clone.setAttribute('aria-hidden', 'true');
  clone.className = 'fly-clone';
  Object.assign(clone.style, {
    position: 'fixed', left: `${a.left}px`, top: `${a.top}px`, width: `${a.width}px`, height: `${a.height}px`, margin: '0',
    zIndex: '80', pointerEvents: 'none', objectFit: 'cover', borderRadius: '14px', transformOrigin: '0 0', willChange: 'transform',
  });
  document.body.append(clone);
  const p = { t: 0 };
  const ease = gsap.parseEase('power2.inOut');
  const tl = gsap.timeline({ onComplete: () => { clone.remove(); onLand?.(); } });
  tl.to(p, {
    t: 1, duration, ease: 'none',
    onUpdate: () => {
      const b = target.getBoundingClientRect();
      const e = ease(p.t);
      const x = (b.left - a.left) * e;
      const y = (b.top - a.top) * p.t - lift * Math.sin(Math.PI * p.t);
      const sx = 1 + (b.width / a.width - 1) * e, sy = 1 + (b.height / a.height - 1) * e;
      clone.style.transform = `translate(${x}px, ${y}px) scale(${sx}, ${sy})`;
    },
  });
  return tl;
}
