// Curated facts for Happiness Inside, each with the source sentence it is quoted from (real data only; the files are in
// clients/mishmashnaturals/source/content). Pure data, no imports: lib/data.js, the sections and scripts/cards.mjs all
// read it. Shopify port: product metafields (contents, pieces) and a metaobject for the ladder.
//
//   PIECES       the five pieces of the Kids Makeup Set with Personalised Pouch (§4.1 table): name, cut-out, job and
//                ingredients, verbatim from that product's page (the hero scene, home 02 Colour).
//   NR_PIECES    the same five as Natural Radiance's own page words them (§5 Product 5: ingredients, key benefit,
//                how to use). The two pages' lip balm lines differ (client question 10): each page quotes its own.
//   CONTENTS     every curated product's contents (piece types + the card's "what's inside" line), quoted from its
//                Net Quantity / "Combo Includes" line. Drives the categories and the card line.
//   LADDER       Block by Block (§5 Collection 5): rungs by piece count; TOWERS the eight desktop towers in order.
//   CARD_FRAMES  the card's two frames per product (scripts/cards.mjs exports them).

/** Piece types: the block colour on the ladder (§4.6) and the word printed on each block. */
export const PIECE_TYPES = {
  gloss: { word: 'gloss', label: 'Lip gloss', ground: 'pink' },
  blush: { word: 'blush', label: 'Blush', ground: 'peach' },
  eyeshadow: { word: 'eyeshadow', label: 'Eyeshadow', ground: 'mint' },
  // fix round 1 (collection): sky, not lilac. Lilac sat ΔE 7.8 from the gloss pink, so "two glosses vs two balms" could
  // not be told apart by colour; sky is ≥ 22 from every other block (pink 34.5, peach 38.6, mint 22.9, canvas 30.1).
  balm: { word: 'balm', label: 'Lip balm', ground: 'sky' },
  pouch: { word: 'name pouch', label: 'Name pouch', ground: 'canvas' },
};

/* ---------- The five pieces (Kids Makeup Set with Personalised Pouch) ----------
   Source: content/products__mishmash-playsafe-makeup-combo-copy.md
   - names + jobs: "1. What's Inside the Kids Makeup Set Coral Red Lip Balm Moisturizes lips while adding a soft, natural
     tint. Rosy Cheeks Blush Gives cheeks a natural pink glow with skin-friendly ingredients. Strawberry Lip Gloss
     Hydrating fruity gloss that adds shine without stickiness. Vanilla Lip Gloss Nourishing gloss with a smooth vanilla
     finish. Golden Glow Eyeshadow Gentle shimmer eyeshadow made with kid-safe ingredients."
   - ingredients: "3. Ingredients Blush Beetroot Extract, Kaolin Clay, Shea Butter, Vitamin E Strawberry Lip Gloss Cocoa
     Butter, Tomato Seed Oil, Strawberry Oil, Vitamin E Coral Red Lip Balm Beetroot Extract, Tomato Seed Oil, Strawberry
     Oil, Vitamin E Vanilla Lip Gloss Castor Oil, Cocoa Butter, Tomato Seed Oil, Vanilla Extract, Vitamin E Golden Glow
     Eyeshadow Mica, Iron Oxides, Kaolin Clay, Shea Butter, Natural Food-Grade Gold Colour"
   Order = the order the pieces climb out in Out of the Pouch (§4.1): blush, vanilla, strawberry (the crown), eyeshadow,
   balm. `cutout`: public/img/cutouts/piece-<cutout>-{200,360}.webp (cutouts/README.md). Real size order, tallest
   first: the glosses (12 ml, with their boxes), the balm (3 g tube), then the blush and eyeshadow compacts (2 g):
   `scale` sets that order in CSS, since the cut-outs are all normalised to one height (README "Pieces"). */
export const PIECES = [
  { key: 'blush', type: 'blush', name: 'Rosy Cheeks Blush', cutout: 'piece-blush', scale: 0.78,
    job: 'Gives cheeks a natural pink glow with skin-friendly ingredients.',
    ingredients: 'Beetroot Extract, Kaolin Clay, Shea Butter, Vitamin E' },
  { key: 'vanilla', type: 'gloss', name: 'Vanilla Lip Gloss', cutout: 'piece-vanilla-gloss', scale: 1,
    job: 'Nourishing gloss with a smooth vanilla finish.',
    ingredients: 'Castor Oil, Cocoa Butter, Tomato Seed Oil, Vanilla Extract, Vitamin E' },
  { key: 'strawberry', type: 'gloss', name: 'Strawberry Lip Gloss', cutout: 'piece-strawberry-gloss', scale: 1,
    job: 'Hydrating fruity gloss that adds shine without stickiness.',
    ingredients: 'Cocoa Butter, Tomato Seed Oil, Strawberry Oil, Vitamin E' },
  { key: 'eyeshadow', type: 'eyeshadow', name: 'Golden Glow Eyeshadow', cutout: 'piece-eyeshadow', scale: 0.78,
    job: 'Gentle shimmer eyeshadow made with kid-safe ingredients.',
    ingredients: 'Mica, Iron Oxides, Kaolin Clay, Shea Butter, Natural Food-Grade Gold Colour' },
  { key: 'balm', type: 'balm', name: 'Coral Red Lip Balm', cutout: 'piece-balm', scale: 0.9,
    job: 'Moisturizes lips while adding a soft, natural tint.',
    ingredients: 'Beetroot Extract, Tomato Seed Oil, Strawberry Oil, Vitamin E' },
];
/** Cut-outs that card composites may use besides the five PIECES (scripts/cards.mjs; never the hero scene). The
 *  beetroot balm: public/img/cutouts/piece-beetroot-balm-{200,360}.webp, cut from originals/products/beetroot-lip-balm-1.png
 *  (Vision mask kept inside the product's box, the pastel pedestal removed; cutouts/README.md). It is the Complete Beauty
 *  Kit's "Cute Lips Beetroot Lip Balm": the kit's own gallery (complete-beauty-kit-18.webp) shows this same pink
 *  "Beetroot · Lip Balm" box and tube. Real size: a 3 g tube with its box, like the coral balm ("Lip Balms – 6 g" for two). */
export const KIT_PIECES = [...PIECES, { key: 'beetroot', type: 'balm', name: 'Cute Lips Beetroot Lip Balm', cutout: 'piece-beetroot-balm', scale: 0.9 }];
/** The set's own contents line: "Net Quantity: 1 Kit (6 Products): 2xLip Gloss - 12 ml, Blush - 2 g, Eyeshadow - 2 g,
 *  Lip Balm - 3 g, Personalized Pouch - 1 unit" (same file). The pouch: "Personalized Pouch A cute custom pouch to store
 *  makeup and carry it anywhere easily." */
export const POUCH_SET_LINE = 'In the set: 2 lip glosses · blush · eyeshadow · lip balm · Personalized Pouch';
export const POUCH_PIECE = { name: 'Personalized Pouch', job: 'A cute custom pouch to store makeup and carry it anywhere easily.' };

/* ---------- Natural Radiance's own words for the same pieces (product page, §5 Product 5 and 6) ----------
   Source: content/products__natural-radiance-ritual-complete-kids-face-care-combo.md
   - includes: "Combo Includes: Vanilla Lip Gloss – Safe shimmer Rosy Cheeks Blush – Natural pink flush Lipgloss –
     hydrates + Shine Coral Red Lip Balm – Nourishes + tint Golden Glow Eyeshadow – Safe shimmer" (the second gloss is
     unnamed: the gallery labels it Strawberry; client to confirm, A8 / client question 9)
   - ingredients: "Blush: Beetroot Extract, Kaolin Clay, Shea Butter, Vitamin E Lip Gloss: Cocoa Butter, Tomato Seed Oil,
     Strawberry Oil, Vitamin E Lip Balm: Coral Red Natural Food Grade Color, Tomato Seed Oil, Strawberry Oil, Vitamin E
     Gold Eyeshadow: Mica, Iron Oxides, Kaolin Clay, Shea Butter, Golden Natural Food Grade Color"
   - key benefits: "Blush → Gives a natural pink tint & nourishes skin Lip Gloss → Hydrates, protects & adds a glossy
     fruity shine Eyeshadow → Adds safe shimmer, gentle on skin Lip Balm → Moisturizes & adds a tint"
   - how to use: "Blush: Dab a small amount onto the cheeks and blend Lip Gloss: Swipe across lips for a glossy finish
     Eyeshadow: Apply with fingertip or brush Lip Balm: Glide on lips for instant moisture and natural tint Tip: Wash off
     easily with mild soap and water"
   - contents: "Net Quantity: 1 Kit (5 Products): 2x Lip Gloss - 12 ml, Blush - 2 g, Eyeshadow - 2 g, Lip Balm - 3 g" */
export const NR_PIECES = [
  { type: 'gloss', label: 'Lip Gloss', includes: ['Vanilla Lip Gloss – Safe shimmer', 'Lipgloss – hydrates + Shine'], cutouts: ['piece-vanilla-gloss', 'piece-strawberry-gloss'],
    ingredients: 'Cocoa Butter, Tomato Seed Oil, Strawberry Oil, Vitamin E',
    benefit: 'Hydrates, protects & adds a glossy fruity shine', use: 'Swipe across lips for a glossy finish' },
  { type: 'blush', label: 'Blush', includes: ['Rosy Cheeks Blush – Natural pink flush'], cutouts: ['piece-blush'],
    ingredients: 'Beetroot Extract, Kaolin Clay, Shea Butter, Vitamin E',
    benefit: 'Gives a natural pink tint & nourishes skin', use: 'Dab a small amount onto the cheeks and blend' },
  { type: 'eyeshadow', label: 'Gold Eyeshadow', includes: ['Golden Glow Eyeshadow – Safe shimmer'], cutouts: ['piece-eyeshadow'],
    ingredients: 'Mica, Iron Oxides, Kaolin Clay, Shea Butter, Golden Natural Food Grade Color',
    benefit: 'Adds safe shimmer, gentle on skin', use: 'Apply with fingertip or brush' },
  { type: 'balm', label: 'Lip Balm', includes: ['Coral Red Lip Balm – Nourishes + tint'], cutouts: ['piece-balm'],
    ingredients: 'Coral Red Natural Food Grade Color, Tomato Seed Oil, Strawberry Oil, Vitamin E',
    benefit: 'Moisturizes & adds a tint', use: 'Glide on lips for instant moisture and natural tint' },
];
export const NR_TIP = 'Tip: Wash off easily with mild soap and water';
export const NR_INSIDE_LINE = '2 lip glosses · blush · eyeshadow · lip balm'; // from "1 Kit (5 Products): 2x Lip Gloss …"

/* ---------- Contents of every curated product (31) ----------
   line: 'makeup' | 'body' (the store's own two lines: Beauty / Body Care). pieces: one entry per piece in the box.
   inside: the card's "what's inside" line, from the Net Quantity (§5 "Card component"). includes: the "Combo Includes"
   names where the page lists them (used by the ladder). Source: content/products__<handle>.md where it exists, else the
   description_text in source/products.json; the quoted line is in the comment. */
export const CONTENTS = {
  // "1 Kit (6 Products): 2xLip Gloss - 12 ml, Blush - 2 g, Eyeshadow - 2 g, Lip Balm - 3 g, Personalized Pouch - 1 unit"
  'mishmash-playsafe-makeup-combo-copy': { line: 'makeup', pieces: ['gloss', 'gloss', 'blush', 'eyeshadow', 'balm', 'pouch'], inside: '5 pieces + name pouch',
    includes: ['Coral Red Lip Balm', 'Rosy Cheeks Blush', 'Strawberry Lip Gloss', 'Vanilla Lip Gloss', 'Golden Glow Eyeshadow', 'Personalized Pouch'] },
  // "1 Kit (5 Products): 2x Lip Gloss - 12 ml, Blush - 2 g, Eyeshadow - 2 g, Lip Balm - 3 g"
  'natural-radiance-ritual-complete-kids-face-care-combo': { line: 'makeup', pieces: ['gloss', 'gloss', 'blush', 'eyeshadow', 'balm'], inside: '5 pieces',
    includes: ['Vanilla Lip Gloss', 'Rosy Cheeks Blush', 'Lipgloss', 'Coral Red Lip Balm', 'Golden Glow Eyeshadow'] },
  // "1 Kit (5 Products): Lip Gloss - 12 ml, Blush - 2 g, Eyeshadow - 2 g, Lip Balm - 3 g, Lip Balm - 8 g"
  'mishmash-naturals-kids-magical-makeup-combo': { line: 'makeup', pieces: ['gloss', 'blush', 'eyeshadow', 'balm', 'balm'], inside: '5 pieces',
    includes: ['Rose Lip Balm', 'Rosy Cheeks Blush', 'Strawberry Lip Gloss', 'Coral Red Lip Balm', 'Golden Glow Eyeshadow'] },
  // "1 Kit (3 Products) Includes: Body Lotion - 200ml, Shampoo - 200ml, Shower Gel - 200ml"
  '3-in-1-cuddle-care-combo': { line: 'body', pieces: ['body', 'body', 'body'], inside: '3 pieces · 200 ml each' },
  // "1 Kit (4 Products): Vanilla Lip Gloss - 12 ml, Blush - 2 g, Golden Eyeshadow - 2 g, Coral Red Lip Balm - 5 g"
  'sunshine-glow-makeup-combo': { line: 'makeup', pieces: ['gloss', 'blush', 'eyeshadow', 'balm'], inside: '4 pieces',
    includes: ['Rosy Cheeks Blush', 'Vanilla Lip Gloss', 'Golden Eyeshadow', 'Coral Red Lip Balm'] },
  // "1 Kit (4 Products): Strawberry Lip Gloss – 12 ml, Blush – 2 g, Golden Eyeshadow – 2 g, Coral Lip Balm – 5 g"
  // (includes quoted without the page's stock codes "(BLSH)", "(SLG)", "(ESG)", "(CRLB)")
  'shin-sparkle-makeup-combo': { line: 'makeup', pieces: ['gloss', 'blush', 'eyeshadow', 'balm'], inside: '4 pieces',
    includes: ['Rosy Cheeks Blush', 'Strawberry Lip Gloss', 'Golden Eyeshadow', 'Coral Lip Balm'] },
  // "Net Quantity: 1 Eyeshadow (Golden) - 2 g"
  'golden-glow-natural-eye-shadow': { line: 'makeup', pieces: ['eyeshadow'], inside: 'Eyeshadow · 2 g' },
  // "Net Quantity: 200 ml"
  'mishmash-2-in-1-body-lotion-for-kids': { line: 'body', pieces: ['body'], inside: 'Body lotion · 200 ml' },
  // "What's inside: Custom name print — choose the name & font Durable, kid-safe fabric with smooth zipper"
  'personalized-pouch': { line: 'makeup', pieces: ['pouch'], inside: 'Pouch · custom name print' },
  // "Net Quantity: 1 Blush – 2 g"
  'natural-blush-highlighter-kids': { line: 'makeup', pieces: ['blush'], inside: 'Blush · 2 g' },
  // "Net Quantity: 100 ml"
  'mishmash-naturals-kids-face-wash': { line: 'body', pieces: ['body'], inside: 'Face wash · 100 ml' },
  // "Net Quantity: 1 Product: Lip Gloss - 12 ml"
  'strawberry-lip-gloss': { line: 'makeup', pieces: ['gloss'], inside: 'Lip gloss · 12 ml' },
  // "Net Quantity: 3 g"
  'coral-red-natural-lip-balm': { line: 'makeup', pieces: ['balm'], inside: 'Lip balm · 3 g' },
  // "Net Quantity: 1 Kit (3 Products): Body Wash – 30 ml, Body Lotion – 30 ml, Shampoo – 30 ml"
  'personalized-pouch-copy': { line: 'body', pieces: ['body', 'body', 'body'], inside: '3 pieces · 30 ml each' },
  // "Net Quantity: 100–150 ml"
  'mishmash-kids-shampoo-for-scalp-protection': { line: 'body', pieces: ['body'], inside: 'Shampoo · 100–150 ml' },
  // "Net Quantity: 200 ml"
  'mishmash-body-wash-oil-based-shower-gel': { line: 'body', pieces: ['body'], inside: 'Body wash · 200 ml' },
  // "Net Quantity: 100 ml"
  'mishmash-naturals-kids-hair-oil': { line: 'body', pieces: ['body'], inside: 'Hair oil · 100 ml' },
  // "Net Quantity: 100 ml"
  'mishmash-after-shower-body-oil': { line: 'body', pieces: ['body'], inside: 'Body oil · 100 ml' },
  // "Net Quantity: 2 Products (1 Lip Gloss - 12 ml + 1 Blush - 2 g)"; "Rosy Cheeks Blush: Soft Pink Flush Strawberry Lip Gloss"
  'blush-lipgloss-duo': { line: 'makeup', pieces: ['gloss', 'blush'], inside: '2 pieces', includes: ['Rosy Cheeks Blush', 'Strawberry Lip Gloss'] },
  // "Net Quantity: Lip Gloss – 12 ml, Lip Balm – 5 g"; "Strawberry Lip Gloss (12 ml) … Coral Red Lip Balm (5 g)"
  'everyday-shine-duo': { line: 'makeup', pieces: ['gloss', 'balm'], inside: '2 pieces', includes: ['Strawberry Lip Gloss', 'Coral Red Lip Balm'] },
  // "Net Quantity: Lip Gloss – 12 ml, Lip Balm – 5 g"; "Vanilla Lip Gloss – Nourishes + shine Coral Red Lip Balm"
  'sweet-coral-duo': { line: 'makeup', pieces: ['gloss', 'balm'], inside: '2 pieces', includes: ['Vanilla Lip Gloss', 'Coral Red Lip Balm'] },
  // "Net Quantity: Natural Blush – 2 g + Golden Glow Eyeshadow – 2 g"
  'soft-glow-duo': { line: 'makeup', pieces: ['blush', 'eyeshadow'], inside: '2 pieces', includes: ['Natural Blush', 'Golden Glow Eyeshadow'] },
  // "Net Quantity: 2 Products (1 Lip Gloss - 12 ml + 1 Blush - 2 g)"; "Magic Sparkle Vanilla Lip Gloss … Rosy Cheeks Blush"
  'sparkle-shine-duo': { line: 'makeup', pieces: ['gloss', 'blush'], inside: '2 pieces', includes: ['Magic Sparkle Vanilla Lip Gloss', 'Rosy Cheeks Blush'] },
  // "1 Kit (3 Products): Vanilla Lip Gloss - 12 ml, Blush - 2 g, Golden Glow Eyeshadow - 2 g"
  'natural-beauty-trio': { line: 'makeup', pieces: ['gloss', 'blush', 'eyeshadow'], inside: '3 pieces',
    includes: ['Rosy Cheeks Blush', 'Vanilla Lip Gloss', 'Golden Glow Eyeshadow'] },
  // "1 Kit (5 Items including pouch) Personalized Name Pouch – 1 unit Vanilla Lip Gloss – 12 ml Blush – 2 g Golden Eyeshadow – 2 g Coral Red Lip Balm – 5 g"
  'sunshine-glow-makeup-with-pouch': { line: 'makeup', pieces: ['gloss', 'blush', 'eyeshadow', 'balm', 'pouch'], inside: '4 pieces + name pouch',
    includes: ['Rosy Cheeks Blush', 'Vanilla Lip Gloss', 'Golden Eyeshadow', 'Coral Red Lip Balm', 'Personalized Name Pouch'] },
  // "1 Kit (3 Products): Strawberry Lip Gloss - 12 ml, Blush - 2 g, Golden Glow Eyeshadow - 2 g"
  'sparkle-beauty-trio': { line: 'makeup', pieces: ['gloss', 'blush', 'eyeshadow'], inside: '3 pieces',
    includes: ['Rosy Cheeks Blush', 'Strawberry Lip Gloss', 'Golden Glow Eyeshadow'] },
  // "1 Kit (3 Products): Coral Red Lip Balm - 5 g, Blush - 2 g, Golden Glow Eyeshadow - 2 g"
  'rosy-glow-trio': { line: 'makeup', pieces: ['balm', 'blush', 'eyeshadow'], inside: '3 pieces',
    includes: ['Rosy Cheeks Blush', 'Coral Red Lip Balm', 'Golden Glow Eyeshadow'] },
  // "1 Kit (6 Products): Blush – 2 g, Lip Balms – 6 g, Glosses – 12 ml, Eyeshadow – 2 g"; "Combo Includes: Rosy Cheeks
  // Blush … Golden Glow Eyeshadow … Cute Lips Beetroot Lip Balm … Coral Lip Balm … Vanilla Lip Gloss … Strawberry Lip Gloss"
  'complete-beauty-kit': { line: 'makeup', pieces: ['gloss', 'gloss', 'blush', 'eyeshadow', 'balm', 'balm'], inside: '6 pieces',
    includes: ['Rosy Cheeks Blush', 'Golden Glow Eyeshadow', 'Cute Lips Beetroot Lip Balm', 'Coral Lip Balm', 'Vanilla Lip Gloss', 'Strawberry Lip Gloss'] },
  // no Net Quantity on the page (products.json description is page CSS only): the type from the title
  'mishmash-naturals-daily-use-rose-lip-balm': { line: 'body', pieces: ['body'], inside: 'Daily-use lip balm' },
  'mishmash-naturals-daily-use-blueberry-lip-balm': { line: 'body', pieces: ['body'], inside: 'Daily-use lip balm' },
  'mishmash-naturals-daily-use-sunscreen-spf-30': { line: 'body', pieces: ['body'], inside: 'Sunscreen · SPF 30' },
};

/* ---------- Block by Block (§5 Collection 5, §4.6): "Which kit is theirs?" ----------
   Rungs by piece count; each kit's blocks come from CONTENTS (one block per piece, coloured by PIECE_TYPES). Prices,
   ratings and names are read from products.json / RATINGS at render, never typed here. `note` is the difference the
   rung shows between look-alike kits, from the includes above. */
export const LADDER = [
  { pieces: 2, kits: ['sweet-coral-duo', 'everyday-shine-duo', 'blush-lipgloss-duo', 'sparkle-shine-duo', 'soft-glow-duo'], lead: 'sweet-coral-duo' },
  { pieces: 3, kits: ['natural-beauty-trio', 'sparkle-beauty-trio', 'rosy-glow-trio'], lead: 'natural-beauty-trio' },
  { pieces: 4, kits: ['sunshine-glow-makeup-combo', 'shin-sparkle-makeup-combo'],
    notes: { 'sunshine-glow-makeup-combo': 'vanilla gloss', 'shin-sparkle-makeup-combo': 'strawberry gloss' } },
  { pieces: 5, kits: ['natural-radiance-ritual-complete-kids-face-care-combo', 'mishmash-naturals-kids-magical-makeup-combo'],
    notes: { 'natural-radiance-ritual-complete-kids-face-care-combo': 'two glosses', 'mishmash-naturals-kids-magical-makeup-combo': 'two lip balms' } },
  { pieces: 5, pouch: true, kits: ['mishmash-playsafe-makeup-combo-copy'] },
  { pieces: 6, kits: ['complete-beauty-kit'] },
];
/** Desktop: eight towers side by side, 2 · 3 · 4 · 4 · 5 · 5 · 5 + pouch · 6 (§4.6). */
export const TOWERS = ['sweet-coral-duo', 'natural-beauty-trio', 'sunshine-glow-makeup-combo', 'shin-sparkle-makeup-combo',
  'natural-radiance-ritual-complete-kids-face-care-combo', 'mishmash-naturals-kids-magical-makeup-combo',
  'mishmash-playsafe-makeup-combo-copy', 'complete-beauty-kit'];

/* ---------- Card frames (scripts/cards.mjs) ----------
   n: the gallery image number (source/assets/web/products/<handle>-<n>.webp). crop: [x0, y0, x1, y1] as fractions of
   the source, any aspect: cards.mjs places it, top-aligned and whole, on a SQUARE frame (the card is 1:1, fix round 1)
   whose fill is the same crop softly blurred, so no product is ever cut and the band at the bottom sits under the
   quick-add. Frame 0 is the card image, frame 1 the hover frame (desktop, (hover: hover) only). Alt text: frame 0 only.
   The staged pastel-pedestal shots carry the "As Seen on Shark Tank India" badge top-left (x .10–.23, y 0–.16) and a
   text strip from y ≈ .87:
     CLEAR    = below the badge band, above the strip, the full width (no printed word sliced at the sides): for shots
                whose products all start below y .165 (measured on each);
     kit(...)  = a composite of the brand's own product cut-outs (below), for kits whose staged shot has a product top
                inside the badge's band: no card ever carries a baked badge (§5 card rule; Shark Tank stays in the proof
                line). It replaced the green "What's included" slides (close-out round: they broke the pastel grid).
   Hover frames never carry printed ingredient call-outs (they disagreed with the kit lists we print, fact check round 2):
   a kit shows its swatch photo or a clean staged frame, or no second frame. Body care crops stay clear of the
   "Mothers First Choice" seal (bottom-right) and the top-right badge (round 2).
   Home cards were cropped by eye at 400 px on a 5 % grid (2026-11-22). STAGED (the old 4:3 box) is kept for reference. */
const STAGED = [47 / 1620, 256 / 1620, 1571 / 1620, 1399 / 1620];
const CLEAR = [0.02, 0.165, 0.98, 0.86];
const MID = [0, 0.125, 1, 0.875];
const LOW = [0, 0.2, 1, 0.95];
const f = (n, crop = STAGED, alt = '') => ({ n, crop, alt });
/** A composite frame (close-out round), made by scripts/cards.mjs from the brand's own product cut-outs only:
 *  public/img/cutouts/piece-*-360.webp, each cut from one product photo (cutouts/README.md):
 *    blush ← natural-blush-highlighter-kids-1 · vanilla ← magic-sparkle-vanilla-lip-gloss-1 ·
 *    strawberry ← strawberry-lip-gloss-1 · eyeshadow ← golden-glow-natural-eye-shadow-1 · balm ← coral-red-natural-lip-balm-1 ·
 *    pouch ← personalized-pouch-1 (pouch-front-900 + pouch-zip; the name band carries our Nunito outlines, like the live print).
 *  Only the kit's own pieces, per its contents line (CONTENTS above), in real size order, on a pastel pedestal ground. */
const kit = (pieces, ground, alt, pouch = false) => ({ n: 'kit', kit: { pieces, ground, pouch }, alt });
export const CARD_FRAMES = {
  // fix round 1 (collection): a composite of its own five pieces (PIECES = this set's page) + the name pouch, so no printed
  // call-out label rides on the card
  'mishmash-playsafe-makeup-combo-copy': [kit(['blush', 'vanilla', 'strawberry', 'eyeshadow', 'balm'], '#C6CFFE', 'Kids Makeup Set with Personalised Pouch: vanilla and strawberry lip glosses, Rosy Cheeks blush, Golden Glow eyeshadow and coral red lip balm in front of the rainbow name pouch', true), f(6, MID)],
  'natural-radiance-ritual-complete-kids-face-care-combo': [f(1, [0.02, 0.165, 0.98, 0.86], 'Natural Radiance Makeup Combo: two lip glosses, blush, eyeshadow and lip balm on pastel blocks'), f(4, MID)],
  'mishmash-naturals-kids-magical-makeup-combo': [f(1, [0.02, 0.168, 0.98, 0.86], 'Kids Magical Makeup Combo: lip gloss, blush, eyeshadow and two lip balms on pastel blocks')],
  '3-in-1-cuddle-care-combo': [f(1, [0.22, 0.2, 1, 0.785], '3 in 1 Cuddle Care Combo: body lotion, shampoo and shower gel bottles'), f(3, LOW)],
  'sunshine-glow-makeup-combo': [kit(['vanilla', 'blush', 'eyeshadow', 'balm'], '#F6D8BF', 'Sunshine Glow Makeup Combo: vanilla lip gloss, blush, golden eyeshadow and coral red lip balm'), f(5, MID)],
  'shin-sparkle-makeup-combo': [kit(['strawberry', 'blush', 'eyeshadow', 'balm'], '#F4C6E8', 'Shimmery Glam Makeup Combo: strawberry lip gloss, blush, golden eyeshadow and coral lip balm')],
  'golden-glow-natural-eye-shadow': [f(1, CLEAR, 'Golden Glow Natural Eye Shadow on a lilac block')],
  'mishmash-2-in-1-body-lotion-for-kids': [f(1, [0, 0, 0.74, 0.97], 'Mishmash 2-in-1 Body Lotion For Kids, 200 ml bottle')], // hover -3 dropped: printed call-outs not on the product page (fix round 1)
  'personalized-pouch': [f(1, [0, 0.02, 1, 0.79], 'Personalized Pouch: a fabric zip pouch with a rainbow print and the words "Your Kid\'s Name"'), f(3, [0.093, 0.2, 0.907, 0.81])],
  'natural-blush-highlighter-kids': [f(1, CLEAR, 'Rosy Cheeks Natural Blush compact on a lilac block')],
  // frame 1 starts below the printed "Hydrate • Cleanse • Nourish" line, so no printed word is sliced (fix round 1)
  'mishmash-naturals-kids-face-wash': [f(1, [0.12, 0.355, 0.98, 0.95], 'Mishmash Naturals Kids Face Wash, 100 ml foaming bottle'), f(2, LOW)],
  'strawberry-lip-gloss': [f(1, CLEAR, 'Magic Sparkle Strawberry Lip Gloss and its box on a pastel block'), f(4, [0, 0, 1, 0.75])],
  'coral-red-natural-lip-balm': [f(1, CLEAR, 'Coral Red Natural Lip Balm and its box on pastel blocks')],
  // fix round 1: the three bottles only. The photo also shows a pouch that the contents line does not list ("1 Kit (3
  // Products): Body Wash – 30 ml, Body Lotion – 30 ml, Shampoo – 30 ml"): client question. Hover -4 dropped (printed call-outs).
  'personalized-pouch-copy': [f(1, [0.01, 0.338, 0.47, 0.73], 'Travel Kit: body wash, body lotion and shampoo, 30 ml each')],
  'mishmash-kids-shampoo-for-scalp-protection': [f(1, [0, 0, 0.74, 0.97], 'Mishmash Kids Shampoo for Scalp Protection bottle')], // hover -4 dropped (fix round 1)
  'mishmash-body-wash-oil-based-shower-gel': [f(1, [0, 0, 0.74, 0.97], 'Mishmash Body Wash (Oil-Based Shower Gel) bottle')], // hover -5 dropped (fix round 1)
  // frame 1 starts below the printed "Strengthen • Nourish • Protect" line, so no printed word is sliced (fix round 1)
  'mishmash-naturals-kids-hair-oil': [f(1, [0.12, 0.355, 0.98, 0.95], 'Mishmash Naturals Kids Kwath-Based Hair Oil bottle'), f(2, LOW)],
  'mishmash-after-shower-body-oil': [f(1, [0.1, 0.2, 0.9, 0.8], 'Mishmash After Shower Body Oil spray bottle'), f(3, LOW)],
  'blush-lipgloss-duo': [f(1, CLEAR, 'Rosy Glow blush and Magic Sparkle lip gloss on pastel blocks')],
  'everyday-shine-duo': [kit(['strawberry', 'balm'], '#F4C6E8', 'Everyday Shine Duo: strawberry lip gloss and coral red lip balm')],
  'sweet-coral-duo': [kit(['vanilla', 'balm'], '#C5E9D7', 'Sweet Coral Duo: vanilla lip gloss and coral red lip balm'), f(4, MID)],
  'soft-glow-duo': [f(1, [0.02, 0.05, 0.98, 0.79], 'Soft Glow Duo: blush and eyeshadow on pastel blocks')],
  'sparkle-shine-duo': [kit(['vanilla', 'blush'], '#E8CFEF', 'Sparkle Shine Duo: Magic Sparkle vanilla lip gloss and Rosy Cheeks blush'), f(7, MID)],
  'natural-beauty-trio': [f(1, [0.02, 0.03, 0.98, 0.87], 'Natural Beauty Trio: vanilla lip gloss, blush and eyeshadow on pastel blocks'), f(5, MID)],
  'sunshine-glow-makeup-with-pouch': [kit(['eyeshadow', 'blush', 'vanilla', 'balm'], '#AEE5FE', 'Sunshine Glow Makeup with Pouch: golden eyeshadow, blush, vanilla lip gloss, lip balm and a personalized name pouch', true), f(5, MID)],
  'sparkle-beauty-trio': [kit(['strawberry', 'blush', 'eyeshadow'], '#C6CFFE', 'Sparkle Beauty Trio: strawberry lip gloss, blush and Golden Glow eyeshadow')],
  'rosy-glow-trio': [kit(['balm', 'blush', 'eyeshadow'], '#FFE6B2', 'Rosy Glow Trio: coral red lip balm, blush and Golden Glow eyeshadow')],
  // fix round 1: a composite of its six pieces ("Combo Includes": Rosy Cheeks Blush, Golden Glow Eyeshadow, Cute Lips
  // Beetroot Lip Balm, Coral Lip Balm, Vanilla Lip Gloss, Strawberry Lip Gloss). The staged photo's call-outs label a "ROSE
  // LIP BALM" jar that the contents line does not list (open question).
  'complete-beauty-kit': [kit(['vanilla', 'strawberry', 'blush', 'eyeshadow', 'balm', 'beetroot'], '#C5E9D7', 'Complete Beauty Kit: vanilla and strawberry lip glosses, Rosy Cheeks blush, Golden Glow eyeshadow, coral and beetroot lip balms')],
  'mishmash-naturals-daily-use-rose-lip-balm': [f(1, CLEAR, 'Mishmash Naturals Daily Use Rose Lip Balm jar and box'), f(3, MID)],
  'mishmash-naturals-daily-use-blueberry-lip-balm': [f(1, CLEAR, 'Mishmash Naturals Daily Use Blueberry Lip Balm jar and box'), f(4, [0, 0, 1, 0.75])],
  'mishmash-naturals-daily-use-sunscreen-spf-30': [f(1, [0, 0.12, 1, 0.87], 'Mishmash Naturals Daily Use Sunscreen SPF 30 bottle')], // hover -4 dropped (fix round 1)
};

