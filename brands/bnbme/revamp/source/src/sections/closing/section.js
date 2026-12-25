// Shopify port: sections/home-closing.liquid. Plan row `closing` (choose, 0.4 screen; phone 272 px): the page ends on the guest action. "Pick your dates", the hero's search component over a strip of the
// Palm home (the bookend to the hero's day view), "Search 73 Dubai homes" with the proof line beside the button.
import { escapeHtml, img, lqipStyle } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';
import { searchCard } from '../hero/search.js';

export function render({ home: h }) {
  const f = '1-bedroom-apartment-palm-jumeirah-dubai-c6fbb-1';
  const s = (ext) => [480, 960].map((w) => `${img(`${f}-s${w}.${ext}`)} ${w}w`).join(', ');
  const proof = `<p class="close__rate"><span class="hero__star" aria-hidden="true">★</span> ${escapeHtml(brand.rating.line).replace(' guest reviews', '<br>guest reviews')}</p>`;
  return `<section class="close" data-section="closing" aria-labelledby="close-h">
  <h2 class="close__h" id="close-h">Pick your dates</h2>
  <div class="close__strip"${lqipStyle(`${f}.webp`)}><picture><source type="image/avif" srcset="${s('avif')}" sizes="100vw"><img src="${img(`${f}-s960.webp`)}" srcset="${s('webp')}" sizes="100vw" width="960" height="200" alt="Beachfront 1BR Apartment at Palm Jumeirah" loading="lazy" decoding="async"></picture></div>
  ${searchCard(h, { track: 'home_closing_search', row: proof })}
</section>`;
}
