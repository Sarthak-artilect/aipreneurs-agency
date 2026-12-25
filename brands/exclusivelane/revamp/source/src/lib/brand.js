// Brand facts used by shared sections, verbatim from source/content (each entry names its file), plus the short forms
// of verbatim lines that design/CRO-SPEC.md §1 approves for the trust strip and the policy line. Money is written in ₹
// (DESIGN-DIRECTION §2 rule); the words are otherwise the brand's own.
// NEVER here: "FREE RETURNS", "Ships in 24 Hours", Shark Tank, coupon or Diwali codes, an artisan count, a years
// figure other than "Founded in 2012", delivery days, a return window (source/missing.md → Hand notes, conflict table).
// Browser-safe (no catalogue): the bag and the sticky bars import it. Shopify port: settings_schema + metafields.
import { needsInput } from './data.js';

const WA_NUMBER = '919599198374'; // +91 9599198374: header, footer, product page, shipping page (FAQ's +91 8800905536 is client Q6)
/** wa.me link with a prefilled message (DESIGN-DIRECTION §5 "WhatsApp … prefilled"). */
export const waLink = (msg = 'Hi ExclusiveLane, I have a question') => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;

export const brand = {
  name: 'ExclusiveLane',
  logo: { file: 'logo-1.webp', width: 80, height: 60, alt: 'ExclusiveLane' }, // assets/web/brand/logo-1.webp, CDN original is 80 × 60: never upscaled
  favicon: 'favicon-1.webp',
  tagline: 'Handcrafted In India', // home.md H2
  founded: 'Founded in 2012, with a vision to promote crafts globally & help small artisans earn a living.', // home.md "Our Story"
  vision: 'Our vision is to create a global brand from India which is synonymous with craft.', // home.md "Our Vision"
  mission: 'Design & Co-create functional products with craftsmen by fusing multiple art forms & materials for the urban market & consumers.', // home.md "Our Mission"
  founders: ['Kaushal', 'Dhruv'], // pages__about-us.md (Co-Founders; no photos in source)

  contact: {
    whatsapp: '+91 9599198374', tel: 'tel:+919599198374', // navigation.json footer "+91 9599198374"; pages__contact-us.md
    email: 'care@exclusivelane.com', // pages__shipping-returns.md, policies (contact page writes care@ExclusiveLane.com)
    hours: 'Monday to Friday: 10:00AM - 6:00PM', // pages__contact-us.md
    address: '742, Udyog Vihar, Phase-5, Gurugram 122002', // pages__contact-us.md
    bulkEmail: 'b2b@exclusivelane.com', // pages__faqs.md (bulk)
  },
  whatsapp: waLink(),
  social: [ // navigation.json footer
    { label: 'Instagram', href: 'https://www.instagram.com/exclusivelane/' },
    { label: 'Facebook', href: 'https://www.facebook.com/exclusivelane' },
    { label: 'Twitter', href: 'https://twitter.com/exclusivelane' },
    { label: 'Pinterest', href: 'https://in.pinterest.com/exclusivelane/' },
  ],

  // Announcement bar (CRO-SPEC S1): one static line; the › button steps to the next. No auto-rotation.
  announcement: [
    { text: 'Free shipping in India on prepaid orders · COD ₹49' }, // pages__shipping-returns.md "India: All prepaid orders qualify for free shipping" (international is charged); pages__faqs.md "For Cash on Delivery, shipping charge is Flat Rs 49." (one line at 360 px; "COD ₹49" is the approved short form in trustShort)
    { text: 'Return or replacement if damaged, wrong or different' }, // policies__refund-policy.md
    { text: 'WhatsApp +91 9599198374', wa: true }, // home.md "In case of any Query : WhatsApp No."
  ],
  // Trust strip (CRO-SPEC H2, C5, S3): short forms of verbatim lines, approved in CRO-SPEC §1 and OWNER-BRIEF §5.
  trust: [
    { text: 'Free shipping in India on prepaid orders', source: 'pages__shipping-returns.md "All prepaid orders qualify for free shipping."; pages__faqs.md "INDIA: Free Shipping when online payment mode is chosen."' },
    { text: 'COD shipping flat ₹49', source: 'pages__faqs.md "For Cash on Delivery, shipping charge is Flat Rs 49."' },
    { text: 'Return or replacement if damaged, wrong or different', source: 'policies__refund-policy.md (damaged / not what you ordered / different from the image)' },
    { text: 'Cards, UPI, net banking, COD', source: 'pages__shipping-returns.md "debit & credit cards … UPI … Net Banking"; pages__faqs.md "Cash On Delivery"' },
  ],
  trustShort: ['Free shipping in India on prepaid orders', 'COD ₹49', 'Return or replacement if damaged, wrong or different'], // collection line (C5)
  // Under every buy button (P10). The return scope IS the rule: no change-of-mind returns are offered anywhere in source.
  policyLine: 'Free shipping in India on prepaid orders · COD shipping flat ₹49 · Return or replacement if damaged, wrong or different from the image',
  bagNote: 'Free shipping in India on prepaid orders · COD shipping flat ₹49 · Return or replacement if damaged, wrong or different',
  // The live cart drawer's "COD charges and discount will be calculated at checkout." (home.md) points to a discount source
  // does not confirm (client Q3), so the bag leaves it out; COD ₹49 is already in bagNote (product fix round 1, facts B5).
  codNote: '',
  giftWrap: { label: 'Gift wrapping', price: 30 }, // home.md cart drawer "Gift Wrapping … Rs. 30.00 Select checkbox for Gift wrapping"
  payment: ['Visa', 'Mastercard', 'Amex', 'UPI', 'Net banking', 'COD'], // pages__shipping-returns.md, pages__faqs.md
  paymentLine: 'Cards, UPI, net banking, COD',
  storeReviews: 'from 1342 reviews', // pages__reviews.md
};

/** Store policies quoted on the product page, FAQ and footer. Every line verbatim, with its source page. */
export const policies = {
  shipping: {
    summary: 'Free shipping in India on prepaid orders · COD shipping flat ₹49',
    lines: [
      'All prepaid orders qualify for free shipping. You can choose the online payment option to avoid the Rs 49 charge on Cash on Delivery.', // pages__shipping-returns.md
      'INDIA: Free Shipping when online payment mode is chosen. For Cash on Delivery, shipping charge is Flat Rs 49.', // pages__faqs.md
      'We deliver your orders through our registered courier partners such as Bluedart, ATS, FedEx, DHL etc.', // pages__shipping-returns.md
      'Once your order has been shipped, we will send you an email that includes the tracking ID, tracking link, and the name of our courier partner.', // pages__shipping-returns.md
    ],
    source: 'pages__shipping-returns.md, pages__faqs.md',
  },
  returns: {
    summary: 'Return or replacement if damaged, wrong or different from the image',
    lines: [ // policies__refund-policy.md "You can place a return request if:"
      'The Product you received is damaged.',
      'The Product you received is not what you have ordered for.',
      'The product you received is different from the image.',
    ],
    pickup: 'we will arrange for a reverse pickup from your location', // pages__shipping-returns.md
    source: 'policies__refund-policy.md, pages__shipping-returns.md',
  },
  payment: {
    lines: [
      'We accept all major debit & credit cards (including Mastercard, Visa & American Express) , UPI and also provide Net Banking options across major banks.', // pages__shipping-returns.md
      'INDIA: Cash On Delivery, Credit & Debit Cards, Net Banking.', // pages__faqs.md
    ],
  },
  care: { // wood only: collections__spice-boxes.md FAQ; brass, steel, ceramic, terracotta care is client Q9
    wood: [
      'the brown colour visible is actually the natural colour of the wood. On top of it, the significant shine visible on these spice boxes is because of the natural oils.',
      'wiping it with the help of a dry clean cloth',
    ],
  },
  handmade: 'our products are handcrafted by traditional craftsmen in rural India, resulting in unique products that may have slight differences from each other.', // pages__shipping-returns.md
  variation: 'As this product is handcrafted there might be a slight color or design variation, which is natural and hence makes the product unique.', // product descriptions (EL-005-058 and others)
  giftCards: 'For gift cards please email us at care@exclusivelane.com', // pages__gift-cards.md
};

/** Facts the site does not have. One short visible line each, where the component needs it (needsInput). */
export const missing = {
  delivery: () => needsInput('Delivery time'), // 3–5 vs 7–10 business days (conflict, client Q2)
  returnWindow: () => needsInput('Return window'), // 5 days vs 72 hours (conflict, client Q2)
  consent: () => needsInput('Consent wording'), // capture form (client Q18)
  karigarStory: () => needsInput('Karigar story'), // no biography, village or quote exists (client Q4)
};

/** "Open questions for ExclusiveLane": the footer block (DESIGN-DIRECTION §6, all 20, plus 21 from the home build and 22
 *  and 23 from the collection fact checks). Short, plain wording. */
export const questions = [
  'Which artisan count and years figure is current (100+ or 120+; 2012 or "seven years")? "12 lakh" or "10 lakh" customers?',
  'Delivery promise (3–5 or 7–10 business days) and return window (5 days or 72 hours)? Cancellation rule?',
  'Which offers and coupon codes are live after Diwali?',
  'A short story, village and craft for each karigar, with consent to name them.',
  'May the site mention Shark Tank India?',
  'Is +91 9599198374 the WhatsApp number to use (the FAQ shows +91 8800905536)?',
  'Is the MRP a real former price? (It is hidden in this preview until you confirm.)',
  'EL-005-058: "Sheesham Wood" (spec) or "sheesham beach wood" (description)?',
  'Care instructions for brass, steel, ceramic and terracotta.',
  'Does EL-005-058 ship in the illustrated box in its photos? Is gift wrap (₹30) on every product?',
  'A Judge.me review export with photos; may we show an average rating?',
  'Links and dates for the YourStory and NextBigWhat press mentions.',
  'Can the store show a pincode delivery estimate (Shiprocket is installed)?',
  'Do Shopify Analytics sessions still record with the speed-score app installed?',
  'The logo as a vector (SVG) or a file of at least 600 px.',
  'Does a karigar collection mean that karigar made the piece?',
  'SKU EL-005-199_IC is listed twice: 9 or 4 compartments? Material: "Sheesham Wood" (MATERIAL) or "Sheesham Beach Wood and Mango Wood" (FEATURES)? The two listings carry different tags (Pyrography, Luxury, Best Sellers on one; out-of-stock, New Year 2025 on the other): merge them?',
  'Email sign-up: what the emails carry, and the consent wording (the live form promises offers and giveaways; no WhatsApp sign-up exists).',
  'Any spice-box combo or bundle to offer?',
  'Photos of the co-founders, Kaushal and Dhruv, if wanted.',
  'Bulk discount on orders of ₹25,000 or more: 33% (Bulk Orders page) or 38% (Corporate Gifting page)?',
  'EL-005-2147 (\'Golden Flower\'): 9 partitions (title) or 7 containers (note)? Spoon included?',
  'EL-005-153: 9 containers (note, package) or four (description)?',
];

/** Per-page <title> and description (CRO-SPEC S8). Written into each page's HTML by the page module's head(). */
export const meta = {
  home: {
    title: 'ExclusiveLane | Handcrafted Indian homeware: spice boxes, lamps, Warli decor',
    description: 'Handcrafted In India. Founded in 2012, with a vision to promote crafts globally & help small artisans earn a living. Spice boxes, lamps, Warli decor and dinner sets. Free shipping in India on prepaid orders.',
  },
  collection: {
    title: 'Spice Boxes (Masala Dabba) in Sheesham, Brass & Steel | ExclusiveLane',
    description: 'Add rich vibes of traditional flavours to your cooking space and make your spice storage organized and aesthetic. 20 spice boxes from ₹999. Free shipping in India on prepaid orders.',
  },
  product: {
    title: 'Spice Box With Spoon In Sheesham Wood | ExclusiveLane',
    description: 'Made in Sheesham Wood & the top is covered with glass for a see through effect. 9 compartments and a spoon. ₹999, free shipping in India on prepaid orders, COD shipping flat ₹49.',
  },
};

/* =====================================================================================================
   HOME copy that is the brand's own, verbatim (each with its content file). Render-time only (section render()).
   ===================================================================================================== */
/** Store reviews (pages__reviews.md, "Let customers speak for us from 1342 reviews"): store proof only, never on a product.
 *  Each text is the opening of that review, cut at a sentence end (the cut is marked with …). */
export const storeReviews = {
  lead: { name: 'Gauri Bansal', text: "everyone i've gifted this to has asked where it's from lol. Packaging was sturdy and nothing arrived broken.", cut: true },
  more: [
    { name: 'emma', title: 'Lovely gift idea', text: "Bought this for my sister's new home and she absolutely loved it", cut: false },
    { name: 'Shankar Shome', title: 'Great service and excellent product', text: 'My first order got lost by the courier company. I reached out to the exclusive lane team and they were extremely prompt and helpful.', cut: true },
  ],
  count: 'from 1342 reviews',
};

/** Spice-box collection line (collections.json spice-boxes, cut at the clause as DESIGN-DIRECTION §5 allows). */
export const kitchenLine = 'Add rich vibes of traditional flavours to your cooking space and make your spice storage organized and aesthetic.';

/** Gifting facts (DESIGN-DIRECTION §5 Home #10): short forms of the pages' own lines, money in ₹. */
export const gifting = {
  wrap: 'Add gift wrapping in your bag.', // home.md, the live cart drawer: "Gift Wrapping … Rs. 30.00 Select checkbox for Gift wrapping" (price: brand.giftWrap)
  cards: 'For gift cards please email us at care@exclusivelane.com', // pages__gift-cards.md, verbatim
  bulk: 'Minimum cart value of ₹25,000 for the wholesale discount.', // pages__b2borders.md "you need to have a minimum cart value of Rs.25000 for the wholesale discount to be applicable"
  // NOT quoted: the discount itself. pages__b2borders.md says "a flat discount of 33% on purchase of Rs.25000 or more";
  // pages__corporate-gifting.md says "an order of above Rs. 25,000 … discount of 38% on the entire order". Client question 21.
  gst: 'GST Tax invoice on your registered GST number and company name.', // pages__b2borders.md "we will provide you with a GST Tax invoice on your registered GST number and company name"
};

/** Home FAQ (DESIGN-DIRECTION §5 Home #12): six questions; every answer line is verbatim with its file. `q` is the
 *  page's own question where it has one. `ask`: the one fact the site cannot state (a visible placeholder). */
export const homeFaq = [
  { q: 'Is your order eligible for free shipping?', // pages__shipping-returns.md
    a: ['India: All prepaid orders qualify for free shipping. You can choose the online payment option to avoid the ₹49 charge on Cash on Delivery.'] },
  { q: 'What payment options are available for me?', // pages__faqs.md
    a: ['INDIA: Cash On Delivery, Credit & Debit Cards, Net Banking.', // pages__faqs.md
      'For Cash on Delivery, shipping charge is Flat ₹49.', // pages__faqs.md
      'We accept all major debit & credit cards (including Mastercard, Visa & American Express) , UPI and also provide Net Banking options across major banks.'] }, // pages__shipping-returns.md
  { q: 'What if I want to return/exchange the product?', // pages__faqs.md (question); policies__refund-policy.md + pages__shipping-returns.md (answers)
    a: ['You can place a return request if: The Product you received is damaged. The Product you received is not what you have ordered for. The product you received is different from the image.',
      'If you wish to return the product, please inform us and we will arrange for a reverse pickup from your location.'] },
  { q: 'How much time will it take for my product to get delivered?', // pages__faqs.md (question); the two pages disagree on the days (3–5 vs 7–10)
    ask: 'delivery',
    a: ['We deliver your orders through our registered courier partners such as Bluedart, ATS, FedEx, DHL etc.', // pages__shipping-returns.md
      'Once your order has been shipped, we will send you an email that includes the tracking ID, tracking link, and the name of our courier partner.'] }, // pages__shipping-returns.md
  { q: 'Is there a minimum order limit for bulk orders? Can I get a GST Invoice?', // pages__b2borders.md (two questions, joined)
    a: ['Yes, you need to have a minimum cart value of ₹25,000 for the wholesale discount to be applicable.',
      'Yes, we will provide you with a GST Tax invoice on your registered GST number and company name'] },
  { q: 'Why does each piece look a little different?', // our question; pages__shipping-returns.md + product descriptions (answers)
    a: ['Please note that our products are handcrafted by traditional craftsmen in rural India, resulting in unique products that may have slight differences from each other.',
      'As this product is handcrafted there might be a slight color or design variation, which is natural and hence makes the product unique.'] },
];
