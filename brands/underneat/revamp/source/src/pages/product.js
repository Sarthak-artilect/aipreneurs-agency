// Product page (strapless-butt-lifting-bodysuit): sections in order (DESIGN-DIRECTION §5 Product). Each entry is a
// section module or { section, data }, mirroring a Shopify template JSON (templates/product.json). Row 1 (header) and
// row 11 (footer) are the shared sections mounted by main.js. Rows 2–3 (gallery, buy panel) are one Shopify section
// (main-product); row 5 (size sheet) is the shared dialog in lib/sheet.js plus the in-page chart in pdp-fit.
// pdp-nine is the Nine to Nine hinge (§1, §4.1): the page turns evening there, and details, pairings and reviews
// below it paint evening themselves (data-scheme="evening").
import * as main from '../sections/pdp-main/section.js';
import * as fit from '../sections/pdp-fit/section.js';
import * as how from '../sections/pdp-how/section.js';
import * as nine from '../sections/pdp-nine/section.js';
import * as details from '../sections/pdp-details/section.js';
import * as pair from '../sections/pdp-pair/section.js';
import * as reviews from '../sections/pdp-reviews/section.js';
import * as bagbar from '../sections/pdp-bagbar/section.js';
import '../sections/pdp-main/section.css';
import '../sections/pdp-fit/section.css';
import '../sections/pdp-how/section.css';
import '../sections/pdp-nine/section.css';
import '../sections/pdp-details/section.css';
import '../sections/pdp-pair/section.css';
import '../sections/pdp-reviews/section.css';
import '../sections/pdp-bagbar/section.css';
import { preloadNear } from '../lib/motion.js';
import { primeCardImages } from '../lib/card.js';

export const sections = [main, fit, how, nine, details, pair, reviews, bagbar];

export function mount(app) {
  preloadNear(app);
  primeCardImages(app);
}
