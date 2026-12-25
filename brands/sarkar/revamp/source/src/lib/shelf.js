// The collection shelf (DESIGN-DIRECTION §5 Collection): the 12 products of `shop-all` this preview shows, grouped as on the board
// (4 parfums · 5 moves · the Legacy Set + 2 gift sets), and the filter facets that run over them client-side.
// Family chips: the shop-all card labels (content/collections__shop-all.md: LEATHER / OUD / CITRUS / FRESH UNISEX PARFUM).
// Price bands: built from the live sale prices (products.json), so every product falls in exactly one band.
// A duo matches the family of either of its pieces; the Legacy Set holds all four (tray print, checked on the
// full-resolution the-legacy-set-4-20ml-1.webp: REGAL · NOBLE · ORION · THRONE);
// the gift sets' contents are not stated (their descriptions copy the Legacy Set text), so they carry no family.
// Shopify port: storefront filters (product tag "piece-<key>" + price ranges) in snippets/facets.liquid.
import { escapeHtml, formatPrice, getProduct, priceOf } from './data.js';
import { PIECES, PIECE_ORDER, MOVES } from './pieces.js';

export const LEGACY = getProduct('the-legacy-set-4-20ml');
export const GIFTS = ['pataka-red-gift-set', 'golden-glow-gift-set'].map(getProduct).filter(Boolean);
export const PARFUMS = PIECE_ORDER.map((k) => PIECES[k]);

/** Shelf groups in board order, with their anchor ids (jump chips). */
export const GROUPS = [
  { id: 'the-four', label: 'The Four', count: PARFUMS.length },
  { id: 'make-a-move', label: 'Make a Move', count: null },
  { id: 'the-moves', label: 'The Moves', count: MOVES.length },
  { id: 'the-full-board', label: 'The Full Board & Gifts', count: (LEGACY ? 1 : 0) + GIFTS.length },
];
/** Products this shelf shows (4 parfums + 5 duos + the Legacy Set + 2 gift sets = 12). The live shop-all counts 15 since the
 *  26 Nov crawl (Crest, Gambit, The Alter Ego added); those are not on the shelf until the PM decides, so the count follows the shelf. */
export const SHELF_COUNT = PARFUMS.length + MOVES.length + (LEGACY ? 1 : 0) + GIFTS.length;

const BAND_RANGES = [[1199, 1199], [1599, 1599], [1999, 2999]];
const n = (x) => formatPrice(x).replace(/^[^\d]+/, '');
export const BANDS = BAND_RANGES.map(([min, max], i) => ({
  key: `b${i + 1}`, min, max,
  label: min === max ? formatPrice(min) : `${formatPrice(min)}–${n(max)}`,
  aria: min === max ? formatPrice(min) : `${formatPrice(min)} to ${formatPrice(max)}`,
}));
export function bandOf(product) {
  const { price } = priceOf(product);
  return BANDS.find((b) => price >= b.min && price <= b.max)?.key || '';
}
export const FAMILIES = PIECE_ORDER.map((k) => ({ key: k, label: PIECES[k].chip }));

/** Attribute string that makes a card filterable. `pieces` = piece keys it contains. */
export const filterAttrs = (product, pieces = []) =>
  ` data-filter-item data-fam="${pieces.join(' ')}" data-band="${bandOf(product)}"`;

/** Duo alt text: the two cut-outs as composed (pair order). No colour words until the client confirms the names. */
export const duoAlt = (m) =>
  `${m.name}: ${m.pair.map((k) => PIECES[k].name).join(' and ')} chess-piece bottles`;
/** @deprecated The source duo photos (`*-1.webp`, white seamless, colour fringing) are no longer shown. */
export const shotOf = (m) => ({ file: `${m.handle}-1.webp`, alt: duoAlt(m) });

/**
 * A duo composed from the two alpha cut-outs on a --stone square (no new media, on palette): the second piece sits
 * +22 % x, scaled 0.94, slightly behind, over one shared contact shadow. `flip` adds data-flip-id hooks (Make a Move
 * carries the board pieces into these slots). `carry` marks the first image for the PDP view transition.
 */
export function duoHTML(m, { flip = '', carry = false, lazy = true } = {}) {
  const [a, b] = m.pair;
  const im = (k, i) => `<span class="duo__slot duo__slot--${i ? 'b' : 'a'}" data-piece="${k}"><img class="duo__img"${carry && !i ? ' data-carry-img' : ''}${flip ? ` data-flip-id="${flip}-${k}"` : ''} src="${PIECES[k].cutout.src}" width="288" height="736" alt="${i ? '' : escapeHtml(duoAlt(m))}"${lazy ? ' loading="lazy"' : ''} decoding="async"></span>`;
  return `<span class="duo">${im(b, 1)}${im(a, 0)}</span>`;
}
