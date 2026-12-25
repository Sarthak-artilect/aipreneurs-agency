// Shopify port: sections/promise-band.liquid (text blocks: label + richtext; email from settings; links to policies).
// DESIGN-DIRECTION §5 home #11 (KK promise-band pattern): shipping and claims lines and the refund policy stated
// plainly, verbatim from content/pages__shipping-policy.md and content/pages__refund-policy.md via lib/brand.js
// (policies.*); support@sarkar.store. Board cells, 2 × 2 on phones. Static.
import './section.css';
import { brand, policies } from '../../lib/brand.js';
import { escapeHtml, linkAttrs } from '../../lib/data.js';

const CELLS = [
  { label: 'Dispatch', text: policies.shipping.lines[0], link: ['Orders & Shipping', '/pages/shipping-policy'] },
  { label: 'Delivery', text: policies.shipping.lines[3], link: null },
  { label: 'Damaged or wrong item', text: `${policies.returns.lines[1]} ${policies.returns.claimWindow}`, link: null },
  { label: 'Refunds', text: policies.returns.lines[0], link: ['Refund Policy', '/pages/refund-policy'] },
];

export function render() {
  return `<section class="promise" id="promise" data-square="light" aria-labelledby="promise-title">
  <div class="container">
    <h2 class="visually-hidden" id="promise-title">Shipping, claims and refunds</h2>
    <ul class="promise__grid" role="list">
      ${CELLS.map((c, i) => `<li class="promise__cell">
        <p class="promise__label"><span class="board-label">${['a', 'b', 'c', 'd'][i]}8</span><span class="t-label">${escapeHtml(c.label)}</span></p>
        <p class="promise__text">${escapeHtml(c.text)}</p>
        ${c.link ? `<a class="promise__link link-underline" ${linkAttrs(c.link[1])}>${escapeHtml(c.link[0])} <span aria-hidden="true">→</span></a>` : ''}
      </li>`).join('')}
    </ul>
    <p class="promise__contact"><span class="t-label">Questions</span> <a class="link-underline" href="mailto:${brand.contact.email}">${brand.contact.email}</a></p>
  </div>
</section>`;
}
