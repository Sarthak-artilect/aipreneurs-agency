// Shopify port: sections/proof-strip.liquid (blocks: Judge.me badge app block, press text, shipping text, COD text).
// Home §5 row 3: one --blush band of 4 equal cells. Review count (Judge.me total in content/home.md, live widget in
// production), press names (audit/before/home-desktop.png; logo files not in source/), the shipping rule in full
// (owner decision 2, brand.announcement) and COD (pages__shipping-policy.md). Each cell: value, then a small source
// or detail line in --ink-2. Static; no motion.
import './section.css';
import { brand } from '../../lib/brand.js';
import { escapeHtml, srcTag } from '../../lib/data.js';

const cod = brand.trust.find((t) => t.key === 'cod');

export function render() {
  const cells = [
    ['proof__c--rev', `<p class="proof__big">${brand.reviews.count.toLocaleString('en-IN')}</p><p class="proof__v">reviews</p><p class="proof__s">${srcTag('live widget')}</p>`],
    ['proof__c--press', `<p class="proof__k t-label">Featured on</p><p class="proof__v">${brand.press.map(escapeHtml).join(' · ')}</p><p class="proof__s">${srcTag('logos: client to confirm')}</p>`],
    ['proof__c--ship', `<p class="proof__k t-label">Shipping</p><p class="proof__v">${escapeHtml(brand.announcement)}</p>`],
    ['proof__c--cod', `<p class="proof__k t-label">Payment</p><p class="proof__v">COD available</p><p class="proof__s">${escapeHtml(cod.short)}</p>`],
  ];
  return `<section class="proof" id="after-hero" aria-label="Reviews, press and shipping">
  <div class="container">
    <ul class="trust proof__band" role="list">
      ${cells.map(([c, h]) => `<li class="proof__c ${c}">${h}</li>`).join('')}
    </ul>
  </div>
</section>`;
}
