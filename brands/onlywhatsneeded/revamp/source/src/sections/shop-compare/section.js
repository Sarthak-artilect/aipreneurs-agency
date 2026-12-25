// Shopify port: sections/compare-table.liquid (4 product blocks: product, pouch image, highlight indexes, filter key).
// Platform port: custom component (TABLE).
// Compare (V2-PLAN §3 Shop All "Compare table (concentrate / isolate / plant / yeast)"; CRO audit C-8): one ruled table,
// four proteins, every cell verbatim from that pack's products.json highlights or computed from listed prices:
//   Protein — the scoop line exactly as printed in the highlights (no scoop size is claimed where none is stated, so
//   the concentrate needs no placeholder) · Protein from — the name / the source highlight · Taste — the cocoa line ·
//   Pack sizes — the packs in the collection (bundles excluded) · Price — lowest listed price and lowest ₹/kg ·
//   Rating — verbatim with its count ("No ratings yet" for the yeast launch) · Every batch — the 7-test highlight + the
//   PASSED stamp (printed on every pouch). The last row filters the grid to that protein (collection_compare_filter).
// Phones: the table scrolls sideways inside its own snap box (first column sticky); the page never overflows. Motion,
// the same on both: cells rise row by row as the table enters (initReveals), stamps press in view (pressStamps).
import { escapeHtml, formatPrice, getProduct, shelfPack, perKg } from '../../lib/data.js';
import { shopAll, setFilter } from '../../lib/catalogue.js';
import { stamp, pressStamps } from '../../lib/components/stamp.js';

const COLS = [
  { key: 'concentrate', pack: 'whey', name: 'Whey Protein Concentrate · Cocoa', from: 'whey-protein-2', protein: 0, source: () => 'Whey Protein Concentrate', taste: 1, tests: 3 },
  { key: 'isolate', pack: 'isolate', name: 'Whey Protein Isolate', from: 'whey-isolate-500g', protein: 1, source: (h) => h[0], taste: 5, tests: 4 },
  { key: 'plant', pack: 'plant', name: 'Plant Protein', from: 'plant-cocoa-1kg', protein: 0, source: (h) => h[1].replace(/^100% plant-based source of protein - /, ''), note: (h) => h[1].replace(/ - .*$/, ''), taste: 2, tests: 4 },
  { key: 'yeast', pack: 'yeast', name: 'Yeast Protein', from: 'yeast-cocoa-1kg', protein: 0, source: (h) => (h[4].match(/Yeast Protein Isolate/) || [''])[0], note: (h) => h[1], taste: 0, tests: 2 },
];
// Yeast highlight 0 holds three sentences: the scoop line (Protein row) and the cocoa line (Taste row), each shown whole.
const sentence = (t, i) => (t.match(/[^.]+\./g) || [t])[i]?.trim() || t;

export function render() {
  const items = shopAll();
  const data = COLS.map((c) => {
    const p = getProduct(c.from);
    const h = p.highlights;
    const packs = items.filter((x) => x.groups.includes(c.key) && !x.bundle);
    const min = Math.min(...packs.map((x) => x.price));
    const kgs = packs.filter((x) => x.size?.kg).map((x) => ({ v: x.price / x.size.kg, s: x.size.label }));
    const best = kgs.sort((a, b) => a.v - b.v)[0];
    const sizes = [...new Set(packs.sort((a, b) => a.size.kg - b.size.kg).map((x) => x.size.label))];
    return {
      ...c, p, n: packs.length, all: items.filter((x) => x.groups.includes(c.key)).length,
      protein: c.key === 'yeast' ? sentence(h[0], 0) : h[c.protein],
      grams: (h[c.protein].match(/(\d+g)/) || [])[1],
      source: c.source(h), note: c.note ? c.note(h) : '',
      taste: c.key === 'yeast' ? `${sentence(h[0], 1)} ${sentence(h[0], 2)}` : h[c.taste],
      tests: h[c.tests], sizes, min, best,
      rating: p.rating ? `<span aria-hidden="true">★</span>${escapeHtml(String(p.rating))}<span class="visually-hidden"> out of 5</span> (${Number(p.review_count).toLocaleString('en-IN')})` : 'No ratings yet',
      img: shelfPack(c.pack),
    };
  });
  const cell = (inner, i) => `<td><div class="cmp__c" data-reveal>${inner}</div></td>`;
  const row = (label, fn, cls = '') => `<tr class="cmp__r${cls ? ` ${cls}` : ''}" data-reveal-group="70"><th scope="row"><div class="cmp__c" data-reveal>${label}</div></th>${data.map((d, i) => cell(fn(d), i)).join('')}</tr>`;
  return `
<section class="cmp" aria-labelledby="cmp-h">
  <div class="container">
    <header class="cmp__head">
      <p class="t-eyebrow">Compare</p>
      <h2 class="cmp__h t-display" id="cmp-h" data-reveal="widen"><span class="line">Which protein</span><span class="line">is mine?</span></h2>
      <p class="cmp__hint t-mono" aria-hidden="true">Swipe to compare all 4 <span>→</span></p>
    </header>
    <div class="cmp__scroll" tabindex="0" role="region" aria-labelledby="cmp-h">
      <table class="cmp__t">
        <caption class="visually-hidden">Four proteins compared: protein per scoop, source, taste, pack sizes, price, rating and lab tests</caption>
        <thead><tr class="cmp__r cmp__r--head" data-reveal-group="80"><td class="cmp__corner"></td>${data.map((d) => `<th scope="col" data-pack="${d.pack}"><div class="cmp__c cmp__col" data-reveal>${d.img ? `<img class="cmp__img" src="${d.img.src}" srcset="${d.img.srcset}" sizes="64px" width="${d.img.width}" height="${d.img.height}" alt="" loading="lazy" decoding="async">` : ''}<span class="cmp__name">${escapeHtml(d.name)}</span></div></th>`).join('')}</tr></thead>
        <tbody>
          ${row('Protein', (d) => `<span class="cmp__big t-num">${escapeHtml(d.grams)}</span><span class="cmp__l">${escapeHtml(d.protein)}</span>`, 'cmp__r--protein')}
          ${row('Protein from', (d) => `<span class="cmp__l cmp__l--strong">${escapeHtml(d.source)}</span>${d.note ? `<span class="cmp__l">${escapeHtml(d.note)}</span>` : ''}`)}
          ${row('Taste', (d) => `<span class="cmp__l">${escapeHtml(d.taste)}</span>`)}
          ${row('Pack sizes', (d) => `<span class="cmp__l cmp__mono">${d.sizes.map(escapeHtml).join(' · ')}</span>`)}
          ${row('Price', (d) => `<span class="cmp__l cmp__mono">From <span class="t-price">${formatPrice(d.min)}</span></span>${d.best ? `<span class="cmp__l cmp__mono">${escapeHtml(perKg(d.best.v, 1))} in the ${escapeHtml(d.best.s)} pack</span>` : ''}`)}
          ${row('Rating', (d) => `<span class="cmp__l cmp__mono">${d.rating}</span>`)}
          ${row('Every batch', (d) => `${stamp({ small: true })}<span class="cmp__l">${escapeHtml(d.tests)}</span>`, 'cmp__r--tests')}
          ${row('<span class="visually-hidden">Show</span>', (d) => `<button class="btn btn--ghost cmp__go" type="button" data-cmp-filter="${d.key}" data-track="collection_compare_filter" data-track-value="${d.key}" aria-controls="shop-grid">Show ${d.all} ${d.all === 1 ? 'product' : 'products'} <span aria-hidden="true">↑</span><span class="visually-hidden"> of ${escapeHtml(d.name)}</span></button>`, 'cmp__r--go')}
        </tbody>
      </table>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  pressStamps(el);
  el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-cmp-filter]');
    if (b) setFilter(b.dataset.cmpFilter, { source: 'compare' });
  });
}
