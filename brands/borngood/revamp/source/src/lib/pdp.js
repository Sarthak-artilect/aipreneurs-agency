// Product page data (DESIGN-DIRECTION §5 Product; CRO-SPEC P1–P19 and the home-care add-ons). Prerender-side: it
// reads the full catalogue through lib/curation.js, and the sections hand the browser only the small JSON they need.
// Every fact here is from source/: pack names, prices and MRPs from products.json; dose, FAQ, ingredients, notes and
// reviews from content/products__fragrance-detergents.md (quoted verbatim, typos kept). Computed figures (₹/litre,
// loads, ₹/load, % off, savings) carry their formula and are labelled "computed" wherever they are shown.
// Shopify port: product.variants + metafields (dose, notes, ingredients) + the Judge.me app.
import { getProduct, formatPrice } from './data.js';
import { cardItem, REVIEWS } from './curation.js';

export const HANDLE = 'fragrance-detergents';
export const TITLE = 'Fragrance Liquid Laundry Detergent'; // products.json title, verbatim

/** The two fragrances (products.json option "Fragrance"). `foot` = the label-foot colour of that fragrance, sampled
 *  from its pack shots (fragrance-detergents-1 pink = Brazilian Rosewood, -15 yellow = Japanese Cypress); a swatch,
 *  never text. `short` names the fragrance in the sticky bar ("Add Rosewood 1 L · ₹199"). */
export const FRAGS = [
  { name: 'Japanese Cypress', short: 'Cypress', foot: '#edbd79' },
  { name: 'Brazilian Rosewood', short: 'Rosewood', foot: '#eeb9bf' },
];
/** The five packs the live page offers as pills (content/products__fragrance-detergents.md "Pack Size 1 L Bottle 5L
 *  Can 3L Can 2L refill 2 L x 2 Refills"), in ladder order. Names verbatim; `short` is the sticky-bar form. */
export const PACKS = [
  { name: '1 L Bottle', short: '1 L' },
  { name: '2L refill', short: '2 L refill' },
  { name: '3L Can', short: '3 L can' },
  { name: '5L Can', short: '5 L can' },
  { name: '2 L x 2 Refills', short: '2 L refill × 2' },
];
/** Rosewood's refills (products.json: "Brazilian Rosewood / 1L Refill" ₹199, "Brazilian Rosewood / 1 L x 2 refills" ₹398;
 *  photos -2 BR_1L_Refill and -3 BR_1L_Refill_x_2). Not pills on the live page: one line under the pack pills when
 *  Rosewood is selected. Names verbatim; `short` is the sticky-bar form. */
export const REFILLS = [
  { name: '1L Refill', short: '1 L refill' },
  { name: '1 L x 2 refills', short: '1 L refill × 2' },
];
/** Opens on the pack its lead photo shows (fragrance-detergents-1 = BR_1L_Bottle, label checked by eye), as the cards do. */
export const DEFAULT = { f: 'Brazilian Rosewood', k: '1 L Bottle' };

/** "% off" as the live page shows it (₹199 against MRP ₹319 reads "37% off"): rounded down. */
export const offOf = (price, mrp) => (mrp && mrp > price ? Math.floor(((mrp - price) / mrp) * 100) : 0);

/**
 * In-stock variants of the five pill packs, each with its own pack photo (lib/curation.js PACK_PHOTO; every one was
 * opened and its label read: pink foot = Rosewood, yellow = Cypress, size printed on the label). Brazilian Rosewood
 * has only the 1 L Bottle and the 5L Can among these packs in the feed (source/missing.md: client to confirm).
 */
/** The "AS SEEN ON TV" corner box and the faint lighter box / streaks around it, measured per photo (pixel difference
 *  against the sampled ground, threshold 4): the clip cuts that whole corner, and the slide ground behind it is the same
 *  colour. Other badge photos keep the generic cut in CSS (.pg__img--badge). */
export const BADGE_CLIP = {
  'fragrance-detergents-1.webp': 'polygon(0 0, 71.5% 0, 71.5% 30.5%, 100% 30.5%, 100% 100%, 0 100%)',
  'fragrance-detergents-15.webp': 'polygon(0 0, 69.5% 0, 69.5% 23%, 81.5% 23%, 81.5% 36%, 100% 36%, 100% 100%, 0 100%)',
};
export const clipStyle = (im) => (im?.badge && BADGE_CLIP[im.file] ? ` style="clip-path:${BADGE_CLIP[im.file]}"` : '');

/** Gallery slides 2–5: the other pack shots, in ladder order (photos opened and their labels read: -22 2L pouch, -20
 *  3L can, -19 / -18 5L can with the yellow / pink foot, -23 two 2L pouches; all but the 5 L can are Japanese Cypress,
 *  the only fragrance with those packs in the feed). The 5 L slide follows the selected fragrance. */
export const SLIDE_PACKS = ['2L refill', '3L Can', '5L Can', '2 L x 2 Refills'];
export function packSlides(list, f) {
  return SLIDE_PACKS.map((k) => findVariant(list, f, k) || list.find((v) => v.k === k)).filter(Boolean);
}

export function variants() {
  const c = cardItem(HANDLE);
  return FRAGS.flatMap((f) => [...PACKS, ...REFILLS].map((k) => {
    const v = c.packs.find((x) => x.title === `${f.name} / ${k.name}`);
    if (!v) return null;
    return {
      f: f.name, k: k.name, refill: REFILLS.includes(k), title: v.title, label: v.label, price: v.price, mrp: v.mrp, off: offOf(v.price, v.mrp),
      litres: v.litres, perL: v.perL, loads: v.loads, perLoad: v.perLoad,
      img: v.img ? { file: v.img.file, w: v.img.w, h: v.img.h, ground: v.img.ground, badge: v.img.badge, clip: v.img.badge ? BADGE_CLIP[v.img.file] || null : null } : null,
    };
  })).filter(Boolean);
}
export const findVariant = (list, f, k) => list.find((v) => v.f === f && v.k === k) || null;

/** The verbatim review figures (audit/before/product-mobile.png; histogram from the product page text). */
export const RATING = { star: REVIEWS[HANDLE].star, count: REVIEWS[HANDLE].count, questions: 15 };
export const HISTOGRAM = [ // "5 stars: 360 (82%)4 stars: 63 (14%)3 stars: 5 (1%)2 stars: 2 (0%)1 star: 8 (2%)"
  { stars: 5, n: 360, pct: 82 }, { stars: 4, n: 63, pct: 14 }, { stars: 3, n: 5, pct: 1 }, { stars: 2, n: 2, pct: 0 }, { stars: 1, n: 8, pct: 2 },
];

/** Dose, verbatim (content/products__fragrance-detergents.md "How to use"). The FAQ's other wording is a client question. */
export const DOSE = {
  machine: 'For machine wash, use 40ml (1 capful) for a normal load of 6-8 Kg\'s or 60ml (1.5 capfuls) for a heavily soiled load. Add the detergent into the detergent compartment.',
  hand: 'For hand wash, use 40ml (1 capful) in 4 litres of water (for 8-10 items). Soak and scrub to remove all stains.',
  short: '40 ml (1 capful) a normal load', // the button-side form of "use 40ml (1 capful) for a normal load"
  ml: 40,
};
export const CAUTION = 'Keep out of reach of children. On contact with eyes, remove contact lenses (if present) and rinse thoroughly for several minutes';

/** Computed: loads at the stated 40 ml dose and ₹ per load, for a pack of `litres`. */
export const loadsAt = (litres) => Math.round((litres * 1000) / DOSE.ml);
// the 40 ml basis is named in the "computed" tag's title and the Dose line in the delivery block, so this stays two lines
export const unitLine = (v) => `${formatPrice(v.perLoad)}/load · ${v.loads} loads · ${formatPrice(v.perL)}/L`;

/** Product facts for the page (products.json description_text, split at its own headings; verbatim). */
export function facts() {
  const d = getProduct(HANDLE).description_text;
  const cut = (from, to) => d.slice(d.indexOf(from) + from.length, to ? d.indexOf(to) : undefined).trim();
  return {
    why: cut("Why use Born Good's Fragrance Liquid Laundry Detergent?", 'USDA Certified'),
    usda: cut('USDA Certified', 'Fragrance Notes'),
    notes: cut('Fragrance Notes', 'Cleaning Efficacy'),
    efficacy: cut('Cleaning Efficacy', 'Caution'),
  };
}
