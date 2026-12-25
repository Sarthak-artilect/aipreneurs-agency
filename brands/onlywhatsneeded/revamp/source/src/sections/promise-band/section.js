// Platform port: custom component (policy strip). Shopify-style: sections/promise-band.liquid (text blocks + links).
// Promise band (DESIGN-DIRECTION §5 home row 12; KK promise-band / Underneat trust-strip pattern). Cancel and replacement
// lines verbatim from content/pages__faqs.md and refunds-policy.md (via lib/brand.js policies), including the no-returns
// line; contact from pages__faqs.md / contactus.md. Delivery time and shipping fee are not in source/: placeholder.
import { brand, policies } from '../../lib/brand.js';
import { escapeHtml, linkAttrs } from '../../lib/data.js';

export function render() {
  const c = brand.contact;
  const cell = (k, title, body) => `<li class="promise__cell"><p class="promise__k t-num">${k}</p><h3 class="promise__t">${title}</h3>${body}</li>`;
  return `
<section class="promise section" aria-labelledby="promise-h">
  <div class="container">
    <h2 class="t-eyebrow" id="promise-h">Before you order</h2>
    <ul class="promise__grid" role="list">
      ${cell('A', escapeHtml(policies.cancel.summary), `<p>${escapeHtml(policies.cancel.lines[0])}</p>`)}
      ${cell('B', escapeHtml(policies.returns.summary), `<p>${escapeHtml(policies.returns.lines[0])}</p><p><a class="link-underline" ${linkAttrs('/refunds-policy')}>Returns &amp; Refunds</a></p>`)}
      ${cell('C', 'Questions? Write to us.', `<p><a class="link-underline" href="${c.emailHref}">${escapeHtml(c.email)}</a></p><p><a class="link-underline" href="${c.whatsappHref}" target="_blank" rel="noopener">WhatsApp ${escapeHtml(c.whatsapp)}</a> · ${escapeHtml(c.hours)}</p>`)}
    </ul>
    <p class="promise__ship t-mono">Delivery: ${policies.shipping.placeholder}</p>
  </div>
</section>`;
}
