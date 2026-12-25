// The store card: one component for every grid, rail and search result (CRO checklist 13; DESIGN-DIRECTION §2 "Cards").
// Shopify port: snippets/product-card.liquid (+ snippets/quick-add.liquid for the pack sheet).
// Packshot on its native backdrop (cyan for Black packs, wall for Transparent and white images), 4 px radius, no shadow.
// Name verbatim, variant line, "from" price (strike only where compare-at is higher), per-strip readout at the largest
// pack, review count verbatim (no stars until the client confirms an average), one brand-words chip, and an ink "+"
// quick add (44 px) in the card's bottom-right corner, under the image, never on the pack art. The whole card is tappable (stretched link); the "+" sits above it.
// "+" on a one-variant product adds at once ([data-add] → bag drawer). On a product with packs or colours it opens the
// pack sheet (lib/quick-add.js, lazy) whose Add button carries the same data-track event. Sold out: label, no add.
// Second image on hover (desktop only): the file is fetched on the first pointer hover, never on phones.
// render is DOM-free, so sections can prerender it.
import { escapeHtml, formatPrice, linkAttrs, img, lqipStyle } from './data.js';
import { LIVE_MARK } from './shell.js'; // "↗" when the product page is not in the preview (S10)

const SIZES = '(max-width: 767px) 46vw, (max-width: 1199px) 30vw, 22vw';

/** Bag payload for a one-variant product (or the default variant). */
export const addPayload = (c, { size = c.defaultSize, price = c.price } = {}) =>
  escapeHtml(JSON.stringify({ handle: c.handle, title: c.title, price, size: size || '', img: c.img?.small || null, qty: 1 }));

/** "from ₹749" + struck ₹999 (only when compare-at is higher). */
export const priceHtml = (c) => `<span class="t-price">${c.from ? '<span class="card__from">from </span>' : ''}${formatPrice(c.price)}</span>${c.compare ? ` <s class="t-strike"><span class="visually-hidden">was </span>${formatPrice(c.compare)}</s>` : ''}`;

/**
 * Card markup. `c` = cardData() from lib/catalogue.js.
 * o.track: the add event (design/MEASUREMENT.md, e.g. "home_card_add"). o.tag: wrapper element ('li' in lists).
 * o.eager: first-screen cards load at once (o.priority, default = eager: fetchpriority high; pass false for row 2). o.reveal: quiet entrance (initReveals). o.attrs: extra wrapper attributes.
 */
export function storeCard(c, { track = '', tag = 'li', eager = false, priority = eager, reveal = true, attrs = '', cls = '', headingLevel = 3 } = {}) {
  if (!c) return '';
  const h = `h${headingLevel}`;
  const media = c.img
    ? `<img class="card__img" src="${img(c.img.small)}" srcset="${img(c.img.small)} 640w, ${img(c.img.file)} ${c.img.fullW || 1280}w" sizes="${SIZES}" width="${c.img.width}" height="${c.img.height}" alt="${escapeHtml(c.img.alt)}" ${eager ? (priority ? 'fetchpriority="high"' : '') : 'loading="lazy"'} decoding="async">`
    : '';
  const media2 = c.img2
    ? `<img class="card__img card__img--alt" data-src="${img(c.img2.small)}" width="${c.img2.width}" height="${c.img2.height}" alt="" aria-hidden="true" decoding="async">`
    : '';
  const add = quickAdd(c, track);
  return `<${tag} class="card card--${c.surface}${cls ? ` ${cls}` : ''}${c.available ? '' : ' is-sold'}"${reveal ? ' data-reveal' : ''} data-card data-handle="${escapeHtml(c.handle)}"${attrs ? ` ${attrs}` : ''}>
  <div class="card__media"${c.img ? lqipStyle(c.img.small) : ''}>${media}${media2}</div>
  <div class="card__body">
    <${h} class="card__name"><a class="card__link" ${linkAttrs(c.live)}>${escapeHtml(c.title)}${c.href ? '' : LIVE_MARK}</a></${h}>
    ${c.variant ? `<p class="card__var">${escapeHtml(c.variant)}</p>` : ''}
    <p class="card__price">${priceHtml(c)}</p>
    ${c.perUnit ? `<p class="card__unit t-readout"><span aria-hidden="true">${escapeHtml(c.perUnit.short || c.perUnit.text)}</span><span class="visually-hidden">${escapeHtml(c.perUnit.text)}</span></p>` : ''}
    ${c.chip ? `<p class="card__chip">${escapeHtml(c.chip)}</p>` : ''}
    <div class="card__foot"><div class="card__meta">${c.reviews ? `<p class="card__rev t-readout">${c.reviews} reviews</p>` : ''}</div>${add}</div>
  </div>
</${tag}>`;
}

/** The "+" glyph plus a hidden "Add" word: the aria-label names the button for screen readers; the word keeps the
 *  button's text an "Add" for tools that read innerText (cro-probe's buy-button match). */
const PLUS = '<span aria-hidden="true">+</span><span class="visually-hidden">Add</span>';

/** The quick add for a product: "+" that adds at once (one variant) or opens the pack sheet (packs or colours);
 *  "Sold out" when nothing can be bought. Shared by the card and the compact "Shop this" row. */
export function quickAdd(c, track, cls = 'card__add') {
  if (!c.available) return `<span class="${cls === 'card__add' ? 'card__sold' : 'srow__sold'} t-readout">Sold out</span>`;
  if (c.multi) {
    return `<button class="${cls}" type="button" data-quick="${escapeHtml(c.handle)}" data-quick-track="${escapeHtml(track)}"${track ? ` data-track="${escapeHtml(track.replace(/_add$/, '_quick'))}"` : ''} aria-haspopup="dialog" aria-label="Choose a pack of ${escapeHtml(c.title)}">${PLUS}</button>`;
  }
  return `<button class="${cls}" type="button" data-add="${addPayload(c)}"${track ? ` data-track="${escapeHtml(track)}"` : ''} aria-label="Add ${escapeHtml(c.title)} to bag, ${formatPrice(c.price)}">${PLUS}</button>`;
}

/**
 * Compact "Shop this" row (name, price, "+"): used where a product already has a full card higher on the page, so the
 * same card is not repeated (home chapters). The whole row is tappable; the "+" sits above the stretched link.
 */
export function shopRow(c, { track = '', tag = 'li' } = {}) {
  if (!c) return '';
  return `<${tag} class="srow" data-handle="${escapeHtml(c.handle)}">
  <a class="srow__link" ${linkAttrs(c.live)}>${escapeHtml(c.title)}${c.href ? '' : LIVE_MARK}</a>
  <span class="srow__price">${priceHtml(c)}</span>
  ${quickAdd(c, track, 'srow__add')}
</${tag}>`;
}

/**
 * Mini card (home chapters): packshot crop, name, price, review count and the ringed "+". The same card data, quick add
 * and tracking as storeCard, in a compact row so a chapter can show its products beside its photo.
 */
export function miniCard(c, { track = '', tag = 'li' } = {}) {
  if (!c) return '';
  const media = c.img ? `<img src="${img(c.img.small)}" width="${c.img.width}" height="${c.img.height}" alt="${escapeHtml(c.img.alt)}" loading="lazy" decoding="async">` : '';
  const add = quickAdd(c, track, 'mcard__add').replace('class="srow__sold', 'class="mcard__sold');
  return `<${tag} class="mcard mcard--${c.surface}" data-handle="${escapeHtml(c.handle)}">
  <div class="mcard__media"${c.img ? lqipStyle(c.img.small) : ''}>${media}</div>
  <div class="mcard__body">
    <a class="mcard__link" ${linkAttrs(c.live)}>${escapeHtml(c.title)}${c.href ? '' : LIVE_MARK}</a>
    <p class="card__price">${priceHtml(c)}</p>
    ${c.reviews ? `<p class="mcard__rev t-readout">${c.reviews} reviews</p>` : ''}
  </div>
  ${add}
</${tag}>`;
}

/** Once per page (main.js): hover images on fine pointers, and the "+" that opens the pack sheet. */
export function initCards() {
  if (typeof document === 'undefined') return;
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.addEventListener('pointerover', (e) => {
      const card = e.target.closest?.('[data-card]');
      const alt = card?.querySelector('.card__img--alt[data-src]');
      if (!alt) return;
      alt.src = alt.dataset.src;
      alt.removeAttribute('data-src');
      alt.decode?.().then(() => card.classList.add('has-alt')).catch(() => {});
    }, { passive: true });
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-quick]');
    if (!b) return;
    e.preventDefault();
    import('./quick-add.js').then((m) => m.open(b.dataset.quick, { track: b.dataset.quickTrack || '', opener: b }));
  });
  // Cross-document View Transition (base.css @view-transition): the tapped card's packshot morphs into the product
  // page's gallery tile 1 (named 'pdp-hero' there by an inline pagereveal script). Only the tapped card is named.
  let tapped = null;
  document.addEventListener('click', (e) => { tapped = e.target.closest?.('a.card__link[href]')?.closest('[data-card]') || null; }, { capture: true });
  addEventListener('pageswap', (e) => {
    const img = tapped?.querySelector('.card__img:not(.card__img--alt)');
    if (!e.viewTransition || !img || !/\/products\//.test(e.activation?.entry?.url || '')) return;
    img.style.viewTransitionName = 'pdp-hero';
    e.viewTransition.finished.finally(() => { img.style.viewTransitionName = ''; });
  });
}
