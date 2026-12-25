// Shopify port: sections/trust-strip.liquid (five text blocks; the stamp is a snippet). Platform port: custom component.
// Trust strip (V2-PLAN §3; CRO audit item 4): one ruled strip near every ask: under the home hero, under the Shop All
// chip rail, under the product page's buy panel. Content: lib/components/trust-strip.js (every fact verbatim or a
// short form of a verbatim policy line; Delivery is the one placeholder). Static: no motion on any device.
import { trustStrip } from '../../lib/components/trust-strip.js';
import { pressStamps } from '../../lib/components/stamp.js';

export function render({ page } = {}) {
  return `
<section class="tstrip tstrip--${page || 'page'}" aria-label="Before you order">
  <div class="container">${trustStrip()}</div>
</section>`;
}

export function mount(el) {
  pressStamps(el);
}
