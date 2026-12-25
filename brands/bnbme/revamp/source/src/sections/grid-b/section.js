// Shopify port: sections/collection-grid-b.liquid. Plan row `grid-b` (sells, 2.5 screens): the next 16 priced homes (24 in the first load), then
// "Show 32 more priced homes" (the real remaining count: 56 − 24). No automatic infinite scroll. The rest arrives from dubai-index.json on the tap
// and stays above the "priced on request" block; Back keeps the place (lib/stays.js session note + the browser's own restore).
// The two homes whose page prints only a nightly price show the page's own words ("AED 449 a night"), never multiplied; they sit after the 24th.
import { cardItem } from '../grid-a/section.js';

export function render({ col }) {
  const rows = col.first24.slice(8, 24);
  const more = col.pricedCount - 24;
  return `<section class="coll-grid coll-grid--b" data-section="grid-b" aria-label="More homes with a price">
  <ul class="cards" role="list" data-list="b">${rows.map((r) => cardItem(r)).join('')}</ul>
  <div class="coll-more" data-more${more > 0 ? '' : ' hidden'}><button class="btn btn--ghost" type="button" data-load-more data-track="collection_load_more">Show ${more} more priced homes</button></div>
</section>`;
}
