// home page: sections in order (DESIGN-DIRECTION §5 Home). Each entry is a section module or { section, data },
// mirroring a Shopify template JSON (templates/index.json). Sections are prerendered into the page HTML at build
// (src/prerender.js). head(): the LCP photo's preload (AVIF, fetchpriority high), the once-per-session switch for the
// opening (§4.2, 0.2 KB inline) and the share card.
//   #2–#4 hero-lane (Into the Lane: frame 0 with the trust strip, the street, the "Pick a lane" end frame, the phone bar)
//   #4 pick-a-lane (the wider lanes) · #5 best-sellers · #6 kitchen-lane · #7 karigars · #8 art-forms · #9 proof
//   #10 gifts · #11 story · #12 faq · #13 capture · #14 lane-end. Header and footer are mounted on every page.
import * as heroLane from '../sections/hero-lane/section.js';
import * as pickALane from '../sections/pick-a-lane/section.js';
import * as bestSellers from '../sections/best-sellers/section.js';
import * as kitchenLane from '../sections/kitchen-lane/section.js';
import * as karigars from '../sections/karigars/section.js';
import * as artForms from '../sections/art-forms/section.js';
import * as proof from '../sections/proof/section.js';
import * as gifts from '../sections/gifts/section.js';
import * as story from '../sections/story/section.js';
import * as faq from '../sections/faq/section.js';
import * as capture from '../sections/capture/section.js';
import * as laneEnd from '../sections/lane-end/section.js';
import { getProduct, imageAt, preloadImage, absoluteImage, escapeHtml } from '../lib/data.js';
import { meta } from '../lib/brand.js';
import { HERO } from '../lib/curation.js';

export const sections = [heroLane, pickALane, bestSellers, kitchenLane, karigars, artForms, proof, gifts, story, faq, capture, laneEnd];

// head() runs at build only (the trim plugin makes it SSR-only): catalogue calls stay inside it.
export function head() {
  const photo = imageAt(getProduct(HERO[0]), HERO[1]);
  return `${preloadImage(photo, { sizes: heroLane.HERO_SIZES, avif: true, full: heroLane.HERO_FULL })}
<script>try{if(sessionStorage.getItem('el_open')||location.hash)document.documentElement.classList.add('seen')}catch(e){}</script>
<meta property="og:type" content="website">
<meta property="og:site_name" content="ExclusiveLane">
<meta property="og:title" content="${escapeHtml(meta.home.title)}">
<meta property="og:description" content="${escapeHtml(meta.home.description)}">
<meta property="og:image" content="${escapeHtml(absoluteImage(photo.file) || '')}">
<meta name="twitter:card" content="summary_large_image">`;
}
