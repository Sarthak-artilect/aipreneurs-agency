// The four pieces and the five named moves: one shared map for the hero, chapters, finder, Make a Move,
// cards and the PDP (DESIGN-DIRECTION §1, §5, §6). Every string is verbatim from source/content (file noted);
// the live-site typo "Confiner" (Noble) and the "citrus , lavender" spacing (Orion) are kept and flagged.
// Shopify port: product metafields (custom.triplet, custom.occasion, custom.smells_like, custom.notes_*, custom.wear)
// + a "piece" select setting on each section; the moves map = product.metafields.custom.pair (two product refs).
import { getProduct, img, pitchNote } from './data.js';

/** Board order (home hero seats a1 · b1 · a2 · b2). */
export const PIECE_ORDER = ['throne', 'regal', 'noble', 'orion'];

export const PIECES = {
  throne: {
    key: 'throne', name: 'Throne', handle: 'throne',
    colour: 'black',
    triplet: ['ABSOLUTE.', 'DARK.', 'UNRIVALLED.'],                // content/home.md
    family: 'WARM · LEATHER · AMBER',                               // content/home.md
    chip: 'Leather',                                                // content/collections__shop-all.md ("LEATHER UNISEX PARFUM")
    label: 'UNISEX LEATHER PARFUM',                                 // content/products__throne.md
    occasion: 'Late dinners · Long drives · All Nighters',         // content/products__throne.md
    smellsLike: 'It smells like smoke, leather and the final say.', // content/products__throne.md
    notes: { top: 'Cardamom, Ginger, Raspberry Pulp Tart', heart: 'Leather, Vanilla', base: 'Amber, Patchouli, Cedarwood' },
    wearHours: 'up to 10 hours',
    wear: 'Throne is a parfum at 25% oil concentration so it stays close and lasts long up to 10 hours depending on your skin, the weather and how much you apply.',
    reviews: { stars: [481, 138, 77, 59, 122], average: null },     // 5★ → 1★, content/products__throne.md, crawl 26 Nov (sum 877)
  },
  regal: {
    key: 'regal', name: 'Regal', handle: 'regal',
    colour: 'amber',
    triplet: ['ANCIENT.', 'LIQUID.', 'EMPIRE.'],
    family: 'OUD · SMOKY · MUSK',
    chip: 'Oud',
    label: 'UNISEX OUD PARFUM',
    occasion: 'Weddings · Black-tie · Statement nights',
    smellsLike: 'It smells like oud, amber and old-world patience.',
    notes: { top: 'Oud, Labdanum', heart: 'Saffron, Cedarwood, Patchouli', base: 'Amber, Leather, Musk' },
    wearHours: 'up to 10 hours',
    wear: 'Regal is a parfum at 25% oil concentration so it stays close and lasts long up to 10 hours depending on your skin, the weather and how much you apply.',
    reviews: { stars: [321, 115, 42, 46, 179], average: null },     // sum 703 (1★ 25 %: never hide it)
  },
  noble: {
    key: 'noble', name: 'Noble', handle: 'noble',
    colour: 'burgundy',
    triplet: ['SILENT.', 'SHARP.', 'DISCIPLINED.'],
    family: 'FRESH · WOODY · AROMATIC',                             // home.md; shop-all says CITRUS (flagged §6)
    chip: 'Citrus',
    label: 'UNISEX CITRUS PARFUM',
    occasion: 'Boardrooms · First impressions · Power lunches',
    smellsLike: 'It smells like crisp citrus, spice and quiet authority.',
    notes: { top: 'Lemon, Eucalyptus, Bergamot', heart: 'Pepper, Cardamom, Confiner', base: 'Musk, Cedarwood, Patchouli' }, // "Confiner": live typo, flag
    wearHours: 'up to 8 hours',
    wear: 'Noble is a parfum at 25% oil concentration so it stays close and lasts long up to 8 hours depending on your skin, the weather and how much you apply.',
    reviews: { stars: [473, 140, 58, 39, 111], average: null },     // sum 821
  },
  orion: {
    key: 'orion', name: 'Orion', handle: 'orion',
    colour: 'blue',
    triplet: ['INFINITE.', 'COLD.', 'AMBITIOUS.'],
    family: 'FRESH · CITRUS · AROMATIC',
    chip: 'Fresh',
    label: 'UNISEX FRESH PARFUM',
    occasion: 'Workdays · Morning runs · The everyday',
    smellsLike: 'It smells like citrus , lavender and early wins.',  // spacing as source
    notes: { top: 'Lavender, Lemon', heart: 'Geranium, Rose, Cherry', base: 'Patchouli, Sandalwood, Musk' },
    wearHours: 'up to 8 hours',
    wear: 'Orion is a parfum at 25% oil concentration so it stays close and lasts long up to 8 hours depending on your skin, the weather and how much you apply.',
    reviews: { stars: [666, 213, 101, 64, 142], average: '4.0' },   // sum 1,186; 4.0 = the 26 Oct widget value, mean of these counts is 4.01 (pitch note ②)
  },
};

for (const p of Object.values(PIECES)) {
  p.product = getProduct(p.handle);
  p.title = p.product?.title || `${p.name} (100ml)`;
  p.reviews.count = p.reviews.stars.reduce((a, b) => a + b, 0);
  p.cutout = { src: img(`cutouts/${p.key}.webp`), file: `cutouts/${p.key}.webp` };   // alpha cut-out of {piece}-1.webp
  p.persona = { file: `${p.key}-3.webp`, alt: `Bhuvan Bam holding ${p.name}` };        // client to confirm (likeness)
}

/** Review line for cards (§6 rule): Orion "4.0 · 1,186 reviews"; the others the count only, no average.
 *  Totals are the SUMS of each product page's own star distribution (content/products__<piece>.md); the live widget
 *  does not print them in the crawl. Orion's 4.0 was printed by the live widget on 26 Oct (source/missing.md); on 26 Nov the crawl prints no average (the counts give 4.01). */
export function reviewLine(piece, { notes = false } = {}) {
  const p = typeof piece === 'string' ? PIECES[piece] : piece;
  if (!p) return '';
  // notes: one format on every card ("877 reviews"), no average; computed totals carry pitch note ② instead of the tag.
  if (notes) return `${p.reviews.count.toLocaleString('en-IN')} reviews${p.reviews.average ? '' : pitchNote('reviews')}`;
  const n = p.reviews.count.toLocaleString('en-IN');
  // Computed totals (sum of the star counts): provenance sits in the footer note and pitch note ②, not on each card.
  return p.reviews.average ? `${p.reviews.average} · ${n} reviews` : `${n} reviews`;
}

/** The five named moves (duos): products.json titles, handles as live (note "the-king-gambit…", "the-upper-head…"). */
export const MOVES = [
  { name: "The King's Move", pair: ['throne', 'regal'], handle: 'the-king-gambit-throne-regal-2-100ml' },
  { name: 'The Absolute Shift', pair: ['throne', 'orion'], handle: 'the-absolute-shift-throne-orion-2-100ml' },
  { name: 'The Upper Hand', pair: ['throne', 'noble'], handle: 'the-upper-head-throne-noble-2-100ml' },
  { name: 'The Endgame', pair: ['noble', 'regal'], handle: 'the-endgame-noble-regal-2-100ml' },
  { name: 'The Clean Slate', pair: ['orion', 'noble'], handle: 'the-clean-slate-orion-noble-2-100ml' },
].map((m) => ({ ...m, product: getProduct(m.handle), pairLabel: m.pair.map((k) => PIECES[k].name).join(' & ') }));

/** Named move for two pieces in either order, or null (no named move: Orion + Regal, or the same piece twice). */
export function moveFor(a, b) {
  if (!a || !b || a === b) return null;
  return MOVES.find((m) => m.pair.includes(a) && m.pair.includes(b)) || null;
}
/** Moves a piece belongs to. */
export const movesOf = (key) => MOVES.filter((m) => m.pair.includes(key));

/** Re-exported cut-out widths (scripts/cutouts.mjs: lanczos3 resize of cutouts/{piece}.webp, alpha kept).
 *  Pieces without an entry fall back to the single source file. */
const CUT_WIDTHS = { orion: { 480: 1177, 720: 1766 } };
/** Cut-out <img> attributes: src (the 720w file, same URL as the light mask), srcset, sizes, width/height,
 *  and `mask` (the URL to use in mask-image so image and mask share one request on most screens). */
export function cutoutAttrs(key, sizes) {
  const p = PIECES[key];
  const ws = CUT_WIDTHS[key];
  if (!ws) return { attrs: `src="${p.cutout.src}" width="298" height="731"`, mask: p.cutout.src };
  const f = (w) => img(`cutouts/${key}-${w}.webp`);
  const srcset = Object.keys(ws).map((w) => `${f(w)} ${w}w`).join(', ');
  return { attrs: `src="${f(720)}" srcset="${srcset}" sizes="${sizes}" width="720" height="${ws[720]}"`, mask: f(720) };
}
