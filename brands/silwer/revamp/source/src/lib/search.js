// Search over the 5 crawled products (S4). Lazy chunk: the header imports it on the first tap of its search button.
// A full-screen sheet on phones, a top sheet on desktop: a labelled field, quick links (the two series, Size guide,
// Delivery & returns), and results as the one card component (quick add included). The empty query lists all five
// styles; a query with no match says so and still lists all five, so search never ends in a dead end. "Styles", not
// "pairs": a count of pairs reads as stock (fact check).
// Matching: every word of the query must start a word of the pair's name, colour, series, type, closure or
// differentiator ("ink", "ease grey", "strap", "jogging"); a number matches the sizes in stock ("9").
// Events: header_search (open, in the header), search_card_sizes / search_card_add (the cards).
// Shopify port: snippets/predictive-search.liquid on the Predictive Search API.
import { linkAttrs, route } from './data.js';
import { all, SERIES } from './catalogue.js';
import { card } from './card.js';
import { makeDialog } from './dialog.js';
import { icon } from './icons.js';

let root, dlg, input, results, status;
const items = all().map((x) => ({
  x,
  words: `${x.name} ${x.colour} ${x.series.name} ${x.series.type} ${x.series.closure} ${x.series.differentiator} silwer shoes`
    .toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).filter(Boolean),
}));

/** "Size guide": on a product page, that page's own size guide (#size-guide, Details · Size & fit); elsewhere Ink Blue's. */
const here = () => document.querySelector('[data-handle]')?.dataset.handle;
const sizeGuideHref = () => (here() ? '#size-guide' : route('/products/silwer-active-ink-blue#size-guide') || '#');

function build() {
  root = document.createElement('div');
  root.className = 'sheet sheet--search';
  root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-labelledby', 'search-h');
  root.hidden = true;
  root.innerHTML = `
<div class="sheet__scrim" data-dialog-close></div>
<div class="sheet__panel">
  <div class="sheet__top">
    <h2 class="sheet__h" id="search-h">Search the five styles</h2>
    <button class="icon-btn" type="button" data-dialog-close>${icon.close()}<span class="visually-hidden">Close search</span></button>
  </div>
  <form class="search__form" role="search" data-search-form>
    <label class="visually-hidden" for="search-q">Search by colour, series or closure</label>
    <span class="search__ic">${icon.search()}</span>
    <input class="search__in" id="search-q" type="search" name="q" autocomplete="off" enterkeyhint="search" placeholder="Colour, Active, Ease, strap…">
  </form>
  <nav class="search__quick" aria-label="Quick links">
    <a class="chip" ${linkAttrs('/collections/all?series=active')} data-series="active">${SERIES.active.name} <span class="num">${SERIES.active.count}</span></a>
    <a class="chip" ${linkAttrs('/collections/all?series=ease')} data-series="ease">${SERIES.ease.name} <span class="num">${SERIES.ease.count}</span></a>
    <a class="chip" href="${sizeGuideHref()}" data-size-guide>Size guide</a>
    <button class="chip" type="button" data-open-promises>Delivery &amp; returns</button>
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
    if (e.target.closest('[data-open-promises]')) { dlg.close({ returnFocus: false }); document.querySelector('[data-promise-open]')?.click(); }
    if (e.target.closest('[data-size-guide]') && here()) {
      // this page's own guide: close the sheet (it locks scroll), then open and show Size & fit
      e.preventDefault();
      dlg.close({ returnFocus: false });
      history.replaceState(null, '', '#size-guide');
      dispatchEvent(new HashChangeEvent('hashchange'));
    }
    if (e.target.closest('[data-add]')) dlg.close({ returnFocus: false }); // the bag drawer takes over
  });
}

function match(q) {
  const terms = q.toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).filter(Boolean);
  if (!terms.length) return items.map((i) => i.x);
  return items.filter(({ x, words }) => terms.every((t) => (/^\d+$/.test(t) ? x.inStock.includes(t) : words.some((w) => w.startsWith(t))))).map((i) => i.x);
}

function paint() {
  const q = input.value.trim();
  const found = match(q);
  const list = found.length ? found : items.map((i) => i.x);
  status.textContent = !q ? 'All five styles' : found.length ? `${found.length} ${found.length === 1 ? 'style matches' : 'styles match'} “${q}”` : `No style matches “${q}”. Here are all five:`;
  results.innerHTML = list.map((x) => card(x, { track: 'search', h: 'h3', reveal: false, sizes: '(min-width: 1024px) 220px, (min-width: 768px) 30vw, 44vw' })).join('');
}

export function open(opener) {
  if (!root) build();
  paint();
  dlg.open(opener);
}
