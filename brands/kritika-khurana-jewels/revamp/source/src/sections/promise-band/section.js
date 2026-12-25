// Promise band. Shopify port: sections/promise-band.liquid (text blocks with a link).
// Every line is taken from the live policy pages (content/pages__*.md); the final-sale policy is shown, not hidden.
import { LIVE_ORIGIN, escapeHtml } from '../../lib/data.js';

// Dispatch: Shipping & Delivery page, verbatim (the FAQ agrees: 7 to 10 business days).
// Exchange: Exchange & Return Policy page (no returns or refunds; damaged items within 24 to 48 hours, unboxing video).
// The Shipping & Delivery page words exchanges differently; that open question sits in the footer list, not inline.
const PROMISES = [
  { title: 'Ships across India', body: 'Orders are generally dispatched within 7–10 working days from the date of order confirmation.', href: '/pages/shipping-delivery', link: 'Shipping & Delivery' },
  { title: 'Free repairs for 6 months', body: 'We offer free repairs for the first 6 months from the date of purchase.', href: '/pages/frequently-asked-questions-faq', link: 'FAQ' },
  { title: 'Strictly prepaid', body: 'We accept all major prepaid payment methods, including UPI (Google Pay, PhonePe, Paytm), Net Banking, Debit Cards, and Credit Cards. We do not offer Cash on Delivery (COD).', href: '/pages/frequently-asked-questions-faq', link: 'FAQ' },
  { title: 'No returns, no refunds', body: 'We follow a strict No Return and No Refund policy once an order has been successfully placed and delivered. Damaged or broken on delivery? Report it within 24 to 48 hours with an unboxing video; once verified and approved, a replacement is dispatched.', href: '/pages/exchange-return-policy', link: 'Exchange & Return Policy' },
];

export function render() {
  return `
<section class="promise" data-sky-follow aria-labelledby="promise-title">
  <div class="container">
    <h2 class="visually-hidden" id="promise-title">Shipping, repairs, payments and returns</h2>
    <ul class="promise__list" role="list">
      ${PROMISES.map((p, i) => `<li class="promise__item">
        <span class="promise__idx mono" aria-hidden="true">0${i + 1}</span>
        <h3 class="promise__title">${escapeHtml(p.title)}</h3>
        <p class="promise__body small">${escapeHtml(p.body)}</p>
        <a class="promise__link mono link-underline" href="${LIVE_ORIGIN}${p.href}" rel="noopener">${escapeHtml(p.link)} ↗</a>
      </li>`).join('')}
    </ul>
  </div>
</section>`;
}
