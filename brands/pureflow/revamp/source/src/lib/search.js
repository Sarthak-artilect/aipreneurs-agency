// Search (S4): an overlay over the 9 products in source/products.json: name, from price and review count, each row
// tappable, with the card's quick add. Wall-white sheet, mono results (DESIGN-DIRECTION §5 Shell "Search").
// Lazy chunk: imported by the header on the first tap of the search icon. Shopify port: predictive search
// (sections/predictive-search.liquid) with the same row markup.
import { escapeHtml, formatPrice, linkAttrs, img } from './data.js';
import { shopAll } from './catalogue.js';
import { addPayload } from './card.js';
import { makeDialog, closeIcon } from './dialog.js';

let root, dlg, input, list, status, index;

const norm = (s) => String(s || '').toLowerCase().replace(/[()·|,]/g, ' ').replace(/\s+/g, ' ').trim();

function row(c) {
  const add = !c.available
    ? '<span class="srch__sold t-readout">Sold out</span>'
    : c.multi
      ? `<button class="srch__add" type="button" data-quick="${escapeHtml(c.handle)}" data-quick-track="search_card_add" aria-haspopup="dialog" aria-label="Choose a pack of ${escapeHtml(c.title)}"><span aria-hidden="true">+</span></button>`
      : `<button class="srch__add" type="button" data-add="${addPayload(c)}" data-track="search_card_add" aria-label="Add ${escapeHtml(c.title)} to bag"><span aria-hidden="true">+</span></button>`;
  return `<li class="srch__row">
  <span class="srch__thumb card--${c.surface}">${c.img ? `<img src="${img(c.img.small)}" width="64" height="64" alt="" loading="lazy" decoding="async">` : ''}</span>
  <span class="srch__text">
    <a class="srch__name" ${linkAttrs(c.live)}>${escapeHtml(c.title)}</a>
    <span class="srch__meta t-readout">${c.from ? 'from ' : ''}${formatPrice(c.price)}${c.reviews ? ` · ${c.reviews} reviews` : ''}</span>
  </span>
  ${add}
</li>`;
}

function build() {
  index = shopAll();
  root = document.createElement('div');
  root.className = 'srch';
  root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-label', 'Search products');
  root.hidden = true;
  root.innerHTML = `
<div class="srch__scrim" data-dialog-close></div>
<div class="srch__panel">
  <form class="srch__bar" role="search" data-srch-form>
    <svg class="srch__icon" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/></svg>
    <label class="visually-hidden" for="srch-q">Search the ${index.length} products</label>
    <input class="srch__in" id="srch-q" type="search" name="q" autocomplete="off" spellcheck="false" placeholder="Search ${index.length} products">
    <button class="icon-btn" type="button" data-dialog-close>${closeIcon}<span class="visually-hidden">Close search</span></button>
  </form>
  <p class="srch__status t-readout" data-srch-status aria-live="polite"></p>
  <ul class="srch__list" role="list" data-srch-list></ul>
  <span class="seam seam--bottom" aria-hidden="true"></span>
</div>`;
  document.body.append(root);
  input = root.querySelector('.srch__in');
  list = root.querySelector('[data-srch-list]');
  status = root.querySelector('[data-srch-status]');
  dlg = makeDialog(root, { initialFocus: () => input, closeMs: 260 });
  root.querySelector('[data-srch-form]').addEventListener('submit', (e) => { e.preventDefault(); run(); });
  input.addEventListener('input', run);
  root.addEventListener('click', (e) => { if (e.target.closest('[data-add], [data-quick], a[href]:not([data-unbuilt])')) dlg.close(); });
  run();
}

function run() {
  const q = norm(input.value);
  const words = q ? q.split(' ') : [];
  const hit = index.filter((c) => words.every((w) => norm(`${c.title} ${c.variant} ${c.chip} ${c.handle.replace(/-/g, ' ')}`).includes(w)));
  list.innerHTML = hit.map(row).join('');
  status.textContent = !q
    ? `All ${index.length} products. Try strips, tape, pillow, mask.`
    : hit.length ? `${hit.length} of ${index.length} products match “${input.value.trim()}”` : `Nothing matches “${input.value.trim()}”. Try strips, tape, pillow or mask.`;
}

export function open(opener) {
  if (!root) build();
  dlg.open(opener);
}
