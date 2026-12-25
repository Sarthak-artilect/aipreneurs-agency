// Product page template, any piece (DESIGN-DIRECTION §5, Product; design/CRO-SPEC.md, Product). The handle comes
// from <body data-handle> (vite.config.js writes products/<handle>/index.html for every product). Medusa is the
// approved reference; every other piece renders through the same sections. Sections mirror a Shopify
// product template: main-product (gallery, buy block under the price, assurance, delivery check, gift, trust,
// accordions, zoom), product-pairings ("Wear it with", quick add), product-reviews (empty state),
// FAQ subset, recently viewed, mobile sticky buy bar.
import '../styles/card.css';
import '../sections/product-main/section.css';
import '../sections/wear-it-with/section.css';
import '../sections/product-reviews/section.css';
import '../sections/faq/section.css';
import '../sections/recently-viewed/section.css';
import '../sections/sticky-atc/section.css';

import * as main from '../sections/product-main/section.js';
import * as pair from '../sections/wear-it-with/section.js';
import * as reviews from '../sections/product-reviews/section.js';
import * as faq from '../sections/faq/section.js';
import * as recent from '../sections/recently-viewed/section.js';
import * as satc from '../sections/sticky-atc/section.js';
import { preloadNear } from '../lib/motion.js';
import { recordView } from '../lib/recent.js';
import { getProduct, productCopy, skyOf, skyName, brand, LIVE_ORIGIN } from '../lib/data.js';

const handle = document.body.dataset.handle || 'medusa';
// Buying questions, verbatim from the FAQ page (lib/data.js faq): delivery time, payments / COD, care, repairs.
const FAQ = [
  'How long will it take to receive my order?',
  'What payment methods do you accept?',
  'How should I care for my jewelry?',
  'Do you offer free jewellery repairs?',
];

export const sections = [
  { section: main, data: { handle } },
  { section: pair, data: { handle } },
  { section: reviews, data: { handle } },
  { section: faq, data: { only: FAQ, eyebrow: 'Before you buy' } },
  { section: recent, data: { exclude: [handle] } }, // hidden until another piece was viewed this session
  { section: satc, data: { handle } },
];

/**
 * Product + BreadcrumbList structured data. Every value from products.json; no aggregateRating or review
 * (none exist). Shopify port: the theme's structured_data filter, with brand set to the store name.
 */
function structuredData(p) {
  const sky = skyOf(p);
  const col = sky === 'luna' ? 'luna' : 'solaris';
  const v = p.variants?.[0];
  const data = [{
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.title,
    description: productCopy(p).description || undefined,
    // The store's own image URLs (Shopify CDN), as on the live product page.
    image: (p.images || []).map((i) => i.src).filter(Boolean),
    brand: { '@type': 'Brand', name: brand.name },
    category: p.category || undefined,
    url: `${LIVE_ORIGIN}/products/${p.handle}`,
    offers: p.price_min !== p.price_max ? {
      '@type': 'AggregateOffer',
      url: `${LIVE_ORIGIN}/products/${p.handle}`,
      lowPrice: String(p.price_min),
      highPrice: String(p.price_max),
      offerCount: String((p.variants || []).length),
      priceCurrency: 'INR',
      availability: p.available ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
    } : {
      '@type': 'Offer',
      url: `${LIVE_ORIGIN}/products/${p.handle}`,
      price: String(v?.price ?? p.price_min),
      priceCurrency: 'INR',
      availability: p.available ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      seller: { '@type': 'Organization', name: brand.name },
    },
  }, {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${LIVE_ORIGIN}/` },
      ...(sky ? [{ '@type': 'ListItem', position: 2, name: skyName(sky), item: `${LIVE_ORIGIN}/collections/${col}` }] : []),
      { '@type': 'ListItem', position: sky ? 3 : 2, name: p.title, item: `${LIVE_ORIGIN}/products/${p.handle}` },
    ],
  }];
  const s = document.createElement('script');
  s.type = 'application/ld+json';
  s.textContent = JSON.stringify(data);
  document.head.append(s);
}

export function mount(app) {
  const p = getProduct(handle);
  if (p) structuredData(p);
  recordView(handle);
  preloadNear(app);
}
