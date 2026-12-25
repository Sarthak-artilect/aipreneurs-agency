// Motion helpers on GSAP + ScrollTrigger + Flip (DESIGN-DIRECTION §3 "Stack"). Rules (§3): engineered, not playful:
// straight axes, power3.out / expo.out, no back / elastic / springs; scrubbed timelines run ease 'none'; reveals
// 600 ms; calm until touched (no loops, no idle sweeps: lightSweep is not part of this brand copy). Phone and desktop
// variants live side by side in each section via `mm` (PHONE_MQ / WIDE_MQ). Every helper renders the END state under
// reduced motion.
// GSAP lives only in this file. The entry chunk (main.js, the header, dialogs, the bag) imports lib/motion-core.js
// (the GSAP-free helpers, all re-exported here), so GSAP reaches the browser with the page's sections: on home that
// chunk loads after the hero still has painted (<body data-hydrate="idle">, main.js), never in front of the LCP.
// Safe to import at build time (src/prerender.js): nothing touches window until a helper is called.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip'; // ships inside the gsap package (no new dependency)
import { prefersReduced, useScrollTrigger, splitWords } from './motion-core.js';

export * from './motion-core.js';

const BROWSER = typeof window !== 'undefined';

/**
 * Calm until touched (§3): no frame runs at rest. While it is enabled, ScrollTrigger keeps two kinds of frame coming by
 * itself: an empty requestAnimationFrame loop (its _rafBugFix, kept "so Firefox repaints consistently" during scroll)
 * and, from a 250 ms sync interval, a frame of trigger checks whenever the page is not scrolling (it catches scroll
 * changes no event reported, and fires scrollEnd). Both are parked 1 s after the last scroll or input (scrollEnd has
 * fired by then) and resume on the next scroll, wheel, touch, pointer press, key or resize, before ScrollTrigger
 * handles it (capture listeners on window run first). Scrubs, toggles and refreshes run on scroll and resize events
 * (ScrollTrigger updates synchronously on scroll), so nothing they do waits on either.
 * No public hook does this (fix round 3: checked on GSAP 3.13): gsap.ticker.sleep() / wake() drive only GSAP's own
 * ticker, which already sleeps by itself when no tween runs (autoSleep), while ScrollTrigger calls
 * window.requestAnimationFrame and setInterval directly; ScrollTrigger.disable() would disable every trigger; and
 * ScrollTrigger.config({ syncInterval }) loses its timer id. So both are recognised by what they do, not by their
 * source text (which minifiers and GSAP releases change):
 *   - the loop: a callback queued while the plugin registers that queues ITSELF again from inside its own frame;
 *   - the sync: the interval the plugin starts while it registers; its callback is skipped while parked (the 250 ms
 *     timer keeps ticking as a no-op; ScrollTrigger keeps its real timer id, so its own clearInterval still works).
 * Nothing else is touched: GSAP's ticker (it re-reads requestAnimationFrame when it wakes) and every other frame pass
 * straight through, so timed motion (the home Settle) plays with no input. scripts/calm-check.mjs asserts both on the
 * built pages: 0 frames and 0 DOM writes at rest on home and collection, and the Settle finishing untouched.
 */
function calmWhenIdle(register) {
  const raf = window.requestAnimationFrame.bind(window);
  const every = window.setInterval;
  const born = new Set(); // callbacks queued while the plugin registers, each watched for one frame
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
        if (again && gsap.ticker.frame === f) loop = cb; // it queued itself, and it is not GSAP's own ticker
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
  ScrollTrigger.config({ ignoreMobileResize: true }); // stages use svh; the URL bar must not re-measure them
  useScrollTrigger(ScrollTrigger); // settle() and Lenis in motion-core refresh / update it from now on
}
gsap.defaults({ ease: 'expo.out', duration: 0.6 }); // expo.out ~ cubic-bezier(.16,1,.3,1)
export { gsap, ScrollTrigger, Flip };

/** Shared gsap.matchMedia: mm.add(PHONE_MQ, …) and mm.add(WIDE_MQ, …) side by side; tweens revert on a breakpoint change. */
export const mm = BROWSER ? gsap.matchMedia() : { add() {}, revert() {} };

/* ---------- Word rise (collection H1, once) ---------- */
/** Words rise into place once, when the element enters. No-op (text stays visible) under reduced motion. */
export function wordRise(el, { stagger = 0.035, start = 'top 82%', duration = 0.9 } = {}) {
  if (prefersReduced()) return null;
  const words = splitWords(el);
  return gsap.from(words, { yPercent: 110, opacity: 0, duration, stagger, ease: 'expo.out',
    scrollTrigger: { trigger: el, start, once: true } });
}

/* ---------- Scroll scrub (outer wrappers only) ---------- */
/** gsap timeline scrubbed by scroll. Returns null under reduced motion, so callers render the end state. */
export function scrub(trigger, vars = {}, build) {
  if (prefersReduced()) return null;
  const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger, start: 'top bottom', end: 'bottom top', scrub: 0.5, invalidateOnRefresh: true, ...vars } });
  build?.(tl);
  return tl;
}

/**
 * Grid reflow (collection filter chips). `mutate()` changes the DOM; Flip animates from the old layout to the new one.
 * Reduced motion: mutate() only, no animation.
 */
export function flipReflow(items, mutate, { duration = 0.5, onComplete } = {}) {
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

/** Crossfade in place (state toggles). `swap()` runs at the midpoint. Reduced motion: swap() only. */
export function crossfade(el, swap, { duration = 0.5 } = {}) {
  if (prefersReduced() || !el) { swap(); return null; }
  const half = duration / 2;
  return gsap.timeline()
    .to(el, { opacity: 0, y: 8, duration: half, ease: 'power1.in' })
    .add(swap)
    .to(el, { opacity: 1, y: 0, duration: half, ease: 'power3.out', clearProps: 'opacity,transform' });
}
