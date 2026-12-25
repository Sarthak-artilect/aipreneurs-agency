// Collection /collections/shop-all (DESIGN-DIRECTION §5 "Collection", rows 1–9): sections in order, mirroring a Shopify
// template JSON (templates/collection.json). CRO-SPEC §4 rows C1–C9 + the shell; first phone screen CRO-SPEC §5.
// <body data-hydrate="idle">: the sections (and GSAP with them) load once card 1's image has painted and mount when the
// page is idle or at the first input, so the LCP (card 1's image) paints with only HTML, CSS and fonts in front of it.
// head():
//   - the LCP preload: card 1's image (the grid's sizes and srcset);
//   - PREPAINT: ?type=kits|lips|eyes|cheeks|body|pouch (home 01 tiles, the header's Shop menu, the footer) sets
//     <html data-type> before the first paint, so the grid and the chips are already filtered (sections/shop CSS) and
//     nothing shifts; it preloads that view's first two card images. sections/shop mount() then owns the state;
//   - PUFF_SCRIPT: the page's one opening, "Shop all" puffing behind the H1 (sections/coll-head, §4.3);
//   - structured data: BreadcrumbList + ItemList of the 31 curated products (live URLs).
// The sticky phone bar is rendered and mounted by sections/shop (after the first card row). Row 9, the footer, is the
// shell.
import { LIVE_ORIGIN, img, srcset, info, CATEGORIES } from '../lib/data.js';
import { FEATURED } from '../lib/collection.js';
import * as collHead from '../sections/coll-head/section.js';
import * as shop from '../sections/shop/section.js';
import * as ladder from '../sections/ladder/section.js';
import * as bundles from '../sections/bundles/section.js';
import * as next from '../sections/next/section.js';
import * as recent from '../sections/recent/section.js';

/** = the grid cards' sizes (sections/shop). */
const CARD_SIZES = '(min-width: 1360px) 300px, (min-width: 1024px) 22vw, (min-width: 768px) 30vw, 46vw';

function prepaint() {
  const first = Object.fromEntries(CATEGORIES.map((c) => [c.key, FEATURED.filter((h) => c.handles.includes(h)).slice(0, 2)
    .map((h) => { const x = info(h); return [img(`${x.img}-400.webp`), srcset(x.img, [400, 720])]; })]));
  return `(function(){try{var t=new URLSearchParams(location.search).get('type'),m=${JSON.stringify(first)};if(!m[t])return;document.documentElement.setAttribute('data-type',t);m[t].forEach(function(e){var l=document.createElement('link');l.rel='preload';l.as='image';l.href=e[0];l.setAttribute('imagesrcset',e[1]);l.setAttribute('imagesizes',${JSON.stringify(CARD_SIZES)});l.setAttribute('fetchpriority','high');document.head.appendChild(l)})}catch(e){}})();`;
}

export function head() {
  const lead = info(FEATURED[0]);
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${LIVE_ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: 'Shop all', item: `${LIVE_ORIGIN}/collections/shop-all` },
      ] },
      { '@type': 'ItemList', name: 'Safe Kids Makeup & Care', itemListElement: FEATURED.map((h, i) => ({ '@type': 'ListItem', position: i + 1, name: info(h).name, url: `${LIVE_ORIGIN}/products/${h}` })) },
    ],
  };
  return `<script>${prepaint()}</script>
<link rel="preload" as="image" href="${img(`${lead.img}-400.webp`)}" imagesrcset="${srcset(lead.img, [400, 720])}" imagesizes="${CARD_SIZES}" fetchpriority="high">
<script>${collHead.PUFF_SCRIPT}</script>
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`;
}

export const sections = [
  collHead, // 1 · Header: breadcrumb, H1, count, description (3–14), "Shop all" puff · C1, S8
  shop, //     2–4 · Sticky chips + Filters sheet + Sort, the grid (trust strip after row 2), the sticky phone bar · C2–C5, S7
  ladder, //   5 · Block by Block: "Which kit is theirs?" (the page's moment, §4.6) · C6
  bundles, //  6 · Pouch bundles + the Buy 1 Get 1 offer block · C7
  next, //     7 · Next step: the ladder, body care, call, "Shop the 5-piece kit · ₹1,998" · C8
  recent, //   8 · Recently viewed (hidden when empty) · C9
];
