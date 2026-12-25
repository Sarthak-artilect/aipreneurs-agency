// Shopify port: sections/trust-strip.liquid (blocks: text + kind [policy | brand claim]). Home §5 row 4.
// Policy lines verbatim from source/content/pages__shipping-policy.md.
// "24/7 Support" is the brand's own words from source/content/home.md ("Why People Choose"). All items share one dot
// style under a small "Underneat promises" label, so the strip reads as the brand's own promises, not a testimonial.
// "Same-day dispatch" (same source) is held out until the owner confirms it: it conflicts with the policy line
// "Dispatch timelines may vary during high-volume periods, sale events, or holidays" and the PDP's "Standard
// processing takes 1-4 business days" (DESIGN-DIRECTION §6, client question 12).
import { brand, policies } from '../../lib/brand.js';
import { escapeHtml, linkAttrs } from '../../lib/data.js';

const POLICY = [policies.shipping.summary, policies.shipping.cod].map((t) => t.replace(/\.$/, ''));
const CLAIMS = [brand.claims[0]]; // "24/7 Support"
// Returns: source/content/pages__returns-and-exchanges.md, minimally trimmed ("We offer a" dropped; the 7-day
// condition joined). Only Bras, Saree Shapewear and Bodycon Dress are returnable; shapewear and bodysuits are not.
const RETURNS = 'No-questions-asked return/exchange on Bras, Saree Shapewear, Bodycon Dress ONLY, within 7 days of delivery';
const ITEMS = [...POLICY, ...CLAIMS];

export function render() {
  return `
<section class="trust" aria-labelledby="trust-title">
  <div class="container trust__inner">
    <h2 class="trust__label t-count" id="trust-title">Underneat promises</h2>
    <ul class="trust__list" role="list">
      ${ITEMS.map((t) => `<li class="trust__item">${escapeHtml(t)}</li>`).join('')}
      <li class="trust__item"><a class="trust__link" ${linkAttrs(policies.returns.live)}>${escapeHtml(RETURNS)}</a></li>
    </ul>
  </div>
</section>`;
}
