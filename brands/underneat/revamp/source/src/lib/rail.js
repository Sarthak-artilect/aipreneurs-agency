// Prev/next arrow buttons for product rails on >=768 px (DESIGN-DIRECTION §3: phones keep the plain scroll-snap rail;
// the arrows are hidden below 768 px in components.css). Real <button>s with aria-labels and aria-controls, so they
// work with keyboard and screen readers; disabled at either end of the rail.
// Shopify port: snippets/rail-arrows.liquid + assets/rail.js.
import { prefersReduced } from './motion.js';

/** Markup for the two buttons. `label` names the rail ("9 AM picks"); `controls` is the rail's id. */
export const railArrows = (label, controls) => `
<div class="rail-nav" role="group" aria-label="Scroll ${label}">
  <button class="rail-nav__btn" type="button" data-rail-prev aria-controls="${controls}" aria-label="Previous products in ${label}"><span aria-hidden="true">←</span></button>
  <button class="rail-nav__btn" type="button" data-rail-next aria-controls="${controls}" aria-label="Next products in ${label}"><span aria-hidden="true">→</span></button>
</div>`;

/** Wire a .rail-nav inside `root`. `getRail` returns the current rail element (rails can be re-rendered). */
export function mountRailArrows(root, getRail) {
  const prev = root.querySelector('[data-rail-prev]');
  const next = root.querySelector('[data-rail-next]');
  if (!prev || !next) return () => {};
  let bound = null;
  const update = () => {
    const r = getRail();
    if (!r) return;
    const max = r.scrollWidth - r.clientWidth - 2;
    const had = document.activeElement;
    prev.disabled = r.scrollLeft <= 2;
    next.disabled = r.scrollLeft >= max;
    // Keep keyboard focus on the control when the pressed button disables at the end of the rail.
    if (had === next && next.disabled && !prev.disabled) prev.focus();
    if (had === prev && prev.disabled && !next.disabled) next.focus();
  };
  const bind = () => {
    const r = getRail();
    if (r === bound) return update();
    bound?.removeEventListener('scroll', onScroll);
    bound = r;
    r?.addEventListener('scroll', onScroll, { passive: true });
    update();
  };
  let raf = 0;
  function onScroll() { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); }
  const go = (dir) => {
    const r = getRail();
    if (!r) return;
    const card = r.firstElementChild;
    const gap = parseFloat(getComputedStyle(r).columnGap) || 0;
    const step = card ? card.getBoundingClientRect().width + gap : r.clientWidth * 0.8;
    const per = Math.max(1, Math.floor((r.clientWidth + gap) / step));
    r.scrollBy({ left: dir * step * per, behavior: prefersReduced() ? 'auto' : 'smooth' });
  };
  prev.addEventListener('click', () => go(-1));
  next.addEventListener('click', () => go(1));
  addEventListener('resize', update, { passive: true });
  bind();
  return bind; // call again after the rail is re-rendered
}
