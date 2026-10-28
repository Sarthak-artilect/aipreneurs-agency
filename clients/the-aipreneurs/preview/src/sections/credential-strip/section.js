// Port: static HTML partial; on Shopify, sections/credential-strip.liquid (blocks: person + exact line).
// Default target: static HTML on Vercel (BRIEF A8 still open).
// Credential strip (DD §5 row 3, COPY.md Home row 3). Exact lines only (COPY C10, C11): no logos, the ₹200 Cr+ brand
// stays unnamed, the third slot is a visible placeholder (C27). Placed right after the audit CTA (the Three Lanes
// stage has to sit directly under the hero text at first paint, DD §1.6), so the proof sits next to the ask.
import { brand } from '../../lib/brand.js';
import { needsInput } from '../../lib/data.js';
import { planLine } from '../../lib/plan-line.js';

export function render() {
  const { rohit, team } = brand.credentials;
  return `<section class="creds" data-section="credential-strip" aria-labelledby="creds-title">
  ${planLine()}
  <div class="container">
    <h2 class="visually-hidden" id="creds-title">Who’s behind The AiPreneurs</h2>
    <ul class="creds__list" role="list" data-reveal-group="90">
      <li class="creds__row" data-reveal><span class="creds__who t-lane">${rohit.person}</span><span class="creds__line">${rohit.line}</span></li>
      <li class="creds__row" data-reveal><span class="creds__who t-lane">${team.person}</span><span class="creds__line">${team.line}</span></li>
      <li class="creds__row creds__row--slot" data-reveal>${needsInput('client proof')}</li>
    </ul>
  </div>
</section>`;
}
