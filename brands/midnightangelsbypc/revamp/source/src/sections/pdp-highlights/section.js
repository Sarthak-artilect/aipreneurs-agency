// Shopify port: sections/product-highlights.liquid (four blocks, text from a product metafield).
// Product §6 Highlights (CRO P13): the live page's four tiles, verbatim, as woven labels in a 2 × 2 grid (one row from
// 768 px); the fourth, "15 days Easy Returns" on the live page, in the written policy's wording (owner decision 3).
// Static: a quiet reveal only, below the first screen.
import { trustStrip } from '../../lib/shell.js';
import { HIGHLIGHTS } from '../../lib/pdp.js';

export function render() {
  return `<section class="pdp-hl" data-section="pdp-highlights" aria-labelledby="pdp-hl-h">
  <div class="container">
    <h2 class="visually-hidden" id="pdp-hl-h">Highlights</h2>
    <div data-reveal>${trustStrip(HIGHLIGHTS, { cls: 'pdp-hl__list', label: 'Highlights' })}</div>
  </div>
</section>`;
}
