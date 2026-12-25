// Shopify port: sections/main-collection.liquid (collection header + facets from product tags/metafields
// + snippets/card-product.liquid per product; the True Stay group = a "shade family" metafield).
// Markup only (no window): vite.config.js prerenders it into collections/best-lipsticks/index.html, so the H1 and the
// first card image are static HTML (DESIGN-DIRECTION §4.10 LCP). section.js adds filters, the ribbon and motion.
// Collection §5 rows 1–3: header (H1 + count), sticky chips (format / finish from titles only, C-2) + sort + the
// swipe ribbon (moment 4), the trust strip under the filters (CRO C5), and the grid of name-led cards (C-3, C-7, C-8).
import { getProduct, getCollection, productImages, formatPrice, escapeHtml, route, img, linkAttrs } from '../../lib/data.js';
import { card, addAttr, shadeName } from '../../lib/card.js';
import { brand } from '../../lib/brand.js';
import { shadeVar, swipeSvg, WEEK, SWIPE_D, SWIPE_VIEWBOX } from '../../lib/swipe.js';

export const COLLECTION = 'best-lipsticks';
const VV = 'recode-velvet-vibes-lip-crayon-1-5-g';

/* True Stay (8 products, one per shade) shown as ONE card (audit C-4). Dot colours sampled from each shade's swatch
   photo, the same values as the home True Stay section. */
const TRUE_STAY = [
  ['01-cherry-rush', '#9b1e2a'], ['02-rosewood-nude', '#744336'], ['03-spiced-scarlet', '#9b3e34'], ['04-blush-bloom', '#b55e71'],
  ['05-berry-crush', '#9b273d'], ['06-peach-cinnamon', '#b44e43'], ['07-mauve-muse', '#81303a'], ['08-pink-punch', '#b93e57'],
].map(([slug, color]) => ({ handle: `recode-true-stay-lipstick-3-5g-${slug}`, color }));

const VV_SWATCHES = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12', '13', '14', '15'].map((n) => shadeVar(n));

/**
 * The shelf, in the collection's own order (collections.json). Card titles read "Line · what" (C-7): `line` and `what`
 * are verbatim fragments of the title (multi-shade cards: "N shades"); `name` is the bag title. Names are verbatim fragments of each title; `sub` is the
 * size as the title states it; `unit` the pack count in the title; `format` / `finish` come from words in the title only
 * (Lipstick, Crayon, Liquid, Gloss, Liner, Set/x N; Matte, Gloss/Glossy). Swatches: median colours sampled from the
 * product's first swatch photo (PIL, 2026-11-15). Review counts: the live listing, content/collections__best-lipsticks.md
 * (Judge.me; True Stay and Silky Matte 2.0 read "No reviews", Let Me Gloss U and Gloss Fix are past its "Load More", so
 * no count). `noCount`: the description gives no shade count, so the dot row shows only the sampled colours (no "+N").
 * `fit`: single-product shots scaled so the product fills ~85 % of the 4:5 tile height (measured from the photo).
 */
export const ITEMS = [
  { group: TRUE_STAY, line: 'True Stay', name: 'True Stay Lipstick', sub: '3.5G', format: ['lipstick'], finish: [], fit: 1.28 },
  { handle: 'recode-lip-glosses-let-me-gloss-you-1-25-ml-x-8', line: 'Let Me Gloss You', what: 'Lip Glosses × 8', name: 'Lip Glosses Let Me Gloss You', sub: '1.25 ML × 8', unit: 8, format: ['gloss', 'sets'], finish: ['glossy'], images: [0, 2], reviews: 29, swatches: ['#ba6763', '#7a2e3c', '#ba354e', '#cc7f7b', '#e3a193'] },
  { handle: 'recode-clay-matte-2-0-liquid-lipsticks-2-ml-x-10', line: 'Clay Matte 2.0', what: 'Liquid Lipsticks × 10', name: 'Clay Matte 2.0 Liquid Lipsticks', sub: '2 ML × 10', unit: 10, format: ['liquid', 'sets'], finish: ['matte'], images: [1, 2], reviews: 6, noCount: true, swatches: ['#6f2d3b', '#974958', '#af3145', '#ab5b68', '#b8707f'] },
  { handle: 'recode-mini-clay-matte-liquid-lipsticks-2-ml-x-10', line: 'Clay Matte', what: 'Liquid Lipsticks × 10', name: 'Clay Matte Liquid Lipsticks', sub: '2 ML × 10', unit: 10, format: ['liquid', 'sets'], finish: ['matte'], reviews: 368, noCount: true, swatches: ['#763c3b', '#a25955', '#ab3e44', '#b36c68', '#c1877f'] },
  { handle: 'recode-01-brown-color-bomb-lip-liner-set-of-5-5-x-0-3-g', line: 'Color Bomb', what: '01 Brown Lip Liner Set of 5', name: '01 Brown Color Bomb Lip Liner Set of 5', sub: '5 × 0.3 G', unit: 5, format: ['liner', 'sets'], finish: [], reviews: 4, swatches: ['#854b51', '#693537', '#602b2b', '#482822'] },
  { handle: 'recode-02-red-color-bomb-lip-liner-set-of-5-5-x-0-3-g-copy', line: 'Color Bomb', what: '02 Red Lip Liner Set of 5', name: '02 Red Color Bomb Lip Liner Set of 5', sub: '5 × 0.3 G', unit: 5, format: ['liner', 'sets'], finish: [], reviews: 1, swatches: ['#a15a67', '#854751', '#603b3d', '#4a2d27'] },
  { handle: 'recode-velvet-vibes-lip-crayon-set-of-8-1-5-g-x-8', line: 'Lip Crayon', what: 'Set Of 8', name: 'Smudge-proof and waterproof Lip Crayon Set Of 8', sub: '1.5 G × 8', unit: 8, format: ['crayon', 'sets'], finish: ['matte'], reviews: 41, swatches: ['#ae5469', '#bf3a4d', '#6d3249', '#b96272', '#c77c8b'] },
  { handle: 'recode-silky-matte-12-50-ml-1-25ml-x-10', line: 'Silky Matte', what: '10 Mini Liquid Lipsticks', name: '10 Silky Matte Mini Liquid Lipsticks', sub: '1.25 ML × 10', unit: 10, format: ['liquid', 'sets'], finish: ['matte'], reviews: 657, noCount: true, swatches: ['#aa4852', '#862532', '#b9213a', '#ba5a62', '#c67176'] },
  { handle: 'recode-nude-blossom-matte-mini-bullet-lipstick-set-of-5', line: 'Nude Blossom', what: 'Mini Bullet Set Of 5', name: 'Nude Blossom Matte Mini Bullet Lipstick Set Of 5', sub: '5 × 1.5 G', unit: 5, format: ['lipstick', 'sets'], finish: ['matte'], reviews: 10, swatches: ['#b66667', '#ab5161', '#c77378', '#753345', '#522431'] },
  { handle: 'recode-bold-blossom-matte-mini-bullet-lipstick-set-of-5', line: 'Bold Blossom', what: 'Mini Bullet Set Of 5', name: 'Bold Blossom Matte Mini Bullet Lipstick Set Of 5', sub: '5 × 1.5 G', unit: 5, format: ['lipstick', 'sets'], finish: ['matte'], reviews: 17, swatches: ['#871d32', '#8d4a58', '#753645', '#732e40', '#52222e'] },
  { handle: 'recode-lip-liner-smacker', line: 'Lip Liner Smacker', name: 'Made in Germany Matte Lip Liner Smacker', sub: 'Made in Germany · 1.20 G', format: ['liner'], finish: ['matte'], images: [2, 3], reviews: 21, fit: 1.07, swatches: ['#c05d70', '#ce6578', '#b35164', '#d37081', '#d57f91'] },
  // Both crayons are matte by their own description_text: Velvet Vibes "Soft matte finish"; the Set of 8 "a smooth,
  // velvety matte finish" (products.json). The titles don't say it, so the tag comes from the description.
  { handle: VV, line: 'Velvet Vibes', name: 'Velvet Vibes Lip Crayon', sub: '1.5 G', format: ['crayon'], finish: ['matte'], reviews: 1, fit: 1.23, swatches: VV_SWATCHES, shadeOf: shadeVar },
  { handle: 'recode-5-silky-matte-mini-liquid-lipsticks-6-25-ml-1-25ml-x-5', line: 'Silky Matte', what: '5 Mini Liquid Lipsticks', name: '5 Silky Matte Mini Liquid Lipsticks', sub: '1.25 ML × 5', unit: 5, format: ['liquid', 'sets'], finish: ['matte'], reviews: 55, noCount: true, swatches: ['#df153d', '#a4203a', '#ad4248', '#bf5e68', '#cd767f'] },
  { handle: 'recode-let-me-gloss-u-glosses-3-ml', line: 'Let Me Gloss U', name: 'Let Me Gloss U Lipstick - Glosses', sub: '3 ML', format: ['gloss'], finish: ['glossy'], fit: 1.15, swatches: ['#c76383', '#d27693', '#dc8ca4', '#a3536c'] },
  { handle: 'recode-10-silky-matte-2-0-mini-liquid-lipsticks-2-ml-2mlx-10', line: 'Silky Matte 2.0', what: 'Mini Liquid Lipsticks × 10', name: 'Silky Matte 2.0 Mini Liquid Lipsticks', sub: '1.25 ML × 10', unit: 10, format: ['liquid', 'sets'], finish: ['matte'], noCount: true, swatches: ['#9d474d', '#a95b65', '#98253a', '#c2778f'] },
  { handle: 'recode-gloss-fix-glossy-transfer-proof-liquid-lipstick', line: 'Gloss Fix', name: 'Gloss Fix Glossy Transfer Proof Liquid Lipstick', sub: '', format: ['liquid'], finish: ['glossy'], fit: 1.32, swatches: ['#d37c7d', '#9f4743', '#d58382', '#d99a90'] },
];

export const FORMATS = [['lipstick', 'Lipstick'], ['crayon', 'Crayon'], ['liquid', 'Liquid'], ['gloss', 'Lip gloss'], ['liner', 'Liner'], ['sets', 'Sets']];
export const FINISHES = [['matte', 'Matte'], ['glossy', 'Glossy']];

/** Resolved shelf: each item with its product(s), product count, colours, lowest price and stock state. */
export function shelf() {
  return ITEMS.map((it, i) => {
    const handles = it.group ? it.group.map((g) => g.handle) : [it.handle];
    const ps = handles.map(getProduct).filter(Boolean);
    const p = ps[0];
    const colors = it.group ? it.group.map((g) => g.color) : it.swatches;
    return { ...it, i, p, ps, n: ps.length, colors, price: Math.min(...ps.map((x) => x.price_min)), available: ps.some((x) => x.available), key: it.group ? 'true-stay' : it.handle };
  });
}

function cardFor(s, idx) {
  const o = { name: s.name, title: { line: s.line, what: s.what || '' }, sub: s.sub, unit: s.unit || 0, swatches: s.colors, rating: true, reviews: s.reviews || null, track: 'collection_card_add', eager: idx < 2, reveal: idx >= 4, images: s.images || [0, 1], shadeOf: s.shadeOf || null, noCount: !!s.noCount, fit: s.fit || 0 };
  if (s.group) {
    o.choices = s.group.map((g) => {
      const p = getProduct(g.handle);
      return { label: p.title.split('- ').pop(), handle: p.handle, price: p.price_min, mrp: p.compare_at_max, color: g.color, image: productImages(p)[0], alt: p.title };
    });
  }
  return card(s.p.handle, o);
}

const pad = (n) => String(n).padStart(2, '0');

export function render() {
  const col = getCollection(COLLECTION);
  const items = shelf();
  // Featured = the collection's own order; sold-out items always sit last (C-8).
  const ordered = [...items.filter((s) => s.available), ...items.filter((s) => !s.available)];
  const total = items.reduce((a, s) => a + s.n, 0); // 23 = collections.json products_count
  // Count at load = 00: a card row counts once its top has passed under the sticky chip bar (section.js), so the
  // ribbon starts empty when the grid top meets the bar. True Stay advances the count by its 8 shades.
  const first = 0;
  const chip = (group, key, label) => `<button class="chip" type="button" aria-pressed="false" data-f="${group}:${key}" data-track="collection_filter" data-track-value="${group}:${key}">${escapeHtml(label)} <span class="chip__n" data-n></span></button>`;
  const html = `<section class="shelf" data-ssr="collection-shelf" aria-labelledby="shelf-h">
  <header class="container shelf__head">
    <div class="shelf__title">
      <h1 class="shelf__h" id="shelf-h">Lipsticks</h1>
      <p class="shelf__n"><span class="shelf__n-big">${col?.products_count ?? total}</span> products</p>
    </div>
    <p class="shelf__lede">${escapeHtml(brand.voice.mood)}.</p>
  </header>
  <div class="shelf__bar" data-bar>
    <div class="container shelf__bar-in">
      <div class="shelf__chips" data-chips>
        <button class="chip chip--all" type="button" aria-pressed="true" data-f="all" data-track="collection_filter" data-track-value="all"><span data-all-label>All</span> <span class="chip__n">${total}</span></button>
        <div class="shelf__grp" role="group" aria-label="Format"><span class="shelf__glabel" aria-hidden="true">Format</span>${FORMATS.map(([k, l]) => chip('format', k, l)).join('')}</div>
        <div class="shelf__grp" role="group" aria-label="Finish"><span class="shelf__glabel" aria-hidden="true">Finish</span>${FINISHES.map(([k, l]) => chip('finish', k, l)).join('')}</div>
        <div class="shelf__grp" role="group" aria-label="Stock">${chip('stock', 'in', 'In stock')}</div>
        <label class="shelf__sort"><span class="visually-hidden">Sort lipsticks</span>
          <select data-sort data-track="collection_sort">
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>
        </label>
      </div>
    </div>
    <div class="container shelf__ribbon">
      <div class="shelf__rib-wrap" data-rib>
        <svg class="shelf__rib" viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <defs><linearGradient id="rib-grad" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1200" y2="0" data-grad>${ribbonStops(ordered)}</linearGradient></defs>
          <path class="shelf__rib-base" d="${RIBBON_D}" fill="none" vector-effect="non-scaling-stroke"/>
          <path class="shelf__rib-ink" d="${RIBBON_D}" pathLength="1" fill="none" stroke="url(#rib-grad)" vector-effect="non-scaling-stroke" style="stroke-dashoffset:${(1 - first / total).toFixed(4)}"/>
          <path class="shelf__rib-pay" data-pay d="${RIBBON_D}" pathLength="1" fill="none" stroke="url(#rib-grad)" vector-effect="non-scaling-stroke" style="stroke-dasharray:1;stroke-dashoffset:1"/>
        </svg>
        <span class="shelf__tip" data-tip aria-hidden="true"><img src="${img('crayons/sun-640.webp')}" width="68" height="640" alt="" decoding="async"></span>
      </div>
      <p class="shelf__count" aria-hidden="true"><span class="shelf__count-n"><span data-seen>${pad(first)}</span><span class="shelf__count-sl">/</span><span data-total>${pad(total)}</span><span class="shelf__count-u">products</span></span><span class="shelf__count-done">Every lipstick, swiped.</span></p>
    </div>
  </div>
  <div class="container shelf__body">
    <ul class="trust trust--shelf" role="list" aria-label="Shipping, payment and returns">
      ${brand.trust.map((t) => `<li class="trust__i" data-k="${t.key}"><span class="trust__l">${escapeHtml(t.text)}</span>${t.short ? `<span class="trust__s">${escapeHtml(t.short)}</span>` : ''}</li>`).join('')}
    </ul>
    <p class="visually-hidden" role="status" data-status></p>
    <ul class="shelf__grid" role="list" data-grid>
      ${ordered.map((s, idx) => `${idx === HELP_AFTER ? helpBand(ordered) : ''}${idx === WEEK_AFTER ? weekBand() : ''}${FEATURES.filter((f) => f.after === idx).map(featureTile).join('')}<li class="shelf__item" data-item="${escapeHtml(s.key)}" data-format="${s.format.join(' ')}" data-finish="${s.finish.join(' ')}" data-stock="${s.available ? 1 : 0}" data-n="${s.n}" data-price="${s.price}" data-order="${s.i}" data-colors="${escapeHtml(s.colors.join(','))}">${cardFor(s, idx)}</li>`).join('\n      ')}
    </ul>
    <div class="shelf__end" data-end>
      <svg class="shelf__end-rib" viewBox="0 0 1200 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <defs><linearGradient id="rib-grad-end" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1200" y2="0" data-grad-end>${ribbonStops(ordered)}</linearGradient></defs>
        <path d="${END_D}" pathLength="1" fill="none" stroke="url(#rib-grad-end)" vector-effect="non-scaling-stroke"/>
      </svg>
      <p class="shelf__end-t"><span class="shelf__end-n"><span data-end-n>${pad(total)}</span><span class="shelf__count-sl">/</span><span data-end-total>${pad(total)}</span></span> <span class="shelf__end-w">Every lipstick, swiped.</span></p>
    </div>
  </div>
</section>`;
  // Prerender (no document): the shared helpers write root-relative paths ("./img/…"); this page sits two levels down.
  return typeof document === 'undefined' ? html.replace(/(src|href)="\.\//g, '$1="../../') : html;
}

/** "The Week" editorial break inside the grid (full width, after row 2 on desktop / row 4 on a phone: 8 cards either
 *  way; section.js re-places it for 3 columns and hides it when a filter leaves Velvet Vibes out). The seven weekday
 *  swipes are the picker: tap a day, Add carries it. Shopify port: a "featured product" block inside main-collection. */
export const WEEK_AFTER = 8;

/** "Not sure where to start?" chooser, an <li> band inside the grid after card 6 (shade-help moved here, PM pass
 *  2026-11-26). One compact row per format; "Show N" fires shelf:filter. Hidden while a filter is on. Shopify port:
 *  snippet help-band.liquid rendered by main-collection. */
export const HELP_AFTER = 6;
export function helpBand(items) {
  const rows = FORMATS.map(([key, label]) => {
    const list = items.filter((x) => x.format.includes(key));
    const live = list.filter((x) => x.available);
    const n = list.reduce((a, x) => a + x.n, 0);
    const from = live.length ? Math.min(...live.map((x) => x.price)) : null;
    const names = [...new Set(live.map((x) => x.line || x.name))];
    return { key, label, n, from, names };
  }).filter((r) => r.n);
  return `<li class="shelf__help" data-help>
    <section class="help" aria-labelledby="help-h">
      <header class="help__head">
        <h2 class="t-h2" id="help-h">Not sure where to start?</h2>
        <p class="help__lede">Pick one and the shelf shows only that.</p>
      </header>
      <ul class="help__rows" role="list">
        ${rows.map((r) => `<li class="help__row">
          <p class="help__f">${escapeHtml(r.label)}</p>
          <p class="help__names">${escapeHtml(r.names.slice(0, 3).join(' · '))}${r.names.length > 3 ? ` · and ${r.names.length - 3} more` : ''}</p>
          <p class="help__from">${r.from ? `from <span class="price">${formatPrice(r.from)}</span>` : 'Sold out'}</p>
          <button class="btn btn--ghost help__show" type="button" data-format="${r.key}" data-track="collection_help_filter" data-track-value="format:${r.key}">Show ${r.n}</button>
        </li>`).join('')}
      </ul>
    </section>
  </li>`;
}
export function weekBand() {
  const vv = getProduct(VV);
  const pics = productImages(vv);
  const days = WEEK.map((d) => ({ ...d, v: vv.variants.find((v) => v.title.startsWith(d.n)) })).filter((d) => d.v);
  const d0 = days.find((d) => d.v.available) || days[0];
  const payload = { handle: VV, title: 'Velvet Vibes Lip Crayon', price: d0.v.price, size: d0.v.title, img: pics[0]?.file, shade: `var(--${d0.key})` };
  return `<li class="shelf__week" data-week data-format="crayon" data-finish="matte" style="--c:var(--${d0.key})">
        <section class="week" aria-labelledby="week-h">
          <div class="week__copy">
            <p class="week__k">The Week · 09–15</p>
            <h2 class="week__h" id="week-h"><a class="week__link" href="${route(`/products/${VV}`)}">Velvet Vibes</a></h2>
            <p class="week__sub"><span>${vv.variants.length} shades</span> · <span class="price">${formatPrice(vv.price_min)}</span>${vv.compare_at_max > vv.price_min ? ` <s class="price__mrp"><span class="visually-hidden">MRP </span>${formatPrice(vv.compare_at_max)}</s>` : ''}</p>
          </div>
          <fieldset class="week__days" data-week-days>
            <legend class="visually-hidden">Pick a weekday shade</legend>
            ${days.map((d) => `<label class="week__day" style="--c:var(--${d.key})"><input type="radio" name="week-day" value="${escapeHtml(d.v.title)}" data-key="${d.key}" data-name="${d.n} ${d.day}" data-price="${d.v.price}"${d === d0 ? ' checked' : ''}${d.v.available ? '' : ' disabled'}><span class="week__swipe">${swipeSvg({ line: true, color: `var(--${d.key})`, width: 18 })}</span><span class="week__dl"><span>${d.n}</span> <span>${d.short}</span></span><span class="visually-hidden">${escapeHtml(d.day)}</span></label>`).join('')}
          </fieldset>
            <img class="week__crayon" data-week-img src="${img(`crayons/${d0.key}-640.webp`)}" width="68" height="640" alt="Velvet Vibes Lip Crayon, ${escapeHtml(d0.n)} ${escapeHtml(d0.day)}" loading="lazy" decoding="async">
          <div class="week__buy">
            <p class="week__pick" data-week-pick>${d0.n} · ${d0.day}</p>
            <button class="btn btn--solid week__add" type="button" ${addAttr(payload)} data-track="collection_week_add">Add ${d0.n} ${d0.day} · ${formatPrice(d0.v.price)}</button>
          </div>
        </section>
      </li>`;
}

/** Feature tiles (KK's "Under The Stars" / "Zila" placement): 2 columns x 2 rows inside the grid on desktop (cards
 *  flow beside them, grid-auto-flow: dense), full width on a phone. One shade at poster scale: the brand's own
 *  zig-zag (lib/swipe.js, traced from photo 12) drawn in the shade's colour when the tile is half in view (drawStroke,
 *  phone and desktop), the product photo large, the shade name in display type, price and Add. section.js re-places
 *  them (after 4 and 12 visible cards) and hides them while a filter is on. Shopify port: a "featured shade" block
 *  inside main-collection (product + variant pickers).
 *  Velvet Vibes 05: photo 5's crayon cut out (background removal only, preview/public/img/crayons/red-flag-*.webp).
 *  True Stay 01: its second photo (no swatch smear), background removed (public/img/cutouts/), so the drawn stroke is
 *  the only swipe on the tile. */
export const FEATURES = [
  { key: 'vv05', after: 4, side: 'l', handle: VV, variant: '05', line: 'Velvet Vibes', title: 'Velvet Vibes Lip Crayon', format: ['crayon'], finish: ['matte'],
    pic: { src: 'crayons/red-flag-1200.webp', w: 133, h: 1200, cut: true } },
  { key: 'ts01', after: 12, side: 'r', handle: 'recode-true-stay-lipstick-3-5g-01-cherry-rush', line: 'True Stay', title: 'True Stay Lipstick', format: ['lipstick'], finish: [],
    color: '#9b1e2a', pic: { src: 'cutouts/true-stay-01-cherry-rush-1200.webp', w: 184, h: 1200, cut: true } },
];
export function featureTile(f) {
  const p = getProduct(f.handle);
  if (!p) return '';
  const v = f.variant ? p.variants.find((x) => x.title.startsWith(f.variant)) : p.variants[0];
  if (!v) return '';
  const pics = productImages(p);
  const shade = f.variant ? shadeName(v.title) : p.title.split('- ').pop(); // "05 · Red Flag Energy" / "01 Cherry Rush"
  const [num, ...rest] = shade.replace(' · ', ' ').split(' ');
  const name = rest.join(' ');
  const color = f.color || shadeVar(v.title);
  const price = v.price ?? p.price_min;
  const mrp = v.compare_at_price ?? p.compare_at_max;
  const ph = f.pic ? null : pics[f.photo] || pics[0];
  const imgFile = f.variant ? `${f.handle}-${Number(f.variant)}.webp` : (pics[0]?.file);
  const payload = { handle: p.handle, title: f.title, price, size: v.title === 'Default Title' ? shade : v.title, img: imgFile, shade: color };
  const sold = !v.available;
  const alt = `${p.title.replace(/^Recode\s+/i, '')}${f.variant ? `, ${num} ${name}` : ''}`;
  const pic = f.pic
    ? `<img class="feat__img feat__img--cut" src="${img(f.pic.src)}" width="${f.pic.w}" height="${f.pic.h}" alt="${escapeHtml(alt)}" loading="lazy" decoding="async">`
    : `<img class="feat__img" src="${ph.src}" width="${ph.width}" height="${ph.height}" alt="${escapeHtml(alt)}" loading="lazy" decoding="async">`;
  return `<li class="shelf__feat shelf__feat--${f.side}" data-feat="${f.key}" data-handle="${escapeHtml(p.handle)}" data-format="${f.format.join(' ')}" data-finish="${f.finish.join(' ')}" style="--c:${color};--rot:${f.side === 'l' ? '-22deg' : '16deg'}">
        <article class="feat">
          <svg class="feat__stroke" viewBox="${SWIPE_VIEWBOX}" aria-hidden="true" focusable="false"><path d="${SWIPE_D}" pathLength="1" fill="none" stroke="var(--c)" stroke-width="104" stroke-linecap="round" stroke-linejoin="round" style="stroke-dasharray:1;stroke-dashoffset:0"/></svg>
          ${pic}
          <div class="feat__copy">
            <p class="feat__k"><span>${escapeHtml(f.line)}</span> · <span>${escapeHtml(num)}</span></p>
            <h3 class="feat__h"><a class="feat__link" ${linkAttrs(`/products/${p.handle}`)}>${escapeHtml(name)}</a></h3>
            <p class="feat__price price"><span class="visually-hidden">Price </span>${formatPrice(price)}${mrp > price ? `<s class="price__mrp"><span class="visually-hidden">MRP </span>${formatPrice(mrp)}</s>` : ''}</p>
            <button class="btn btn--solid feat__add" type="button" ${addAttr(payload)} data-track="collection_feature_add"${sold ? ' disabled' : ''}>${sold ? 'Sold out' : `Add ${escapeHtml(num)} ${escapeHtml(name)} · ${formatPrice(price)}`}</button>
          </div>
        </article>
      </li>`;
}

/** Gradient stops: every product's colour in grid order (True Stay contributes its 8 shades), so the ribbon's tip shows
 *  the colour of the row in view without per-frame colour work. */
export function ribbonStops(list) {
  const colors = list.flatMap((s) => (s.n > 1 ? s.colors.slice(0, s.n) : [s.colors[0]]));
  const last = Math.max(1, colors.length - 1);
  return colors.map((c, i) => `<stop offset="${(i / last).toFixed(4)}" style="stop-color:${c}"/>`).join('');
}

/** The ribbon: a hand-drawn zig-zag across the shelf (11 swings), in the swipe's rhythm. viewBox 0 0 1200 40. */
export const RIBBON_D = (() => {
  let d = 'M4 26';
  const n = 22, w = 1192 / n;
  for (let i = 1; i <= n; i++) {
    const x = 4 + i * w;
    d += ` Q${(x - w / 2).toFixed(1)} ${i % 2 ? 6 : 36} ${x.toFixed(1)} ${i % 2 ? 18 : 24}`;
  }
  return d;
})();

/** The end-of-grid payoff stroke: seven wide swings (one per weekday), viewBox 0 0 1200 100. */
export const END_D = (() => {
  let d = 'M20 62';
  const n = 7, w = 1160 / n;
  for (let i = 1; i <= n; i++) {
    const x = 20 + i * w;
    d += ` C${(x - w * 0.75).toFixed(1)} ${i % 2 ? 4 : 96} ${(x - w * 0.25).toFixed(1)} ${i % 2 ? 4 : 96} ${x.toFixed(1)} ${i === n ? 40 : 50}`;
  }
  return d;
})();

export const VV_HANDLE = VV;
export const vvRoute = () => route(`/products/${VV}`);
export const vvPrice = () => formatPrice(getProduct(VV).price_min);
