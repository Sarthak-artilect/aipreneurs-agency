// Shopify port: sections/product-faq.liquid (blocks: question + answer, from the product's FAQ metaobject).
// Product 8 · Product FAQ (DESIGN-DIRECTION §5 Product row 8; CRO P16). The questions the product's own page prints,
// verbatim (lib/product-content.js parsePage), Q1 without the "Beauty-Temp" template leak (A9, P-7); on Natural Radiance
// that includes the age answer ("specially made for kids aged 3 years and above", below the fold, as the direction
// allows). Then delivery and returns, answered verbatim from the policy pages (the questions are ours, as on home). The
// pouch's page carries the makeup FAQ template (colour, ingestion) by mistake, so it gets the two policy questions only;
// products the crawl has no page for get those two too.
// <details>, 48 px rows; no motion. Shares the home FAQ's styles (sections/faq).
import { escapeHtml, keep, liveAttrs, liveMark } from '../../lib/data.js';
import { policies } from '../../lib/brand.js';
import { icon } from '../../lib/icons.js';
import { pdp } from '../../lib/pdp.js';

export function render({ handle }) {
  const m = pdp(handle);
  const qa = [
    ...m.faq.map((x) => [x.q, [x.a]]),
    ['When will it arrive?', [policies.shipping.lines[0], policies.shipping.lines[1], policies.shipping.summary]],
    ['Can I return it?', [policies.returns.summary, 'Mishmash Naturals does not entertain returns after the order is successfully placed and payment is made by the buyer.', policies.returns.lines[1], policies.returns.lines[2]]],
  ];
  return `<section class="faq pfaq section" data-section="faq" aria-labelledby="pfaq-h">
  <div class="container faq__in">
    <h2 class="t-h2 faq__h" id="pfaq-h">Frequently Asked Questions</h2>
    <div class="faq__list">
      ${qa.map(([q, a]) => `<details class="faq__i">
        <summary class="faq__q"><span>${escapeHtml(q)}</span><span class="faq__chev" aria-hidden="true">${icon.down()}</span></summary>
        <div class="faq__a">${a.map((t) => `<p>${keep(t)}</p>`).join('')}</div>
      </details>`).join('\n      ')}
    </div>
    <p class="faq__more">The full policies: <a class="link link--block" ${liveAttrs('/policies/shipping-policy')}>Shipping${liveMark()}</a> · <a class="link link--block" ${liveAttrs('/policies/refund-policy')}>Refund${liveMark()}</a></p>
  </div>
</section>`;
}
