// Shopify port: sections/collection-compare.liquid (product list setting, six products; rows from metafields:
// custom.compartments, custom.capacity, custom.dimensions_cm, custom.weight, custom.lid).
// Collection #7 "Side by side" (DESIGN-DIRECTION §5; CRO-SPEC C6): six boxes in one table, every value read from that
// box's own description (lib/curation.js COMPARE, each with its source line): price, material (the MATERIAL line, as
// written), what it holds, capacity per container or compartment ("… ml each" wherever the box's own words say
// "of 90 ML each" and the like, fix round 2; EL-005-058 stays "50 ml", its source says only "Capacity: 50 ml"), size
// (L × W × H, cm), weight, lid, and the verbatim review count where the live site shows one.
// "+ Add · ₹999" under every column opens the bag. Phone: the columns swipe under a fixed row-label column (a native
// horizontal scroller, keyboard focusable); desktop: the whole table. Motion: a quiet fade up (§4.9).
import { escapeHtml, getProduct, cardItem, materialLine, formatPrice, fmtCount, img, srcset, linkAttrs, route, productPath } from '../../lib/data.js';
import { COMPARE } from '../../lib/curation.js';
import { addPayload, cardLabel } from '../../lib/components/stall-card.js';

/** The name with its last word and the "↗" mark kept together on one line (the mark never wraps alone). */
const lastWordWith = (name, mark) => {
  if (!mark) return escapeHtml(name);
  const i = name.lastIndexOf(' ');
  return `${escapeHtml(name.slice(0, i + 1))}<span class="cmp__nw">${escapeHtml(name.slice(i + 1))}${mark}</span>`;
};

export function render() {
  const cols = COMPARE.map((x) => ({ ...x, p: getProduct(x.handle) })).filter((x) => x.p?.available).map((x) => ({ ...x, c: cardItem(x.p) }));
  const th = (x) => {
    const live = route(productPath(x.handle)) === null;
    const pic = x.c.img;
    return `<th scope="col" class="cmp__col">
      <a class="cmp__prod" ${linkAttrs(productPath(x.handle))}>
        <span class="cmp__pic${pic.white ? ' is-white' : ''}"><img src="${img(pic.file, 360)}" srcset="${srcset(pic.file, pic.w, { widths: [160, 360] })}" sizes="(min-width: 768px) 120px, 88px" width="${pic.w}" height="${pic.h}" alt="" loading="lazy" decoding="async"></span>
        <span class="cmp__name">${lastWordWith(x.name, live ? '<span class="live-mark" aria-hidden="true"></span><span class="visually-hidden"> (on the live site)</span>' : '')}</span>
      </a>
    </th>`;
  };
  const row = (label, fn, cls = '') => `<tr${cls ? ` class="${cls}"` : ''}><th scope="row">${escapeHtml(label)}</th>${cols.map((x) => `<td>${fn(x)}</td>`).join('')}</tr>`;
  const reviews = (x) => (x.c.reviews ? `${fmtCount(x.c.reviews)} review${x.c.reviews === 1 ? '' : 's'}` : '<span aria-hidden="true">–</span><span class="visually-hidden">No review count on the live site</span>');
  return `<section class="cmp section" data-section="compare" aria-labelledby="cmp-h">
  <div class="container">
    <div class="shead" data-reveal>
      <p class="t-eyebrow">Which box is mine? · Six of the twenty</p>
      <h2 id="cmp-h">Side by side</h2>
      <p class="shead__sub">Size, capacity and lid, each from the box's own spec lines.</p>
    </div>
  </div>
  <div class="cmp__wrap" role="region" aria-labelledby="cmp-h" tabindex="0" data-reveal>
    <table class="cmp__t">
      <caption class="visually-hidden">Six spice boxes compared: price, material, compartments, capacity, size, weight, lid and reviews</caption>
      <thead><tr><th scope="col" class="cmp__corner"><span class="visually-hidden">Spice box</span><span class="cmp__hint" aria-hidden="true">Swipe →</span></th>${cols.map(th).join('')}</tr></thead>
      <tbody>
        ${row('Price', (x) => `<span class="cmp__price">${formatPrice(x.p.price_min)}</span>`)}
        ${row('Material', (x) => escapeHtml(materialLine(x.p)))}
        ${row('Holds', (x) => escapeHtml(x.holds))}
        ${row('Capacity', (x) => escapeHtml(x.capacity))}
        ${row('Size (L × W × H)', (x) => escapeHtml(x.size))}
        ${row('Weight', (x) => escapeHtml(x.weight))}
        ${row('Lid', (x) => escapeHtml(x.lid))}
        ${row('Reviews', reviews)}
      </tbody>
      <tfoot><tr><th scope="row"><span class="visually-hidden">Add to bag</span></th>${cols.map((x) => `<td><button class="card__add cmp__add" type="button" data-add="${addPayload(x.c)}" data-track="collection_card_add" aria-label="Add to bag: ${escapeHtml(cardLabel(x.c))}"><span aria-hidden="true">+</span> Add · ${formatPrice(x.p.price_min)}</button></td>`).join('')}</tr></tfoot>
    </table>
  </div>
</section>`;
}
