// Shopify port: sections/faq.liquid (product template instance; blocks: question + answer richtext).
// Product §10 Product FAQ (CRO P16): size, delivery, international shipping, exchange. Every answer verbatim from
// content/pages__faqs.md (the exchange answer quoted from its opening; "this link" is the Exchange/Return Request form
// instead of the raw ecoreturns URL, and the second raw URL line is left out). Layout: the shared .pdp-band.
// Native <details>, one column, no motion beyond the browser's own. Shares the FAQ look (home-faq/section.css).
import { escapeHtml, linkAttrs } from '../../lib/data.js';

const FAQ = [
  { q: 'How do I select my size?', a: ["A size chart is given under each product along with the product description. We'd request you to read it thoroughly before ordering or WhatsApp us on +919871584456 help you understand the sizing better."] },
  { q: 'I just placed my order. When will I receive it?', a: [
    'Standard Shipping time is 5-7 working days for all orders (except PERSONALISED items)',
    'Express Shipping time is 2-3 working days for all orders (except PERSONALISED items)',
    'ORDERS PLACED DURING ANY WEBSITE WIDE SALE SHIPPING TIME IS 12-15 WORKING DAYS APPROX.',
  ] },
  { q: 'Do you ship internationally?', a: ['Yes! Our website ships WORLDWIDE. You can shop directly from www.midnightangelsbypc.com'] },
  { q: 'The product I received was tight, how can I exchange it?', a: [
    { html: `Hello, We're here to help! Please place your return/exchange request through <a class="link-underline" ${linkAttrs('/pages/exchange-or-return-form')} data-track="pdp_return_request">this link</a>` },
    'Reverse pick up + shipping charges for the exchange piece will be extra which the customer has to borne.',
    "We'd also request you to read our size chart or WhatsApp on +918851202616 to help you with the sizing better.",
    'Customised or SALE products cannot be exchanged/returned.',
    'The store’s product page currently marks exchange as [CURRENTLY UNAVAILABLE].', // content/products__pretty-gangsta…md (fact fix round 2)
  ] },
];

export function render() {
  return `<section class="faq pdp-faq section" data-section="pdp-faq" aria-labelledby="pdp-faq-h">
  <div class="container pdp-band">
    <div class="pdp-band__head">
      <p class="t-eyebrow">Help</p>
      <h2 class="t-h2" id="pdp-faq-h">Questions, answered</h2>
    </div>
    <div class="pdp-band__body">
    <div class="faq__list">
      ${FAQ.map((f) => `
      <details class="faq__item">
        <summary class="faq__q">${escapeHtml(f.q)}<span class="faq__icon" aria-hidden="true"></span></summary>
        <div class="faq__a">${f.a.map((l) => `<p>${l.html || escapeHtml(l)}</p>`).join('')}</div>
      </details>`).join('')}
    </div>
    <a class="faq__more link-underline" ${linkAttrs('/pages/faqs')} data-track="pdp_faq_more">More answers <span aria-hidden="true">→</span></a>
    </div>
  </div>
</section>`;
}
