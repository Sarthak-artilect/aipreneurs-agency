// Shopify port: n/a (Pique is not a store). Port: static HTML section / Next.js <Safety/> / Framer section.
// #7 Safety (PAGE-PLAN §2b #7, owner decision 2, New Leaf). The #1 category fear, named as the headline (ledger #21),
// with three question cards (ledger #22). The answers do not exist yet: each is one visible [needs client input] line
// (must be answered before launch). No Meta, partner, API or compliance badge. Calm and factual: a quiet reveal only
// (CSS [data-reveal], the same on phone and desktop). Desktop: the question left, the cards right. Phone: stacked.
import { PAGE } from '../../lib/brand.js';
import { needsInput } from '../../lib/data.js';

const S = PAGE.safety;
const ICONS = [
  '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>',
  '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11.5a7.5 7.5 0 0 1-10.9 6.7L4 19.5l1.3-4.6A7.5 7.5 0 1 1 20 11.5Z"/><path d="m9 11.6 2 2 4-4.2"/></svg>',
  '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="10.5" width="14" height="9.5" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/></svg>',
];

export function render() {
  return `
<section class="sec sa" id="safety" data-section="safety" aria-labelledby="sa-title">
  <div class="sec__in sa__grid">
    <h2 class="sec__h sa__h" id="sa-title">${S.title}</h2>
    <ul class="sa__cards" role="list" data-reveal-group="90">${S.questions.map((q, i) => `
      <li class="sa__card card" data-reveal><span class="sa__ic">${ICONS[i]}</span><h3 class="sa__q">${q}</h3><p class="sa__a">${needsInput('answer')}</p></li>`).join('')}
    </ul>
  </div>
</section>`;
}
