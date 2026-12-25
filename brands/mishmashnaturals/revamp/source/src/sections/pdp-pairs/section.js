// Shopify port: sections/product-recommendations.liquid (two blocks: a "pairs with" product list and a collection rail).
// Product 10 · Pairs with + Other kits (DESIGN-DIRECTION §5 Product row 10; CRO P17; §7 "No dead ends": the page ends on
// a next step). The one card component (lib/card.js) everywhere, never this product, never a sold-out item (P-13):
//   - "Pairs with": Natural Radiance (and every kit without a pouch): the Personalized Pouch ₹549, Daily Use Rose Lip Balm
//     ₹299, Kids Face Wash ₹349, and "Add Gift Wrap" ₹50 as an add-on row (it has no card frame of its own);
//     the other products: lib/pdp.js picks from the same line (body care with body care, singles with singles + pouch);
//   - "Other kits" (or "More body care"): the rest of that line, ending on "Compare all kits, block by block →" (the
//     collection's ladder) or "Shop all body care →".
// Phones: snap rails; desktop: rows of four. Motion: the cards' reveal only.
import { escapeHtml, formatPrice, info, addPayload, linkAttrs, categoryPath, img } from '../../lib/data.js';
import { card } from '../../lib/card.js';
import { pdp } from '../../lib/pdp.js';

const SIZES = '(min-width: 1024px) 300px, 62vw';

export function render({ handle }) {
  const m = pdp(handle);
  const wrap = info('gift-wrap-option');
  const next = m.isBody
    ? { href: linkAttrs(categoryPath('body')), label: 'Shop all body care' }
    : { href: linkAttrs('/collections/shop-all#ladder'), label: 'Compare all kits, block by block' };
  return `<section class="ppr section" data-section="pairs" aria-labelledby="ppr-h">
  <div class="container ppr__head"><h2 class="t-h3" id="ppr-h">Pairs with</h2></div>
  <div class="ppr__rail" data-reveal-rail>
    ${m.pairs.map((h) => card(h, { track: 'pdp_pairs_add', sizes: SIZES })).join('\n    ')}
  </div>
  <div class="container">
    <div class="ppr__wrap">
      <img src="${img('cards/gift-wrap-option-1-400.webp')}" width="400" height="400" alt="" loading="lazy" decoding="async">
      <p><strong>${escapeHtml(wrap.name)}</strong> <span class="num">${formatPrice(wrap.price)}</span> <s class="t-strike"><span class="visually-hidden">was </span>${formatPrice(wrap.compare)}</s></p>
      <button class="btn btn--ghost btn--sm" type="button" data-add="${addPayload({ ...wrap, inside: 'Gift wrap', img: 'cards/gift-wrap-option-1' })}" data-track="pdp_giftwrap_add">Add · <span class="num">${formatPrice(wrap.price)}</span></button>
    </div>
  </div>
  ${m.rail.length ? `<div class="container ppr__head ppr__head--2"><h2 class="t-h3" id="ppr-h2">${escapeHtml(m.railLabel)}</h2></div>
  <div class="ppr__rail" data-reveal-rail>
    ${m.rail.slice(0, 8).map((h) => card(h, { track: 'pdp_other_add', sizes: SIZES })).join('\n    ')}
  </div>` : ''}
  <div class="container ppr__end" data-cta-pair>
    <a class="btn btn--solid ppr__next" ${next.href} data-track="pdp_next">${escapeHtml(next.label)} <span aria-hidden="true">→</span></a>
  </div>
</section>`;
}
