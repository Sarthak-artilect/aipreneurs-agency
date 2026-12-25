// Shopify port: sections/main-product.liquid (+ assets/product-form.js). Markup: ./markup.js (prerendered).
// DESIGN-DIRECTION §5 Product #2. Phone: gallery is a scroll-snap rail with a counter and progress track, then the
// buy panel. Desktop: gallery grid on the left, sticky buy box on the right (audit P-7). The first image carries
// view-transition-name: carry (CSS), the landing partner of The Piece Travels (§4.6).
// Bag is preview-only (lib/ui addToBag).
// section.css is linked from the page HTML <head> only (inlined there at build, vite.config.js), like the home hero.
import { render, ssrId } from './markup.js';
import { addToBag } from '../../lib/ui.js';

export { render, ssrId };

export function mount(el) {
  // Gallery counter + track (phones; the rail is a grid on desktop, where they are hidden).
  const rail = el.querySelector('.pdp__rail');
  const count = el.querySelector('[data-count]');
  const track = el.querySelector('[data-track]');
  const slides = [...rail.children];
  let raf = 0;
  const update = () => {
    const w = rail.clientWidth || 1;
    const i = Math.min(slides.length - 1, Math.max(0, Math.round(rail.scrollLeft / w)));
    count.textContent = String(i + 1).padStart(2, '0');
    track.style.setProperty('--i', i);
  };
  rail.addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); }, { passive: true });
  rail.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    if (rail.scrollWidth <= rail.clientWidth) return;
    e.preventDefault();
    rail.scrollBy({ left: (e.key === 'ArrowRight' ? 1 : -1) * rail.clientWidth });
  });

  // Quantity stepper (1–10) and Add to Cart.
  const form = el.querySelector('[data-pdp-form]');
  const qn = form.querySelector('.pdp__qn');
  const clamp = (v) => Math.min(10, Math.max(1, Math.round(Number(v) || 1)));
  form.addEventListener('click', (e) => {
    const b = e.target.closest('[data-q]');
    if (b) qn.value = clamp(Number(qn.value) + Number(b.dataset.q));
  });
  qn.addEventListener('change', () => { qn.value = clamp(qn.value); });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const n = clamp(qn.value);
    const title = form.querySelector('[data-pdp-atc]').dataset.title;
    for (let i = 0; i < n; i++) addToBag(n > 1 ? `${n} × ${title}` : title);
  });
}
