// Shopify port: sections/product-recommendations-curated.liquid (two product-list settings: wear_with, alternatives).
// Product §5 row 8. Wear it with: adhesive-nipple-covers, reusable-lift-nipple-cover-bunny-ups, justified by the FAQ
// line "you don’t need to wear a bra inside, just nipple covers" (source/content/products__strapless-butt-lifting-bodysuit.md).
// Other cuts: strapless-brief-bodysuit, backless-butt-lifting-bodysuit (DESIGN-DIRECTION §5). Card data from
// lib/card.js (names, prices, verbatim ratings only where source/ has one).
// Motion: phone scroll-snap rail; cards fade up as a group.
import { productCard } from '../../lib/card.js';
import { escapeHtml } from '../../lib/data.js';

const WEAR_WITH = ['adhesive-nipple-covers', 'reusable-lift-nipple-cover-bunny-ups'];
const OTHER = ['strapless-brief-bodysuit', 'backless-butt-lifting-bodysuit'];
const FAQ_LINE = 'you don’t need to wear a bra inside, just nipple covers.';

const item = (h, label) => `<div class="ppair__item"><p class="ppair__label t-count">${escapeHtml(label)}</p>${productCard(h, { reveal: false })}</div>`;

export function render() {
  return `
<section class="ppair section" data-scheme="evening" aria-labelledby="ppair-h">
  <div class="container">
    <header class="section-head ppair__head" data-reveal>
      <p class="t-eyebrow">Wear it with</p>
      <h2 class="t-h2" id="ppair-h">No bra needed underneath</h2>
      <p class="ppair__quote"><span class="brand-says">${escapeHtml(FAQ_LINE)}</span> <span class="t-cite">From the product FAQ</span></p>
    </header>
    <div class="rail ppair__rail" data-reveal>
      ${WEAR_WITH.map((h) => item(h, 'Wear with')).join('')}
      ${OTHER.map((h) => item(h, 'Another cut')).join('')}
    </div>
  </div>
</section>`;
}
