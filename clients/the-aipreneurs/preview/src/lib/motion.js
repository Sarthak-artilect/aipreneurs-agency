// Motion helpers on GSAP + ScrollTrigger. Lenis smooth scroll on desktop only.
// Rules (DESIGN-DIRECTION §3, concept B): calm then decisive, reading-pace light, words never numbers,
// compositor-only properties, no bounce/elastic, no GSAP pin on phones (CSS sticky instead).
// Every helper renders its END state under prefers-reduced-motion OR the footer "Motion off" switch.
// Flip is not imported on this site (DD §3.3: -9 KB); meterFill was removed (banned: a fill length).
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
gsap.defaults({ ease: 'expo.out', duration: 1.1 }); // expo.out ~ cubic-bezier(.16,1,.3,1)
ScrollTrigger.config({ ignoreMobileResize: true }); // DD §3.1 law 9
export { gsap, ScrollTrigger };

/* ---------- Motion flags ---------- */
const rmq = matchMedia('(prefers-reduced-motion: reduce)');
const MOTION_KEY = 'aip-motion';
/** True under prefers-reduced-motion OR html[data-motion="off"] (footer switch; set before paint in index.html). */
export const prefersReduced = () => rmq.matches || document.documentElement.dataset.motion === 'off';
export const motionSwitchedOff = () => document.documentElement.dataset.motion === 'off';
/** Footer "Motion off" switch: stores the choice and reloads, so every moment renders its finished frame (law 11). */
export function setMotion(on) {
  try { on ? localStorage.removeItem(MOTION_KEY) : localStorage.setItem(MOTION_KEY, 'off'); } catch {}
  location.reload();
}
/** Lite mode (law 12): Save-Data or a slow connection -> no video, no Lenis. SVG motion stays. */
export function isLite() {
  const c = navigator.connection;
  return !!c && (c.saveData || /(^|-)2g$|^3g$/.test(c.effectiveType || ''));
}
/** Reads a time token from tokens.css in seconds ("700ms" -> 0.7). */
export function tokenSeconds(name, fallback = 0.6) {
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  if (!v) return fallback;
  return v.endsWith('ms') ? parseFloat(v) / 1000 : parseFloat(v);
}

/** Desktop = wide + fine pointer. Phones and tablets keep native scroll. */
export const DESKTOP_MQ = '(min-width: 1024px) and (hover: hover) and (pointer: fine)';
export const isDesktop = () => matchMedia(DESKTOP_MQ).matches;
/** Horizontal / x-driven travel is allowed only at >= 768 px (phones are vertical only, law 9). */
export const PIN_MQ = '(min-width: 768px) and (prefers-reduced-motion: no-preference)';
/** Shared gsap.matchMedia: use mm.add(PIN_MQ, () => {...}) so tweens auto-revert on breakpoint change. */
export const mm = gsap.matchMedia();

export let lenis = null;
/** Desktop only, dynamic import (Lenis 5.5 KB never ships to phones, DD §4.12). Resolves to the instance or null. */
export async function initLenis() {
  if (lenis || prefersReduced() || isLite() || !isDesktop()) return lenis;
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
   Concept B helpers (DESIGN-DIRECTION §3.4). Generic: they go back to the engine starter after this site.
   ===================================================================================================== */

const toArray = (t) => (typeof t === 'string' ? [...document.querySelectorAll(t)] : t instanceof Element ? [t] : [...(t || [])]);

/**
 * One-shot in-view scene. `build()` returns a gsap Timeline (or Tween); it is created paused and played once when
 * `el` is `threshold` in view. replay: restart on every re-entry. tapToReplay: a click on `el` restarts it.
 * Reduced motion / Motion off: the timeline is built and set to its end (progress 1). Returns a cleanup function.
 */
export function playInView(el, build, { threshold = 0.5, replay = false, tapToReplay = false } = {}) {
  if (!el) return () => {};
  let tl = null;
  const make = () => { if (!tl) { tl = build(); tl?.pause?.(); } return tl; };
  if (prefersReduced() || !('IntersectionObserver' in window)) { make()?.progress(1); return () => {}; }
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    const t = make();
    if (!t) return;
    if (t.progress() === 0 || replay) t.restart();
    if (!replay) io.disconnect();
  }, { threshold });
  io.observe(el);
  const onTap = () => make()?.restart();
  if (tapToReplay) el.addEventListener('click', onTap);
  return () => { io.disconnect(); el.removeEventListener('click', onTap); };
}

/**
 * Stepped scenes on one scroll range (M1 review). scenes = [{ from: 0, to: .22, build: () => Timeline, onResolve? }].
 * Scroll progress picks the band; entering a band PLAYS its time-based timeline (never scrubbed, so the pace stays
 * at the token speed, law 4). Passing a band's `to` while it is unfinished calls onResolve (hide the light) and tweens
 * it to progress 1 over `resolve` s ("resolves in place"). States are monotonic: scrolling back never un-reviews.
 * Bands already passed when this mounts (anchor jump, late boot) resolve instantly, with no catch-up animation.
 * Reduced motion / Motion off: every scene at progress 1, returns a no-op cleanup.
 */
export function stepScenes(trigger, scenes, { start = 'top top', end = 'bottom bottom', resolve = 0.24 } = {}) {
  const list = scenes.map((s) => ({ ...s, tl: null, state: 'idle' })); // idle -> playing -> resolved
  const make = (s) => { if (!s.tl) { s.tl = s.build(); s.tl?.pause?.(); } return s.tl; };
  const finish = (s, instant) => {
    if (s.state === 'resolved') return;
    const t = make(s);
    const unfinished = t && t.progress() < 1;
    s.state = 'resolved';
    if (unfinished || instant) s.onResolve?.();
    if (!t) return;
    if (instant || !unfinished) t.progress(1).pause();
    else { t.pause(); gsap.to(t, { progress: 1, duration: resolve, ease: 'none', overwrite: true }); }
  };
  if (prefersReduced()) { list.forEach((s) => finish(s, true)); return () => {}; }
  let first = true;
  const go = (p) => {
    for (const s of list) {
      if (p >= (s.to ?? 1)) finish(s, first || s.state === 'idle');
      else if (p >= s.from && s.state === 'idle') { s.state = 'playing'; make(s)?.restart(); }
    }
    first = false;
  };
  const st = ScrollTrigger.create({ trigger, start, end, onUpdate: (self) => go(self.progress), onRefresh: (self) => go(self.progress) });
  return () => { st.kill(); list.forEach((s) => s.tl?.kill?.()); };
}

/**
 * Tween for stroke-dashoffset on pathLength=1 strokes. GSAP's CSSPlugin rounds px values (0.8 → 1px) even with
 * autoRound: false, so this tweens a plain proxy and writes the style itself. Use inside timelines like any tween:
 * tl.add(dashTo(path, 0.8, 0, { duration: .5 }), at).
 */
export function dashTo(els, from, to, vars = {}) {
  const list = toArray(els);
  const st = { v: from };
  const apply = () => list.forEach((el) => (el.style.strokeDashoffset = String(Math.round(st.v * 10000) / 10000)));
  return gsap.fromTo(st, { v: from }, { v: to, ...vars, onUpdate: apply, onStart: apply, onComplete: apply, immediateRender: true, onInterrupt: apply });
}

/**
 * Draws SVG strokes with pathLength=1 + stroke-dashoffset (no DrawSVG). Once (time-based; plays now, or when `trigger`
 * enters if given) or scrubbed (scrub: true | number). `from` = starting offset (0.8 continues a pre-drawn poster).
 * Reduced motion / Motion off: offset 0, returns null.
 */
export function drawStroke(paths, { scrub = false, trigger, start, end, from = 1, duration = 1.1, ease = 'expo.out' } = {}) {
  const els = toArray(paths);
  if (!els.length) return null;
  els.forEach((p) => { p.setAttribute('pathLength', '1'); p.style.strokeDasharray = '1 1'; });
  if (prefersReduced()) { els.forEach((p) => (p.style.strokeDashoffset = '0')); return null; }
  els.forEach((p) => (p.style.strokeDashoffset = String(from)));
  if (scrub) {
    return dashTo(els, from, 0, { ease: 'none',
      scrollTrigger: { trigger: trigger || els[0], start: start || 'top bottom', end: end || 'bottom top', scrub: scrub === true ? 0.6 : scrub } });
  }
  return dashTo(els, from, 0, { duration, ease,
    scrollTrigger: trigger ? { trigger, start: start || 'top 80%', once: true } : undefined });
}

/** Splits an element's text into letter spans; screen readers get one clean copy. Returns the letter spans. */
export function splitLetters(el) {
  if (el.dataset.splitLetters) return [...el.querySelectorAll('.ch')];
  const text = el.textContent.trim();
  el.dataset.splitLetters = '1';
  const esc = (c) => c.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  el.innerHTML = `<span class="visually-hidden">${esc(text)}</span><span aria-hidden="true">${
    [...text].map((c) => (c === ' ' ? ' ' : `<span class="ch" style="display:inline-block">${esc(c)}</span>`)).join('')}</span>`;
  return [...el.querySelectorAll('.ch')];
}

/**
 * Kinetic verbs (M4): letters arrive slightly off the baseline along the lane direction and settle, scrubbed.
 * At lock the element gets .is-locked (CSS fills the outline) and onLock() runs once. Offsets are seeded per letter
 * (stable between reloads). from: 'y' (phones, from above) or 'x' (desktop, from the left).
 * Reduced motion / Motion off: static, .is-locked, returns null.
 */
export function settleLetters(el, { jitter = 15, rotate = 2, from = 'y', start = 'top 85%', end = 'top 65%', scrub = 0.6, onLock } = {}) {
  if (!el) return null;
  let locked = false;
  const lock = () => { if (locked) return; locked = true; el.classList.add('is-locked'); onLock?.(); };
  if (prefersReduced()) { lock(); return null; }
  const letters = splitLetters(el);
  const seed = (i) => { const x = Math.sin((i + 1) * 12.9898) * 43758.5453; return x - Math.floor(x); };
  const prop = from === 'x' ? 'xPercent' : 'yPercent';
  // Offsets stay small (10–25 % of a letter) and start legible (opacity .55), so the word never reads as garbled;
  // the wrapper clips horizontally (overflow-x: clip) so no letter crosses the column edge.
  // Lock = the finished word for good: the scrub is killed and every letter snaps to x/y 0, rotation 0, scale 1,
  // opacity 1, so no letter is ever left mid-settle ("AUTOMA TE") after a fast scroll, an anchor jump or a late boot.
  let tween;
  const final = () => gsap.set(letters, { xPercent: 0, yPercent: 0, x: 0, y: 0, rotation: 0, scale: 1, opacity: 1, clearProps: 'transform,opacity' });
  const done = (instant) => {
    if (locked || !tween) return;
    const st = tween.scrollTrigger;
    tween.scrollTrigger = null;
    st?.kill();
    lock();
    // the scrub may still be catching up: finish over --t-fast (resolve in place), or at once after a jump
    if (instant === true || tween.progress() > 0.97) { tween.progress(1).kill(); final(); }
    else gsap.to(tween, { progress: 1, duration: tokenSeconds('--t-fast', 0.24), ease: 'power2.out', overwrite: true, onComplete: () => { tween.kill(); final(); } });
  };
  tween = gsap.from(letters, {
    // from the left: the first letter stays on the column edge, so nothing is clipped or hangs into the gutter
    [prop]: (i) => (from === 'x' && i === 0 ? 0 : -(10 + seed(i) * jitter)),
    rotation: (i) => (seed(i + 7) * 2 - 1) * rotate,
    opacity: 0.55, ease: 'none', stagger: 0.03,
    scrollTrigger: { trigger: el, start, end, scrub, onLeave: () => done(), onRefresh: (self) => self.progress >= 1 && done(true),
      onUpdate: (self) => self.progress > 0.98 && done() },
  });
  if (tween.scrollTrigger?.progress >= 1) done(true);
  return tween;
}

/**
 * Ambient video loop (DD §3.4, §4.11 V1). Markup:
 *   <div class="x" style="background-image: <poster>"><video muted playsinline loop preload="none" data-src="…mp4"
 *     aria-hidden="true" tabindex="-1"></video></div>
 * The wrapper carries the poster (frame 0), so the video starts transparent and only shows once frames play.
 * Skipped (poster stays) under reduced motion / Motion off / lite / below 1024 px (minDesktop). The src is set only
 * after window `load` + idle AND when the wrapper is within `rootMargin`; it plays only while in view. The loop seam
 * is hidden by a rAF opacity dip over `fade` s, starting `seam` s before the end, onto the matching poster.
 * Returns a cleanup function.
 */
export function loopVideo(video, { seam = 0.55, fade = 0.5, rootMargin = '800px 0px', minDesktop = true } = {}) {
  const noop = () => {};
  if (!video || prefersReduced() || isLite() || !('IntersectionObserver' in window)) return noop;
  if (minDesktop && !matchMedia('(min-width: 1024px)').matches) return noop;
  let ready = document.readyState === 'complete', near = false, inView = false, raf = 0, dead = false;
  video.muted = true; video.playsInline = true; video.style.opacity = '0';
  const load = () => {
    if (!ready || !near || video.src) return;
    video.src = video.dataset.src;
    video.addEventListener('playing', () => { video.style.opacity = '1'; }, { once: true });
  };
  const tick = () => {
    const d = video.duration, t = video.currentTime;
    if (d && t) { const left = d - t; video.style.opacity = String(left < seam ? Math.max(0, (left - (seam - fade)) / fade) : Math.min(1, t / fade)); }
    raf = requestAnimationFrame(tick);
  };
  const play = () => {
    if (dead || !video.src) return;
    if (inView) { video.play().catch(() => {}); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); }
    else { video.pause(); cancelAnimationFrame(raf); }
  };
  const io = new IntersectionObserver(([e]) => { near = e.isIntersecting; load(); play(); }, { rootMargin });
  const vio = new IntersectionObserver(([e]) => { inView = e.isIntersecting; play(); }, { threshold: 0.01 });
  const idle = window.requestIdleCallback || ((f) => setTimeout(f, 200));
  const start = () => idle(() => { ready = true; load(); play(); }, { timeout: 2000 });
  if (ready) { ready = false; start(); } else window.addEventListener('load', start, { once: true });
  io.observe(video.parentElement || video); vio.observe(video.parentElement || video);
  return () => { dead = true; io.disconnect(); vio.disconnect(); cancelAnimationFrame(raf); video.pause(); };
}
