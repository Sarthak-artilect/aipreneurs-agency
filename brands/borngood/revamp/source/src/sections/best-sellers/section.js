// Shopify port: sections/product-rail.liquid (collection picker = "bestsellers", heading, subheading, limit).
// Home §5 row 5 (CRO-SPEC H4). "Best Sellers" is the store's own collection label (collections.json `bestsellers`);
// the line under it is the live home page's own ("Meet our most loved plant-based cleaners", content/home.md).
// Every in-stock product of that collection once, as store cards (lib/components/store-card.js) with 48 px quick add.
// Phones: native scroll-snap rail; 768 px +: the same rail with prev/next buttons (lib/rail.js). Cards reveal on entry.
import { escapeHtml, linkAttrs } from '../../lib/data.js';
import { roomProducts, cardItem } from '../../lib/curation.js';
import { storeCard } from '../../lib/components/store-card.js';
import { railArrows, mountRailArrows } from '../../lib/rail.js';

export function render() {
  // The rail opens on the hero's product and pack (Fragrance Liquid Laundry Detergent, Brazilian Rosewood 1 L), then the collection's own order.
  const LEAD = 'fragrance-detergents';
  const rest = roomProducts('bestsellers').filter((p) => p.handle !== LEAD).map((p) => cardItem(p));
  const cards = [cardItem(LEAD, { pack: 'Brazilian Rosewood / 1 L Bottle' }), ...rest].filter(Boolean); // lead pack = the one its photo (BR_1L_Bottle) shows
  return `<section class="bs section" aria-labelledby="bs-h">
  <div class="container bs__head">
    <div data-reveal>
      <h2 class="t-h2" id="bs-h">best sellers</h2>
      <p class="bs__lede">Meet our most loved plant-based cleaners</p>
    </div>
    <div class="bs__tools">
      ${railArrows('best sellers', 'bs-rail')}
      <a class="btn btn--ghost bs__all" ${linkAttrs('/collections/bestsellers')} data-track="home_rail_all">shop all best sellers (${cards.length})</a>
    </div>
  </div>
  <ul class="bs__rail" id="bs-rail" role="list" data-reveal-group="70">${cards.map((c) => storeCard(c, { track: 'home_card_add' })).join('')}</ul>
</section>`;
}

export function mount(el) {
  mountRailArrows(el, () => el.querySelector('#bs-rail'));
}
