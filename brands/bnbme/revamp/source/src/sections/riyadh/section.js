// Shopify port: sections/home-riyadh.liquid. Plan row `riyadh` (sells, 0.5 screen): "Also in Riyadh: 3 homes", the two priced homes with the price line their own page prints and the third as
// "Ask us for dates" (no price), then "All homes in Riyadh" (outside the preview, marked). Nothing is computed (the data holds SAR; the pages print AED).
import { linkAttrs, ext } from '../../lib/data.js';
import { homeCard } from '../../lib/card.js';

export function render({ home: h }) {
  return `<section class="riy home-sec" data-section="riyadh" aria-labelledby="riy-h">
  <div class="riy__top"><h2 class="sec-h" id="riy-h">Also in Riyadh: ${h.riyadhCount} homes</h2>
    <a class="sec-link" ${linkAttrs('/stays/riyadh')} data-track="home_rail_see_all" data-track-value="riyadh">All homes in Riyadh${ext('/stays/riyadh')}</a></div>
  <ul class="riy__rail" role="list">${h.riyadh.map((r) => `<li class="riy__i">${homeCard(r, { track: 'home_card_open', sizes: '(min-width:1024px) 22vw, 46vw' })}</li>`).join('')}</ul>
</section>`;
}
