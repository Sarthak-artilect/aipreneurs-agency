// Shopify port: sections/product-details.liquid (collapsible-content blocks: product.description, metafields
// custom.how_to_use / custom.faqs / custom.legal; Shipping and Refunds from shop.policies).
// DESIGN-DIRECTION §5 Product #5: Product Description, How To Apply (the live heading; body = the "How To Use:" line in Legal Information), the 5 FAQs, Shipping, Refunds & claims,
// Legal Information, all verbatim: content/products__orion.md (via lib/pdp.js), pages__shipping-policy.md and
// pages__refund-policy.md (via lib/brand.js policies). Native <details>; the description starts open.
import './section.css';
import { escapeHtml } from '../../lib/data.js';
import { brand, policies } from '../../lib/brand.js';
import { description, faqs, howToUse, legal } from '../../lib/pdp.js';

const para = (t) => `<p>${escapeHtml(t)}</p>`;
const mail = `<a class="pdd__a" href="mailto:${brand.contact.email}">${brand.contact.email}</a>`;

function panels() {
  const r = policies.returns.lines;
  return [
    { id: 'desc', title: 'Product Description', open: true, body: description.map(para).join('') },
    { id: 'use', title: 'How To Apply', body: para(howToUse) },
    { id: 'faq', title: 'FAQs', body: `<dl class="pdd__faq">${faqs.map((f) => `<div><dt>${escapeHtml(f.q)}</dt><dd>${escapeHtml(f.a)}</dd></div>`).join('')}</dl>` },
    { id: 'ship', title: 'Shipping', body: policies.shipping.lines.map(para).join('') },
    {
      id: 'claims', title: 'Refunds & claims', body: `${[r[0], r[1], r[2], r[3]].map(para).join('')}
        <p class="pdd__sub">What you need:</p>
        <ul class="pdd__list">${policies.returns.needs.map((n) => `<li>${escapeHtml(n)}</li>`).join('')}</ul>
        ${[r[5], r[6]].map(para).join('')}
        <p class="pdd__contact">${mail}</p>`,
    },
    { id: 'legal', title: 'Legal Information', body: `<div class="pdd__legal">${legal.map(para).join('')}</div>` },
  ];
}

export function render() {
  return `<section class="pdd" id="details" data-square="dark" data-piece="orion" aria-labelledby="pdd-title">
  <div class="container pdd__grid">
    <header class="pdd__head">
      <p class="t-label">The details</p>
      <h2 class="t-h2" id="pdd-title">The fine print.</h2>
      <p class="t-small t-soft pdd__lead">Description, FAQs and the store's policies, word for word from sarkar.store.</p>
    </header>
    <div class="pdd__list-wrap">
      ${panels().map((p) => `<details class="pdd__item" id="pdd-${p.id}"${p.open ? ' open' : ''}>
        <summary class="pdd__sum"><span>${escapeHtml(p.title)}</span><span class="pdd__ic" aria-hidden="true"></span></summary>
        <div class="pdd__body">${p.body}</div>
      </details>`).join('')}
    </div>
  </div>
</section>`;
}
