// Shopify port: sections/product-highlights.liquid (blocks: icon, label, value; values from product metafields).
// Product #4 (DESIGN-DIRECTION §5; CRO-SPEC P13 + the category add-ons): the spec block's own values, OPEN under the
// buy block (the live page keeps them in an accordion 2.4 screens down): Sheesham Wood · attached glass lid · 9
// compartments, 50 ml each (photo 7 "Volume of each container -50 ML" + "Capacity: 50 ml") · 20.3 × 20.3 × 5.1 cm
// (8 × 8 × 2 inch) · 721 grams · 1 Box, 1 Spoon (lib/pdp.js HIGHLIGHTS). Phone 2 × 3, desktop one row of six.
// Motion: a quiet reveal in groups (§4.9); nothing moves at rest.
import { escapeHtml } from '../../lib/data.js';
import { HIGHLIGHTS } from '../../lib/pdp.js';

// Line glyphs (24 px grid, 1.6 px strokes): decorative; every item carries its words.
const ICON = {
  wood: '<path d="M4 7.5c0-1.4 3.6-2.5 8-2.5s8 1.1 8 2.5v9c0 1.4-3.6 2.5-8 2.5s-8-1.1-8-2.5z"/><ellipse cx="12" cy="7.5" rx="8" ry="2.5"/><path d="M9 7.6c0-.6 1.3-1 3-1s3 .4 3 1-1.3 1-3 1-3-.4-3-1z"/>',
  lid: '<rect x="4" y="10" width="16" height="9" rx="1"/><path d="M4 10l3-5h10l3 5"/><path d="M9.5 6.5l-1 2.5M13 6.5l-.6 2.5"/>',
  grid: '<rect x="4" y="4" width="16" height="16" rx="1"/><path d="M9.33 4v16M14.67 4v16M4 9.33h16M4 14.67h16"/>',
  size: '<path d="M4 20L20 4"/><path d="M4 14v6h6M20 10V4h-6"/>',
  weight: '<path d="M7 9h10l2.5 11h-15z"/><circle cx="12" cy="6" r="2.2"/>',
  box: '<path d="M4 8l8-4 8 4v8l-8 4-8-4z"/><path d="M4 8l8 4 8-4M12 12v8"/>',
};
const svg = (d) => `<svg class="phl__ico" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${d}</svg>`;

export function render() {
  const items = HIGHLIGHTS.map((h) => `<li class="phl__i" data-reveal>
      ${svg(ICON[h.icon] || ICON.box)}
      <span class="phl__l">${escapeHtml(h.label)}</span>
      <span class="phl__v">${escapeHtml(h.value)}${h.sub ? `<span class="phl__s">${escapeHtml(h.sub)}</span>` : ''}</span>
    </li>`).join('');
  return `<section class="phl" data-section="pdp-highlights" aria-labelledby="phl-h">
  <div class="container">
    <h2 class="phl__h t-eyebrow" id="phl-h">At a glance</h2>
    <ul class="phl__list" role="list" data-reveal-group="70">${items}</ul>
  </div>
</section>`;
}
