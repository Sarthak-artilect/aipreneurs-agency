// Brand facts used by shared sections, verbatim (or a short form of a verbatim line) from source/, each with its
// source file. Anything not in source/ is a needsInput() placeholder. Owner decision 3 (2026-11-21): the live offer
// code is left out of the preview entirely until the client gives its terms; it is not named anywhere here.
// Shopify port: settings_schema.json (contact, social), the policy pages, and snippets/trust-strip.liquid.
import { needsInput, LIVE_ORIGIN } from './data.js';

const WA_NUMBER = '918130346990'; // header link wa.me/918130346990 (audit/cro-probe/live-dom-390.json); "WhatsApp us at 8130346990" (content/pages__return-refund-policy.md)
const WA_TEXT = 'Hi Silwer, I have a question about sizing'; // prefilled message (DESIGN-DIRECTION §5 Shell "WhatsApp", S-11)
/** wa.me link with a prefilled message. */
export const whatsappHref = (text = WA_TEXT) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

export const brand = {
  name: 'Silwer',
  logo: { file: 'logo-1.svg', width: 169, height: 40 }, // source/assets/originals/brand/logo-1.svg, used as is
  legal: 'Mymoai Care Private Limited', // content/pages__contact-us.md, product "Other Information"
  contact: {
    email: 'hello@silwer.in', // content/pages__contact-us.md
    phone: '+91-8130346990', phoneHref: 'tel:+918130346990', // content/pages__contact-us.md
    hours: 'Monday to Friday, 10am – 6pm', // content/pages__contact-us.md
    // content/pages__contact-us.md, short form (CRO-SPEC §1)
    address: 'Mymoai Care Private Limited, 704, 7th Floor, Palm Court, Mehrauli Gurgaon Road, Sector 16, Gurgaon, Haryana 122007',
  },
  whatsapp: { href: whatsappHref(), display: '+91 81303 46990', text: WA_TEXT },
  social: [ // source/navigation.json footer (no follower counts in source)
    { label: 'Instagram', handle: '@wearesilwer', href: 'https://www.instagram.com/wearesilwer/' },
    { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61591772410142' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/silwerin/' },
  ],
  instagram: '@wearesilwer',

  /** The static promise bar (S1): one line, no rotation. Built from the policy pages, no new promise. */
  promise: 'Free delivery · 10-day returns, free pickup',
  /** Trust strip (H2, C5, P10): four facts, each a short form of its policy line. */
  trust: [
    { icon: 'truck', title: 'Free delivery', detail: '5–7 working days', source: 'content/pages__faq.md, pages__shipping-policy.md' },
    { icon: 'return', title: '10-day return or exchange', detail: 'free pickup (serviceable pin codes)', source: 'content/pages__return-refund-policy.md ("a free reverse pickup … for all serviceable pin codes")' },
    { icon: 'cash', title: 'Cash on Delivery', detail: '+₹199', source: 'content/pages__faq.md ("additional cash handling charge of Rs. 199")' },
    { icon: 'shield', title: '90-day limited warranty', detail: 'manufacturing defects', source: 'content/pages__faq.md ("a 90-day limited warranty covering manufacturing defects"), pages__warranty-policy.md' },
  ],
  /** One-line trust strip (collection under the filters; product under the button). */
  trustLine: ['Free delivery 5–7 working days', '10-day returns, free pickup', 'COD +₹199'],
  /** The bag's policy line above Checkout (S3) and the COD charge stated with it (never "free COD"). Free pickup is
   *  "for all serviceable pin codes" (content/pages__return-refund-policy.md): wherever the line is not a way into the
   *  promises sheet, it carries that condition. */
  bagNote: 'Free delivery in 5–7 working days · 10-day return or exchange, free pickup (serviceable pin codes)',
  codNote: 'COD available: +₹199',
  /** The policy line under a buy pair (product P10, the collection's next step). */
  policyLine: 'Free delivery in 5–7 working days · 10-day return or exchange, free pickup (serviceable pin codes) · COD +₹199',
  /** Payment as the live site states it ("COD* & UPI Available", "Secure Checkout"); the full list is a client question. */
  payment: {
    methods: ['UPI', 'Cash on Delivery (+₹199)'],
    line: 'UPI and Cash on Delivery (+₹199) · Secure checkout',
    other: needsInput('Other payment methods'),
    source: 'content/products__silwer-active-ink-blue.md, audit/cro-probe/live-dom-390.json',
  },

  /** Fit and size help (all that exists; the size chart in cm is a client question). */
  fitLine: 'Silwer shoes fit true to size. If you are between sizes or have a wider foot, we recommend sizing up.', // product content "Size Guide"
  sizeTip: 'Try shoes on later in the day, when feet are naturally a little more swollen, and look for a thumb\'s width of space at the toe.', // content/pages__faq.md
  sizeSystem: 'UK / India', // product pages "Select Size (UK / INDIA)"
  /** The medical line, verbatim (content/pages__faq.md): no condition claims anywhere. */
  medical: 'we\'re a footwear brand, not a medical provider, so we\'re not able to make claims about specific conditions.',

  /** Verbatim lines the shell and several pages reuse. */
  lines: {
    h1: 'For the Seasoned.', // content/home.md (owner decision 2)
    evolve: 'Our feet evolve with time. So should our footwear.', // content/home.md
    mile: 'Every mile deserves better feet.', // content/home.md, collections__all.md
    join: 'Join the walk.', // live footer (content/home.md)
    joinSub: 'New arrivals, expert tips and exclusive offers for the seasoned.', // live footer, verbatim: audit/cro-probe/live-dom-390.json footerText (home, collection, product); audit/before/home-mobile.png
    versions: 'After 18 months and 8 versions', // content/pages__our-story.md
    partByPart: 'Made to last, part by part.', // content/products__silwer-active-ink-blue.md
  },
  /** Not on sale: shown only as "Coming soon", never as shop links (S10). */
  comingSoon: ['Everyday', 'Arrive', 'Women\'s range'], // content/home.md tiles "Launching Soon" / "Coming Soon"; "Our women's collection is dropping soon!"
};

/** Pages that stay on silwer.in, linked with liveAttrs() + liveMark() (S10). Paths from source/navigation.json. */
export const livePages = {
  bodyScience: { label: 'Body Science', path: '/pages/bodyscience' },
  ourStory: { label: 'Our Story', path: '/pages/our-story' },
  journal: { label: 'Journal', path: '/blogs/journal' },
  returns: { label: 'Return & Refund', path: '/pages/return-refund-policy' },
  warranty: { label: 'Warranty', path: '/pages/warranty-policy' },
  shipping: { label: 'Shipping', path: '/pages/shipping-policy' },
  faq: { label: 'FAQs', path: '/pages/faq' },
  privacy: { label: 'Privacy', path: '/pages/privacy-policy' },
  terms: { label: 'Terms', path: '/pages/terms-conditions' },
  contact: { label: 'Contact', path: '/pages/contact-us' },
};
export const liveUrl = (key) => `${LIVE_ORIGIN}${livePages[key].path}`;

/** "Our promises" sheet (S1): every row a short form of a policy sentence, with its page. */
export const promises = [
  { title: 'Free standard delivery', text: 'Free, with no minimum order value. Arrives within 5 to 7 working days.', page: 'shipping', source: 'content/pages__faq.md' },
  { title: 'Express delivery · ₹199', text: 'Arrives within 3 to 4 working days. Available on prepaid and Cash on Delivery orders. The charge is non-refundable once your order has shipped.', page: 'shipping', source: 'content/pages__shipping-policy.md' },
  { title: '10-day return or exchange', text: 'Request it within 10 days of delivery. The pair must be unused and unworn, in its original packaging, with tags intact, and with the invoice or proof of purchase. We arrange a free reverse pickup from your address (for all serviceable pin codes).', page: 'returns', source: 'content/pages__return-refund-policy.md' },
  { title: 'Refunds in 5–7 business days', text: 'Processed within 5 to 7 business days after the quality check, to your original payment method (bank transfer or UPI for Cash on Delivery orders).', page: 'returns', source: 'content/pages__return-refund-policy.md' },
  { title: 'Cash on Delivery · +₹199', text: 'COD orders carry an additional cash handling charge of ₹199, payable at delivery. It is non-refundable.', page: 'shipping', source: 'content/pages__faq.md, pages__return-refund-policy.md' },
  { title: '90-day limited warranty', text: 'Covers manufacturing defects in materials or workmanship: sole separation, stitching, adhesive failures. Not wear and tear, misuse, water damage or outside repairs.', page: 'warranty', source: 'content/pages__warranty-policy.md (Exclusions: misuse, neglect, accidents or improper care; wear and tear from regular use; water damage; modifications or repairs not performed by SILWER)' },
  // the dispatch wording is the shipping policy's, as on the product page's delivery card (fix round 2)
  { title: 'Within India', text: 'We currently ship within India only. We aim to ship within 3 working days (Standard), 1 working day (Express), and send tracking details once it ships.', page: 'shipping', source: 'content/pages__faq.md ("We currently ship within India only", tracking); pages__shipping-policy.md ("We aim to ship confirmed orders within 3 (three) working days", Express "within 1 (one) working day")' },
];

/** Store policies quoted on the product page. */
export const policies = {
  shipping: { summary: 'Free standard delivery in 5–7 working days · Express ₹199, 3–4 working days', source: 'content/pages__shipping-policy.md' },
  returns: { summary: '10-day return or exchange, free reverse pickup', conditions: 'Unused, unworn, in its original packaging, tags intact', source: 'content/pages__return-refund-policy.md' },
  cod: { summary: 'Cash on Delivery: +₹199 cash handling charge (non-refundable)', source: 'content/pages__faq.md' },
  warranty: { summary: '90-day limited warranty on manufacturing defects', source: 'content/pages__warranty-policy.md' },
  care: { summary: 'Hand wash only. Air dry. Brush off mud and clean gently with a damp cloth.', source: 'content/products__silwer-active-ink-blue.md' },
};

/** The footer's open-questions block: every fact the preview needs from the client (DESIGN-DIRECTION §6, source/missing.md).
 *  The offer-code question is held back with the offer itself (owner decision 3). */
export const openQuestions = [
  'Size chart: foot length (cm) for UK / India sizes 6–11, and toe-box width guidance.',
  'Payment methods beyond UPI and Cash on Delivery (cards, net banking, wallets, EMI).',
  'Any figure you want published (pairs sold, customers). Nothing is invented meanwhile.',
  'Founder photos, and permission for the experts\' photos.',
  'A reviews export with customer photos.',
  'Remove the duplicate Castle Grey reviews.',
  'Confirm Ease has no MRP (the preview shows ₹4,299 only).',
  'One heel-drop line, and one stride wording (after 50 vs after 60).',
  'Bill of materials: lining (bamboo, lycra or bamboo-lycra) and insole (open-cell PU or EVA).',
  'Support or drop three unverified claims (Our Story, catalogue page).', // the phrases are listed in source/missing.md, not shown here
  'What is in the box (spare laces, insoles, bag).',
  'Weight for sizes other than UK 8 (optional).',
  'Launch timing and prices for the women\'s range, Everyday and Arrive.',
  'Consent wording for the newsletter and WhatsApp sign-up.',
  'Per-size stock: the size filter counts how many of the 5 styles are in stock in each size, and a card names its sizes in stock (from your store data; styles, never pairs or "X left"). May we show it?',
  'Pincode serviceability (list or courier API) for free reverse pickup and Express.',
  'May we cut the exploded-view photos into layers for the Teardown and Side by Side? (Your own images; asked as a courtesy.)',
  'May we show the three testers\' photos from your catalogue page?', // collection tester notes (source/assets/web/testers/manifest.json)
  // the preview keeps the Contact page's hours (contact.hours above); Terms and Privacy say "9:00 AM to 5:00 PM, Monday to Friday"
  'Support hours: 10am–6pm (Contact page) or 9am–5pm (Terms, Privacy)?',
  // product pages: these clauses are cut with "…" (lib/product-content.js); source/missing.md row 21
  // fix round 2: the same lines printed on the brand's infographic photo cards, which the galleries leave out
  'Health and function lines (load on knees, odour, balance, joints, falls, rashes), also printed on your infographic photo cards (exploded views, toe box, steadier landings, heel drop): can you share substantiation, or should they stay out? And may the outsole card\'s "on a wet or dry surface" grip line stay?',
];
