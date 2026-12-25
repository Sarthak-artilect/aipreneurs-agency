// Shopify port: sections/trust-strip.liquid (blocks: text). Home §2 (CRO H2): four woven labels under the hero, verbatim
// from brand.trust (shipping and refund policy pages, About page). Static. COD stays in the bag drawer and the policy line.
import { trustStrip } from '../../lib/shell.js';

export function render() {
  return `<section class="htrust" data-section="trust" aria-label="Store promises">${trustStrip()}</section>`;
}
