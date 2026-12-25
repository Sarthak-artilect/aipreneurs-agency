// Card data for every product (DESIGN-DIRECTION §5 "Card data everywhere"): one shape for cards, search rows, the size
// sheet and the bag. Facts only from products.json (via data.js); review counts only where the live collection shows
// them; no stars without a rating value; at most one badge ("Sale", where compare-at is really higher).
// Shopify port: the same fields come from product objects in snippets/product-card.liquid.
import { products, getProduct, productImages, curation, reviewCounts, escapeHtml } from './data.js';

const SKIP = new Set(['OPTIONS_HIDDEN_PRODUCT']); // personalise-your-nightwear: an app add-on, not a product (missing.md)
const LINE_SUFFIX = /\s*-\s*(Tshirt PJs by PC|Sweatshirt PJs by PC)\s*$/i;

/** "Material: …" verbatim from the description (the value only, up to the next spec label). */
export function materialOf(p) {
  return (p.description_text || '').match(/\bMaterial\s*:\s*:?\s*(.+?)(?=\s+(?:Colou?r|Product Name|Print|Design|Pocket|Front)\b)/)?.[1]?.trim() || ''; // "Material:" with its colon (not "materials,")
}

/** A store category that names a fabric the product's own Material line does not ("Butterfly Cotton Nightwear" is filed
 *  under "Satin Nightwear" but is Cotton Rayon): show no category line (only the size range) until the store fixes it;
 *  never a label the store did not assign (collection fix round 3, fact check; open question in brand.js). */
function categoryLine(p) {
  const cat = p.category || '';
  const fab = cat.match(/\b(satin|velvet)\b/i)?.[1];
  const mat = materialOf(p);
  if (!fab || !mat || new RegExp(`\\b${fab}\\b`, 'i').test(mat)) return cat;
  return '';
}

/** "Pretty Gangsta - Tshirt PJs by PC" → { name: "Pretty Gangsta", line: "Tshirt PJs by PC" }. Drops the suffix (audit C-7). */
export function splitTitle(p) {
  const t = p.title.trim();
  const m = t.match(LINE_SUFFIX);
  if (m) return { name: t.replace(LINE_SUFFIX, '').trim(), line: m[1] };
  const [name, rest] = t.split(/\s*\|\s*/);
  return { name: name.trim(), line: rest ? rest.trim() : categoryLine(p) };
}

/** "S–3XL" from the Size option (first–last as the store orders them). */
export function sizeRange(p) {
  const o = p.options?.find((x) => /size/i.test(x.name));
  if (!o || !o.values.length) return '';
  return o.values.length === 1 ? o.values[0] : `${o.values[0]}–${o.values[o.values.length - 1]}`;
}

const pick = (list, index) => list.find((m) => m.index === index) || null;
const cardImg = (m) => m && { file: m.file, small: `c/${m.file}`, thumb: `t/${m.file}`, width: m.width, height: m.height };

/** The kids twin of a women's T-shirt PJs set, if the store sells one (products.json). */
export function twinOf(handle = '') {
  if (/-kids-/.test(handle) || !/-tshirt-pjs-by-pc$/.test(handle)) return null;
  return getProduct(handle.replace(/-tshirt-pjs-by-pc$/, '-kids-tshirt-pjs-by-pc'));
}

const cache = new Map();
/** Card data for a product (or handle). Null for non-products. */
export function cardData(pOrHandle) {
  const p = typeof pOrHandle === 'string' ? getProduct(pOrHandle) : pOrHandle;
  if (!p || SKIP.has(p.category)) return null;
  if (cache.has(p.handle)) return cache.get(p.handle);
  const { name, line } = splitTitle(p);
  const imgs = productImages(p);
  const cur = curation[p.handle] || {};
  const [a, b] = cur.img || [1, 2];
  const i1 = pick(imgs, a) || imgs[0] || null;
  const i2 = pick(imgs, b) || (imgs[1] !== i1 ? imgs[1] : null) || null;
  const variants = (p.variants || []).map((v) => ({ size: v.title, price: v.price, compare: v.compare_at_price, available: v.available }));
  const price = p.price_min;
  const compare = Math.max(0, ...variants.map((v) => (v.compare && v.compare > v.price ? v.compare : 0))) || null; // lower compare-at = data error (audit H-9)
  const sizeOpt = p.options?.find((x) => /size/i.test(x.name));
  const sizes = sizeOpt ? sizeOpt.values : [];
  const c = {
    handle: p.handle, title: p.title, name, line, category: p.category,
    price, from: p.price_min !== p.price_max, compare, sale: Boolean(p.on_sale && compare && compare > price),
    sizes, range: sizeRange(p), variants, available: p.available !== false && variants.some((v) => v.available),
    oneSize: variants.length <= 1 || (sizes.length === 0),
    reviews: reviewCounts.get(p.title.trim()) || 0,
    img: i1 && { ...cardImg(i1), alt: altText(p, name, line) },
    img2: cardImg(i2),
    origin: cur.origin || [50, 36],
    live: `/products/${p.handle}`,
    twin: null,
  };
  cache.set(p.handle, c);
  const t = twinOf(p.handle);
  if (t) c.twin = t.handle;
  return c;
}

/** Alt text from the product name plus attributes the description states (Color: line), never invented. */
function altText(p, name, line) {
  const color = (p.description_text || '').match(/Colou?r:\s*([^.]*?)(?=\s+(?:Print|Design|Front|Collar|Round|Sleeve|Pyjamas|Material|MODEL|WASHING|Fit|Neck|NOTE|Product Name|Size|Pocket)\b|$)/i)?.[1]?.trim();
  // The line is named only when it is part of the title ("Amalfi - Tshirt PJs by PC"); a category line would repeat
  // the name ("Hearts On Display Nightwear Printed Nightwear").
  let named = LINE_SUFFIX.test(p.title) ? `${name} ${line.replace(/ by PC$/i, '')}` : name;
  // "Magenta | Classic Satin Nightwear": the name is the colour, so use the full title ("Magenta Classic Satin Nightwear").
  if (color && named.trim().toLowerCase() === color.trim().toLowerCase()) named = p.title.split('|').map((x) => x.trim()).filter(Boolean).join(' ');
  return [named, color ? color.replace(/\s+/g, ' ') : ''].filter(Boolean).join(', ');
}

/** Bag payload for one size of a product (lib/ui.js addToBag). */
export function addPayload(c, size = '', qty = 1) {
  const v = c.variants.find((x) => x.size === size) || c.variants[0];
  return escapeHtml(JSON.stringify({ handle: c.handle, title: c.name, line: c.line, price: v?.price ?? c.price, size: c.oneSize ? '' : size, img: c.img?.small || null, qty }));
}

/** Every sellable product (search index), in products.json order. */
export const allCards = () => products.map(cardData).filter(Boolean);
/** Cards for a list of handles (skips missing). */
export const cardsFor = (handles) => handles.map(cardData).filter(Boolean);
