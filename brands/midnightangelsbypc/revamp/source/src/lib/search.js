// Search (S4): a sheet over the crawled products (products.json, 251 sellable; the personalisation add-on excluded):
// print name, line, price and the live review count, each row tappable, with the card's "+" (size sheet → bag).
// "Popular" = real collection names (DESIGN-DIRECTION §5 Shell "Search overlay"). Full-screen sheet on phones.
// Lazy chunk: imported by the header on the first tap of the search icon. Shopify port: predictive search
// (sections/predictive-search.liquid) with the same row markup. Pattern from Pureflow (lib/search.js).
import { escapeHtml, formatPrice, linkAttrs, img } from './data.js';
import { popular } from './brand.js';
import { allCards } from './catalogue.js';
import { loadFullCatalogue } from './data.js';

await loadFullCatalogue(); // the home ships a trimmed catalogue; search needs every product
import { quickAdd } from './card.js';
import { makeDialog, closeIcon } from './dialog.js';

let root, dlg, input, list, status, index;
const LIMIT = 40;
const norm = (s) => String(s || '').toLowerCase().replace(/[()·|,\-–]/g, ' ').replace(/t\s?shirt/g, 'tshirt').replace(/\s+/g, ' ').trim();

const row = (c) => `<li class="srch__row" data-fold-scope>
  <span class="srch__thumb" data-fold-src>${c.img ? `<img src="${img(c.img.thumb)}" width="64" height="80" alt="" loading="lazy" decoding="async">` : ''}</span>
  <span class="srch__text">
    <a class="srch__name" ${linkAttrs(c.live)}>${escapeHtml(c.name)}</a>
    <span class="srch__meta t-small">${escapeHtml(c.line)} · <span class="t-num">${c.from ? 'from ' : ''}${formatPrice(c.price)}</span>${c.reviews ? ` · <span class="t-num">${c.reviews} review${c.reviews === 1 ? '' : 's'}</span>` : ''}</span>
  </span>
  ${quickAdd(c, 'search_card_add', 'srch__add')}
</li>`;

function build() {
  index = allCards().map((c) => ({ c, key: norm(`${c.title} ${c.line} ${c.category} ${c.handle.replace(/-/g, ' ')}`) }));
  root = document.createElement('div');
  root.className = 'srch';
  root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-label', 'Search products');
  root.hidden = true;
  root.innerHTML = `
<div class="srch__scrim" data-dialog-close></div>
<div class="srch__panel">
  <form class="srch__bar" role="search" data-srch-form>
    <svg class="srch__icon" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/></svg>
    <label class="visually-hidden" for="srch-q">Search ${index.length} sets</label>
    <input class="srch__in" id="srch-q" type="search" name="q" autocomplete="off" spellcheck="false" placeholder="Search ${index.length} sets: Pretty Gangsta, satin, kids…">
    <button class="icon-btn" type="button" data-dialog-close>${closeIcon}<span class="visually-hidden">Close search</span></button>
  </form>
  <div class="srch__pop">
    <p class="t-eyebrow">Popular</p>
    <ul class="srch__chips" role="list">${popular.map((p) => `<li><a class="chip" ${linkAttrs(p.live)}>${escapeHtml(p.label)} <span class="t-num">${p.count}</span></a></li>`).join('')}</ul>
  </div>
  <p class="srch__status t-small" data-srch-status aria-live="polite"></p>
  <ul class="srch__list" role="list" data-srch-list></ul>
</div>`;
  document.body.append(root);
  input = root.querySelector('.srch__in');
  list = root.querySelector('[data-srch-list]');
  status = root.querySelector('[data-srch-status]');
  dlg = makeDialog(root, { initialFocus: () => input, closeMs: 260 });
  root.querySelector('[data-srch-form]').addEventListener('submit', (e) => { e.preventDefault(); run(); });
  input.addEventListener('input', run);
  root.addEventListener('click', (e) => { if (e.target.closest('[data-quick], [data-add], a[href]:not([data-unbuilt])')) dlg.close(); });
  run();
}

function run() {
  const q = norm(input.value);
  const words = q ? q.split(' ') : [];
  const hits = q ? index.filter((x) => words.every((w) => x.key.includes(w))).map((x) => x.c)
    : index.filter((x) => x.c.line === 'Tshirt PJs by PC').map((x) => x.c);
  list.innerHTML = hits.slice(0, LIMIT).map(row).join('');
  const more = hits.length > LIMIT ? ` Showing the first ${LIMIT}.` : '';
  status.textContent = !q
    ? `Tshirt PJs by PC: ${hits.length} sets. Type a print, a fabric or "kids".`
    : hits.length ? `${hits.length} sets match “${input.value.trim()}”.${more}` : `Nothing matches “${input.value.trim()}”. Try a print name, satin, velvet or kids.`;
}

export function open(opener) {
  if (!root) build();
  dlg.open(opener);
}
