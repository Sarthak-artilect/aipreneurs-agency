// Product page facts for 24g Whey Protein Concentrate | 1Kg Pack | Cocoa (DESIGN-DIRECTION §5 product), verbatim from
// source/ with the file each line comes from. Lines read only from an image or the live-page screenshot carry a
// `source` string: sections print a footnote mark (srcMark) for it. Imported by the product sections only, so none of
// this reaches the home or collection bundles. DOM-free.
import { getProduct, getCollection, perKg, pouchCrop } from './data.js';
export { perKg };

export const HANDLE = 'whey-protein-2';
export const product = () => getProduct(HANDLE);

/** Section titles, verbatim (source/pages.json → whey-protein-2 headings and widget titles). */
export const titles = {
  reviews: 'What real OWNers have to say',
  choices: 'The choices we made together',
  testing: '7 Level Batch Testing',
  where: 'Where we make our protein',
  inside: "What's in it",
  faq: "Questions? Ask Away. We've got the answers!",
  reels: 'Real Feedback',
  viewResults: 'View results for every test, for every batch', // the H3 over TEST_RESULTS
  clickTest: 'Click on any test to view the results', // content/product__whey-protein-2.md
};

/** The live page's payment line under the price: read from the live-page screenshot only (not in the page text). */
export const SHOT = 'live product page screenshot (audit/before/product-desktop.png)';
export const emi = {
  monthly: { n: 3, amount: 1299 }, // "or 3 Monthly Payments of ₹1299" + "Buy on EMI"
  cards: 'UPI & Cards Accepted | 0 Extra Cost',
  source: `${SHOT}, the payment line under the price`,
};

/** The 3-step product switcher, labels verbatim (content/product__whey-protein-2.md). Each combination maps to the
 *  live product it switches to; names and prices from products.json, or the /shop/all card data (collections.json)
 *  for packs without a product page in the crawl. Unknown combinations stay null (rendered as needs-input). */
export const steps = [
  { key: 'type', label: 'Step 1 : Choose protein type', options: ['Concentrate', 'Isolate'] },
  { key: 'flavour', label: 'Step 2 : Choose flavour', options: ['Cocoa', 'Unflavoured'] },
  { key: 'size', label: 'Step 3 : Choose pack size', options: ['500g', '1 Kg', '2 Kg'] },
];
export const CURRENT = { type: 'Concentrate', flavour: 'Cocoa', size: '1 Kg' };
const KG = { '500g': 0.5, '1 Kg': 1, '2 Kg': 2 };
/** Each combination → the live pack(s) it switches to. Unflavoured 1 kg has TWO packs in source/ (the live switcher's
 *  whey-unflavoured-1kg-mix at ₹3,499, and whey-unflavoured-1kg "(without lecithin)" at ₹3,399 from the /shop/all
 *  card), so the picker shows both as a choice. */
const COMBOS = {
  'Concentrate|Cocoa|500g': ['whey-protein'],
  'Concentrate|Cocoa|1 Kg': ['whey-protein-2'],
  'Concentrate|Cocoa|2 Kg': ['whey-protein-3'], // card data only
  'Concentrate|Unflavoured|1 Kg': ['whey-unflavoured-1kg-mix', 'whey-unflavoured-1kg'], // the second: card data only
  'Isolate|Cocoa|500g': ['whey-isolate-500g'],
};
/** Packs whose rating and reviews are one shared pool (missing.md: the 500 g and 1 kg cocoa concentrate pages). */
const SHARED_POOL = ['whey-protein', 'whey-protein-2'];
/** The other pack of the shared pool, as the note names it. */
const SHARED_WITH = { 'whey-protein': 'the 1 Kg pack', 'whey-protein-2': 'the 500g pack' };
/** Packs with their own existing pouch crop (lib/data.js CUTOUTS); the rest keep gallery tile 1, labelled. */
const PHOTO = { 'whey-protein': 'whey500', 'whey-isolate-500g': 'isolate', 'whey-unflavoured-1kg-mix': 'unflavoured' };
const PHOTO_LABEL = { 'whey-protein-3': 'photo: 1 kg pack', 'whey-unflavoured-1kg': 'photo: 1 kg cocoa pack' };
export const CARD_SOURCE = 'Shop All page card data (collections.json → shop-all cards): the 2 kg pack and the 1 kg unflavoured pack without lecithin';

/** ₹ per kg: the shared formatter (lib/data.js perKg), rounded to the rupee like every card. */

/** One pack's switcher entry. Product rows give rating, review count and units sold verbatim; a card-only pack gives
 *  only its card star (cards carry no review count); none → the rating line hides. */
function pack(h, kg, cards) {
  const p = getProduct(h), c = p ? null : cards.find((x) => x.handle === h);
  const title = p?.title ?? c?.title ?? null, price = p?.price_min ?? c?.price ?? null;
  if (!title || !price) return null;
  const rating = p?.rating ?? c?.rating ?? null;
  const ph = PHOTO[h] ? pouchCrop(PHOTO[h]) : null;
  return {
    hl: p?.highlights?.length ? p.highlights : null, // card-only packs: none in source/ (placeholder)
    photo: ph ? { src: ph.src, srcset: ph.srcset, w: ph.width, h: ph.height } : null, photoLabel: PHOTO_LABEL[h] || '',
    sharedWith: SHARED_WITH[h] || '',
    handle: h, title: title.trim(), price, perKg: perKg(price, kg), fromCard: !p,
    rating: rating ? String(rating) : null,
    reviews: p?.review_count ?? null, units: p?.units_sold_label ?? null, shared: SHARED_POOL.includes(h),
  };
}

/** All 12 combinations → [pack, ...] or null. Built at render time (the browser bundle has no card data), then
 *  embedded in the picker as JSON. */
export function combos() {
  const cards = getCollection('shop-all')?.cards || [];
  const out = {};
  for (const t of steps[0].options) for (const f of steps[1].options) for (const s of steps[2].options) {
    const key = `${t}|${f}|${s}`;
    const list = (COMBOS[key] || []).map((h) => pack(h, KG[s], cards)).filter(Boolean);
    out[key] = list.length ? list : null;
  }
  return out;
}
/** ₹/kg for a size button (P-9) of the given type and flavour (first pack of the combination). */
export const sizeKg = (s, t = CURRENT.type, f = CURRENT.flavour) => combos()[`${t}|${f}|${s}`]?.[0]?.perKg || null;

/** The PDP accordion's 10 questions, verbatim from the live-page screenshot. The answers load client-side and were
 *  not captured: each renders a needs-input placeholder, never another product's answer. */
export const pdpQuestions = [
  'What’s actually in this protein?',
  'I’m new to protein powder. How should I start?',
  'Why is the protein content lower than some other brands?',
  'Is this tested for safety?',
  'Where is this manufactured?',
  'What if I’m lactose intolerant?',
  'Does this product contain allergens?',
  'How can I cancel my order?',
  'Can kids and teenagers take this protein powder?',
  'Why was whey protein the first product from Only What’s Needed?',
];
export const FAQ_SOURCE = `${SHOT}, the FAQ accordion (questions only)`;

/** Gallery (§5 product row 2, P-2, P-11; V2-PLAN §3 "Gallery"): tile 1 is the badge-free hero cut-out (the pouch and
 *  scoop cut from products/whey-protein-2-1.webp, scripts/cutouts-v2.mjs) on the pouch's own pastel, the LCP; the
 *  pack photos (back, gussets) sit whole on white (`fit: contain`); the texture crops fill their tile (`cover`); tile 6
 *  is the Factory Tour poster (brand/video-poster-1.webp, forklift crop; the video loads on tap, never tile 1).
 *  Alt text describes what each image shows, from the product name and what the image itself prints (P-13). */
export const gallery = [
  { base: 'whey-protein-2-1-cut', widths: [480, 828, 1200, 1600], thumb: 480, w: 1600, h: 1257, cut: true, alt: '24g Whey Protein Concentrate 1 kg cocoa pouch, front of pack, with a filled scoop of the powder' },
  { base: 'whey-protein-2-12', widths: [480, 828, 1200], thumb: 160, w: 1200, h: 1200, fit: 'contain', alt: 'Back of the 1 kg whey protein concentrate cocoa pouch, with its printed label' },
  { base: 'whey-protein-2-11', widths: [480, 828, 1200], thumb: 160, w: 1200, h: 1200, fit: 'contain', alt: 'Both side gussets of the 1 kg whey protein concentrate pouch, with their printed panels' },
  // V2 crops (scripts/cutouts-v2.mjs): the baked-heading infographics -10 and the full -6 are retired.
  { base: 'whey-protein-2-9-scoop', widths: [480, 640], thumb: 480, w: 640, h: 896, alt: 'A full scoop of the cocoa whey protein concentrate powder' },
  { base: 'whey-protein-2-6-powders', widths: [480, 828, 1600], thumb: 480, w: 1600, h: 600, alt: 'The four powders inside: whey protein concentrate, cocoa powder, lecithin and stevia' },
  { base: 'video-poster-1-fork', widths: [480, 670], thumb: 480, w: 670, h: 486, video: true, alt: 'Factory Tour video poster: the founder on a forklift at the partner facility' },
];
/** File of a gallery tile at the nearest available width (never larger than the source: no upscaling). */
export const gfile = (g, w) => `${g.base}-${g.widths.includes(w) ? w : g.widths[g.widths.length - 1]}.webp`;
/** Thumbnail file: the 160 px square where one exists, else the smallest crop. */
export const gthumb = (g) => (g.thumb === 160 ? `${g.base}-160.webp` : gfile(g, g.thumb));

/** The verbatim title split at its " | " pipes: [name, ...segments] ("24g Whey Protein Concentrate", "1Kg Pack",
 *  "Cocoa"). The Archivo title shows the name; the mono subline joins the rest with " · " (V2: no pipes). Bundle
 *  names have no pipes, so they stay whole. */
export const titleParts = (title = '') => title.split(' | ').map((t) => t.trim()).filter(Boolean);
export const gsrcset = (g, img) => g.widths.map((w) => `${img(gfile(g, w))} ${w}w`).join(', ');
