// Shopify port: sections/trust-strip.liquid (blocks: icon, title, detail; text from the policy pages).
// Home 2 · Trust strip under the hero (CRO H2, PATTERNS §2 rule 4): four facts, each a short form of its policy line
// (lib/brand.js brand.trust: free delivery 5–7 working days, 10-day return or exchange with free pickup (serviceable pin
// codes: the condition rides with the line, fix round 2), COD +₹199,
// 90-day warranty on manufacturing defects). 2 × 2 on stone (phone), one row (desktop). No motion (quiet).
import { trustStrip } from '../../lib/shell.js';

export function render() {
  return `<section class="trust-band" id="trust" aria-label="Delivery, returns, payment and warranty">
  <div class="container">${trustStrip({ label: 'Delivery, returns, payment and warranty' })}</div>
</section>`;
}
