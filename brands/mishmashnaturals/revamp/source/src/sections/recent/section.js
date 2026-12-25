// Shopify port: sections/recently-viewed.liquid (Section Rendering API with the handles kept in localStorage).
// Collection 8 · Recently viewed (DESIGN-DIRECTION §5 Collection row 8) · CRO C9. A snap rail of the one card component
//   (lib/card.js) from this tab's session (lib/ui.js readViewed: products opened, tapped or added), newest first; only
//   curated, available products (never an offer SKU or a sold-out item). Hidden when empty: the section is prerendered
//   empty and hidden, and filled on mount. Quick add: collection_recent_card_add (product pages pass data.track
//   'pdp_recent' → pdp_recent_card_add, and data.handle, which the rail leaves out: never the product on screen).
// No motion beyond the cards' reveal.
import { curated } from '../../lib/data.js';
import { card } from '../../lib/card.js';
import { readViewed } from '../../lib/ui.js';

export function render() {
  return `<section class="crecent" data-section="recent" aria-labelledby="crecent-h" hidden data-recent>
  <div class="container crecent__head"><h2 class="t-h3" id="crecent-h">Recently viewed</h2></div>
  <div class="crecent__rail" data-recent-rail></div>
</section>`;
}

export function mount(el, data = {}) {
  const ok = new Set(curated());
  const list = readViewed().filter((h) => ok.has(h) && h !== data.handle).slice(0, 8);
  if (!list.length) return;
  el.querySelector('[data-recent-rail]').innerHTML = list.map((h) => card(h, { track: data.track || 'collection_recent', h: 'h3', reveal: false, sizes: '(min-width: 1024px) 260px, 62vw' })).join('');
  el.hidden = false;
}
