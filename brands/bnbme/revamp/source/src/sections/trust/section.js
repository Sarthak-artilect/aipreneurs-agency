// Shopify port: sections/home-trust.liquid. Plan row `trust` (reassure, 0.2 screen): the gold band, four facts word for word (lib/brand.js trust, each with its source file).
// 2 x 2 on phones, one row from 768 px. No payment mark (none is stated in source).
import { escapeHtml } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';

export function render() {
  return `<section class="home-trust" data-section="trust" aria-label="Booking with bnbme">
  <ul class="trust" role="list">${brand.trust.map((t) => `<li class="trust__i"><span>${escapeHtml(t.text)}${t.note ? ` · <small>${escapeHtml(t.note)}</small>` : ''}</span></li>`).join('')}</ul>
</section>`;
}
