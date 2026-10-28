// Port: static HTML partial; on Shopify, sections/how-it-works.liquid (3 step blocks; step 2 flagged "human").
// Default target: static HTML on Vercel (BRIEF A8 still open).
// How it works (DD §5 row 5, COPY.md Home row 5): Message us → the 30-min call (the marigold human node, the only
// marigold step) → your action plan, on the Plan Line (M2: CSS view() fill + initReveals nodes). Reply time is a
// visible placeholder (C23, S6).
import { policies } from '../../lib/brand.js';

const STEPS = [
  { title: 'Message us.', body: 'Tap Book a free call. WhatsApp opens with the message written. Add your brand or website and send.' },
  { title: 'A 30-min call, with us.', body: 'We go through your store, ads and workflows with you. People, not software.', human: true },
  { title: 'Your action plan.', body: 'You leave with what to fix or automate first.' },
];

export function render() {
  const steps = STEPS.map((s, i) => `<li class="how__step${s.human ? ' how__step--human' : ''}">
        <span class="how__node" aria-hidden="true" data-reveal></span>
        <h3 class="how__title"><span class="how__num">${i + 1}.</span> ${s.title}</h3>
        <p class="how__body">${s.body}</p>
      </li>`).join('\n      ');
  return `<section class="how" data-section="how-it-works" aria-labelledby="how-title">
  <div class="container how__inner">
    <header class="how__head" data-reveal>
      <h2 class="t-h2" id="how-title">How the audit works</h2>
      <p class="t-lead how__sub">Three steps. You only have to send one message.</p>
    </header>
    <div class="how__track">
      <span class="how__line" aria-hidden="true"><span class="how__fill"></span></span>
      <ol class="how__steps" role="list" data-reveal-group="120">
      ${steps}
      </ol>
    </div>
    <p class="how__reply t-small" data-reveal>We reply on WhatsApp within ${policies.replyTime} to fix a time.</p>
  </div>
</section>`;
}
