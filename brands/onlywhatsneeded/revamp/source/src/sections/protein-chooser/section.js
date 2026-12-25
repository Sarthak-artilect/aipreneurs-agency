// Shopify port: sections/protein-chooser.liquid (4 blocks: type, pouch colour, highlight lines, filter key).
// Which protein is mine? (DESIGN-DIRECTION §5 collection row 4; audit H-5, C-8): four ruled tiles, one per protein,
// each line verbatim from that product's products.json highlights. "From ₹…" is the lowest listed price among the
// matching packs (formatPrice). A tap filters the grid to that protein and brings it into view.
import { getProduct, escapeHtml, formatPrice } from '../../lib/data.js';
import { shopAll, setFilter } from '../../lib/catalogue.js';

export const TILES = [
  { key: 'concentrate', pack: 'whey', name: 'Whey Protein Concentrate · Cocoa', from: 'whey-protein-2', lines: [0, 1] },
  { key: 'isolate', pack: 'isolate', name: 'Whey Protein Isolate', from: 'whey-isolate-500g', lines: [0, 1] },
  { key: 'plant', pack: 'plant', name: 'Plant Protein', from: 'plant-cocoa-1kg', lines: [1, 0] },
  { key: 'yeast', pack: 'yeast', name: 'Yeast Protein', from: 'yeast-cocoa-1kg', lines: [1, 0] },
];
// Plant highlight 1 is "100% plant-based source of protein - Pea Protein Isolate & …": its opening claim is shown, cut
// at the dash (fix round 1: it used to drop the claim). Yeast highlight 0 is "24g protein per 38g scoop. 8g of that
// scoop …": only its first sentence is shown. Both stay verbatim (cut at a sentence or a dash).
// Phones (fix round 1): one snap rail of 150 px tiles, first line only, so the grid starts about one screen sooner.
export const trimLine = (t) => t.replace(/^(100% plant-based source of protein) - .*$/, '$1').replace(/^(24g protein per 38g scoop\.).*$/, '$1');

export const packsOf = (items, t) => items.filter((x) => x.groups.includes(t.key) && !x.bundle);
export const minOf = (packs) => { const priced = packs.filter((x) => x.price); return priced.length ? Math.min(...priced.map((x) => x.price)) : null; };

function tiles() {
  const items = shopAll();
  const tile = (t) => {
    const p = getProduct(t.from);
    const packs = packsOf(items, t);
    const min = minOf(packs);
    return `<li class="ptile" data-pack="${t.pack}" data-reveal>
      <button class="ptile__btn" type="button" data-choose="${t.key}" aria-pressed="false" aria-controls="shop-grid">
        <span class="ptile__top t-eyebrow"><span>${escapeHtml(t.name)}</span><span class="t-num">${packs.length} ${packs.length === 1 ? 'pack' : 'packs'}</span></span>
        <span class="ptile__lines">${t.lines.map((i) => `<span class="ptile__line">${escapeHtml(trimLine(p.highlights[i]))}</span>`).join('')}</span>
        <span class="ptile__go t-mono">${min ? `From <span class="t-num">${formatPrice(min)}</span>` : ''}<span class="ptile__arrow" aria-hidden="true">→</span></span>
      </button>
    </li>`;
  };
  return `<h2 class="chooser__h t-display" id="chooser-h" data-reveal="widen"><span class="line">Which protein</span><span class="line">is mine?</span></h2>
    <ul class="chooser__grid" role="list" data-reveal-group="80" aria-label="Four proteins">${TILES.map(tile).join('')}</ul>`;
}

/** Polish pass: the facts that fill the filtered grid's closing tile, one block per filter key (hidden; shop-grid shows
 *  the one for the active filter). Same chooser data: the scoop line first, then the other line (plant: the full
 *  highlight, with its amino-acid clause), then "From ₹…". "whey" shows both whey tiles. */
const FILL = { concentrate: [0, 1], isolate: [1, 0], plant: [0, 1], yeast: [0, 1] };
export function fillerFacts() {
  const items = shopAll();
  const facts = (t) => {
    const p = getProduct(t.from);
    const min = minOf(packsOf(items, t));
    const line = (i) => (t.key === 'yeast' ? trimLine(p.highlights[i]) : p.highlights[i]);
    return `<div class="gfill__p"><p class="gfill__n t-eyebrow">${escapeHtml(t.name)}</p>${FILL[t.key].map((i) => `<p class="gfill__l">${escapeHtml(line(i))}</p>`).join('')}${min ? `<p class="gfill__from t-mono">From <span class="t-num">${formatPrice(min)}</span></p>` : ''}</div>`;
  };
  const by = (k) => TILES.find((t) => t.key === k);
  const groups = { whey: [by('concentrate'), by('isolate')], concentrate: [by('concentrate')], isolate: [by('isolate')], plant: [by('plant')], yeast: [by('yeast')] };
  return Object.entries(groups).map(([k, ts]) => `<div class="gfill__facts" data-filler-for="${k}" hidden>${ts.map(facts).join('')}</div>`).join('');
}

export function render() {
  return `
<section class="chooser" aria-labelledby="chooser-h">
  <div class="container">${tiles()}</div>
</section>`;
}

/** Fix round 2: the collection grid renders the chooser as its first editorial band (after the first card row), so
 *  product cards reach the first viewport. sections/shop-grid calls band() and mount() on that <li>. */
export const band = () => `<li class="gband gband--chooser chooser" data-band aria-labelledby="chooser-h">${tiles()}</li>`;

export function mount(el) {
  const btns = [...el.querySelectorAll('[data-choose]')];
  el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-choose]');
    if (!b) return;
    const on = b.getAttribute('aria-pressed') === 'true';
    setFilter(on ? 'all' : b.dataset.choose, { source: 'chooser' });
  });
  addEventListener('shop:filter', ({ detail: { key } }) => btns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.choose === key))));
}
