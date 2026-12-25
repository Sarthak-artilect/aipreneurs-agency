// The store card: ONE component for every grid, rail and search-adjacent list (CRO checklist 13; DESIGN-DIRECTION §5
// "Card data everywhere"). Shopify port: snippets/product-card.liquid (+ snippets/quick-add.liquid for the size sheet).
// Pillow-cornered photo on white, short print name, line + size range, price (strike only where compare-at is higher),
// the live review count where the store shows one (no stars: no rating value exists), at most one badge ("Sale"),
// and a 44 px "+" quick add in the photo corner that opens the size sheet (lib/quick-add.js, lazy) → bag drawer.
// The whole card is tappable (stretched link); the "+" sits above it.
// Second image = the print window (§4.3, windowReveal in lib/motion.js): hover/focus on desktop, centre of a rail or
// centre band of a grid on phones. render is DOM-free, so sections can prerender it.
import { escapeHtml, formatPrice, linkAttrs, img, lqipStyle } from './data.js';
import { cardData, addPayload } from './catalogue.js';
import { windowReveal } from './motion.js';

const SIZES = '(max-width: 767px) 46vw, (max-width: 1199px) 30vw, 22vw';

/** Price block: "₹1,799", "from ₹1,299", and the struck compare-at only when it is higher. */
export const priceHtml = (c) => `<span class="t-price${c.sale ? ' t-sale' : ''}">${c.from ? '<span class="card__from">from </span>' : ''}${formatPrice(c.price)}</span>${c.sale ? ` <s class="t-strike"><span class="visually-hidden">was </span>${formatPrice(c.compare)}</s>` : ''}`;

/** The "+" for a product: opens the size sheet, or adds at once when there is only one variant. Its name states the
 *  outcome and the price ("Add to bag: choose a size, Sardines, ₹1,799"), for screen readers and the CRO probe alike. */
export function quickAdd(c, track = '', cls = 'card__add') {
  if (!c.available) return `<span class="${cls} is-sold t-num">Sold out</span>`;
  const label = `${c.name}, ${c.from ? 'from ' : ''}${formatPrice(c.price)}`;
  if (c.oneSize) {
    return `<button class="${cls}" type="button" data-add="${addPayload(c)}"${track ? ` data-track="${escapeHtml(track)}"` : ''} aria-label="Add to bag: ${escapeHtml(label)}"><span aria-hidden="true">+</span><span class="visually-hidden">Add to bag: ${escapeHtml(label)}</span></button>`;
  }
  return `<button class="${cls}" type="button" data-quick="${escapeHtml(c.handle)}" data-quick-track="${escapeHtml(track)}"${track ? ` data-track="${escapeHtml(track.replace(/_add$/, '_quick'))}"` : ''} aria-haspopup="dialog" aria-label="Add to bag: choose a size, ${escapeHtml(label)}"><span aria-hidden="true">+</span><span class="visually-hidden">Add to bag: choose a size, ${escapeHtml(label)}</span></button>`;
}

/**
 * Card markup. `x` = a handle, a product or cardData().
 * o.track: the add event (design/MEASUREMENT.md, e.g. "collection_card_add"; the "+" itself sends "<page>_card_quick").
 * o.tag: wrapper element ('li' in lists). o.eager: first-screen cards load at once (never [data-reveal]).
 * o.reveal: quiet entrance below the fold. o.attrs / o.cls: extra wrapper attributes / classes. o.headingLevel: 2–4.
 */
export function storeCard(x, { track = '', tag = 'li', eager = false, reveal = !eager, attrs = '', cls = '', headingLevel = 3 } = {}) {
  const c = typeof x === 'object' && x?.variants && x.name ? x : cardData(x);
  if (!c) return '';
  const h = `h${headingLevel}`;
  // Eager (first-screen, LCP) cards: a 360 w source for phones (46vw ≈ 180 CSS px ≈ 360 device px; public/img/s/,
  // scripts/card-images.mjs) beside the shared 480 w file. Collection fix round 3 (phone LCP).
  const set = eager ? ` srcset="${img(`s/${c.img?.file}`)} 360w, ${img(c.img?.small)} 480w"` : '';
  const media = c.img
    ? `<img class="card__img" src="${img(c.img.small)}"${set} sizes="${SIZES}" width="${c.img.width}" height="${c.img.height}" alt="${escapeHtml(c.img.alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`
    : '';
  const media2 = c.img2
    ? `<img class="card__img card__img--alt" data-src="${img(c.img2.small)}" width="${c.img2.width}" height="${c.img2.height}" alt="" aria-hidden="true" decoding="async">`
    : '';
  return `<${tag} class="card${cls ? ` ${cls}` : ''}${c.available ? '' : ' is-sold'}"${reveal ? ' data-reveal' : ''} data-card data-handle="${escapeHtml(c.handle)}" data-origin="${c.origin.join(' ')}"${attrs ? ` ${attrs}` : ''}>
  <div class="card__media" data-fold-src${c.img ? lqipStyle(c.img.small) : ''}>${media}${media2}
    ${c.sale ? '<span class="card__badge">Sale<span class="visually-hidden">, no exchange; return as store credit</span></span>' : ''}
    ${quickAdd(c, track)}
  </div>
  <div class="card__body">
    <${h} class="card__name"><a class="card__link" ${linkAttrs(c.live)}>${escapeHtml(c.name)}</a></${h}>
    <p class="card__var">${escapeHtml([c.line, c.range].filter(Boolean).join(' · '))}</p>
    <p class="card__price">${priceHtml(c)}</p>
    ${c.reviews ? `<p class="card__rev t-num">${c.reviews} review${c.reviews === 1 ? '' : 's'}</p>` : ''}
  </div>
</${tag}>`;
}

let wired = false;
/** Wire print windows on every card under `root` (call again after re-rendering a grid) and, once, the size sheet. */
export function initCards(root = document) {
  if (typeof document === 'undefined') return;
  root.querySelectorAll('[data-card]:not([data-win])').forEach((card) => {
    card.dataset.win = '1';
    const [x, y] = (card.dataset.origin || '50 36').split(' ').map(Number);
    windowReveal(card, { origin: [x, y] });
  });
  if (wired) return;
  wired = true;
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-quick]');
    if (!b) return;
    e.preventDefault();
    import('./quick-add.js').then((m) => m.open(b.dataset.quick, { track: b.dataset.quickTrack || '', opener: b }));
  });
}
