// Shopify port: sections/product-delivery.liquid (blocks: collapsible rows with policy richtext; the first row a fact
// table from section settings).
// Product §8 Delivery and returns (CRO P11): an accordion with the first panel open. The first panel (fix round 1) is a
// 2-column fact table: the shipping policy's facts in sentence case, no shouting caps (policies__shipping-policy.md,
// pages__faqs.md for personalised dispatch), with the full verbatim text one tap away ("Read the full policy"). The other
// panels quote policies__refund-policy.md and pages__exchange-or-return-form.md (via lib/brand.js policies) and the
// exchange terms from the product page itself. COD follows the written policy (owner decision 3). Pincode check dropped:
// no serviceability data in source/. Native <details>, no motion.
// Layout: the shared below-the-fold band (.pdp-band, this file's CSS): H2 in columns 1–4, content in 5–12 on desktop.
import { escapeHtml, linkAttrs } from '../../lib/data.js';
import { policies, brand } from '../../lib/brand.js';

// [label, value, verbatim source line] — the value restates the source line's own numbers and words.
const FACTS = [
  ['Standard', '5–7 working days', 'Standard Shipping time is 5-7 working days.'],
  ['Express', '2–3 working days', 'Express Shipping time is 2-3 working days.'],
  ['During a site-wide sale', '12–15 working days, approx.', 'ORDERS PLACED DURING ANY WEBSITE WIDE SALE SHIPPING TIME IS 12-15 WORKING DAYS APPROX.'],
  ['Prepaid', 'Free shipping PAN India on standard prepaid orders', 'We offer free shipping PAN India on STANDARD PREPAID ORDERS.'],
  ['COD', '₹150 extra per order', 'Shipping charges on COD (Cash On Delivery) are extra 150/- per total order within India.'],
  ['Sale period', 'Shipping charges are extra', 'SHIPPING CHARGES ARE EXTRA DURING SALE PERIOD.'],
  ['Personalised items', 'May take 3–4 days longer to dispatch', 'Personalised items may take 3-4 days longer to dispatch.'],
];

const PANELS = [
  { q: 'Returns as store credit', a: [...policies.returns.lines, policies.returns.exclusions] },
  { q: 'Exchange and damaged pieces', a: [
    'Exchange of Size only: Exchange can only be processed in case of SIZE ISSUE. For any other reason, please opt for RETURN.',
    'There will be an additional charge of 100/- per product for reverse pickup and new shipment delivery.',
    'The store’s product page currently marks exchange as [CURRENTLY UNAVAILABLE] and returns as [AVAILABLE].',
    policies.returns.damaged,
    'NO CANCELATION WILL BE ENTERTAINED.',
  ] },
];
const icon = '<span class="faq__icon" aria-hidden="true"></span>';

export function render() {
  return `<section class="pdp-dlv section" data-section="pdp-delivery" aria-labelledby="pdp-dlv-h">
  <div class="container pdp-band">
    <div class="pdp-band__head">
      <p class="t-eyebrow">Before you order</p>
      <h2 class="t-h2" id="pdp-dlv-h">Delivery and returns</h2>
      <p class="t-small pdp-dlv__sum">${escapeHtml(brand.policyLine)} · ${escapeHtml(brand.codLine)}</p>
    </div>
    <div class="pdp-band__body">
      <div class="faq__list">
        <details class="faq__item" open>
          <summary class="faq__q">Delivery and COD${icon}</summary>
          <div class="faq__a">
            <dl class="facts">
              ${FACTS.map(([k, v, src]) => `<div class="facts__r" data-source="${escapeHtml(src)}"><dt>${escapeHtml(k)}</dt><dd>${escapeHtml(v)}</dd></div>`).join('')}
            </dl>
            <p class="facts__src">From the store’s Shipping Policy and FAQs. <a class="link-underline" ${linkAttrs('/policies/shipping-policy')} data-track="pdp_policy_read">Read the full policy</a></p>
          </div>
        </details>
        ${PANELS.map((p) => `
        <details class="faq__item">
          <summary class="faq__q">${escapeHtml(p.q)}${icon}</summary>
          <div class="faq__a">${p.a.map((l) => `<p>${escapeHtml(l)}</p>`).join('')}</div>
        </details>`).join('')}
      </div>
      <a class="faq__more link-underline" ${linkAttrs('/pages/exchange-or-return-form')} data-track="pdp_return_request">Place Exchange/Return Request <span aria-hidden="true">→</span></a>
    </div>
  </div>
</section>`;
}
