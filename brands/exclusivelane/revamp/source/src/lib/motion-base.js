// Motion helpers that need NO GSAP: media queries, the Lenis handle, scroll helpers, the CSS in-view reveals, the
// header's hide-on-scroll, image warm-up and idle scheduling. main.js (the first-load bundle) imports only this file,
// so GSAP, ScrollTrigger and Lenis stay out of the first JS (fix round 2, CRO item 15: main ≤ 25 KB gz). lib/motion.js
// re-exports everything here beside the GSAP helpers, so sections keep importing from one place.
// SSR-safe: section modules import this file during the build-time prerender (Node has no window / matchMedia).

export const IS_BROWSER = typeof window !== 'undefined';

const mq = (q) => (IS_BROWSER ? matchMedia(q) : { matches: false });
const rmq = mq('(prefers-reduced-motion: reduce)');
export const prefersReduced = () => rmq.matches;
/** Desktop = wide + fine pointer. Phones and tablets keep native scroll. */
export const DESKTOP_MQ = '(min-width: 1024px) and (hover: hover) and (pointer: fine)';
export const isDesktop = () => mq(DESKTOP_MQ).matches;
/** The two layout branches every moment builds (§4.10): phone < 768, desktop ≥ 768; both only with motion allowed. */
export const PHONE_MQ = '(max-width: 767px) and (prefers-reduced-motion: no-preference)';
export const WIDE_MQ = '(min-width: 768px) and (prefers-reduced-motion: no-preference)';
/** Kept for older sections: pinned / horizontal travel only ≥ 768 px. */
export const PIN_MQ = WIDE_MQ;

/* ---------- Lenis handle (set by lib/motion.js initLenis once the motion chunk has loaded; desktop only) ---------- */
let lenis = null;
export const getLenis = () => lenis;
export const setLenis = (l) => { lenis = l; };
// Both locks, always (fix round 3, CRO item 20): a dialog opened before Lenis lands keeps the page still, and closing it
// after Lenis has landed gives the scrollbar and PageDown back. lib/motion.js initLenis stops a Lenis born under a dialog.
export const stopScroll = () => { document.documentElement.style.setProperty('overflow', 'hidden'); lenis?.stop(); };
export const startScroll = () => { document.documentElement.style.removeProperty('overflow'); lenis?.start(); };

/**
 * Was the scroll position at load set by the browser (reload, back / forward) or by a #hash? Read once, at first load.
 * Scenes that mount after first paint jump straight to such a position; a position the visitor scrolled to before the
 * motion chunk landed is caught up to instead (lib/lane.js, fix round 3).
 */
export const RESTORED = IS_BROWSER && (() => {
  try { const t = performance.getEntriesByType('navigation')[0]?.type; return t === 'reload' || t === 'back_forward' || !!location.hash; }
  catch { return !!location.hash; }
})();
/** Smooth scroll to an element or y, respecting Lenis and reduced motion. */
export function smoothScrollTo(target, opts = {}) {
  if (lenis) return lenis.scrollTo(target, opts);
  const y = typeof target === 'number' ? target : target.getBoundingClientRect().top + scrollY + (opts.offset || 0);
  window.scrollTo({ top: y, behavior: prefersReduced() ? 'auto' : 'smooth' });
}
/** Jump (no animation) to y, through Lenis when it runs so its own position stays in step. */
export function jumpTo(y) {
  if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
  else window.scrollTo({ top: y, behavior: 'instant' });
}

/* ---------- Header hold: keep the header slid away while the page scrolls itself (collection chooser) ---------- */
/** While held, hideOnScroll keeps the header hidden whatever the scroll direction. Release after the scroll settles. */
export function holdHeader(on) {
  document.documentElement.classList.toggle('hdr-hold', on);
  if (on) dispatchEvent(new CustomEvent('hdr:hold'));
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

/* ---------- Word split (Our story's first line; the rise itself is lib/motion.js wordRise) ---------- */
/** Splits an element's text into masked words. Screen readers get one clean copy. Returns the inner spans. */
export function splitWords(el) {
  if (el.dataset.split) return [...el.querySelectorAll('.word > span')];
  const text = el.textContent.trim().replace(/\s+/g, ' ');
  el.dataset.split = '1';
  el.innerHTML = `<span class="visually-hidden">${text.replace(/</g, '&lt;')}</span><span aria-hidden="true">${
    text.split(' ').map((w) => `<span class="word"><span>${w.replace(/</g, '&lt;')}</span></span>`).join(' ')}</span>`;
  return [...el.querySelectorAll('.word > span')];
}

/** Meter fill (PDP review bars, §4.9): .cmeter gets .is-filled in view; CSS runs the fill. Reduced motion: filled. */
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
 * Header that hides on scroll down and shows on scroll up. Toggles .is-hidden / .is-scrolled; writes only on change.
 * Stays shown while focus is inside it or a menu is open; stays hidden while held (holdHeader). Reduced motion: the CSS
 * makes it instant.
 */
export function hideOnScroll(el, { offset = 120, tolerance = 6 } = {}) {
  let last = scrollY, hidden = null, scrolled = null, raf = 0;
  const root = document.documentElement;
  const run = () => {
    raf = 0;
    const y = Math.max(0, scrollY);
    const s = y > 8;
    if (s !== scrolled) { scrolled = s; el.classList.toggle('is-scrolled', s); }
    if (root.classList.contains('hdr-hold')) { last = y; if (hidden !== true) { hidden = true; el.classList.add('is-hidden'); } return; }
    if (el.matches(':focus-within') || root.classList.contains('menu-open')) { last = y; return; }
    if (Math.abs(y - last) < tolerance) return;
    const h = y > last && y > offset;
    if (h !== hidden) { hidden = h; el.classList.toggle('is-hidden', h); }
    last = y;
  };
  const onScroll = () => { raf ||= requestAnimationFrame(run); };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('hdr:hold', run);
  run();
  return () => { removeEventListener('scroll', onScroll); removeEventListener('hdr:hold', run); };
}

/** Run `fn` when the browser is idle (below-the-fold mounts, §4.12 TBT), with a timeout fallback. */
export const whenIdle = (fn, timeout = 1200) =>
  (IS_BROWSER && 'requestIdleCallback' in window ? requestIdleCallback(fn, { timeout }) : setTimeout(fn, 200));
/** Run `fn` once the page has loaded (every first-screen image fetched) and the browser is then idle. */
export function afterLoadIdle(fn, timeout = 1500) {
  if (!IS_BROWSER) return;
  const go = () => whenIdle(fn, timeout);
  if (document.readyState === 'complete') go(); else addEventListener('load', go, { once: true });
}

/**
 * Run `fn` once, after the first largest-contentful-paint entry plus two animation frames (fix round 3, CRO item 15):
 * the first screen is painted, and the page's own work starts well before `load` on a slow network. A page with a
 * high-priority photo (#app img[fetchpriority=high]: home's hero, the collection's card 1) waits for THAT photo's entry:
 * there the first entry is the H1 text (or card 2) a few frames earlier, and work started then delayed the photo's
 * paint (collection, measured). Where LCP is not reported (Safari, a background tab) or the photo never becomes the
 * LCP (a wide screen whose H1 is larger), load + idle + two frames runs it instead, whichever comes first.
 */
export function afterFirstPaint(fn) {
  if (!IS_BROWSER) return;
  let done = false;
  const go = () => { if (!done) { done = true; fn(); } };
  const photo = document.querySelector('#app img[fetchpriority="high"]'); // the page's own photo, not the header logo
  try {
    if (PerformanceObserver.supportedEntryTypes?.includes('largest-contentful-paint')) {
      const po = new PerformanceObserver((list) => {
        if (!list.getEntries().some((e) => !photo || e.element === photo)) return;
        po.disconnect();
        requestAnimationFrame(() => requestAnimationFrame(go));
      });
      po.observe({ type: 'largest-contentful-paint', buffered: true });
    }
  } catch { /* no observer: load + idle below */ }
  // Two frames after load + idle, never load + idle alone: with every byte cached or on a fast line, `load` can fire
  // before the first paint (collection under Lighthouse: load at 60 ms, LCP paint at 90 ms), and phase 2's chunks
  // then join the LCP window (simulated LCP 2.3 s → 2.8 s, measured). And never before the first contentful paint and
  // the page's own photo decoded (product page, 2026-11-24: a 127 KB HTML painted first at 194 ms, after load at 143 ms
  // and idle, so the motion chunk was requested at 182 ms, inside the LCP window: simulated LCP 2.65 s vs 2.04 s).
  afterLoadIdle(() => firstPaint().then(() => photo?.decode?.().catch(() => {})).then(() => requestAnimationFrame(() => requestAnimationFrame(go))));
}
/** Resolves once the first contentful paint has happened (at once where paint timing is not reported). */
function firstPaint() {
  return new Promise((done) => {
    const has = () => performance.getEntriesByType('paint').some((e) => e.name === 'first-contentful-paint');
    try {
      if (!PerformanceObserver.supportedEntryTypes?.includes('paint') || has()) return done();
      const po = new PerformanceObserver(() => { if (has()) { po.disconnect(); done(); } });
      po.observe({ type: 'paint', buffered: true });
      setTimeout(done, 4000); // never wait forever (a background tab paints nothing)
    } catch { done(); }
  });
}

/** Give deferred images their files (data-src / data-srcset → src / srcset); loading="lazy" still applies unless
 *  `eager`. Product page: gallery photos 2–8 and the §4.7 photos wait for this until after the LCP paint. */
export function promote(root, { eager = false } = {}) {
  root.querySelectorAll('img[data-src]').forEach((im) => {
    if (im.dataset.srcset) im.srcset = im.dataset.srcset;
    if (eager) im.loading = 'eager';
    im.src = im.dataset.src;
    im.removeAttribute('data-src'); im.removeAttribute('data-srcset');
  });
}

/**
 * Early files for a pinned scene far down the page ([data-early-img], product §4.7): on the visitor's first scroll or
 * touch they get their files at once, beside the motion chunk instead of after it (1.6 Mbps: ≈ 1 s of empty frames
 * while pinned, fix round 1), but never before the LCP paint (afterFirstPaint), so they never join the LCP window.
 */
export function earlyImages() {
  if (!IS_BROWSER) return;
  const roots = [...document.querySelectorAll('#app [data-early-img]')];
  if (!roots.length) return;
  let painted = false, asked = false;
  const give = () => roots.forEach((r) => promote(r, { eager: true }));
  const ask = () => {
    removeEventListener('scroll', ask, true); removeEventListener('touchstart', ask, true);
    asked = true; if (painted) give();
  };
  addEventListener('scroll', ask, { capture: true, passive: true });
  addEventListener('touchstart', ask, { capture: true, passive: true });
  afterFirstPaint(() => { painted = true; if (asked) give(); });
}

/**
 * Start loading lazy images ~800 px before they scroll in, so fast scrolls never meet an empty card (not on Save-Data).
 * Starts only after `load` + idle (fix round 2): it never competes with the first screen's photos (LCP).
 */
export function preloadNear(root = document, margin = '800px 0px') {
  if (document.documentElement.classList.contains('save-data')) return;
  afterLoadIdle(() => {
    const imgs = [...root.querySelectorAll('img[loading="lazy"]:not(.card__img--alt)')];
    if (!('IntersectionObserver' in window) || !imgs.length) return;
    const pio = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.loading = 'eager'; pio.unobserve(e.target); }
    }, { rootMargin: margin });
    imgs.forEach((i) => pio.observe(i));
  });
}
