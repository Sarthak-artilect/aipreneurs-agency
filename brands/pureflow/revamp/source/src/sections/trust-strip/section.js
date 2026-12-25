// Shopify port: sections/trust-strip.liquid (blocks: text, optional link). Home 2 (CRO-SPEC H2): verified store facts
// right under the hero, on wall white with a tide hairline, stacked on phones (lib/shell.js .trust look). The hero's
// bottom wall already shows the four policy readouts (brand.trust), so this strip carries the other verified facts
// (brand.trustMore): shipping at checkout, WhatsApp chat (tracked link, S5) and the subscription with its cancel rule.
// Structure follows Underneat's trust-strip; the look is Wide Open's readout. No motion (§5 Home row 2).
import { escapeHtml } from '../../lib/data.js';
import { brand, waLink } from '../../lib/brand.js';
import { nowrapRanges } from '../../lib/shell.js';

const item = (l) => l.whatsapp
  ? `<li class="trust__i"><a class="tstrip__wa" href="${escapeHtml(waLink('Hi PureFlow, I have a question about your nasal strips'))}" target="_blank" rel="noopener" data-track="home_trust_whatsapp"><span>${escapeHtml(l.text)}</span><span class="visually-hidden"> (opens WhatsApp)</span></a></li>`
  : `<li class="trust__i"><span>${nowrapRanges(escapeHtml(l.text))}</span></li>`;

export function render() {
  return `
<section class="tstrip" data-section="trust-strip" aria-label="Shipping, help and subscription">
  <div class="container"><ul class="trust tstrip__list" role="list">${brand.trustMore.map(item).join('')}</ul></div>
</section>`;
}
