// Product galleries (DESIGN-DIRECTION §5 Product row 1, §6 "Gallery tiles held back"; CRO P2). Pure data, no imports:
// lib/pdp.js (render) and scripts/gallery.mjs (export + audit/pdp-frames.jpg) both read it.
//
// Every frame below was checked by eye on 2026-11-23 (contact sheets of all 31 products' crawled images). The rule, for
// every product: a frame is held back when it prints a claim the product's own page does not make, or one the site
// must never make (§6): "India's 1st / first", "100% Natural", "100% chemical free", ISO / GMP badges, survey figures
// ("12,000+ moms", "94% of moms", 96 / 94 / 98 %), "Prevents sun damage, fades scars, lightens dark skin", "reduce
// pigmentation", "combats UV damage", "hypo allergic", before/after shots, "Why Us?" tables against "Other Brand",
// adult-vs-kids makeup comparisons, the "10–12 First Real Makeup" age card, a free-sunscreen offer, or ingredient
// call-outs that differ from the product page's own ingredient list (e.g. the gloss call-outs "Mulberry, Mint,
// Hibiscus" on a kit whose page lists "Cocoa Butter, Tomato Seed Oil, Strawberry Oil, Vitamin E"). The Shark Tank badge
// is never the lead frame.
//
// lead: 'nr'   → cutouts/nr-staged-4x3.webp (Natural Radiance only: the staged kit, cropped clear of the badge and text
//                strip, cutouts/README.md); its fixed 4:3 box is the page's LCP.
//       'card' → the product's card frame (cards/<handle>-<n>-720.webp, scripts/cards.mjs: a clean crop of the staged
//                shot, or a composite of the brand's own cut-outs), so the card → product morph lands on the same picture.
// leadCrop: [x0, y0, x1, y1] → tile 1 is this crop of image 1 instead of the card's crop (fix round 1).
// hover: true → the card's second frame (already vetted for the cards) follows the lead (hoverAlt: its alt text).
// frames: [n, alt] — n is the gallery image number (source/assets/web/products/<handle>-<n>.webp); alt is one of the
//         KINDS below (written from the product name) or a literal string.
// held: frames left out, with the reason (reported, never rendered).

export const KINDS = {
  inc: (name) => `What's included in the ${name}, piece by piece`,
  pkg: () => 'Packaging may vary: either of the two packs shown may arrive',
  swatch: (name) => `Swatches of the ${name} shades on a hand`,
  // transcribed from the frame itself (fix round 1, F11)
  eat: () => 'The photo reads: “What if she accidentally eats/ lick it? Made with ingredients you’d recognize from food.” Its call-outs: Beetroot Extract, Strawberry Oil, Cocoa Butter, Food Grade Mica, Vitamin E',
  experts: () => 'Developed with Ayurvedic experts: Dr. S.P. Singh, Bachelor of Ayurvedic Medicine and Surgery (BAMS), 40+ years of experience; manufactured in an AYUSH certified facility',
  ayush: () => 'Children holding up the brand’s AYUSH certificate',
  how: (name) => `How to use the ${name}, step by step`,
  vanilla: () => 'Magic Sparkle Vanilla Lip Gloss and its box on blue blocks',
};

/** Fix round 1 (facts F1, F4, F6, F8), held back on EVERY product, so not repeated in each `held` list below:
 *  - the "kids holding a certificate" frame ('ayush' kind): its lower half is a Chem Master organic-material declaration
 *    (NPOP / EU / NOP, "WHO GMP GENEVA and GMP MINISTRY OF AYUSH"), not an AYUSH certificate;
 *  - "DEVELOPED WITH AYURVEDIC EXPERTS · BACKED BY SCIENCE" ('experts' kind): the source says "reviewed by";
 *  - the ingestion frame where the kit's own lists lack its "Strawberry Oil" / "Cocoa Butter" (Complete Beauty Kit -4,
 *    Sunshine Glow -7, Rosy Glow Trio -5);
 *  - body-care "How to use" frames with unsourced copy (shampoo -3 "boost blood circulation", "No sulfates, no toxins";
 *    body wash -4 "Unlike chemical soaps, it's harmless"; body lotion -4 "non-toxic … protected all day"; after-shower
 *    oil -2 "Baby oil is perfect for daily care"). */
export const HELD_EVERYWHERE = ['ayush', 'experts'];
export const GALLERY = {
  'natural-radiance-ritual-complete-kids-face-care-combo': {
    lead: 'nr',
    frames: [[3, 'inc'], [4, 'swatch'], [19, 'eat'], [2, 'pkg']],
    held: {
      1: 'Shark Tank badge and "India\'s 1st" strip (its badge-free crop leads, as nr-staged-4x3)',
      5: '"Every colour comes from nature", "India\'s 1st", ISO and GMP badges (§6)',
      6: '"100% Natural", "India\'s 1st" (§6)',
      7: 'gloss call-outs (mulberry, mint, hibiscus) differ from the page\'s Lip Gloss list',
      8: '"100% Natural Extracts" and gloss call-outs not on the page',
      9: '"100% Natural Extracts" and blush call-outs (sunflower wax, vitamin C, rice bran wax) not on the page',
      10: 'blush call-outs (vitamin C, glycerine, rice bran and sunflower wax) differ from the page\'s Blush list',
      11: 'gloss call-outs (mulberry, mint, pomegranate) differ from the page\'s Lip Gloss list',
      12: '"100% Natural Extracts", "reduce pigmentation", "combats UV damage"',
      13: 'eyeshadow call-outs (grape seed oil, vitamin A, glycerine) differ from the page\'s Gold Eyeshadow list',
      14: '"Prevents sun damage, fades scars, lightens dark skin", "100% Natural Extracts"',
      15: 'lip balm call-outs (sunflower wax, carrot, coral) differ from the page\'s Lip Balm list',
      16: '"100% Natural Extracts" and lip balm call-outs not on the page',
      17: 'fix round 1 (F4): "DEVELOPED WITH AYURVEDIC EXPERTS · BACKED BY SCIENCE", "Founder of Nagarjuna": the source says "reviewed by" and "Previous Founder"',
      18: 'fix round 1 (F1): not an AYUSH certificate: a Chem Master "Declaration for the cosmetic products made with organic and natural material" printing NPOP / EU / NOP organic standards and "WHO GMP GENEVA and GMP MINISTRY OF AYUSH" (no source for GMP or organic certification); the FAQ\'s AYUSH wording stays as text',
      20: '"94% of moms confirmed …" (§6)',
      21: '"10–12 First Real Makeup", a beauty frame (§6)',
      22: 'claims about adult makeup (§6)',
      23: '"Loved by 12,000+ moms", 96 / 94 / 98 % (§6)',
      24: '"100% chemical free", "100% natural" badges (§6)',
    },
  },
  'mishmash-playsafe-makeup-combo-copy': {
    lead: 'card',
    frames: [[4, 'inc'], [2, 'Personalized Pouch: "get your kids name print in the Band"; a girl with her pouch, "Keep your little One\'s Happiness inside"'],
      [18, 'Personalized Pouch, front: the rainbow print and "Your Kid\'s Name"'], [17, 'Personalized Pouch, back: the rainbow print with the Mishmash Naturals logo'],
      [6, 'swatch'], [15, 'vanilla'], [22, 'eat']],
    held: { 1: 'Shark Tank badge, "India\'s 1st" strip', 3: '"India\'s First Ayurvedic Sunscreen", a free-gift offer', 5: '"100% Natural", "India\'s 1st"', '7–14, 16': 'ingredient call-outs not on the page, "100% Natural Extracts", sun / scar / lightening claims', 11: 'lip balm call-outs (dragon fruit, pomegranate) not on the page', 19: '"Why Us?" table against "Other Brand"', '23–27': 'survey figures, "First Real Makeup", adult-makeup claims, "100% natural" badges' },
  },
  'mishmash-naturals-kids-magical-makeup-combo': {
    lead: 'card',
    frames: [[3, 'inc'], [17, 'eat'], [2, 'pkg']],
    held: { 1: 'Shark Tank badge (its crop leads)', 22: 'Shark Tank badge', 4: '"Every colour comes from nature", "India\'s 1st"', 5: '"100% Natural"', '6–13': 'ingredient call-outs not on the page, "100% Natural Extracts", sun / scar claims', 14: '"100% natural" badges', '18–21': 'survey figures, "First Real Makeup", adult-makeup claims' },
  },
  '3-in-1-cuddle-care-combo': {
    lead: 'card',
    frames: [[2, 'What\'s included: oil-based shower gel, scalp protection mild shampoo and 2-in-1 body lotion + cream'], [4, 'pkg']],
    held: { 1: 'Shark Tank badge (its crop leads)', 3: 'ingredient imagery not matched to the page', 5: '"Why Us?" table against "Other Brand"' },
  },
  'sunshine-glow-makeup-combo': {
    lead: 'card',
    frames: [[4, 'inc'], [5, 'swatch'], [17, 'vanilla'], [3, 'pkg']],
    held: { '1, 24': 'Shark Tank badge, "India\'s 1st"', 2: '"India\'s First Ayurvedic Sunscreen", a free-gift offer', 6: '"100% Natural"', '8–11': 'survey figures, "First Real Makeup", adult-makeup claims', 13: '"Every colour comes from nature"', 14: '"Why Us?" table', '15, 16, 18–21': 'call-outs not on the page, "100% Natural Extracts", sun / scar claims', 22: '"100% natural" badges' },
  },
  'shin-sparkle-makeup-combo': {
    lead: 'card',
    frames: [[2, 'inc'], [5, 'eat'], [3, 'pkg']],
    held: { '1, 22': 'Shark Tank badge, "India\'s 1st"', 4: '"100% Natural"', '6–9': 'survey figures, "First Real Makeup", adult-makeup claims', 11: '"Every colour comes from nature"', '12–18': 'call-outs not on the page, "100% Natural Extracts"', 19: 'small printed copy not checkable', 21: '"100% natural" badges' },
  },
  'golden-glow-natural-eye-shadow': {
    lead: 'card',
    frames: [],
    held: { 1: 'Shark Tank badge (its crop leads)', 2: '"Prevents sun damage, fades scars, lightens dark skin"', 3: 'vitamin A and E call-outs not in its ingredient list', 4: 'an organic-certification declaration not on the page', 5: '"Our Product Benefits" icons not on the page', 6: '"100% chemical free", "100% natural" badges' },
  },
  'mishmash-2-in-1-body-lotion-for-kids': {
    lead: 'card',
    // fix round 1: the card's crop prints "No silicones" (not on this page), as on the shampoo: the bottle alone
    leadCrop: [0.28, 0.1, 0.74, 0.92],
    frames: [[2, 'pkg']],
    held: { 1: 'Shark Tank badge (its crop leads)', 3: 'call-outs (coconut, turmeric) not in its ingredient list', 5: '"itchy patches" comparison', 6: '"Why Us?" table', 7: 'cartoon claims against dry skin', 8: '"100% natural" badges' },
  },
  'personalized-pouch': {
    lead: 'card',
    hover: true, hoverAlt: 'A sample Personalized Pouch printed with the name AMAY',
    frames: [[2, 'Personalized Pouch, back: the rainbow print with the Mishmash Naturals logo'], [4, 'Two photos of a boy holding his Personalized Pouch printed with his name, GAURISH']],
    held: {},
  },
  'natural-blush-highlighter-kids': {
    lead: 'card',
    frames: [[3, 'Rosy Cheeks blush; the photo’s call-outs: Vitamin C, Vegetable Glycerine, Rice Bran Wax, Sunflower Wax, Shea Butter'], [2, 'pkg']],
    held: { 1: 'Shark Tank badge (its crop leads)', 4: '"100% Natural Extracts"', 5: '"Our Product Benefits" icons not on the page', 6: '"100% chemical free", "100% natural" badges' },
  },
  'mishmash-naturals-kids-face-wash': {
    lead: 'card',
    frames: [[2, 'The face wash; the photo reads “Goodness in every foam”, its call-outs: Coconut, Vetiver, Ghritkumari, Suvarnapushphi, Yastimadhu, Oat Extract'], [4, 'how']],
    held: { 1: 'Shark Tank badge (its crop leads)', 3: 'comparison with "Typical Adult Face Wash"' },
  },
  'strawberry-lip-gloss': {
    lead: 'card',
    hover: true, hoverAlt: 'Magic Sparkle Strawberry Lip Gloss bottles lying on pink',
    frames: [[2, 'Magic Sparkle Strawberry Lip Gloss; the photo’s call-outs: Mulberry Extract, Tomato Seed Oil, Strawberry Flavour, Mint Oil, Pomegranate Seed Oil']],
    held: { 1: 'Shark Tank badge (its crop leads)', 3: '"100% Natural Extracts", "reduce pigmentation"', 5: 'small printed copy not checkable', 6: 'an organic-certification declaration not on the page', 7: '"Our Product Benefits" icons', 8: '"100% chemical free", "100% natural" badges' },
  },
  'coral-red-natural-lip-balm': {
    lead: 'card',
    frames: [],
    held: { 1: 'Shark Tank badge (its crop leads)', 2: 'small printed copy not checkable', 3: 'call-outs (carrot, coral) not in its ingredient list', 4: '"Our Product Benefits" icons', 5: '"100% chemical free", "100% natural" badges' },
  },
  'personalized-pouch-copy': {
    lead: 'card',
    frames: [[2, 'Personal Care Sample: body lotion, shampoo and body wash bottles']],
    held: { 1: 'shows a small pouch the contents line does not list (client question; its bottles-only crop leads)', 3: 'the small pouch alone (client question)', '4–9': 'ingredient call-outs not on the page, "100% Natural Extracts"' },
  },
  'mishmash-kids-shampoo-for-scalp-protection': {
    lead: 'card',
    // fix round 1 (F8): the card's crop prints "No silicones" (not on this page): the bottle alone, clear of the text column
    leadCrop: [0.27, 0.1, 0.74, 0.9],
    frames: [[2, 'pkg']],
    held: { 1: 'Shark Tank badge (its crop leads)', 4: 'ingredient imagery not matched to the page', 5: '"tears & irritation" comparison', 6: '"Why Us?" table', 7: 'cartoon claims', 8: '"100% natural", "hypo allergic" badges' },
  },
  'mishmash-body-wash-oil-based-shower-gel': {
    lead: 'card',
    frames: [[2, 'pkg']],
    held: { 1: 'Shark Tank badge (its crop leads)', 3: 'cartoon claims', 5: 'ingredient imagery not matched to the page', 6: '"Risk of irritation" comparison', 7: '"Why Us?" table', 8: '"100% natural", "hypo allergic" badges' },
  },
  'mishmash-naturals-kids-hair-oil': {
    lead: 'card',
    frames: [[2, 'The hair oil; the photo reads “Goodness in every drop”, its call-outs: Amla, Almond, Coconut Oil, Bhringraj, Fenugreek, Manjistha, Brahmi'], [4, 'how']],
    held: { 1: 'Shark Tank badge (its crop leads)', 3: 'comparison with "Typical Adult Hair Oil"', 5: '"100% natural" badges' },
  },
  'mishmash-after-shower-body-oil': {
    lead: 'card',
    frames: [],
    held: { '1, 5': 'Shark Tank badge (its crop leads)', 3: 'ingredient imagery not matched to the page', 4: '"Why Us?" table', 6: '"100% natural", "hypo allergic" badges' },
  },
  'blush-lipgloss-duo': {
    lead: 'card',
    frames: [[3, 'pkg']],
    held: { 1: 'Shark Tank badge (its crop leads)', '2, 5': '"100% Natural Extracts"', 4: 'blush call-outs (glycerine, shea butter) not in its ingredient list', 6: 'gloss call-outs not in its list', 7: 'an organic-certification declaration', 8: '"Our Product Benefits" icons', 9: '"100% chemical free" badges' },
  },
  'everyday-shine-duo': {
    lead: 'card',
    frames: [[2, 'inc']],
    held: { 1: 'Shark Tank badge, "India\'s 1st"', 3: '"Why Us?" table', '4–7': 'call-outs not on the page, "100% Natural Extracts"', 8: '"100% natural" badges' },
  },
  'sweet-coral-duo': {
    lead: 'card',
    frames: [[2, 'inc'], [4, 'vanilla']],
    held: { 1: 'Shark Tank badge, "India\'s 1st"', 3: '"Why Us?" table', '5–7': 'call-outs not on the page, "100% Natural Extracts"', 8: '"100% natural" badges' },
  },
  'soft-glow-duo': {
    lead: 'card',
    frames: [[2, 'pkg']],
    held: { 10: '"India\'s 1st" strip', 3: '"Why Us?" table', '4–7': 'call-outs not on the page, "100% Natural Extracts", sun / scar claims', 8: '"100% natural" badges' },
  },
  'sparkle-shine-duo': {
    lead: 'card',
    frames: [[2, 'inc'], [7, 'vanilla'], [3, 'pkg']],
    held: { 1: 'Shark Tank badge, "India\'s 1st"', 4: '"Why Us?" table', '5, 6, 8': 'call-outs not on the page, "100% Natural Extracts"', 9: '"100% natural" badges' },
  },
  'natural-beauty-trio': {
    lead: 'card',
    frames: [[3, 'inc'], [5, 'vanilla'], [2, 'pkg']],
    held: { 13: '"India\'s 1st" strip', 4: '"Why Us?" table', '6–8, 10, 11': 'call-outs not on the page, "100% Natural Extracts", sun / scar claims', 9: '"100% natural" badges' },
  },
  'sunshine-glow-makeup-with-pouch': {
    lead: 'card',
    frames: [[3, 'inc'], [5, 'swatch'], [6, 'eat']],
    held: { '1, 18': 'Shark Tank badge, "India\'s 1st"', 2: '"India\'s First Ayurvedic Sunscreen", a free-gift offer', 4: '"100% Natural"', '7–10': 'survey figures, "First Real Makeup", adult-makeup claims', 12: '"Why Us?" table', 13: '"Every colour comes from nature"', '14–17, 19, 20': 'call-outs not on the page, "100% Natural Extracts"', 21: '"100% natural" badges' },
  },
  'sparkle-beauty-trio': {
    lead: 'card',
    frames: [[4, 'inc'], [5, 'eat'], [3, 'pkg']],
    held: { '1, 20': 'Shark Tank badge, "India\'s 1st"', 2: '"100% Natural"', '6–9': 'survey figures, "First Real Makeup", adult-makeup claims', 11: '"Why Us?" table', '12–17': 'call-outs not on the page, "100% Natural Extracts"', 18: '"100% natural" badges' },
  },
  'rosy-glow-trio': {
    lead: 'card',
    frames: [[3, 'inc'], [2, 'pkg']],
    held: { '1, 19': 'Shark Tank badge, "India\'s 1st"', 4: '"100% Natural"', '6–9': 'survey figures, "First Real Makeup", adult-makeup claims', 11: '"Why Us?" table', '12–16': 'call-outs not on the page, "100% Natural Extracts"', 17: '"100% natural" badges' },
  },
  'complete-beauty-kit': {
    lead: 'card',
    frames: [[15, 'vanilla'], [3, 'pkg']],
    held: { '1, 24': 'Shark Tank badge, "India\'s 1st"; call-outs label a Rose Lip Balm its contents line does not list', 2: '"100% Natural"', '5–8': 'survey figures, "First Real Makeup", adult-makeup claims', 10: '"Why Us?" table', '11–14, 16–21': 'call-outs not on the page, "100% Natural Extracts", sun / scar claims', 22: '"100% natural" badges' },
  },
  'mishmash-naturals-daily-use-rose-lip-balm': {
    lead: 'card',
    frames: [[3, 'Two jars of Daily Use Rose Lip Balm on pink']],
    held: { 1: 'Shark Tank badge (its crop leads)', 2: '"heals" call-out', 4: '"Every colour comes from nature", "India\'s 1st"', 5: '"Why Us?" table', 6: '"100% natural" badges' },
  },
  'mishmash-naturals-daily-use-blueberry-lip-balm': {
    lead: 'card',
    hover: true, hoverAlt: 'Three jars of Daily Use Blueberry Lip Balm',
    frames: [],
    held: { 1: 'Shark Tank badge (its crop leads)', '2, 3': 'call-outs not checked against a product page (none crawled), "100% Natural"-style claims', 5: 'a before/after lip photo', 6: '"Why Us?" table', 7: '"100% natural" badges' },
  },
  'mishmash-naturals-daily-use-sunscreen-spf-30': {
    lead: 'card',
    frames: [],
    held: { 2: '"Hypo allergic"', 3: 'comparison with "Others"', 4: '"Rubs in smooth and dries clear" (not on the page)', 5: '"Why Us?" table', 6: '"100% natural" badges' },
  },
};
/** Every gallery frame file name: gallery/<handle>-<n>-{600,1000}.webp (scripts/gallery.mjs). */
export const GALLERY_W = [600, 1000];
