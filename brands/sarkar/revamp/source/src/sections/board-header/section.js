// Shopify port: sections/main-collection-banner.liquid (+ assets/board-header.js). Markup: ./markup.js (prerendered).
// DESIGN-DIRECTION §5 Collection #2, sell-plan pass: the header is a compact strip; the only script is the jump chips
// (smooth scroll clear of the sticky header and the filter bar). The opening move now plays inside Make a Move.
import { render, ssrId } from './markup.js';
import { smoothScrollTo, prefersReduced } from '../../lib/motion.js';

export { render, ssrId };

export function mount(el) {
  el.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-jump]');
    if (!a) return;
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const underBar = !!target.closest('.shelf');
    const offset = -(document.querySelector('.hdr')?.offsetHeight || 0) - (underBar ? document.querySelector('.fbar')?.offsetHeight || 0 : 0) + 1;
    smoothScrollTo(target, { offset, duration: prefersReduced() ? 0 : 1.1 });
    history.replaceState(null, '', a.getAttribute('href'));
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  });
}
