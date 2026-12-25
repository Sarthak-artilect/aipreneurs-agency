// Brand facts used by shared sections, verbatim from clients/mishmashnaturals/source (the file is named on each entry).
// Anything not in source/ stays a needsInput() placeholder. DOM-free (prerendered).
// Never in this file (OWNER-BRIEF §2, DESIGN-DIRECTION §6): ₹599 as the gift value; "free shipping above ₹499"; a store-
// wide rating or review count; a Shark Tank season, episode or deal; "India's first" as a headline; any medical promise.
import { img, needsInput, formatPrice } from './data.js';

/** The free-gift offer as the bar and every product page state it: "Free Gift worth ₹699 on purchase above ₹1499"
 *  (content/products__natural-radiance-ritual-complete-kids-face-care-combo.md, products__personalized-pouch.md and the
 *  other product pages; the live bar: "Get Free Gift worth ₹699 free on all orders above ₹1499", audit S-1). The ₹599
 *  value on the live banners is never shown (A1). Which gift, and whether it stacks: client (open question 1). */
export const gift = {
  value: 699,
  threshold: 1499,
  verbatim: 'Free Gift worth ₹699 on purchase above ₹1499',
  termsLabel: 'gift terms',
};

export const brand = {
  name: 'Mishmash Naturals',
  // source/assets/originals/brand/logo-1.svg, copied as is (cutouts/README.md). Never redrawn or recoloured (§2 "Logo").
  logo: { file: 'brand/logo-1.svg', width: 134, height: 50 },
  favicon: 'brand/favicon-1.svg',
  // Announcement bar (S1): one static line. Gift: the product pages' offer (above); shipping: the policy's "Free shipping
  // and Free delivery on all orders within India" (content/policies__shipping-policy.md). Short form, §5 Shell.
  announcement: `Free gift worth ${formatPrice(gift.value)} on orders above ${formatPrice(gift.threshold)}* · Free shipping within India`,
  // Contact (S5): the footer of every live page, e.g. content/collections__b1g1.md: "Customer care Monday to Saturday,
  // 10 am to 6 pm customercare@mishmashnaturals.com +91 8602060608" (plain text on the live site; tappable here, A5).
  contact: {
    phone: '+91 8602060608',
    tel: 'tel:+918602060608',
    email: 'customercare@mishmashnaturals.com',
    mailto: 'mailto:customercare@mishmashnaturals.com',
    hours: 'Monday to Saturday, 10 am to 6 pm',
    hoursShort: 'Mon–Sat 10–6',
  },
  // Social (source/navigation.json footer)
  social: [
    { label: 'Instagram', handle: '@mishmash_naturals', href: 'https://www.instagram.com/mishmash_naturals/' },
    { label: 'Facebook', handle: 'Mishmash Naturals', href: 'https://www.facebook.com/people/Mishmash-Naturals/61558591453769/' },
    { label: 'YouTube', handle: '@mishmash_naturals', href: 'https://www.youtube.com/@mishmash_naturals' },
  ],
  // Marketer line, verbatim from every product page ("Marketer: Mishmash Naturals Technologies Pvt Ltd, 39/549/2, Sadar
  // Bazar, Raipur, Chhattisgarh 492001", e.g. products__natural-radiance-ritual-complete-kids-face-care-combo.md)
  marketer: 'Mishmash Naturals Technologies Pvt Ltd, 39/549/2, Sadar Bazar, Raipur, Chhattisgarh 492001',
  // "As Seen on Shark Tank India" (the live bar, banners and product photos; content/home.md). Season, episode and deal:
  // client (A3, open question 15).
  sharkTank: 'As Seen on Shark Tank India',
  // Ages (missing.md note 4): home and collection headers say 3–14 (content/home.md "kids aged 3–14"); the product page
  // says "Made for Kids 3–12 yrs" (every product page). Never both in one view; never on cards.
  ageBrand: '3–14',
  ageProduct: 'Made for Kids 3–12 yrs',
  // "Join 5,000+ Moms who chose gentle care for their kids" (content/home.md), once per page at most.
  moms: 'Join 5,000+ Moms who chose gentle care for their kids',
  // The pouch's call-back note, verbatim: "Name for personalization *Our team will call you for name confirmation"
  // (content/products__personalized-pouch.md, products__mishmash-playsafe-makeup-combo-copy.md)
  nameNote: '*Our team will call you for name confirmation',
  // Trust strip (H2, C5, P10): four stickers, each a short form of a policy or FAQ sentence (§5 Home 2). Payment: client.
  trust: [
    { text: 'Free shipping within India', source: 'policies__shipping-policy.md: "Free shipping and Free delivery on all orders within India"' },
    { text: 'Usually dispatched in 1–2 business days', source: 'policies__shipping-policy.md: "We usually dispatch the orders within 1-2 business days."' },
    { text: 'AYUSH-approved formulas', wide: true, source: 'product FAQ: "our formulations are AYUSH approved, and the manufacturing facility is certified by the Department of AYUSH"; tile "AYUSH-approved formulas, made with plant-derived ingredients."' },
    // The product pages' own short form ("Return Policy: Non-returnable unless damaged on delivery") + the exchange rule
    // (policies__shipping-policy.md). Never implies that an unopened kit can be returned (fact check, fix round 1).
    { text: 'Non-returnable unless damaged on delivery · exchange if damaged or expired, reported within 48\u00a0hrs', wide: true, source: 'product pages: "Return Policy: Non-returnable unless damaged on delivery"; policies__shipping-policy.md: exchange "only in case the product(s) received by the buyer are in damaged or expired condition … within 48 hrs of receipt"' },
  ],
  // The bag's policy line (S3) = the product page's policy line under the button (P10), §5 Shell: free shipping (policy);
  // "We usually dispatch the orders within 1-2 business days"; the product pages' own returns short form "Non-returnable
  // unless damaged on delivery"; exchange if damaged or expired, reported within 48 hrs of receipt (shipping policy).
  bagNote: 'Free shipping · Usually dispatched in 1–2 business days · Non-returnable unless damaged on delivery · exchange if damaged or expired, reported within 48\u00a0hrs',
  // The product pages' returns short form + the shipping policy's own returns sentence (Our promises sheet, home FAQ).
  returnsShort: 'Non-returnable unless damaged on delivery · exchange if damaged or expired, reported within 48 hrs',
  returnsPolicy: 'Mishmash Naturals does not entertain returns after the order is successfully placed and payment is made by the buyer.',
  // Payment methods: none stated on any page (A4; CRO-SPEC §1). No marks until the client confirms.
  payment: null,
  paymentLabel: 'payment methods',
  // WhatsApp: no number anywhere on the live site (A5). The link appears only once the client gives one.
  whatsapp: null,
  whatsappLabel: 'WhatsApp number',
};

/** "Our promises" sheet (the announcement bar opens it): each line verbatim from the policy pages, with its page. */
export const promises = [
  { title: 'Free shipping', text: 'Free shipping and Free delivery on all orders within India', source: 'policies__shipping-policy.md' },
  { title: 'Dispatch', text: 'We usually dispatch the orders within 1-2 business days.', source: 'policies__shipping-policy.md' },
  { title: 'Delivery', text: 'Most orders are delivered within 5-7 working days across most locations in India but it can take up to 10 days for remote locations.', source: 'policies__shipping-policy.md' },
  { title: 'Returns', text: 'Non-returnable unless damaged on delivery · exchange if damaged or expired, reported within 48 hrs. Mishmash Naturals does not entertain returns after the order is successfully placed and payment is made by the buyer.', source: 'product pages ("Return Policy: Non-returnable unless damaged on delivery"); policies__shipping-policy.md ("does not entertain returns after the order is successfully placed and payment is made by the buyer")' },
  { title: 'Exchange', text: 'Exchange requests will been entertained only in case the product(s) received by the buyer are in damaged or expired condition. The buyer has to inform the seller of his / her intention to exchange the broken products within 48 hrs of receipt of the goods at his / her shipping address.', source: 'policies__shipping-policy.md' },
  { title: 'Free gift', text: `${gift.verbatim}.`, source: 'product pages', terms: true },
];

/** Store policies quoted on the product page and in the footer, verbatim, with their page. */
export const policies = {
  shipping: {
    summary: 'Free shipping and Free delivery on all orders within India',
    lines: [
      'We usually dispatch the orders within 1-2 business days.',
      'Most orders are delivered within 5-7 working days across most locations in India but it can take up to 10 days for remote locations.',
    ],
    source: 'content/policies__shipping-policy.md',
  },
  returns: {
    summary: 'Return Policy: Non-returnable unless damaged on delivery', // product pages' own short form
    lines: [
      'Once a customer receives a makeup product from us and opens the package, the product becomes non-returnable.',
      'Exchange requests will been entertained only in case the product(s) received by the buyer are in damaged or expired condition.',
      'The buyer has to inform the seller of his / her intention to exchange the broken products within 48 hrs of receipt of the goods at his / her shipping address.',
      'You cannot cancel the order and demand refund once the order is successfully placed and processed by the payment gateway.',
    ],
    source: 'content/policies__shipping-policy.md, content/policies__refund-policy.md',
  },
  care: { summary: 'Caution: For external use only. Patch test before use.', lines: [], source: 'product pages (Product Info & Care Instructions)' },
};

/** Pages that stay on mishmashnaturals.com: opened in a new tab and marked ↗ (S10). Paths from source/navigation.json
 *  and source/pages.json. */
export const livePages = {
  about: { label: 'About', path: '/pages/about-us' },
  blog: { label: 'Blog', path: '/pages/blog' },
  events: { label: 'Events', path: '/pages/previous-events' },
  shipping: { label: 'Shipping', path: '/policies/shipping-policy' },
  refund: { label: 'Refund', path: '/policies/refund-policy' },
  privacy: { label: 'Privacy', path: '/policies/privacy-policy' },
  terms: { label: 'Terms', path: '/policies/terms-of-service' },
};

/** Open client questions (DESIGN-DIRECTION §6; CRO-SPEC §2; source/missing.md), short form for the footer block.
 *  The pages carry at most one short placeholder line per component; the full list lives here. */
export const openQuestions = [
  'The banners and the bar show different gift values: which is current, and what are the terms (which gift; does it stack with kit discounts)?',
  'Free shipping: on all orders, or only above a minimum (offer pages)?',
  'Payment methods: UPI, cards, net banking, wallets, Simpl, COD and any fee.',
  'WhatsApp number and hours.',
  'Review counts: the Natural Radiance and pouch-set pages each show two different review counts, and the pouch page shows two different review counts too: which are current? A reviews export with photos.',
  'May we show the six “mother says” quotes with first names, as on the live site?',
  'Age: product pages and brand copy give different ranges: which goes where?',
  'Remove the product-photo badge that conflicts with the ingredient lists?',
  'Single-product pages and kit pages list different ingredients for the same pieces, the Complete Beauty Kit photo labels a Rose Lip Balm while its contents line names Cute Lips Beetroot and Coral lip balms, and some body-care photos print ingredient call-outs and claims that their product pages do not list: which is right?',
  'Travel Kit: its photo shows a small pouch, but its contents line lists three 30 ml bottles only. Is a pouch included?',
  'Natural Radiance contents: the second gloss’s name; 12 ml each or in total; shade names.',
  'Are the pieces in Natural Radiance and the pouch set the same (their lip balm ingredient lists differ)? Natural Radiance’s staged photo also labels its balm “Beetroot & Coral Lip Balm”, as do the “What’s included” photos of Sunshine Glow and Sunshine Glow with Pouch (“Beetroot & Coral Red Lip Balm”), while their pages say “Coral Red Lip Balm”.',
  'Personalisation: name length, characters, fonts offered; can the name be entered online instead of by call?',
  'Gallery tiles 5, 6 and 20–24 of Natural Radiance: confirm their claims or drop them.',
  'Founder photo (Kanika, optionally with Mishka) and permission; expert photos.',
  'Expert credentials: one line each for Dr. Era Singh and Dr. Umesh Aggarwal.',
  'Shark Tank: season, episode and deal (until then “As Seen on Shark Tank India” only).',
  '“Bestseller”: a sales-ranked list, or the Best Sellers collection as the source?',
  'Offer SKUs: may they be hidden from browsing; the Buy 1 Get 1 terms and dates; does Buy 1 Get 1 apply to the regular product SKUs (the offer page lists 13 offer copies)? Is the festive sale over?',
  'Email capture: the offer (if any) and the consent wording.',
  'Pincode serviceability (a GoKwik API) for the delivery check.',
  'May we cut out the pouch and the five pieces from your product photos and paint out the “Your Kid’s Name” placeholder for a live name?',
  // product pages, fix round 1
  'Please share the AYUSH approval/certificate image to show on product pages (the photo beside “We are Ayush Certified” is an organic-material declaration that names GMP and NPOP / EU / NOP standards).',
  'Body-care pages say “100% Gentle. 100% Kid-Safe.”, “tear-free” and “without causing irritation”: may these stay, and on what basis?',
  'Kids Magical Makeup Combo: its Storage line says “Keep pouch clean”, but its contents list no pouch. Is a pouch included?',
  'Kids Shampoo for Scalp Protection: “Net Quantity: 100–150 ml”. Which volume ships at ₹299?',
];

export { img, needsInput };
