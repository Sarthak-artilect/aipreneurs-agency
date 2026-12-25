// Shopify port: sections/product-reviews.liquid (the reviews app block) + sections/expert-quotes.liquid (blocks: quote,
// name, role). Product 8–9 (DESIGN-DIRECTION §5 Product rows 8, 9; CRO-SPEC P15). "5012 reviews" verbatim
// (content/products__pureflow-nasal-strips.md); no star average and no distribution bars until the client confirms them
// (open question: one placeholder); no review quotes until the client sends an export. "Write a review" shows a toast
// (preview). The four expert quotes are verbatim with name and role (content/products__pureflow-nasal-strips.md,
// content/home.md); the live typos are kept until the client signs off. Snap rail on phones, 2 × 2 from 768 px (styles
// shared with the home proof section). Quiet reveal.
import { escapeHtml, needsInput, LIVE_ORIGIN } from '../../lib/data.js';
import { LIVE_MARK } from '../../lib/shell.js';
import { cardData } from '../../lib/catalogue.js';
import { toast } from '../../lib/ui.js';

const QUOTES = [
  { q: 'People are using nasal strips in gym, while running and sleeping. Do they really help? Yes they do!', n: 'Dr. Satish K. Bhalgat', r: 'Obstructive Sleep Apnea Specialist' },
  { q: 'As a longevity doctor, I recently tried PureFlow Nasal Strips and I didn\'t expect such small strips too make such a big difference!', n: 'Dr. Abhinav Garg', r: 'MD | PGD Endocrinology (UK)' },
  { q: 'A lot of patients come to me with snoring and sinus issues and I recommend them PureFlow Nasal Strips and Mouth Tape.', n: 'Dr. Richa S Gupta', r: 'ENT Specialist' },
  { q: 'My Sleep was disturbed for past 3 years, but after using PureFlow Nasal Strips I am getting continous Deep Sleep!', n: 'Hritwik Seth', r: 'Wellness Expert' },
];

export function render() {
  const c = cardData('pureflow-nasal-strips');
  return `
<section class="prv" id="reviews" data-section="pdp-reviews" aria-labelledby="prv-h">
  <div class="container">
    <div class="prv__sum">
      <div class="prv__count">
        <p class="t-eyebrow">Reviews</p>
        <h2 class="prv__h" id="prv-h"><span class="t-mono">${c.reviews}</span> reviews</h2>
        <p class="prv__rate">${needsInput('Average rating')}</p>
      </div>
      <div class="prv__acts">
        <a class="btn btn--ghost prv__read" href="${LIVE_ORIGIN}/products/${c.handle}" target="_blank" rel="noopener" data-track="pdp_reviews_live">Read them on pureflowtape.com${LIVE_MARK}</a>
        <button class="link-arrow prv__write" type="button" data-write data-track="pdp_review_write">Write a review</button>
      </div>
    </div>
    <div class="proof prv__experts">
      <h3 class="t-h3 prv__eh">Trusted by Doctors & Experts</h3>
      <ul class="proof__quotes" role="list" data-reveal-group="90">
        ${QUOTES.map((x) => `<li class="proof__q" data-reveal>
          <blockquote><p>“${escapeHtml(x.q)}”</p></blockquote>
          <p class="proof__who"><strong>${escapeHtml(x.n)}</strong><span>${escapeHtml(x.r)}</span></p>
        </li>`).join('')}
      </ul>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  el.querySelector('[data-write]')?.addEventListener('click', () => toast('Reviews are written on the live store, not in this preview'));
}
