// Mobile sticky add-to-bag (DESIGN-DIRECTION §4.8). UI only. Shopify port: part of main-product (sticky buy bar).
// It steps aside while any part of the main Add to bag button is on screen, and over the footer.
// Adding submits the main buy form, so the chosen option and quantity are the ones the shopper set above.
import { getProduct, productImages, priceLabel, escapeHtml, skyOf, skyName, variantsOf, formatPrice } from '../../lib/data.js';
import { addToBag } from '../../lib/ui.js';

export function render({ handle = 'medusa' } = {}) {
  const p = getProduct(handle);
  if (!p?.available) return '<div hidden></div>';
  const im = (p.handle === 'medusa' && productImages(p)[3]) || productImages(p)[0];
  const vs = variantsOf(p);
  const first = vs.find((v) => v.available) || vs[0];
  const price = vs.length > 1 && first ? formatPrice(first.price) : priceLabel(p);
  return `
<aside class="satc" aria-label="Quick add ${escapeHtml(p.title)}" data-satc inert>
  <div class="satc__inner">
    <span class="satc__thumb"><img src="${im.src}" width="${im.width}" height="${im.height}" alt="" loading="lazy" decoding="async"></span>
    <span class="satc__meta">
      <span class="satc__name">${escapeHtml(p.title)}</span>
      <span class="satc__price mono"><span data-satc-price>${price}</span>${skyOf(p) ? ` · ${skyName(skyOf(p))}` : ''}</span>
    </span>
    <button class="btn btn--solid satc__add" type="button" data-satc-add aria-label="Add ${escapeHtml(p.title)} to bag, ${price}">Add to bag</button>
  </div>
</aside>`;
}

export function mount(el, { handle = 'medusa' } = {}) {
  if (!el.matches('[data-satc]')) return;
  const p = getProduct(handle);
  const btn = el.querySelector('[data-satc-add]');
  btn.addEventListener('click', () => {
    const form = document.querySelector('[data-buy]');
    if (form?.requestSubmit) form.requestSubmit(); else addToBag(p.handle);
  });
  addEventListener('pdp:variant', (e) => {
    if (e.detail?.handle !== p.handle) return;
    el.querySelector('[data-satc-price]').textContent = e.detail.price;
    btn.setAttribute('aria-label', `Add ${p.title} to bag, ${e.detail.price}`);
  });
  // Rect checks on scroll (rAF-throttled): shown whenever the main Add to bag button is off screen (below on
  // load, or above once passed), hidden while the footer is on screen so it never covers contact details.
  let raf = 0, on = null;
  const sync = () => {
    raf = 0;
    const main = document.querySelector('[data-add-main]');
    const footer = document.querySelector('#footer-root');
    if (!main) return;
    const r = main.getBoundingClientRect();
    // Any part of the main button on screen counts: the bar must never sit half over it.
    const mainVisible = r.bottom > 0 && r.top < innerHeight;
    const next = !mainVisible && !(footer && footer.getBoundingClientRect().top < innerHeight - 40);
    if (next === on) return;
    on = next;
    el.classList.toggle('is-on', on);
    el.inert = !on;
  };
  const queue = () => { if (!raf) raf = requestAnimationFrame(sync); };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  queue();
}
