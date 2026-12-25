// product page (EL-005-058): sections in order (DESIGN-DIRECTION §5 Product), mirroring templates/product.json.
// Prerendered at build (src/prerender.js). Header and footer are mounted on every page.
//   #2–#3 pdp-main (breadcrumb, gallery with the stall tag and zoom, buy block: name, reviews, ₹999, quantity, Add to bag,
//   Buy now, policy line, delivery + pincode, payment marks, WhatsApp help, share; the handmade line) · #4 pdp-highlights
//   (open) · #5 pdp-hand-to-home (§4.7, the page's hero moment) · #6 pdp-details (Specifications open) · #7 pdp-reviews
//   · #8 pdp-faq · #9 pdp-shelf ("Next on the shelf") · #10 recently-viewed (this product left out) · #11 pdp-bar (the
//   phone buy bar).
// head(): this page's section CSS (inlined, lib/page-css.js), the LCP preload (gallery photo 1, …-2: the same srcset and
// sizes as its <img>, AVIF, fetchpriority high) and the share card. No modulepreload of the lazy chunks (vite.config.js).
import * as pdpMain from '../sections/pdp-main/section.js';
import * as pdpHighlights from '../sections/pdp-highlights/section.js';
import * as pdpHandToHome from '../sections/pdp-hand-to-home/section.js';
import * as pdpDetails from '../sections/pdp-details/section.js';
import * as pdpReviews from '../sections/pdp-reviews/section.js';
import * as pdpFaq from '../sections/pdp-faq/section.js';
import * as pdpShelf from '../sections/pdp-shelf/section.js';
import * as recentlyViewed from '../sections/recently-viewed/section.js';
import * as pdpBar from '../sections/pdp-bar/section.js';
import { preloadImage, absoluteImage, escapeHtml } from '../lib/data.js';
import { meta } from '../lib/brand.js';
import { inlineCss } from '../lib/page-css.js';
import { galleryPhotos } from '../lib/pdp.js';
// This page's own section CSS, inlined into its HTML (styles/sections.js PAGE_ONLY): home and collection never block on it.
import cssMain from '../sections/pdp-main/section.css?raw';
import cssHighlights from '../sections/pdp-highlights/section.css?raw';
import cssHandToHome from '../sections/pdp-hand-to-home/section.css?raw';
import cssDetails from '../sections/pdp-details/section.css?raw';
import cssReviews from '../sections/pdp-reviews/section.css?raw';
import cssFaq from '../sections/pdp-faq/section.css?raw';
import cssShelf from '../sections/pdp-shelf/section.css?raw';
import cssBar from '../sections/pdp-bar/section.css?raw';

const HANDLE = 'sheesham-wood-square-spice-box-with-spoon-9-compartments-el-005-058';

export const sections = [
  pdpMain, pdpHighlights, pdpHandToHome, pdpDetails, pdpReviews, pdpFaq, pdpShelf,
  { section: recentlyViewed, data: { track: 'pdp_pairs_add', exclude: HANDLE } },
  pdpBar,
];

// head() runs at build only (the trim plugin makes it SSR-only): catalogue calls stay inside it.
export function head() {
  const [photo] = galleryPhotos();
  return `${inlineCss(cssMain, cssHighlights, cssHandToHome, cssDetails, cssReviews, cssFaq, cssShelf, cssBar)}
${preloadImage(photo, { sizes: pdpMain.GAL_SIZES, widths: pdpMain.GAL_WIDTHS, avif: true, full: true })}
<meta property="og:type" content="product">
<meta property="og:site_name" content="ExclusiveLane">
<meta property="og:title" content="${escapeHtml(meta.product.title)}">
<meta property="og:description" content="${escapeHtml(meta.product.description)}">
<meta property="og:image" content="${escapeHtml(absoluteImage(photo.file) || '')}">
<meta name="twitter:card" content="summary_large_image">`;
}
