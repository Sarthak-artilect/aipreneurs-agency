// Data loader: every fact comes from clients/<slug>/source via the @source alias (bundled at build time).
// Sections import from here, never from @source directly, so the Liquid port has one mapping point.
import products from '@source/products.json';
import collections from '@source/collections.json';
import navigation from '@source/navigation.json';
import manifest from '@source/assets/manifest.json';
import lqipMap from './lqip.json';
import srcsetMap from './srcset.json';

export { products, collections, navigation };

export const LIVE_ORIGIN = 'https://kritikakhuranajewels.in';
export const NEEDS_INPUT = '[needs client input]';
/** Visible placeholder for a fact the client has not supplied. */
export const needsInput = (label = '') =>
  `<span class="needs-input">${label ? `[${escapeHtml(label)} — needs client input]` : NEEDS_INPUT}</span>`;

/* ---------- Paths (pages sit at different depths; <html data-root> holds the way back to the root) ---------- */
export const ROOT = (typeof document !== 'undefined' && document.documentElement.dataset.root) || './';
/** Public image path. Copy the file into preview/public/img/ with its original name. */
export const img = (file) => `${ROOT}img/${file}`;
/** Public video path (preview/public/video/). KK-001: web copies of the brand's own films from kritikakhuranajewels.in (2026-12-25). */
export const vid = (file) => `${ROOT}video/${file}`;

/** Collections with a page in this preview (vite.config.js builds the same list). */
export const BUILT_COLLECTIONS = ['luna', 'solaris'];
/**
 * Live-site paths that exist as pages in this preview. Anything else is "not in this preview".
 * Every product in products.json has its own page (vite.config.js generates products/<handle>/index.html).
 */
export const BUILT_ROUTES = {
  '/': '',
  ...Object.fromEntries(BUILT_COLLECTIONS.map((h) => [`/collections/${h}`, `collections/${h}/`])),
  ...Object.fromEntries(products.map((p) => [`/products/${p.handle}`, `products/${p.handle}/`])),
};
/** Preview href for a live-site path, or null if that page is not part of the preview. */
export function route(livePath) {
  const clean = livePath.replace(/\/$/, '') || '/';
  return clean in BUILT_ROUTES ? (ROOT + BUILT_ROUTES[clean] || './') : null;
}
/** True when a live-site path is a page of this preview. */
export const isBuilt = (livePath) => route(livePath) !== null;
/**
 * Attribute string for a link: real href if built, else the page on the live store (new tab), marked
 * data-unbuilt. base.css draws a small "↗" after marked text links (screen readers hear "on live store"),
 * so a visitor always sees which links leave the preview (CRO checklist 18: no dead ends, unbuilt links marked).
 */
export function linkAttrs(livePath) {
  const href = route(livePath);
  return href !== null ? `href="${href}"`
    : `href="${LIVE_ORIGIN}${escapeHtml(livePath)}" target="_blank" rel="noopener" data-unbuilt="${escapeHtml(livePath)}" title="Opens on the live store"`;
}
/** Inline marker for links whose text is set inside a block (cards): "↗" + hidden "on live store". */
export const liveMark = (cls = 'live-mark') =>
  `<span class="${cls}"><span aria-hidden="true">↗</span><span class="visually-hidden"> (on live store)</span></span>`;

/* ---------- Formatting ---------- */
const inr = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 });
/** 4350 -> "₹4,350" */
export const formatPrice = (n) => `₹${inr.format(n)}`;
export function priceLabel(p) {
  return p.price_min === p.price_max ? formatPrice(p.price_min) : `${formatPrice(p.price_min)} – ${formatPrice(p.price_max)}`;
}
export function escapeHtml(s = '') {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
/**
 * Escaped display text with optical kerning for Bodoni's loose capital pairs (We, Va, Ye, Te...):
 * the capital gets a small negative right margin (.kern in type.css). Safe inside masked/split text.
 */
export function kern(s = '') {
  return escapeHtml(s).replace(/([WVYT])(?=[a-z\u00e0-\u00ff])/g, '<span class="kern">$1</span>');
}

/* ---------- Lookups ---------- */
const byHandle = new Map(products.map((p) => [p.handle, p]));
const colByHandle = new Map(collections.map((c) => [c.handle, c]));
export const getProduct = (handle) => byHandle.get(handle) || null;
export const getCollection = (handle) => colByHandle.get(handle) || null;
/** Products of a collection, in the collection's own order. */
export function productsIn(handle) {
  const c = getCollection(handle);
  return c ? c.product_handles.map(getProduct).filter(Boolean) : [];
}
/** 'sol' | 'luna' | null, from the product's real collections. */
export function skyOf(p) {
  if (p.collections.includes('solaris')) return 'sol';
  if (p.collections.includes('luna')) return 'luna';
  return null;
}
export const skyName = (sky) => (sky === 'luna' ? 'Luna' : sky === 'sol' ? 'Solaris' : '');
/** Live product counts for category portals. */
export const countOf = (handle) => getCollection(handle)?.products_count ?? 0;

/* ---------- Images (local web copies, from the asset manifest) ---------- */
const imagesByProduct = new Map();
for (const m of manifest.products || []) {
  if (!m.web) continue;
  const list = imagesByProduct.get(m.product) || [];
  list.push({ index: m.index, file: m.web.split('/').pop(), width: m.web_width, height: m.web_height });
  imagesByProduct.set(m.product, list);
}
for (const list of imagesByProduct.values()) list.sort((a, b) => a.index - b.index);

/** [{src, file, width, height, alt}] for a product. Files must be copied to public/img/. */
export function productImages(p) {
  return (imagesByProduct.get(p.handle) || []).map((m, i, all) => ({
    src: img(m.file), file: m.file, width: m.width, height: m.height, alt: altFor(p, i, all.length),
  }));
}
/** Alt text from name plus visible, sourced attributes (category, tone). */
export function altFor(p, i = 0, total = 1) {
  const desc = (p.description_text || '').toLowerCase().replace(/-/g, ' ');
  const tones = p.options.find((o) => /colou?r/i.test(o.name))?.values || [];
  // A tone is only named when the description backs it; a multi-colour product says which photo it is not sure of.
  const tone = tones.length > 1 ? `shown in one of ${["", "one", "two", "three", "four"][tones.length] || tones.length} colour options`
    : tones.length === 1 && desc.includes(tones[0].toLowerCase().replace(/-/g, ' ')) ? tones[0].toLowerCase() : '';
  // Category in the singular ("Circle of Life bangle") unless the product is sold as a set ("Set of 3", "Stack of 2").
  const isSet = p.options.some((o) => /^set$/i.test(o.name) || o.values.some((v) => /^(set|stack) of/i.test(v)));
  const raw = (p.category || 'jewellery').toLowerCase();
  const stem = raw.replace(/s$/, '');
  const cat = isSet ? raw : stem;
  // Skip the category word when the title already says it ("SIGNATURE BANGLES", "ESTELLE EARRINGS").
  const parts = [p.title.toLowerCase().includes(stem) ? p.title : `${p.title} ${cat}`];
  if (tone) parts.push(tone);
  if (total > 1) parts.push(`view ${i + 1} of ${total}`);
  return parts.join(', ');
}
/** Inline 24 px blurred placeholder for a public/img file (scripts/lqip.mjs), as a CSS background value. */
export const lqip = (file) => (lqipMap[file] ? `url(${lqipMap[file]})` : 'none');
/** style attribute fragment that paints the LQIP behind media while the photo loads. */
export const lqipStyle = (file) => (lqipMap[file] ? ` style="--lqip:${lqip(file)}"` : '');

/* ---------- Responsive images (scripts/responsive.mjs writes public/img/w/<name>-<w>.webp + srcset.json) ---------- */
/** srcset value for a public/img file, or '' when no smaller widths exist (logo, favicon). */
export function srcsetFor(file) {
  const m = srcsetMap[file];
  if (!m) return '';
  const base = file.replace(/\.webp$/i, '');
  return [...m.sizes.map((w) => `${ROOT}img/w/${base}-${w}.webp ${w}w`), `${ROOT}img/${file} ${m.w}w`].join(', ');
}
/**
 * Adds srcset (and a fallback sizes) to every <img> under root that points at public/img and has none.
 * Runs on section markup before it enters the document, so the browser only ever requests the small file.
 */
export function applySrcset(root) {
  root.querySelectorAll('img[src]:not([srcset])').forEach((im) => {
    const m = im.getAttribute('src').match(/img\/([^/?#]+\.webp)$/i);
    const set = m && srcsetFor(m[1]);
    if (!set) return;
    im.setAttribute('srcset', set);
    if (!im.hasAttribute('sizes')) im.setAttribute('sizes', '(min-width: 900px) 30vw, 60vw');
  });
}

/** <img> markup with width/height, srcset, lazy unless eager. */
export function imgTag(image, { eager = false, cls = '', sizes = '', alt } = {}) {
  const set = image.file ? srcsetFor(image.file) : '';
  return `<img src="${image.src}"${set ? ` srcset="${set}"` : ''} width="${image.width}" height="${image.height}" alt="${escapeHtml(alt ?? image.alt ?? '')}"${cls ? ` class="${cls}"` : ''}${sizes ? ` sizes="${sizes}"` : ''} ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

/* ---------- Materials and variants (verbatim fragments of products.json) ---------- */
/**
 * Short material line for cards and search, built only from words in the product's own "Product Details":
 * "Brass · 14K gold plating", "Brass · plated with 99.9% silver", "Brass · gold and silver plating".
 */
/**
 * Pieces whose material the source contradicts (source/missing.md): no material line until the client answers.
 * Zila: "oxidized silver earrings" vs "Finished with gold plating".
 */
export const MATERIAL_HOLD = new Set(['zila']);
export function materialLine(p) {
  if (MATERIAL_HOLD.has(p.handle)) return '';
  const t = (p.description_text || '').replace(/\s+/g, ' ');
  const parts = [];
  if (/crafted in high-quality brass/i.test(t)) parts.push('Brass');
  const plating = t.match(/plated with 99\.9% silver/i)?.[0].toLowerCase()
    || t.match(/combination of (gold and silver plating)/i)?.[1]
    || t.match(/finished with ((?:14K )?(?:gold|silver) plating)/i)?.[1];
  if (plating) parts.push(plating.replace(/^14k/, '14K'));
  return parts.join(' · ');
}
/** Variants with a readable label ("" for Shopify's "Default Title"). */
export function variantsOf(p) {
  const opt = p.options[0]?.name || '';
  return (p.variants || []).map((v) => ({
    id: String(v.id), price: v.price, available: v.available !== false,
    label: /^default title$/i.test(v.title) ? '' : v.title, option: /^title$/i.test(opt) ? '' : opt,
  }));
}
/** First available variant (the one a quick add picks). */
export const defaultVariant = (p) => { const vs = variantsOf(p); return vs.find((v) => v.available) || vs[0] || null; };
/** Preview route for a product if built, else its page on the live store. { href, built } */
export function productHref(p) {
  const built = route(`/products/${p.handle}`);
  return built !== null ? { href: built, built: true } : { href: `${LIVE_ORIGIN}/products/${p.handle}`, built: false };
}

/* ---------- Product copy (verbatim, split from the description) ---------- */
/** { description, size, details[] } from description_text. Missing parts are null / []. */
export function productCopy(p) {
  const t = (p.description_text || '').replace(/\s+/g, ' ').trim();
  const m = t.match(/^(?:product description\s*:?\s*)?(.*?)(?:\s*size\s*:\s*(.*?))?(?:\s*product details\s*:\s*(.*))?$/i);
  const description = m?.[1]?.trim() || null;
  const size = m?.[2]?.trim() || null;
  const details = (m?.[3] || '').split(/(?<=\.)\s+/).map((s) => s.trim()).filter(Boolean);
  return { description, size, details };
}

/* ---------- Brand facts used by shared sections (verbatim from source/content) ---------- */
export const brand = {
  name: 'Kritika Khurana Jewels',
  announcement: 'Welcome to Jewelry La La Land', // source/content/announcement-bar.md (live header bar, audit/before/home-desktop.png)
  logo: { src: img('logo-1.webp'), width: 576, height: 130 },
  mark: { src: img('favicon-1.webp'), width: 196, height: 93 },
  contact: {
    heading: 'Get in Touch',
    subheading: 'Orders & Enquiries',
    intro: 'For orders, assistance, or general enquiries, please reach out to us:',
    phone: '+91 9217921784',
    email: 'kritikakhuranalabel@gmail.com',
  },
  newsletter: { heading: 'Newsletter', copy: 'Launch updates, special offers, monthly favorites, restock alerts & all things KK.' },
  instagram: 'kritikakhuranajewels', // source/content/social-links.md (live footer social icon, verified 2026-10-25)
  // Founder's Note, verbatim from content/home.md
  founder: {
    paragraphs: [
      'For as long as I can remember, jewellery has been how I make an outfit feel like me. I’ve always mixed pieces from markets, travels, vintage finds and things I’ve collected over the years – never really caring if they were meant to go together.',
      'Kritika Khurana Jewels grew from that instinct. I wanted to create pieces that feel collected rather than simply bought – bold, expressive and made to be mixed, layered and worn your own way.',
      'I don’t believe jewellery should be saved for an occasion or follow a set of rules. It should become part of your story, and eventually, part of you.',
    ],
    manifesto: 'I wanted to create pieces that feel collected rather than simply bought – bold, expressive and made to be mixed, layered and worn your own way.',
    name: 'Kritika Khurana',
    role: 'Founder & Creative Director',
  },
  currency: 'India (INR ₹)',
  // CRO layer facts (design/CRO-SPEC.md, verified-facts table). Follower counts: Instagram, 2026-11-11, owner-verified.
  instagramFollowers: '23.8K',
  founderHandle: 'thatbohogirl',
  founderFollowers: '1.8M',
  // Press: brand Instagram bio links, 2026-11-11. Text marks only (no logos supplied).
  // Article URLs: source/content/social-links.md ("Press linked from the brand's bio").
  press: [
    { name: 'Social Ketchup', line: null, url: 'https://www.socialketchup.in/creators/kritika-khuranas-jewellery-label-12764678' },
    { name: 'India.com', line: null, url: 'https://www.india.com/lifestyle/from-fashion-content-creator-to-jewellery-designer-kritika-khurana-on-finding-inspiration-in-rajasthan-my-kind-of-style-exclusive-8541334' },
  ],
  // products__medusa.md, "Packaging Information" (shown on every live product page)
  giftBox: 'Every piece comes gift-wrapped in our signature box, with a pouch for safe storage.',
  // source/content/social-links.md (live site-wide WhatsApp button, verified 2026-11-11): number and its prefilled text.
  whatsapp: {
    number: '919217921784',
    text: 'Hi, I would like to know more about you',
    get url() { return `https://wa.me/${this.number}?text=${encodeURIComponent(this.text)}`; },
  },
};

/**
 * Announcement bar lines, each verified:
 * tagline (announcement-bar.md) · shipping (pages__shipping-delivery.md "Standard shipping within India is complimentary.")
 * · repairs (FAQ 6) · gift box (products__medusa.md Packaging Information).
 */
export const announcements = [
  brand.announcement,
  'Free standard shipping within India',
  'Free repairs for the first 6 months',
  'Every piece comes gift-wrapped in our signature box',
];

/**
 * Trust strip items (sections/trust-strip). Sources:
 * shipping + dispatch: pages__shipping-delivery.md · repairs: FAQ 6 · handcrafted: live PDP trust block
 * ("HANDCRAFTED IN INDIA We support traditional craftsmanship") · prepaid: FAQ 1, "processed securely via
 * encrypted third-party payment gateways" (pages__privacy-policy.md).
 */
export const trust = [
  { key: 'ship', title: 'Free standard shipping within India', sub: 'Standard shipping is complimentary' },
  { key: 'dispatch', title: 'Dispatched in 7–10 working days', sub: 'Tracking by email or WhatsApp' },
  { key: 'repair', title: 'Free repairs for 6 months', sub: 'From the date of purchase' },
  { key: 'hand', title: 'Handcrafted in India', sub: 'We support traditional craftsmanship' },
  { key: 'pay', title: 'Secure prepaid payments', sub: 'UPI · net banking · cards. No COD' },
];

/**
 * Live product-page trust block "WHY KRITIKA KHURANA JEWELS?" (products__medusa.md, shown on every live PDP),
 * titles in title case, lines verbatim. The PDP moves it from below related products to under the buy block.
 * The live block's third item ("Gold plated · Offering the look and feel of luxury jewellery") is the same on
 * every piece, which contradicts gold-and-silver and silver pieces. Each PDP shows the piece's own plating
 * sentence from its Product Details instead (pdpTrustFor), or drops the item when there is none or it is on hold.
 */
export const pdpTrust = [
  { key: 'hand', title: 'Handcrafted in India', sub: 'We support traditional craftsmanship while delivering unmatched quality.' },
  { key: 'repair', title: 'Free repairs', sub: 'We offer free repairs for the first 6 months.' },
];
export function pdpTrustFor(p) {
  const plating = MATERIAL_HOLD.has(p.handle) ? null : productCopy(p).details.find((d) => /plat(ing|ed)/i.test(d));
  return plating ? [...pdpTrust, { key: 'gold', title: 'The finish', sub: plating }] : pdpTrust;
}

/** Payment methods, verbatim from FAQ 1 ("We accept all major prepaid payment methods, including UPI ..."). */
export const payments = ['UPI', 'Net Banking', 'Debit Cards', 'Credit Cards'];

/**
 * FAQ (pages__frequently-asked-questions-faq.md), questions and answers verbatim. The live page sets
 * question 7 in Title Case; it is shown here in sentence case, words unchanged.
 */
export const faq = [
  { q: 'What are your pieces made of?', a: ['Our pieces are crafted from high-quality brass and feature premium gold, silver, or dual-tone plating, depending on the design. Select pieces are embellished with cubic zirconia stones and artificial pearls. Each piece features a distinctive matte or gloss finish and is finished with a protective e-coating to help preserve its shine and finish.'] },
  { q: 'How long will it take to receive my order?', a: ['Our standard shipping time is 7 to 10 business days from the date of order placement.', 'Once your package has been dispatched, you will receive an email or WhatsApp update with a tracking link and courier details to monitor your shipment in real time.'] },
  { q: 'What payment methods do you accept?', a: ['We accept all major prepaid payment methods, including UPI (Google Pay, PhonePe, Paytm), Net Banking, Debit Cards, and Credit Cards.', 'No, we operate on a strictly prepaid basis. We do not offer Cash on Delivery (COD) for any orders.'] },
  { q: 'What is your return policy?', a: ['We follow a strict No Return and No Refund policy. We do not offer returns or cash refunds once an item has been purchased and delivered.', 'Exchanges are permitted only if the product arrives damaged or broken. We do not offer exchanges for size changes, personal preferences, or change of mind.', 'If your item is damaged or broken upon delivery: Contact us within 24 to 48 hours of receiving the package. Provide a clear unboxing video starting from the unopened, sealed outer courier packaging.', 'Once verified by our team, we will guide you on returning the damaged piece and ship a replacement.'] },
  { q: 'How should I care for my jewelry?', a: ['Keep pieces away from direct moisture, water, perfumes, and hairsprays.', 'Store each piece separately in an airtight pouch or box to prevent scratches and tarnishing.', 'Gently wipe with a soft cloth after use before storing.'] },
  { q: 'Do you offer free jewellery repairs?', a: ['Yes, we offer free repairs for the first 6 months from the date of purchase. If your jewellery requires repair during this period, please contact our customer support team with your Order ID and details of the issue. Our team will guide you through the repair process.'] },
];

/** Header links in the design's order, labels verbatim from navigation.json. */
export function headerLinks() {
  const order = ['/collections/solaris', '/collections/luna', '/collections/earring', '/collections/necklace', '/collections/rings', '/collections/bangles'];
  return order.map((href) => navigation.header.find((l) => l.href === href)).filter(Boolean)
    .map((l) => ({ ...l, handle: l.href.split('/').pop(), count: countOf(l.href.split('/').pop()) }));
}
/** Footer support links (agency credit dropped), pointing to the live policy pages. */
export function footerLinks() {
  return navigation.footer.filter((l) => l.href.startsWith('/') && l.href !== '/search')
    .map((l) => ({ ...l, url: LIVE_ORIGIN + l.href }));
}

/* ---------- Store policies used on the PDP (verbatim sentences; source file noted per entry) ---------- */
export const policies = {
  // pages__shipping-delivery.md, pages__shipping-policy.md, products__medusa.md (packaging line)
  shipping: {
    summary: 'Dispatched in 7–10 working days',
    lines: [
      'Orders are generally dispatched within 7–10 working days from the date of order confirmation.',
      'We offer shipping across India through reputed courier partners.',
      'Standard shipping within India is complimentary.',
      'Deliveries to remote locations, Jammu & Kashmir and North-Eastern states may require additional time and/or shipping charges.',
      'We operate on a strictly prepaid basis. We do not offer Cash on Delivery (COD).',
      'Every piece comes gift-wrapped in our signature box, with a pouch for safe storage.',
    ],
    source: '/pages/shipping-delivery',
  },
  // pages__exchange-return-policy.md
  returns: {
    summary: 'Final sale · no returns, no refunds',
    lines: [
      'We follow a strict No Return and No Refund policy once an order has been successfully placed and delivered.',
      'Exchanges are permissible only under the following condition: The item received is damaged or broken upon delivery.',
      'You must report the damage to our customer support team within 24 to 48 hours of package delivery.',
      'An unboxing video starting from the unopened outer courier packaging/tamper seal is required as proof of transit damage.',
      'Once verified and approved, our team will guide you through returning the damaged item and dispatching a replacement piece.',
      'Please write to us at kritikakhuranalabel@gmail.com with your order number and unboxing video.',
    ],
    source: '/pages/exchange-return-policy',
  },
  // pages__frequently-asked-questions-faq.md (4. Product Care & Quality)
  care: {
    summary: null,
    intro: 'To keep your jewelry looking its best:',
    lines: [
      'Keep pieces away from direct moisture, water, perfumes, and hairsprays.',
      'Store each piece separately in an airtight pouch or box to prevent scratches and tarnishing.',
      'Gently wipe with a soft cloth after use before storing.',
    ],
    source: '/pages/frequently-asked-questions-faq',
  },
  // products__medusa.md, block titled "Care Guide" (product-specific; shown before the general FAQ lines)
  productCare: {
    medusa: [
      'Avoid contact with water, perfume and harsh chemicals.',
      'Store in the pouch provided when not in use.',
      'Wipe gently with a soft dry cloth after wear.',
      'Do not sleep or shower wearing this piece.',
    ],
  },
  // pages__frequently-asked-questions-faq.md (6. Do you offer free jewellery repairs?)
  repairs: {
    summary: 'Free repairs for 6 months',
    lines: [
      'We offer free repairs for the first 6 months from the date of purchase.',
      'If your jewellery requires repair during this period, please contact our customer support team with your Order ID and details of the issue. Our team will guide you through the repair process.',
    ],
    source: '/pages/frequently-asked-questions-faq',
  },
  // Buy-block policy line (CRO-SPEC "Policy line under the CTA"). Short forms of the sentences above:
  // pages__shipping-delivery.md, FAQ 6, pages__exchange-return-policy.md.
  buyLine: [
    { key: 'ship', text: 'Free standard shipping within India' },
    { key: 'dispatch', text: 'Dispatched in 7–10 working days' },
    { key: 'repair', text: 'Free repairs for the first 6 months' },
    { key: 'final', text: 'Final sale: no returns or refunds. Damaged on arrival? Report it within 24–48 hours with an unboxing video; once verified and approved, a replacement is dispatched.' },
  ],
  // pages__shipping-delivery.md (remote areas), shown with every pincode check
  remote: 'Deliveries to remote locations, Jammu & Kashmir and North-Eastern states may require additional time and/or shipping charges.',
  // products__medusa.md, block titled "Founder's Note" on every live product page
  handmade: 'Every piece at Kritika Khurana Jewels is lovingly handcrafted by artisans. Minor texture variations, subtle surface marks, or gentle curves are natural features of handmade jewelry, making your piece one of a kind.',
};
