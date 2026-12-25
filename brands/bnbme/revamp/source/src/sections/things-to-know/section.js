// Port: components/product/ThingsToKnow.tsx. Plan row `things-to-know` (0.6 screen, closed): cancellation (both rates), check-in, house rules
// (this home's own rules, the tourism fee with a [needs client input] tag) and two FAQ answers. Each answer quotes the home's page,
// cancellation-policy.md or faq.md. Closed <details> on shade; the block-size transition is CSS (interpolate-size where supported).
import { escapeHtml } from '../../lib/data.js';
import { policies } from '../../lib/brand.js';

export function render({ pdp: p } = {}) {
  const c = policies.cancellation;
  const items = [
    ['Cancellation', `<p>${escapeHtml(c.refundable)}</p><p>${escapeHtml(c.nonRefundable)}</p><p>${escapeHtml(c.extras)}</p>`],
    ['Check-in', `<p>${escapeHtml(policies.checkIn.times)}. ${escapeHtml(policies.checkIn.self)}. Guest ID is required before arrival and we ask for it by message.</p>`],
    ['House rules', `<p>${escapeHtml(policies.houseRules)} A refundable card hold covers damage, released after check-out.</p>
      ${p?.tourismFee ? `<p>As per the Dubai laws, an additional Dubai Tourism Fee amount of AED 15 per night stay is chargeable. This amount can be transferred once booking is confirmed and before check in. <span class="pdp-tag">[Whether AED 15 a night is in the 3-night price: needs client input]</span></p>` : '<p><span class="pdp-tag">[Tourism fee for this home: needs client input]</span></p>'}${!p?.pets ? '' : p.petFee ? '\n      <p>Additional Fee for pets is applicable as 100 USD for cleaning and an additional 1,000 AED refundable deposit.</p>' : '\n      <p>Pets are welcome. <span class="pdp-tag">[Pet fee: needs client input]</span></p>'}`],
    ['Do I need an account?', `<p>${escapeHtml(policies.account)}</p>`],
    ['Can I check in early?', `<p>${escapeHtml(policies.earlyCheckIn)} <span class="pdp-tag">[Extras and prices: needs client input]</span></p>`],
  ];
  return `<section class="pdp-ttk" data-section="things-to-know" aria-labelledby="ttk-h"><div class="pdp-ttk__in">
  <h2 class="pdp-h2" id="ttk-h">Things to know</h2>
  <div class="pdp-ttk__l">${items.map(([q, a]) => `<details class="pdp-q"><summary>${escapeHtml(q)}</summary><div class="pdp-q__a">${a}</div></details>`).join('')}</div>
</div></section>`;
}
