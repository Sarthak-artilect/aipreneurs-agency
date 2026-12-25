// GSAP-free motion helpers: everything the entry chunk (main.js, the header, dialogs, the bag) needs, so the first
// paint never waits for GSAP. lib/motion.js re-exports all of this next to the GSAP helpers, so sections keep one
// import path; only shell code imports this file directly. Rules as in lib/motion.js: reveals 600 ms, calm until
// touched, every helper renders the END state under reduced motion.
// Safe to import at build time (src/prerender.js): nothing touches window until a helper is called.

const BROWSER = typeof window !== 'undefined';
const rmq = BROWSER ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
export const prefersReduced = () => rmq.matches;
/** The two choreographies (§3): phones and portrait tablets below 1024 px, desktop from 1024 px. */
export const PHONE_MQ = '(max-width: 1023px)';
export const WIDE_MQ = '(min-width: 1024px)';
/** Desktop = wide + fine pointer (Lenis, hover effects). Phones and tablets keep native scroll. */
export const DESKTOP_MQ = '(min-width: 1024px) and (hover: hover) and (pointer: fine)';
export const isDesktop = () => BROWSER && matchMedia(DESKTOP_MQ).matches;

/* ---------- ScrollTrigger hand-off: lib/motion.js registers it when GSAP loads; until then nothing scrubs ---------- */
let ST = null;
export const useScrollTrigger = (st) => { ST = st; };

/** Resolves once `hero` has been painted: its largest-contentful-paint entry where the browser reports one (the paint
 *  is presented a frame after the main thread draws it), else two frames; capped at `cap` ms. */
function heroPainted(hero, cap = 1500) {
  return new Promise((resolve) => {
    let po = null;
    const done = () => { po?.disconnect(); resolve(); };
    const lcp = typeof PerformanceObserver !== 'undefined' && PerformanceObserver.supportedEntryTypes?.includes('largest-contentful-paint');
    if (!hero || !lcp) { requestAnimationFrame(() => requestAnimationFrame(done)); return; }
    po = new PerformanceObserver((list) => {
      if (list.getEntries().some((e) => e.element === hero || (e.url && e.url === hero.currentSrc))) done();
    });
    po.observe({ type: 'largest-contentful-paint', buffered: true });
    setTimeout(done, cap);
  });
}

/** Resolves once the hero image (img[fetchpriority=high]) has loaded (capped at 4 s) and been painted. One promise. */
let heroP = null;
export function heroReady() {
  if (!BROWSER) return Promise.resolve();
  return (heroP ??= (() => {
    // The first high-priority image that is rendered: a filtered collection (?series=ease) hides the first cards
    // before the first paint, and a hidden image never reports a paint (it would hold hydration until the cap).
    const hero = [...document.querySelectorAll('img[fetchpriority="high"]')].find((im) => im.getClientRects().length) || null;
    const loaded = !hero || hero.complete ? Promise.resolve() : new Promise((r) => {
      hero.addEventListener('load', r, { once: true });
      hero.addEventListener('error', r, { once: true });
      setTimeout(r, 4000);
    });
    return loaded.then(() => heroPainted(hero));
  })());
}

/** Preload the hero's live layers (img[data-early] with data-src / data-srcset / data-sizes, lib/parts.js stackHtml)
 *  with the same srcset and sizes, so the browser fetches the very file the <img> will pick. main.js calls it once the
 *  hero has painted and the page chunk is in: never beside the LCP still, and never sharing a slow link with the chunk
 *  (measured on slow 4G + 4x CPU: a preload at paint delayed the first scroll's response from ~+250 ms to ~+480 ms). */
export function preloadEarly(root = document) {
  root.querySelectorAll('img[data-early][data-src]').forEach((im) => {
    const l = document.createElement('link');
    l.rel = 'preload'; l.as = 'image'; l.href = im.dataset.src;
    if (im.dataset.srcset) { l.setAttribute('imagesrcset', im.dataset.srcset); l.setAttribute('imagesizes', im.dataset.sizes || '100vw'); }
    document.head.append(l);
    im.removeAttribute('data-early');
  });
}

/**
 * Hydrate later (pages that open on an animated hero, <body data-hydrate="idle">): resolves once the hero image
 * (img[fetchpriority=high]) has loaded and painted, at the next idle period after that, or at once on the first
 * scroll, wheel, pointer, touch or key, whichever comes first. So the LCP paints with only HTML, CSS and fonts in
 * front of it. main.js fetches the page chunk at heroReady() (or that first input) and mounts it at whenIdle().
 */
export function whenIdle({ timeout = 1200 } = {}) {
  if (!BROWSER) return Promise.resolve();
  return new Promise((resolve) => {
    const evs = ['scroll', 'wheel', 'pointerdown', 'pointermove', 'touchstart', 'keydown'];
    let done = false;
    const go = () => {
      if (done) return;
      done = true;
      evs.forEach((e) => removeEventListener(e, go, { capture: true }));
      resolve();
    };
    evs.forEach((e) => addEventListener(e, go, { passive: true, capture: true }));
    heroReady().then(() => setTimeout(() => {
      if ('requestIdleCallback' in window) requestIdleCallback(go, { timeout });
      else setTimeout(go, 50);
    }, 0));
  });
}

/* ---------- Lenis (desktop only, after first paint; never on phones or under reduced motion) ---------- */
export let lenis = null;
let wakeLenis = () => {};
/**
 * Resolves to the Lenis instance or null. Loads Lenis and GSAP's ticker as chunks (phones never download Lenis).
 * Calm until touched (§3, fix round 2): Lenis rides GSAP's ticker only while it scrolls. A wheel, key, touch or pointer
 * input (and smoothScrollTo) puts it on the ticker; half a second after its scroll has settled it leaves, so GSAP's
 * ticker goes back to sleep and no frame runs at rest. lenis.time is reset on wake, so the first frame after a pause
 * is not one long step (its smooth scroll would jump to the end).
 */
export async function initLenis() {
  if (lenis || prefersReduced() || !isDesktop()) return lenis;
  const [{ default: Lenis }, { gsap, ScrollTrigger }] = await Promise.all([import('lenis'), import('./motion.js')]);
  lenis = new Lenis({ duration: 1.1, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  let on = false, still = 0;
  const tick = (time) => {
    lenis.raf(time * 1000);
    if (lenis.isScrolling === 'smooth' || lenis.animate?.isRunning) still = 0;
    else if (++still > 30) { on = false; gsap.ticker.remove(tick); }
  };
  wakeLenis = () => {
    still = 0;
    if (on || !lenis) return;
    on = true;
    lenis.time = 0;
    gsap.ticker.add(tick);
  };
  ['wheel', 'keydown', 'pointerdown', 'touchstart'].forEach((e) => addEventListener(e, wakeLenis, { passive: true, capture: true }));
  gsap.ticker.lagSmoothing(0);
  wakeLenis();
  return lenis;
}
export const stopScroll = () => (lenis ? lenis.stop() : document.documentElement.style.setProperty('overflow', 'hidden'));
export const startScroll = () => (lenis ? lenis.start() : document.documentElement.style.removeProperty('overflow'));
/** Smooth scroll to an element or y, respecting Lenis and reduced motion. */
export function smoothScrollTo(target, opts = {}) {
  if (lenis) { wakeLenis(); return lenis.scrollTo(target, opts); }
  const y = typeof target === 'number' ? target : target.getBoundingClientRect().top + scrollY + (opts.offset || 0);
  window.scrollTo({ top: y, behavior: prefersReduced() ? 'auto' : 'smooth' });
}

/* ---------- Reveals: [data-reveal] (CSS transition in base.css), staggered inside [data-reveal-group] ---------- */
let io;
/**
 * Rails ([data-reveal-rail], a horizontal snap rail on phones that is a grid on desktop): while the rail scrolls
 * sideways, it reveals as ONE group (the rail rises once), so the cards beyond the screen edge are never left at
 * opacity 0 (a rail that reads as one card and a blank gutter). Where it lays out as a grid, its cards keep their own
 * staggered reveals.
 */
function groupRails(root) {
  root.querySelectorAll('[data-reveal-rail]').forEach((rail) => {
    if (rail.scrollWidth <= rail.clientWidth + 1) return;
    rail.querySelectorAll('[data-reveal]').forEach((el) => el.removeAttribute('data-reveal'));
    rail.setAttribute('data-reveal', '');
  });
}
export function initReveals(root = document) {
  if (prefersReduced() || !('IntersectionObserver' in window)) {
    root.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-in'));
    return;
  }
  groupRails(root);
  // Anything already on screen at boot is shown at once (no flash of hidden prerendered content).
  const vh = innerHeight;
  root.querySelectorAll('[data-reveal]').forEach((el) => { const r = el.getBoundingClientRect(); if (r.top < vh && r.bottom > 0) el.classList.add('is-in'); });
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

/** Start loading lazy images ~800 px before they scroll in, so fast scrolls never meet an empty card. */
export function preloadNear(root = document, margin = '800px 0px') {
  const imgs = [...root.querySelectorAll('img[loading="lazy"]:not(.card__img--alt)')];
  if (!('IntersectionObserver' in window) || !imgs.length) return;
  const pio = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.loading = 'eager'; pio.unobserve(e.target); }
  }, { rootMargin: margin });
  imgs.forEach((i) => pio.observe(i));
}

/** Re-measure triggers once fonts and images settle (layout shifts move pin points). One refresh per frame; a page
 *  that never loaded GSAP has no triggers, so nothing runs. Works when called after the load event too (idle pages). */
export function settle() {
  let queued = false;
  const refresh = () => {
    if (queued || !ST) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; ST.refresh(); });
  };
  document.fonts?.ready.then(refresh);
  if (document.readyState === 'complete') refresh();
  else window.addEventListener('load', refresh, { once: true });
}

/* ---------- Word split (collection H1); the GSAP word rise lives in lib/motion.js ---------- */
/** Splits an element's text into masked words. Screen readers get one clean copy. Returns the inner spans. */
export function splitWords(el) {
  if (el.dataset.split) return [...el.querySelectorAll('.word > span')];
  const text = el.textContent.trim().replace(/\s+/g, ' ');
  el.dataset.split = '1';
  el.innerHTML = `<span class="visually-hidden">${text.replace(/</g, '&lt;')}</span><span aria-hidden="true">${
    text.split(' ').map((w) => `<span class="word"><span>${w.replace(/</g, '&lt;')}</span></span>`).join(' ')}</span>`;
  return [...el.querySelectorAll('.word > span')];
}

/**
 * NEW HELPER (§4): slice a heading into horizontal strips for a timeline to move (the Teardown's H1).
 * Makes `strips` aria-hidden copies of the heading, each clipped to one horizontal band (clip-path set once, never
 * animated) and stacked over the original, which stays in flow but turns transparent (layout and screen readers keep
 * one clean copy, as in splitWords). Returns the strips. Reduced motion: does nothing and returns [].
 * Call it after document.fonts.ready (the strips copy the laid-out text).
 */
export function sliceLines(el, { strips = 4 } = {}) {
  if (!el || prefersReduced()) return [];
  if (el._slices) return el._slices;
  const inner = el.innerHTML;
  const out = [];
  for (let i = 0; i < strips; i++) {
    const s = document.createElement('span');
    s.className = 'slice';
    s.setAttribute('aria-hidden', 'true');
    s.innerHTML = inner;
    const top = (i * 100) / strips, bottom = 100 - ((i + 1) * 100) / strips;
    // 1 px overlap between bands (no hairline seams); −12 % sideways so overhanging glyphs are never clipped
    s.style.clipPath = `inset(calc(${top}% - ${i ? 1 : 0}px) -12% calc(${bottom}% - ${i < strips - 1 ? 1 : 0}px) -12%)`;
    out.push(s);
  }
  el.classList.add('sliced');
  el.append(...out);
  el._slices = out;
  return out;
}

/**
 * NEW HELPER (§4.2): swap a flattened LCP still for the live layers it was made from, invisibly.
 * `still`: the <img> in the server HTML. `layers`: <img>s in the same box carrying data-src / data-srcset (not fetched
 * until now). Waits for every layer's decode(); once the still has been on screen for `minShow` ms, shows the layers
 * and hides the still in one requestAnimationFrame. Resolves true on swap; false (still kept) if a layer fails or
 * `timeout` passes. Reduced motion: resolves false at once and fetches nothing.
 */
export function liveLayers(still, layers, { minShow = 300, timeout = 2500 } = {}) {
  if (!still || !layers?.length || prefersReduced()) return Promise.resolve(false);
  let shownAt = 0;
  const stillReady = (still.complete && still.naturalWidth ? Promise.resolve() : still.decode().catch(() => {}))
    .then(() => new Promise((r) => requestAnimationFrame(() => { shownAt = performance.now(); r(); })));
  for (const l of layers) {
    if (l.dataset.sizes) l.sizes = l.dataset.sizes;
    if (l.dataset.srcset) l.srcset = l.dataset.srcset;
    if (l.dataset.src) l.src = l.dataset.src;
  }
  const decoded = Promise.all(layers.map((l) => l.decode())).then(() => true, () => false);
  const late = new Promise((r) => setTimeout(() => r(false), timeout));
  return Promise.race([decoded, late]).then(async (ok) => {
    if (!ok) return false;
    await stillReady;
    const wait = Math.max(0, minShow - (performance.now() - shownAt));
    if (wait) await new Promise((r) => setTimeout(r, wait));
    await new Promise((r) => requestAnimationFrame(r));
    for (const l of layers) l.style.visibility = 'visible';
    still.style.visibility = 'hidden';
    return true;
  });
}

/**
 * Header that hides on scroll down and shows on scroll up. Toggles .is-hidden / .is-scrolled, writing only when the
 * state changes. Reduced motion: the header still hides/shows, CSS makes it instant.
 */
export function hideOnScroll(el, { offset = 120, tolerance = 6 } = {}) {
  let last = scrollY, hidden = null, scrolled = null, raf = 0;
  const run = () => {
    raf = 0;
    const y = Math.max(0, scrollY);
    const s = y > 8;
    if (s !== scrolled) { scrolled = s; el.classList.toggle('is-scrolled', s); }
    if (el.matches(':focus-within') || document.documentElement.classList.contains('dialog-open')) { last = y; return; }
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
 * element is ≥ `threshold` in view, pause it off-screen, replay on re-entry, tap to replay (optional).
 * `build()` returns a gsap timeline. Reduced motion: jumps to the finished frame and never plays.
 */
export function playInView(el, build, { threshold = 0.5, replay = false, tapToReplay = false } = {}) {
  const tl = build().pause(0);
  if (prefersReduced()) { tl.progress(1); return () => tl.kill(); }
  let seen = false;
  const io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { if (!seen || replay) tl.restart(); else if (tl.progress() < 1) tl.resume(); seen = true; }
    else if (tl.isActive()) tl.pause();
  }, { threshold });
  io.observe(el);
  const tap = () => tl.restart();
  if (tapToReplay) el.addEventListener('click', tap);
  return () => { io.disconnect(); el.removeEventListener('click', tap); tl.kill(); };
}
