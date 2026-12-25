// Product page (EL-005-058) facts, verbatim, each with the line of source/ it comes from. RENDER-TIME ONLY: imported by
// the pdp-* sections' render() (SSR) and by src/pages/product.js head(); never by browser code (the trim plugin makes
// render() and head() SSR-only, so nothing here reaches a page's JS).
// Source: content/products__sheesham-wood-square-spice-box-with-spoon-9-compartments-el-005-058.md (the product page),
// products.json (the same description text), the gallery photos (assets/web/products/…-1 … -8), collections.json.
// Rules (source/missing.md): structured spec lines beat the prose paragraph; the description's first sentence names the
// wood "sheesham beach wood" against the spec's "Sheesham Wood" (client question 8), so it is left out; no MRP, no % off,
// no coupon (owner decision 3a); delivery days and the return window stay [needs client input] (conflict table).
// Mojibake cleaned when quoting ("€˜masala-dabba€™" → ‘masala-dabba’, 8€� → 8″); the words are the brand's own.

import { getProduct, imageAt } from './catalog.js';

export const HANDLE = 'sheesham-wood-square-spice-box-with-spoon-9-compartments-el-005-058';
export const NAME = 'Spice Box With Spoon In Sheesham Wood'; // products.json title, the page's H1 ("## Spice Box With Spoon In Sheesham Wood")
export const SKU = 'EL-005-058'; // "SKU: EL-005-058"
export const TAX = 'Inclusive of all taxes'; // "… 42% OFF / Inclusive of all taxes": the price line, without the MRP and the saving (decision 3a)

/* ---------- Gallery: all 8 photos in the direction's order 2 · 4 · 7 · 1 · 3 · 5 · 6 · 8 (DESIGN-DIRECTION §5 Product #3).
   fit: 'cover' (a photo on a surface: fills the phone frame, cropped top and bottom) or 'contain' (a white-ground shot,
   or one with words or measures near its edges: shown whole, multiplied onto the jute well so its white disappears).
   Alt: the product name plus what the photo shows, in the description's own words where it has them. ---------- */
export const GALLERY = [
  { index: 2, fit: 'cover', pos: '50% 52%', alt: `${NAME}, glass lid open, its nine compartments filled with spices, with the spoon` },
  { index: 4, fit: 'contain', alt: `${NAME}, glass lid open, nine compartments filled with spices, the spoon resting on it` },
  // Photo 7 carries the line "Volume of each container -50 ML" in the image itself: the capacity per container.
  { index: 7, fit: 'contain', alt: `${NAME}, compartments filled with spices; text on the photo: Volume of each container -50 ML` },
  { index: 1, fit: 'cover', pos: '50% 60%', alt: `${NAME}, filled with spices, beside an illustrated box` }, // the box makes no claim (gift box: client Q10)
  { index: 3, fit: 'contain', alt: `${NAME}, closed under its glass lid, with the spoon` },
  { index: 5, fit: 'contain', alt: `${NAME}, empty, glass lid open: nine compartments` },
  { index: 6, fit: 'contain', alt: `${NAME}, empty, glass lid open, the spoon inside` },
  // Photo 8 is the measured drawing: L 8 inch / 20.3 cm, W 8 inch / 20.3 cm, H 2 inch / 5 cm; spoon 3.7 × 0.7 inch.
  { index: 8, fit: 'contain', alt: `${NAME}, measured: 8 × 8 × 2 inch (20.3 × 20.3 cm), spoon 3.7 × 0.7 inch` },
];

/** The gallery photos as { file, width, height, index, alt, fit, pos } (pdp-main render, the page head's LCP preload). */
export function galleryPhotos() {
  const p = getProduct(HANDLE);
  return GALLERY.map((g) => ({ ...imageAt(p, g.index), ...g })).filter((g) => g.file);
}

/* ---------- The stall tag on the gallery (§5 Product #3): collection membership only (collections.json azaad-ji lists
   EL-005-058, checked 2026-11-24), then the spec's own words. No "made by", no biography (client question 16). ---------- */
export const MAKER = { handle: 'azaad-ji', label: "In Azaad Ji's collection" };
export const TAG_REST = ['Sheesham wood', 'Handcrafted', 'Made in India']; // MATERIAL: Sheesham Wood · ART TYPE: Handcrafted · Country Of Origin: India ("Made in India" on the live page)

/* ---------- Reviews (P4, P15): the product page's own widget, verbatim. No average (the page shows none; client Q11). ---------- */
export const REVIEW_COUNT = 67; // "Customer Reviews Based on 67 reviews"
export const REVIEW_BARS = [ // "51% (34) 49% (33) 0% (0) 0% (0) 0% (0)", five stars first
  { stars: 5, pct: 51, n: 34 }, { stars: 4, pct: 49, n: 33 }, { stars: 3, pct: 0, n: 0 }, { stars: 2, pct: 0, n: 0 }, { stars: 1, pct: 0, n: 0 },
];
export const REVIEW_LINE = '67 reviews · 34 five-star, 33 four-star';
// Four of the five reviews shown on the product page, verbatim (titles where the widget shows one). Not quoted: Blessy
// ("…i got discount by using GrabOn coupon code 123": a coupon mention).
export const REVIEWS = [
  { name: 'Preeti Singh', title: '', text: 'The compartments are spacious, and the glass lid makes it easy to identify spices.' },
  { name: 'Aisha Khan', title: 'Perfect for spice lovers', text: "As a spice enthusiast, this box is a dream come true! The compartments are spacious, and the glass lid allows me to admire my spices. It's a must-have for anyone who loves cooking with spices." },
  { name: 'Riya Singh', title: 'Perfect Gift, Great Quality', text: "I bought this spice box as a gift for my mother, and she absolutely loves it! The design is beautiful, and the quality is top-notch. It's a great addition to her kitchen and has made organizing spices so much easier." },
  { name: 'Rishi Sharma', title: '', text: 'The masala box has an elegant design and is quite functional. The compartments are a good size, but I wish there were more of them for better organization.' },
];

/* ---------- Highlights (P13), open under the button: the spec block's own values ---------- */
export const HIGHLIGHTS = [
  { icon: 'wood', label: 'Material', value: 'Sheesham Wood' }, // "MATERIAL: Sheesham Wood"
  { icon: 'lid', label: 'Lid', value: 'Attached glass lid' }, // "Complete with an attached glass lid for easy viewing"
  // NOTE "Comes with 9 partitions"; "nine in-built compartments"; MORE SPECIFICATIONS "Capacity: 50 ml"; photo 7 "Volume of
  // each container -50 ML" (the text alone does not say "each": the photo does; checked 2026-11-24, they agree).
  { icon: 'grid', label: 'Compartments', value: '9 · 50 ml each' },
  { icon: 'size', label: 'Size', value: '20.3 × 20.3 × 5.1 cm', sub: '8 × 8 × 2 inch' }, // "Dimensions (Max-L x W x H): 20.3 cm x 20.3 cm x 5.1 cm"; "(L * W * H) = (8 * 8 * 2) … Inch"
  { icon: 'weight', label: 'Weight', value: '721 grams' }, // "PRODUCT WEIGHT: 721 grams"; "Net Product Weight: 721 grams"
  { icon: 'box', label: 'In the box', value: '1 Box, 1 Spoon' }, // "PACKAGE CONTENT: 1 Box, 1 Spoon"
];

/* ---------- Specifications (P14, open by default): the spec block, label by label ---------- */
export const SPECS = [
  ['SKU', 'EL-005-058'],
  ['Art type', 'Handcrafted'],
  ['Material', 'Sheesham Wood'],
  ['Dimensions (L × W × H)', '8 × 8 × 2 inch · 20.3 cm × 20.3 cm × 5.1 cm'], // "(L * W * H) = (8 * 8 * 2) … Inch"; "Dimensions (Max-L x W x H): 20.3 cm x 20.3 cm x 5.1 cm"
  ['Spoon (L × W)', '3.7 × 0.7 inch'], // "SPOON = (L * W) = (3.7 * 0.7) Inch"
  ['Colour', 'Brown'],
  ['Product weight', '721 grams'],
  ['Capacity', '50 ml'], // "Capacity: 50 ml"
  ['Net quantity', '1N'],
  ['Package content', '1 Box, 1 Spoon'],
  ['Country of origin', 'India'],
  ['Marketed by', 'Etail Marketing Pvt Ltd, E-11, Site-4, Sahibabad Industrial Area, Ghaziabad, Uttar Pradesh, 201010'],
];
export const NOTES = [ // NOTE, verbatim
  'Comes with a spoon.',
  'Comes with 9 partitions.',
  'As this product is handcrafted there might be a slight color or design variation, which is natural and hence makes the product unique.',
];
/** The description, cleaned verbatim, from its second sentence (the first names the wood "sheesham beach wood", against
 *  the spec's "Sheesham Wood": client question 8, so it is not shown). */
export const DESCRIPTION = [
  'Complete with an attached glass lid for easy viewing and a spoon, this compact ‘masala-dabba’ (spice-box) has been finished to detail by hand, maintaining the natural feel and brown colour of the wood and makes the perfect addition to your kitchen.',
  'Making spice storage organised and aesthetic, this flavour box is handmade with love; capturing and preserving the nostalgic essence of our ancient relationship with spices and love for mouth watering fragrant food.',
  'This simple, ethnic hand-made for home-made spice box also doubles up as the perfect gift for mothers and grandmothers and all of your cooking-loving loved ones.',
];
/** The label under every line quoted from the description (§4.7, the FAQ): the box's words, never a person's. */
export const SRC_DESC = "From the box's own description";
export const FEATURES = [ // FEATURES, verbatim (inch marks restored)
  'Can be used to store spices or other day-to-day knick knacks.',
  'Comes with a spoon & 9 compartments.',
  'Handcrafted beautifully in a unique square shape.',
  'Made in Sheesham Wood & the top is covered with glass for a see through effect.',
  'Comes in brown color.',
  'Comes in the following dimensions: SPICE BOX: 8″ (L), 8″ (W), 2″ (H), SPOON: 3.7″ (L), 0.7″ (W) Inches in size.',
  'This piece is a great utility addition to any kitchen or dining space.',
];

/* ---------- §4.7 "Hand-made for home-made": the description's own words ---------- */
export const FINISH = 'finished to detail by hand, maintaining the natural feel and brown colour of the wood'; // description, sentence 2
export const PHRASE = 'hand-made for home-made'; // description, sentence 4
export const GIFT_LINE = DESCRIPTION[2];
export const H2H = { karigar: 'karigar-azaad-ji.webp', box: 3, kitchen: 2 }; // brand/karigar-azaad-ji.webp (the azaad-ji collection image); …-3 closed box; …-2 styled
// The closed box (…-3) cut out of its white ground (fix round 2): engine/tools/cutout.js on the original, background
// removal only (--threshold 150 --keep 0.01), written to source/assets/web/brand/ so the images plugin makes its sizes.
export const BOX_CUTOUT = { file: 'spice-box-el-005-058-3-cutout.webp', width: 992, height: 627 };

/* ---------- Next on the shelf (P17): the direction's four boxes, then in-stock jars and oil bottles (bright photos) ---------- */
export const SHELF = [
  'twelve-blends-spice-box-with-12-containers-spoon-in-sheesham-wood-el-005-614', // 38 reviews
  'hand-engraved-rectangular-spice-box-with-spoon-in-sheesham-wood-12-partitions-90-ml-el-005-753', // 32 reviews
  'hand-engraved-square-spice-box-with-spoon-in-sheesham-wood-9-partitions-80-ml-el-005-752', // ₹999
  'sheesham-wood-square-spice-box-with-spoon-9-containers-el-005-153', // 2 reviews
  'mughal_el-005-671', // jars-containers, 39 reviews
  'hand-painted-floral-ceramic-storage-jars-and-containers-set-of-4-airtight-410-ml-el-005-1532', // jars-containers
  'the-flowy-flora-mughal-hand-painted-ink-blue-decorative-ceramic-oil-bottle-1000-ml-el-005-490', // oil-bottles, 5 reviews
  'blue-melody-decorative-ceramic-oil-bottle-230-ml-hand-painted-el-005-2134', // oil-bottles
];

/* ---------- Product FAQ (P16): six questions; answers are verbatim lines with their files. `ask`: the one placeholder ---------- */
export const FAQ = [
  { q: 'What size is it?', a: ['8 × 8 × 2 inch (L × W × H), or 20.3 cm × 20.3 cm × 5.1 cm. The spoon is 3.7 × 0.7 inch.'] }, // spec block, both unit lines
  { q: 'How much does each compartment hold?', a: ['Volume of each container -50 ML (the product’s own photo, 3 of 8). The specifications list “Capacity: 50 ml”.'] },
  { q: 'Which wood is it made of?', a: ['Sheesham Wood (the specifications’ MATERIAL line).', 'As this product is handcrafted there might be a slight color or design variation, which is natural and hence makes the product unique.'] },
  { q: 'How do I clean it?', a: [ // collections__spice-boxes.md, the collection FAQ (EL-005-058 has no care line of its own)
    'Since these beautiful spice boxes are by exclusive lane and carefully curated with natural wood, the brown colour visible is actually the natural colour of the wood. On top of it, the significant shine visible on these spice boxes is because of the natural oils.',
    'Therefore, the best way to clean a spice box … is by wiping it with the help of a dry clean cloth.'] },
  // Gift box and gift wrap for this box: client Q10 (the live cart drawer's ₹30 wrap is not confirmed per product), so one
  // placeholder; then the description's own gift line, labelled as its words (product fix round 1, facts B4).
  { q: 'Does it come in a gift box?', ask: 'Gift box and gift wrap', a: [], quote: { text: DESCRIPTION[2], src: SRC_DESC } },
  { q: 'What about shipping, COD and returns?', a: [
    'India: All prepaid orders qualify for free shipping. You can choose the online payment option to avoid the ₹49 charge on Cash on Delivery.', // pages__shipping-returns.md (under its "India" heading; money in ₹)
    'You can place a return request if: The Product you received is damaged. The Product you received is not what you have ordered for. The product you received is different from the image.', // policies__refund-policy.md
    'If you wish to return the product, please inform us and we will arrange for a reverse pickup from your location.'] }, // pages__shipping-returns.md
];
