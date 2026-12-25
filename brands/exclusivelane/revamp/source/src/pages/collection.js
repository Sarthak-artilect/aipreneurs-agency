// collection page (spice-boxes): sections in order (DESIGN-DIRECTION §5 Collection), mirroring templates/collection.json.
// Prerendered at build (src/prerender.js). Header and footer are mounted on every page.
//   #2–#3 coll-header (breadcrumb + the "Spice Boxes" signboard, count, line) · #4–#5 box-chooser ("Which box is mine?"
//   chips, Filter & sort sheet, trust line, the docked title: phone bar / wide dock) · #6 coll-grid (20 stall cards)
//   #7 compare (side by side) · #8 coll-faq · #9 next-lane · #10 recently-viewed. C7 bundles: dropped (none exists).
// head(): this page's section CSS (inlined, lib/page-css.js), the LCP card photo's preload (the first card, the same
// srcset and sizes as its <img>) and the share card.
import * as collHeader from '../sections/coll-header/section.js';
import * as boxChooser from '../sections/box-chooser/section.js';
import * as collGrid from '../sections/coll-grid/section.js';
import * as compare from '../sections/compare/section.js';
import * as collFaq from '../sections/coll-faq/section.js';
import * as nextLane from '../sections/next-lane/section.js';
import * as recentlyViewed from '../sections/recently-viewed/section.js';
import { productsIn, cardImages, preloadImage, absoluteImage, escapeHtml } from '../lib/data.js';
import { meta } from '../lib/brand.js';
import { SIZES, CARD_WIDTHS } from '../lib/components/stall-card.js';
import { inlineCss } from '../lib/page-css.js';
// This page's own section CSS, inlined into its HTML (styles/sections.js PAGE_ONLY): home never blocks on it.
import cssHeader from '../sections/coll-header/section.css?raw';
import cssChooser from '../sections/box-chooser/section.css?raw';
import cssGrid from '../sections/coll-grid/section.css?raw';
import cssCompare from '../sections/compare/section.css?raw';
import cssFaq from '../sections/coll-faq/section.css?raw';
import cssNext from '../sections/next-lane/section.css?raw';

export const sections = [collHeader, boxChooser, collGrid, compare, collFaq, nextLane, { section: recentlyViewed, data: { track: 'collection_card_add' } }];

// main.js awaits this with the motion chunk, before the sections mount (fix round 3): a chip tapped before then replays
// with Flip already loaded. Its file is modulepreloaded in this page's head (scripts/warm-chunks-plugin.mjs).
export const ready = (motion) => motion.loadFlip();

// head() runs at build only (the trim plugin makes it SSR-only): catalogue calls stay inside it.
export function head() {
  const [first] = cardImages(productsIn('spice-boxes')[0]);
  return `${inlineCss(cssHeader, cssChooser, cssGrid, cssCompare, cssFaq, cssNext)}
${preloadImage(first, { sizes: SIZES, widths: CARD_WIDTHS, avif: true })}
<meta property="og:type" content="website">
<meta property="og:site_name" content="ExclusiveLane">
<meta property="og:title" content="${escapeHtml(meta.collection.title)}">
<meta property="og:description" content="${escapeHtml(meta.collection.description)}">
<meta property="og:image" content="${escapeHtml(absoluteImage(first.file) || '')}">
<meta name="twitter:card" content="summary_large_image">`;
}
