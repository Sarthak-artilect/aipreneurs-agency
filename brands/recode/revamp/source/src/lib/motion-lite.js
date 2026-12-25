// Motion without GSAP (DESIGN-DIRECTION §3 "Load order": collection and product ship no GSAP on load).
// Every helper here renders the END state under prefers-reduced-motion. lib/motion.js re-exports all of it,
// so home sections can import from either file. Shopify port: assets/motion-lite.js.

const rmq = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: true };
export const prefersReduced = () => rmq.matches;
/** Save-Data: skip optional preloads (the six extra crayon cut-outs). */
export const saveData = () => !!(typeof navigator !== 'undefined' && navigator.connection?.saveData);
export const isPhone = () => matchMedia('(max-width: 767px)').matches;

/* ---------- Scroll lock + smooth scroll (Lenis-aware: lib/motion.js registers it on window.__lenis) ---------- */
export const stopScroll = () => (window.__lenis ? window.__lenis.stop() : document.documentElement.style.setProperty('overflow', 'hidden'));
export const startScroll = () => (window.__lenis ? window.__lenis.start() : document.documentElement.style.removeProperty('overflow'));
export function smoothScrollTo(target, opts = {}) {
  if (window.__lenis) return window.__lenis.scrollTo(target, opts);
  const y = typeof target === 'number' ? target : target.getBoundingClientRect().top + scrollY + (opts.offset || 0);
  window.scrollTo({ top: y, behavior: prefersReduced() ? 'auto' : 'smooth' });
}

/* ---------- drawStroke (NEW HELPER, §3): CSS-only SVG stroke draw ---------- */
/**
 * Sets pathLength="1" + stroke-dasharray: 1 on every <path> in `target` (an element, a selector or a list), then
 * transitions stroke-dashoffset from `from` to `to` on --ease-swipe. 0 = fully drawn, 1 = hidden.
 * `restart` redraws from `from` even if the path is already drawn (PDP shade change). Resolves when done.
 * Reduced motion: jumps to `to` and resolves at once.
 */
export function drawStroke(target, { duration = 600, delay = 0, from = 1, to = 0, restart = false, ease = 'var(--ease-swipe)' } = {}) {
  const roots = typeof target === 'string' ? [...document.querySelectorAll(target)] : target instanceof Element ? [target] : [...(target || [])];
  const paths = roots.flatMap((r) => (r.matches?.('path') ? [r] : [...r.querySelectorAll('path')]));
  if (!paths.length) return Promise.resolve();
  for (const p of paths) {
    p.setAttribute('pathLength', '1');
    p.style.strokeDasharray = '1';
  }
  if (prefersReduced()) {
    for (const p of paths) { p.style.transition = 'none'; p.style.strokeDashoffset = String(to); }
    return Promise.resolve();
  }
  for (const p of paths) {
    const cur = p.style.strokeDashoffset;
    if (restart || cur === '') { p.style.transition = 'none'; p.style.strokeDashoffset = String(from); }
  }
  // Commit the start frame, then transition (one forced style read for the whole batch).
  void paths[0].getBoundingClientRect();
  return new Promise((resolve) => {
    requestAnimationFrame(() => {
      for (const p of paths) {
        p.style.transition = `stroke-dashoffset ${duration}ms ${ease} ${delay}ms`;
        p.style.strokeDashoffset = String(to);
      }
      setTimeout(resolve, duration + delay + 20);
    });
  });
}

/* ---------- playStrokesInView: the GSAP-free playInView for drawStroke sequences ----------
   The paths render DRAWN in the HTML (no-JS, reduced motion and any element already scrolled past stay whole). While
   the group is still below the fold they are hidden; when it is >= `threshold` in view they draw once, in order,
   `stagger` ms apart, each over `duration` ms on --ease-swipe. Same on phone and desktop (mobile parity). */
export function playStrokesInView(el, paths, { duration = 500, stagger = 80, threshold = 0.35 } = {}) {
  const list = [...(paths || [])];
  if (!el || !list.length || prefersReduced() || !('IntersectionObserver' in window)) return () => {};
  const r = el.getBoundingClientRect();
  if (r.bottom < 0) return () => {}; // already scrolled past: leave it drawn
  for (const p of list) {
    p.setAttribute('pathLength', '1');
    p.style.transition = 'none'; p.style.strokeDasharray = '1'; p.style.strokeDashoffset = '1';
  }
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    list.forEach((p, i) => drawStroke(p, { duration, delay: i * stagger }));
  }, { threshold });
  io.observe(el);
  return () => io.disconnect();
}

/* ---------- Reveals: [data-reveal] (CSS in base.css), staggered inside [data-reveal-group] ----------
   Variants: data-reveal="fill" (Moods / brand band: shade fill clips in, threshold 0.5),
             data-reveal="draw" (an inline swipe SVG draws with drawStroke when ≥ 50 % in view). */
let io, ioHalf;
export function initReveals(root = document) {
  const all = [...root.querySelectorAll('[data-reveal]:not(.is-in)')];
  const draws = all.filter((el) => el.dataset.reveal === 'draw');
  if (prefersReduced() || !('IntersectionObserver' in window)) {
    all.forEach((el) => el.classList.add('is-in'));
    draws.forEach((el) => drawStroke(el, { to: 0 }));
    return;
  }
  document.documentElement.classList.add('motion-ok');
  io ??= new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  ioHalf ??= new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('is-in');
      if (e.target.dataset.reveal === 'draw') drawStroke(e.target, { duration: Number(e.target.dataset.drawMs) || 600 });
      ioHalf.unobserve(e.target);
    }
  }, { threshold: 0.5 });
  root.querySelectorAll('[data-reveal-group]').forEach((g) => {
    const step = Number(g.dataset.revealGroup) || 90;
    g.querySelectorAll('[data-reveal]:not([data-reveal="draw"])').forEach((el, i) => el.style.setProperty('--reveal-delay', `${i * step}ms`));
  });
  for (const el of all) {
    if (el.dataset.reveal === 'draw') {
      el.querySelectorAll('path').forEach((p) => { p.setAttribute('pathLength', '1'); p.style.strokeDasharray = '1'; p.style.strokeDashoffset = '1'; });
      ioHalf.observe(el);
    } else if (el.dataset.reveal === 'fill') ioHalf.observe(el);
    else io.observe(el);
  }
}

/**
 * Header that hides on scroll down and shows on scroll up. Toggles .is-hidden / .is-scrolled on `el` and mirrors
 * `nav-hidden` on <html> (the phone tab bar and the sticky bar read it). Writes only when a state changes.
 */
export function hideOnScroll(el, { offset = 120, tolerance = 6 } = {}) {
  const html = document.documentElement;
  let last = scrollY, hidden = null, scrolled = null, raf = 0;
  const run = () => {
    raf = 0;
    const y = Math.max(0, scrollY);
    const s = y > 8;
    if (s !== scrolled) { scrolled = s; el.classList.toggle('is-scrolled', s); }
    if (el.matches(':focus-within') || html.classList.contains('dialog-open')) { last = y; return; }
    if (Math.abs(y - last) < tolerance) return;
    const h = y > last && y > offset;
    last = y;
    if (h !== hidden) { hidden = h; el.classList.toggle('is-hidden', h); html.classList.toggle('nav-hidden', h); }
  };
  const onScroll = () => { raf ||= requestAnimationFrame(run); };
  addEventListener('scroll', onScroll, { passive: true });
  run();
  return () => removeEventListener('scroll', onScroll);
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

/** Set the live shade on a root (CSS @property --shade transitions it on --t-base). */
export function setShade(root, color) {
  if (!root || !color) return;
  if (root.style.getPropertyValue('--shade') !== color) root.style.setProperty('--shade', color);
}
