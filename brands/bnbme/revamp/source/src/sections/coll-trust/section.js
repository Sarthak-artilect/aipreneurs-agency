// Shopify port: sections/collection-trust.liquid. Plan row `trust` (0.2 screen): the gold band after the 8th card, then the price-basis line word for
// word from content/stays__dubai.md. Lines come from lib/brand.js (trustCollection, priceBasis), each with its source file. The word "total"
// appears nowhere. On a phone the band is a 2-column grid of 5 lines at 14 px, the qualifier inline; from 768 px it is one row.
import { escapeHtml, needsInput } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';

export function render() {
  return `<section class="coll-trust" data-section="coll-trust" aria-label="Booking with bnbme">
  <ul class="trust trust--coll" role="list">${brand.trustCollection.map((t) => `<li class="trust__i">${t.note ? `<span>${escapeHtml(t.text)} · <small>${escapeHtml(t.note)}</small></span>` : `<span>${escapeHtml(t.text)}</span>`}</li>`).join('')}</ul>
  <p class="coll-basis">${escapeHtml(brand.priceBasis)} ${needsInput('What the price includes')}</p>
</section>`;
}
