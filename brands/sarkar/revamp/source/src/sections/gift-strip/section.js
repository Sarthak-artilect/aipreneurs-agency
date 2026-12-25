// Shopify port: sections/featured-collection.liquid (collection = perfume-gift-sets; limit 2; strip style).
// DESIGN-DIRECTION §5 home #10: Pataka Red Gift Set and Golden Glow Gift Set, ₹1,599 with ₹1,999 struck
// (products.json). Festive sets live in this strip with a --gift-gold edge (§2: gift-set tiles only), never in the
// hero. Two equal 4:5 cards with the solid Add to Cart used elsewhere. Their products.json descriptions are copies of
// the Legacy Set text, so no description is shown. Static.
import './section.css';
import { escapeHtml, getProduct, img, lqipStyle, linkAttrs, priceBlock } from '../../lib/data.js';

const SETS = [
  { handle: 'pataka-red-gift-set', file: 'pataka-red-gift-set-1.webp', alt: 'Pataka Red Gift Set: boxes marked SARKAR with chess-king bottles', pos: '50% 50%' },
  { handle: 'golden-glow-gift-set', file: 'golden-glow-gift-set-1.webp', alt: 'Golden Glow Gift Set: box marked SARKAR with chess-king bottles', pos: '50% 50%' },
];

export function render() {
  const items = SETS.map((s) => ({ ...s, p: getProduct(s.handle) })).filter((s) => s.p);
  if (!items.length) return '';
  return `<section class="gifts" id="gifts" data-square="light" aria-labelledby="gifts-title">
  <div class="gifts__inner container">
    <div class="gifts__head">
      <h2 class="t-h2 gifts__title" id="gifts-title">Gift sets</h2>
      <a class="gifts__all link-underline" ${linkAttrs('/collections/shop-all')}>Shop All <span aria-hidden="true">→</span></a>
    </div>
    <ul class="gifts__list" role="list">
      ${items.map(({ p, file, alt, pos }) => `<li class="gift">
        <a class="gift__media media" ${linkAttrs(`/products/${p.handle}`)}${lqipStyle(file)}><img src="${img(file)}" width="800" height="800" sizes="(min-width: 1024px) 34vw, (min-width: 768px) 46vw, 92vw" alt="${escapeHtml(alt)}" loading="lazy" decoding="async" style="object-position:${pos}"></a>
        <div class="gift__body">
          <h3 class="gift__name"><a ${linkAttrs(`/products/${p.handle}`)}>${escapeHtml(p.title)}</a></h3>
          ${priceBlock(p)}
          <button class="btn btn--solid gift__atc" type="button" data-atc="${escapeHtml(p.title)}">Add to Cart<span class="visually-hidden">: ${escapeHtml(p.title)}</span></button>
        </div>
      </li>`).join('')}
    </ul>
  </div>
</section>`;
}
