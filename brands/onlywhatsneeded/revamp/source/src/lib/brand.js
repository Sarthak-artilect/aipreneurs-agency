// Brand facts used by shared sections, verbatim from source/ (the source file is noted on each entry).
// Anything not in source/ stays a needsInput() placeholder. Never paraphrase a line here; add a new one with its source.
import { img, needsInput, navigation } from './data.js';

const WA_NUMBER = '919867805643'; // source/content/contactus.md "+919867805643"; pages__faqs.md "Whatsapp us at +91-9867805643"
/** WhatsApp chat link with a neutral prefilled first line (our UI copy, not a brand fact). */
export const waLink = (text = "Hi, I have a question about Only What's Needed protein") => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

export const brand = {
  name: "Only What's Needed",
  short: 'OWN', // used by the brand itself: "What makes OWN whey protein different…" (pages__faqs.md), "OWN Rules" (pages__our-story.md)
  byline: 'by Food Pharmer', // home <title>: "Only What's Needed - by Food Pharmer" (content/home.md)
  legalName: 'Food Pharmer Thinkerss Pvt. Ltd.', // footer, every page
  copyright: '© 2025 Food Pharmer Thinkerss Pvt. Ltd. All rights reserved.', // footer, every page (content/*.md)

  // navigation.json header item with an external href (the live announcement-style link)
  announcement: { label: 'Download App to save 5%', href: 'https://app.onlywhatsneeded.in/site' },
  // The product page's live bar reads differently: read from the live-page screenshot only (footnoted where shown).
  announcementPdp: { label: 'Use OWN Wallet and save 5%', source: 'live product page screenshot (audit/before/product-desktop.png), the announcement bar' },
  // The live product page's payment line under the price (read from the screenshot only; lib/pdp.js emi carries the EMI numbers).
  payment: { line: 'UPI & Cards Accepted | 0 Extra Cost', short: 'UPI & Cards Accepted', source: 'live product page screenshot (audit/before/product-desktop.png), the payment line under the price' },

  // source/assets/web/brand/logo-1.webp: 82 x 79, black square + white wordmark. Use at <= 40 px; SVG needs client input.
  // src is a getter: paths depend on the page depth, which the prerender sets per page (never call img() at module load).
  logo: { get src() { return img('logo-1.webp'); }, width: 82, height: 79, alt: "Only What's Needed" },
  logoNote: needsInput('Logo as SVG'),

  contact: {
    email: 'support@onlywhatsneeded.in', // contactus.md, pages__faqs.md
    emailHref: 'mailto:support@onlywhatsneeded.in',
    phone: '+91-9867805643', // pages__faqs.md ("Whatsapp us at +91-9867805643")
    phoneHref: `tel:+${WA_NUMBER}`,
    whatsapp: '+91-9867805643',
    whatsappHref: waLink(),
    hours: 'Mon to Sat 10 AM to 7 PM', // contactus.md ("Talk to our representatives")
    emailResponse: 'Average response time 1-2 business days', // contactus.md
    address: '6th Floor, Innov8 Zion House, Subhash Rd, Navpada, Netaji Subhash Nagar, Vile Parle, Andheri, Mumbai, Maharashtra 400057', // contactus.md
    intro: "Only What's needed has been built with you and is always open for any feedback. Reach out to us for any queries or issues you might be facing", // contactus.md
  },

  social: {
    instagram: { label: 'Follow us on Instagram', href: 'https://www.instagram.com/onlywhatsneeded/', handle: '@onlywhatsneeded' }, // navigation.json footer
    blog: { label: 'Blog', href: 'https://onlywhatsneeded.in/blog/' }, // navigation.json footer
  },

  founder: {
    quote: 'We created change from the outside. Now we’re co-creating food’s future from the inside — with you.', // pages__our-story.md
    name: 'Revant Himatsingka (Food Pharmer)', // pages__our-story.md
    role: "Founder, Only What's Needed", // pages__our-story.md
    photo: { file: 'yeast-cocoa-1kg-1.webp', from: 'source/assets/web/products/yeast-cocoa-1kg-1.webp' }, // brand's own photo (founder with the yeast pack)
  },
  story: 'We created change from the outside. Now we’re co-creating food’s future from the inside — with you.',

  // Short brand lines, verbatim, each with its source. Image-only lines are read from the brand's published images (§6).
  lines: {
    democracy: { text: 'Food meets democracy.', source: 'content/home.md (hero)' },
    madeTogether: { text: "Made together with Only What's Needed.", source: 'content/home.md (hero)' },
    everyBatch: { text: 'Every batch tested. Every result public', source: 'content/product__whey-protein-2.md' },
    sevenPassed: { text: '7 Critical Lab Tests PASSED', source: 'printed on the whey, plant, yeast and unflavoured pouches (products/whey-protein-2-1.webp); isolate per its product page test list' },
    showing: { text: 'Others hide the process. We build trust by showing everything.', source: 'content/home.md (H2)' },
    minimal: { text: 'Minimal ingredients in. Everything else left out. The full label sits on the front of pack.', source: 'image: brand/home-image-16.webp' },
    proof: { text: 'Proof Over Promises. Every batch gets tested. Every report gets published.', source: 'image: brand/home-image-15.webp' },
    builtByVotes: { text: 'Built by Votes. You vote. We build.', source: 'image: brand/home-image-18.webp' },
    nabl: { text: 'All our tests are done by NABL-accredited labs like Eurofins - used by pharma and global F&B leaders.', source: 'content/pages__testing-proof.md' },
    closing: { text: "Ready to try the protein that has Only What's Needed?", source: 'source/pages.json (banner title)' },
  },

  // The 7 OWN Rules, verbatim (content/pages__our-story.md). U+2060 word joiners in the source are dropped.
  rules: [
    "Whatever we make will be co-created with you. We don't build without taking your needs and inputs into account. e.g. 84% of you voted for the name Only What's Needed.",
    'Whenever we present you with options, we will always provide you with the pros and cons so you can make the best choice for yourself.',
    'We will only give you options to vote on that have been vetted by scientists and regulatory experts.',
    "The nutrition label and the ingredient list will always be front-of-pack and larger than FSSAI's minimum font size 4 requirement.",
    'Why should labels be only in English? We will always include a QR code so labels can be translated into major Indian languages, and a braille version.',
    'The colour of our packaging will never be green to trick you into thinking it is healthy.',
    'When we make mistakes, we’ll own them and correct them with you.',
  ],
};

/** The 4 FAQ answers on /pages/faqs, verbatim. */
export const faqs = [
  { q: 'What makes OWN whey protein different from other proteins?', a: 'Most brands build for the market. We built with the people who actually care. Thousands of you voted on ingredients, flavours, and what should (and shouldn’t) go in. This product is the result of these choices. Most brands test their product once in a while - if at all. We test every single batch, across seven independent parameters, before it ever reaches you. And what’s on the label? That’s exactly what’s in the scoop. No surprises.' },
  { q: 'What if a batch fails a test?', a: 'It doesn’t ship. We hold every batch until it clears all 7 tests. If even one report is flagged, that batch is rejected, no matter the cost. That’s non-negotiable.' },
  { q: 'Can I cancel my order?', a: 'Yes. Any time before your pack gets delivered. No forms, no fine print. Just one click.' },
  { q: 'What if I have a complaint or issue?', a: 'Just write to us at support@onlywhatsneeded.in or Whatsapp us at +91-9867805643. You\'ll hear back fast - whether it’s about your order, your batch, or your experience. We’ll sort it directly, and transparently.' },
];

/** Store policies quoted on the product page and the promise band. Every line verbatim, with its source page. */
export const policies = {
  shipping: {
    summary: null,
    lines: [],
    placeholder: needsInput('Delivery time and shipping fee'), // missing.md: no shipping policy page
    source: null,
  },
  cancel: {
    summary: 'Cancel any time before your pack gets delivered.', // DESIGN-DIRECTION §5 home row 12, from the FAQ answer below
    lines: [
      'Yes. Any time before your pack gets delivered. No forms, no fine print. Just one click.', // pages__faqs.md
      'Cancellation of an order can be requested at any time before delivery of the order.', // refunds-policy.md
    ],
    source: '/refunds-policy',
  },
  returns: {
    summary: 'No returns. Replacement within 7 days of delivery for wrong, missing or damaged products.', // compressed from refunds-policy.md (§5 row 12): "Unfortunately, we do not accept any returns." then the replacement scenarios
    short: 'Replacement within 7 days if wrong, missing or damaged', // trust strip (W2 fact fix): the "within 7 days of delivery of order" clause + the three scenarios (wrong, missing, damaged products delivered), refunds-policy.md
    lines: [
      'Unfortunately, we do not accept any returns.',
      'But in the following rare and unfortunate scenarios, we will be more than happy to send across a replacement, if the request for replacement has been raised within 7 days of delivery of order:',
      'Wrong products delivered', 'Missing products in the order', 'Damaged products delivered',
      'You can raise a replacement request by messaging us on +91 9867805643.',
    ],
    source: '/refunds-policy',
  },
  refunds: {
    summary: null,
    lines: [
      'You will received a communication on whatsapp/SMS when refund reference ID has been shared at our payment partner. Refunds should typically hit your original source of payment 5-7 days post that.', // verbatim, including the source's typo
    ],
    source: '/refunds-policy',
  },
  care: { summary: null, lines: [], source: null }, // not applicable to protein; storage instructions not in source/
};

/* ---------- Navigation (source/navigation.json), shaped for the header and footer ---------- */
const header = navigation.header;
const byLabel = (l) => header.find((i) => i.label === l);
/** Live path of an href (drops the live origin so internal links can map to preview routes). */
export const livePath = (href) => (href ? href.replace(/^https?:\/\/onlywhatsneeded\.in/, '') || '/' : null);
const isExternal = (href) => /^https?:\/\//.test(livePath(href) || '');

export const nav = {
  products: (byLabel('All Products')?.children || []).map((c) => ({ label: c.label, live: livePath(c.href) })),
  primary: ['Shop All', 'Why are whey prices increasing?', 'Check test reports', 'Vote now']
    .map(byLabel).filter(Boolean).map((i) => ({ label: i.label, live: livePath(i.href), external: isExternal(i.href) })),
  forYou: (byLabel('For you')?.children || []).map((c) => ({ label: c.label, live: livePath(c.href) })),
  secondary: ['Refer now', 'Login'].map(byLabel).filter(Boolean).map((i) => ({ label: i.label, live: livePath(i.href) })),
  footer: navigation.footer.map((f) => ({ label: f.label, live: livePath(f.href), external: isExternal(f.href), href: f.href })),
};

/** The five pouch worlds (§4.2), each with its visible product-type name for the switcher. */
export const PACKS = [
  { key: 'whey', label: 'Whey Protein Concentrate' },
  { key: 'isolate', label: 'Whey Protein Isolate' },
  { key: 'yeast', label: 'Yeast Protein' },
  { key: 'plant', label: 'Plant Protein' },
  { key: 'unflavoured', label: 'Whey Protein Concentrate (Unflavoured)' },
];

export { img };

/** The 7 tests, in live order (product__whey-protein-2.md), each with its explanation verbatim from
 *  content/pages__testing-proof.md ("Our 7 tests"). The microbial and aflatoxin explanations share one paragraph
 *  on the live page; it is split at "Fungi". No result values: those are not in source/. */
export const tests = [
  ['Protein accuracy', 'The Kjeldahl method identifies the amount of nitrogen in a product to calculate the total protein content. This indicates that the right quantity of protein is present in the product.'],
  ['Amino acid profile', 'This test ensures that the product contains the right amounts of essential amino acids without significant fluctuations from batch to batch.'],
  ['Heavy metals screening', 'This test checks for heavy metals. Poor quality cocoa may contain heavy metals in high amounts like lead, mercury etc, which are harmful for the kidneys.'],
  ['Melamine spiking', 'This test ensures no melamine is added to the product. Melamine is a harmful chemical which increases the nitrogen content of protein powder and therefore shows an inaccurately high amount of protein.'],
  ['Microbial contamination', 'This test indicates safety of the product from food poisoning bacteria like Salmonella and E coli.'],
  ['Aflatoxins detection', 'Fungi can create harmful toxins called aflatoxins. This test confirms that you are safe from aflatoxins.'],
  ['Pesticide residues', 'This test ensures that even trace levels of pesticides which can be harmful are identified. The test indicates the safety of the product from pesticide residue contamination.'],
].map(([name, text]) => ({ name, text }));
export const reportsHref = 'https://onlywhatsneeded.in/habit/honest-report'; // navigation.json "Check test reports"
export const voteHref = 'https://onlywhatsneeded.in/engage/'; // navigation.json "Vote now"

/** "What's in it" for the 1 kg cocoa whey (content/product__whey-protein-2.md, rows verbatim). `pct` is printed only
 *  on the pack (image-only, owner decision 3: live text with a source note; never animated). */
export const wheyInside = {
  rows: [
    { name: 'Whey Protein Concentrate', notes: ['5.2g BCAAs', '24g protein/scoop', 'Instantized with lecithin'], pct: '93.0%' },
    { name: 'Cocoa Powder', notes: ['No artificial flavours', 'No "natural" flavours'], pct: '6.8%' },
    { name: 'Stevia', notes: ['Natural Sweetener', '0 Calories'], pct: '0.2%' },
  ],
  pctSource: 'Percentages as printed on the pack: products/whey-protein-2-5.webp and brand/home-image-16.webp',
  // products.json highlights (whey-protein-2), verbatim; the Strike-out splits it into its four items
  notInside: 'No artificial or natural flavours, no artificial sweeteners, no colours, or any other fillers',
  notItems: ['artificial or natural flavours', 'artificial sweeteners', 'colours', 'any other fillers'],
};

/** Vote numbers (owner decision 3: live text, each with a source note). Dates are not in source/. */
export const votes = {
  heading: 'How Plant Protein was built with you', // content/home.md H3
  cocreated: 'How we co-created this product.', // image: brand/home-image-19.webp
  total: { value: '255,036', text: 'people voted for this.', source: 'image: brand/home-image-19.webp' },
  poll: {
    q: 'Should we co-create a whey protein or plant protein?', // image: brand/home-image-20.webp
    options: [{ label: 'Whey protein', pct: 58 }, { label: 'Plant protein', pct: 42 }],
    note: '42% of you asked for it. Whey went first. Plant was next.',
    source: 'image: brand/home-image-20.webp',
  },
  name: { value: '84%', text: "of you voted for the name Only What's Needed.", source: 'content/pages__our-story.md (OWN Rule 1)' },
  trials: { value: '70', text: 'trials to make our plant protein less chalky.', source: 'image: brand/home-image-22.webp' },
};

/** Where it is made: the PARTNER facility's certifications, worded exactly as content/pages__manufacturing-details.md. */
export const made = {
  heading: 'Our GMP-Approved Partner Facility Goes Above & Beyond Standard Regulations',
  badge: 'GMP-Certified Partner Facility', // image: brand/home-image-23.webp
  lines: [
    "A WHO GMP (Good Manufacturing Practice) certificate is a globally recognized certification that verifies our partner facility's adherence to the WHO's guidelines for quality manufacturing practices.",
    'Our partner facility is registered with the U.S. Food and Drug Administration and complies with 21 CFR Part 11, which governs electronic records and audit systems.',
  ],
  cfr: 'This means global-grade digital traceability and data integrity at every step.', // pages__manufacturing-details.md, the sentence after the FDA line
  facts: ['Every batch traceable to the gram.', 'Strict internal Quality Control procedures.', 'Third-party validation.'],
  tour: 'Factory Tour', // brand/video-poster-1.webp
  video: 'https://video.gumlet.io/69aaf97d8b86e9ed04a6d505/69e0c5fc0640d89e15e4212e/main.mp4', // manifest: brand home-video-1 (77 MB: tap to play only)
  nothingToHide: { text: 'Nothing to hide.', source: 'image: brand/home-image-17.webp' },
};

/** What the brand still needs to confirm (V2-PLAN §9, the 15 client inputs): the footer's one <details> list. Each
 *  page's components show at most one short placeholder line; the full list lives here (owner decision 3, V2). */
export const clientNeeds = [
  'Delivery window, shipping fee, cash on delivery and any free-shipping threshold',
  'Review text and photos, the "verified" flag, and the Real Feedback reels',
  'Answers to the 10 questions in the product page FAQ',
  'Scoop size and servings per pack for the whey concentrate; nutrition per scoop as text; the allergen statement',
  'Review counts for the 2 kg packs and the combos; the isolate combo price (₹3,998 is ₹200 above its parts)',
  'Which pack is the bestseller; whether the yeast protein carries a "new launch" label',
  'Consent wording for the email / WhatsApp capture',
  'Press and creator mentions',
  'A shaker PNG (cut-out)',
  'A photo of the without-lecithin unflavoured pack',
  '2 kg pack shots',
  'Vote and poll dates',
  'Which unflavoured 1 kg price is current (₹3,499 or ₹3,399)',
  'The footer year',
  'The logo as SVG',
];
