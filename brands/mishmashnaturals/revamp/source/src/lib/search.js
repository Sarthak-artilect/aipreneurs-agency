// Search (S4) over the 31 curated products and the six categories. Lazy chunk: the header imports it on the first tap of
// its search button. A full-screen sheet on phones, a top sheet on desktop: a labelled field, quick links (the six
// categories with curated counts, "Name pouch", "Delivery & exchange"), and results as the one card component (quick
// add included). The empty query lists all 31; a query with no match says so and still lists all 31, so search never
// ends in a dead end. Offer SKUs and sold-out items are never in the index (data.js curated()).
// Matching: every word of the query must start a word of the product's name, its "what's inside" line, its piece types,
// its categories or its contents ("gloss", "pouch", "body", "vanilla", "balm 3").
// Events: header_search (open, in the header), search_card_add (the cards' quick add), search_chip (a category).
// Shopify port: snippets/predictive-search.liquid on the Predictive Search API.
import { curated, info, CATEGORIES, categoryPath, linkAttrs, CURATED_COUNT, escapeHtml } from './data.js';
import { CONTENTS, PIECE_TYPES } from './curation.js';
import { card } from './card.js';
import { makeDialog } from './dialog.js';
import { icon } from './icons.js';

let root, dlg, input, results, status;
const catsOf = (h) => CATEGORIES.filter((c) => c.handles.includes(h)).map((c) => c.label);
const items = curated().map((h) => {
  const x = info(h);
  const c = CONTENTS[h] || {};
  const words = [x.name, x.inside, ...(c.includes || []), ...catsOf(h), ...(c.pieces || []).map((p) => PIECE_TYPES[p]?.label || p), c.line === 'body' ? 'body care' : 'makeup kids']
    .join(' ').toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).filter(Boolean);
  return { x, words };
});

function build() {
  root = document.createElement('div');
  root.className = 'sheet sheet--search';
  root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-labelledby', 'search-h');
  root.hidden = true;
  root.innerHTML = `
<div class="sheet__scrim" data-dialog-close></div>
<div class="sheet__panel">
  <span class="sheet__edge" aria-hidden="true"></span>
  <div class="sheet__top">
    <h2 class="sheet__h" id="search-h">Search the shop</h2>
    <button class="icon-btn" type="button" data-dialog-close>${icon.close()}<span class="visually-hidden">Close search</span></button>
  </div>
  <form class="search__form" role="search" data-search-form>
    <label class="visually-hidden" for="search-q">Search kits, lips, eyes, cheeks, body care or the name pouch</label>
    <span class="search__ic">${icon.search()}</span>
    <input class="search__in" id="search-q" type="search" name="q" autocomplete="off" enterkeyhint="search" placeholder="Gloss, blush, pouch, body wash…">
  </form>
  <nav class="search__quick" aria-label="Shop by category">
    ${CATEGORIES.map((c) => `<a class="chip" ${linkAttrs(categoryPath(c.key))} data-track="search_chip" data-track-value="${c.key}">${escapeHtml(c.label)} <span class="num chip__n">${c.count}</span></a>`).join('\n    ')}
    <button class="chip chip--quiet" type="button" data-promise-open aria-haspopup="dialog" aria-controls="promises" data-track="promise_open" data-track-value="search">Delivery &amp; exchange</button>
  </nav>
  <p class="search__status" role="status" aria-live="polite" data-search-status></p>
  <div class="search__results" data-search-results></div>
</div>`;
  document.body.append(root);
  input = root.querySelector('#search-q');
  results = root.querySelector('[data-search-results]');
  status = root.querySelector('[data-search-status]');
  dlg = makeDialog(root, { initialFocus: () => input });
  let t = 0;
  input.addEventListener('input', () => { clearTimeout(t); t = setTimeout(paint, 90); });
  root.querySelector('[data-search-form]').addEventListener('submit', (e) => { e.preventDefault(); paint(); results.querySelector('a')?.focus(); });
  root.addEventListener('click', (e) => {
    if (e.target.closest('[data-promise-open]')) dlg.close({ returnFocus: false }); // the header's delegate opens Our promises
    if (e.target.closest('[data-add]')) dlg.close({ returnFocus: false }); // the bag drawer takes over
  });
}

function match(q) {
  const terms = q.toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).filter(Boolean);
  if (!terms.length) return items.map((i) => i.x);
  return items.filter(({ words }) => terms.every((t) => words.some((w) => w.startsWith(t)))).map((i) => i.x);
}

function paint() {
  const q = input.value.trim();
  const found = match(q);
  const list = found.length ? found : items.map((i) => i.x);
  status.textContent = !q ? `All ${CURATED_COUNT} products` : found.length ? `${found.length} ${found.length === 1 ? 'product matches' : 'products match'} “${q}”` : `Nothing matches “${q}”. Here are all ${CURATED_COUNT}:`;
  results.innerHTML = list.map((x) => card(x, { track: 'search', h: 'h3', reveal: false, sizes: '(min-width: 1024px) 240px, (min-width: 768px) 30vw, 46vw' })).join('');
}

export function open(opener) {
  if (!root) build();
  paint();
  dlg.open(opener);
}
