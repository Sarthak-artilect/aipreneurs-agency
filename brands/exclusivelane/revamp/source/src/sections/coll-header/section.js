// Shopify port: sections/main-collection-banner.liquid (collection.title as a signboard block; count and price range
// from collection.products where available; collection.description cut at its first clause).
// Collection #2–#3 (DESIGN-DIRECTION §5; CRO-SPEC C1): breadcrumb Home / Spice Boxes, then the "Spice Boxes" H1 painted
// on a haldi signboard with "20 boxes · ₹999–₹3,499" under the word (computed from the in-stock boxes), and the
// collection's own line, verbatim, cut at the clause (collections.json spice-boxes; never "Up to 30% Off").
// The count and range update when "Which box is mine?" filters the grid ([data-coll-n], [data-coll-range]); a deep link
// that matches nothing writes "No match: showing all 20" here (box-chooser).
// From 1024 px the trust line sits in the right column under the line (box-chooser shows it under the chips below 1024),
// so the chooser and the first card row come up into the first screen on laptops (fix round 1).
// Short phones (≤ 700 px tall): no breadcrumb and no collection line (both hidden, section.css; fix round 2), so the
// first card's price and + Add stay in the first screen.
// Motion §4.3: the board's word rests at its widest (wdth 125) at the top of the page and narrows to 75 as it scrolls
// away (lib/motion.js axisScrub, scrub .5, 10 steps). Phone: the same helper and range. Reduced motion / Save-Data:
// the rest width. First paint uses the preloaded static Anek 600 face; the kinetic cut swaps in after (fixed board, no
// shift).
import { escapeHtml, route, productsIn, formatPrice } from '../../lib/data.js';
import { kitchenLine } from '../../lib/brand.js';
import { signboard } from '../../lib/components/signboard.js';
import { trustLine } from '../../lib/components/trust.js';
import { axisScrub } from '../../lib/motion.js';

export function render() {
  const list = productsIn('spice-boxes');
  const prices = list.map((p) => p.price_min);
  const range = `${formatPrice(Math.min(...prices))}–${formatPrice(Math.max(...prices))}`;
  const count = `<p class="ch__count"><span class="ch__n"><span data-coll-n>${list.length}</span> boxes · <span data-coll-range>${range}</span></span></p>`;
  return `<section class="ch" data-section="coll-header" aria-labelledby="ch-h">
  <div class="container ch__in">
    <nav class="crumb" aria-label="Breadcrumb"><ol role="list">
      <li><a href="${route('/')}">Home</a></li>
      <li><span aria-current="page">Spice Boxes</span></li>
    </ol></nav>
    <div class="ch__grid">
      ${signboard({ word: 'Spice Boxes', tint: 'haldi', tag: 'h1', id: 'ch-h', cls: 'ch__board', after: count })}
      <div class="ch__side">
        <p class="ch__line">${escapeHtml(kitchenLine)}</p>
        ${trustLine({ cls: 'ch__trust' })}
      </div>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  const board = el.querySelector('.ch__board');
  // From scroll 0 (its rest, wdth 125) until the board's foot passes the top of the screen (wdth 75).
  axisScrub(el.querySelector('.board__word'), { axes: { wdth: [125, 75] }, rest: { wdth: 100 }, trigger: board, start: 0, end: 'bottom top' });
}
