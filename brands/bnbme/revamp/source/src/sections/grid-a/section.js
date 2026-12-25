// Shopify port: sections/collection-grid-a.liquid. Plan row `grid-a` (sells, 1.4 screens): the first 8 priced homes, two columns, in the live order.
// Store card (lib/card.js): photo, area, name, "2 bedrooms · sleeps 4", ★ rating · count, the price line the home's own page prints
// ("AED 1,433 · 3 nights from 29 Nov", from source/stay-prices.json: never computed, never "total"), "Guest favourite" only where the page prints it,
// and the "Free cancellation rate" tag on the photo (every home offers two rates). No quick add, no stagger, no parallax: painted on arrival.
// The first four photos load eagerly (the first screen), the rest lazily. Filters, sort and dates re-render this list (lib/stays.js).
import { homeCard } from '../../lib/card.js';

export const CARD = { track: 'collection_card_open', freeCancel: true, marker: true, split: true, sizes: '(min-width:1024px) 22vw, (min-width:768px) 30vw, 46vw' };
export const cardItem = (r, o = {}) => `<li class="cards__i">${homeCard(r, { ...CARD, ...o })}</li>`;

export function render({ col }) {
  const rows = col.first24.slice(0, 8);
  return `<section class="coll-grid" data-section="grid-a" aria-labelledby="ga-h">
  <h2 class="visually-hidden" id="ga-h">Homes with a price</h2>
  <ul class="cards" role="list" data-list="a">${rows.map((r, i) => cardItem(r, { eager: i < 4 })).join('')}</ul>
  <div class="coll-empty" data-empty hidden>
    <p class="coll-empty__t" data-empty-t>No home matches these choices.</p>
    <button class="btn btn--solid" type="button" data-clear-all data-track="collection_clear">Clear all</button>
  </div>
</section>`;
}
