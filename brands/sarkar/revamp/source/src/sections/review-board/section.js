// Shopify port: sections/reviews-summary.liquid (Judge.me widget restyled: per-product star distribution blocks +
// featured review blocks). DESIGN-DIRECTION §5 home #9 and §6 review-line rule: star distributions for all four pieces,
// verbatim counts and the percentages as stated on each product page (content/products__<piece>.md); "4.0 · 1,186 reviews"
// for Orion only (live screenshot); the others show the count (sum of their own distribution) and no average.
// Card header: one line on all four (name + "N reviews"); Orion's 4.0 is a small aside that keeps the row height.
// 1-star shares are shown, never hidden (Regal 27 %). Three review texts quoted verbatim, one of them critical.
// Motion: bars fill on enter (lib/motion meterFill: .cmeter → .is-filled). Reduced motion: filled at once.
import './section.css';
import { escapeHtml, linkAttrs } from '../../lib/data.js';
import { PIECES, PIECE_ORDER } from '../../lib/pieces.js';
import { meterFill } from '../../lib/motion.js';

// Percentages exactly as printed beside the counts on each product page ("5 stars: 535 (55%)" …).
const PCT = { throne: [55, 16, 9, 7, 14], regal: [46, 16, 6, 7, 25], noble: [58, 17, 7, 5, 14], orion: [56, 18, 9, 5, 12] };
// Verbatim review texts with the reviewer name as shown (content/products__orion.md, products__throne.md).
const QUOTES = [
  { piece: 'throne', name: 'Hetvi', text: 'I ordered The Throne perfume for my dad and he absolutely loved it! The smell is very royal and it’s amazing!' },
  { piece: 'orion', name: 'Madhav vyws', text: 'Very fresh and refreshing and very clean and smooth vibe but I have 1 problem with bottle it slips from hand while applying otherwise it’s very good' },
  { piece: 'orion', name: 'Hishaan .', text: 'Smells good but doesn’t last long' },
];

function board(key) {
  const p = PIECES[key];
  const stars = p.reviews.stars;
  return `<li class="rev__cell" data-piece="${key}">
    <div class="rev__top">
      <h3 class="rev__name"><a ${linkAttrs(`/products/${p.handle}`)}>${escapeHtml(p.name)}</a></h3>
      <p class="review-line rev__count">${p.reviews.count.toLocaleString('en-IN')} reviews${p.reviews.average ? `<span class="rev__avg"><span class="visually-hidden">, average </span>${escapeHtml(p.reviews.average)}<span aria-hidden="true">★</span></span>` : ''}</p>
    </div>
    <dl class="rev__bars">
      ${stars.map((n, i) => `<div class="rev__row">
        <dt>${5 - i}<span aria-hidden="true">★</span><span class="visually-hidden"> star${5 - i === 1 ? '' : 's'}</span></dt>
        <dd><span class="cmeter" style="--v:${PCT[key][i] / 100}" aria-hidden="true"><i></i></span><span class="rev__n">${n.toLocaleString('en-IN')} <span class="rev__pct">(${PCT[key][i]}%)</span></span></dd>
      </div>`).join('')}
    </dl>
  </li>`;
}

export function render() {
  return `<section class="rev" id="reviews" data-square="light" aria-labelledby="rev-title">
  <div class="container">
    <div class="rev__head">
      <p class="t-label">Reviews</p>
      <h2 class="t-h2" id="rev-title">Every star, counted.</h2>
      <p class="t-small t-soft t-measure">Star counts and shares from each product page, one-star reviews included.</p>
    </div>
    <ul class="rev__grid" role="list">${PIECE_ORDER.map(board).join('')}</ul>
    <ul class="rev__quotes" role="list">
      ${QUOTES.map((q) => `<li><figure>
        <blockquote><p>“${escapeHtml(q.text)}”</p></blockquote>
        <figcaption><span>${escapeHtml(q.name)}</span><span class="rev__on" data-piece="${q.piece}"><span class="pdot" aria-hidden="true"></span>on ${escapeHtml(PIECES[q.piece].name)}</span></figcaption>
      </figure></li>`).join('')}
    </ul>
  </div>
</section>`;
}

export function mount(el) { meterFill(el); }
