// Curation and computed figures (DESIGN-DIRECTION §5 "Card data everywhere", §7 "Curation and computed figures").
// Everything a card, the menu, search or the bag needs, derived from source/ only:
//   - the catalogue rule: in stock AND priced (43 products; the ₹0 gift-wrapping and the 11 sold-out never appear)
//   - rooms (the 7-room menu) with in-stock counts = collections.json product_handles × products.json availability
//   - review COUNTS verbatim from the live cards (no stars, except the fragrance detergent's verbatim 4.8)
//   - litres per pack and ₹ per litre (COMPUTED, always labelled "computed" where shown; formula below)
// Prerender-side module (full source JSON). The browser gets the same card data as JSON in the header's search index
// (<script type="application/json" data-search-index>), so no catalogue code ships in the page's initial JS.
// Shopify port: collection handles in a menu linklist; review counts from the review app's metafields; ₹/litre as a
// Liquid filter on the variant title.
import { products, getProduct, getCollection, productImages, formatPrice, groundOf } from './data.js';

/** The catalogue rule (§5): in stock and priced. */
export const sellable = (p) => !!p && p.available && Number(p.price_min) > 0;
export const catalogue = () => products.filter(sellable);

/** In-stock products of a collection, in the collection's own order. */
export function roomProducts(handle) {
  const c = getCollection(handle);
  return c ? c.product_handles.map(getProduct).filter(sellable) : [];
}

/**
 * The 7-room menu (§5 Shell; CRO-SPEC S2/S10). Labels: the live menu's own words for the four rooms; "Refills & 5 L"
 * and "Bundles" are the approved direction's names for eco-friendly-2l-refill-packs and value-combo-packs.
 * No Hand Wash (its page has no products), no concentrate links (3 dead URLs), no sold-out items.
 * `ground` = the room colour for its swatch/tile (tokens.css [data-ground]).
 */
export const ROOM_MENU = [
  { key: 'laundry', label: 'Clothing Care', job: 'laundry', handle: 'clothing-care-laundry-products', ground: 'laundry' },
  { key: 'floors', label: 'Household Cleaners', job: 'floors', handle: 'household-cleaning-products', ground: 'floors' },
  { key: 'kitchen', label: 'Kitchen care', job: 'kitchen', handle: 'kitchen-care', ground: 'kitchen' },
  { key: 'pests', label: 'Insect Repellents', job: 'pests', handle: 'insect-repellents', ground: 'pests' },
  { key: 'refills', label: 'Refills & 5 L', job: 'refills', handle: 'eco-friendly-2l-refill-packs', ground: 'laundry' },
  { key: 'bundles', label: 'Bundles', job: 'bundles', handle: 'value-combo-packs', ground: 'hands' },
].map((r) => ({ ...r, live: `/collections/${r.handle}`, count: roomProducts(r.handle).length }));
export const STORY_LINK = { label: 'Our story', live: '/pages/about' };
/** "shop all 43 products" (in-stock, priced). The live all-products page is not part of the preview, so the button
 *  opens the search overlay listing all of them with quick add (header mount → lib/search.js open({ all: true })). */
export const SHOP_ALL = { live: '/collections/all-products', href: '#shop-all', count: catalogue().length };
export const shopAllAttrs = () => `href="${SHOP_ALL.href}" data-shop-all aria-haspopup="dialog"`;

/** The four hero rooms (§5 home row 2): product, pack and review count per room. Each pack = the one its photo shows:
 *  fragrance-detergents-1 is the BR_1L_Bottle shot (Brazilian Rosewood label), dishwash-gel-born-good-1 is
 *  DWG_500ml_Bottle_x_2 (two bottles), disinfecting-floor-cleaner-born-good-1 is Tokyo_Cherry_Blossom_1L_Bottle, so those
 *  rooms sell exactly those packs (manifest.json source file names; labels checked by eye). */
export const HERO_ROOMS = [
  { room: 'laundry', word: 'laundry', handle: 'fragrance-detergents', pack: 'Brazilian Rosewood / 1 L Bottle' },
  { room: 'floors', word: 'floors', handle: 'disinfecting-floor-cleaner-born-good', pack: '1 L Bottle / Tokyo Cherry Blossom' }, // photo: Tokyo_Cherry_Blossom_1L_Bottle
  { room: 'kitchen', word: 'kitchen', handle: 'dishwash-gel-born-good', pack: '500ml Bottle x 2' },
  { room: 'hands', word: 'hands', handle: 'plant-based-gentle-hand-wash', pack: '5L Can / Sparkling French Rivera' },
];

/**
 * Review counts, verbatim from the live product cards (source/content/collections__all-products.md unless noted).
 * `pooled`: the review widget says "Some of the reviews shown are from related products the merchant grouped with
 * this one." (products__fragrance-detergents.md); the fabric conditioner shows the same 438. Cards mark it with a
 * footnote to the footer, where the line is quoted. `star`: only the fragrance detergent's verbatim "4.8"
 * (audit/before/product-mobile.png). Products with "No reviews" or no card count show nothing.
 */
export const REVIEWS = {
  'fragrance-detergents': { count: 438, pooled: true, star: '4.8' },
  'fabric-conditioner-born-good': { count: 438, pooled: true },
  'disinfecting-floor-cleaner-born-good': { count: 179 },
  'dishwash-gel-born-good': { count: 177 },
  'toilet-bowl-cleaner-born-good': { count: 167 },
  'born-good-air-freshener': { count: 130 },
  'plant-based-concentrated-liquid-laundry-detergent': { count: 120 },
  'anti-microbial-detergent': { count: 99 },
  'colour-protect-detergent': { count: 87 },
  'plant-based-fabric-whitener-tablets': { count: 78 },
  'eco-friendly-fabric-wrinkle-remover-liquid': { count: 77 },
  'eco-friendly-stain-remover-for-all-clothes': { count: 72 },
  'born-good-all-in-one-kitchen-cleaner': { count: 66 },
  'plant-based-laundry-detergent-tablets': { count: 66 },
  'copper-brass-and-bronze-cleaner': { count: 64 },
  'plant-based-gadget-cleaner-and-disinfectantnatural-laptop-mobile-gadget-screen-cleaner-spray': { count: 59 },
  'combo-packs-born-good': { count: 39 }, // collections__combo.md
  'air-freshener-500ml-ready-to-use-indian-summer': { count: 36 },
  'plant-based-lizard-repellent-spray': { count: 36 },
  'plant-based-ant-repellent-spray': { count: 35 },
  'plant-based-cockroach-repellent-spray': { count: 31 },
  'plant-based-gentle-hand-wash': { count: 30 },
  'plant-based-glass-and-multi-surface-cleaner': { count: 21 },
  'dishwash-gel-concentrate': { count: 16 },
  'wardrobe-essentials-bundle': { count: 10 }, // collections__combo-for-you-bathroom.md
  'fresh-home-collection': { count: 9 }, // collections__bestsellers.md
  'home-hygiene-essentials-bundle': { count: 8 }, // collections__bestsellers.md
  'born-good-wood-furniture-polish': { count: 4 },
  'kitchen-toilet-combo-born-good': { count: 3 }, // collections__combos.md
  'stain-wrinkle-earaser-born-good': { count: 1 }, // collections__combo-for-you-clothes.md: "1 review 41% off Stain & Wrinkle Remover Duo"
};

/* ---------- Packs, litres and ₹ per litre (COMPUTED) ---------- */
/** Variant title → the pack line shown on cards: "Japanese Cypress / 1 L Bottle" → "Japanese Cypress · 1 L Bottle". */
export const packLabel = (title) => (!title || title === 'Default Title' ? '' : title.split(' / ').join(' · '));

/**
 * Litres in a pack, only when the pack is stated in litres ("1 L Bottle", "2L refill", "5L Can", "2 L x 2 Refills",
 * "1L Bottle and 1L Refill", "1 L x 2 Refills (200 Loads)"). Formula: sum of every "<n> L" in the variant title, each
 * multiplied by an "x <m>" right after it. ml-only packs, tablets and kits return null (no ₹/litre shown).
 * Volumes followed by "Empty" (an empty bottle in a kit) or after "makes" (what a concentrate makes) are not counted.
 */
export function litresOf(title = '') {
  if (!/\d\s*L\b/i.test(title)) return null;
  let total = 0;
  const re = /(\d+(?:\.\d+)?)\s*(L|ml)\b(?:\s*(?:Bottle|Can|can|Refills?|refills?))?\s*(?:x\s*(\d+))?(\s*Empty)?/gi;
  for (const m of title.matchAll(re)) {
    if (m[4] || /makes\s*$/i.test(title.slice(0, m.index))) continue; // empty bottles; concentrate "makes 1.5L"
    const v = Number(m[1]) * (m[2].toLowerCase() === 'ml' ? 0.001 : 1) * (m[3] ? Number(m[3]) : 1);
    total += v;
  }
  return total > 0 ? Math.round(total * 1000) / 1000 : null;
}
/** ₹ per litre, rounded to paise (COMPUTED from the listed price; label it "computed" wherever it is shown). */
export const perLitre = (price, litres) => (litres ? Math.round((Number(price) / litres) * 100) / 100 : null);
export const perLitreLabel = (price, litres) => { const v = perLitre(price, litres); return v ? `${formatPrice(v)}/L` : ''; };

/**
 * Loads per pack, only from what the source states (never estimated):
 *   - a load count in the variant title: "1 L Refill (100 Loads)", "22 Loads" (tablets)
 *   - else litres × 1000 ÷ the stated dose for a normal load (DOSE_ML), e.g. 1 L ÷ 40 ml = 25 loads
 * Doses, verbatim: fragrance detergents "use 40ml (1 capful) for a normal load of 6-8 Kg's"
 * (content/products__fragrance-detergents.md); fragrance free "use 40ml (1 capful) for a normal load of 6-8 kg"
 * (products.json description); Colour Protect and Anti Microbial "For machine wash, use 40ml (1 capful) for a normal
 * load of 6-8 Kg's" (content/products__colour-protect-detergent.md, products__anti-microbial-detergent.md).
 * The fabric conditioner states no dose per load: null.
 */
const DOSE_ML = {
  'fragrance-detergents': 40, 'born-good-fragrance-free-laundry-detergent': 40,
  'colour-protect-detergent': 40, 'anti-microbial-detergent': 40,
};
/** The stated short dose line per product, verbatim (cards and the compare table). */
export const DOSE_LINE = {
  'plant-based-concentrated-liquid-laundry-detergent': '10ml per load', // products.json description: "all you need is 10ml per load of 6-8kg's"
};
export function loadsOf(handle, title, litres) {
  const m = String(title).match(/(\d+)\s*Loads\b/i);
  if (m) return Number(m[1]);
  return DOSE_ML[handle] && litres ? Math.round((litres * 1000) / DOSE_ML[handle]) : null;
}
/** ₹ per load, rounded to paise (COMPUTED; label it "computed" wherever it is shown). */
export const perLoad = (price, loads) => (loads ? Math.round((Number(price) / loads) * 100) / 100 : null);

/** In-stock packs of a product: [{ title, label, price, mrp, litres, perL, loads, perLoad }] in the feed's order. */
export function packsOf(p) {
  return (p?.variants || []).filter((v) => v.available && Number(v.price) > 0).map((v) => {
    const litres = litresOf(v.title);
    const loads = loadsOf(p.handle, v.title, litres);
    return { title: v.title, label: packLabel(v.title), price: Number(v.price), mrp: Number(v.compare_at_price) || null, litres, perL: perLitre(v.price, litres), loads, perLoad: perLoad(v.price, loads) };
  });
}

/** Small public image record for a product photo by its file number (`<handle>-<n>.webp`, manifest index). */
function photo(p, n) {
  const im = productImages(p).find((x) => x.file === `${p.handle}-${n}.webp`);
  if (!im) return null;
  const g = groundOf(im.file);
  return { file: im.file, w: im.width, h: im.height, ground: g.ground, badge: !!g.badge };
}

/**
 * Per-pack photos (variant title → file number), so the bag line and any pack switch show the pack actually chosen.
 * Matched on the label printed on each pack, checked by eye 2026-11-15 (pink foot = Brazilian Rosewood, yellow =
 * Japanese Cypress; size printed on the label) and on the manifest's source names (BR_1L_Refill, Fab_1L_Bottle,
 * Wrinkle_Remover_500ml …). A pack with no photo of its own gets no thumbnail (never another pack's photo).
 */
const PACK_PHOTO = {
  'fragrance-detergents': {
    'Brazilian Rosewood / 1 L Bottle': 1, 'Brazilian Rosewood / 1L Refill': 2, 'Brazilian Rosewood / 1 L x 2 refills': 3,
    'Japanese Cypress / 1 L Bottle x 2': 10, 'Japanese Cypress / 1 L Bottle': 15, 'Brazilian Rosewood / 1L Bottle and 1L Refill': 16,
    'Japanese Cypress / 1L Bottle and 1L Refill': 17, 'Brazilian Rosewood / 5L Can': 18, 'Japanese Cypress / 5L Can': 19,
    'Japanese Cypress / 3L Can': 20, 'Japanese Cypress / 2L refill': 22, 'Japanese Cypress / 2 L x 2 Refills': 23,
  },
  'fabric-conditioner-born-good': { '1 L Bottle': 1, '5L Can': 10, '2L Refill': 11, '2 L x 2 Refills': 13 },
  'born-good-fragrance-free-laundry-detergent': { '1 L Bottle': 1, '5L Can': 8 },
  'anti-microbial-detergent': { '1 L Bottle': 1, '5 L Can': 9 },
  'colour-protect-detergent': { '1 L Bottle': 1, '1 L Refill': 2, '5L Can': 3, '1 L x 2 Refills': 4, '1 L Bottle and 1 L Refill': 12 },
  'plant-based-concentrated-liquid-laundry-detergent': { '1 L Refill (100 Loads)': 2, '1 L x 2 Refills (200 Loads)': 9 },
  'eco-friendly-fabric-wrinkle-remover-liquid': { '500 ml Bottle': 6, '100 ml Bottle': 7 },
  'eco-friendly-stain-remover-for-all-clothes': { '500ml Bottle': 6, '100ml Bottle': 7 },
};
/** In-stock packs with their own photo where one exists (for the bag and the pack sheet). */
function packsWithPhotos(p, packs) {
  const map = PACK_PHOTO[p.handle] || {};
  return packs.map((k) => ({ ...k, img: map[k.title] ? photo(p, map[k.title]) : null }));
}

/**
 * Plain, serialisable card data for one product (the search index stores exactly this). `pack` picks the shown
 * pack by variant title (default: the first in-stock pack, as the live card does).
 */
/** Default pack where the first photo shows a different variant than the feed's first pack (labels checked by eye;
 *  manifest source names BR_1L_Bottle, Tokyo_Cherry_Blossom_1L_Bottle). The card's pack line then matches its photo. */
const PHOTO_PACK = {
  'fragrance-detergents': 'Brazilian Rosewood / 1 L Bottle',
  'disinfecting-floor-cleaner-born-good': '1 L Bottle / Tokyo Cherry Blossom',
  'plant-based-concentrated-liquid-laundry-detergent': '1 L Refill (100 Loads)', // photo 2 is the 1 L refill pouch (PHOTO_FIRST)
  'copper-brass-and-bronze-cleaner': '500 ml',
  'born-good-all-in-one-kitchen-cleaner': '500 ml',
};

// Lead photo by file number where photo 1 is not the shown pack (default 1): the concentrate's photo 1 is the sold-out
// 1 L Bottle (photo 2 = the 1 L refill pouch); the stain and wrinkle removers' photo 1 is a "benefits" infographic
// (photo 6 = the 500 ml trigger bottle, manifest Wrinkle_Remover_500ml / Stain_Remover_500ml).
const PHOTO_FIRST = {
  'plant-based-concentrated-liquid-laundry-detergent': 2,
  'eco-friendly-fabric-wrinkle-remover-liquid': 6,
  'eco-friendly-stain-remover-for-all-clothes': 6,
};
// Hover photo by file number (default 2). It must never show a different pack than the card's pack line, so the
// Clothing Care cards use a how-to / benefits panel of the same product (checked by eye) instead of another pack shot.
const PHOTO_HOVER = {
  'fragrance-detergents': 7, 'fabric-conditioner-born-good': 6, 'born-good-fragrance-free-laundry-detergent': 3,
  'anti-microbial-detergent': 5, 'colour-protect-detergent': 7, 'plant-based-concentrated-liquid-laundry-detergent': 6,
  'eco-friendly-fabric-wrinkle-remover-liquid': 1, 'eco-friendly-stain-remover-for-all-clothes': 1,
};

export function cardItem(handleOrProduct, { pack } = {}) {
  const p = typeof handleOrProduct === 'string' ? getProduct(handleOrProduct) : handleOrProduct;
  if (!sellable(p)) return null;
  const packs = packsOf(p);
  const shown = packs.find((x) => x.title === (pack || PHOTO_PACK[p.handle])) || packs[0];
  if (!shown) return null;
  const r = REVIEWS[p.handle] || null;
  const lead = photo(p, PHOTO_FIRST[p.handle] ?? 1);
  // Each pack carries its own photo; the shown pack falls back to the lead photo (it is the pack that photo shows).
  const withImg = packsWithPhotos(p, packs).map((k) => (k.title === shown.title && !k.img ? { ...k, img: lead } : k));
  return {
    handle: p.handle, title: p.title, live: `/products/${p.handle}`,
    pack: shown.label, packTitle: shown.title, price: shown.price, mrp: shown.mrp, litres: shown.litres, perL: shown.perL,
    loads: shown.loads, perLoad: shown.perLoad, dose: DOSE_LINE[p.handle] || null,
    doseMl: shown.perLoad && !/\d+\s*Loads\b/i.test(shown.title) ? DOSE_ML[p.handle] || null : null, // the basis of a computed per load
    packs: packs.length > 1 ? withImg : null,
    reviews: r ? { count: r.count, pooled: !!r.pooled, star: r.star || null } : null,
    img: lead, img2: photo(p, PHOTO_HOVER[p.handle] ?? 2),
  };
}

/** Every sellable product as card data, in the feed's order: the search index and the pack sheet's data. */
export const searchIndex = () => catalogue().map((p) => cardItem(p)).filter(Boolean);
