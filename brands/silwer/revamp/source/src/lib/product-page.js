// The product template (DESIGN-DIRECTION §5 "Product", §7 "No dead ends"): ONE page module for all five pairs,
// driven by the handle, mirroring a Shopify templates/product.json. src/pages/product.js (Ink Blue, the page in the
// brief) and src/pages/product-<colour>.js each call productPage(handle). Every section reads its own product's
// facts (products.json, lib/product-content.js, lib/measured-lines.js), so no page shows another pair's numbers.
// head(): the LCP preload (gallery tile 1, the same srcset and sizes as the <img>), the Product + BreadcrumbList
// structured data (score and count as the store shows them), and the card → product View Transition (§4 "Supporting
// motion"): the page names gallery tile 1 "pdp-shoe" in `pagereveal`, matching the card photo the previous page named
// in `pageswap` (main.js); `<link rel=expect … blocking=render>` holds the first render until tile 1 is parsed.
// mount(): notes this pair as viewed (after the Recently viewed rail has read the list), so the collection and the
// other product pages can list it (CRO C9, P19).
import { LIVE_ORIGIN, img, srcset, formatPrice } from './data.js';
import { info } from './catalogue.js';
import { noteViewed } from './ui.js';
import * as buy from '../sections/pdp-buy/section.js';
import * as highlights from '../sections/pdp-highlights/section.js';
import * as measured from '../sections/pdp-measured/section.js';
import * as parts from '../sections/pdp-parts/section.js';
import * as details from '../sections/pdp-details/section.js';
import * as compare from '../sections/pdp-compare/section.js';
import * as reviews from '../sections/pdp-reviews/section.js';
import * as faq from '../sections/pdp-faq/section.js';
import * as pairs from '../sections/pdp-pairs/section.js';
import * as recent from '../sections/pdp-recent/section.js';

// The incoming half of the card → product View Transition (runs before the first render, so it is inline).
const REVEAL = "addEventListener('pagereveal',function(e){if(!e.viewTransition)return;var t=document.querySelector('#pdp-tile-1 img');if(!t)return;t.style.viewTransitionName='pdp-shoe';e.viewTransition.finished.finally(function(){t.style.viewTransitionName=''})});";

export function productPage(handle) {
  const head = () => {
    const x = info(handle);
    const base = `${handle}-1`;
    const ld = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Product', name: x.title, brand: { '@type': 'Brand', name: 'Silwer' }, category: x.series.type,
          image: x.p.images?.[0]?.src, url: `${LIVE_ORIGIN}${x.path}`,
          aggregateRating: x.rating ? { '@type': 'AggregateRating', ratingValue: x.rating.score, reviewCount: x.rating.count, bestRating: '5' } : undefined,
          offers: { '@type': 'Offer', price: String(x.price), priceCurrency: 'INR', availability: x.inStock.length ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock', url: `${LIVE_ORIGIN}${x.path}` },
        },
        { '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${LIVE_ORIGIN}/` },
          { '@type': 'ListItem', position: 2, name: x.series.name, item: `${LIVE_ORIGIN}/collections/${x.series.key}` },
          { '@type': 'ListItem', position: 3, name: x.colour, item: `${LIVE_ORIGIN}${x.path}` },
        ] },
      ],
    };
    return [
      `<link rel="preload" as="image" fetchpriority="high" href="${img(`${base}-780.webp`)}" imagesrcset="${srcset(base, [780, 1200])}" imagesizes="${buy.GALLERY_SIZES}">`,
      '<link rel="expect" href="#pdp-tile-1" blocking="render">',
      `<script>${REVEAL}</script>`,
      `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`,
      `<!-- ${x.title} · ${formatPrice(x.price)} -->`,
    ].join('\n');
  };
  const data = { handle };
  return {
    head,
    sections: [
      { section: buy, data }, //        1 · Buy block + 2 · delivery card + 12 · sticky bar · P1–P12, P18, P19
      { section: highlights, data }, // 3 · Highlights + how to put it on · P13
      { section: measured, data }, //   4 · Measured (the signature) · P14 specs
      { section: parts, data }, //      5 · Made to last, part by part (Tap a part) · P14 materials
      { section: details, data }, //    6 · Details (Size & fit open) · P14, footwear add-ons
      { section: compare, data }, //    7 · Compare · P14
      { section: reviews, data }, //    8 · Reviews · P15
      { section: faq, data }, //        9 · Product FAQ · P16
      { section: pairs, data }, //     10 · Cross-sell · P17
      { section: recent, data }, //    11 · Recently viewed · P19   (13 · Footer: the shell)
    ],
    mount() { noteViewed(handle); },
  };
}
