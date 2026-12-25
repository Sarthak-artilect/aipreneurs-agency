// product page (Fragrance Liquid Laundry Detergent): sections in order (DESIGN-DIRECTION §5 Product), mirroring a
// Shopify template JSON (templates/product.json). Sections are prerendered into the page HTML at build
// (src/prerender.js). head(): the first gallery photo (the default pack, Brazilian Rosewood 1 L Bottle) preloaded with
// the SAME srcset / sizes as its <img> and fetchpriority="high" (the phone LCP) + the product share card.
import * as pdpMain from '../sections/pdp-main/section.js';
import * as pdpHighlights from '../sections/pdp-highlights/section.js';
import * as pdpOnce from '../sections/pdp-once/section.js';
import * as pdpDose from '../sections/pdp-dose/section.js';
import * as pdpDetails from '../sections/pdp-details/section.js';
import * as pdpReviews from '../sections/pdp-reviews/section.js';
import * as pdpFaq from '../sections/pdp-faq/section.js';
import * as pdpPairs from '../sections/pdp-pairs/section.js';
import * as pdpRecent from '../sections/pdp-recent/section.js';
import { preloadNear } from '../lib/motion.js';
import { meta } from '../lib/brand.js';
import { absoluteImage, escapeHtml, img, srcset } from '../lib/data.js';

export const sections = [pdpMain, pdpHighlights, pdpOnce, pdpDose, pdpDetails, pdpReviews, pdpFaq, pdpPairs, pdpRecent];

export function head() {
  const lead = pdpMain.leadPhoto();
  const preload = `<link rel="preload" as="image" href="${img(lead.file.replace(/\.webp$/, '-480.webp'))}" imagesrcset="${srcset(lead.file, lead.w)}" imagesizes="${pdpMain.SIZES}" fetchpriority="high">`;
  return `${preload}
<meta property="og:type" content="product">
<meta property="og:title" content="${escapeHtml(meta.product.title)}">
<meta property="og:description" content="${escapeHtml(meta.product.description)}">
<meta property="og:image" content="${escapeHtml(absoluteImage(lead.file) || '')}">
<meta property="og:image:width" content="${lead.w}">
<meta property="og:image:height" content="${lead.h}">
<meta property="product:price:amount" content="${lead.price}">
<meta property="product:price:currency" content="INR">
<meta name="twitter:card" content="summary_large_image">`;
}

export function mount(app) {
  preloadNear(app); // lazy photos start ~800 px before they scroll in (not under Save-Data)
}
