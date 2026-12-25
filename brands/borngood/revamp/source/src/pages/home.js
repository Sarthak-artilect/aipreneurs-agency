// home page: sections in order (DESIGN-DIRECTION §5 Home). Each entry is a section module or { section, data },
// mirroring a Shopify template JSON (templates/index.json). Sections are prerendered into the page HTML at build
// (src/prerender.js). head(): the laundry hero photo's preload with fetchpriority="high" (the phone LCP, §4 budget).
import * as waveWash from '../sections/wave-wash/section.js';
import * as homeTrust from '../sections/home-trust/section.js';
import * as roomTiles from '../sections/room-tiles/section.js';
import * as bestSellers from '../sections/best-sellers/section.js';
import * as proofWall from '../sections/proof-wall/section.js';
import * as bottleOnce from '../sections/bottle-once/section.js';
import * as goodFeedback from '../sections/good-feedback/section.js';
import * as founder from '../sections/founder/section.js';
import * as homeFaq from '../sections/home-faq/section.js';
import * as capture from '../sections/capture/section.js';
import * as cleanDay from '../sections/clean-day/section.js';
import { preloadNear } from '../lib/motion.js';
import { meta } from '../lib/brand.js';
import { absoluteImage, escapeHtml, ROOT } from '../lib/data.js';

export const sections = [waveWash, homeTrust, roomTiles, bestSellers, proofWall, bottleOnce, goodFeedback, founder, homeFaq, capture, cleanDay];

// Share card: the live title and description (source/pages.json) with the laundry hero photo, as an absolute URL
// (PREVIEW_ORIGIN at build, else the store's own CDN copy of that photo).
const og = () => `<meta property="og:type" content="website">
<meta property="og:title" content="${escapeHtml(meta.home.title)}">
<meta property="og:description" content="${escapeHtml(meta.home.description)}">
<meta property="og:image" content="${escapeHtml(absoluteImage('fragrance-detergents-1.webp') || '')}">
<meta property="og:image:width" content="1125">
<meta property="og:image:height" content="1300">
<meta name="twitter:card" content="summary_large_image">`;

// the kinetic word in the hero uses the display cut of Bricolage (styles/tokens.css): preloaded here only
const displayFont = () => `<link rel="preload" href="${ROOT}fonts/bricolage-grotesque-display-latin.woff2" as="font" type="font/woff2" crossorigin>`;
export const head = () => `${waveWash.heroPreload()}\n${displayFont()}\n${og()}`;

export function mount(app) {
  preloadNear(app); // lazy photos start ~800 px before they scroll in (not under Save-Data)
}
