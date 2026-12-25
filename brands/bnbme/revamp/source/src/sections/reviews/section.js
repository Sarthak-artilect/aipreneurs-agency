// Shopify port: sections/home-reviews.liquid. Plan row `reviews` (prove, 0.8 screen): "4.8 out of 5 across 1,272 reviews on Airbnb and Booking.com" (content/home.md), one lead quote and
// two smaller ones, each word for word from the page of a priced Dubai home with first name, month, platform and a link to that home. Bijan's complaint (wifi, leakage) is not shown.
import { escapeHtml, linkAttrs, ext } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';

// Verbatim from source/content/properties__<handle>.md ("What guests said about this home"); the lead is the last two sentences of Akzholtoi's review.
const LEAD = { name: 'Akzholtoi', when: 'March 2026', handle: '1-bedroom-apartment-palm-jumeirah-dubai-c6fbb', home: 'Beachfront 1BR Apartment at Palm Jumeirah',
  text: 'The community is clean, looks newly renovated, the amenities and private beach is well maintained with a service from the hotel. You living in apartment feeling like you’re at home and yet you have a hotel service at your doorstep.' };
const SMALL = [
  { name: 'Mohamed', when: 'May 2026', handle: '2-bedroom-apartment-business-bay-dubai-6b774', home: '2 bedroom apartment in Business Bay',
    text: 'There’s a guy his name is Varun, he’s very polite, very nice, and respectful, he waits for me an hour to ensure that I have a smooth check in.' },
  { name: 'Süeda', when: 'October 2026', handle: '1-bedroom-apartment-dubai-marina-8f022', home: 'Beach Access: 1BR Apartment w/ City Views',
    text: '…The apartment was very clean, well-maintained, and exactly as expected. The check-in process was smooth and hassle-free…' },
];
const by = (q) => `<span class="q__by"><strong>${escapeHtml(q.name)}</strong> · ${q.when} · Airbnb 5/5</span>`;
const home = (q, label) => `<a class="sec-link q__home" ${linkAttrs(`/properties/${q.handle}`)} data-track="home_review_open" data-track-value="${q.handle}">${label}${ext(`/properties/${q.handle}`)}</a>`;

export function render({ pdp: p } = {}) {
  const r = brand.rating;
  if (p && !p.main) { // another home's page: its own figure from products.json (no quote is copied from another home's page)
    return `<section class="rev home-sec rev--home" data-section="reviews" id="reviews" aria-labelledby="rev-h">
  <h2 class="rev__h" id="rev-h">${p.rating ? `<span class="rev__num">${escapeHtml(p.rating)}</span><span class="rev__t">out of 5 from ${p.reviews} review${p.reviews === 1 ? '' : 's'} of this home</span>` : '<span class="rev__t">No guest reviews of this home yet</span>'}</h2>
  <p class="rev__note">${escapeHtml(r.long)}.</p>
</section>`;
  }
  return `<section class="rev home-sec" data-section="reviews" id="reviews" aria-labelledby="rev-h">
  <h2 class="rev__h" id="rev-h"><span class="rev__num" data-reveal="open" data-reveal-at=".5">${r.score}</span><span class="rev__t" data-reveal>${escapeHtml(r.long.replace(`${r.score} `, ''))}</span></h2>
  <figure class="q q--lead" data-reveal>
    <blockquote><p>…${escapeHtml(LEAD.text)}</p></blockquote>
    <figcaption>${by(LEAD)}<br>${home(LEAD, 'Read in full')}</figcaption>
  </figure>
  <div class="rev__small" data-rail>${SMALL.map((q) => `<figure class="q q--small"><blockquote><p>${escapeHtml(q.text)}</p></blockquote><figcaption>${by(q)}<br>${home(q, escapeHtml(q.home))}</figcaption></figure>`).join('')}</div>
</section>`;
}
