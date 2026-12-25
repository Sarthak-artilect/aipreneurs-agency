// Shopify port: sections/recently-viewed.liquid (handles from localStorage, rendered with snippets/card-product.liquid
// through the Section Rendering API).
// Product 11 · RECENTLY VIEWED (CRO P19). The pairs this visitor opened this session (lib/ui.js readViewed, newest
// first), without the pair on this page, as the one card component; hidden when empty, so a first visit never sees an
// empty block. The page notes its own pair as viewed AFTER this rail has read the list (pages: lib/product-page.js).
// Styles: the collection's rail (sections/plp-recent). Events: product_recent_card_sizes / product_recent_card_add.
import { all, info } from '../../lib/catalogue.js';
import { card } from '../../lib/card.js';
import { readViewed } from '../../lib/ui.js';

export function render() {
  return `<section class="plr" id="recently-viewed" aria-labelledby="plr-h" data-plr hidden>
  <div class="container"><h2 class="t-h4 plr__h" id="plr-h">Recently viewed</h2></div>
  <div class="plr__rail" data-plr-rail data-reveal></div>
</section>`;
}

export function mount(el, { handle } = {}) {
  const known = new Set(all().map((x) => x.handle));
  const list = readViewed().filter((h) => known.has(h) && h !== handle).slice(0, 4);
  if (!list.length) return;
  el.querySelector('[data-plr-rail]').innerHTML = list.map((h) => card(info(h), { track: 'product_recent', h: 'h3', reveal: false, sizes: '(min-width: 1024px) 18vw, 42vw' })).join('');
  el.hidden = false;
}
