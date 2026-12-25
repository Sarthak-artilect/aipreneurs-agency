// Shopify port: sections/collection-policy-note.liquid (richtext setting + shop.policies; WhatsApp from settings).
// Collection §5 row 3 "Honest note". Summary line per DESIGN-DIRECTION; the detail is verbatim from
// source/content/pages__returns-and-exchanges.md via lib/brand.js policies.returns. The exception (Bras, Saree
// Shapewear, Bodycon Dress are returnable) is stated in the headline too, with the policy's three conditions in the
// detail, so the note never over-claims in either direction.
// Shipping-deduction sentence follows the conditions verbatim, so the summary never reads as cost-free returns.
// Motion: none (static band).
import { policies, brand } from '../../lib/brand.js';
import { linkAttrs, escapeHtml } from '../../lib/data.js';

const r = policies.returns;
// The shapewear-relevant non-returnable categories (the policy also lists "Accessories", not sold in this collection).
const NON = r.nonReturnable.filter((x) => x !== 'Accessories');

// Phones (< 768 px): one compact row ("Most shapewear is final sale · Size guide", our UI summary of the policy)
// plus the disclosure, which carries the full headline sentence and the Find your fit / WhatsApp buttons, so the
// first screen reaches the outfit chips. Tablet and desktop keep the full headline and buttons in view.
const HEAD = 'Most shapewear can’t be returned or exchanged for hygiene reasons. Saree Shapewear and the Bodycon Dress can.';
const buttons = (cls) => `
      <p class="rnote__links ${cls}">
        <a class="btn btn--solid btn--sm" ${linkAttrs('/pages/find-your-fit')}>Find your fit</a>
        <a class="btn btn--ghost btn--sm" href="${brand.contact.whatsappHref}" target="_blank" rel="noopener">Ask on WhatsApp<span class="visually-hidden"> (${escapeHtml(brand.contact.whatsapp)}, opens in a new tab)</span></a>
      </p>`;

export function render() {
  return `
<section class="rnote" aria-labelledby="rnote-h">
  <div class="container">
    <div class="rnote__card">
      <div class="rnote__lead rnote__wide">
        <h2 class="rnote__h" id="rnote-h">${escapeHtml(HEAD)}</h2>
        <p class="rnote__sub">Check the <a class="link-underline" ${linkAttrs('/pages/size-guide')}>size guide</a> before you order.</p>
      </div>
      ${buttons('rnote__wide')}
      <div class="rnote__short">
        <h2 class="rnote__shorth">Most shapewear is final sale</h2>
        <span aria-hidden="true">·</span>
        <a class="rnote__guide" ${linkAttrs('/pages/size-guide')}>Size guide</a>
      </div>
      <details class="rnote__more">
        <summary class="rnote__sum">What can and can’t be returned</summary>
        <div class="rnote__detail">
          <p class="rnote__narrow rnote__full">${escapeHtml(HEAD)}</p>
          <p>${escapeHtml(r.nonReturnableLead)} <span class="rnote__list">${NON.map((x) => `<span>${escapeHtml(x)}</span>`).join('')}</span></p>
          <div class="rnote__cond">
            <p>${escapeHtml(r.summary)}, provided that:</p>
            <ul>${r.conditions.map((c) => `<li>${escapeHtml(c)}</li>`).join('')}</ul>
          </div>
          <p>${escapeHtml(r.shipping)}</p>
          <p>${escapeHtml(r.defective)}</p>
          <p><a class="link-underline rnote__policy" ${linkAttrs(r.live)}>Full returns policy</a></p>
          ${buttons('rnote__narrow')}
        </div>
      </details>
    </div>
  </div>
</section>`;
}
