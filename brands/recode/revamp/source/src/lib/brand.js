// Brand facts used by shared sections, verbatim from source/content (the source file is noted on each entry).
// Anything not in source/ stays null or a needsInput() placeholder. Shopify port: settings_schema.json + shop policies.
import { img, needsInput } from './data.js';

const WA_NUMBER = '919877816471'; // "Whatsapp (Chat Only) : +91 98778 16471" (pages__contact-us.md)

export const brand = {
  name: 'Recode Studios',
  legalName: 'Recode Studios Limited (Formerly Known As Recode Studios Private Limited)', // pages__contact-us.md
  // The real black brush wordmark (source/assets/web/brand/logo-1.webp, 400 x 146). Never redrawn, never tinted.
  logo: { src: img('logo-1.webp'), width: 400, height: 146, alt: 'Recode Studios' },
  monogram: { src: img('favicon-1.webp'), width: 289, height: 301 }, // favicon + bag empty state

  // Offer line (owner decision 2: the shipping policy rule, pages__shipping-policy.md:
  // "Free Shipping : on all prepaid orders above ₹ 499.00 Free Shipping : on all orders above ₹ 1000.00 or above")
  announcement: 'Free shipping on prepaid orders above ₹499 · all orders above ₹1,000',
  cod: 'COD available; may not be offered on some pin codes', // short form of "COD service may not be available for certain pin codes." (pages__shipping-policy.md)
  freeShipping: { prepaid: 499, all: 1000 }, // pages__shipping-policy.md (bag meter marks)

  // Voice, verbatim (pages__about-us.md, home.md)
  voice: {
    tagline: 'Affordable Luxury',
    recode: "It's time to Recode your glam game with Recode Studios !",
    indian: 'We are proudly Indian ❤️',
    decade: 'a decade of experience in designing, producing, and managing cosmetic products globally',
    partners: 'Our partnerships with top manufacturers in Germany, Taiwan, and Thailand ensure that our products exceed excellence.',
    mood: 'A range of beauty products that suits your mood', // home.md "Why shop with Recode"
  },
  story: "Welcome to Recode Studios, where Affordable Luxury meets exceptional beauty. We're a team of seasoned cosmetic experts passionate about driving excellence in the beauty and personal care industry.", // pages__about-us.md

  contact: {
    email: 'support@recodestudios.com',
    collabs: 'collabs@recodestudios.com',
    tollFree: '1800 419 4959',
    tollFreeHref: 'tel:18004194959',
    whatsapp: '+91 98778 16471',
    hours: 'Monday to Friday 10:00AM to 05:00PM',
    address: 'R-89 Phase V, Focal Point, Ludhiana-141010',
    cin: 'U74999PB2021PLC053619',
    gst: '03AALCR0656F1ZK',
    source: 'content/pages__contact-us.md',
  },
  // WhatsApp is chat only (contact page). Prefilled message is ours; the number is theirs.
  whatsapp: `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent('Hi Recode, I have a question about an order or a shade.')}`,
  trackOrder: 'https://shop-recodestudios.clickpost.ai/', // navigation.json "Track Your Order"
  instagram: null, // no social links in source/ (crawl found none): footer shows needsInput
  payment: 'Pay with Multiple Payment Options · COD available; may not be offered on some pin codes', // home.md "Flexible Payment" + shipping policy

  // Fraud notice, verbatim (home.md). Owner decision 3: footer only, never the first screen.
  fraud: 'Please be careful of fraudulent calls , SMSes and WhatsApp ! - Recode will never call you with offers pertaining to free gifts or prizes or ask for payments through links.',

  // Judge.me total in the crawled home text (home.md "6422"); stars are not in source/.
  reviews: { count: 6422, rating: null, source: 'content/home.md (Judge.me widget, live in production)' },

  // Trust strip (3–4 short forms of verbatim policy lines), used under the home hero, collection chips and PDP button.
  trust: [
    { key: 'ship', text: 'Free shipping on prepaid orders above ₹499 · all orders above ₹1,000', source: 'pages__shipping-policy.md' },
    // `short`: the phone form under the collection chips (the offer bar above already carries the shipping rule).
    { key: 'cod', text: 'COD available; may not be offered on some pin codes', short: 'COD: not all pin codes', source: 'pages__shipping-policy.md ("COD service may not be available for certain pin codes.")' },
    { key: 'time', text: 'Delivered in 3 to 20 days across India', short: '3–20 days', source: 'pages__shipping-policy.md ("it takes 3 to 20 days to deliver your products")' },
    { key: 'returns', text: 'Returns only for damaged, defective, expired or wrong items, unused and sealed in original packaging; raise within 2 days of delivery with an unboxing video', short: 'Returns: damaged/wrong items', source: 'policies__refund-policy.md ("Such products can only be returned in their original packaging, in an unused and sealed condition." · "it is requested to make video while unboxing for any claims")' },
  ],
  // One-chip trust line under the home hero (proof strip). The four full policy cells live in the service band.
  trustChip: 'Free shipping on prepaid orders above ₹499 · COD: not all pin codes',
  // The one policy line in the bag above Checkout (final-sale rule included), short form of policies__refund-policy.md.
  bagNote: 'No returns once delivered, except damaged, defective, expired or incorrect items: please make a video while unboxing. We will not exchange opened or used products.',
  // The product page's line under Add to bag (DESIGN-DIRECTION §5 product row 2, made strictly verbatim-safe).
  policyLine: 'COD available; may not be offered on some pin codes · Returns only for damaged, defective, expired or wrong items, with an unboxing video · No exchange on opened or used products',

  // Kiosks (pages__kiosk-locations.md lists 7; the direction's "14" is not supported by source/).
  kiosks: [
    'Pacific Mall Dehradun', 'Omaxe Mall, Chandni Chowk, Delhi', 'Pacific Mall Subhash Nagar', 'Pacific Mall Faridabad',
    'Omaxe Mall, Greater Noida', 'Mohali Walk', 'Avani Riverside Mall Howrah',
  ],

  // Press row seen in audit/before/home-desktop.png (audit H-9). Logo files are not in source/.
  // Hand note with the screenshot citation: source/missing.md "Press row (seen, not crawled)". Shown with a tag.
  press: ['Business Insider', 'Shark Tank India', 'CNBC Awaaz', 'Financial Express', 'ETRetail'],
};

/** Store policies quoted on the product page and the service band. Every line verbatim, with its source page. */
export const policies = {
  shipping: {
    summary: 'Free shipping on prepaid orders above ₹499 · all orders above ₹1,000',
    lines: [
      'For delivery within India we use a ground based courier service, as liquid products cannot be sent by air.',
      'it takes 3 to 20 days to deliver your products depending upon services of third party courier company we use.',
      'COD service may not be available for certain pin codes.',
      'We do not currently ship internationally.',
      'Free Shipping : on all prepaid orders above ₹ 499.00',
      'Free Shipping : on all orders above ₹ 1000.00 or above',
    ],
    source: 'content/pages__shipping-policy.md',
  },
  returns: {
    summary: 'Returns only for damaged, defective, expired or wrong items',
    lines: [
      'Orders Placed can only cancelled before shipment and there is no refund and return is available once order is delivered.',
      'Products can only be eligible for returns if the products received by the customer are deemed to have been received in a damaged / defective state or are expired or an incorrect product has been delivered.',
      'Such products can only be returned in their original packaging, in an unused and sealed condition.',
      'it is requested to make video while unboxing for any claims.',
      'We will not exchange opened or used products.',
      'Opened or used products will not be accepted as returns and you requested to raise complaint within 2 days of delivery.',
      'Refund will be issued in 8-10 working days & Shipping costs will not be refunded.',
    ],
    source: 'content/policies__refund-policy.md',
  },
  care: { summary: null, lines: [], source: null }, // no care/usage page in source/
};

/** Open questions for the brand: shown once, in the footer block (never as inline furniture). */
export const openQuestions = [
  'Star ratings per product and overall (Judge.me), and permission to show them.',
  'Velvet Vibes per shade: finish, undertone, ingredients, wear time, how to apply; confirm the photo-to-weekday mapping.',
  'Press logo files, and confirm the Shark Tank India context (if not confirmed, the hero credential line comes out).',
  'Is the age gate legally required?',
  'Home headline "We make affordable luxury colour for every day of your week." (and the page title) is our proposal: sign it off at the pitch, or send your own line. If not signed off, it falls back to your verbatim line "Affordable Luxury. It\'s time to Recode your glam game."',
  '"The Moods" is our proposed name for Velvet Vibes 01–08: keep it or replace it.',
  'Lipsticks page filters use words from your product titles only (Lipstick, Crayon, Liquid, Lip gloss, Liner, Sets; Matte, Glossy): confirm or send your own product tags, and confirm the finish per product. Filed under Matte from their titles: "Made in Germany Matte Lip Liner Smacker", "10 Silky Matte Mini Liquid Lipsticks", "5 Silky Matte Mini Liquid Lipsticks" and "Silky Matte 2.0 Mini Liquid Lipsticks".',
  'How many distinct shades are in each pack: Silky Matte × 10, Silky Matte × 5, Silky Matte 2.0 × 10, Clay Matte × 10 and Clay Matte 2.0 × 10? The cards show only the colours sampled from your swatch photos until you confirm.',
  'Lipsticks page: the ribbon payoff line "Every lipstick, swiped." is our proposal: sign it off or send your own.',
  'Lifestyle or model photos with Velvet Vibes on lips.',
  'Instagram and other social handles.',
  'Unpublish or redirect the "-copy" duplicate products (the home Bestsellers card for Set & Forget Translucent Setting Powder 01 links to the only listing, …-12-g-copy; we swap the link once you set a canonical handle). Also check handle vs title sizes: "Silky Matte 2.0 Mini Liquid Lipsticks" (handle …-2-ml-2mlx-10) is titled 1.25 ML × 10; the preview shows the title\'s 1.25 ML × 10 and "≈ ₹42 each".',
  'Free shipping "above ₹499": does an order of exactly ₹499 ship free? The bag meter treats ₹499 as not yet above.',
];

export const NEEDS = { instagram: () => needsInput('Instagram handle') };

export { img };
