// Shopify port: sections/related-products.liquid (product_list setting of 4; the savings line is computed in Liquid
// from the bundle's price and its parts' prices). Platform port: PRODUCT_CARD_GRID.
// Pairs with + bundle savings (DESIGN-DIRECTION §5 product row 11; V2-PLAN §3 "Cross-sell / bundles", §5 Product).
// Four store cards (lib/components/store-card.js, the W0 bundle tiles): Metal Shaker (White) (products.json: ₹699,
// ★3.0 (31) verbatim), the 1 kg + shaker and 500 g + shaker combos and the 2 kg pack (names, prices and stars exactly
// as their /shop/all cards; cards carry no review count). The savings line under a bundle is arithmetic on listed
// prices only: combo price vs the listed prices of its parts (₹3,899 + ₹699 = ₹4,598 → "₹200 less than separate");
// the 2 kg pack vs two 1 kg packs. "+" adds to the preview bag (lib/ui.js) and fires `pdp_pairs_add` (lib/track.js).
import { getProduct, formatPrice } from '../../lib/data.js';
import { shopAll } from '../../lib/catalogue.js';
import { storeCard, cardItem } from '../../lib/components/store-card.js';
import { pressStamps } from '../../lib/components/stamp.js';
import { pdpHead } from '../../lib/pdp-ui.js';
import { preloadNear } from '../../lib/motion.js';

const PICKS = ['metal-shaker', 'whey-cocoa-shaker-combo', 'whey-cocoa-500g-shaker-combo', 'whey-protein-3'];
/** The listed parts of each bundle (handles), for the savings arithmetic. */
const PARTS = {
  'whey-cocoa-shaker-combo': ['whey-protein-2', 'metal-shaker'],
  'whey-cocoa-500g-shaker-combo': ['whey-protein', 'metal-shaker'],
  'whey-protein-3': ['whey-protein-2', 'whey-protein-2'],
};

export function render() {
  const all = shopAll();
  const priceOf = (h) => getProduct(h)?.price_min ?? all.find((x) => x.handle === h)?.price ?? null;
  const cards = PICKS.map((h) => all.find((x) => x.handle === h)).filter(Boolean).map((it) => {
    const c = cardItem(it);
    const parts = PARTS[it.handle];
    if (c && parts && parts.every(priceOf)) {
      const sum = parts.reduce((s, h) => s + priceOf(h), 0), less = sum - it.price;
      c.note = less > 0 ? `${formatPrice(less)} less than ${it.handle === 'whey-protein-3' ? 'two 1 kg packs' : 'separate'}` : `${formatPrice(-less)} more than separate`;
    }
    return c;
  }).filter(Boolean);
  return `
<section class="psec ppairs" aria-labelledby="pairs-h">
  <div class="container">
    ${pdpHead('pairs-h', 'Pairs with', ['Pairs with'], { sub: 'Bundle savings are the difference between the listed combo price and the listed prices of its parts.' })}
    <ul class="cards cards--4 ppairs__grid" role="list" data-reveal-group="80">${cards.map((c) => storeCard(c, { track: 'pdp_pairs_add' })).join('')}</ul>
  </div>
</section>`;
}

export function mount(el) {
  pressStamps(el);
  preloadNear(el);
}
