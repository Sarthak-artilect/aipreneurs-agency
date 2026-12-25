// Shopify port: sections/find-us.liquid (settings: line, link). Home §5 row 10. Kiosk names from
// content/pages__kiosk-locations.md (7 listed; the brief's "14" is not supported by source/, so the count is live).
import './section.css';
import { brand } from '../../lib/brand.js';
import { escapeHtml, linkAttrs } from '../../lib/data.js';

export function render() {
  return `<section class="irl" aria-labelledby="irl-h">
  <div class="container irl__in">
    <h2 class="irl__h t-h4" id="irl-h">Find us IRL · ${brand.kiosks.length} kiosks</h2>
    <p class="irl__list">${brand.kiosks.map(escapeHtml).join(' · ')}</p>
    <a class="btn btn--ghost irl__cta" ${linkAttrs('/pages/kiosk-locations')}>Store locator</a>
  </div>
</section>`;
}
