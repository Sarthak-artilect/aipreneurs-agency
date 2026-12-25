// Brand facts used by shared sections, verbatim from source/ (the source file is noted on each entry).
// Anything not in source/ stays a needsInput() placeholder. Brand claims are the brand's own words and are shown
// as such (quoted), never restated as independent facts (DESIGN-DIRECTION §6).
// Shopify port: settings_schema.json (contact, social) + shop policies; quotes become section settings.
import { img, needsInput, linkAttrs } from './data.js';
import { styleCount } from './curation.js';

export const brand = {
  name: 'Underneat',
  // Verbatim policy line, source/content/pages__shipping-policy.md (no trailing full stop in the bar). Replaces the
  // live bar's "Loved by 1 Million+ Happy Customers", an unverified customer count (fact-check M3).
  announcement: 'Free shipping on all orders above ₹999',
  // source/assets/web/brand/logo-1.webp — used as is, never recoloured; on evening surfaces it sits on a cream pill
  logo: { src: img('logo-1.webp'), width: 2000, height: 286, alt: 'Underneat' },
  favicon: img('favicon-1.webp'),
  // source/assets/web/brand/home-image-6.webp (swirl) and home-image-7.webp ("Under Club" lock-up)
  swirl: { file: 'home-image-6.webp', src: img('home-image-6.webp'), width: 2000, height: 917 },
  underClub: { file: 'home-image-7.webp', src: img('home-image-7.webp'), width: 921, height: 168, alt: 'Under Club' },

  // source/content/pages__contact-us.md
  contact: {
    whatsapp: '+91 7428 626 444',
    whatsappHref: 'https://wa.me/7428626444', // source/pages.json footer_nav "WhatsApp"
    email: 'customercare@underneat.in',
    address: 'Plot No 17 & 18, Sector 20, Udyog Vihar, Phase-1, Gurugram, Haryana 122016',
    // source/content/pages__shipping-policy.md gives a different number for shipping questions
    shippingPhone: '+91 81788 74632',
  },

  // source/pages.json footer_nav
  social: [
    { label: 'Instagram', href: 'https://www.instagram.com/underneat.in' },
    { label: 'YouTube', href: 'https://www.youtube.com/@underneat_in' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/underneat-in/' },
  ],

  // source/content/pages__about-us.md (verbatim, curly quotes as published)
  intro: 'We make shapewear and intimate essentials for Indian women who don’t want to choose between function and feeling.',
  promise: 'Our pieces are not designed to “fix” you but to flow with you. We don’t sell control.',
  hinge: 'From outfit-friendly designs to sweat-proof perforation, we’re thinking of your 9 AM commute and your 9 PM plan',
  // Day-to-night band statement (home), so the hero H1 clause is not repeated there.
  everyBody: 'Every size, shade, and silhouette is created with Indian women in mind.',
  why: 'Because shapewear shouldn’t make you feel smaller. It should make you feel ready.',
  // source/content/home.md
  climate: 'They hold up through a full day in Indian heat and humidity.',
  fitLine: 'Fits are tested against Indian body proportions, and sizing runs from XS to plus size',
  // Full sentence (home hero subline), no trimming.
  fitSentence: 'Fits are tested against Indian body proportions, and sizing runs from XS to plus size across multiple cup sizes, with a detailed online fit guide to help you land on the right size.',
  needLine: 'Looking for something specific? We\'re here for you',
  // source/content/collections__shapewear.md
  airflow: 'Airflow+ keeps you cool, fresh, and comfortable from morning to evening.',
  airflowComposition: needsInput('Airflow+ composition'),

  // source/content/home.md "Why People Choose": the brand's own claims, shown as quotes
  claims: ['24/7 Support', 'Same-day dispatch', 'Certified quality', 'Loved by 1 Million+ Happy Customers'],
  claimsLead: 'Quality built to last and comfort you can trust, that\'s the Underneat difference',

  // source/content/pages__our-founders.md
  founder: {
    name: 'Kusha Kapila',
    role: 'Co-founder', // the page is titled "OUR FOUNDERS" and lists Kusha Kapila and Vimarsh Razdan
    background: 'As a NIFT graduate in Fashion Design, Kusha Kapila has always believed that fashion should empower rather than restrict.',
    quote: 'Struggling to find shapewear that truly fit the Indian woman’s lifestyle, climate, and body diversity, she realized the gap in the market and set out to fill it.',
    vision: 'Her vision for UNDERNEAT is simple—to create functional and body-positive shapewear that feels as good as it looks.',
    // source/assets/web/brand/home-image-8.webp: identified by live-site filename Kusha_JPG.jpg
    // (source/assets/manifest.json), confirm with client.
    photo: { src: img('home-image-8.webp'), file: 'home-image-8.webp', width: 330, height: 440, alt: 'Kusha Kapila, co-founder' },
    live: '/pages/our-founders',
    picks: '/collections/kusha-s-top-picks',
  },
  cofounder: {
    name: 'Vimarsh Razdan',
    background: 'A graduate of IIM Kolkata and NIFT New Delhi',
    intro: 'With an extensive background in fashion, manufacturing, and global retail, Vimarsh Razdan brings strategic leadership and innovation to UNDERNEAT.',
  },
  story: 'Our pieces are not designed to “fix” you but to flow with you. We don’t sell control.',
};

/** Store policies. Every line verbatim, with its source page. PDP wording that conflicts is NOT used (§6, P-C2). */
export const policies = {
  shipping: {
    source: 'source/content/pages__shipping-policy.md',
    live: '/pages/shipping-policy',
    summary: 'Free shipping on all orders above ₹999.',
    lines: [
      'Due to high demand, orders are typically delivered within 7–8 business days from the date of dispatch.',
      'Dispatch timelines may vary during high-volume periods, sale events, or holidays.',
      'We currently ship Pan-India (T&C apply).',
      'Free shipping on all orders above ₹999.',
      'A standard shipping fee of ₹100 is applied on orders below ₹999.',
      'COD is available for eligible orders as per pin-code serviceability.',
      'COD may not be available during specific promotional periods or in certain locations.',
    ],
    cod: 'COD is available for eligible orders as per pin-code serviceability.',
  },
  returns: {
    source: 'source/content/pages__returns-and-exchanges.md',
    live: '/pages/returns-and-exchanges',
    summary: 'We offer a no-questions-asked return/exchange on Bras, Saree Shapewear, Bodycon Dress ONLY',
    eligible: ['Bras', 'Saree Shapewear', 'Bodycon Dress'],
    conditions: [
      'The item is unused, unwashed, and in its original packaging',
      'All tags and labels are intact',
      'The return request is raised within 7 days of delivery',
    ],
    shipping: 'Please note: applicable shipping charges (if any) may be deducted from your refund.',
    nonReturnableLead: 'Due to hygiene and safety reasons, the following products cannot be returned or exchanged:',
    nonReturnable: ['All Shapewears', 'Bodysuits & brief bodysuits', 'Underwears/ shorts', 'Accessories'],
    defective: 'If any of these items are delivered defective or damaged, please reach out to us immediately, we’ll ensure it’s resolved on priority.',
    raise: 'https://underneat.in/apps/return_prime', // source/pages.json footer_nav "Raise Return/Exchange"
  },
  care: {
    source: 'source/content/products__strapless-butt-lifting-bodysuit.md (Care Guide)',
    summary: 'Care Guide',
    lines: ['Wash at 30*C with mild detergent', 'Do not bleach', 'Avoid tumble drying', 'No ironing needed', 'Handle gently to prevent snags'],
  },
};

/* ---------- Navigation (source/navigation.json header; counts = curation.styleCount, duplicates removed) ---------- */
// Menu rebuilt with real collection links only (DESIGN-DIRECTION §5 home row 2).
export const nav = {
  need: [
    { label: 'Bust', live: '/collections/bust', count: styleCount('bust') },
    { label: 'Tummy', live: '/collections/tummy', count: styleCount('tummy') },
    { label: 'Waist', live: '/collections/waist', count: styleCount('waist') },
    { label: 'Hip', live: '/collections/hip', count: styleCount('hip') },
    { label: 'Butt', live: '/collections/butt', count: styleCount('butt') },
  ],
  type: [
    { label: 'All Shapewear', live: '/collections/shapewear' },
    { label: 'Body Shaper', live: '/collections/bodysuit' },
    { label: 'Bras', live: '/collections/bra' },
    { label: 'Jelly Bra', live: '/collections/jelly-bra' },
    { label: 'Shaper Shorts', live: '/collections/shorts' },
    { label: 'Underwear', live: '/collections/underwear-shorts' },
    { label: 'Accessories', live: '/collections/accessories' },
    { label: 'Saree Shapewear', live: '/products/saree-shapewear' },
  ],
  more: [
    { label: 'Bestsellers', live: '/collections/bestsellers' },
    { label: 'Kusha’s Top Picks', live: '/collections/kusha-s-top-picks' },
    { label: 'New Arrivals', live: '/collections/new-arrival' },
  ],
  fit: { label: 'Find Your Fit', live: '/pages/find-your-fit' },
};

/* ---------- Footer (source/pages.json footer_nav, labels verbatim) ---------- */
export const footerNav = [
  { title: 'Customer service', links: [
    { label: 'Raise Return/Exchange', href: 'https://underneat.in/apps/return_prime' },
    { label: 'Size Guide', live: '/pages/size-guide' },
    { label: 'Track Order', href: 'https://underneat.shiprocket.co/' },
    { label: 'FAQ\'s', live: '/pages/faqs' },
    { label: 'Rewards', live: '/pages/rewards' },
    { label: 'Refer & Earn', live: '/pages/refer-earn' },
    { label: 'Contact Us', live: '/pages/contact-us' },
  ] },
  { title: 'Policies', links: [
    { label: 'Privacy Policy', live: '/pages/privacy-policy' },
    { label: 'Terms & Conditions', live: '/pages/terms-conditions' },
    { label: 'Shipping/Delivery', live: '/pages/shipping-policy' },
    { label: 'Returns & Exchange', live: '/pages/returns-and-exchanges' },
    { label: 'Equal Opportunities Policy', live: '/pages/equal-opportunities-policy' },
    { label: 'Payment Options Policy', live: '/pages/payment-options-policy' },
  ] },
  { title: 'Brand', links: [
    { label: 'The UnderClub Story', live: '/pages/about-us' },
    { label: 'Our Founders', live: '/pages/our-founders' },
  ] },
];

/** Link attributes for a nav/footer item: preview route if built, external href, else unbuilt placeholder. */
export function itemAttrs(item) {
  if (item.href) return `href="${item.href}" target="_blank" rel="noopener"`;
  return linkAttrs(item.live);
}

export { img };
