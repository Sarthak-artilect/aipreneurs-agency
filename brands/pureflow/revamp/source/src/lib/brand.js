// Brand facts used by shared sections, verbatim from source/content (source file noted on each entry) and
// design/CRO-SPEC.md §1. Anything not in source/ stays a needsInput() placeholder or a line in openQuestions.
// Banned (OWNER-BRIEF §2, DESIGN-DIRECTION §6): "47%", hold-time numbers, "#1"/"only", "trusted by millions",
// a star average, "Free shipping", trials or money-back, stock or countdown claims, "Rs. 31 per Day" alone.
// Shopify port: settings_schema.json (contact, social), shop.policies, and a "trust" metaobject.
import { img, needsInput } from './data.js';

const WA_NUMBER = '917009562473'; // source/content/pages__contact.md: "+91-7009562473 (No calling available)"
const waHref = (msg = 'Hi PureFlow, I have a question about your nasal strips and sleep products') => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;

export const brand = {
  name: 'PureFlow',
  // The real file as a black tile on the bright header (owner decision 3). source/assets/web/brand/logo-1.webp,
  // resized to 132 px tall (public/img/logo-1-h132.webp). Client ask: a transparent or vector logo.
  logo: { src: img('logo-1-h132.webp'), width: 249, height: 132, alt: 'PureFlow' },

  // S1 announcement: three verbatim facts, no rotation (calm until touched). SHARK5 left out (value unknown).
  announcement: [
    { text: 'Orders processed within 1–2 business days', source: 'content/policies__shipping-policy.md ("All orders are processed within 1–2 business days")' },
    { text: 'Subscribe and Save Extra 15% on Pro and Junior strips and mouth tape', source: 'content/products__pureflow-nasal-strips.md, products__pureflow-junior-nasal-strips.md, products__pureflow-mouth-tape.md (the classic strips page has no subscription)' },
    { text: 'As Seen on Shark Tank India · Season 5', source: 'content/home.md ("As Seen on Shark Tank India", "Shark Tank India Season 5")' },
  ],

  contact: {
    whatsapp: '+91-7009562473', // content/pages__contact.md
    whatsappNote: 'chat only, no calls', // the brand's "(No calling available)"
    whatsappHref: waHref(),
    email: 'pureflowtape@gmail.com', // content/policies__shipping-policy.md, policies__refund-policy.md
    phone: null, // "No calling available": no phone line is shown
  },
  whatsapp: waHref(), // prefilled; product pages pass their own message through waLink() below
  instagram: { handle: '@pureflowtape', href: 'https://www.instagram.com/pureflowtape/' }, // source/navigation.json
  blog: { label: 'PureFlow Breathing & Sleep Blog', live: '/blogs/news' }, // source/navigation.json footer
  sharkTank: 'As Seen on Shark Tank India · Season 5', // content/home.md; no deal outcome is on the site
  story: needsInput('Founders’ names and photo'), // no founder is named anywhere in source/ (CRO-SPEC §2 #1)

  // Trust strip (H2, C5, under the PDP button): four readouts, short forms of verbatim policy lines.
  trust: [
    { text: 'Processed in 1–2 business days', source: 'content/policies__shipping-policy.md' },
    { text: 'Delivered in 2–10 business days', source: 'content/policies__shipping-policy.md ("Minimum Delivery Time: 2 business days · Maximum Delivery Time: 10 business days")' },
    { text: 'Returns within 5 days, sealed packs only', source: 'content/policies__refund-policy.md ("within 5 days of receiving your order" · "Returned item should be sealed")' },
    { text: 'UPI · VISA · MasterCard', source: 'content/products__pureflow-nasal-strips.md (beside Add to cart)' },
  ],
  // The one policy line in the bag and under every buy button (P10). Includes the final-sale rule: opened packs.
  bagNote: 'Processed in 1–2 business days · Returns within 5 days, sealed packs only',
  // Home trust strip after the hero (H2): the verified facts the hero's own four readouts do not already show.
  trustMore: [
    { text: 'Shipping calculated at checkout', source: 'content/policies__shipping-policy.md ("Shipping charges for your order will be calculated and displayed at checkout.")' },
    { text: 'WhatsApp +91-7009562473 · chat only, no calls', source: 'content/pages__contact.md ("+91-7009562473 (No calling available)")', whatsapp: true },
    { text: 'Subscribe and Save Extra 15% · cancel up to 4 working days before the renewal date', source: 'content/products__pureflow-nasal-strips.md; policies__refund-policy.md ("Customers may cancel their subscription up to 4 working days before the renewal date")' },
  ],
  shippingNote: 'Shipping calculated at checkout', // "Shipping charges for your order will be calculated and displayed at checkout."
  payment: 'UPI · VISA · MasterCard', // never add COD: stated on the Junior page only (CRO-SPEC §2 #8)
  paymentMarks: ['UPI', 'VISA', 'MasterCard'],
  cod: needsInput('COD on every product'),

  // Subscription (Pro and Junior strips, mouth tape). Price is computed: 15 % off the listed price; confirm with the subscription app.
  subscription: {
    label: 'Subscribe and Save Extra 15%', // content/products__pureflow-nasal-strips.md
    rate: 0.15,
    terms: 'Cancel up to 4 working days before the renewal date, on WhatsApp',
    termsVerbatim: 'Customers may cancel their subscription up to 4 working days before the renewal date', // policies__refund-policy.md
    // Only these three product pages offer it (the classic strips page does not: products__pureflow-nasal-strips-classic.md).
    handles: ['pureflow-nasal-strips', 'pureflow-junior-nasal-strips', 'pureflow-mouth-tape'],
  },
};

/** WhatsApp link with a prefilled message (S5). */
export const waLink = (msg) => waHref(msg);

/** Store policies quoted on the product page, FAQ and footer. Every line verbatim, with its source page. */
export const policies = {
  shipping: {
    summary: 'Processed in 1–2 business days · Delivered in 2–10 business days · Shipping calculated at checkout',
    lines: [
      'All orders are processed within 1–2 business days (excluding weekends and holidays) after receiving your order confirmation email.',
      'Minimum Delivery Time: 2 business days',
      'Maximum Delivery Time: 10 business days.',
      'Shipping charges for your order will be calculated and displayed at checkout.',
      'Please allow 48 hours for the tracking information to become available.',
    ],
    source: 'content/policies__shipping-policy.md',
    live: '/policies/shipping-policy',
  },
  returns: {
    summary: 'Returns within 5 days, sealed packs only',
    lines: [
      'To initiate a return, please begin the process within 5 days of receiving your order.',
      'Returned item should be sealed, if the return item is opened/used we will not accept it.',
      'We do not accept return of partial orders.',
      'Unless the return is due to our error or a defective item, the customer is responsible for return shipping and restocking fee.',
      'If your item has arrived damaged or broken in such a manner which renders it unusable please reach out to us with reasonable proof, and we will promptly arrange for a replacement.',
      'Kindly ensure that cancellations are communicated via email before your order is dispatched from our fulfillment center.',
      'Refunds are issued to your original payment method.',
      'In case of COD orders, refunds are processed through UPI.',
    ],
    refundTime: needsInput('Refund time: 7-10 business days or up to 28 days'), // both are in the policy
    source: 'content/policies__refund-policy.md',
    live: '/policies/refund-policy',
  },
  subscription: {
    summary: 'Subscribe and Save Extra 15% · Cancel up to 4 working days before the renewal date, on WhatsApp',
    lines: [
      'Customers may cancel their subscription up to 4 working days before the renewal date.',
      'To cancel, go to WhatsApp, select the Subscription toggle, and then choose Cancel Subscription.',
    ],
    source: 'content/policies__refund-policy.md',
  },
  warranty: {
    summary: 'Deep Sleep Pillow: 1 Year Limited Warranty, manufacturing defects only',
    lines: ['PureFlow Deep Sleep Pillow is covered by a 1 Year Limited Warranty from the date of purchase.', 'The warranty covers manufacturing defects only, including issues related to materials or workmanship under normal use.'],
    source: 'content/policies__refund-policy.md',
  },
};

/** Header menu (S2): six items. `live` is the live-site path; built pages resolve to the preview through linkAttrs(). */
export const nav = {
  primary: [
    { label: 'Shop all', live: '/collections/frontpage' },
    { label: 'Nasal Strips', live: '/products/pureflow-nasal-strips' }, // → Pro (the live menu points at the classic strip)
    { label: 'Mouth Tape', live: '/products/pureflow-mouth-tape' },
    { label: 'Deep Sleep', live: '/collections/deep-sleep-collection' },
    { label: 'Find yours', live: '/pages/fix-your-breathing-quiz' },
    { label: 'Is this safe?', live: '/pages/faq' }, // live label "Is This Safe?"
  ],
  shop: [
    { label: 'Shop all · 9 products', live: '/collections/frontpage' },
    { label: 'Pro Nasal Strips', live: '/products/pureflow-nasal-strips' },
    { label: 'Nasal Strips', live: '/products/pureflow-nasal-strips-classic' },
    { label: 'Junior Nasal Strips', live: '/products/pureflow-junior-nasal-strips' },
    { label: 'Mouth Tape', live: '/products/pureflow-mouth-tape' },
    { label: 'Deep Sleep', live: '/collections/deep-sleep-collection' },
    { label: 'The Holy Combo', live: '/collections/the-holy-combo' },
    { label: 'Find yours in 5 questions', live: '/pages/fix-your-breathing-quiz' },
  ],
  // source/navigation.json footer, labels verbatim
  policies: [
    { label: 'Shipping policy', live: '/policies/shipping-policy' },
    { label: 'Refund policy', live: '/policies/refund-policy' },
    { label: 'Privacy policy', live: '/policies/privacy-policy' },
    { label: 'Terms of service', live: '/policies/terms-of-service' },
    { label: 'Contact information', live: '/policies/contact-information' },
  ],
};

/** Every open question for PureFlow (DESIGN-DIRECTION §6 and CRO-SPEC §2). Shown once, in the footer block. */
export const openQuestions = [
  'A transparent or vector logo for the bright header (now shown as a black tile)',
  'The layered source file of the "Next-Gen Nasal Tech" render (three layers as separate files)',
  'Provenance of the Junior and Mouth Tape model photos (generated or shot?)',
  'Confirm the Pro strips average rating and send a review export',
  'Founder names, photo and story',
  'Shipping fee and any free-shipping threshold; COD on all products or Junior only',
  'Refund time: "7-10 business days" or "up to 28 days"',
  'Wear time: the product page\'s hold claim vs the FAQ\'s "maximum of 8-10 hours"',
  'CDSCO registration number; ISO certificate holder',
  'Pack contents and strip dimensions',
  'Junior strips: confirm the 5–12 range stated on the Best Nasal Strips in India (2026) page',
  'Doctors’ consent and permission to correct typos in their quotes',
  'Rights to the Hyrox mark and athlete photos; the names of the three people in the Shark Tank photo',
  'SHARK5: discount value and end date',
  'Consent wording for email and WhatsApp capture',
  'Company name, address and GSTIN',
  'Press article links (logos are left out until they link)',
  'Status of /products/purerest-by-pureflow (linked from 4 pages, not in the catalogue)',
  'Sources for "#1", "only" and user-count claims, and for "bought last month" and "BEST SELLER" marks (not used here)',
  'Subscription prices: confirm 15 % off the listed price with the subscription app',
  'Number of spring bands (page says single; render shows two)',
  'A sleep photo with the Pro strip worn (none in source; the product page shows the strip itself for "While Sleeping")',
  'Sign-off on typo fixes in brand copy (the layer render’s "Hypoallergnic" is shown as "Hypoallergenic")',
];

export { img };
