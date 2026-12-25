// Shopify port: sections/piece-finder.liquid (blocks: answer text → product; moves from product.metafields.custom.pair).
// DESIGN-DIRECTION §5 home #7, §4.4 "Which piece are you?": the four answers are the brand's own occasion lines,
// verbatim (content/products__<piece>.md); the result shows the piece, live price, Add to Cart and its moves (duos).
// Motion: result card crossfade (lib/motion crossfade, Underneat hour-picks pattern); the answer sets html[data-piece].
// No JS: each answer is a link to that piece's chapter (#piece-<key>). Reduced motion: instant swap.
import './section.css';
import { escapeHtml, priceBlock } from '../../lib/data.js';
import { PIECES, PIECE_ORDER, reviewLine } from '../../lib/pieces.js';
import { crossfade, setPiece } from '../../lib/motion.js';

function result(key) {
  const p = PIECES[key];
  return `<div class="finder__card" data-piece="${key}">
    <div class="finder__piece piece"><img src="${p.cutout.src}" width="288" height="736" alt="${escapeHtml(p.title)} bottle" decoding="async"></div>
    <div class="finder__info">
      <p class="t-label">You play</p>
      <h3 class="finder__name">${escapeHtml(p.name)}</h3>
      <p class="finder__trip">${p.triplet.join(' ')}</p>
      <p class="review-line">${reviewLine(p)}</p>
      ${priceBlock(p.product)}
      <div class="finder__actions">
        <button class="btn btn--piece" type="button" data-atc="${escapeHtml(p.title)}">Add to Cart<span class="visually-hidden">: ${escapeHtml(p.title)}</span></button>
        <a class="finder__more link-underline" href="#piece-${key}">Meet ${escapeHtml(p.name)} <span aria-hidden="true">↓</span></a>
        <a class="finder__more link-underline" href="#moves">Its moves <span aria-hidden="true">↓</span></a>
      </div>
    </div>
  </div>`;
}

export function render() {
  return `<section class="finder" id="finder" data-square="dark" aria-labelledby="finder-title">
  <div class="finder__inner container">
    <div class="finder__ask">
      <p class="t-label">Four pieces · four kinds of day</p>
      <h2 class="t-h2 finder__title" id="finder-title">Which piece are you?</h2>
      <p class="t-body t-soft">Pick the line that sounds like your week.</p>
      <ul class="finder__opts" role="list">
        ${PIECE_ORDER.map((k, i) => `<li><a class="finder__opt" href="#piece-${k}" data-answer="${k}" data-piece="${k}"><span class="board-label">${String.fromCharCode(97 + i)}</span><span>${escapeHtml(PIECES[k].occasion)}</span></a></li>`).join('')}
      </ul>
    </div>
    <div class="finder__result" aria-live="polite">
      <div class="finder__idle">
        <ul class="finder__row" role="list" aria-hidden="true">${PIECE_ORDER.map((k) => `<li data-piece="${k}"><img src="${PIECES[k].cutout.src}" width="288" height="736" alt="" loading="lazy" decoding="async"></li>`).join('')}</ul>
        <p class="t-label">Tap a line. Your piece steps forward.</p>
      </div>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  const box = el.querySelector('.finder__result');
  const opts = [...el.querySelectorAll('[data-answer]')];
  // Reserve the idle height on phones so no answer changes it (the page below never moves).
  const labelH = box.querySelector('.t-label')?.offsetHeight || 0;
  const lock = () => {
    const phone = matchMedia('(max-width: 1023px)').matches;
    if (!phone) { box.style.height = ''; return; }
    box.style.height = `${Math.round(box.clientWidth * 0.75 + 12 + labelH)}px`;
  };
  lock();
  addEventListener('resize', lock, { passive: true });
  el.addEventListener('click', (e) => {
    const a = e.target.closest('[data-answer]');
    if (!a) return;
    e.preventDefault();
    const key = a.dataset.answer;
    opts.forEach((o) => (o === a ? o.setAttribute('aria-current', 'true') : o.removeAttribute('aria-current')));
    setPiece(key);
    crossfade(box, () => { box.innerHTML = result(key); });
  });
}
