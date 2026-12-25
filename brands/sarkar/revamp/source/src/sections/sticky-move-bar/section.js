// Shopify port: snippets/sticky-atc.liquid inside sections/main-product.liquid (same product form, mirrored state).
// DESIGN-DIRECTION §4.8 / §5 Product #9. Pattern: Underneat `pdp-bagbar`. Phones (< 768 px) only: "Orion · ₹1,199 with ₹1,499 struck ·
// Add to Cart" slides up only once the main Add to Cart has scrolled past (above the viewport), never on the first
// screen, and steps aside while the piece switch or the footer is on screen, so it never covers the piece switch. Price from products.json via formatPrice (live,
// compare-at struck). Reduced motion: appears without a slide. No JS: no bar (the main ATC remains).
import './section.css';
import { escapeHtml, formatPrice, priceOf } from '../../lib/data.js';
import { PIECES } from '../../lib/pieces.js';
import { addToBag } from '../../lib/ui.js';

export function render({ piece = 'orion' } = {}) {
  const p = PIECES[piece];
  const { price, compareAt } = priceOf(p.product);
  return `<div class="smb" data-square="dark" data-piece="${piece}" aria-hidden="true" inert>
  <div class="smb__in">
    <p class="smb__id"><span class="pdot" aria-hidden="true"></span><span class="smb__nm">${escapeHtml(p.name)}</span><span class="smb__sep" aria-hidden="true">·</span><span class="smb__pr">${formatPrice(price)}${compareAt ? ` <s><span class="visually-hidden">Regular price</span>${formatPrice(compareAt)}</s>` : ''}</span></p>
    <button class="btn btn--piece smb__atc" type="button" data-atc="${escapeHtml(p.title)}">Add to Cart<span class="visually-hidden">: ${escapeHtml(p.title)}</span></button>
  </div>
</div>`;
}

export function mount(el) {
  if (!('IntersectionObserver' in window)) return;
  const buy = document.querySelector('#pdp-buy');
  const atc = buy?.querySelector('[data-pdp-atc]');
  if (!atc) return;
  document.body.append(el); // fixed layer: keep it out of <main>'s section flow (and its delegated ATC)
  el.querySelector('[data-atc]').addEventListener('click', (e) => addToBag(e.currentTarget.dataset.atc));
  const mq = matchMedia('(max-width: 767px)');
  let pastAtc = false;
  let blockOn = false;
  let footerOn = false;
  const sync = () => {
    const show = mq.matches && pastAtc && !blockOn && !footerOn;
    el.classList.toggle('is-on', show);
    el.toggleAttribute('inert', !show);
    el.setAttribute('aria-hidden', String(!show));
    document.documentElement.classList.toggle('smb-on', show);
  };
  // Shown only after the main ATC has scrolled past (off screen AND above the viewport), so never on the first screen
  // (where the ATC is still below); hidden while the main ATC or the piece switch is on screen.
  new IntersectionObserver(([e]) => { pastAtc = !e.isIntersecting && e.boundingClientRect.top < 0; sync(); }).observe(atc);
  const sw = buy.querySelector('.pdp__switch') || buy;
  new IntersectionObserver(([e]) => { blockOn = e.isIntersecting; sync(); }, { threshold: 0.05 }).observe(sw);
  const watchFooter = () => {
    const f = document.querySelector('#footer-root > *');
    if (f) new IntersectionObserver(([e]) => { footerOn = e.isIntersecting; sync(); }).observe(f);
  };
  // The footer mounts after the page sections.
  requestAnimationFrame(watchFooter);
  mq.addEventListener('change', sync);
}
