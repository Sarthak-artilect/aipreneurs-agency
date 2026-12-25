// Recently viewed products (preview: sessionStorage). Shopify port: a small localStorage script in
// snippets/recently-viewed.liquid that renders cards via the Section Rendering API.
// Shared by the collection page (sections/recently-viewed) and the product page (recordView on load).
// A "view" = the visitor opened a product page here, or followed a product link to the live store.
import { getProduct } from './data.js';

const KEY = 'kk-recent-v1';
const MAX = 8;

function read() {
  try {
    const raw = JSON.parse(sessionStorage.getItem(KEY) || '[]');
    return Array.isArray(raw) ? raw.filter((h) => typeof h === 'string' && getProduct(h)) : [];
  } catch { return []; }
}

/** Put a product handle at the front of the list (deduplicated, capped). */
export function recordView(handle) {
  if (!getProduct(handle)) return;
  const list = [handle, ...read().filter((h) => h !== handle)].slice(0, MAX);
  try { sessionStorage.setItem(KEY, JSON.stringify(list)); } catch {}
  window.dispatchEvent(new CustomEvent('recent:change', { detail: { handle } }));
}

/** Products viewed this session, most recent first. `exclude`: handles to leave out (e.g. the current PDP). */
export function recentProducts({ exclude = [], limit = MAX } = {}) {
  return read().filter((h) => !exclude.includes(h)).slice(0, limit).map(getProduct);
}

/** Product handle from a preview or live-store product URL/path, or null. */
export function handleFromHref(href = '') {
  const m = String(href).match(/\/products\/([^/?#]+)/);
  return m && getProduct(m[1]) ? m[1] : null;
}
