// Product pages (DESIGN-DIRECTION §5 "Product", CRO-SPEC P1–P19): every line the five product pages show beyond
// products.json, verbatim from each product's own page (source/content/products__<handle>.md), per series and per
// colour. Data only (DOM-free): imported by the sections' render() (build-time prerender), so none of it reaches the
// browser bundle (scripts/trim-source-plugin.mjs strips render()).
// Cuts, marked "…" (as in the home FAQ): every clause of the Design / Material / Wide Toe Box text that promises a
// health or body outcome ("reducing the risk of ankle twists, slips and falls", "helps reduce rashes", "to protect
// your joints, reduce fatigue", "keeping feet healthier and stronger", the low heel drop's "reduces excessive load on
// your knees and forefoot, supporting a more natural gait", "keeping feet healthy, odour-free and strong", "reducing
// side-pressure and restoring your natural balance"), which OWNER-BRIEF §2 rules out (no relief, cure or prevention
// promise; the FAQ: "we're a footwear brand, not a medical provider"). Whole clauses only, so what stays is verbatim;
// nothing is added. The client is asked for substantiation (brand.js openQuestions, source/missing.md row 21).
// Shopify port: product metafields (highlights, specs, tiles, details) and the reviews app's export.

/* ------------------------------------------------------------------ per series */
const ACTIVE = {
  essential: {
    h: 'The Active Essential',
    line: 'A definitive shoe built for comfort that holds up - through your morning jog, weekend sport and evening stroll.',
    // the four highlights and the brand line icon each uses (brand/home-image-5…8; the collar has none, so it is drawn)
    points: [
      { text: 'Foot-shaped toe box for natural splay', icon: 8 },
      { text: 'Adaptive midsole absorbs heavy impact', icon: 6 },
      { text: 'Precision rocker rolls foot forward', icon: 7 },
      { text: 'Quick-entry collar for easy access', icon: 'collar' },
    ],
  },
  story: { h: "Slowing down isn't part of the plan." }, // paragraph per colour (punctuation differs, below)
  putOn: {
    h: 'Lacing: Set once, step in', // tile "Lacing · Set once, step in"
    closure: 'Elastic lacing for easy entry', // Specifications "Closure"
    feature: { h: 'Quick-Entry Collar', p: 'A wide-opening collar with quick fastening and a firm heel counter gives you secure, locked-in access without the daily bend-and-reach.' }, // The Silwer Anatomy
    img: 11, alt: 'The Quick-Entry Collar card: the heel of the shoe from above, its wide collar opening marked with an arrow', // gallery -11
  },
  design: 'A wide, foot-shaped toe box lets toes splay and move naturally … A high ground-contact outsole creates a wide, stable base for extra stability, pronation control and grip … Elastic lacing and a wide-entry collar keep the fit simple to get into.',
  material: 'A high-quality lightweight engineered mesh upper keeps feet cool and dry even in warm climates, with breathability that keeps you fresh … A premium bamboo fabric inner lining keeps feet fresh through long hours of wear. An ergonomic footbed, built with open-cell foam, strikes the right balance of stability and cushioning … A high-elastic EVA midsole is paired with a heavy-duty TPR tread underfoot.',
  toeBox: 'A foot-shaped forefoot allows your toes to splay naturally …', // The Silwer Anatomy "Wide Toe Box"
  // Specifications, verbatim labels and values; `line`: the Measured key that draws it (weight and closure only light)
  specs: [
    { key: 'weight', label: 'Weight (UK size 8)', value: '310 g' },
    { key: 'stack', label: 'Stack height', value: '25 mm' },
    { key: 'drop', label: 'Heel-to-toe drop', value: '5 mm' },
    { key: 'contact', label: 'Ground-contact area', value: '85%', meter: 0.85 },
    { key: 'collar', label: 'Collar height', value: '60 mm' },
    { key: 'toe', label: 'Toe spring', value: '18 mm' },
    { key: 'heel', label: 'Heel spring', value: '12 mm' },
    { key: 'closure', label: 'Closure', value: 'Elastic lacing for easy entry', text: true },
  ],
  parts: {
    eyebrow: 'Premium materials',
    h: 'Made to last, part by part.',
    line: 'Seven parts, each made in a material we chose over a cheaper one. This is where the price of your pair goes.',
    // the seven tiles, verbatim; `part`: the layer that lifts; `ring`: the region (source px of the exploded photo) for
    // parts with no layer of their own (DESIGN-DIRECTION §4.7; checked by eye on silwer-active-ink-blue-8)
    tiles: [
      { name: 'Outsole', text: 'TPR rubber', part: 'outsole' },
      { name: 'Midsole', text: 'High-elastic EVA', part: 'midsole' },
      { name: 'Insole', text: 'Open-cell PU, Natural fabric lined', part: 'insole', confirm: true },
      { name: 'Upper', text: 'Engineered jacquard mesh', part: 'upper' },
      { name: 'Lacing', text: 'Set once, step in', ring: [360, 255, 560, 470] },
      { name: 'Lining', text: 'Superior lycra', ring: [560, 237, 790, 330], confirm: true },
      { name: 'Heel counter', text: 'Firm, shaped support', ring: [690, 300, 805, 505] }, // above the sole line (fix round 1)
    ],
  },
  // DESIGN-DIRECTION §5 Product 1 (the same shot list for every Active colour), less the brand's infographic cards whose
  // baked-in text makes a body-outcome claim (fix round 2; checked by eye on all three colours): 8 the exploded view
  // ("reducing excess pressure on your feet and restoring balance", "stops bacteria growth and odour", "reducing
  // excess impact on joints"), 9 Wide Toe Box ("reducing side-pressure and restoring your natural balance"), 12 Low
  // Heel Drop ("maintains natural alignment") and 13 Steadier landings ("Most slips occur in the split second your heel
  // lands…"). Kept: pure product shots, and cards with neutral text only (3 and 6: part labels; 10 High-Contact
  // Outsole: grip; 11 Quick-Entry Collar: access). The question is source/missing.md row 21 (footer list).
  gallery: [1, 4, 2, 5, 7, 6, 3, 14, 10, 11],
};

const EASE = {
  essential: {
    h: 'The All-Day Essential',
    line: 'A definitive shoe built for real comfort - the morning walk, an afternoon in the garden, or simply being on your feet without a second thought.',
    points: [
      { text: 'Foot-shaped toe box for natural splay', icon: 8 },
      { text: 'Adaptive midsole absorbs heavy impact', icon: 6 },
      { text: 'Quick-entry collar for easy access', icon: 'collar' },
      { text: 'Breathable knit upper keeps feet cool', icon: 5 },
    ],
  },
  story: {
    h: 'Squeezing into narrow shoes is over.',
    p: 'The Silwer Ease opens wide from above for seamless, instant step-in. Designed specifically to accommodate wider profiles and swelling throughout the day, it wraps your foot in adaptive, pressure-free comfort. Paired with ultra-responsive cushioning and a breathable knit upper, it delivers lightweight, unrestricted motion, stability and comfort mile after mile.',
  },
  putOn: {
    h: 'Strap: Hook and loop', // tile "Strap · Hook and loop"
    closure: 'Hook-and-loop strap, one hand easy sticky strap', // Specifications "Closure type"
    opening: 'Opening: Open top, Adjustable volume', // tile "Opening"
    slip: 'An easy slip-on, slip-off fit for hands-free convenience.', // Design
    feature: { h: 'Easy Entry Collar', p: 'A wide-opening collar with quick fastening accommodates every foot size, giving you secure, locked-in access.' },
    img: 5, alt: 'The Ease from the side, lifted off the ground, its hook-and-loop strap across the top', // gallery -5
  },
  design: 'A wide, round toe box promotes natural foot movement and toe-splay … A high ground-contact outsole offers a wide, stable base for extra stability and pronation control. An easy slip-on, slip-off fit for hands-free convenience.',
  material: 'A premium, lightweight knit upper keeps feet cool and dry even in warm climates, with breathability that keeps your feet fresh. A premium bamboo fabric inner lining keeps feet fresh through long hours of wear. An ergonomic footbed, built with open-cell foam, strikes the right balance of stability and cushioning … Powered by engineered HEEVA technology, a high-contact ACEFOAM™ platform expands the base underfoot for lasting stability and precise pronation control — absorbing impact … and keep you moving comfortably, mile after mile.',
  toeBox: 'A round forefoot allows your toes to splay naturally …',
  specs: [
    { key: 'weight', label: 'Weight (Size 8)', value: '240 gms' },
    { key: 'stack', label: 'Stack height', value: '25 mm' },
    { key: 'drop', label: 'Drop', value: '4 mm' },
    { key: 'contact', label: 'Contact area', value: '90%', meter: 0.9 },
    { key: 'collar', label: 'Collar height', value: '60 mm' },
    { key: 'toe', label: 'Toe spring', value: '15 mm' },
    { key: 'heel', label: 'Heel spring', value: '10 mm' },
    { key: 'closure', label: 'Closure type', value: 'Hook-and-loop strap, one hand easy sticky strap', text: true },
  ],
  parts: {
    eyebrow: 'Premium materials',
    h: 'Easy to wear. Made to last.',
    line: 'Seven parts, each made in a material we chose over a cheaper one. Soft where it touches you, firm where it holds you, and built to keep that feel.',
    // regions on silwer-ease-castle-grey-11 (lib/curation.js SBS_AIM notes: strap, collar lining, heel panel)
    tiles: [
      { name: 'Outsole', text: 'TPR rubber', part: 'outsole' },
      { name: 'Midsole', text: 'High-elastic EVA', part: 'midsole' },
      { name: 'Insole', text: 'Open-cell PU, Natural fabric lined', part: 'insole', confirm: true },
      { name: 'Upper', text: 'Soft high-bulk knit', part: 'upper' },
      { name: 'Strap', text: 'Hook and loop', ring: [600, 360, 900, 580] },
      { name: 'Opening', text: 'Open top, Adjustable volume', ring: [950, 290, 1090, 410] },
      { name: 'Heel', text: 'Firm counter, pull tab', ring: [1010, 400, 1145, 700] },
    ],
  },
  // the Active order, mapped to the Ease shot list, less (fix round 2; checked by eye on both colours) 11 the exploded
  // view ("anti-bacterial layer"; its midsole "keeps your foot perfectly stable and aligned"; its "up to 5 mm" drop),
  // 9 Wide Toe Box ("reducing side-pressure and restoring your natural balance") and 10 Low Heel Drop ("A heel-to-toe
  // drop of up to 5 mm maintains natural alignment": the Ease spec is 4 mm). Kept: 3 (part labels) and 8 High-Contact
  // Outsole ("for a surer step and superior grip": grip, no body outcome).
  gallery: [1, 4, 2, 7, 5, 6, 12, 13, 3, 8],
};

/* ------------------------------------------------------------------ shared by all five */
/** "Other Information", verbatim (identical on the five pages). */
export const OTHER = [
  ['Care', 'Hand wash only. Air dry. Brush off mud and clean gently with a damp cloth.'],
  ['Country of origin', 'India'],
  ['Designed & marketed by', 'Mymoai Care Private Limited, 704, 7th floor, Palm Court, Mehrauli, Gurgaon, Haryana- 122007'],
  ['Manufactured & packed by', 'RKD Products private limited, Plot No. B-12 Sector-58, Noida, Gautambuddha Nagar, UP- 201301'],
  ['Customer care', 'Email: hello@silwer.in/ 8130346990'],
  ['Returns & exchanges', 'Please refer to policy.'],
];
export const CARE = 'Hand wash only. Air dry. Brush off mud and clean gently with a damp cloth.';

/** The product pages' own compare table (7 rows; its "Easy on/off" row differs from home's), verbatim. */
export const PDP_COMPARE = {
  h2: 'No other shoe checks every box.',
  cta: 'Shop the collection',
  rows: [
    ['Designed for the Seasoned', 'Yes', 'No', 'No', 'No'],
    ['Easy on/off — no bending', 'Yes', 'No', 'Yes', 'No'],
    ['Spacious toe box', 'Yes', 'No', 'No', 'No'],
    ['Optimal stack & heel-to-toe drop', 'Yes', 'Partial', 'No', 'No'],
    ['Breathable, cushioned upper', 'Yes', 'Partial', 'Yes', 'Yes'],
    ['Complete cushioning system', 'Yes', 'No', 'No', 'No'],
    ['Lightweight', 'Yes', 'Yes', 'Yes', 'Yes'],
  ],
};

/** The fifth product-FAQ question (content/pages__faq.md), verbatim: the brand's own disclaimer for foot conditions. */
export const FAQ_CONDITIONS = {
  q: 'Are Silwer shoes suitable for people with foot conditions?',
  a: "Silwer is a body-science led lifestyle brand. Our shoes are built around supportive design, cushioning, stability, and space where your feet need it, informed by biomechanics research. That said, we're a footwear brand, not a medical provider, so we're not able to make claims about specific conditions. If you have a diagnosed foot condition, it's worth checking with your doctor or podiatrist about what to look for in a shoe.",
};

/* ------------------------------------------------------------------ per colour */
const ACTIVE_STORY_DASH = "Silwer Active is for those who love being on the move — the easy jog, the evening walk that never gets skipped, the schedule that doesn't stop at the desk. Its foot-shaped fit, breathable upper, rocker geometry and steady base are built precisely for the seasoned feet that have earned a little more consideration."; // Ink Blue
const ACTIVE_STORY_HYPHEN = "Silwer Active is for those who love being on the move - the easy jog, the evening walk that never gets skipped, the schedule that doesn't stop at the desk. Its foot-shaped fit, breathable upper, rocker geometry and steady base are built precisely for the seasoned feet that have earned a little more consideration."; // Ice Blue, Lime White

/**
 * Reviews, verbatim, every one, in the order the live page lists them (name, text). Bars: the page's own "5 stars: n"
 * counts. Castle Grey shows all 11 as the page does, repeats included ("Goyalmayank" twice, "mayank goyal" with the
 * same words, two near-identical "ordered it for my father. He is 68"): removing them is the client's call (client
 * question 7), never ours, so nothing is hidden or reordered.
 */
const REVIEWS = {
  'silwer-active-ink-blue': {
    bars: [6, 0, 0, 0, 0],
    list: [
      ['Vikasmalhotrapathankot', 'Silwer is a refreshing and innovative footwear brand that truly understands the importance of comfort quality and thoughtful design. What I particularly appreciate is the brand’s focus on creating footwear that combines modern aesthetics with practical comfort and support. The attention to detail contemporary designs and emphasis on comfortable everyday walking make Silwer stand out from conventional footwear brands. It is encouraging to see a brand that prioritizes customer needs and wellbeing rather than just fashion. A promising brand with a meaningful vision and an impressive approach to footwear. Highly recommended for anyone looking for stylish, comfortable and thoughtfully designed shoes. Wishing the Silwer team continued success'],
      ['SS', 'Finding footwear that feels right isn’t always easy. I’ve been wearing this pair from Silwer and really like how they feel, even without socks. It feels like the team has put a lot of thought into getting these right. Very happy with them and definitely buying another pair for my dad soon. More power to you guys!'],
      ['Vanita', "Bought these for my husband and he loves them. Says they're really comfortable and his feet don't hurt as they used to earlier after a long day. Very happy with Silwer and a really good buy at this price."],
      ['Anuupam', 'Amazing, just amazing...the most comfortable shoe ever worn. My heal used to hurt badly after a full day of wearing any brand shoes...had tried all premium brands, but this product is something else. I cant wait to try more of this type of product..thanks for thinking of this innovation...all the best.'],
      ['Shaurya srivastava', 'Very good shoe I loved it'],
      ['Anonymous', 'I’ve been using these shoes for a while now and really like them. They’re comfortable for walking and running and my feet don’t feel tired even after wearing them for a long time. The cushioning feels good and the grip is also pretty solid. They are lightweight and easy to wear for everyday activities. The ink blue colour looks really elegant. Overall, a comfortable and good-looking pair of shoes for daily use.'],
    ],
  },
  'silwer-active-ice-blue': {
    bars: [6, 0, 0, 0, 0],
    list: [
      ['Anonymous', "Very comfortable and light weight. Let's talk about it one by one. Sole height and optimal pressure handling spongy feature. Insole is soft and the material covering the whole leg gives it covering and support. There is not need to ties shoes laces. You can adjust the lace tightness and keep it fixed. It will not untie or break. Tried long walk with infant, long drives and even running. Felt no pain or any kind of discomfort with these shoes."],
      ['Ankit Dua', 'One of the most comfortable shoes ever come across. Thank you to the Silwer team for this product and seamless service to deliver it!'],
      ['Anonymous', 'Very comfortable shoes for the elderly.'],
      ['Rohit', '⭐⭐⭐⭐⭐ Excellent comfort and a refreshing look! The Silwer Ice Blue shoes look even better in person—clean, stylish, and the ice-blue shade gives them a premium, modern feel. They are lightweight, comfortable for long wear, and provide good grip and support for daily walking or casual outings. The fit is true to size, and the cushioning keeps my feet comfortable even after extended use. Overall, a great combination of style, comfort, and quality. Highly recommended'],
      ['Manoj Srivastava', 'Awesome shoes. Looks and feels premium on the feet. It’s a complete package in terms of features and quality.'],
      ['Manoj Srivastava', 'What a great shoe! Loved it to the core...Ur feet will thank you....Trust me go for it'],
    ],
  },
  'silwer-active-lime-white': {
    bars: [5, 0, 0, 0, 0],
    list: [
      ['Himanshu', 'Been using their active footwear as my daily driver for over a month now, and I’m honestly pretty happy with it. They slip on effortlessly, offer solid support, and actually deliver on their “Active” tag. Just a reliable, no-fuss pair of shoes that gets the job done. Definitely recommend giving them a shot.'],
      ['Abhishek Ghatak', 'Amazing product! Been wearing these shoes almost every day for the past month, often for 10–12 hours at a stretch, and they’ve been incredibly comfortable. The wide toe box, well-balanced cushioning, and breathable material make them perfect for all-day wear.'],
      ['Abhishek', "Absolutely love these shoes! They are incredibly comfortable, with excellent cushioning and support, even when worn for long hours. Honestly, I find them even more comfortable than Skechers! The quality and comfort have genuinely impressed me. If you're looking for comfortable shoes for everyday use, I would definitely recommend Silwer Shoes. Great experience!"],
      ['Babban', 'Best'],
      ['Kanishka', 'Superb cushioning Sleek look and feel Great comfort'],
    ],
  },
  'silwer-ease-castle-grey': {
    bars: [9, 1, 1, 0, 0],
    noStars: true, // 9 / 1 / 1: the live store shows each review's stars, but our crawl has no per-review score, so no review shows stars
    list: [
      ['Anonymous', 'It feels good on my feet.'],
      ['Goyalmayank', 'Nice experience'],
      ['Goyalmayank', 'Nice product, good build quality, very comfortable'],
      ['mayank goyal', 'Nice product , good build quality, very comfortable.'],
      ['ARCHANA Yadav', "I ordered it for my father. He is 68. He wore it for whole day even inside the house. He didn't bother to take it off. It is comforting to whole leg. Great balance and great support to whole leg. He didn't feel tired and any pain on knee (which he was feeling with other brands). The best shoes he wore in his lifetime."],
      ['Anonymous', "Ordered it for my father. He is 68. I saw him wore for whole day even inside the house. It was great as he didn't not bother to take it off. It was comfortable. No pressure on knees which he felt with other shoes. Best shoe he wore in his lifetime."],
      ['Murty TGK', 'They are very easy to wear for my swollen feet condition and very comfortable for walking. Absolutely an elegant pair and would love to buy them again. Smooth silky feeling.'],
      ['Dr.Subhash Hiremath', 'Good fit,comfortable. Loved the pair.'],
      ['Ashish Karia', 'Good'],
      ['Jagdish Nangia', 'Excellent. Very easy to wear and are very comfortable And also beautiful too. Thanks'],
      ['Lakhwinder Singh Nagra', 'Very Comfortable'],
    ],
  },
  'silwer-ease-kohl-black': {
    bars: [1, 0, 0, 0, 0],
    list: [
      ['Anonymous', 'Good fit, light weight and comfortable to wear.'],
    ],
  },
};

const BY_HANDLE = {
  'silwer-active-ink-blue': { series: ACTIVE, story: ACTIVE_STORY_DASH },
  'silwer-active-ice-blue': { series: ACTIVE, story: ACTIVE_STORY_HYPHEN },
  'silwer-active-lime-white': { series: ACTIVE, story: ACTIVE_STORY_HYPHEN },
  'silwer-ease-castle-grey': { series: EASE, story: EASE.story.p },
  'silwer-ease-kohl-black': { series: EASE, story: EASE.story.p },
};

/** Everything a product page shows for `handle` beyond products.json. */
export function content(handle) {
  const c = BY_HANDLE[handle];
  if (!c) return null;
  return { ...c.series, story: { h: c.series.story.h, p: c.story }, reviews: REVIEWS[handle], galleryOrder: [...c.series.gallery] };
}
