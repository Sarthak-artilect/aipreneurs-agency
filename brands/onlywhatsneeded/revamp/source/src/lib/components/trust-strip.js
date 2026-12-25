// Trust strip (V2-PLAN §3 "Trust strip near the top"; CRO audit item 4). Shopify port: snippets/trust-strip.liquid.
// One ruled strip, four facts, each verbatim or a short form of a verbatim policy line (the full line sits in the
// title attribute and in lib/brand.js with its source): 7 Critical Lab Tests PASSED (printed on every pouch; the
// stamp carries PASSED) · cancel before delivery (pages__faqs.md / refunds-policy.md) · 7-day replacement if wrong,
// missing or damaged (refunds-policy.md) · UPI & Cards Accepted (the live product page's payment line). No Delivery
// cell (W2: no placeholder above the footer; the delivery gap is in the footer's details list). Phones: a 2 x 2 ruled
// grid, labels wrap at word breaks; desktop: one row with dividers.
import { escapeHtml } from '../data.js';
import { brand, policies } from '../brand.js';
import { stamp } from './stamp.js';

export function trustStrip({ cls = '', id = '' } = {}) {
  const tests = brand.lines.sevenPassed.text.replace(/\s*PASSED$/, '');
  return `<ul class="trust${cls ? ` ${cls}` : ''}"${id ? ` id="${id}"` : ''} role="list" aria-label="Before you order">
  <li class="trust__i trust__i--tests"><span class="trust__k">${escapeHtml(tests)}</span>${stamp({ small: true })}<span class="visually-hidden">PASSED</span></li>
  <li class="trust__i"><span class="trust__k" title="${escapeHtml(policies.cancel.lines[0])}">${escapeHtml(policies.cancel.summary)}</span></li>
  <li class="trust__i"><span class="trust__k" title="${escapeHtml(policies.returns.lines[1])}">${escapeHtml(policies.returns.short)}</span></li>
  <li class="trust__i"><span class="trust__k" title="${escapeHtml(brand.payment.source)}">${escapeHtml(brand.payment.short)}</span></li>
</ul>`;
}
