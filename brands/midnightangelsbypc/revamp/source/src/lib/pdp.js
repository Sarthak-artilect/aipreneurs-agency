// Product page data and shared state (DESIGN-DIRECTION §5 "Product"; CRO-SPEC P1–P19). One mapping point for the
// product page sections, so the Liquid port reads the same fields from `product` in sections/main-product.liquid.
// Facts: products.json (via data.js / catalogue.js) and content/products__pretty-gangsta-tshirt-pjs-by-pc.md, verbatim.
// State: the chosen size and quantity live here and are shared by the buy block, Make it a Match and the phone bar
// (event `pdp:change`), so the three never disagree.
import { getProduct, img, escapeHtml, formatPrice, lqipStyle } from './data.js';
import { cardData, materialOf, twinOf } from './catalogue.js';

export const HANDLE = 'pretty-gangsta-tshirt-pjs-by-pc';
export const product = () => getProduct(HANDLE);
export const card = () => cardData(HANDLE);
export const twin = () => { const t = twinOf(HANDLE); return t ? cardData(t) : null; };

/** Gallery order (§5 Product 2): daylight first, the night shots last. Indexes from the asset manifest (1-based).
 *  Fix round 2: the desktop grid shows the first four only (9 café, 4 flat lay, 5 camera, 6 warm stairwell); the
 *  blue-hour balcony (10) and the car shots (1, 7) sit in the phone rail's tail and the zoom viewer. 8 (red bucket hat)
 *  is Make it a Match's photo, so it stays out of the desktop grid and out of the phone's first screen. */
export const GALLERY = [9, 4, 5, 6, 8, 2, 10, 1, 3, 11, 7, 12];
const file = (i, h = HANDLE) => `${h}-${i}.webp`;

/** Facts quoted verbatim from the product description (products.json description_text). */
const spec = (re) => (product()?.description_text || '').match(re)?.[0]?.trim() || '';
export const facts = () => {
  const p = product();
  const d = p?.description_text || '';
  return {
    material: materialOf(p), // "Pure Cotton lycra (top) | Cotton Rayon (bottom)"
    color: d.match(/Color:\s*(.+?)(?=\s+Print:)/)?.[1] || '',
    print: d.match(/Print:\s*(.+?)(?=\s+Round Neck)/)?.[1] || '',
    neck: spec(/Round Neck Tshirt/),
    sleeve: d.match(/Sleeve:\s*(\w+)/)?.[1] || '',
    pyjamas: d.match(/Pyjamas:\s*(.+?\.)/)?.[1] || '',
    model: spec(/MODEL IS WEARING SIZE SMALL/),
    washing: d.match(/WASHING:\s*([A-Z ]+?)(?=\s+NOTE)/)?.[1] || '',
    note: d.match(/NOTE:-\s*(.+)$/)?.[1]?.trim() || '',
    intro: d.match(/^(.+?)(?= Experience)/)?.[1] || '',
    voice: 'Experience luxurious, loud, trend forward comfort', // the description's own line (minus "with our Limited Edition drop": run size unconfirmed)
  };
};

/** Highlights (§5 Product 6), the live page's four tiles; the fourth in the store-credit wording (owner decision 3). */
export const HIGHLIGHTS = ['Premium Soft Fabrics', 'Exclusive Hand Drawn Designs', 'No Shrinkage / No Colour Bleed', '15-day returns as store credit'];

/** Review as the live product page shows it (content/products__pretty-gangsta-tshirt-pjs-by-pc.md): "5 stars: 1 (100%)",
 *  "1 review", by Roshini. No date is in the crawl, so none is shown. */
export const REVIEW = {
  rating: '5.0', count: 1, name: 'Roshini', title: 'Just received these stunners',
  text: 'Amazing amazing amazing, what a bomb collection..completely in love bought all 6 new designs. Please keep launching more and more.',
};

/** Manufacturer and origin (content/products__…md "More Information"), verbatim. */
export const MADE_BY = {
  maker: 'Manufactured & Marketed by: Night Angels by PC. 2nd FLOOR, KHASRA NO.507, VILLAGE KHANDSA ROAD, SECTOR-37, 122004 Gurugram HR, India',
  origin: 'Country of Origin: India',
};

/** One gallery photo: 480 / 720 / full (scripts/pdp-images.mjs). */
export function photo(i, { h = HANDLE, eager = false, sizes = '(max-width: 767px) 260px, 30vw', cls = '', alt = '' } = {}) {
  const f = file(i, h);
  return `<img${cls ? ` class="${cls}"` : ''} src="${img(f)}" srcset="${img(f)} 480w, ${img(`w720/${f}`)} 720w, ${img(`w1080/${f}`)} 928w" sizes="${sizes}" width="928" height="1152" alt="${escapeHtml(alt)}" ${eager ? 'fetchpriority="high" loading="eager"' : 'loading="lazy"'} decoding="async">`;
}
export const photoLqip = (i, h = HANDLE) => lqipStyle(file(i, h));
export const zoomSrc = (i, h = HANDLE) => img(`w1080/${file(i, h)}`);

/* ---------- shared state: size + quantity ---------- */
export const state = { size: '', qty: 1 };
export function setState(patch) {
  Object.assign(state, patch);
  dispatchEvent(new CustomEvent('pdp:change', { detail: { ...state } }));
}
/** Bag payload for the chosen size and quantity (lib/ui.js reads data-add). */
export function payload(c = card(), size = state.size, qty = state.qty) {
  const v = c.variants.find((x) => x.size === size);
  return JSON.stringify({ handle: c.handle, title: c.name, line: c.line, price: v?.price ?? c.price, size, img: c.img?.small || null, qty });
}
/** "Add to bag · ₹1,799" (× quantity: the outcome and its price). */
export const addLabel = (qty = state.qty, c = card()) => `Add to bag · ${formatPrice(c.price * qty)}`;

/** The verbatim size chart as a table (brand.sizeCharts; content/pages__sizing-chart-…md). Used by the size-guide sheet
 *  (buy block) and inline in the details (§5 Product 7). `pick` highlights the chosen size's row. */
export function chartTable(ch, { id = '', pick = '' } = {}) {
  const row = { S: 'Small', M: 'Medium', L: 'Large' }[pick] || pick;
  return `<div class="chart" role="region" tabindex="0"${id ? ` id="${id}"` : ''} aria-label="${escapeHtml(ch.title)} size chart, in inches"><table>
    <caption class="visually-hidden">${escapeHtml(ch.title)} size chart, body measurements in inches</caption>
    <thead><tr>${ch.cols.map((c) => `<th scope="col">${escapeHtml(c)}</th>`).join('')}</tr></thead>
    <tbody>${ch.rows.map(([h, ...r]) => `<tr${h === row ? ' class="is-pick"' : ''} data-row="${escapeHtml(h)}"><th scope="row">${escapeHtml(h)}</th>${r.map((v) => `<td class="t-num">${escapeHtml(v)}</td>`).join('')}</tr>`).join('')}</tbody>
  </table></div>`;
}
/** "Size M · chest 36-38 in, waist 28-30 in" for the chosen size (verbatim chart values), or ''. */
export function fitLine(ch, size) {
  const name = { S: 'Small', M: 'Medium', L: 'Large' }[size] || size;
  const r = ch.rows.find(([h]) => h === name);
  return r ? `Size ${size}: chest ${r[1]} in, waist ${r[2]} in (body)` : '';
}
