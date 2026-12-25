// Collection page template: Luna and Solaris (DESIGN-DIRECTION §5, Collection; design/CRO-SPEC.md, Collection).
// The collection comes from <body data-collection>; the sky is locked to the collection's own sky via
// <html data-sky-lock>. Luna is the approved reference; Solaris reuses every section in the day sky.
// Sections mirror a Shopify collection template: banner, product grid (filters, sort, quick add, trust strip,
// proof), gifting band, recently viewed, crossover CTA (the page always ends with a next step).
import '../styles/card.css';
import '../sections/luna-header/section.css';
import '../sections/collection-grid/section.css';
import '../sections/collection-gift/section.css';
import '../sections/recently-viewed/section.css';
import '../sections/cross-eclipse/section.css';

import * as header from '../sections/luna-header/section.js';
import * as grid from '../sections/collection-grid/section.js';
import * as gift from '../sections/collection-gift/section.js';
import * as recent from '../sections/recently-viewed/section.js';
import * as cross from '../sections/cross-eclipse/section.js';
import { preloadNear } from '../lib/motion.js';

const handle = document.body.dataset.collection || 'luna';
const sky = handle === 'luna' ? 'luna' : 'sol';
const other = handle === 'luna' ? 'solaris' : 'luna';

export const sections = [
  { section: header, data: { handle, sky } },
  { section: grid, data: { handle, sky } },
  { section: gift, data: { handle, sky } }, // gifting entry: applies the grid's "Under ₹3,000" filter
  { section: recent, data: { sky } }, // hidden until the visitor has viewed a piece this session
  { section: cross, data: { to: other, sky } },
];

export function mount(app) {
  preloadNear(app);
}
