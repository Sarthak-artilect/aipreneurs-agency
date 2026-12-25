// Shopify port: sections/product-recommendations.liquid (intent "complementary"; card = snippets/card-product.liquid).
// Product §5 row 7 "Pairs with": the liners and glosses the direction names, from the lipsticks collection: Color Bomb
// Lip Liner Sets (₹999), Made in Germany Matte Lip Liner Smacker (₹299; "Made in Germany" is in its own title), Let Me
// Gloss U (₹149). One card component (lib/card.js, the collection's shelf cards: dots, price, rating slot, quick add),
// names and swatches shared with the collection (collection-shelf/markup.js ITEMS). Phone: native scroll-snap rail;
// ≥ 900 px: four columns. Motion: cards rise in view, 90 ms stagger (initReveals), the same on every device.
// The page ends on a next step: every lipstick (CRO 18).
import './section.css';
import { card, mountCards } from '../../lib/card.js';
import { route, countOf } from '../../lib/data.js';
import { ITEMS, COLLECTION } from '../collection-shelf/markup.js';

const PAIRS = [
  'recode-01-brown-color-bomb-lip-liner-set-of-5-5-x-0-3-g',
  'recode-02-red-color-bomb-lip-liner-set-of-5-5-x-0-3-g-copy',
  'recode-lip-liner-smacker',
  'recode-let-me-gloss-u-glosses-3-ml',
];

export function render() {
  const cards = PAIRS.map((h) => {
    const it = ITEMS.find((x) => x.handle === h) || {};
    return card(h, { name: it.name, sub: it.sub, unit: it.unit || 0, swatches: it.swatches, images: it.images || [0, 1], rating: true, reviews: it.reviews || null, track: 'pdp_pairs_add', cls: 'pairs__card' });
  }).join('');
  const n = countOf(COLLECTION);
  return `<section class="pairs section" aria-labelledby="pairs-h">
  <div class="container">
    <div class="pairs__head">
      <p class="t-label pairs__k">Pairs with</p>
      <h2 class="t-h2" id="pairs-h">Line it. Gloss it.</h2>
    </div>
    <div class="pairs__rail" data-reveal-group="90">${cards}</div>
    <div class="pairs__end">
      <a class="btn btn--solid" href="${route(`/collections/${COLLECTION}`)}" data-track="pdp_end_lips">See all ${n} lipsticks</a>
    </div>
  </div>
</section>`;
}

export function mount() { mountCards(); }
