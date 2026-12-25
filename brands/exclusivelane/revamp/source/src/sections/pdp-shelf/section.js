// Shopify port: sections/product-recommendations-curated.liquid (product-list setting; or the Search & Discovery
// "complementary products" for each product).
// Product #9 (DESIGN-DIRECTION §5; CRO-SPEC P17): "Next on the shelf": 'Twelve Blends' (38 reviews), Hand Engraved
// Rectangular (32), Hand Engraved Square (₹999), Spice Box With Container & Spoon (2), then in-stock jars and oil
// bottles from the shelves beside the spice boxes (lib/pdp.js SHELF). The one stall card of every grid and rail
// (lib/components/stall-card.js): tags and spec lines from lib/catalog.js (materialWord, curation TAG / SPEC), so they
// match home and collection; real review counts only; quick add (pdp_pairs_add). Their pages are on the live site, so
// each card carries the "↗" on its photo before the tap (mark). "Shop all 20 spice boxes" goes to the built collection.
// Motion: the rail fades up once in view (§4.9); arrows from 768 px; a scroll-snap rail on phones.
import { getProduct, cardItem, collectionPath, inStockCount, fmtCount } from '../../lib/data.js';
import { SHELF } from '../../lib/pdp.js';
import { stallCard } from '../../lib/components/stall-card.js';
import { moreLink } from '../../lib/components/more-link.js';
import { railArrows, mountRailArrows } from '../../lib/rail.js';
import { preloadNear } from '../../lib/motion.js';

export function render() {
  const list = SHELF.map(getProduct).filter((p) => p?.available).map((p) => cardItem(p));
  const n = fmtCount(inStockCount('spice-boxes'));
  return `<section class="psh section" data-section="pdp-shelf" aria-labelledby="psh-h">
  <div class="container">
    <div class="shead" data-reveal>
      <p class="t-eyebrow">Next on the shelf</p>
      <div class="shead__row">
        <h2 id="psh-h">More for the spice shelf</h2>
        <div class="shead__tools">${moreLink({ live: collectionPath('spice-boxes'), label: `Shop all ${n} spice boxes`, track: 'pdp_shelf_all' })}${railArrows('Next on the shelf', 'psh-rail')}</div>
      </div>
    </div>
  </div>
  <ul class="rail rail--page" id="psh-rail" role="list" data-reveal>${list.map((c) => stallCard(c, { track: 'pdp_pairs_add', mark: true })).join('')}</ul>
</section>`;
}

export function mount(el) {
  preloadNear(el);
  mountRailArrows(el, () => el.querySelector('#psh-rail'));
}
