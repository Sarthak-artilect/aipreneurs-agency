// Brand facts used by shared sections, verbatim from source/ (the source file is noted on each entry).
// Anything not in source/ stays a needsInput() placeholder. Live-site typos are kept and flagged, never corrected.
// Shopify port: settings_schema.json (logo, social, contact) + shop.policies + linklists main-menu / footer.
import { LIVE_ORIGIN, img, needsInput, navigation } from './data.js';

const navHref = (label, list = navigation.footer) => list.find((l) => l.label === label)?.href || null;

export const brand = {
  name: 'Sarkar',
  wordmark: 'SARKAR',
  // source/assets/web/brand/logo-1.webp (2000 x 246, black on alpha). Invert on dark squares; never redraw.
  logo: { src: img('logo-1.webp'), width: 2000, height: 246, alt: 'Sarkar' },
  // "Sarkar by Bhuvan Bam": content/collections__shop-all.md (SEO block); "Sarkar Perfume By Bhuvan Bam": content/home.md title.
  byline: 'Sarkar by Bhuvan Bam',
  // Footer sign-off and the hero's landing line: content/home.md ("THE ONE & ONLY"), content/pages__know-sarkar.md.
  signoff: 'THE ONE & ONLY',
  // content/home.md
  lines: {
    built: 'Power isn\'t inherited. It’s built.',
    unisex: 'Unisex In Spirit. Absolute In Command.',
  },
  // THE IDENTITY, content/pages__know-sarkar.md, verbatim (words only; client to confirm use on home).
  identity: {
    title: 'THE IDENTITY',
    paragraphs: [
      'Sarkar is a premium, unisex fragrance house built on everyday authority. Four expressions, one signature, each a parfum at 25% oil concentration, made for ordinary days and the extraordinary people who live them.',
      'Anyone can raise their voice. Few can raise the standards. Sarkar is for the ones who set it.',
      'Built for you. The One & Only.',
    ],
    signature: '- BHUVAN BAM',
    after: 'Built for the aspirational leader. For those who understand that presence is a choice. Unisex in spirit and uncompromising in intent. SARKAR is for those who own the air they breathe.',
    source: 'content/pages__know-sarkar.md',
  },
  contact: {
    // content/pages__refund-policy.md, pages__cancellation-policy.md, navigation.json footer
    email: 'support@sarkar.store',
    // Footer link label + href, verbatim (navigation.json): "REACH US HERE" -> https://wa.me/9217175575
    whatsapp: { label: 'REACH US HERE', href: navHref('REACH US HERE') },
    // Customer Care, verbatim from the legal block on every product page ("For Feedback: Customer Care: +91 92177 55755",
    // content/products__*.md). The refund page's WhatsApp number differs (+91-92171 75575); kept in phonesSeen.
    phone: { label: '+91 92177 55755', href: 'tel:+919217755755' },
    phoneNeedsInput: needsInput('Support number'),
    phonesSeen: [
      { value: '+91-92171 75575', source: 'content/pages__refund-policy.md (On WhatsApp)' },
      { value: '+91 92177 55755', source: 'content/products__orion.md (Legal Information, Customer Care)' },
    ],
  },
  // navigation.json (header + footer), handle @houseofsarkar
  social: [
    { label: 'Instagram', href: navHref('Instagram') },
    { label: 'YouTube', href: navHref('YouTube') },
    { label: 'X', href: navHref('X') },
    { label: 'Facebook', href: navHref('Facebook') },
  ],
  trackOrder: { label: 'Track Order', href: navHref('Track Order', navigation.header) },
  // content/products__orion.md footer: "© 2026, All Rights Reserved by Brix Lifestyle Private Limited"
  copyright: '© 2026, All Rights Reserved by Brix Lifestyle Private Limited',
  story: null, // THE IDENTITY above is the brand story (missing.md hand note: know-sarkar is the About page)
};

/** Header menu (DESIGN-DIRECTION §5 home #2), labels and paths from navigation.json. `piece` marks the four parfums. */
export const mainMenu = [
  { label: 'Shop All', href: '/collections/shop-all' },
  { label: 'Throne', href: '/products/throne', piece: 'throne' },
  { label: 'Regal', href: '/products/regal', piece: 'regal' },
  { label: 'Noble', href: '/products/noble', piece: 'noble' },
  { label: 'Orion', href: '/products/orion', piece: 'orion' },
  { label: 'Legacy Gift Set', href: '/products/the-legacy-set-4-20ml' },
  { label: 'Know Sarkar', href: '/pages/know-sarkar' },
];

/** Footer menus: headings and items in the live order (content/products__orion.md footer, navigation.json). */
export const footerMenus = [
  { title: 'Fragrances', links: ['Throne', 'Noble', 'Regal', 'Orion', 'Legacy Gift Set'] },
  { title: 'Company', links: ['Know Sarkar'] },
  { title: 'Policy', links: ['Privacy Policy', 'Terms & Conditions', 'Orders & Shipping', 'Cancellation Policy', 'Refund Policy'] },
].map((m) => ({ ...m, links: m.links.map((label) => ({ label, href: navHref(label) })) }));

/** Store policies, every line verbatim with its source page. */
export const policies = {
  shipping: {
    source: 'content/pages__shipping-policy.md',
    summary: 'Dispatched within 24–36 working hours · Delivered in 5–7 working days, depending on the city',
    lines: [
      'Orders are processed and dispatched within 24-36 working hours of successful order confirmation.',
      'However, dispatch timelines may vary during product launches, promotional campaigns, festive periods or due to unforeseen operational circumstances.',
      'We partner with leading logistics providers to deliver across India.',
      'Depending on the city, your Sarkar order will reach your doorstep within 5–7 working days after order confirmation.',
    ],
  },
  returns: {
    source: 'content/pages__refund-policy.md',
    summary: 'We do not offer refunds; however, if the issue is genuine, a gift code of the same value will be provided to the customer.',
    claimWindow: 'Report within 48 hours of delivery.',
    lines: [
      'We do not offer refunds; however, if the issue is genuine, a gift code of the same value will be provided to the customer.',
      'We offer replacements or gift codes for orders that arrive damaged, defective, or incorrect. This includes leakage, breakage, or a wrong item being delivered.',
      'As a fragrance brand our products cannot be returned or resold once opened, items cannot be returned once delivered.',
      'We cover damaged, defective, or incorrect items. Report within 48 hours of delivery.',
      'What you need: Your order number An unboxing video showing the sealed package, opening and the issue Photos of the damaged packaging box with shipping label affixed and photos of damaged or wrong item.',
      'Once your claim is verified, we will either reship the replacement product or issue a gift code of equivalent value of your choice.',
      'We are not responsible for damage caused by neglect, improper use, or mishandling after the product has been delivered.',
    ],
    /** lines[4] split back into its three list items (the crawl flattened the <ul>; words verbatim). */
    needs: [
      'Your order number',
      'An unboxing video showing the sealed package, opening and the issue',
      'Photos of the damaged packaging box with shipping label affixed and photos of damaged or wrong item',
    ],
  },
  cancellation: {
    source: 'content/pages__cancellation-policy.md',
    summary: 'You may cancel your order only before it has been dispatched from our warehouse.',
    lines: [
      'You may cancel your order only before it has been dispatched from our warehouse. Once the product is shipped, the order cannot be cancelled.',
      'Once your request is verified, we will issue a gift code of equivalent value of your choice.',
    ],
  },
  // content/products__*.md "Legal Information" (Orion shown; the same block on all four parfums)
  legal: {
    source: 'content/products__orion.md',
    ingredients: 'INGREDIENTS: Alcohol Denat., Fragrance',
    bestBefore: 'Best before 3 years from the manufacturing date, specified on the pack.',
    origin: 'Country of origin: Made in India',
    marketedBy: 'Marketed and Distributed by: Brix Lifestyle Pvt. Ltd., Ground Floor, 241, Westend Marg, Saidulajab, New Delhi, Delhi- 110030, India',
  },
  care: { summary: null, lines: [], source: null },
};

/** Service bar lines (§5 home #1: condensed wording of the two policy pages; fact-check against the sources above). */
export const serviceLines = [
  // pages__shipping-policy.md: "...within 24-36 working hours of successful order confirmation. However, dispatch timelines
  // may vary during ... festive periods ..." The line links to the live Orders & Shipping page, where that caveat sits.
  { text: 'Usually dispatched within 24–36 working hours of order confirmation', href: `${LIVE_ORIGIN}/pages/shipping-policy`, title: 'Orders & Shipping: timelines may vary during launches, campaigns and festive periods' },
  'Delivered in 5–7 working days, depending on the city',
  'Damaged or wrong item? Report within 48 hours of delivery',
];

export { img };
