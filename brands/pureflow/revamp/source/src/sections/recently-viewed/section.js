// Shopify port: sections/recently-viewed.liquid (+ assets/recently-viewed.js reading localStorage). Collection 8
// (DESIGN-DIRECTION §5 Collection row 8; CRO-SPEC C9; also product page row 13, with data { page: 'pdp', exclude: <handle> }). A session rail of store cards
// (lib/card.js) for the products this visitor opened or tapped (lib/ui.js noteViewed), newest first. Hidden while empty;
// it fills in place when a product link is tapped (unbuilt product pages show a toast and count as a view).
// Snap rail on phones, 4 across with arrows from 768 px. No motion.
import { cardsFor } from '../../lib/catalogue.js';
import { storeCard } from '../../lib/card.js';
import { readViewed } from '../../lib/ui.js';
import { railArrows, mountRailArrows } from '../../lib/rail.js';

export function render({ page = 'collection' } = {}) {
  return `
<section class="rview section" data-section="recently-viewed" aria-labelledby="rview-h" data-track-page="${page}" hidden>
  <div class="container">
    <div class="rview__head">
      <h2 class="t-h3" id="rview-h">Recently viewed</h2>
      ${railArrows('recently viewed', 'rview-list')}
    </div>
    <ul class="rview__list" id="rview-list" role="list"></ul>
  </div>
</section>`;
}

export function mount(el, { exclude = '' } = {}) {
  const list = el.querySelector('.rview__list');
  const page = el.dataset.trackPage || 'collection';
  let last = '';
  let rebind = () => {};
  const paint = () => {
    const handles = readViewed().filter((h) => h !== exclude); // the product page leaves itself out
    const key = handles.join('|');
    if (key === last) return; // write only when the list changes
    last = key;
    el.hidden = handles.length === 0;
    list.innerHTML = cardsFor(handles).map((c) => storeCard(c, { track: `${page}_recent_add`, reveal: false, cls: 'rview__item' })).join('');
    rebind();
  };
  paint();
  rebind = mountRailArrows(el, () => list);
  // A product-link tap notes a view (grid, line-up, lib/ui.js for unbuilt pages): repaint after that handler runs.
  document.addEventListener('click', (e) => {
    if (e.target.closest('a[href*="/products/"], a[data-unbuilt*="/products/"]')) setTimeout(paint, 0);
  });
}
