// Shopify port: n/a (Pique is not a store). Port: static HTML section / Next.js <Plans/> / Framer section.
// #9 Plans (PAGE-PLAN §2b #9, New Leaf). Eyebrow "Business Model" (brief heading), heading "Plans" (ledger #24), sub =
// brand.json why_it_wins[3]; the three brand.json business_model lines as three equal cards (no featured plan: no prices
// exist), one "Prices:" line with a visible gap under them (6b fix L4); one "Join the waitlist" under the cards (opens the sheet). The cost shape before
// the final ask, without inventing a number. Quiet reveal only (CSS [data-reveal], phone = desktop). Desktop: 3 equal
// cards, the CTA centred under. Phone: 3 compact stacked cards (not a rail: nothing hidden), the CTA under. The CTA is a
// secondary (outline) button at every width: #8's solid ask is less than a screen above it (one solid ask a screen).
import { escapeHtml, needsInput } from '../../lib/data.js';
import { brand, HEADINGS, PAGE } from '../../lib/brand.js';
import { leafGlyph } from '../../lib/logo.js';

export function render() {
  return `
<section class="sec band pl" id="plans" data-section="plans" aria-labelledby="pl-title">
  <div class="sec__in">
    <div class="pl__head">
      <p class="sec__eyebrow">${HEADINGS.model}</p>
      <h2 class="sec__h" id="pl-title">${PAGE.plans.title}</h2>
      <p class="sec__lead">${escapeHtml(brand.whyItWins[3])}</p>
    </div>
    <ul class="pl__cards" role="list" data-reveal-group="90">${brand.businessModel.map((m, i) => `
      <li class="pl__card card" data-reveal><p class="pl__n num">0${i + 1}</p><h3 class="pl__name">${escapeHtml(m)}</h3></li>`).join('')}
    </ul>
    <p class="pl__price"><span>${PAGE.plans.price}</span> ${needsInput()}</p>
    <div class="pl__cta"><a class="btn pl__btn" href="#waitlist" data-join data-track="cta_waitlist_plans">${leafGlyph}${escapeHtml(brand.cta)}</a></div>
  </div>
</section>`;
}
