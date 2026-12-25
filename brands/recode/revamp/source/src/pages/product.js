// product page (Velvet Vibes Lip Crayon): sections in order (DESIGN-DIRECTION §5 Product rows 1–8; header and footer
// are the shared shell). Mirrors a Shopify template JSON (templates/product.json). No GSAP on this page (§3 Load order).
// product-main (gallery, buy panel, pincode check, sticky phone bar) is prerendered into the page HTML
// (<!--ssr:product-main-->) and adopted by main.js.
import * as main from '../sections/product-main/section.js';
import * as details from '../sections/product-details/section.js';
import * as reviews from '../sections/product-reviews/section.js';
import * as pairs from '../sections/pairs-with/section.js';

export const sections = [main, details, reviews, pairs];
