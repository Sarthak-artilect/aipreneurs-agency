// Curated product lists and card data for Nine to Nine (DESIGN-DIRECTION §5, §7).
// Every list cites the source sentence it is taken from. Ratings are verbatim from the live site text in source/
// (Nector reviews app); a product with no rating in source/ shows none.
// Shopify port: lists become collection handles / metafields; ratings come from the reviews app.
import { getProduct, productsIn, formatPrice, escapeHtml } from './data.js';

/** Colour-split duplicates kept out of grids and counts (audit C-C3, client question 9). */
export const DUPLICATES = ['strapless-butt-lifting-bodysuit-beige', 'high-waist-tummy-tucker-shorts-black'];

/** Style count for a collection: its product_handles in source/collections.json, minus the colour-split DUPLICATES
 *  and ₹0 items (source/missing.md). One rule everywhere a count is shown (need cards, menu, Airflow+ facts). */
export function styleCount(handle) {
  return productsIn(handle).filter((p) => !DUPLICATES.includes(p.handle) && p.price_min > 0).length;
}

/* ---------- Shop by need (§4.2) — handles from source/collections.json ---------- */
// Home page "Shop by Solution Area" (source/content/home.md); counts are styleCount() (live count minus duplicates).
export const NEEDS = [
  { handle: 'bust', label: 'Bust' },
  { handle: 'tummy', label: 'Tummy' },
  { handle: 'waist', label: 'Waist' },
  { handle: 'hip', label: 'Hip' },   // collection title is "HIP" in collections.json
  { handle: 'butt', label: 'Butt' },
].map((n) => ({ ...n, count: styleCount(n.handle), live: `/collections/${n.handle}` }));

/* ---------- 9 AM / 9 PM picks (§4.4) ---------- */
// 9 AM — source/content/collections__shapewear.md: "For everyday smoothing, High-Waist Tummy Tucker Shorts,
// Mid-Waist Butt Lifting Shorts, and High-Waist Briefs create a gentle structure … throughout long workdays";
// plus all-day bestsellers from source/content/home.md ("Wireless Shaping Bra … 4.7 (1451)", "All Day Push Up Bra …
// 4.7 (853)") and the "All day cycling shorts" listing in the Shapewear collection.
export const NINE_AM = ['high-waist-brief', 'high-waist-tummy-tucker-shorts', 'mid-waist-butt-lifting-shorts',
  'all-day-cycling-shorts', 'wireless-shaping-bra', 'all-day-push-up-bra'];
// 9 PM — source/content/collections__shapewear.md: "Saree shapewear keeps drapes polished, while the Front Zip Thong
// Bodysuit and Open Bust Butt Lifting Bodysuit handle low backs and deep necklines"; "A Strapless Butt Lifting
// Bodysuit … helps silhouettes stay sleek through long events and busy evenings"; "the Built-In Bra Bodycon Dress …
// carries you from workdays to weddings"; Backless Butt Lifting Bodysuit from the "Shop our finest Airflow+ styles"
// row in source/content/home.md.
/** Card photo per handle in the 9 PM rails: the Skin Fit Bodycon Dress shows photo 8 (evening, glass in hand)
 *  because its photo 1 is the home hero inset. */
export const NINE_PM_PHOTO = { 'skin-fit-bodycon-dress': 8 };
export const NINE_PM = ['strapless-butt-lifting-bodysuit', 'backless-butt-lifting-bodysuit', 'open-bust-lifting-bodysuit',
  'front-zip-thong-bodysuit', 'saree-shapewear', 'skin-fit-bodycon-dress'];

/* ---------- Shop by outfit chips (§4.5), all from source/content/collections__shapewear.md ---------- */
export const OUTFITS = [
  { key: 'everyday', label: 'Everyday',
    // "For everyday smoothing, High-Waist Briefs, High-Waist Tummy Tucker Shorts, and Mid-Waist Butt Lifting Shorts
    // are easy staples"; "a Brief Bodysuit and Mid-Thigh Bodysuit that offer all-day coverage"
    handles: ['high-waist-brief', 'high-waist-tummy-tucker-shorts', 'mid-waist-butt-lifting-shorts', 'brief-bodysuit', 'mid-thigh-bodysuit'] },
  { key: 'saree', label: 'Saree',
    // FAQ (collections__shapewear.md): "For sarees, Saree Shapewear keeps pleats neat and drapes polished, while the
    // Strapless Butt Lifting Bodysuit works underneath for smooth, all-over support with no visible lines."
    // Backless Butt Lifting Bodysuit description (products.json): "The sleek low-back design makes it perfect for
    // pairing with backless dresses, sarees, and evening outfits".
    handles: ['saree-shapewear', 'strapless-butt-lifting-bodysuit', 'backless-butt-lifting-bodysuit'] },
  { key: 'bodycon', label: 'Bodycon & dresses',
    // "Bodycon dresses and jumpsuits look their best with sculpted support. A Strapless Butt Lifting Bodysuit paired
    // with tummy tucker shapewear"; "the Front Zip Thong Bodysuit slips in smoothly as reliable shapewear under a
    // dress"; "the Built-In Bra Bodycon Dress becomes your easiest styling win"; FAQ: "For bodycon dresses, the
    // Strapless Butt Lifting Bodysuit and Brief Bodysuit sculpt the silhouette and stay in place through the day"
    handles: ['strapless-butt-lifting-bodysuit', 'front-zip-thong-bodysuit', 'skin-fit-bodycon-dress', 'high-waist-tummy-tucker-shorts', 'brief-bodysuit'] },
  { key: 'lowback', label: 'Low back & deep neck',
    // "the Front Zip Thong Bodysuit and Open Bust Butt Lifting Bodysuit handle low backs and deep necklines";
    // Backless Butt Lifting Bodysuit: named for backless wear by its own title (products.json)
    handles: ['open-bust-lifting-bodysuit', 'front-zip-thong-bodysuit', 'backless-butt-lifting-bodysuit'] },
];


/* ---------- Ratings, verbatim "rating (count)" ---------- */
// H = source/content/home.md, C = source/content/collections__shapewear.md, P = source/content/products__<handle>.md,
// N = source/navigation.json (mega-menu cards)
export const RATINGS = {
  'strapless-butt-lifting-bodysuit': ['4.7', '2708'],   // H, C, P
  'backless-butt-lifting-bodysuit': ['4.7', '1003'],    // H, C
  'high-waist-tummy-tucker-shorts': ['4.7', '953'],     // H, C, P
  'mid-thigh-bodysuit': ['4.7', '1146'],                // H, C, P
  'brief-bodysuit': ['4.7', '629'],                     // H, C, P
  'mid-waist-butt-lifting-shorts': ['4.5', '215'],      // H, C, P
  'strapless-brief-bodysuit': ['4.7', '82'],            // H, C
  'open-bust-lifting-bodysuit': ['4.6', '51'],          // H, C
  'minimizer-bra': ['4.7', '661'],                      // H
  'wireless-shaping-bra': ['4.7', '1451'],              // H, P
  'all-day-push-up-bra': ['4.7', '853'],                // H, P
  'padded-all-day-bra': ['4.7', '254'],                 // H
  'wireless-support-bra': ['4.7', '506'],               // H, P
  'hip-dip-shapewear-shorts': ['4.8', '200'],           // C
  'saree-shapewear': ['4.8', '396'],                    // C
  'butt-padded-shorts': ['4.7', '22'],                  // C ("Butt Padded Shorts 2.0")
  'butt-padded-short-back': ['4.9', '21'],              // C ("Butt Padded Shorts")
  'high-waist-brief': ['4.6', '207'],                   // C, P
  'skin-fit-bodycon-dress': ['4.8', '53'],              // C ("Bodycon Dress with Built-In Bra")
  'front-zip-thong-bodysuit': ['4.9', '24'],            // C
  'sculpt-fit-padded-shorts': ['4.9', '28'],            // C
  'cheeky-brief': ['4.8', '34'],                        // C, P
  'all-day-cycling-shorts': ['4.7', '67'],              // C
  'front-zip-brief-bodysuit': ['4.8', '39'],            // C
  'long-sleeve-shapewear': ['4.8', '25'],               // C ("Long Sleeve Bodysuit")
  'short-sleeve-shapwear': ['4.8', '90'],               // C ("Short Sleeve Bodysuit")
  'every-day-scoop-bralette': ['4.7', '136'],           // P
  'underwire-push-up-bra': ['4.8', '99'],               // P
  'all-way-motion-medium-impact-sports-bra': ['4.6', '15'], // N
  'everyday-support-jelly-bra': ['4.6', '146'],         // N
};
/** { value, count, label } or null. Label matches the live card: "4.7 (2708)". */
export function ratingOf(handle) {
  const r = RATINGS[handle];
  return r ? { value: r[0], count: r[1], label: `${r[0]} (${r[1]})` } : null;
}

/* ---------- Compression (tags in products.json) ---------- */
/** 'low' for "Light compression", 'mid' for "Medium compression", null if untagged. No product is tagged high. */
export function compressionOf(p) {
  const tags = p?.tags || [];
  if (tags.includes('Medium compression')) return 'mid';
  if (tags.includes('Light compression')) return 'low';
  return null;
}
/** Airflow+ fabric tag ("Airflow plus" in products.json). */
export const isAirflow = (p) => (p?.tags || []).includes('Airflow plus');

/* ---------- Card data ---------- */
/** Title before " - " (live cards truncate the SEO tail): "Wireless Shaping Bra - Seamless …" -> "Wireless Shaping Bra". */
export const shortTitle = (p) => (p?.title || '').split(/\s[-–]\s/)[0].trim();
export const optionValues = (p, name) => p?.options?.find((o) => o.name.toLowerCase() === name.toLowerCase())?.values || [];
/** Letter sizes, smallest to largest (used to order split option values). */
export const SIZE_ORDER = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL', '5XL'];
/** One size token, cleaned for display: trims, upper-cases, joins "32 B" -> "32B", "2XL" -> "XXL" (audit P-C7). */
const sizeToken = (s) => s.trim().toUpperCase().replace(/\s+/g, '').replace(/^2XL$/, 'XXL').replace(/^XXXL$/, '3XL');
/** Tokens inside one option value: "XS/S" or "XS-S" -> [XS, S]; "34B" -> [34B]. Non-size values ("1.5cm x 5m") stay whole. */
const sizeTokens = (v) => /^[A-Z0-9 ]+([/-][A-Z0-9 ]+)+$/i.test(v.trim()) ? v.split(/[/-]/).map(sizeToken) : [v.trim().replace(/^(\d{2})\s+([A-H]{1,4})$/, '$1$2')];
/** Single sizes from the Size option: "XS/S" -> XS, S; "XL-XXL" -> XL, XXL (letter sizes only; others as listed). */
export const splitSizes = (p) => [...new Set(optionValues(p, 'Size').flatMap(sizeTokens).map((s) => SIZE_ORDER.includes(sizeToken(s)) ? sizeToken(s) : s.toUpperCase()))];
/** Display label for one Size option value, with one separator style: "XS-S" -> "XS/S", "XL-XXL" -> "XL/XXL". */
export const sizeLabel = (v) => sizeTokens(v).join('/');
/** Card size range, always "first–last" single sizes with one en dash: "XS–5XL", "S–XXL", "34B–42DDD".
 *  Letter sizes are ordered smallest to largest; anything else uses the first token of the first value and the
 *  last token of the last value as listed, so split values never leak in ("XS-S – XL/XXL" becomes "XS–XXL"). */
export function sizeRange(p) {
  const v = optionValues(p, 'Size');
  if (!v.length) return '';
  const singles = splitSizes(p);
  if (singles.every((s) => SIZE_ORDER.includes(s))) {
    const ord = SIZE_ORDER.filter((s) => singles.includes(s));
    return ord.length === 1 ? ord[0] : `${ord[0]}–${ord[ord.length - 1]}`;
  }
  const first = sizeTokens(v[0])[0];
  const last = sizeTokens(v[v.length - 1]).at(-1);
  return first === last ? first : `${first}–${last}`;
}
/** Swatch colours for the option names in products.json (sampled from product photos, display only).
 *  Candy re-sampled from strapless-butt-lifting-bodysuit-22/25.webp for the PDP colour gallery. */
const SWATCH = {
  Beige: '#d9b99b', Black: '#1f1a19', Brown: '#6b4032', Caramel: '#b07a4f', Candy: '#d78cc4',
  'Deep Red': '#7d1f2a', 'Petal Pink': '#efc3bd', 'Grey Melange': '#a7a3a0', 'Teal Blue': '#2f6f73',
  Clear: 'transparent',
};
export const swatchColour = (name) => SWATCH[name] || '#c8b0a1';
export const colours = (p) => optionValues(p, 'Color');

/** All facts a product card needs, from one place. */
export function cardData(handleOrProduct) {
  const p = typeof handleOrProduct === 'string' ? getProduct(handleOrProduct) : handleOrProduct;
  if (!p) return null;
  return {
    handle: p.handle,
    product: p,
    name: shortTitle(p),
    price: formatPrice(p.price_min),
    rating: ratingOf(p.handle),
    colours: colours(p),
    sizes: sizeRange(p),
    compression: compressionOf(p),
    airflow: isAirflow(p),
    live: `/products/${p.handle}`,
  };
}
/** Resolve a list of handles to card data, dropping any handle not in products.json. */
export const cards = (handles) => handles.map(cardData).filter(Boolean);

/** Visually-hidden rating sentence + visible "★ 4.7 (2708)". Empty string if no rating in source/. */
export function ratingHtml(handle) {
  const r = ratingOf(handle);
  if (!r) return '';
  return `<span class="rating"><span aria-hidden="true">★ ${escapeHtml(r.label)}</span><span class="visually-hidden">Rating ${escapeHtml(r.value)}, ${escapeHtml(r.count)} reviews</span></span>`;
}

/* ---------- Colour-true gallery (§4.7) ---------- */
// products.json has no variant→image mapping, so this index was made by looking at the 41 photos in
// source/assets/web/products/strapless-butt-lifting-bodysuit-1…41.webp (fact-checker: verify against the files).
// 11, 12, 20 and 32 are the same "Shape it right" how-to-wear graphic (no colour); it is shown once, in the
// "How it works" section (11), and the three duplicates are not used.
// Order: a full-figure shot first, then the live gallery order (Candy 21, the bodysuit worn as a top, goes last).
export const COLOUR_GALLERY = {
  'strapless-butt-lifting-bodysuit': {
    Beige: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    'Deep Red': [13, 14, 15, 16, 17, 18, 19],
    Candy: [22, 23, 24, 25, 27, 28, 30, 31, 21],
    Black: [34, 26, 29, 33, 35, 36, 37, 38, 39, 40, 41],
  },
};
/** Infographic photos with small callout labels ("detachable straps", "butt lifting"…): shown as full-width tiles
 *  on desktop so the labels can be read (10 Beige, 15 Deep Red, 23 + 24 Candy, 26 + 37 Black). */
export const GALLERY_WIDE = { 'strapless-butt-lifting-bodysuit': [10, 15, 23, 24, 26, 37] };
/** The how-to-wear graphic for a product (photo index), if it has one. */
export const HOW_TO_WEAR = { 'strapless-butt-lifting-bodysuit': 11 };
