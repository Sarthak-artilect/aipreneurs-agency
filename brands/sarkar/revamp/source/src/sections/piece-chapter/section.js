// Shopify port: sections/piece-chapter.liquid ("piece" select setting + product picker; scene image pickers for
// desktop / phone; text from product metafields custom.triplet, custom.occasion, custom.smells_like, custom.notes_*,
// custom.wear). DESIGN-DIRECTION §5 home #5, signature §4.2 "Four Pieces": one chapter per piece on its own
// --piece-deep square; scene (no persona photo: he has handed the board over), triplet, one label line (the product-page
// eyebrow, e.g. "UNISEX CITRUS PARFUM"; the home.md family lines are not shown, Noble's conflicts, §6 client Q9), occasion line,
// "It smells like …", top / heart / base notes, wear time verbatim, live price + struck was-price, Add to Cart.
// All strings verbatim via lib/pieces.js (content/home.md, content/products__<piece>.md). Noble's "Confiner" is the
// live-site typo, kept and flagged to the client.
// Motion: scene clip reveal (initReveals, [data-reveal="clip"]), triplet wordRise then a one-shot weight step
// 300 → 700 (CSS transition), price + ATC fade up; pieceToggle sets html[data-piece] while the chapter is mid-screen.
import './section.css';
import { escapeHtml, img, lqipStyle, linkAttrs, priceBlock } from '../../lib/data.js';
import { PIECES, PIECE_ORDER } from '../../lib/pieces.js';
import { pieceToggle, wordRise } from '../../lib/motion.js';

/** Scenes per piece (§2 imagery): desktop source (wide) + phone source (portrait). */
const SCENES = {
  throne: { phone: ['home-image-4.webp', 780, 1387], desk: ['home-image-3.webp', 1400, 788], alt: 'Throne, the chess-king bottle', pos: '50% 45%' },
  regal: { phone: ['regal-7.webp', 1000, 1000], alt: 'Regal, the chess-king bottle', pos: '50% 50%' },
  noble: { phone: ['noble-9.webp', 1000, 1000], alt: 'Noble, the chess-king bottle', pos: '50% 50%' },
  orion: { phone: ['home-image-7.webp', 780, 1387], desk: ['home-image-5.webp', 1400, 788], alt: 'Orion, the chess-king bottle', pos: '55% 50%' },
};
const SQUARE = { throne: 'a1', regal: 'b1', noble: 'a2', orion: 'b2' };

function scene(key) {
  const s = SCENES[key];
  const [file, w, h] = s.phone;
  const desk = s.desk ? `<source media="(min-width: 1024px)" srcset="${img(s.desk[0])}" width="${s.desk[1]}" height="${s.desk[2]}">` : '';
  return `<div class="chap__scene media" data-reveal="clip"${lqipStyle(file)}>
    <picture>${desk}<img src="${img(file)}" width="${w}" height="${h}" alt="${escapeHtml(s.alt)}" loading="lazy" decoding="async" style="object-position:${s.pos}"></picture>
  </div>`;
}

export function render({ piece = 'throne' } = {}) {
  const p = PIECES[piece];
  if (!p) return '';
  const n = PIECE_ORDER.indexOf(piece);
  return `<section class="chap" id="piece-${piece}" data-piece="${piece}" data-square="deep" data-side="${n % 2 ? 'right' : 'left'}" aria-labelledby="chap-${piece}-title">
  <div class="chap__grid">
    <div class="chap__media">${scene(piece)}</div>
    <div class="chap__body">
      <p class="chap__meta"><span class="board-label">${SQUARE[piece]}</span><span class="t-label">${escapeHtml(p.label)}</span></p>
      <h2 class="chap__title" id="chap-${piece}-title">
        <span class="chap__name">${escapeHtml(p.name)}</span>
        <span class="chap__trip" data-trip>${p.triplet.join(' ')}</span>
      </h2>
      <p class="chap__occ">${escapeHtml(p.occasion)}</p>
      <p class="chap__smells t-lead">${escapeHtml(p.smellsLike)}</p>
      <dl class="chap__notes">
        <div><dt>Top</dt><dd>${escapeHtml(p.notes.top)}</dd></div>
        <div><dt>Heart</dt><dd>${escapeHtml(p.notes.heart)}</dd></div>
        <div><dt>Base</dt><dd>${escapeHtml(p.notes.base)}</dd></div>
      </dl>
      <ul class="chap__specs" role="list">
        <li><span class="t-label">Parfum</span><span>25% oil concentration</span></li>
        <li><span class="t-label">Wear</span><span>${escapeHtml(p.wearHours)}</span></li>
        <li><span class="t-label">Size</span><span>100 ml</span></li>
      </ul>
      <div class="chap__buy" data-reveal>
        ${priceBlock(p.product, { size: 'lg' })}
        <button class="btn btn--piece chap__atc" type="button" data-atc="${escapeHtml(p.title)}">Add to Cart<span class="visually-hidden">: ${escapeHtml(p.title)}</span></button>
        <a class="chap__more link-underline" ${linkAttrs(`/products/${p.handle}`)}>Explore ${escapeHtml(p.name)} <span aria-hidden="true">→</span></a>
      </div>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  const key = el.dataset.piece;
  pieceToggle(el, key);
  const trip = el.querySelector('[data-trip]');
  const tw = wordRise(trip, { stagger: 0.08, start: 'top 80%', duration: 1 });
  if (tw) tw.eventCallback('onComplete', () => trip.classList.add('is-set'));
  else trip.classList.add('is-set');
}
