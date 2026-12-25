// Port: components/product/StayTerms.tsx. Plan row `stay-terms` (0.5 screen, phone ≤ 422 px): "the folio", a hotel bill of the
// arrival, payment and fee lines, every one word for word or a faithful short form of the home's page, cancellation-policy.md or
// faq.md. The Reserve bar starts here (section reserve-bar). One placeholder line for the folio: the damage-hold amount and whether the tourism fee applies (owner questions, SELL-PLAN openQuestions).
import { escapeHtml, needsInput } from '../../lib/data.js';
import { policies } from '../../lib/brand.js';

export function render({ pdp: p } = {}) {
  const rows = [
    ['Check-in', policies.checkIn.times],
    ['Arrival', policies.checkIn.self],
    ['Address', policies.checkIn.address],
    ['Refundable rate', '25% when you book; the balance the day it stops being refundable'],
    ['Non-refundable', 'Paid in full when you book'],
    ['Damage hold', 'A refundable card hold, released after check-out'],
    // Fees only where this home's own page states them; elsewhere a visible owner question (SELL-PLAN openQuestions).
    ...(p?.pets ? [p.petFee ? ['Pets', 'USD 100 cleaning and an AED 1,000 refundable deposit'] : ['Pets', 'Welcome']] : []),
    // the tourism row only where this home's page states it (fact check 2026-11-29); what is unconfirmed is named once, in the folio's one tag below
    ...(p?.tourismFee ? [['Dubai tourism fee', 'AED 15 a night']] : []),
  ];
  return `<section class="pdp-terms" data-section="stay-terms" aria-labelledby="terms-h">
  <div class="pdp-folio">
    <h2 class="pdp-folio__h" id="terms-h">Before you book</h2>
    <dl class="pdp-folio__l">${rows.map(([k, v, tag = '']) => `<div class="pdp-folio__r"><dt>${escapeHtml(k)}</dt><dd>${escapeHtml(v)}${tag ? `${v ? ' ' : ''}${tag}` : ''}</dd></div>`).join('')}</dl>
    <p class="pdp-folio__q">${needsInput(p?.tourismFee ? 'Whether AED 15 a night is in the 3-night price, the pet fee and the hold amount' : 'Tourism fee, pet fee and hold amount')}</p>
  </div>
</section>`;
}
