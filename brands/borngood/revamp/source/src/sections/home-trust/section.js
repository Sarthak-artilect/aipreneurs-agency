// Shopify port: sections/trust-strip.liquid (blocks: one text line each, from the shop's policies).
// Home §5 row 3 (CRO-SPEC H2): the four promises right under the hero, before any further ask. Lines verbatim short
// forms from lib/brand.js (pages__faqs.md, policies__shipping-policy.md, policies__refund-policy.md). Static.
import { trustStrip } from '../../lib/components/trust.js';

export function render() {
  return `<section class="home-trust" aria-label="Shipping, returns and payment">
  <div class="home-trust__in">${trustStrip({ label: 'Shipping, returns and payment' })}</div>
</section>`;
}
