// Motion helpers on GSAP + ScrollTrigger (DESIGN-DIRECTION §3). This file is the MOTION CHUNK: GSAP, ScrollTrigger and
// these helpers load after first paint (main.js mounts the page's sections on idle after `load`, or on the first scroll,
// pointerdown, touchstart or keydown, whichever comes first; fix round 2, CRO item 15). Frame 0 of every scene is static
// HTML + CSS, and every scene starts from the current scroll position when it lands (main.js snaps scrubs to it).
// The GSAP-free helpers live in lib/motion-base.js (main.js imports only that) and are re-exported here.
// Lenis on desktop only and Flip on the collection only, both loaded with import() (§4.12 budget).
// Tone: a walk down a lane: steady, forward, unhurried. Things lie back, stand up, roll up, step forward. Nothing
// bounces, spins, drifts or overshoots. Calm until touched: after the one opening, nothing moves at rest.
// Every helper renders the END state under prefers-reduced-motion. Phone variants live beside desktop ones through
// `mm` (gsap.matchMedia) in the same section file (library/motion/MOBILE-PARITY.md).
// SSR-safe: section modules import this file during the build-time prerender (Node has no window / matchMedia).
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { IS_BROWSER, prefersReduced, isDesktop, getLenis, setLenis, splitWords } from './motion-base.js';

export * from './motion-base.js';
if (IS_BROWSER) gsap.registerPlugin(ScrollTrigger);
gsap.defaults({ ease: 'expo.out', duration: 1.1 }); // expo.out ≈ --ease-out cubic-bezier(.16,1,.3,1)
// Phones: the URL bar showing and hiding must not re-measure every trigger mid-scroll (§3 "Native scroll").
if (IS_BROWSER) ScrollTrigger.config({ ignoreMobileResize: true });
export { gsap, ScrollTrigger };

/** Shared gsap.matchMedia: mm.add({ phone: PHONE_MQ, wide: WIDE_MQ }, (ctx) => { … ctx.conditions.phone … }). */
export const mm = IS_BROWSER ? gsap.matchMedia() : null;

/* ---------- Smooth scroll (desktop only, lazy) ---------- */
export async function initLenis() {
  if (getLenis() || prefersReduced() || !isDesktop()) return getLenis();
  const { default: Lenis } = await import('lenis');
  const lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  setLenis(lenis);
  // A dialog (bag, search, filter sheet) opened before Lenis landed: born stopped, so the wheel never moves the page
  // behind it; its close calls startScroll() (lib/motion-base.js), which starts it (fix round 3, CRO item 20).
  if (document.documentElement.classList.contains('dialog-open')) lenis.stop();
  return lenis;
}

/* ---------- Word rise (Our story's first line; splitWords is in motion-base) ---------- */
/** Words rise into place once, when the element enters. No-op (text stays visible) under reduced motion. */
export function wordRise(el, { stagger = 0.035, start = 'top 82%', duration = 1.1 } = {}) {
  if (prefersReduced()) return null;
  const words = splitWords(el);
  return gsap.from(words, { yPercent: 110, opacity: 0, duration, stagger, ease: 'expo.out',
    scrollTrigger: { trigger: el, start, once: true } });
}

/* ---------- Scroll scrub (outer wrappers only) ---------- */
/** gsap timeline scrubbed by scroll (scrub ≥ .4 so the parity tool sees the follow). Null under reduced motion. */
export function scrub(trigger, vars = {}, build) {
  if (prefersReduced()) return null;
  const tl = gsap.timeline({ scrollTrigger: { trigger, start: 'top bottom', end: 'bottom top', scrub: 0.5, ...vars } });
  build?.(tl);
  return tl;
}

/**
 * NEW (§4.3) Variable-axis scrub for kinetic type, e.g. the signboards' width: Anek has `wdth` 75–125.
 * Generalises breatheType to any axes, adds an optional mid-screen peak, and QUANTISES to `steps` so each step is one
 * relayout of one line inside a fixed-size board (≤ 2 × steps per pass). Writes only when the step changes.
 *   axisScrub(word, { axes: { wdth: [75, 125] } })                 grows from the bottom of the screen to the top
 *   axisScrub(word, { axes: { wdth: [75, 125] }, peak: true })     75 → 125 at mid-screen → 75 as it leaves
 *   axisScrub(word, { axes: { wdth: [125, 75] }, start: 'top top' }) the collection header: starts wide, narrows away
 * `rest`: the reduced-motion / Save-Data value per axis (default: the middle). Returns the tween (or null).
 */
export function axisScrub(el, { axes = { wdth: [75, 125] }, peak = false, steps = 10, rest, ...st } = {}) {
  if (!el) return null;
  const names = Object.keys(axes);
  const write = (vals) => { el.style.fontVariationSettings = names.map((k) => `"${k}" ${vals[k]}`).join(', '); };
  const restVals = Object.fromEntries(names.map((k) => [k, rest?.[k] ?? Math.round((axes[k][0] + axes[k][1]) / 2)]));
  if (prefersReduced() || document.documentElement.classList.contains('save-data')) { write(restVals); return null; }
  let last = '';
  const apply = (p) => {
    const t = peak ? 1 - Math.abs(p * 2 - 1) : p; // 0 → 1 → 0 with a peak
    const q = Math.round(t * steps) / steps;
    const vals = Object.fromEntries(names.map((k) => [k, Math.round(axes[k][0] + (axes[k][1] - axes[k][0]) * q)]));
    const key = names.map((k) => vals[k]).join(',');
    if (key !== last) { last = key; write(vals); }
  };
  apply(0);
  const proxy = { p: 0 };
  return gsap.to(proxy, { p: 1, ease: 'none', onUpdate: () => apply(proxy.p),
    scrollTrigger: { trigger: el, start: 'top bottom', end: peak ? 'bottom top' : 'center center', scrub: 0.5, ...st } });
}
/** Kept from the starter: weight + optical size breathing (not used by Anek, which has no opsz). */
export const breatheType = (el, { from = [400, 96], to = [900, 6], ...vars } = {}) =>
  axisScrub(el, { axes: { wght: [from[0], to[0]], opsz: [from[1], to[1]] }, steps: 40, ...vars });

/**
 * Clip-path wipe, once (the "End of the lane" line drawing to its CTA, §4.9). Reduced motion: shown at once.
 */
export function swirlWipe(el, { delay = 0.1, duration = 0.9, from = 'inset(0 100% 0 0)' } = {}) {
  if (!el) return null;
  if (prefersReduced()) { el.style.clipPath = 'none'; return null; }
  return gsap.fromTo(el, { clipPath: from }, { clipPath: 'inset(0 0% 0 0)', duration, delay, ease: 'power2.inOut', clearProps: 'clipPath' });
}

/* ---------- Flip (collection only, lazy: +9 KB) ---------- */
let flipMod = null;
/** Load GSAP Flip (call on idle on the collection page so the first chip tap finds it ready). */
export async function loadFlip() {
  if (flipMod) return flipMod;
  const { Flip } = await import('gsap/Flip');
  gsap.registerPlugin(Flip);
  return (flipMod = Flip);
}
/**
 * Grid reflow (filter chips, §4.6). `mutate()` changes the DOM (hide / show / reorder); Flip animates the old layout
 * to the new one (600 ms power3.out). Options `enterFrom` / `leaveTo`: custom vars for arriving and leaving items
 * (default: fade + 16 px rise / fade); function values get (i, el). `arrive()`: called right after mutate(), returns
 * elements that are NOT Flip targets but come into view (they were hidden, or off screen): they enter from the same
 * `enterFrom` pose, so a page can animate only what is on screen (off-screen cards just show). `enterFade`: seconds for
 * arriving items to reach full opacity (default: with the move); `enterDelay`: seconds before that fade starts (fix
 * round 2: new cards wait until the leaving ones have faded, so two names and two prices never overlap). Reduced
 * motion: mutate() only. Returns a promise of the Flip timeline (or null). A second call while one runs kills it.
 */
export async function flipReflow(items, mutate, { duration = 0.6, onComplete, enterFrom, leaveTo, arrive, enterFade = 0, enterDelay = 0 } = {}) {
  const targets = typeof items === 'string' ? document.querySelectorAll(items) : items;
  if (prefersReduced()) { mutate(); arrive?.(); onComplete?.(); return null; }
  const Flip = await loadFlip();
  Flip.killFlipsOf(targets, true);
  const state = Flip.getState(targets);
  mutate();
  const from = enterFrom || { opacity: 0, y: 16 };
  // enterFade (s): arriving items reach full opacity on their own, quicker clock, so a grid in mid-change never reads empty.
  const to = { x: 0, y: 0, rotateX: 0, scale: 1, duration, ease: 'power3.out', ...(enterFade ? { clearProps: 'transform,transformOrigin' } : { opacity: 1, clearProps: 'transform,transformOrigin,opacity' }) };
  const enter = (els) => {
    const t = gsap.fromTo(els, from, to);
    if (enterFade) gsap.to(els, { opacity: 1, duration: enterFade, delay: enterDelay, ease: 'power1.out', clearProps: 'opacity' });
    return t;
  };
  const extra = arrive?.();
  if (extra?.length) enter(extra);
  return Flip.from(state, {
    duration, ease: 'power3.out', absolute: false, nested: true, scale: false,
    onEnter: enter,
    onLeave: (els) => gsap.to(els, leaveTo || { opacity: 0, duration: duration * 0.5, ease: 'power1.out' }),
    onComplete,
  });
}

/**
 * Crossfade in place (the art-form panel, §4.5). Fades out, swap() at the midpoint, fades in (600 ms). Reduced motion: swap().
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
 * Plays a scene timeline when the element is ≥ `threshold` in view (Shutters up §4.4; the phone translation of a
 * pinned scene, MOBILE-PARITY §1). Pauses off-screen; replays on re-entry; tap to replay (off for link tiles).
 * NEW option `resetWhenOut`: reset to frame 0 only when the element is FULLY off screen (ratio 0) and play again at
 * the threshold, so a shutter never snaps shut in view. `build()` returns a gsap timeline.
 * Reduced motion: jumps to the finished frame and never plays. Returns a cleanup function.
 */
export function playInView(el, build, { threshold = 0.5, replay = true, tapToReplay = true, resetWhenOut = false } = {}) {
  const tl = build().pause(0);
  if (prefersReduced()) { tl.progress(1); return () => tl.kill(); }
  let seen = false;
  const io2 = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.intersectionRatio >= threshold) {
        if (!seen || (replay && !resetWhenOut)) tl.restart();
        else if (resetWhenOut && tl.progress() === 0) tl.play(0);
        else if (!replay && tl.paused() && tl.progress() < 1) tl.play(); // a one-shot scene paused off screen: finish it
        seen = true;
      }
      else if (resetWhenOut && !e.isIntersecting) { tl.pause(0); }
      else if (!e.isIntersecting) tl.pause();
    }
  }, { threshold: [0, threshold] });
  io2.observe(el);
  const tap = () => tl.restart();
  if (tapToReplay) el.addEventListener('click', tap);
  return () => { io2.disconnect(); el.removeEventListener('click', tap); tl.kill(); };
}

/**
 * Re-measure triggers once fonts and images settle (one refresh each; layout shifts move trigger points). The motion
 * chunk usually lands after both: then one refresh now, which also puts every scrub at the current scroll position
 * (ScrollTrigger sets progress directly while refreshing, so a scene never glides from frame 0 to where the visitor is).
 */
export function settle() {
  const refresh = () => ScrollTrigger.refresh();
  refresh();
  if (document.fonts && document.fonts.status !== 'loaded') document.fonts.ready.then(refresh);
  if (document.readyState !== 'complete') window.addEventListener('load', refresh, { once: true });
}
