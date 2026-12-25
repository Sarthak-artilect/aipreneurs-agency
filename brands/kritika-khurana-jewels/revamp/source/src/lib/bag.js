// Mock bag state (preview only). Shopify port: the Ajax Cart API (/cart/add.js, /cart/change.js) behind
// snippets/cart-drawer.liquid. Lines are { id: variantId, handle, qty }, kept for the session (sessionStorage).
// Prices are read from products.json at render time, so the bag can never show a price the source does not.
import { getProduct, variantsOf, defaultVariant } from './data.js';

const KEY = 'kk-bag-v2';
export const MAX_QTY = 10;

function read() {
  try {
    const raw = JSON.parse(sessionStorage.getItem(KEY) || '[]');
    return Array.isArray(raw) ? raw.filter((l) => l && getProduct(l.handle) && l.qty > 0) : [];
  } catch { return []; }
}
function write(lines, detail = {}) {
  try { sessionStorage.setItem(KEY, JSON.stringify(lines)); } catch {}
  window.dispatchEvent(new CustomEvent('bag:change', { detail: { count: count(lines), ...detail } }));
}
const count = (lines) => lines.reduce((n, l) => n + l.qty, 0);

/** Lines enriched with product, variant and prices. */
export function bagLines() {
  return read().map((l) => {
    const p = getProduct(l.handle);
    const vs = variantsOf(p);
    const v = vs.find((x) => x.id === l.id) || defaultVariant(p);
    return { ...l, p, v, variants: vs, unit: v?.price ?? p.price_min, total: (v?.price ?? p.price_min) * l.qty };
  });
}
export const bagCount = () => count(read());
export const bagSubtotal = () => bagLines().reduce((s, l) => s + l.total, 0);

/** Add a product (default variant unless variantId is given). Returns the line id. */
export function addItem(handle, { variantId, qty = 1 } = {}) {
  const p = getProduct(handle);
  if (!p) return null;
  const v = (variantId && variantsOf(p).find((x) => x.id === String(variantId))) || defaultVariant(p);
  const id = v ? v.id : handle;
  const lines = read();
  const line = lines.find((l) => l.id === id);
  if (line) line.qty = Math.min(MAX_QTY, line.qty + qty);
  else lines.push({ id, handle, qty: Math.min(MAX_QTY, qty) });
  write(lines, { added: id });
  return id;
}
export function setQty(id, qty) {
  const lines = read();
  const line = lines.find((l) => l.id === id);
  if (!line) return;
  line.qty = Math.max(1, Math.min(MAX_QTY, qty));
  write(lines);
}
export function removeItem(id) {
  write(read().filter((l) => l.id !== id), { removed: id });
}
/** Switch a line to another variant of the same product (merges if that variant is already in the bag). */
export function changeVariant(id, nextId) {
  const lines = read();
  const line = lines.find((l) => l.id === id);
  if (!line || id === nextId) return;
  const other = lines.find((l) => l.id === nextId);
  if (other) { other.qty = Math.min(MAX_QTY, other.qty + line.qty); lines.splice(lines.indexOf(line), 1); }
  else line.id = nextId;
  write(lines);
}
