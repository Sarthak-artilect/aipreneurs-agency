// Shopify port: sections/trust-strip.liquid (blocks: four promise lines; button opens the promises sheet).
// Home 2 · Trust strip under the hero (DESIGN-DIRECTION §5 Home row 2) · CRO H2. Four stickers on marigold, each with
// the pouch's sparkle as its bullet, from lib/brand.js `trust` (each a short form of a policy or FAQ sentence, source
// named there); "Delivery and exchange details" opens the Our promises sheet (verbatim policy lines). Payment marks:
// client (A4), so none here. No motion (a promise never moves).
import { trustStrip } from '../../lib/shell.js';

export function render() {
  return `<section class="trust-sec" data-section="trust" aria-label="Our promises">
  ${trustStrip({ tone: 'marigold', label: 'Our promises' })}
</section>`;
}
