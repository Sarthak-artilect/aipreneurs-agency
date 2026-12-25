// Motion helpers on GSAP + ScrollTrigger. Lenis smooth scroll on desktop only, loaded on demand.
// Rules (DESIGN-DIRECTION §3): heavy and slow, entrances on inner wrappers, scroll scrub on outer wrappers,
// no scrub or parallax under prefers-reduced-motion. Safe to import on the server: sections are prerendered.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const HAS_DOM = typeof window !== 'undefined';
if (HAS_DOM) gsap.registerPlugin(ScrollTrigger);
gsap.defaults({ ease: 'expo.out', duration: 1.1 }); // expo.out ~ cubic-bezier(.16,1,.3,1)
export { gsap, ScrollTrigger };

const mq = (q) => (HAS_DOM ? matchMedia(q) : { matches: false, addEventListener() {} });
const rmq = mq('(prefers-reduced-motion: reduce)');
export const prefersReduced = () => rmq.matches;
/** Live = the scrubbed page. html.live is set in <head>: motion allowed and the screen is at least 560 px tall (§4.6). */
export const isLive = () => HAS_DOM && document.documentElement.classList.contains('live');
/** Save-Data, the visitor's own switch: poster with a play control instead of autoplay (§3). No network or device guess. */
export const saveData = () => !!(HAS_DOM && navigator.connection && navigator.connection.saveData);
/** Desktop = wide + fine pointer. Phones and tablets keep native scroll. */
export const DESKTOP_MQ = '(min-width: 1024px) and (hover: hover) and (pointer: fine)';
export const isDesktop = () => mq(DESKTOP_MQ).matches;
/** gsap.matchMedia branches: mm.add({ desk: DESK_Q, phone: PHONE_Q }, (c) => ...) keeps both variants in one file. */
export const DESK_Q = '(min-width: 768px) and (prefers-reduced-motion: no-preference)';
export const PHONE_Q = '(max-width: 767px) and (prefers-reduced-motion: no-preference)';
export const mm = HAS_DOM ? gsap.matchMedia() : null;

export let lenis = null;
/** Dynamic import, so phones never pay for it (§4.6). */
export async function initLenis() {
  if (lenis || !isLive() || !isDesktop()) return lenis;
  const { default: Lenis } = await import('lenis');
  lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis && lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  return lenis;
}
/** Smooth scroll to an element or y, respecting Lenis and reduced motion. */
export function smoothScrollTo(target, opts = {}) {
  if (lenis) return lenis.scrollTo(target, opts);
  const y = typeof target === 'number' ? target : target.getBoundingClientRect().top + scrollY + (opts.offset || 0);
  window.scrollTo({ top: y, behavior: prefersReduced() ? 'auto' : 'smooth' });
}
/** Run after load, on idle. */
export function afterLoad(fn, timeout = 1200) {
  const go = () => ('requestIdleCallback' in window ? requestIdleCallback(fn, { timeout }) : setTimeout(fn, 200));
  if (document.readyState === 'complete') go();
  else addEventListener('load', go, { once: true });
}

/* ---------- Reveals: [data-reveal] (CSS transition in base.css), staggered inside [data-reveal-group] ---------- */
let io;
export function initReveals(root = document) {
  if (!isLive() || !('IntersectionObserver' in window)) {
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
/** Start loading lazy images ~800 px before they scroll in, so fast scrolls never meet an empty card. */
export function preloadNear(root = document, margin = '800px 0px') {
  const imgs = [...root.querySelectorAll('img[loading="lazy"]')];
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

/**
 * Meter fill: adds .is-filled to each .cmeter when it enters the viewport; the section CSS
 * runs the fill animation (built for Underneat's compression meter). Reduced motion: filled from the start, no sweep.
 */
let meterIO;
export function meterFill(root = document) {
  const meters = [...root.querySelectorAll('.cmeter:not(.is-filled)')];
  if (!meters.length) return;
  if (!isLive() || !('IntersectionObserver' in window)) { meters.forEach((m) => m.classList.add('is-filled', 'no-anim')); return; }
  meterIO ??= new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-filled'); meterIO.unobserve(e.target); }
  }, { threshold: 0.6 });
  meters.forEach((m) => meterIO.observe(m));
}

/**
 * Header that hides on scroll down and shows on scroll up. Toggles .is-hidden / .is-scrolled.
 * data-hold on the element suspends hiding (the hero holds the pill until p 70, §4.4). Reduced motion: CSS makes it instant.
 */
export function hideOnScroll(el, { offset = 120, tolerance = 6 } = {}) {
  let last = scrollY;
  const onScroll = () => {
    const y = Math.max(0, scrollY);
    el.classList.toggle('is-scrolled', y > 8);
    if (el.dataset.hold || el.matches(':focus-within') || document.documentElement.classList.contains('menu-open')) { el.classList.remove('is-hidden'); last = y; return; }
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

/**
 * Transform that makes one image reproduce any object-fit: cover crop, so a picture can travel between crops.
 * The image sits at (0,0) with transform-origin 0 0. box = { x, y, w, h }, pos = object-position as fractions.
 */
export function coverFit(imgW, imgH, box, [posX, posY] = [0.5, 0.5]) {
  const s = Math.max(box.w / imgW, box.h / imgH);
  return { s, x: box.x + (box.w - imgW * s) * posX, y: box.y + (box.h - imgH * s) * posY };
}

/**
 * Sticky section of any height that holds with its bottom on the fold while the next one rises over it.
 * Sets --stick to calc(100svh - height) as the section's sticky top. Returns a cleanup function.
 */
export function holdAtBottom(el) {
  const set = () => el.style.setProperty('--stick', `calc(100svh - ${el.offsetHeight}px)`);
  const ro = new ResizeObserver(set);
  ro.observe(el);
  set();
  return () => ro.disconnect();
}

/* ---------- loopSolo: one video playing at a time (DESIGN-DIRECTION §4.9) ---------- */
const soloAll = new Set();
/**
 * Muted loop that plays alone. `play({ keep })` pauses every other registered video except those in `keep`.
 * Poster first: the <video> carries .is-playing (CSS fades it in) only once it is really playing.
 * Seam: a video without the `loop` attribute dips to its poster (its first frame) `seam` s before the end, then restarts.
 * observe: true → plays while ≥ `threshold` of it is in view (inside `root`), pauses otherwise; false → the caller decides.
 * Pauses with the tab hidden. Reduced motion or Save-Data: never autoplays and keeps native `controls`.
 * Returns { video, play(opts), pause(), settle(), destroy(), get wanted() }.
 */
export function loopSolo(video, { threshold = 0.6, seam = 0.5, fade = 0.4, root = null, observe = true, onState } = {}) {
  const still = prefersReduced() || saveData();
  let wanted = false, dipping = false, io = null;
  const ctrl = {
    video,
    get wanted() { return wanted; },
    play({ keep = [] } = {}) {
      if (still) return;
      wanted = true;
      for (const c of soloAll) if (c !== ctrl && !keep.includes(c)) c.pause();
      if (video.preload !== 'auto') video.preload = 'auto';
      if (!document.hidden) video.play().catch(() => {});
      onState?.(true);
    },
    pause() {
      wanted = false;
      if (!video.paused) video.pause();
      video.classList.remove('is-playing');
      onState?.(false);
    },
    settle() { if (wanted && video.paused && !document.hidden) video.play().catch(() => {}); if (!wanted && !video.paused) video.pause(); },
    destroy() { io?.disconnect(); soloAll.delete(ctrl); video.removeEventListener('timeupdate', onTime); video.removeEventListener('ended', onEnd); video.removeEventListener('playing', onPlaying); },
  };
  if (still) {
    const pp = matchMedia('(max-width: 767px), (max-aspect-ratio: 9/10)').matches ? video.dataset.posterP : video.dataset.posterD;
    if (pp && !video.getAttribute('poster')) video.poster = pp;
    video.controls = true; video.classList.add('is-playing');
    return ctrl;
  }
  video.controls = false;
  video.muted = true;
  video.style.setProperty('--loop-fade', `${fade * 1000}ms`);
  function onPlaying() { dipping = false; video.style.removeProperty('--loop-fade'); video.classList.add('is-playing'); }
  function onTime() {
    if (video.loop || dipping || !video.duration) return;
    if (video.currentTime > video.duration - seam) { dipping = true; video.style.setProperty('--loop-fade', `${seam * 1000}ms`); video.classList.remove('is-playing'); }
  }
  function onEnd() { if (video.loop) return; video.currentTime = 0; if (wanted) video.play().catch(() => {}); }
  video.addEventListener('playing', onPlaying);
  video.addEventListener('timeupdate', onTime);
  video.addEventListener('ended', onEnd);
  soloAll.add(ctrl);
  if (observe && 'IntersectionObserver' in window) {
    io = new IntersectionObserver(([e]) => { if (e.intersectionRatio >= threshold) ctrl.play(); else if (wanted) ctrl.pause(); }, { root, threshold: [0, threshold] });
    io.observe(video.parentElement || video);
  }
  return ctrl;
}
if (HAS_DOM) document.addEventListener('visibilitychange', () => {
  for (const c of soloAll) { if (document.hidden) c.video.pause(); else c.settle(); }
});
/** Every registered video that is playing right now (probe). */
export const playingVideos = () => [...soloAll].filter((c) => !c.video.paused).map((c) => c.video);
