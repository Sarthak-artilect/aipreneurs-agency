// Shopify port: sections/recently-viewed.liquid (JS reads localStorage, fetches product cards). Collection §8 (CRO C9):
// the products this visitor opened in this session (lib/ui.js readViewed: the product page and product-link taps note
// them), newest first, as the same store cards with quick add. Hidden when empty, so a first visit shows nothing.
// Phone: native scroll-snap rail (print window on the centred card, §4.3 'snap'); arrows from 768 px.
import { getProduct, loadFullCatalogue } from '../../lib/data.js';
import { storeCard, initCards } from '../../lib/card.js';
import { railArrows, mountRailArrows } from '../../lib/rail.js';
import { readViewed } from '../../lib/ui.js';

export function render() {
  return `<section class="colrecent section" data-section="col-recent" aria-labelledby="colrecent-h" hidden>
  <div class="container">
    <h2 class="t-h3 colrecent__h" id="colrecent-h">Recently viewed</h2>
    <div class="hrail-wrap">${railArrows('recently viewed', 'recent-rail')}<ul class="hrail" id="recent-rail" role="list" data-rail aria-label="Recently viewed"></ul></div>
  </div>
</section>`;
}

export async function mount(el) {
  const handles = readViewed();
  if (!handles.length) return;
  if (handles.some((h) => !getProduct(h))) await loadFullCatalogue(); // a set seen on another page
  const cards = handles.map((h) => storeCard(h, { track: 'collection_recent_add', reveal: false, cls: 'hrail__card' })).filter(Boolean);
  if (!cards.length) return;
  const rail = el.querySelector('[data-rail]');
  rail.innerHTML = cards.join('');
  el.hidden = false;
  initCards(rail);
  mountRailArrows(el.querySelector('.hrail-wrap'), () => rail);
}
