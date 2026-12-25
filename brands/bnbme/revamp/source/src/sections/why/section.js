// Shopify port: sections/home-why.liquid. Plan row `why` (explain, 0.6 screen; phone limit 506 px): "Why book with bnbme", the four reasons word for word from content/home.md, numbered 01 to 04.
// The offer that exists sits inside reason 04's own line ("No platform fee on top, and extras you cannot buy anywhere else"), the extras named as content/faq.md names them, no price.
// One story line from content/about.md as a hotelier's note in Kalam (22 words), written in once (§4.8). No founder face or name (none in source).
import { escapeHtml } from '../../lib/data.js';

const REASONS = [
  ['Hoteliers, not landlords', 'The home is cleaned and checked to a hotel standard before every stay.'],
  ['A person, in minutes', 'Message us any hour and someone in Dubai answers, not a bot.'],
  ['Licensed and insured', 'DTCM licensed, every home registered, every stay covered.'],
  ['Better booked direct', 'No platform fee on top, and extras you cannot buy anywhere else. Early check-in and late check-out are offered as extras after you book.'],
];
export const STORY = 'bnbme started in Dubai in 2018 with a simple idea: a holiday home should feel as cared for as a good hotel room.'; // content/about.md

export function render() {
  return `<section class="why home-sec" data-section="why" aria-labelledby="why-h">
  <h2 class="sec-h" id="why-h" data-reveal>Why book with bnbme</h2>
  <ol class="why__list" role="list" data-reveal-group="90">${REASONS.map(([t, l], i) => `<li class="why__i" data-reveal><span class="why__n" aria-hidden="true">0${i + 1}</span><h3 class="why__t">${escapeHtml(t)}</h3><p class="why__l">${escapeHtml(l)}</p></li>`).join('')}</ol>
  <p class="why__note hand" data-reveal="ink" data-reveal-at=".6">${escapeHtml(STORY)}</p>
</section>`;
}
