// Platform port: PRODUCT_CARD_GRID (same widget, custom card template). Shopify-style: sections/featured-collection.liquid.
// Our Products (DESIGN-DIRECTION §5 home row 4; V2-PLAN §3 "Bestsellers with price, rating + count, quick add"): the 6
// home-grid products in collections.json → home-grid order, each as the V2 store card (lib/components/store-card.js:
// pouch-only cut-out on one baseline, Archivo name, mono variant line, price via formatPrice, ₹/kg from the listed
// price and the pack size, rating verbatim, "+" add → the bag drawer), closed by a "Shop all 14 →" tile in the grid
// W3 r1: right under the trust strip; phones get a swipe rail (two cards and a peek in view, scroll-snap); W3 r2: a
// swipe cue under it (dots + count) and card names that wrap to 2 lines in the rail.
// (W3: all 6 home-grid products, the shaker included; the tile closes the grid as a full-width row).
import { getCollection, countOf, linkAttrs } from '../../lib/data.js';
import { itemOf } from '../../lib/catalogue.js';
import { storeCard, cardItem } from '../../lib/components/store-card.js';
import { pressStamps } from '../../lib/components/stamp.js';

export function render() {
  // The 6 home-grid handles in their own order, each built like a Shop All item (lib/catalogue itemOf; the unflavoured pack here is the with-lecithin 1 kg).
  // W3 r1: the 1 kg cocoa whey (the hero's pouch) leads; the rest keep the home-grid order.
  const handles = getCollection('home-grid')?.product_handles || [];
  const ordered = ['whey-protein-2', ...handles.filter((h) => h !== 'whey-protein-2')].filter((h) => handles.includes(h));
  const list = ordered.map((h, i) => itemOf(h, i)).filter((it) => it.title);
  const n = countOf('shop-all');
  return `
<section class="lcards section" id="products" tabindex="-1" aria-labelledby="products-h">
  <div class="container">
    <header class="lcards__head">
      <p class="t-eyebrow">${list.length} of ${n} products</p>
      <h2 class="lcards__h t-display" id="products-h" data-reveal="widen"><span class="line">Our Products</span></h2>
    </header>
    <ul class="cards cards--3 lcards__grid" role="list" data-reveal-group="80">${list.map((it) => storeCard(cardItem(it), { track: 'home_card_add' })).join('')}<li class="lcards__tile" data-reveal><a class="lcards__all" ${linkAttrs('/shop/all')} data-track="home_shop_all"><span class="lcards__k t-mono">${n} products · pouches, 2 kg packs, bundles, shaker</span><span class="lcards__l">Shop all ${n} <span aria-hidden="true">→</span></span></a></li></ul>
    <p class="lcards__cue t-mono" aria-hidden="true"><span class="lcards__dots">${Array.from({ length: list.length + 1 }, (_, i) => `<i${i ? '' : ' class="is-on"'}></i>`).join('')}</span><span><span data-rail-now>1</span> / ${list.length + 1}</span><span>Swipe <span class="lcards__arr">→</span></span></p>
  </div>
</section>`;
}

// W3 r2 phones: a swipe cue under the rail (dots + "1 / 7"), following the snapped card. Decorative (aria-hidden): every
// card is in the list for keyboard and screen readers. One read per frame on scroll; DOM writes only on change.
export function mount(el) {
  pressStamps(el);
  const rail = el.querySelector('.lcards__grid'), now = el.querySelector('[data-rail-now]');
  const dots = [...el.querySelectorAll('.lcards__dots i')];
  if (!rail || !now) return;
  let cur = 0, raf = 0;
  const read = () => {
    raf = 0;
    const first = rail.firstElementChild;
    const step = first ? first.getBoundingClientRect().width : rail.clientWidth;
    const max = rail.scrollWidth - rail.clientWidth;
    const i = rail.scrollLeft >= max - 2 ? dots.length - 1 : Math.min(dots.length - 1, Math.round(rail.scrollLeft / Math.max(1, step)));
    if (i === cur) return;
    dots[cur]?.classList.remove('is-on'); dots[i]?.classList.add('is-on');
    now.textContent = String(i + 1);
    cur = i;
  };
  rail.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(read); }, { passive: true });
}
