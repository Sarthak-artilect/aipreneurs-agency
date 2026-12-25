// Predictive search over the crawled catalogue (CRO shell S4). Lazy chunk of the header.
// Shopify port: snippets/predictive-search.liquid on /search/suggest.json.
// Excludes the "-copy" duplicate handles (DESIGN-DIRECTION §6 data hygiene). In-stock first; sold out is labelled.
// Results link to the live path through linkAttrs(), so only built pages navigate; the rest are marked before the tap.
import { linkAttrs, priceLabel, escapeHtml, formatPrice } from '../../lib/data.js';
// Full catalogue, compact rows (vite.config.js slimSource): the shared bundle only carries the products the preview renders.
import rows from 'virtual:search-index';
import { stopScroll, startScroll, prefersReduced } from '../../lib/motion-lite.js';

const html = document.documentElement;
const SUGGEST = ['Velvet Vibes', 'True Stay', 'Kajal', 'Primer', 'Shimmers', 'Let Me Gloss U'];
const products = rows.map(([handle, title, category, price_min, price_max, compare_at_max, available, shades]) =>
  ({ handle, title, category, price_min, price_max, compare_at_max, available: !!available, variants: shades.map((t) => ({ title: t })) }));
const index = products
  .filter((p) => !/-copy$/.test(p.handle))
  .map((p) => ({ p, hay: `${p.title} ${p.category || ''} ${(p.variants || []).map((v) => v.title).join(' ')}`.toLowerCase() }));

let root, input, list, status, opener;

function build() {
  root = document.createElement('div');
  root.className = 'search';
  root.hidden = true;
  root.setAttribute('role', 'dialog');
  root.setAttribute('aria-modal', 'true');
  root.setAttribute('aria-label', 'Search products');
  root.innerHTML = `
<div class="search__scrim" data-search-close></div>
<div class="search__panel">
  <form class="search__form" role="search" data-track="header_search" novalidate>
    <label class="visually-hidden" for="search-q">Search Recode products</label>
    <input class="search__input" id="search-q" type="search" name="q" autocomplete="off" placeholder="Search shades and products" enterkeyhint="search" aria-controls="search-list" aria-describedby="search-status">
    <button class="icon-btn" type="button" data-search-close><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg><span class="visually-hidden">Close search</span></button>
  </form>
  <p class="search__status t-small" id="search-status" aria-live="polite"></p>
  <ul class="search__list" id="search-list" role="list"></ul>
</div>`;
  document.body.append(root);
  input = root.querySelector('input');
  list = root.querySelector('.search__list');
  status = root.querySelector('.search__status');
  root.querySelectorAll('[data-search-close]').forEach((b) => b.addEventListener('click', closeSearch));
  input.addEventListener('input', () => run(input.value));
  root.querySelector('form').addEventListener('submit', (e) => {
    e.preventDefault();
    list.querySelector('a')?.click();
  });
  root.addEventListener('click', (e) => {
    const s = e.target.closest('[data-suggest]');
    if (s) { input.value = s.dataset.suggest; run(input.value); input.focus(); }
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !root.hidden) closeSearch(); });
}

const row = ({ p }) => {
  const shades = (p.variants || []).length;
  return `<li><a class="search__hit" ${linkAttrs(`/products/${p.handle}`)} data-track="header_search_result">
  <span class="search__name">${escapeHtml(p.title)}</span>
  <span class="search__meta">${shades > 1 ? `${shades} shades · ` : ''}<span class="price">${priceLabel(p)}</span>${p.compare_at_max > p.price_max ? `<span class="price__mrp">${formatPrice(p.compare_at_max)}</span>` : ''}${p.available ? '' : ' · <span class="search__out">Sold out</span>'}</span>
</a></li>`;
};

function run(q) {
  const terms = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
  if (!terms.length) {
    status.textContent = 'Try a product or a shade name';
    list.innerHTML = SUGGEST.map((s) => `<li><button class="search__chip" type="button" data-suggest="${escapeHtml(s)}">${escapeHtml(s)}</button></li>`).join('');
    list.classList.add('is-chips');
    return;
  }
  list.classList.remove('is-chips');
  const hits = index.filter((x) => terms.every((t) => x.hay.includes(t)))
    .sort((a, b) => (b.p.available - a.p.available) || a.p.title.localeCompare(b.p.title));
  status.textContent = hits.length ? `${hits.length} product${hits.length === 1 ? '' : 's'}` : `Nothing matches "${q.trim()}". Try a shade name, like Sunday.`;
  list.innerHTML = hits.slice(0, 8).map(row).join('');
}

export function openSearch(from) {
  if (!root) build();
  if (!root.hidden) return;
  opener = from || document.activeElement;
  root.hidden = false;
  html.classList.add('dialog-open');
  dispatchEvent(new CustomEvent('dialog:change'));
  stopScroll();
  run(input.value);
  requestAnimationFrame(() => { root.classList.add('is-open'); input.focus(); });
}
export function closeSearch() {
  if (!root || root.hidden) return;
  root.classList.remove('is-open');
  html.classList.remove('dialog-open');
  dispatchEvent(new CustomEvent('dialog:change'));
  startScroll();
  const done = () => { root.hidden = true; };
  prefersReduced() ? done() : setTimeout(done, 260);
  opener?.focus?.();
}
