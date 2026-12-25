// collection page (Clothing Care, the laundry room): sections in order (DESIGN-DIRECTION §5 Collection), mirroring a
// Shopify template JSON (templates/collection.json). Sections are prerendered into the page HTML at build
// (src/prerender.js). head(): the first card's photo preloaded with fetchpriority="high" (the phone LCP) + share card.
import * as collHero from '../sections/coll-hero/section.js';
import * as collShop from '../sections/coll-shop/section.js';
import * as collCompare from '../sections/coll-compare/section.js';
import * as collBundle from '../sections/coll-bundle/section.js';
import * as collNext from '../sections/coll-next/section.js';
import * as collRecent from '../sections/coll-recent/section.js';
import { preloadNear } from '../lib/motion.js';
import { meta } from '../lib/brand.js';
import { absoluteImage, escapeHtml, img, srcset, ROOT } from '../lib/data.js';
import { cardItem } from '../lib/curation.js';

export const sections = [collHero, collShop, collCompare, collBundle, collNext, collRecent];

export function head() {
  const lead = cardItem('fragrance-detergents').img;
  const preload = `<link rel="preload" as="image" href="${img(lead.file.replace(/\.webp$/, '-480.webp'))}" imagesrcset="${srcset(lead.file, lead.w)}" imagesizes="(max-width: 767px) 46vw, (max-width: 1279px) 30vw, 22vw" fetchpriority="high">`;
  // the kinetic word in the hero uses the display cut of Bricolage (styles/tokens.css): preloaded on this page only
  const font = `<link rel="preload" href="${ROOT}fonts/bricolage-grotesque-display-latin.woff2" as="font" type="font/woff2" crossorigin>`;
  return `${preload}
${font}
<meta property="og:type" content="website">
<meta property="og:title" content="${escapeHtml(meta.collection.title)}">
<meta property="og:description" content="${escapeHtml(meta.collection.description)}">
<meta property="og:image" content="${escapeHtml(absoluteImage(lead.file) || '')}">
<meta name="twitter:card" content="summary_large_image">`;
}

export function mount(app) {
  preloadNear(app); // lazy photos start ~800 px before they scroll in (not under Save-Data)
}
