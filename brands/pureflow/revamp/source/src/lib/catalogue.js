// Store-card data for the 9 products (DESIGN-DIRECTION §2 "Cards", §5 Collection row 4). Shopify port: the product
// object + metafields (custom.review_count, custom.brand_line) in snippets/product-card.liquid.
// Names, options, prices and stock come from source/products.json (via data.js). Computed, not quoted: "from" price,
// the per-strip readout at the largest pack, and the strike (only where compare-at is higher than the price).
// Review counts and the one brand-words chip are verbatim from source/content/products__<handle>.md.
// Images: clean packshots only (image register, DESIGN-DIRECTION §5); a hover image only where a clean second exists.
// "-card" files are square crops of source/assets/web/products/<stem>.webp that leave out printed claims: the pack
// badge rows ("RELIEF UPTO 10 / 08 HOURS", "SWEAT PROOF", "BREATHING BOOST"), the mouth tape's benefit tiles, the
// pillow's "Engineered For Deep Sleep" tile, the grid pillow's "Meet Better Sleep" headline, and the bundle box's Pro
// pouch badge. diwali-sleep-bundle-1-card: x 330–918, y 612–1200 of the 1200² file (the box, the mask and the earbuds; the Pro
// pouch's ring badges sit above y 612 and are out of frame; the Shark Tank badge is left out). deep-sleep-pillow-by-pureflow-1-card:
// x 295–1200, y 215–1120 of the 1200² file: the pillow in use, with no printed text (the "DEEP SLEEP PILLOW" title and
// its sub-line are above the frame, the Shark Tank badge left of it, the PUREFLOW wordmark below it). It replaced the -6
// crop, whose infographic callouts were baked into the photo. The mouth
// tape card is the whole pouch keyed off its cyan and set on flat --flow with 8 % padding (its benefit tiles left out). Backdrop extended by
// copying edge pixels where the crop needed room; the product itself is never altered.
import { products, getProduct, productsIn, route } from './data.js';

/** Verbatim extras per product. `reviews`: the live count ("5012 reviews"). `chip`: the brand's own words. */
const EXTRAS = {
  'pureflow-nasal-strips': { reviews: 5012, chip: 'Ultra Strong single spring band', img: 'pureflow-nasal-strips-10-card', alt2: 'pureflow-nasal-strips-14-card', surface: 'flow', unit: 'strip' },
  'pureflow-mouth-tape': { reviews: 1204, chip: '100% Premium Cactus Silk', img: 'pureflow-mouth-tape-1-card', surface: 'flow', unit: 'tape' },
  'pureflow-junior-nasal-strips': { reviews: 940, chip: 'Premium satin material', img: 'pureflow-junior-nasal-strips-1-card', surface: 'flow', unit: 'strip' },
  'deep-sleep-pillow-by-pureflow': { reviews: 1187, img: 'deep-sleep-pillow-by-pureflow-1-card', surface: 'wall' },
  'deep-sleep-mask-by-pureflow': { reviews: 490, img: 'deep-sleep-mask-by-pureflow-6', alt2: 'deep-sleep-mask-by-pureflow-7', surface: 'paper' },
  'purple-grid-pillow': { reviews: 248, img: 'purple-grid-pillow-1-card', alt2: 'purple-grid-pillow-3-card', surface: 'paper' },
  'diwali-sleep-bundle': { reviews: null, img: 'diwali-sleep-bundle-1-card', surface: 'wall' }, // no review count on the live page
  'pureflow-magnesium-body-lotion': { reviews: 368, img: 'pureflow-magnesium-body-lotion-1', surface: 'paper' },
  'pureflow-nasal-strips-classic': { reviews: 4412, chip: 'Strong spring-like band (4 bars)', img: 'pureflow-nasal-strips-classic-1-card', alt2: 'pureflow-nasal-strips-classic-12-card', surface: 'flow', unit: 'strip' },
};
/** Written alt text: product name + what the image shows (only what the photo and description state). */
const ALTS = {
  'pureflow-nasal-strips-10-card': 'PureFlow Pro Nasal Strips, Black pack on cyan',
  'pureflow-nasal-strips-14-card': 'PureFlow Pro Nasal Strips, Transparent pack',
  'pureflow-nasal-strips-classic-1-card': 'PureFlow Nasal Strips, Black pack with the line Every breath counts',
  'pureflow-nasal-strips-classic-12-card': 'PureFlow Nasal Strips, Pink pack',
  'pureflow-junior-nasal-strips-1-card': 'PureFlow Junior Nasal Strips pack, Play | Breathe | Sleep',
  'pureflow-mouth-tape-1-card': 'PureFlow Mouth Tape pack, Premium Mouth Tape, Breathe better | Sleep better',
  'deep-sleep-pillow-by-pureflow-1-card': 'Deep Sleep Pillow by PureFlow, the dual-height pillow in use',
  'deep-sleep-mask-by-pureflow-6': 'Deep Sleep Mask by PureFlow',
  'deep-sleep-mask-by-pureflow-7': 'Deep Sleep Mask by PureFlow, laid flat with its strap',
  'purple-grid-pillow-1-card': 'Purple Grid Pillow by PureFlow',
  'purple-grid-pillow-3-card': 'Purple Grid Pillow by PureFlow, the purple grid surface',
  'diwali-sleep-bundle-1-card': 'Shark Sleep Bundle gift box with the PureFlow sleep mask, earbuds and the lower edges of the strip and mouth tape packs',
  'pureflow-magnesium-body-lotion-1': 'PureFlow Recovery Body Lotion bottle',
};

const unitFmt = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 2, maximumFractionDigits: 2 });
/** 36.6555 → "₹36.66" (per-strip readouts are computed, so they keep two decimals). */
export const formatUnit = (n) => unitFmt.format(n);
/** Strips or tapes in a pack from its option value: "3 Month Supply (90 Strips)" → 90; "10 tapes" → 10. */
export const packCount = (value = '') => Number((String(value).match(/(\d+)\s*(strips|tapes)/i) || [])[1]) || null;

/** Full-file widths of the "-card" crops (square; the 640 w variant exists for each). Others are 1280. */
const FULL_W = { 'pureflow-nasal-strips-10-card': 720, 'pureflow-nasal-strips-14-card': 800, 'pureflow-nasal-strips-classic-1-card': 660, 'pureflow-nasal-strips-classic-12-card': 710, 'pureflow-mouth-tape-1-card': 940, 'deep-sleep-pillow-by-pureflow-1-card': 850, 'purple-grid-pillow-1-card': 1004, 'purple-grid-pillow-3-card': 1044, 'diwali-sleep-bundle-1-card': 588 };
/** Card image record for a file stem: full file and the 640 w variant (public/img). */
export const cardImage = (stem) => (stem ? { file: `${stem}.webp`, small: `${stem}-w640.webp`, fullW: FULL_W[stem] || 1280, width: 640, height: 640, alt: ALTS[stem] || '' } : null);

const sizeOption = (p) => p.options.findIndex((o) => /size|quantity/i.test(o.name));
/** One-line variant summary from the options, e.g. "Black · Transparent · 10 to 90 strips". */
function variantLine(p) {
  if (p.variants.length < 2) return null;
  return p.options.map((o) => {
    const counts = o.values.map(packCount).filter(Boolean);
    if (counts.length === o.values.length && counts.length > 1) {
      const unit = /tape/i.test(o.values[0]) ? 'tapes' : 'strips';
      return `${Math.min(...counts)} to ${Math.max(...counts)} ${unit}`;
    }
    return o.values.join(' · ');
  }).join(' · ');
}

/** Plain, serialisable card data for a product handle (also the search index). */
export function cardData(handle) {
  const p = typeof handle === 'string' ? getProduct(handle) : handle;
  if (!p) return null;
  const x = EXTRAS[p.handle] || {};
  const avail = p.variants.filter((v) => v.available);
  const pool = avail.length ? avail : p.variants;
  const low = pool.reduce((a, v) => (v.price < a.price ? v : a), pool[0]);
  // Per-unit readout at the largest pack (strips and tape only).
  const si = sizeOption(p);
  let perUnit = null;
  if (x.unit && si > -1) {
    const big = pool.map((v) => ({ v, n: packCount(v.options?.[si] ?? v.title.split(' / ')[si]) })).filter((r) => r.n).sort((a, b) => b.n - a.n || a.v.price - b.v.price)[0];
    if (big) perUnit = { text: `${formatUnit(big.v.price / big.n)} per ${x.unit} at ${big.n}`, short: `${formatUnit(big.v.price / big.n)}/${x.unit} at ${big.n}`, value: big.v.price / big.n, n: big.n };
  }
  const live = `/products/${p.handle}`;
  return {
    handle: p.handle,
    title: p.title, // verbatim (uppercase in the data)
    variant: variantLine(p),
    price: low.price,
    from: p.variants.length > 1 && p.price_min !== p.price_max,
    compare: low.compare_at_price && low.compare_at_price > low.price ? low.compare_at_price : null,
    perUnit,
    reviews: x.reviews ?? null,
    chip: x.chip || null,
    surface: x.surface || 'paper',
    img: cardImage(x.img),
    img2: cardImage(x.alt2),
    available: p.available && avail.length > 0,
    multi: p.variants.length > 1,
    defaultSize: p.variants.length > 1 ? low.title : null,
    live,
    href: route(live), // null when the page is not part of the preview
  };
}

/** Full product (options + variants) for the quick-add sheet. */
export function sheetData(handle) {
  const p = getProduct(handle);
  if (!p) return null;
  return {
    ...cardData(p),
    options: p.options.map((o) => ({ name: o.name, values: o.values })),
    variants: p.variants.map((v) => ({ title: v.title, price: v.price, compare: v.compare_at_price, available: v.available, opts: v.title.split(' / ') })),
    unit: EXTRAS[p.handle]?.unit || null,
    sizeIndex: sizeOption(p),
  };
}

/** Cards for a list of handles (or a collection handle), in order. */
export const cardsFor = (handles) => handles.map(cardData).filter(Boolean);
export const cardsIn = (collectionHandle) => productsIn(collectionHandle).map(cardData).filter(Boolean);
/** All 9 products in the shop page's own order (frontpage). */
export const shopAll = () => cardsIn('frontpage');
export const allProducts = products;
