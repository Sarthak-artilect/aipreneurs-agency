// Brand facts used by shared sections, verbatim from source/ (the source file is noted on each entry) and from
// design/CRO-SPEC.md §1. Anything not in source/ stays a needsInput() placeholder; null hides the element.
// Rules (DESIGN-DIRECTION §6): never name a TV show; no site-wide star average; no urgency, deadline or stock wording;
// no arrival time (dispatch line only); no WhatsApp; offers only as on the live bar, tagged "offer as on the live site".
// Shopify port: settings_schema.json (brand, contact, social) + the shop's policies + a "trust" metaobject.
import { img, needsInput } from './data.js';

const OFFER_TAG = 'offer as on the live site';

export const brand = {
  name: 'Born Good',
  legalName: 'Be Better Personal Care Private Limited', // content/home.md footer: "Copyright © Be Better Personal Care Private Limited"
  tagline: 'have a clean day!', // assets/web/brand/logo-1.webp reads "HAVE A CLEAN DAY!"; set lower-case in the kinetic face (§2)
  logo: { file: 'logo-1.webp', width: 516, height: 102, alt: 'Born Good' }, // assets/web/brand/logo-1.webp, used as is

  // S1 announcement bar: static, line 1 shown; 2–3 on tap, swipe or arrows (DESIGN-DIRECTION §5 Shell). Never rotates.
  announcement: [
    { text: 'Free shipping above Rs. 299', source: 'content/pages__faqs.md' },
    { text: 'Shipped within 1-2 business days', source: 'content/policies__shipping-policy.md' },
    { text: 'Buy Any 3 for ₹499. Use Code: GET499', tag: OFFER_TAG, source: 'content/home.md (announcement bar)' },
  ],
  // The two offers the owner approved (DESIGN-DIRECTION status, decision 3). "5L cans from just Rs. 549" is dropped.
  offers: [
    { text: 'Buy Any 3 for ₹499. Use Code: GET499', tag: OFFER_TAG, source: 'content/home.md (announcement bar)' },
    { text: 'Above ₹999: Get a freebie worth ₹199', tag: OFFER_TAG, source: 'content/home.md (announcement bar)' },
  ],

  contact: {
    phone: '+91 75399 87773', // content/pages__contact-us.md
    tel: '+917539987773',
    hours: 'Monday - Saturday 9.30 am to 6 pm', // content/pages__contact-us.md, verbatim
    hoursShort: 'Mon–Sat 9.30 am–6 pm',
    email: 'care@borngood.in', // content/home.md footer
    supportEmail: 'support@borngood.in', // content/policies__refund-policy.md, policies__shipping-policy.md
    address: '#336 & #337 Jonabonda Village, Onnalavadi Post, Krishnagiri District, Hosur 635110', // pages__contact-us.md
  },
  helpLine: '+91 75399 87773, Mon–Sat 9.30 am–6 pm', // bag drawer + PDP (DESIGN-DIRECTION §5 Shell, short form)
  instagram: { handle: '@borngoodofficial', href: 'https://www.instagram.com/borngoodofficial/' }, // navigation.json footer
  social: [ // navigation.json footer, in the live order
    { label: 'Instagram', href: 'https://www.instagram.com/borngoodofficial/' },
    { label: 'Facebook', href: 'https://www.facebook.com/borngoodindia' },
    { label: 'YouTube', href: 'https://www.youtube.com/channel/UCRmNX32Qxa8ArxcsWsaKlwA' },
  ],
  whatsapp: null, // none in source/ (CRO-SPEC §2): never render a WhatsApp link until the client supplies one

  // Shipping facts (content/pages__faqs.md): "Shipping is Rs. 49 for orders values less than Rs. 299 and is free for
  // orders above Rs. 299. COD charges are extra." The bag's wave line counts toward `threshold`.
  shipping: {
    threshold: 299,
    fee: 49,
    line: 'Shipping is Rs. 49 for orders values less than Rs. 299 and is free for orders above Rs. 299. COD charges are extra.',
    dispatch: 'Products are shipped within 1-2 business days from receipt of the order.', // policies__shipping-policy.md
    from: 'Hosur, TN', // policies__shipping-policy.md: "our warehouse in Hosur, TN"
    arrival: null, // 5-7 (policy) vs 3-5 (FAQ) working days: client to settle (CRO-SPEC §2), never shown
  },

  // Trust strip (home row 3, DESIGN-DIRECTION §5): short forms of verbatim lines, each with its source.
  trust: [
    { text: 'Free shipping above Rs. 299 (Rs. 49 below)', source: 'content/pages__faqs.md' },
    { text: 'Shipped within 1-2 business days from Hosur, TN', source: 'content/policies__shipping-policy.md' },
    { text: 'Damaged? Tell us within 24 hours and we send a replacement. Wrong item? We send the correct one.', source: 'content/policies__shipping-policy.md; content/policies__refund-policy.md' },
    { text: 'COD available, charges extra', source: 'content/pages__faqs.md' },
  ],
  // One-line variant under the collection chips (collection row 3).
  trustShort: ['Free shipping above Rs. 299', 'Shipped within 1-2 business days', 'Replacement if damaged'],
  // One 14 px line under the hero buy chip (home row 2): the two promises nearest the first ask.
  chipTrust: 'Free above Rs. 299 · replacement if damaged or wrong',
  // The policy line under every buy button (PDP row 1, CRO-SPEC P10). Includes the no-return rule's short form.
  policyLine: 'Shipped within 1-2 business days · Free above Rs. 299 · Replacement only if damaged or wrong',
  // The bag's policy line above Checkout (policies__shipping-policy.md: "notify support@borngood.in within 24 hours of
  // receipt and we will send a replacement" applies to DAMAGED goods only; policies__refund-policy.md: a wrong product is
  // the other exception, with no 24-hour window stated; no return otherwise).
  bagNote: 'Damaged? Email support@borngood.in within 24 hours of receipt and we send a replacement. Wrong item? We send the correct one. Detergents are consumable, so there are no other returns.',

  // Payment: COD exists (pages__faqs.md); its fee and the checkout methods are not stated (CRO-SPEC §2).
  // Marks: the 5 named in CRO-SPEC §1 from the live footer (audit/before/home-mobile.png shows 9 marks in all).
  payment: null, // checkout methods: needs client input; never invent UPI / cards / wallets
  paymentMarks: ['Amex', 'Google Pay', 'Mastercard', 'RuPay', 'Visa'],
  paymentMarksNote: '+ 4 more marks on the live footer',
  codLine: 'COD charges are extra.', // pages__faqs.md

  // Proof that may be quoted (CRO-SPEC §1). No site-wide star average anywhere.
  reviewsSummary: 'Based on 2976 reviews', // content/pages__reviews.md
  fiveStar: '82% (2446)', // content/pages__reviews.md
  pooledNote: 'Some of the reviews shown are from related products the merchant grouped with this one.', // products__fragrance-detergents.md

  // Founder (blogs__the-good-blog__the-good-detergent.md; no publish date in source/). Client to confirm it is current (§6 Q7).
  story: {
    quote: 'We conceived and launched BornGood to help more people contribute to making our planet a better place is a small yet significant way, without compromising on cleaning efficacy.',
    by: 'Mohit Belani (Founder & CEO)',
    source: 'content/blogs__the-good-blog__the-good-detergent.md',
    photo: needsInput('Founder photo'),
  },
  sub: 'safe for everyone in your family. Your pets included!', // content/pages__about.md
};

/** Store policies quoted near the buy action, in the bag and in the footer. Every line verbatim, with its source. */
export const policies = {
  shipping: {
    summary: 'Free shipping above Rs. 299; Rs. 49 below. Shipped within 1-2 business days.',
    lines: [
      'Shipping is Rs. 49 for orders values less than Rs. 299 and is free for orders above Rs. 299. COD charges are extra.',
      'Products are shipped within 1-2 business days from receipt of the order.',
    ],
    source: 'content/pages__faqs.md; content/policies__shipping-policy.md',
    live: '/policies/shipping-policy',
  },
  returns: {
    summary: 'Replacement if damaged or wrong; no other returns (consumable products).',
    lines: [
      'Owing to the consumable nature of detergents, unless you received the product in a damaged condition or we sent you the wrong product, we will not be able to process a return and refund.',
      'If you receive the product in damaged condition, notify support@borngood.in within 24 hours of receipt and we will send a replacement.',
      'If your refund request is approved, the refund will be processed within 8–10 working days from the date of approval.',
    ],
    source: 'content/policies__refund-policy.md; content/policies__shipping-policy.md',
    live: '/policies/refund-policy',
  },
  care: {
    summary: 'Questions? +91 75399 87773, Mon–Sat 9.30 am–6 pm · care@borngood.in',
    lines: ['+91 75399 87773 (Monday - Saturday 9.30 am to 6 pm)'],
    source: 'content/pages__contact-us.md',
    live: '/pages/contact-us',
  },
};

/** Footer link groups (navigation.json footer, labels verbatim; the four policies as on the live footer). */
export const footerLinks = {
  company: [
    { label: 'About Us', live: '/pages/about' },
    { label: 'We Are Eco-friendly', live: '/blogs/the-good-blog/eco-friendly-home-cleaning-products' },
    { label: 'We Care', live: '/pages/caring' },
    { label: 'The Good Blog', live: '/blogs/the-good-blog' },
    { label: 'FAQs', live: '/pages/faqs' },
    { label: 'Contact Us', live: '/pages/contact-us' },
  ],
  policies: [
    { label: 'Shipping Policy', live: '/policies/shipping-policy' },
    { label: 'Refund Policy', live: '/policies/refund-policy' },
    { label: 'Terms of Service', live: '/policies/terms-of-service' },
    { label: 'Privacy Policy', live: '/policies/privacy-policy' },
  ],
};

/** Every open client question (DESIGN-DIRECTION §6, CRO-SPEC §2): listed once, in the footer block. */
export const openQuestions = [
  'Which offers are live: GET499, 3 refills for ₹749, Buy 3 for ₹699, Buy 1 Get 1, the freebie above ₹999 or ₹799; and the "5L cans from just Rs. 549" line (no 5 L can costs ₹549 in the feed).',
  'The TV badge inside the product photos: what backs it, or drop it.',
  'Does the trial-pack limit ("1 set per order") apply to the single 200 ml trial packs as well as the set of 4?',
  'Arrival time: 5-7 working days (shipping policy) or 3-5 (FAQ).',
  'Is free shipping above Rs. 299 (Rs. 49 below) still correct; the COD fee; COD by pincode; serviceable pincodes for a pincode check.',
  'Checkout payment methods (UPI, cards, net banking, wallets, pay later): only footer marks exist.',
  'WhatsApp: is +91 7539987773 on WhatsApp; care@ or support@ as the contact address.',
  'Founder: is the Mohit Belani story on The Good Blog current; a photo; an approved short quote.',
  'Certificates: USDA BioPreferred listing, Bureau Veritas report, The Disposal Company seal, the anti-microbial lab test; what backs "Hypoallergenic" and "Zero Toxins".',
  'Ratings: per-product averages; a Judge.me export with photos and permission; which products share the pooled 438.',
  'Dose: 6-8 kg and 4 litres (product page) or 6-7 kg and about 15 litres (FAQ); doses and loads for other products.',
  'The sulphate / phosphate wording against "Methyl Ester Sulphonate" and "Synthetic phosphonate chemistry" in the ingredient table.',
  'Price oddities: "1 L Bottle x 2" at ₹638 against 2 × ₹199; the 3 L can cheaper per litre than the 5 L; twin packs without a discount.',
  'Brazilian Rosewood packs missing from the feed (3 L can, 2L refill, 2 L x 2 refills): permanent or out of stock.',
  'Hand Wash: is the foaming range launching; product data if so.',
  'Dead menu links: return the three concentrates or remove them.',
  'Subscription and loyalty points (the FAQ mentions both): do they exist.',
  'Consent wording for the email sign-up; any first-order offer.',
  'Analytics baseline: add-to-cart rate and conversion rate.',
  'The "Aquino Demo" font on the live site: its licence (the preview does not use it).',
];

/** Page <title> and description (source/pages.json; the collection meta is rewritten whole, never cut mid-word). */
export const meta = {
  home: {
    title: 'Eco Friendly, Natural Home Cleaning Products | All Purpose Cleaners – BornGood',
    description: 'A range of lab-tested, USDA certified and plant-based eco friendly home cleaning products to help you, your clothes and the environment. Born Good products are rooted in biodegradable ingredients that solve unique laundry needs while caring for our planet.',
  },
  collection: {
    title: 'Clothing Care – BornGood',
    description: 'Born Good plant-based clothing care products are toxin free.', // pages.json, first sentence only (the live meta is cut mid-word)
  },
  product: {
    title: 'Plant-Based Fragrance Liquid Detergent | Liquid Laundry Detergent – BornGood',
    description: 'Born Good fragrance liquid detergent removes stubborn stains, is gentle on clothes & suitable for sensitive skin. Our liquid detergents are USDA certified, have no toxic chemicals, biodegradable & are suitable for baby clothes. Order our plant-based detergent today.',
  },
};

export { img };
