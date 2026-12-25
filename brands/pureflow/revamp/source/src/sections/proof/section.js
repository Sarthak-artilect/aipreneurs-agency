// Shopify port: sections/proof.liquid (blocks: quote + name + role; review counts from product metafields). Home 9
// (CRO-SPEC H6). The brand's own "As Seen on Shark Tank India · Season 5" stamp (no deal outcome), review counts verbatim
// per product (content/products__*.md; no star average until the client confirms one), and four expert quotes verbatim
// with name and role (content/home.md). The live typos are kept until the client signs off (open question). No photos,
// no press logos (no article links). Snap rail on phones, 2 × 2 from 768 px. Quiet reveal.
import { escapeHtml, linkAttrs } from '../../lib/data.js';
import { LIVE_MARK } from '../../lib/shell.js';
import { brand } from '../../lib/brand.js';
import { cardsFor, cardData } from '../../lib/catalogue.js';
import { miniCard } from '../../lib/card.js';

const QUOTES = [
  { q: 'People are using nasal strips in gym, while running and sleeping. Do they really help? Yes they do!', n: 'Dr. Satish K. Bhalgat', r: 'Obstructive Sleep Apnea Specialist' },
  { q: 'As a longevity doctor, I recently tried PureFlow Nasal Strips and I didn\'t expect such small strips too make such a big difference!', n: 'Dr. Abhinav Garg', r: 'MD | PGD Endocrinology (UK)' },
  { q: 'A lot of patients come to me with snoring and sinus issues and I recommend them PureFlow Nasal Strips and Mouth Tape.', n: 'Dr. Richa S Gupta', r: 'ENT Specialist' },
  { q: 'My Sleep was disturbed for past 3 years, but after using PureFlow Nasal Strips I am getting continous Deep Sleep!', n: 'Hritwik Seth', r: 'Wellness Expert' },
];
const COUNTED = ['pureflow-nasal-strips', 'pureflow-nasal-strips-classic', 'pureflow-mouth-tape', 'deep-sleep-pillow-by-pureflow', 'pureflow-junior-nasal-strips'];

export function render() {
  return `
<section class="proof section" data-section="proof" aria-labelledby="proof-h">
  <div class="container">
    <div class="proof__top">
      <p class="proof__stamp">${escapeHtml(brand.sharkTank).split(' · ').map((t) => `<span class="nw">${t}</span>`).join('<span class="proof__dot"> · </span>')}</p>
      <h2 class="t-h2" id="proof-h">What doctors and experts say</h2>
    </div>
    <ul class="proof__quotes" role="list" data-reveal-group="90">
      ${QUOTES.map((x) => `<li class="proof__q" data-reveal>
        <blockquote><p>“${escapeHtml(x.q)}”</p></blockquote>
        <p class="proof__who"><strong>${escapeHtml(x.n)}</strong><span>${escapeHtml(x.r)}</span></p>
      </li>`).join('')}
    </ul>
    <div class="proof__below">
    <div class="proof__counts">
      <h3 class="proof__h3">Reviews on pureflowtape.com</h3>
      <ul role="list">
        ${cardsFor(COUNTED).map((c) => `<li><a class="proof__row" ${linkAttrs(c.live)}><span>${escapeHtml(c.title)}${c.href ? '' : LIVE_MARK}</span><span class="t-readout">${c.reviews} reviews</span></a></li>`).join('')}
      </ul>
    </div>
    <ul class="mcards proof__buy" role="list">${miniCard(cardData('pureflow-nasal-strips'), { track: 'home_proof_add' })}</ul>
    </div>
  </div>
</section>`;
}
