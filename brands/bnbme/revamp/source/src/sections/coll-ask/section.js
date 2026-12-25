// Shopify port: sections/collection-ask-for-dates.liquid. Plan row `ask-for-dates` (0.8 screen closed): "17 more Dubai homes are priced on request";
// the 4 best reviewed as compact cards labelled "Price on request" (Downtown 46d40 first, then by review count), "Show all 17", and one
// "Ask for your dates on WhatsApp" button whose message carries the picked dates and guests (it follows the state). Always below every priced card,
// also after "Show more". No price, rate or availability is shown for these homes. How they are booked is an open question for the owner.
import { escapeHtml, needsInput } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';
import { homeCard } from '../../lib/card.js';

const OPTS = { track: 'collection_card_open', compact: true, sizes: '112px' };
export const askItem = (r) => `<li class="cards__i">${homeCard(r, OPTS)}</li>`;

export function render({ col }) {
  return `<section class="coll-ask" data-section="ask-for-dates" aria-labelledby="ask-h">
  <h2 class="coll-ask__h" id="ask-h" data-ask-h>${col.askCount} more Dubai homes are priced on request</h2>
  <ul class="asks" role="list" data-list="ask">${col.askFour.map(askItem).join('')}</ul>
  <div class="coll-ask__act">
    <button class="btn btn--ghost" type="button" data-ask-all data-track="collection_ask_all" aria-expanded="false">Show all ${col.askCount}</button>
    <a class="btn btn--solid" href="${brand.whatsappBare}?text=${encodeURIComponent('Hello bnbme, I have a question about a stay. I would like to ask for dates on a Dubai home. Guests: 2.')}" target="_blank" rel="noopener" data-track="collection_ask_whatsapp" data-wa-ask>Ask for your dates on WhatsApp</a>
  </div>
  <p class="coll-ask__n">${needsInput('How these homes are booked')}</p>
</section>`;
}

const fmt = (iso) => new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' });
/** The WhatsApp text: the live site's own opening line, then what the visitor picked. */
export function waText(s) {
  const dates = s.in ? ` Dates: ${fmt(s.in)} to ${fmt(s.out)}.` : ' Dates: not chosen yet.';
  return `Hello bnbme, I have a question about a stay. I would like to ask for dates on a Dubai home.${dates} Guests: ${s.guests}.`;
}

export function mount(el) {
  const wa = el.querySelector('[data-wa-ask]');
  addEventListener('coll:state', (e) => { wa.href = `${brand.whatsappBare}?text=${encodeURIComponent(waText(e.detail))}`; });
}
