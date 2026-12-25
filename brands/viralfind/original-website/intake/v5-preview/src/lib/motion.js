// Motion helpers for this one page, on CSS and the Web Animations API. The engine's starter version loads GSAP,
// ScrollTrigger, Flip and Lenis (about 160 KB of script); this page needs a reveal, a row swap and a scroll, so it
// carries none of them. Same names as the starter, so a section can move between projects.
const rmq = matchMedia('(prefers-reduced-motion: reduce)');
export const prefersReduced = () => rmq.matches;

export function smoothScrollTo(target, { offset = 0 } = {}) {
  const y = typeof target === 'number' ? target : target.getBoundingClientRect().top + scrollY + offset;
  window.scrollTo({ top: y, behavior: prefersReduced() ? 'auto' : 'smooth' });
}

/** [data-reveal] elements get .is-in once, when they enter. Without motion they are shown at once. */
export function initReveals(root = document) {
  const els = root.querySelectorAll('[data-reveal]');
  if (prefersReduced() || !('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('is-in')); return; }
  document.documentElement.classList.add('motion-ok');
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  els.forEach((el) => io.observe(el));
}

/** Runs `mutate` (a reorder), then slides each item from its old place to its new one. */
export function flipReflow(items, mutate, { duration = 0.6 } = {}) {
  if (prefersReduced()) { mutate(); return; }
  const before = new Map([...items].map((el) => [el, el.getBoundingClientRect().top]));
  mutate();
  before.forEach((top, el) => {
    const dy = top - el.getBoundingClientRect().top;
    if (dy) el.animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }], { duration: duration * 1000, easing: 'cubic-bezier(.16, 1, .3, 1)' });
  });
}

/** The charcoal grid lines up across sections: shift each ground by its page offset. */
export function alignGrid(root = document) {
  const run = () => root.querySelectorAll('[data-ground="stage"] .ground').forEach((g) => {
    const top = g.parentElement.getBoundingClientRect().top + scrollY;
    g.style.setProperty('--grid-y', `${-(Math.round(top) % 48)}px`);
  });
  run();
  addEventListener('resize', run, { passive: true });
  addEventListener('load', run, { once: true });
}

/**
 * Scroll-linked progress without pinning: calls fn(p) with p from 0 to 1 as `el`'s top travels from `from` to `to`
 * (fractions of the viewport height). Only runs while the element is near the screen. Reduced motion: fn(1) once.
 */
export function onScrollProgress(el, { from = 1, to = 0.3 } = {}, fn) {
  if (prefersReduced()) { fn(1); return () => {}; }
  let on = false, raf = 0, last = -1;
  const tick = () => {
    raf = 0;
    const r = el.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (from - r.top / innerHeight) / (from - to)));
    if (p !== last) { last = p; fn(p); }
  };
  const queue = () => { if (on && !raf) raf = requestAnimationFrame(tick); };
  const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; queue(); }, { rootMargin: '20% 0px 20% 0px' });
  io.observe(el);
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue, { passive: true });
  queue();
  return () => { io.disconnect(); removeEventListener('scroll', queue); removeEventListener('resize', queue); };
}

/** Runs fn once when el is `threshold` in view. Reduced motion: fn() at once. */
export function onceInView(el, fn, threshold = 0.5, rootMargin = '0px') {
  if (prefersReduced() || !('IntersectionObserver' in window)) { fn(); return; }
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); fn(); } }, { threshold, rootMargin });
  io.observe(el);
}
