// Shopify port: sections/product-rail.liquid (collection setting: best-sellers; first products pinned by a product list).
// Home #5 (DESIGN-DIRECTION §5; CRO-SPEC H4): the store's own "Best-Sellers" label and collection (95 in stock), the home
// page's own order first (home.md): Spice Box With Spoon In Sheesham Wood (67 reviews), Gayatri Mantra Terracotta Wall
// Hanging (8), 8 Terracotta Warli Handpainted Pots (9), 35.6 cm Pyramid Table Lamp (36), 'Old Martaban' jar set, then
// in-stock members in the collection's order. Stall cards with quick add; "Shop all 95". No badge: the title is the label.
// Motion: the rail fades up once as it enters (cards further along a rail never wait for their own reveal while the
// visitor swipes); arrows from 768 px; a scroll-snap rail on phones (1.6 cards per view).
import { collectionPath, productsIn, getProduct, cardItem, inStockCount, fmtCount } from '../../lib/data.js';
import { HOME_BEST_FIRST, HOME_BEST_COUNT } from '../../lib/curation.js';
import { stallCard } from '../../lib/components/stall-card.js';
import { moreLink } from '../../lib/components/more-link.js';
import { railArrows, mountRailArrows } from '../../lib/rail.js';
import { preloadNear } from '../../lib/motion.js';

export function render() {
  const first = HOME_BEST_FIRST.map(getProduct).filter((p) => p?.available);
  const rest = productsIn('best-sellers').filter((p) => !HOME_BEST_FIRST.includes(p.handle));
  const list = [...first, ...rest].slice(0, HOME_BEST_COUNT).map(cardItem);
  const n = fmtCount(inStockCount('best-sellers'));
  return `<section class="bs section" data-section="best-sellers" aria-labelledby="bs-h">
  <div class="container">
    <div class="shead" data-reveal>
      <p class="t-eyebrow">The store's own Best-Sellers collection</p>
      <div class="shead__row">
        <h2 id="bs-h">Best-Sellers</h2>
        <div class="shead__tools">${moreLink({ live: collectionPath('best-sellers'), label: `Shop all ${n}`, track: 'home_best_all' })}${railArrows('Best-Sellers', 'bs-rail')}</div>
      </div>
    </div>
  </div>
  <ul class="rail rail--page" id="bs-rail" role="list" data-reveal>${list.map((c) => stallCard(c, { track: 'home_card_add' })).join('')}</ul>
</section>`;
}

export function mount(el) {
  preloadNear(el);
  mountRailArrows(el, () => el.querySelector('#bs-rail'));
}
