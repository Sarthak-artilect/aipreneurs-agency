// The product template (DESIGN-DIRECTION §5 "Product", §7 "No dead ends"): ONE page module for all 31 curated products,
// driven by the handle, mirroring a Shopify templates/product.json whose sections read the product they are given.
// src/pages/product.js (Natural Radiance, the page in the brief) and src/pages/product-<handle>.js (written by
// scripts/product-pages.mjs) each call productPage(handle). Every section reads its own product's facts through
// lib/pdp.js at build time, so no page shows another product's numbers.
// The section list is the same on every page (main.js hydrates by index); a section with nothing to say for a product
// (Into the Pouch on body care) renders an empty hidden marker.
// head(): the LCP preload (gallery tile 1, same srcset and sizes as its <img>), the card → product View Transition (the
// incoming half: tile 1 is named "pdp-hero" in `pagereveal`, matching the card image lib/ui.js names in `pageswap`;
// base.css animates it in 380 ms; browsers without it get a plain load), and the Product + BreadcrumbList structured
// data: price and availability from products.json, the rating only where the store prints one (verbatim, per product).
// mount(): notes this product as viewed, after the Recently viewed rail has read the list (CRO C9, P19).
import { LIVE_ORIGIN, img, srcset, info, cardBase, getProduct, categoryOf, categoryPath, NR, CARD_FRAMES } from './data.js';
import { noteViewed } from './ui.js';
import * as buy from '../sections/pdp-buy/section.js';
import * as highlights from '../sections/pdp-highlights/section.js';
import * as pouch from '../sections/pdp-pouch/section.js';
import * as inside from '../sections/pdp-inside/section.js';
import * as details from '../sections/pdp-details/section.js';
import * as reviews from '../sections/pdp-reviews/section.js';
import * as faq from '../sections/pdp-faq/section.js';
import * as experts from '../sections/pdp-experts/section.js';
import * as pairs from '../sections/pdp-pairs/section.js';
import * as recent from '../sections/recent/section.js';

const REVEAL = "addEventListener('pagereveal',function(e){if(!e.viewTransition)return;var t=document.querySelector('#pdp-tile-1 img');if(!t)return;t.style.viewTransitionName='pdp-hero';e.viewTransition.finished.finally(function(){t.style.viewTransitionName=''})});";

/** Is the card's crop wider than 1.2 : 1 (the buy section lays such a lead out wide)? Square source photos assumed, as
 *  every crawled product photo is (manifest web_width = web_height). */
const wideOf = (h) => { const c = CARD_FRAMES[h]?.[0]?.crop; return !!c && (c[2] - c[0]) / (c[3] - c[1]) > 1.2; };

/** The page's <head> extras. Build-time only: each page module exports it as `import.meta.env.SSR ? … : null`, so the
 *  browser bundle drops it (and the structured-data code) entirely. */
export function productHead(handle) {
    const x = info(handle);
    const p = getProduct(handle);
    const nr = handle === NR;
    // = lib/pdp.js gallery tile 1: a photo crop at its own aspect (gallery/<handle>-c0), or the composite card file
    const crop = CARD_FRAMES[handle]?.[0]?.n !== 'kit';
    const base = crop ? `gallery/${handle}-c0` : cardBase(handle, 0);
    const widths = crop ? [600, 1000] : [400, 720];
    const lead = nr ? img('cutouts/nr-staged-4x3.webp') : img(`${base}-${widths[1]}.webp`);
    // the breadcrumb's middle step = lib/pdp.js's (kits, then body care, the name pouch, eyes, cheeks, lips)
    const cat = ['kits', 'body', 'pouch', 'eyes', 'cheeks', 'lips'].map(categoryOf).find((c) => c?.handles.includes(handle));
    const ld = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Product', name: x.name, brand: { '@type': 'Brand', name: 'Mishmash Naturals' }, sku: String(p.variants?.[0]?.id || handle),
          // the clean lead, as og:image (fix round 1, F3): PREVIEW_ORIGIN (build env) makes it absolute
          image: `${(globalThis.process?.env?.PREVIEW_ORIGIN || '').replace(/\/$/, '')}/img/og/${handle}.jpg`, url: `${LIVE_ORIGIN}/products/${handle}`,
          ...(x.rating ? { aggregateRating: { '@type': 'AggregateRating', ratingValue: x.rating.value, reviewCount: x.rating.count, bestRating: '5' } } : {}),
          offers: { '@type': 'Offer', price: String(x.price), priceCurrency: 'INR', availability: x.available ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock', url: `${LIVE_ORIGIN}/products/${handle}` },
        },
        { '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${LIVE_ORIGIN}/` },
          { '@type': 'ListItem', position: 2, name: cat?.label || 'Shop all', item: `${LIVE_ORIGIN}${categoryPath(cat?.key)}` },
          { '@type': 'ListItem', position: 3, name: x.name, item: `${LIVE_ORIGIN}/products/${handle}` },
        ] },
      ],
    };
    return [
      nr
        ? `<link rel="preload" as="image" href="${img('gallery/nr-staged-4x3-700.webp')}" imagesrcset="${img('gallery/nr-staged-4x3-700.webp')} 700w, ${lead} 900w" imagesizes="${buy.LEAD_SIZES(true)}" fetchpriority="high">`
        : `<link rel="preload" as="image" href="${lead}" imagesrcset="${srcset(base, widths)}" imagesizes="${buy.LEAD_SIZES(crop && wideOf(handle))}" fetchpriority="high">`,
      `<script>${REVEAL}</script>`,
      `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`,
    ].join('\n');
}

export function productPage(handle) {
  const data = { handle };
  return {
    sections: [
      { section: buy, data }, //        1 · Buy block + 2 · Delivery + 11 · sticky bar + the zoom sheet · P1–P12, P18, P19
      { section: highlights, data }, // 3 · Highlights (+ the review the page prints) · P13
      { section: pouch, data }, //      4 · Into the Pouch (makeup kits; the hero moment, §4.7) / Their name (pouch items)
      { section: inside, data }, //     5 · What's inside (Turn It Over, §4.5) + shades · P14
      { section: details, data }, //    6 · Details (How to use open) · P14
      { section: reviews, data }, //    7 · Reviews · P15
      { section: faq, data }, //        8 · Product FAQ · P16
      { section: experts, data }, //    9 · Experts + AYUSH + stalls
      { section: pairs, data }, //     10 · Pairs with + other kits · P17
      { section: recent, data: { ...data, track: 'pdp_recent' } }, // 12 · Recently viewed · P19   (13 · Footer: the shell)
    ],
    mount() { noteViewed(handle); },
  };
}
