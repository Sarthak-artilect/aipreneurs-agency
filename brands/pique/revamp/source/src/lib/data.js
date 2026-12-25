// Data loader: every fact comes from clients/pique/source via the @source alias (bundled at build time).
// Pique is an unlaunched SaaS with no store data: source/products.json, collections.json and navigation.json are empty,
// so the facts layer is source/brand.json (transcribed from brief/pique-brief.png). Sections import from here and
// brand.js, never from @source directly, so a port has one mapping point.
import facts from '@source/brand.json';
import client from '@client';

export { facts, client };

export const LIVE_ORIGIN = client.liveOrigin;
export const NEEDS_INPUT = '[needs client input]';
/** Visible placeholder for a fact the client has not supplied. */
export const needsInput = (label = '') =>
  `<span class="needs-input">${label ? `[needs client input: ${escapeHtml(label)}]` : NEEDS_INPUT}</span>`;
/** Visible tag on illustrative UI copy (owner decision 2: demo content always tagged). Neutral grey; amber is only for gaps. */
export const sampleTag = (word = 'Sample') => `<span class="tag-sample">${escapeHtml(word)}</span>`;

/* ---------- Paths ---------- */
export const ROOT = (typeof document !== 'undefined' && document.documentElement.dataset.root) || './';
export const img = (file) => `${ROOT}img/${file}`;

/* ---------- Formatting ---------- */
const nf = new Intl.NumberFormat(client.locale || 'en-IN');
/** 1248 -> "1,248" (sample dashboard numbers only). */
export const formatNumber = (n) => nf.format(n);
/** No prices exist (source/missing.md). Kept for the starter contract: never call with an invented number. */
export const formatPrice = (n) => new Intl.NumberFormat(client.locale || 'en-IN', { style: 'currency', currency: client.currency || 'INR', maximumFractionDigits: 0 }).format(n);
export function escapeHtml(s = '') {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
/** "Comments Triggered" -> "comments-triggered" */
export const slugify = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
