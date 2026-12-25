// Shopify port: sections/recently-viewed.liquid (JS reads localStorage, fetches product cards).
// Product §12 Recently viewed (CRO P19): sets this visitor opened in this session (lib/ui.js readViewed), newest first,
// minus this one, as the same store cards with quick add (events pdp_recent_quick / pdp_recent_add). Hidden when empty,
// so a first visit shows nothing. Phone: snap rail (print window on the centred card); arrows from 768 px.
import { getProduct, loadFullCatalogue } from '../../lib/data.js';
import { storeCard, initCards } from '../../lib/card.js';
import { railArrows, mountRailArrows } from '../../lib/rail.js';
import { readViewed } from '../../lib/ui.js';
import { HANDLE } from '../../lib/pdp.js';

// Read before pdp-main notes this product as viewed (sections render in order; mount runs after render).
const seen = readViewed().filter((h) => h !== HANDLE);

export function render() {
  return `<section class="colrecent pdp-recent section" data-section="pdp-recent" aria-labelledby="pdp-recent-h" hidden>
  <div class="container">
    <h2 class="t-h3 colrecent__h" id="pdp-recent-h">Recently viewed</h2>
    <div class="hrail-wrap">${railArrows('recently viewed', 'pdp-recent-rail')}<ul class="hrail" id="pdp-recent-rail" role="list" data-rail aria-label="Recently viewed"></ul></div>
  </div>
</section>`;
}

export async function mount(el) {
  if (!seen.length) return;
  if (seen.some((h) => !getProduct(h))) await loadFullCatalogue();
  const cards = seen.map((h) => storeCard(h, { track: 'pdp_recent_add', reveal: false, cls: 'hrail__card' })).filter(Boolean);
  if (!cards.length) return;
  const rail = el.querySelector('[data-rail]');
  rail.innerHTML = cards.join('');
  el.hidden = false;
  initCards(rail);
  mountRailArrows(el.querySelector('.hrail-wrap'), () => rail);
}
