// Motion helpers on GSAP + ScrollTrigger. Lenis smooth scroll on desktop only (dynamic import, phones never load it).
// Rules (DESIGN-DIRECTION §3): one grammar (chevron edge, line rise), slow ease-out, no bounce, native scroll,
// position: sticky not pin, scrub true on desktop and .25 on phones, finished frame under prefers-reduced-motion.
// §4.16: the starter's Flip import and flipReflow are removed (unused, 9.6 KB gz).
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText'; // ships inside the gsap package (no new dependency)

gsap.registerPlugin(ScrollTrigger, SplitText);
gsap.defaults({ ease: 'expo.out', duration: 1.1 }); // expo.out ~ cubic-bezier(.16,1,.3,1)
ScrollTrigger.config({ ignoreMobileResize: true }); // svh runways: no re-measure when the phone toolbar hides
export { gsap, ScrollTrigger, SplitText };

/** --ease-out / --ease-inout as GSAP eases (CSS tokens in tokens.css). */
export const EASE_OUT = 'expo.out';
export const EASE_INOUT = 'power3.inOut';

// Guarded so the build-time prerender (vite.config.js) can import section modules in Node.
const HAS_DOM = typeof window !== 'undefined';
const mq = (q) => (HAS_DOM ? matchMedia(q) : { matches: false, addEventListener() {} });
const rmq = mq('(prefers-reduced-motion: reduce)');
export const prefersReduced = () => rmq.matches;
/** Save-Data or a slow connection: motion stays, video stops (§3). */
export const saveData = () => {
  const c = HAS_DOM && navigator.connection;
  return !!(c && (c.saveData || /(^|-)2g$/.test(c.effectiveType || '')));
};
/** Desktop = wide + fine pointer. Phones and tablets keep native scroll. */
export const DESKTOP_MQ = '(min-width: 1024px) and (hover: hover) and (pointer: fine)';
export const isDesktop = () => mq(DESKTOP_MQ).matches;
/** Phone layout (< 768 px). */
export const isPhone = () => mq('(max-width: 767px)').matches;
/** Phone layout breakpoint used by every section (< 768 px). */
export const PHONE_MQ = '(max-width: 767px)';
export const MOTION_MQ = '(prefers-reduced-motion: no-preference)';
/** Pinned / horizontal travel is allowed only at >= 768 px (phones get their own translation). */
export const PIN_MQ = '(min-width: 768px) and (prefers-reduced-motion: no-preference)';
/** Shared gsap.matchMedia: mm.add({ desk: `${DESK_Q}`, phone: `${PHONE_Q}` }, (ctx) => ...) keeps both variants in one file. */
export const mm = gsap.matchMedia();
export const DESK_Q = '(min-width: 768px) and (prefers-reduced-motion: no-preference)';
export const PHONE_Q = '(max-width: 767px) and (prefers-reduced-motion: no-preference)';
/** Scrub value per §3: true on desktop (Lenis already smooths), .25 on phones (hides momentum stepping). */
export const scrubValue = () => (isDesktop() ? true : 0.25);

export let lenis = null;
/** Lenis on desktop only, lerp .08, anchors on (§3). Loaded with a dynamic import so phones never fetch it. */
export async function initLenis(opts = {}) {
  if (lenis || prefersReduced() || !isDesktop()) return lenis;
  const { default: Lenis } = await import('lenis');
  if (lenis) return lenis;
  lenis = new Lenis({ lerp: 0.08, anchors: true, smoothWheel: true, ...opts });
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
  const tl = gsap.timeline({ scrollTrigger: { trigger, start: 'top bottom', end: 'bottom top', scrub: scrubValue(), ...vars } });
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
export function crossfade(el, swap, { duration = 0.6, x = 0, y = x ? 0 : 8, out = duration / 2, ease = 'power3.out' } = {}) {
  if (prefersReduced() || !el) { swap(); return null; }
  // x: travel for a forward step (out to -x, in from +x; contact "Three to send" uses 40). Negative x steps back.
  return gsap.timeline()
    .to(el, { opacity: 0, x: -x, y, duration: out, ease: 'power1.in' })
    .add(swap)
    .fromTo(el, { x, y: x ? 0 : y }, { opacity: 1, x: 0, y: 0, duration: x ? duration : duration / 2, ease, clearProps: 'opacity,transform' });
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
   Helpers added for The AiPreneurs (DESIGN-DIRECTION §4). Generic, so they can go back to the starter.
   ===================================================================================================== */

/**
 * lineRise (§3, §4.10): the one text-reveal grammar. Lines are masked; each rises from yPercent 105 and rotate 6deg
 * to rest, stagger .1, 1.1 s ease-out. SplitText autoSplit re-splits on resize and font load.
 * Options: start (ScrollTrigger start), or trigger: false to return a paused timeline you play yourself
 * (hero white line at progress .88, founder name after the blade). Reduced motion: text untouched, returns null.
 */
export function lineRise(el, { rotate = 6, stagger = 0.1, start = 'top 82%', duration = 1.1, delay = 0, trigger = true, once = true } = {}) {
  if (!el || prefersReduced()) return null;
  let tween = null;
  const split = SplitText.create(el, {
    type: 'lines', mask: 'lines', linesClass: 'line', autoSplit: true, aria: 'auto',
    // Returning the tween lets autoSplit revert it before a re-split and restore its progress after.
    onSplit(self) {
      tween = gsap.fromTo(self.lines, { yPercent: 105, rotate, transformOrigin: '0% 100%' }, {
        yPercent: 0, rotate: 0, duration, delay, stagger, ease: EASE_OUT, paused: !trigger,
        scrollTrigger: trigger ? { trigger: el, start, once, toggleActions: once ? 'play none none none' : 'play none none reverse' } : undefined,
      });
      return tween;
    },
  });
  return { split, get tween() { return tween; } };
}

/**
 * videoInView (§4.8, §4.11): a muted loop that only costs data near view.
 * Markup: <video muted playsinline loop preload="none" poster="..." data-src="desk.mp4" data-src-phone="phone.mp4">.
 * Sets src ~600 px before view, plays while >= threshold in view, pauses off-screen and when the tab is hidden.
 * Reduced motion or Save-Data: the poster stays, nothing loads. `seam` (s) fades the video out and in around
 * the loop point, for loops whose last frame does not match the first. `preload: true` buffers the file as soon as the
 * src is set (reel: the film runs the moment the stage sticks). Returns a cleanup function.
 */
export function videoInView(video, { threshold = 0.25, seam = 0, margin = '600px 0px', preload = false } = {}) {
  if (!video || prefersReduced() || saveData() || !('IntersectionObserver' in window)) return () => {};
  const pick = () => (matchMedia(PHONE_MQ).matches && video.dataset.srcPhone) || video.dataset.src;
  let inView = false;
  const load = () => { if (!video.src && pick()) { if (preload) video.preload = 'auto'; video.src = pick(); video.load(); } };
  const play = () => { if (inView && !document.hidden) video.play?.().catch(() => {}); };
  const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { load(); near.disconnect(); } }, { rootMargin: margin });
  const seen = new IntersectionObserver(([e]) => { inView = e.isIntersecting; inView ? (load(), play()) : video.pause(); }, { threshold });
  near.observe(video); seen.observe(video);
  const onVis = () => (document.hidden ? video.pause() : play());
  document.addEventListener('visibilitychange', onVis);
  let raf = 0;
  if (seam > 0) {
    const tick = () => {
      const d = video.duration, t = video.currentTime;
      if (d && !video.paused) {
        const edge = Math.min(t, d - t);
        video.style.opacity = edge < seam ? String(Math.max(0, edge / seam)) : '';
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  }
  return () => { near.disconnect(); seen.disconnect(); document.removeEventListener('visibilitychange', onVis); cancelAnimationFrame(raf); };
}

/** Run fn when the browser is idle after load (F2/F3 hero frames, lazy chunks). */
export function afterLoad(fn, timeout = 1200) {
  const go = () => ('requestIdleCallback' in window ? requestIdleCallback(fn, { timeout }) : setTimeout(fn, 200));
  if (document.readyState === 'complete') go();
  else addEventListener('load', go, { once: true });
}
