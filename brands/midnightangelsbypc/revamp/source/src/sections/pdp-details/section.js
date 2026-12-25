// Shopify port: sections/product-details.liquid (product.description + the size-chart page as a metafield).
// Product §7 Details, open, never collapsed (CRO P14 + category add-ons: fabric and care, model's size, size chart).
// Every line verbatim from products.json (Pretty Gangsta's description), the size chart from
// content/pages__sizing-chart-tshirt-pjs-women-nightwear.md (brand.sizeCharts.tshirt), maker and origin from the product
// page's "More Information". "Limited Edition drop" is left out until the client confirms a run size (open question).
// Phone: stacked (spec list, then the chart); desktop: two columns. Motion: quiet reveal below the fold, same on phones.
import { escapeHtml, needsInput } from '../../lib/data.js';
import { sizeCharts } from '../../lib/brand.js';
import { facts, chartTable, MADE_BY } from '../../lib/pdp.js';

export function render() {
  const f = facts();
  const ch = sizeCharts.tshirt;
  const rows = [
    ['Material', f.material],
    ['Color', f.color],
    ['Print', f.print],
    ['Neck', f.neck],
    ['Sleeve', f.sleeve],
    ['Pyjamas', f.pyjamas],
    ['Fit', f.model],
    ['Model height', null],
    ['Washing', f.washing],
  ];
  return `<section class="pdp-det section" data-section="pdp-details" aria-labelledby="pdp-det-h">
  <div class="container pdp-det__grid">
    <div class="pdp-det__copy" data-reveal>
      <p class="t-eyebrow">The details</p>
      <h2 class="t-h2" id="pdp-det-h">${escapeHtml(f.voice)}.</h2>
      <p class="pdp-det__intro">${escapeHtml(f.intro)}</p>
      <dl class="spec">
        ${rows.map(([k, v]) => `<div class="spec__r"><dt>${escapeHtml(k)}</dt><dd>${v == null ? needsInput() : escapeHtml(v)}</dd></div>`).join('')}
      </dl>
      <p class="pdp-det__note t-small">NOTE: ${escapeHtml(f.note)}</p>
    </div>
    <div class="pdp-det__chart" data-reveal>
      <h3 class="t-h4">Size chart · inches</h3>
      ${chartTable(ch, { id: 'chart' })}
      ${ch.notes.map((n) => `<p class="t-small pdp-det__cnote">${escapeHtml(n)}</p>`).join('')}
      <p class="t-small pdp-det__made">${escapeHtml(MADE_BY.maker)}<br>${escapeHtml(MADE_BY.origin)}</p>
    </div>
  </div>
</section>`;
}
