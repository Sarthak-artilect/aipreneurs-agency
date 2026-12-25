// Home curation (DESIGN-DIRECTION §5 Home, §6 "Data choices"): the Teardown labels, the five Silwer Lining rows, the
// tester notes, the buyer reviews and experts, the compare table and the FAQ, each line verbatim with its source file.
// Data only (DOM-free, prerenders). Shopify port: section blocks (one block per row / note / question) whose text is
// pasted from the same source pages; part images are image pickers.

/** The Teardown's four parts, verbatim from content/products__silwer-active-ink-blue.md (tiles, Material paragraph,
 *  Specifications). `short` is the one number line kept on stages under 720 px tall (§4.1 "Labels"). The lining is not
 *  named here (bill-of-materials conflict, client question 10); the insole uses the Material paragraph's wording. */
export const TEARDOWN = [
  { key: 'upper', name: 'Upper', material: 'Engineered jacquard mesh', specs: [['Collar height', '60 mm']], short: [['Collar height', '60 mm']] },
  { key: 'insole', name: 'Insole', material: 'Built with open-cell foam', specs: [], short: [] },
  { key: 'midsole', name: 'Midsole', material: 'High-elastic EVA', specs: [['Stack height', '25 mm'], ['Heel-to-toe drop', '5 mm']], short: [['Stack', '25 mm, drop 5 mm']] },
  { key: 'outsole', name: 'Outsole', material: 'TPR rubber', specs: [['Ground-contact area', '85%'], ['Toe spring', '18 mm'], ['Heel spring', '12 mm']], short: [['Ground-contact area', '85%']] },
];
/** The brand's sentence under the closed stack (content/products__silwer-active-ink-blue.md "Made to last, part by part."). */
export const SEVEN_PARTS = 'Seven parts, each made in a material we chose over a cheaper one.';

/** The Silwer Lining (§5 Home 5): each part first, then the reason with the source the brand names
 *  (content/pages__bodyscience.md "Silwer Response" + statistic; ⑤ the expert line from content/home.md). The balance
 *  row uses Dr. Tiwari's quote instead of the fall-risk statistic (no prevention implied, §6). Stride: Body Science
 *  wording "after 50" only. `img`: the part from the teardown cut-outs (scripts/parts.mjs) per §4.3. */
export const LINING = [
  {
    part: 'Midsole', topic: 'Plantar fat pad',
    response: 'Not just soft—purposefully absorptive.',
    // the statistic the brand cites to Jahss et al. (pages__bodyscience.md, "FAT PAD"), verbatim; the 18 → 9 mm line
    // in the paragraph under it carries no citation of its own, so it is not captioned with this source
    reason: '50% reduction in your built-in shock absorbers by your 50s.', cite: 'Jahss et al., Foot & Ankle International',
    img: { file: 'active-midsole-m.webp', w: 601, h: 276, fit: 'part' }, alt: 'The Silwer Active midsole, cut out of the brand\'s exploded view',
  },
  {
    part: 'Toe box', topic: 'Foot width',
    response: 'Silwer’s anatomically wide toe box is shaped around your foot at 50, not 25.',
    reason: '72% of older adults are wearing the wrong shoe width right now.', cite: 'American Podiatric Medical Association',
    img: { file: 'active-toebox-600.webp', w: 600, h: 431, fit: 'photo-white' }, alt: 'Close-up of the Silwer Active toe box from above',
  },
  {
    part: 'Footbed', topic: 'Arch',
    response: 'An anatomically mapped footbed… The right shape in the exact right place.',
    reason: '30% of Indians experience a progressive arch collapse over time.', cite: 'Indian Medical Association',
    img: { file: 'active-insole-m.webp', w: 564, h: 196, fit: 'part' }, alt: 'The Silwer Active insole, cut out of the brand\'s exploded view',
  },
  {
    part: 'Rocker sole', topic: 'Gait & stride',
    response: 'Our specific toe spring and heel angle create a precision rocker geometry.',
    reason: '20% shorter stride after 50.', cite: 'Menz et al., Age and Ageing',
    img: { file: 'active-side-780.webp', w: 780, h: 494, fit: 'photo' }, alt: 'Silwer Active Ink Blue in side view, showing the lifted toe and heel of the sole',
  },
  {
    part: 'Heel counter', topic: 'Balance',
    response: 'An exceptionally firm heel counter securely locks your foot into a stable, neutral position.',
    reason: 'A firm counter provides stability and holds the foot in position through every step.', cite: 'Dr. Rahul Tiwari, biomechanist', quote: true,
    // the heel of the side profile (-4: heel counter and pull tab), cropped by scripts/images.mjs, on its own ground
    img: { file: 'active-heel-380.webp', w: 380, h: 540, fit: 'heel' }, alt: 'The heel of the Silwer Active Ink Blue from the side, with its pull tab.',
  },
];

/** Version 8 (content/pages__our-story.md). */
export const VERSION8 = {
  h2: 'After 18 months and 8 versions, this is how we got there.',
  complaints: 'We asked for complaints, not compliments, and we got them.',
  eighth: "What you are holding is the eighth version of our shoe, and it won't be the last.",
  founders: [
    { name: 'Pranjal Singh', role: 'Strategy & Growth' },
    { name: 'Pravaal Singh', role: 'Product & Operations' },
    { name: 'Saahil Chopraa', role: 'Brand & Communications' },
  ],
};

/** Tester notes (content/home.md testimonials). Only Manoj ("an early pair") and Ashok ("the test pairs") say they wore
 *  prototype pairs, so only their tag says so; Rohit and Vimal are tagged "Tester". Only Manoj and Rohit name a part,
 *  so only they are pinned (§4.4); Vimal and Ashok stay unpinned (pinning them would invent a fix). `tag`: the label. */
export const TESTERS = [
  { name: 'Manoj Srivastava', city: 'Noida', tag: 'Tester · prototype pair', pin: 'toe', label: 'Toe box', text: "They handed me an early pair and just said 'be honest.' So I was. Told them the toe box felt tight, and sure enough, the next one they sent me had more room." },
  { name: 'Rohit Rajkumar', city: 'Pune', tag: 'Tester', pin: 'heel', label: 'Heel', text: "The heel was my sticking point. I kept slipping a bit on my morning walk and said so, probably too many times. The version I have now, that's just gone." },
  { name: 'Vimal Kapoor', city: 'New Delhi', tag: 'Tester', pin: null, text: "I don't walk as fast as I used to, so I told them exactly where my feet gave out on longer walks. Good to see those were the bits they went back and reworked." },
  { name: 'Ashok Soni', city: 'Gurugram', tag: 'Tester · prototype pair', pin: null, text: "I've been on the test pairs for a few months now. The fun part is spotting the little things I griped about actually showing up fixed in the next version." },
];

/** Buyer reviews, verbatim, each with the pair it is about (content/products__silwer-active-ink-blue.md,
 *  content/products__silwer-ease-castle-grey.md). The long Anonymous review is quoted from its last sentences. */
export const REVIEWS = [
  { name: 'SS', handle: 'silwer-active-ink-blue', text: "Finding footwear that feels right isn’t always easy. I’ve been wearing this pair from Silwer and really like how they feel, even without socks. It feels like the team has put a lot of thought into getting these right. Very happy with them and definitely buying another pair for my dad soon. More power to you guys!" },
  { name: 'Anonymous', handle: 'silwer-active-ink-blue', text: "…They are lightweight and easy to wear for everyday activities. The ink blue colour looks really elegant. Overall, a comfortable and good-looking pair of shoes for daily use." },
  { name: 'Jagdish Nangia', handle: 'silwer-ease-castle-grey', text: "Excellent. Very easy to wear and are very comfortable And also beautiful too. Thanks" },
];

/** Experts, verbatim quotes and credentials (content/home.md "Real talks · Real experts"). */
export const EXPERTS = [
  { name: 'Dr. Rahul Tiwari', role: 'Sports & Clinical Biomechanist', cred: 'Biomechanics specialist with a PhD in Sports Science', initials: 'RT', text: "Most shoes aren't designed for this life stage. They're built for athletic performance or generic comfort and the changes that come with ageing get overlooked." },
  { name: 'Apurva Kulkarni', role: 'Sports & Exercise Medicine Specialist', cred: 'Sports and Exercise Medicine Specialist, Sports Scientist, Entrepreneur', initials: 'AK', text: "Comfort and support are not always the same thing. A cushioned shoe can feel good and still do nothing for the structure of the foot." },
  { name: 'Dr. Swaroop Patel', role: 'Orthopaedic Surgeon', cred: 'MBBS, MS, Orthopaedic Surgeon', initials: 'SP', text: "Most people buy shoes for how they look, not for how they support the foot. By the time they think about the health of their feet, they're already in pain." },
];

/** Compare table, verbatim from content/home.md (home's own rows; the product page has its own 7-row table). */
export const COMPARE = {
  h2: 'No other shoe checks every box.',
  cols: [
    { key: 'orthopedic', label: 'Orthopedic' },
    { key: 'branded', label: 'Branded' },
    { key: 'sports', label: 'Sports' },
  ],
  rows: [
    ['Designed for the Seasoned', 'Yes', 'No', 'No', 'No'],
    ['Easy on/off — no bending', 'Yes', 'No', 'Partial', 'No'],
    ['Spacious toe box', 'Yes', 'No', 'Partial', 'No'],
    ['Optimal stack & heel-to-toe drop', 'Yes', 'Partial', 'No', 'No'],
    ['Premium material & construction', 'Yes', 'No', 'Yes', 'Partial'],
    ['Breathable, cushioned upper', 'Yes', 'Partial', 'Yes', 'Yes'],
    ['Complete cushioning system', 'Yes', 'No', 'Partial', 'No'],
    ['Lightweight', 'Yes', 'Yes', 'Yes', 'Yes'],
  ],
};

/** Five questions with the FAQ page's own answers, verbatim (content/pages__faq.md). The size answer drops one sentence
 *  ("Each product page includes a size chart, refer to it first…"): no size chart exists yet (client question), so
 *  the cut is marked "…" and the answer adds the product pages' fit line (`fit`, products__silwer-*.md "Size Guide")
 *  and a WhatsApp link for fit questions (`wa`). */
export const FAQ = [
  { q: "Who is Silwer designed for?", a: "Silwer is designed with life in your 40s and beyond in mind, but there’s no minimum birthday. If you’re looking for more room, thoughtful support and everyday comfort, you’re welcome here. Choose the pair that suits your feet and how you spend your day." },
  { q: "How do I choose the right size?", a: "Feet change over time, so it's worth checking rather than assuming your usual size still fits. … Try shoes on later in the day, when feet are naturally a little more swollen, and look for a thumb's width of space at the toe. You should be able to wiggle your toes freely without any pressure.", fit: true, wa: true },
  { q: "What is your delivery timeline?", a: "You can choose at checkout. Standard Delivery is free, with no minimum order value, and arrives within 5 to 7 working days. Express Delivery costs Rs. 199 and arrives within 3 to 4 working days. Both are available on prepaid and Cash on Delivery orders. We currently ship within India only. Once your order is dispatched, you'll receive tracking details so you can follow it in real time." },
  { q: "What is your return and exchange policy?", a: "You can request a return or exchange within 10 days of delivery, no complicated conditions, just make sure the product is unused with tags intact. We arrange a free reverse pickup from your address, and once we've received and checked the item, refunds are processed within 5 to 7 business days. For exchanges, we'll send your replacement as soon as the check is complete. For questions about a specific order, reach out to us at hello@silwer.in." },
  { q: "Do you offer Cash on Delivery (COD)?", a: "Yes. COD orders carry an additional cash handling charge of Rs. 199, payable at the time of delivery. If you choose Express Delivery with COD, both the Rs. 199 COD charge and the Rs. 199 Express Delivery charge apply." },
];

/** Closing band (content/home.md). */
export const CLOSE = {
  h2: 'Every mile deserves better feet.',
  sub: 'The ultimate upgrade for feet that refuse to slow down.',
};

/* ================================================================== collection (/collections/all) */

/** Side by Side (DESIGN-DIRECTION §4.5, §5 Collection 5): Active vs Ease, part by part and number by number. Every
 *  value is verbatim (or the short form of a verbatim line) from the two product pages:
 *  Active = content/products__silwer-active-ink-blue.md (tiles "Tap a tile to look closer", Design, Specifications,
 *  "The Active Essential"); Ease = content/products__silwer-ease-castle-grey.md (the same blocks). The same values hold
 *  for every colour of a series (checked on the Ice Blue, Lime White and Kohl Black pages).
 *  `part`: the layer that lights in both stacks (§4.5 "Row → part"): upper · midsole · outsole; 'all' = Weight (every
 *  part full, both stacks lift together); 'close' = Made for (both stacks close). No row names the insole.
 *  `anchor`: where on the shoe the row's region sits, so its callout comes from that side of the tile (both shoes face
 *  left: toe = left, heel = right): toe → both callouts on the left, heel → both on the right, mid → each on its outer
 *  side (Active left, Ease right). Opening, Heel and Heel spring = heel; Closure (laces, strap: on the instep, in
 *  front of the opening) and Toe spring = toe.
 *  Row order: grouped by the part they light, top of the shoe to the bottom, so the light travels down the stacks
 *  once (the §5 list, regrouped; no row added or dropped). Heel-to-toe drop: each page's own spec line (Ease "Drop:
 *  4 mm", never its anatomy's "up to 5 mm", §6). AceFoam: named only on the Ease side (the Ease page names it). */
export const SIDE_BY_SIDE = {
  h2: 'Active or Ease? Part by part.', // concept copy (DESIGN-DIRECTION §6 "Concept copy we wrote")
  rows: [
    { key: 'upper', label: 'Upper', part: 'upper', anchor: 'mid', active: 'Engineered jacquard mesh', ease: 'Soft high-bulk knit' }, // tiles "Upper"
    { key: 'closure', label: 'Closure', part: 'upper', anchor: 'toe', active: 'Lacing: Set once, step in', ease: 'Strap: Hook and loop' }, // tiles "Lacing" / "Strap"
    { key: 'opening', label: 'Opening', part: 'upper', anchor: 'heel', active: 'Wide-entry collar', ease: 'Open top, Adjustable volume' }, // Active Design "a wide-entry collar"; Ease tile "Opening"
    { key: 'heel', label: 'Heel', part: 'upper', anchor: 'heel', active: 'Firm, shaped support', ease: 'Firm counter, pull tab' }, // tiles "Heel counter" / "Heel"
    { key: 'midsole', label: 'Midsole', part: 'midsole', anchor: 'mid', active: 'High-elastic EVA', ease: 'High-elastic EVA', easeNote: 'ACEFOAM™ platform' }, // tiles; Ease Material "a high-contact ACEFOAM™ platform"
    { key: 'stack', label: 'Stack height', part: 'midsole', anchor: 'mid', active: '25 mm', ease: '25 mm', num: true }, // Specifications
    { key: 'drop', label: 'Heel-to-toe drop', part: 'midsole', anchor: 'mid', active: '5 mm', ease: '4 mm', num: true }, // Active "Heel-to-toe drop: 5 mm"; Ease "Drop: 4 mm"
    { key: 'outsole', label: 'Outsole', part: 'outsole', anchor: 'mid', active: 'TPR rubber', ease: 'TPR rubber' }, // tiles "Outsole"
    { key: 'contact', label: 'Ground-contact area', part: 'outsole', anchor: 'mid', active: '85%', ease: '90%', num: true }, // Active "Ground-contact area: 85%"; Ease "Contact area: 90%"
    { key: 'toe', label: 'Toe spring', part: 'outsole', anchor: 'toe', active: '18 mm', ease: '15 mm', num: true }, // Specifications
    { key: 'heelspring', label: 'Heel spring', part: 'outsole', anchor: 'heel', active: '12 mm', ease: '10 mm', num: true }, // Specifications
    { key: 'weight', label: 'Weight (UK 8)', part: 'all', anchor: 'mid', active: '310 g', ease: '240 g', num: true, sub: 'UK 8' }, // Active "Weight (UK size 8): 310 g"; Ease "Weight (Size 8): 240 gms"; `sub`: the size under the capsule's number ("310 g / UK 8")
    // "The Active Essential … through your morning jog, weekend sport and evening stroll"; "The All-Day Essential … the
    // morning walk, an afternoon in the garden, or simply being on your feet without a second thought"
    { key: 'made', label: 'Made for', part: 'close', anchor: 'mid', active: 'Your morning jog, weekend sport and evening stroll', ease: 'The morning walk, an afternoon in the garden' },
  ],
};

/** Side by Side callouts (sections/side-by-side): where each row's tick ends, a point ON the region the row names, in
 *  source px of the photo its parts were cut from (lib/parts.json; Shopify: a theme setting per product and row).
 *  Active = silwer-active-ink-blue-8: lacing (the black mesh panel) x 400–560 · y 340–470, collar lining x 560–790 ·
 *  y 237–330, heel counter x 690–805 · y 300–560 (the light panel 740–800 · 320–450), midsole outer wall (below the
 *  footbed's near edge) y 745–830 at x 700, outsole arch x 600–700 · y 1010–1050, outsole heel x 760–840 · y 920–1010,
 *  toe tread x 300–360 · y 1080–1110. Ease = silwer-ease-castle-grey-11: strap x 600–900 · y 360–580, collar lining
 *  x 950–1090 · y 290–410, heel panel x 1010–1145 · y 400–700, midsole wall y 1150–1300, outsole pads toe x 497–645 and
 *  heel x 968–1190 · y 1395–1655. Each aim is drawn exactly here (the lit part only scales about its centre), sits on
 *  the part on its callout's side, and is ≥ 6 source px inside solid alpha: `node clients/silwer/preview/scripts/
 *  parts-edges.mjs` samples the real cut-outs and fails otherwise. Checked by eye on the cut-outs (fix round 3):
 *  Active's closure on the lacing (the old point fell in the gap under the lace loop), its opening deeper in the collar
 *  lining, its midsole rows on the outer wall (the old point sat on the far rim), its outsole rows mid-tread, its toe
 *  spring on the toe's tread. */
export const SBS_AIM = {
  active: { upper: [490, 480], closure: [460, 400], opening: [700, 300], heel: [775, 400], midsole: [700, 760], stack: [700, 760], drop: [700, 760], outsole: [640, 1030], contact: [640, 1030], toe: [320, 1095], heelspring: [800, 960] },
  ease: { upper: [790, 700], closure: [700, 420], opening: [1010, 350], heel: [1100, 520], midsole: [760, 1255], stack: [760, 1255], drop: [760, 1255], outsole: [1080, 1530], contact: [1080, 1530], toe: [570, 1530], heelspring: [1080, 1530] },
};

/** Tester notes on the catalogue (DESIGN-DIRECTION §5 Collection 6; live "Real walks · Real words" on
 *  content/collections__all.md, C-10), verbatim. Tags as on home (fact check): only a note whose text says its writer
 *  wore an early pair says "prototype pair"; Sanjeev tried "different versions", so he is a tester, tagged "Tester". */
// Photos: the brand's own, from the same live block, matched to each name by the live markup (each <figure> holds the
// photo, alt "<name>, Silwer wearer from <city>", and the caption with that name): scripts/testers.mjs. Alt text says
// only what the photo shows. Client to confirm use (source/missing.md).
export const PLP_TESTERS = [
  { name: 'Manoj Srivastava', city: 'Noida', tag: 'Tester · prototype pair', photo: 'manoj-srivastava', alt: 'Manoj Srivastava, tester from Noida, standing on a beach', text: "They handed me an early pair and just said 'be honest.' So I was. Told them the toe box felt tight, and sure enough, the next one they sent me had more room." },
  { name: 'Rohit Rajkumar', city: 'Pune', tag: 'Tester', photo: 'rohit-rajkumar', alt: 'Rohit Rajkumar, tester from Pune, standing beside a swimming pool', text: "The heel was my sticking point. I kept slipping a bit on my morning walk and said so, probably too many times. The version I have now, that's just gone." },
  { name: 'Sanjeev Chopra', city: 'Delhi', tag: 'Tester', photo: 'sanjeev-chopra', alt: 'Sanjeev Chopra, tester from Delhi, standing on a paved path in front of trees', text: "Been trying different versions on and off for a while. What I liked, what I didn't - they kept asking. The pair I'm walking in now genuinely feels like someone was listening." },
];
/** The catalogue's next-step band (§5 Collection 7): the live catalogue's own heading for its engineering block
 *  ("How a Silwer is Engineered", content/collections__all.md) names the Body Science link; the band's question is ours. */
export const PLP_NEXT = {
  h2: 'Not sure of your size?', // concept copy (§5 Collection 7)
  engineered: 'How a Silwer is engineered', // content/collections__all.md "How a Silwer is Engineered"
};
