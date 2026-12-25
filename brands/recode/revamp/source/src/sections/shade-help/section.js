// Shopify port: sections/shade-help.liquid (blocks: one per format, each with a collection filter URL).
// Collection §5 row 4 "Shade help" + CRO C6 "help choosing": "Not sure where to start?" One full-width table, one row
// per format with what this shelf holds, sizes from the titles, the lowest in-stock price and a button that filters
// the shelf above (event shelf:filter, no reload). The weekday swipe picker lives once, in the grid's "The Week" band
// (fix round: the second weekday row and its Velvet Vibes CTA were removed here, so the swipe idea is pitched once).
// No motion of its own (a quiet table); reduced motion needs nothing.
import './section.css';
import { formatPrice, escapeHtml } from '../../lib/data.js';
import { shelf, FORMATS } from '../collection-shelf/markup.js';

export function render() {
  const items = shelf();
  const rows = FORMATS.map(([key, label]) => {
    const list = items.filter((s) => s.format.includes(key));
    const live = list.filter((s) => s.available);
    const n = list.reduce((a, s) => a + s.n, 0);
    const from = live.length ? Math.min(...live.map((s) => s.price)) : null;
    const names = [...new Set(live.map((s) => s.line || s.name))];
    return { key, label, n, from, names };
  }).filter((r) => r.n);

  return `<section class="help section" aria-labelledby="help-h">
  <div class="container help__in">
    <header class="help__head">
      <h2 class="t-h2" id="help-h">Not sure where to start?</h2>
      <p class="help__lede">Which format is yours? Pick one and the shelf above shows only that.</p>
    </header>
    <ul class="help__rows" role="list">
      ${rows.map((r) => `<li class="help__row">
        <p class="help__f">${escapeHtml(r.label)}</p>
        <p class="help__names">${escapeHtml(r.names.slice(0, 3).join(' · '))}${r.names.length > 3 ? ` · and ${r.names.length - 3} more` : ''}</p>
        <p class="help__from">${r.from ? `from <span class="price">${formatPrice(r.from)}</span>` : 'Sold out'}</p>
        <button class="btn btn--ghost help__show" type="button" data-format="${r.key}" data-track="collection_help_filter" data-track-value="format:${r.key}">Show ${r.n}</button>
      </li>`).join('')}
    </ul>
  </div>
</section>`;
}

export function mount(el) {
  el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-format]');
    if (b) document.dispatchEvent(new CustomEvent('shelf:filter', { detail: { format: b.dataset.format } }));
  });
}
