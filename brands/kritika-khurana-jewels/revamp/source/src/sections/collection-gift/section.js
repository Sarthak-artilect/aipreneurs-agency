// Shopify port: sections/collection-gift-band.liquid (price-cap setting; links to the filtered collection URL).
// Gifting entry on a collection: the signature-box fact (products__medusa.md, Packaging Information) and the
// number of this collection's pieces under ₹3,000, computed from products.json. The button applies the grid's
// "Under ₹3,000" price filter (collection-grid listens for cgrid:filter) and the URL ?price=under-3000 works too.
import { productsIn, brand, formatPrice, needsInput, escapeHtml, getCollection } from '../../lib/data.js';

export const GIFT_CAP = 3000;

export function render({ handle = 'luna', sky = 'luna' } = {}) {
  const col = getCollection(handle);
  const n = productsIn(handle).filter((p) => p.available && p.price_min < GIFT_CAP).length; // sold-out pieces are not gifts on offer
  if (!n) return '<div hidden></div>';
  return `
<section class="cgift" data-sky="${sky}" aria-labelledby="cgift-title">
  <div class="container cgift__in">
    <span class="cgift__glyph" aria-hidden="true"></span>
    <div class="cgift__text">
      <p class="eyebrow">Gifting</p>
      <h2 class="cgift__title" id="cgift-title"><span class="cgift__n">${n}</span> ${escapeHtml(col.title)} pieces under ${formatPrice(GIFT_CAP)}</h2>
      <p class="cgift__box small">${escapeHtml(brand.giftBox)}</p>
      <p class="cgift__note mono">Gift note and wrap ${needsInput('gift note / wrap')}</p>
    </div>
    <a class="btn btn--solid cgift__cta" href="?price=under-3000#cgrid-title" data-gift-filter>Show gifts under ${formatPrice(GIFT_CAP)}</a>
  </div>
</section>`;
}

export function mount(el) {
  el.querySelector('[data-gift-filter]')?.addEventListener('click', (e) => {
    e.preventDefault();
    window.dispatchEvent(new CustomEvent('cgrid:filter', { detail: { price: 'under-3000', scroll: true } }));
  });
}
