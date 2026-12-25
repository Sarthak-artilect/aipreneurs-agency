// Search overlay (CRO-SPEC S4; DESIGN-DIRECTION §5 Shell "instant search over the 43 in-stock products with photo,
// price and quick add"). A plain word match over the header's JSON index (lib/curation.js searchIndex(): in-stock,
// priced products only), results as store cards with quick add (data-track "search_card_add"). Lazy chunk, fetched on
// the first tap of the search icon. Shopify port: assets/search.js on the Predictive Search API.
import { escapeHtml } from './data.js';
import { readIndex } from './ui.js';
import { storeCard } from './components/store-card.js';
import { stopScroll, startScroll, prefersReduced } from './motion.js';

let root, input, results, status, index = [], opener = null;
const html = document.documentElement;
const HINT = 'Try detergent, floor, dishwash, refill, 5L, repellent or bundle.';

function build() {
  index = readIndex();
  root = document.createElement('div');
  root.className = 'srch';
  root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-label', 'Search products');
  root.hidden = true;
  root.innerHTML = `
<div class="srch__scrim" data-srch-close></div>
<div class="srch__panel">
  <form class="srch__bar container" role="search" data-srch-form>
    <svg class="srch__icon" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/></svg>
    <input class="srch__in" type="search" name="q" autocomplete="off" spellcheck="false" enterkeyhint="search" placeholder="Search ${index.length} products" aria-label="Search ${index.length} products">
    <button class="icon-btn" type="button" data-srch-close><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg><span class="visually-hidden">Close search</span></button>
  </form>
  <p class="srch__status container" data-srch-status aria-live="polite">${HINT}</p>
  <div class="srch__scroll"><ul class="cards cards--search container" role="list" data-srch-results></ul></div>
</div>`;
  document.body.append(root);
  input = root.querySelector('.srch__in');
  results = root.querySelector('[data-srch-results]');
  status = root.querySelector('[data-srch-status]');
  root.querySelectorAll('[data-srch-close]').forEach((b) => b.addEventListener('click', close));
  root.querySelector('[data-srch-form]').addEventListener('submit', (e) => { e.preventDefault(); run(); input.blur(); });
  input.addEventListener('input', run);
  root.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') return close();
    if (e.key !== 'Tab') return;
    const f = [...root.querySelectorAll('a[href], button:not([disabled]), input')];
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  // Clicking an unbuilt product link toasts (lib/ui.js); a built one navigates. Either way the overlay closes first.
  // An add (or a pack sheet) closes the overlay first, so only one dialog is ever open.
  results.addEventListener('click', (e) => { if (e.target.closest('[data-add], [data-sheet]')) close(); else if (e.target.closest('a.card__link')) close({ refocus: false }); });
}

const norm = (s) => String(s || '').toLowerCase().replace(/[()|,·/&+-]/g, ' ').replace(/\s+/g, ' ').trim();
function run() {
  const raw = input.value.trim();
  const q = norm(raw);
  if (!q) { results.innerHTML = ''; status.textContent = HINT; return; }
  const words = q.split(' ');
  const hit = index.filter((c) => {
    const hay = norm(`${c.title} ${c.pack} ${(c.packs || []).map((p) => p.label).join(' ')} ${c.handle}`);
    return words.every((w) => hay.includes(w));
  });
  results.innerHTML = hit.map((c) => storeCard(c, { reveal: false, track: 'search_card_add' })).join('');
  status.textContent = hit.length ? `${hit.length} of ${index.length} products match “${raw}”` : `No product matches “${raw}”. ${HINT}`;
}

/** open(): the search overlay. open({ all: true }): "shop all 43 products", every in-stock product listed at once. */
export function open({ all = false } = {}) {
  if (!root) build();
  if (!root.hidden) return;
  if (all) showAll(); else if (!input.value.trim()) { results.innerHTML = ''; status.textContent = HINT; }
  opener = document.activeElement;
  root.hidden = false;
  html.classList.add('dialog-open');
  dispatchEvent(new CustomEvent('dialog:change'));
  stopScroll();
  requestAnimationFrame(() => { root.classList.add('is-open'); input.focus({ preventScroll: true }); });
}
function showAll() {
  input.value = '';
  results.innerHTML = index.map((c) => storeCard(c, { reveal: false, track: 'search_card_add' })).join('');
  status.textContent = `All ${index.length} products in stock. Type to narrow them down.`;
}
export function close({ refocus = true } = {}) {
  if (!root || root.hidden) return;
  root.classList.remove('is-open');
  html.classList.remove('dialog-open');
  dispatchEvent(new CustomEvent('dialog:change'));
  startScroll();
  const done = () => { root.hidden = true; };
  prefersReduced() ? done() : setTimeout(done, 260);
  if (refocus) opener?.focus?.();
}
export { escapeHtml };
