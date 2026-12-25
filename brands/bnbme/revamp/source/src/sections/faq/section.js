// Shopify port: sections/home-faq.liquid. Plan row `faq` (reassure, 0.7 screen): five questions, closed by default, each answer word for word or a faithful short form of
// content/faq.md, content/cancellation-policy.md or the Palm home's page. "Is the price I see the price I pay?" waits for the owner's fee answer (SELL-PLAN open question 1).
import { escapeHtml } from '../../lib/data.js';
import { policies } from '../../lib/brand.js';

const c = policies.cancellation;
export const QA = [
  ['What if my plans change?', `Every home offers two rates. Refundable rate: ${c.refundable} Non-refundable rate: ${c.nonRefundable}`],
  ['When can I check in?', `On the Palm home: ${policies.checkIn.times}. ${policies.checkIn.self}: a code sent to you, so arrive whenever your flight lands. ${policies.checkIn.address}. Each home states its own times.`],
  ['Do I need an account?', policies.account],
  ['What is the damage hold?', policies.damageHold],
  ['Can I check in early?', policies.earlyCheckIn],
];

export function render() {
  return `<section class="faq home-sec" data-section="faq" aria-labelledby="faq-h">
  <h2 class="sec-h" id="faq-h">Before you book</h2>
  <div class="faq__list">${QA.map(([q, a]) => `<details class="faq__d"><summary class="faq__q" data-track="home_faq_open">${escapeHtml(q)}</summary><p class="faq__a">${escapeHtml(a)}</p></details>`).join('')}</div>
</section>`;
}
