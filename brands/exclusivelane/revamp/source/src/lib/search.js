// Search overlay (CRO-SPEC S4; DESIGN-DIRECTION §5 Shell "Search"): a word match over every crawled product, in-stock
// first (the store's best-selling order), sold-out ones after them, marked "Sold out" with no add. Results are stall cards in their row
// form with quick add (data-track "search_card_add"). Suggestions: Spice boxes · Warli · Table lamps · Brass.
// Lazy chunk, fetched on the first tap (or hover) of a [data-search-open] button; the index is search-index.json
// (in-stock rows, ≤ 40 KB gz) and search-sold.json (sold-out names), emitted at build, each fetched once. Shopify port: assets/search.js on the Predictive Search API.
import { escapeHtml } from './data.js';
import { readIndex, readSold, toast } from './ui.js';
import { stallCard, fromIndex } from './components/stall-card.js';
import { stopScroll, startScroll } from './motion-base.js';

const SUGGEST = ['Spice boxes', 'Warli', 'Table lamps', 'Brass']; // lib/curation.js SEARCH_SUGGESTIONS (render-time only there)
const MAX = 40;
let root, input, results, status, chips, index = [], inStockN = 0, opener = null;
const html = document.documentElement;

function build() {
  root = document.createElement('div');
  root.className = 'srch';
  root.dataset.section = 'search';
  root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-label', 'Search products');
  root.hidden = true;
  root.innerHTML = `
<div class="srch__scrim" data-srch-close></div>
<div class="srch__panel">
  <form class="srch__bar" role="search" data-srch-form>
    <svg class="srch__icon" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>
    <input class="srch__in" type="search" name="q" autocomplete="off" spellcheck="false" enterkeyhint="search" placeholder="Search spice boxes, lamps, Warli…" aria-label="Search products">
    <button class="icon-btn" type="button" data-srch-close><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg><span class="visually-hidden">Close search</span></button>
  </form>
  <div class="srch__chips" data-srch-chips><span class="t-eyebrow">Try</span>${SUGGEST.map((s) => `<button class="srch__chip" type="button" data-q="${escapeHtml(s)}">${escapeHtml(s)}</button>`).join('')}</div>
  <p class="srch__status" data-srch-status aria-live="polite"></p>
  <div class="srch__scroll"><ul class="srch__list" role="list" data-srch-results></ul></div>
</div>`;
  document.body.append(root);
  input = root.querySelector('.srch__in');
  results = root.querySelector('[data-srch-results]');
  status = root.querySelector('[data-srch-status]');
  chips = root.querySelector('[data-srch-chips]');
  root.querySelectorAll('[data-srch-close]').forEach((b) => b.addEventListener('click', () => close()));
  root.querySelector('[data-srch-form]').addEventListener('submit', (e) => { e.preventDefault(); run(); input.blur(); });
  input.addEventListener('input', run);
  chips.addEventListener('click', (e) => { const c = e.target.closest('[data-q]'); if (c) { input.value = c.dataset.q; run(); input.focus(); } });
  root.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') return close();
    if (e.key !== 'Tab') return;
    const f = [...root.querySelectorAll('a[href], button:not([disabled]), input')];
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  // An add closes the overlay first, so only one dialog is ever open; a product link closes it too.
  results.addEventListener('click', (e) => {
    if (e.target.closest('[data-add]')) close({ refocus: false });
    else if (e.target.closest('a.card__link')) close({ refocus: false });
  });
}

const norm = (s) => String(s || '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[()|,·/&+'’‘-]/g, ' ').replace(/\s+/g, ' ').trim();
// Plural-tolerant word test: "boxes" finds "box", "lamps" finds "lamp".
const stem = (w) => w.replace(/(es|s)$/, '');
function run() {
  const raw = input.value.trim();
  const q = norm(raw);
  chips.hidden = !!q;
  if (!q) { results.innerHTML = ''; status.textContent = hint(); return; }
  const words = q.split(' ').map(stem).filter(Boolean);
  // Ranked (fix round 2): in stock first, then pieces whose NAME holds the words (all, then some) above pieces that
  // match only in their spec, tag or description words ("brass" lists brass boxes before an iron planter's mention);
  // ties keep the index's order, the store's best-selling order (fix round 3, lib/catalog.js searchIndex).
  const hits = index.map((r, i) => {
    const hay = r._hay ??= norm(`${r.n} ${r.s || ''} ${r.g || ''} ${r.k || ''}`);
    if (!words.every((w) => hay.includes(w))) return null;
    const name = r._name ??= norm(r.n);
    const t = words.filter((w) => name.includes(w)).length;
    return { r, i, t: t === words.length ? 2 : t ? 1 : 0 };
  }).filter(Boolean).sort((x, y) => (y.r.a - x.r.a) || (y.t - x.t) || (x.i - y.i)).map((x) => x.r);
  const live = hits.filter((r) => r.a).length;
  results.innerHTML = hits.slice(0, MAX).map((r) => stallCard(fromIndex(r), { variant: 'row', track: 'search_card_add', headingTag: 'h3' })).join('');
  status.textContent = hits.length
    ? `${live} in stock${hits.length > live ? `, ${hits.length - live} sold out` : ''} for “${raw}”${hits.length > MAX ? `. Showing the first ${MAX}` : ''}`
    : `Nothing matches “${raw}”. Try spice boxes, Warli, table lamps or brass.`;
}
const hint = () => (index.length ? `${inStockN} pieces in stock. Type a name, a material or an art form.` : 'Loading the catalogue…');

/** open({ q }): the overlay, optionally with a query. */
export async function open({ q = '' } = {}) {
  if (!root) build();
  if (root.hidden) {
    opener = document.activeElement;
    root.hidden = false;
    html.classList.add('dialog-open');
    dispatchEvent(new CustomEvent('dialog:change'));
    stopScroll();
    requestAnimationFrame(() => { root.classList.add('is-open'); input.focus({ preventScroll: true }); });
  }
  status.textContent = hint();
  if (q) input.value = q;
  if (!index.length) {
    index = await readIndex();
    inStockN = index.length;
    if (!index.length) toast('Search could not load');
    status.textContent = hint();
    readSold().then((sold) => { index = index.concat(sold); if (input.value.trim()) run(); });
  }
  run();
}
export function close({ refocus = true } = {}) {
  if (!root || root.hidden) return;
  root.classList.remove('is-open');
  html.classList.remove('dialog-open');
  dispatchEvent(new CustomEvent('dialog:change'));
  startScroll();
  root.hidden = true;
  if (refocus) opener?.focus?.();
}
