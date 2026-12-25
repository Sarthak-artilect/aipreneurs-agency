// home page: sections in order (SELL-PLAN home, PM pass 2026-11-26; header and footer are the shared shell).
// Each entry is a section module or { section, data }, mirroring a Shopify template JSON (templates/index.json).
// Home loads GSAP (main.js reads this flag) for the timed moments in glitter-pixel and true-stay; nothing pins or scrubs.
// The hero is prerendered into index.html (<!--ssr:hero-swipes-->) and adopted by main.js.
import * as hero from '../sections/hero-swipes/section.js';
import * as proof from '../sections/proof-strip/section.js';
import * as doors from '../sections/shop-doors/section.js';
import * as moods from '../sections/moods/section.js';
import * as best from '../sections/bestsellers/section.js';
import * as trueStay from '../sections/true-stay/section.js';
import * as glitterPixel from '../sections/glitter-pixel/section.js';
import * as band from '../sections/brand-band/section.js';
import * as findUs from '../sections/find-us/section.js';
import * as service from '../sections/service-band/section.js';

export const gsap = true;
export const sections = [hero, best, proof, findUs, moods, doors, trueStay, band, glitterPixel, service];
