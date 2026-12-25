// Shopify port: sections/proof-strip.liquid (one text setting + a link). Platform port: CALL_TO_ACTION (one line).
// Proof strip (DESIGN-DIRECTION §5 collection row 6): "Every batch tested. Every result public"
// (content/product__whey-protein-2.md) + Check test reports (navigation.json → /habit/honest-report), and the lab line
// verbatim from content/pages__testing-proof.md.
import { escapeHtml } from '../../lib/data.js';
import { brand, reportsHref } from '../../lib/brand.js';
import { liveLink } from '../../lib/chapter.js';

export function render() {
  return `
<section class="proof" aria-label="Testing">
  <div class="container proof__in">
    <p class="proof__l t-mono"><span class="proof__tick" aria-hidden="true">✓</span>${escapeHtml(brand.lines.everyBatch.text)}</p>
    <p class="proof__nabl">${escapeHtml(brand.lines.nabl.text)}</p>
    ${liveLink(reportsHref, 'Check test reports', 'btn btn--solid proof__cta')}
  </div>
</section>`;
}
