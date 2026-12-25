// FAQ: eight questions, every answer the owner's own (V11 and V10.6 drafts, confirmed 2026-11-30), including the three doubts
// about virality, accounts and video generation. All closed on load.
import './section.css';
import { launch } from '../../lib/samples.js';

export const name = 'faq';
const items = [
  ['What is Viralfind?', 'A content research and intelligence platform designed to help short-form creators discover standout Reels, learn from creative patterns and build original ideas.'],
  ['Which platforms does Viralfind support?', launch.platform.line],
  ['What are intelligence credits?', 'Credits represent an allowance for intelligence operations. Exact consumption rules will be confirmed with the commercial offering.'],
  ['How does creator monitoring work?', 'Monitoring is adaptive rather than guaranteed at a fixed refresh interval. The proposed plans support up to 15 or 50 monitored creators; refresh rules and coverage will be confirmed before launch.'],
  ['Can I try or buy Viralfind today?', 'You can explore the demo on this page without signing up. Billing is not connected, and commercial trial terms are not yet confirmed.'],
  ['Does Viralfind guarantee virality?', 'No. Results depend on your audience, execution, distribution and other factors.'],
  ['Do I need to connect my social account?', 'Viralfind is designed to work without connecting your social account. Optional connections will be described when available.'],
  ['Is Viralfind a video generator?', 'No. It helps you find and adapt ideas, not produce or publish finished videos.'],
];
export const render = () => `
<section class="fq" id="faq" aria-labelledby="fq-title">
  <div class="container fq__in">
    <div class="fq__head"><p class="eyebrow">Good to know</p><h2 class="h2" id="fq-title">Frequently asked questions.</h2></div>
    <div class="fq__list">
      ${items.map(([q, a], i) => `<details name="faq"><summary data-track="faq_open" data-track-value="${i + 1}">${q}</summary><p>${a}</p></details>`).join('')}
    </div>
  </div>
</section>`;
