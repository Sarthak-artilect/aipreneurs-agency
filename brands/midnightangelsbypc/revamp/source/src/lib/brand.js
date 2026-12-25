// Brand facts used by shared sections, verbatim from source/ (the source file is noted on each entry) and
// design/CRO-SPEC.md §1, with the owner decisions at the top of design/DESIGN-DIRECTION.md (2026-11-15):
// COD = the written shipping policy ("extra 150/- per total order"), returns = "15-day returns as store credit".
// Never "Easy Returns", never "free COD above ₹2,000", never "214 reviews", never "plus-size".
// Anything not in source/ is a needsInput() placeholder or a line in `openQuestions` (shown once, in the footer).
import { img, needsInput, countOf } from './data.js';

const WA_NUMBER = '917428384525'; // pages__contact-us.md: "Phone: +91 7428384525 … WhatsApp/SMS +917428384525"
export const waLink = (text = 'Hi MidNight Angels! I have a question about') =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

export const brand = {
  name: 'MidNight Angels by PC',
  legal: 'MIDNIGHT ANGELS BY PC®', // pages__about-us.md
  est: 'EST. 2017', // pages__about-us.md, home footer
  tagline: 'from Sleep to Slay', // the script in logo-1.webp
  // home.md footer, verbatim
  line: 'Midnight Angels by PC, EST. 2017 is a fresh, young and quirky brand of Lounge Wear and Travel Wear that believes in bringing out the comfiest yet most stylish outfits from Sleep💤 to Slay🔥',
  logo: { src: img('logo-1.webp'), width: 480, height: 116, alt: 'MidNight Angels by PC, from Sleep to Slay' }, // assets/web/brand/logo-1.webp (resized, not redrawn)
  favicon: img('favicon-1.webp'),

  // Announcement bar (DESIGN-DIRECTION §5 Shell; S1). Changed by tap or swipe, never autoplay.
  announcement: [
    // Short form for one 390 px line (CRO S1). Not the cart's "on all prepaid orders": owner decision 3 quotes the written
    // policy (standard, prepaid, PAN India). Home fix round 3 (fact check): the India limit stays in the short form too,
    // in words that fit one 390 px line.
    { text: 'Free standard prepaid shipping in India', source: 'policies__shipping-policy.md "free shipping PAN India on STANDARD PREPAID ORDERS"' },
    { text: 'As Seen On SHARK TANK INDIA', source: 'content/home.md announcement bar' },
    { text: '15-day returns as store credit', source: 'content/policies__refund-policy.md' },
  ],

  contact: {
    phone: '+91 7428384525', phoneHref: 'tel:+917428384525',
    hours: '10:00am - 7:00pm (Mon-Sat)', // pages__contact-us.md "Working Hours"
    whatsapp: '+91 7428384525',
    email: 'help@midnightangelsbypc.com', // pages__contact-us.md, for urgent order help
    emailInfo: 'info@midnightangelsbypc.com', // navigation.json footer
    bulk: { email: 'bulk@midnightangelsbypc.com', whatsapp: '+91 9871584456' }, // pages__contact-us.md
    address: 'Night Angels By PC, 2nd FLOOR, KHASRA NO.507, VILLAGE KHANDSA ROAD, SECTOR-37, 122004 Gurugram HR, India', // pages__contact-us.md
    addressNote: '(Walk-ins not allowed unless given an appointment)', // pages__contact-us.md
  },
  instagram: { handle: '@midnightangelsbypc', href: 'https://www.instagram.com/midnightangelsbypc/' }, // pages__contact-us.md (handle)
  whatsapp: waLink(),
  whatsappSize: waLink('Hi! Not sure about the size for'), // product page: "NOT SURE ABOUT THE SIZE? (CHAT WITH US)"

  // Proof (pages__about-us.md, verbatim; "100K+" quoted as the brand's own claim)
  proof: {
    sharkTank: 'Featured on Season 2 of SHARK TANK INDIA',
    sharkTankFull: 'Featured on Season 2 of SHARK TANK INDIA, the founders shared their journey of building the brand from scratch and supporting their family through a crisis.',
    started: 'Started with only 1500/- rupees',
    customers: 'over 100K+ happy and fun customers',
    founders: 'Parina Chugh and Punya Chugh, (co-founders, entrepreneurs and sisters)',
    madeIn: 'MADE IN INDIA',
    handmade: 'entirely handmade',
    line: 'As Seen On SHARK TANK INDIA · EST. 2017 · MADE IN INDIA',
  },
  story: 'Started with only 1500/- rupees, the brand now happily celebrates over 100K+ happy and fun customers who have now a part of the brands journey', // pages__about-us.md

  // Trust strip (H2, C5, P10). Verbatim or a short form of a verbatim line, with its source.
  trust: [
    { text: 'Free standard shipping on prepaid orders in India', source: 'policies__shipping-policy.md "free shipping PAN India on STANDARD PREPAID ORDERS"' },
    { text: 'Standard shipping: 5–7 working days', source: 'policies__shipping-policy.md "Standard Shipping time is 5-7 working days."' },
    { text: '15-day returns as store credit', source: 'policies__refund-policy.md "within 15 Days … STORE CREDIT only"' },
    { text: 'MADE IN INDIA', source: 'pages__about-us.md' },
  ],
  // The one policy line under every Add to bag and in the bag (P10, S3): includes COD and the final-sale rule.
  policyLine: 'Free standard shipping on prepaid orders in India · 15-day returns as store credit',
  codLine: 'COD: ₹150 extra per order', // policies__shipping-policy.md "extra 150/- per total order within India"
  // Owner decision 3: quoted from the written refund policy (policies__refund-policy.md "SALE PERIOD or Customised ORDERS
  // cannot be exchanged. You can opt for RETURN instead against STORE CREDIT only."; FAQ "No Exchange. Return against STORE
  // CREDIT is available."). No [confirm] tag. The exchange form's stricter "not eligible for return" stays in
  // openQuestions, CRO-SPEC §2 and the pitch.
  saleLine: 'Sale and customised orders: no exchange, return as store credit',
  saleShort: 'Sale: store credit only',
  saleShipLine: 'Shipping is extra during sales', // policies__shipping-policy.md "SHIPPING CHARGES ARE EXTRA DURING SALE PERIOD."
  bagNote: 'Free standard shipping on prepaid orders in India · Shipping is extra during sales · COD: ₹150 extra per order · 15-day returns as store credit · Sale and customised orders: no exchange, return as store credit',
  deliveryLine: 'Standard shipping: 5–7 working days (about 12–15 during sales) · Express: 2–3 working days', // policies__shipping-policy.md
  // The product page's policy rows under Buy it now (one fact per row; product fix round 1). Owner decision 3 (home fix
  // round 3 ruling, every page): the returns and the sale/personalised exclusion are quoted from the written policy pages,
  // so they carry no [confirm] tag. The conflict with the live cart stays in CRO-SPEC §2, openQuestions and the pitch.
  pdpRows: [
    { text: 'Free standard shipping on prepaid orders in India', source: 'policies__shipping-policy.md "free shipping PAN India on STANDARD PREPAID ORDERS"' },
    { text: 'COD: ₹150 extra per order', source: 'policies__shipping-policy.md "extra 150/- per total order within India"' },
    { text: '15-day returns as store credit (Sale and customised: no exchange)', source: 'policies__refund-policy.md "within 15 Days … STORE CREDIT only"; "SALE PERIOD or Customised ORDERS cannot be exchanged. You can opt for RETURN instead against STORE CREDIT only."' },
  ],

  // Payment: only COD is stated in source/ (policies__shipping-policy.md). The footer shows "Payment methods" icons
  // that the crawl could not itemise, so the marks stay a placeholder (owner decision 4).
  payment: { stated: 'Cash on Delivery (COD: ₹150 extra per order)', marks: needsInput('Payment marks') },
};

/** Store policies, every line verbatim with its source page. */
export const policies = {
  shipping: {
    summary: 'Free standard shipping on prepaid orders in India · Standard shipping: 5–7 working days',
    lines: [
      'We offer free shipping PAN India on STANDARD PREPAID ORDERS.',
      'Shipping charges on COD (Cash On Delivery) are extra 150/- per total order within India.',
      'SHIPPING CHARGES ARE EXTRA DURING SALE PERIOD.',
      'Standard Shipping time is 5-7 working days.',
      'Express Shipping time is 2-3 working days.',
      'ORDERS PLACED DURING ANY WEBSITE WIDE SALE SHIPPING TIME IS 12-15 WORKING DAYS APPROX.',
      'NO CANCELATION WILL BE ENTERTAINED.',
    ],
    source: 'content/policies__shipping-policy.md',
  },
  returns: {
    summary: '15-day returns as store credit',
    lines: [
      // The Return/Refund paragraph, in its own order.
      'We can initiate a return within 15 Days of you receiving the parcel.',
      'Your refund is processed in the form of STORE CREDIT only (with time limit of 6 months). We don\'t have cash refunds available.',
      'Reverse pick up + new shipment charges are deducted from your store credit.',
      'Upon return, a deduction of 100/- will be made from your store credit PER PRODUCT.',
      'Store Credit cannot be used during sale or be combined with an offer/discount code.',
    ],
    // The Exchange paragraph's damaged-product rule, kept apart from returns.
    // The final-sale rule (pages__exchange-or-return-form.md, verbatim).
    exclusions: 'No Return on 999 Club, Sale or Personalised, Already Exchanged products: Products purchased during a SALE or 999 CLUB or personalised products are not eligible for return.',
    exclusionsSource: 'content/pages__exchange-or-return-form.md',
    damaged: 'INCASE any damage piece is received (We do our Quality Check to the best level possible) We will exchange the product for you. UnBoxing Package Video is necessary for this.',
    source: 'content/policies__refund-policy.md',
  },
  care: { summary: 'WASHING: HAND WASH ONLY', lines: ['WASHING: HAND WASH ONLY'], source: 'products.json (T-shirt PJs descriptions)' },
};

// (A named export, not a brand field: the size sheet is a lazy chunk and Rollup dropped the unused-looking field.)
// Size charts, verbatim from the store's sizing pages (values unchanged; headings in sentence case). Only lines with a
// chart in source/ are listed; every other line shows "Size chart: [needs client input]" (openQuestions).
export const sizeCharts = {
  tshirt: {
    title: 'T-shirt PJs (women)',
    cols: ['Size', 'Chest', 'Waist', 'Shirt length', 'Sleeve length', 'Pyjama length'],
    rows: [
      ['Small', '32-34', '26-28', '26', '7.5', '38'],
      ['Medium', '36-38', '28-30', '27', '7.75', '40'],
      ['Large', '40-42', '30-32', '28', '8', '40'],
      ['XL', '44-46', '32-34', '29', '8.25', '40'],
      ['2XL', '48-50', '34-36', '30', '8.5', '40'],
      ['3XL', '52-54', '36-38', '31', '8.75', '40'],
    ],
    notes: [
      'All measurements are in inches.',
      'All measurements (chest & waist) are body measurements. For example, if your chest size with an inch tape is 34", opt for same size with the chest 34" (Small).',
      'Pyjamas have elastic on waist for comfort.',
    ],
    source: 'content/pages__sizing-chart-tshirt-pjs-women-nightwear.md',
  },
  kidsTshirt: {
    title: 'Kids T-shirt PJs',
    cols: ['Age', 'Chest', 'Waist', 'Top length', 'Bottom length', 'Sleeve (half)'],
    rows: [
      ['2–3', '24"', '20"', '14"', '22"', '5"'],
      ['4–5', '26"', '21"', '16"', '24"', '6"'],
      ['6–7', '28"', '22"', '18"', '26"', '6.5"'],
      ['8–9', '30"', '24"', '20"', '28"', '7"'],
      ['10–11', '32"', '26"', '22"', '30"', '7.5"'],
      ['12–13', '34"', '28"', '24"', '32"', '8"'],
    ],
    notes: [
      'All measurements are in inches. All measurements are body measurements.',
      'For example, the chest size with an inch tape is 24" and age group is 5 yrs, opt for size bigger with the chest 26" (6yrs) for a baggy fit.',
      'Pyjamas have elastic on waist for comfort.',
    ],
    source: 'content/pages__sizing-chart-kids-tshirt-pjs-set.md',
  },
};

/* ---------- Menu (DESIGN-DIRECTION §5 Shell "Header": 7 items rebuilt from navigation.json; counts from collections.json) ---------- */
const col = (label, handle, extra = {}) => ({ label, live: `/collections/${handle}`, count: countOf(handle), ...extra });
export const nav = [
  { ...col('For Her', 'all-sleepwear-women'), children: [
    col('All Sleepwear', 'all-sleepwear-women'),
    col('SPOTTED in Bigg Boss House', 'worn-in-bigg-boss-house'),
  ] },
  col('T-shirt PJs by PC', 'tshirt-pjs-by-pc'),
  { label: 'Matching Sets', live: '/collections/family-matching-pyjama-sets', children: [
    col('Family Matching Pyjama Sets', 'family-matching-pyjama-sets'),
    col('Couple Nightwear', 'all-couple-nightwears'),
    { label: 'MOM & BABY!', live: '/collections/mom-baby' },
  ] },
  col('Kids', 'kids'),
  { label: 'For Him', live: '/collections/men-plain-nightwears', children: [
    col('Classic Nightwear', 'men-plain-nightwears'),
    col('Co-ord Sets', 'men-co-ord-sets'),
    col('Bomber Sets', 'men-bomber-sets'),
  ] },
  col('Christmas PJs', 'christmas-pjs'),
  { label: 'Meet the Founders', live: '/pages/about-us' },
];

/** Footer "Help" column (navigation.json footer, labels as the store has them). */
export const helpLinks = [
  { label: 'FAQs', live: '/pages/faqs' },
  { label: 'Contact Us', live: '/pages/contact-us' },
  { label: 'Place Exchange/Return Request', live: '/pages/exchange-or-return-form' },
  { label: 'Shipping Policy', live: '/policies/shipping-policy' },
  { label: 'Refund Policy', live: '/policies/refund-policy' },
  { label: 'Privacy Policy', live: '/policies/privacy-policy' },
  { label: 'Terms of Service', live: '/policies/terms-of-service' },
];

/** "Popular" in search: real collection names (DESIGN-DIRECTION §5 Shell "Search overlay"). */
export const popular = [
  col('Tshirt PJs by PC', 'tshirt-pjs-by-pc'),
  col('Silly Sicily', 'silly-sicily'),
  col('Family Matching Pyjama Sets', 'family-matching-pyjama-sets'),
  col('Christmas PJs', 'christmas-pjs'),
];

/** Client questions (DESIGN-DIRECTION §6, minus the two the owner settled on 2026-11-15). Listed once, in the footer. */
export const openQuestions = [
  'Reviews: the same "214 reviews" shows on 19 unrelated cards. Are reviews pooled? A Judge.me export is needed for proof beyond the visible verbatim reviews.',
  'Payment marks to show (UPI, cards, net banking, wallets).',
  'One support WhatsApp and one email (four numbers and several emails are in use).',
  'Any dispatch-within-N-days promise, and pincode serviceability data.',
  'Founder photo, a verbatim founder line, and a Shark Tank episode link or clip.',
  'Model height for the fit note (only "MODEL IS WEARING SIZE SMALL" is stated).',
  '"Limited Edition drop": a run size, or drop the phrase.',
  'Email consent wording; show FLAT150 as the sign-up reward? Is FLAT150 still live?',
  'The shipping policy still mentions Covid-19 and lockdowns.',
  'Home headline "We make sleep, lounge & travel wear for her, and matching sets for the family." is new copy built from the About page ("sleep, lounge & travel wear"): approve or replace.',
  'Instagram follower count with a date, if wanted as proof; the Facebook page link.',
  'Size charts for the printed shirt, satin and velvet sets: which of the store’s sizing pages applies to each line? Only the T-shirt PJs charts are linked in this preview.',
  'Data fix: "Butterfly Cotton Nightwear" is filed under the category "Satin Nightwear" but its Material line says Cotton Rayon; this preview shows no category line on its card until the store fixes it.',
  'Fabric filters: the Satin and Velvet lines in this preview count each set by its own Material line, not the store’s category tags (Satin Nightwear 7 / Velvet Nightwear 10 in the tags vs Satin 6 / Velvet 14 by Material). Which should the store use?',
  'Sale returns: the exchange form says "No Return on 999 Club, Sale or Personalised, Already Exchanged products: Products purchased during a SALE or 999 CLUB or personalised products are not eligible for return.", while the refund policy offers sale orders a "RETURN instead against STORE CREDIT". This preview follows the refund policy (store credit); which rule is current?',
  'The cart still says "free COD above ₹2,000" and "Easy Returns"; the written policies say ₹150 per COD order and store-credit returns. This preview follows the policies.',
];

export { img };
