// Collection page (shapewear): sections in order (DESIGN-DIRECTION §5 Collection). Each entry is a section module or
// { section, data }, mirroring a Shopify template JSON (templates/collection.json). Row 1 (header) and the footer
// are the shared sections mounted by main.js. Rows 4–6 (outfit chips, filters, grid) are one Shopify section.
import * as title from '../sections/collection-title/section.js';
import * as note from '../sections/returns-note/section.js';
import * as grid from '../sections/collection-grid/section.js';
import * as legend from '../sections/compression-legend/section.js';
import * as fabric from '../sections/fabric-note/section.js';
import * as faq from '../sections/collection-faq/section.js';
import '../sections/collection-title/section.css';
import '../sections/returns-note/section.css';
import '../sections/collection-grid/section.css';
import '../sections/compression-legend/section.css';
import '../sections/fabric-note/section.css';
import '../sections/collection-faq/section.css';
import { preloadNear } from '../lib/motion.js';

export const sections = [title, note, grid, legend, fabric, faq];

export function mount(app) {
  preloadNear(app);
  // After the page has loaded, warm the grid's first photos in idle time so fast scrolls never meet a blur.
  // (Hover photos stay lazy: phones never show them.)
  const warm = () => app.querySelectorAll('.cgrid .pcard__img:not(.pcard__img--alt)[loading="lazy"]').forEach((i) => { i.loading = 'eager'; });
  const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 600));
  if (document.readyState === 'complete') idle(warm); else addEventListener('load', () => idle(warm), { once: true });
}
