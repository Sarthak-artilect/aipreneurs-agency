// Shopify port: sections/home-favourites.liquid. Plan row `favourites` (sells, 1 screen): "Guest favourites in Dubai", the plan's six hero products in a two-column
// grid, each price line the home's own page prints ("AED 1,688 · 3 nights from 29 Nov", never computed, never "total"), and "See all 56 priced homes in Dubai".
// The first row (two cards on a phone) is eager (the first screen); the cards are painted on arrival and never move.
import { linkAttrs, needsInput } from '../../lib/data.js';
import { homeCard } from '../../lib/card.js';
import { brand } from '../../lib/brand.js';

const OPTS = { track: 'home_card_open', sizes: '(min-width:1024px) 15vw, 46vw', phoneLine: true };

export function render({ home: h }) {
  return `<section class="coll-grid favs home-sec" data-section="favourites" aria-labelledby="favs-h">
  <h2 class="sec-h" id="favs-h" data-reveal>Guest favourites in Dubai</h2>
  <ul class="cards" role="list">${h.favs.map((r, i) => `<li class="cards__i">${homeCard(r, { ...OPTS, eager: i < 2 })}</li>`).join('')}</ul>
  <div class="favs__more"><a class="sec-link" ${linkAttrs('/stays/dubai')} data-track="home_rail_see_all" data-track-value="favourites">See all ${h.pricedCount} priced homes in Dubai<span aria-hidden="true"> →</span></a>
    <p class="favs__basis">${brand.priceBasis} ${needsInput('what the price covers')}</p></div>
</section>`;
}
