// collection page (best-lipsticks): sections in order (DESIGN-DIRECTION §5 Collection rows 1–5; header and footer are
// the shared shell). Mirrors a Shopify template JSON (templates/collection.json). No GSAP on this page (§3 Load order).
// The shelf (rows 1–3: header, sticky chips + swipe ribbon, trust, grid) is prerendered into the page HTML
// (<!--ssr:collection-shelf-->) and adopted by main.js.
import * as shelf from '../sections/collection-shelf/section.js';
import * as recent from '../sections/recently-viewed/section.js';
import * as service from '../sections/service-band/section.js';

export const sections = [shelf, recent, service];
