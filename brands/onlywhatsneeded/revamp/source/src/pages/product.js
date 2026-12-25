// Product: 24g Whey Protein Concentrate | 1Kg Pack | Cocoa (DESIGN-DIRECTION §5 product; live /product/whey-protein-2).
// Sections in the V2 order (V2-PLAN §5 Product), mirroring a template JSON: first screen (buy box) → Seven Stamps
// (signature 7, directly after the buy box) → What's in → What's not (strip) → Reviews → Made (strip) → FAQ → Pairs with
// + bundle savings → recently viewed → sticky bars (fixed) → Sources (must stay last: footnote marks). The vote cards
// and the trust strip of V1 are gone: the policy ticks sit in the buy box and the votes live on the home page.
// Header and footer mount automatically.
import * as main from '../sections/pdp-main/section.js';
import * as stamps from '../sections/pdp-stamps/section.js';
import * as inside from '../sections/pdp-inside/section.js';
import * as notInside from '../sections/pdp-not/section.js';
import * as reviews from '../sections/pdp-reviews/section.js';
import * as made from '../sections/pdp-made/section.js';
import * as faq from '../sections/pdp-faq/section.js';
import * as pairs from '../sections/pdp-pairs/section.js';
import * as recent from '../sections/pdp-recent/section.js';
import * as bar from '../sections/pdp-bar/section.js';
import * as sources from '../sections/sources/section.js'; // last: it lists the footnote marks rendered above it
import { product } from '../lib/pdp.js';

export const sections = [main, stamps, inside, notInside, reviews, made, faq, pairs, recent, bar, sources];

/** LCP: preload gallery tile 1 (the pack shot) with the same srcset/sizes as its <img> (§3.5, P-2). JSON-LD: Product
 *  (rating exactly as shown), BreadcrumbList, FAQPage (answers from source/ only, P-17). Build-time only. */
export function head() {
  if (!import.meta.env.SSR) return '';
  const t = main.tile1();
  return `<link rel="preload" as="image" imagesrcset="${t.srcset}" imagesizes="${t.sizes}" fetchpriority="high">
<script type="application/ld+json">${JSON.stringify(ld()).replace(/</g, '\\u003c')}</script>`;
}

function ld() {
  const p = product();
  const url = `https://onlywhatsneeded.in/product/${p.handle}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Product', name: p.title, sku: p.sku || undefined, url,
        description: p.description_text, brand: { '@type': 'Brand', name: "Only What's Needed" },
        aggregateRating: { '@type': 'AggregateRating', ratingValue: p.rating, reviewCount: p.review_count },
        offers: { '@type': 'Offer', price: p.price_min, priceCurrency: 'INR', url },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [['Home', 'https://onlywhatsneeded.in/'], ['Shop all', 'https://onlywhatsneeded.in/shop/all'], [p.generic_name, url]]
          .map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
      },
      faq.faqLd(),
    ],
  };
}
