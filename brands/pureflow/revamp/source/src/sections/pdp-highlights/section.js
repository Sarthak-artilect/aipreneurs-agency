// Shopify port: sections/product-highlights.liquid (blocks: chip text). Product 3 (DESIGN-DIRECTION §5 Product row 3;
// CRO-SPEC P13). Five chips, verbatim from content/products__pureflow-nasal-strips.md (Material used? and the brand's
// comparison rows), and the brand's own "As Seen on Shark Tank India · Season 5" stamp (content/home.md; no deal outcome).
// Left out on purpose: "47% More Oxygen Per Breath", "12+ Hour Hold", "Instant Relief", "CDSCO Approved" alone, and the
// rival comparison column (OWNER-BRIEF §2). Quiet reveal.
import { escapeHtml } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';

const CHIPS = [
  'Ultra Strong single spring band',
  'Soft hypoallergenic non-woven fabric',
  'Optimised Contoured Pro Shape',
  'Hypoallergenic',
  'Comfortable, Lightweight & Reinforced',
];

export function render() {
  return `
<section class="phl" data-section="pdp-highlights" aria-labelledby="phl-h">
  <div class="container phl__in">
    <div class="phl__head">
      <p class="t-eyebrow">PureFlow Pro</p>
      <h2 class="t-h3" id="phl-h">Feel the Flow | Own the day</h2>
      <p class="phl__sub">Designed for sleep, workouts and everyday breathing support</p>
    </div>
    <ul class="phl__chips" role="list" data-reveal-group="70">
      ${CHIPS.map((c) => `<li class="phl__chip" data-reveal>${escapeHtml(c)}</li>`).join('')}
    </ul>
    <p class="phl__stamp">${escapeHtml(brand.sharkTank).split(' · ').map((t) => `<span class="nw">${t}</span>`).join('<span class="phl__dot"> · </span>')}</p>
  </div>
</section>`;
}
