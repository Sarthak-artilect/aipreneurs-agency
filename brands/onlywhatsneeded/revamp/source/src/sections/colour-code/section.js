// Shopify port: sections/main-collection-banner.liquid (collection.title, products_count, the trust-strip snippet; pouch
// row = blocks with an image + filter key). Platform port: custom component above the shop-all-screen grid.
// Shop All V2 header (V2-PLAN §5 Shop All; DESIGN-DIRECTION §4.6 The Colour Code):
//   1. Whey band (the hero colour, full bleed): eyebrow built from the product names, H1 "Shop all" (the LCP: text,
//      never animated), the live count in the eyebrow ("14 products", collections.json products_count), the line "One stop place for
//      all our products" (the collection's page title, audit C-3), "Every batch tested. Every result public"
//      (content/product__whey-protein-2.md) + Check test reports, and the shared trust strip (lib/components/trust-strip).
//   2. The Colour Code shelf on paper: one row of six pouches (100-110 px tall on desktop with name + lowest listed
//      price; 56 px wide on phones, pouch only), ordered by the chip they land in: concentrate, isolate, unflavoured
//      (Whey), yeast, plant, shaker (Merch). The unflavoured slot is a neutral outline (no photo of that pack exists).
//      On scroll each pouch flies into the swatch inside its chip, the chip border pulses as it lands; when the last one
//      lands the rail plays the coded beat (swatches 40 → 48 px, a pastel flood per chip, counts flap up from 0), and once
//      every pouch has landed and the shelf is off-screen the shelf collapses for good (lib/moments.js colourCode,
//      started by sections/shop-chips, which owns the rail). Each pouch is also a button that filters the grid.
//      Phones: the trust strip moves below the grid (sections/trust-strip, page "collection") so the first card row
//      is in the first screen. Reduced motion: no shelf (CSS), the chips carry their pouches.
import { cutout, shelfPack, escapeHtml, countOf, formatPrice } from '../../lib/data.js';
import { brand, reportsHref } from '../../lib/brand.js';
import { ROW, setFilter, filterLabel, shopAll } from '../../lib/catalogue.js';
import { trustStrip } from '../../lib/components/trust-strip.js';
import { pressStamps } from '../../lib/components/stamp.js';
import { pouchOutline, SOON_AR } from '../../lib/components/pouch-soon.js';

const TAG = { whey: 'Concentrate', isolate: 'Isolate', yeast: 'Yeast', plant: 'Plant', unflavoured: 'Unflavoured', shaker: 'Shaker' };
// Where each shelf pouch lands (DESIGN-DIRECTION §4.6 dock map): one pouch swatch per chip. The isolate and the
// unflavoured join the concentrate in the Whey Protein swatch (they land on it and merge).
export const DOCK = { whey: 'whey', isolate: 'whey', unflavoured: 'whey', yeast: 'yeast', plant: 'plant', shaker: 'shaker' };

export function render() {
  const n = countOf('shop-all');
  const items = shopAll();
  // Lowest listed price of the single packs in each pouch world (bundles excluded; the shaker is its own row).
  const from = (key) => {
    const ps = items.filter((x) => (key === 'shaker' ? x.capacity : x.pack === key && !x.bundle && !x.capacity) && x.price).map((x) => x.price);
    return ps.length ? Math.min(...ps) : null;
  };
  const pouch = (r) => {
    const min = from(r.key);
    const dock = `data-dock-pouch="${r.key}" data-dock-to="${DOCK[r.key]}"`;
    // The unflavoured (without lecithin) pack has no photo of its own: a neutral outline, never the with-lecithin shot.
    const soon = r.key === 'unflavoured';
    let media;
    if (soon) media = `<span class="ccode__soon" ${dock} data-dock-fade data-ar="${SOON_AR.toFixed(4)}">${pouchOutline()}</span>`;
    else {
      const c = r.key === 'shaker' ? cutout('shaker') : shelfPack(r.key);
      media = `<img class="ccode__img" ${dock} src="${c.src}" srcset="${c.srcset}" sizes="(max-width: 767px) 60px, 120px" width="${c.width}" height="${c.height}" alt="" loading="eager" decoding="async">`;
    }
    return `<li class="ccode__slot${r.key === 'shaker' ? ' ccode__slot--crop' : ''}${soon ? ' ccode__slot--soon' : ''}" data-reveal>
      <button class="ccode__btn" type="button" data-dock-slot data-shelf-filter="${r.chip}" data-track="collection_filter" data-track-value="shelf:${r.chip}" aria-label="Show ${escapeHtml(filterLabel(r.chip))}: ${escapeHtml(r.name)}${soon ? ' (pack photo to come)' : ''}">${media}</button>
      <span class="ccode__tag" aria-hidden="true"><span class="ccode__name t-mono">${TAG[r.key]}</span>${min ? `<span class="ccode__from t-mono">from ${formatPrice(min)}</span>` : ''}${soon ? '<span class="ccode__from ccode__note t-mono">Photo to come</span>' : ''}</span>
    </li>`;
  };
  return `
<section class="ccode" data-ccode aria-labelledby="shop-h">
  <div class="ccode__band">
    <div class="container ccode__in">
      <div class="ccode__head">
        <p class="ccode__eyebrow t-eyebrow"><span class="t-num">${n}</span> products · protein powders: whey, isolate, plant, yeast</p>
        <h1 class="ccode__h t-display" id="shop-h">Shop all</h1>
      </div>
      <div class="ccode__side">
        <p class="ccode__line">One stop place for all our products</p>
        <p class="ccode__proof t-mono">${escapeHtml(brand.lines.everyBatch.text)}. <a class="ccode__rep" href="${escapeHtml(reportsHref)}" target="_blank" rel="noopener" data-track="collection_reports">Check test reports<span class="visually-hidden"> (opens the live site)</span></a></p>
      </div>
    </div>
    <div class="container ccode__trust">${trustStrip({ cls: 'trust--band' })}</div>
  </div>
  <div class="ccode__shelf" data-ccode-shelf>
    <div class="container">
      <ul class="ccode__row" role="list" data-reveal-group="70" aria-label="The range, by pouch colour">${ROW.map(pouch).join('')}</ul>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  pressStamps(el);
  el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-shelf-filter]');
    if (b) setFilter(b.dataset.shelfFilter, { source: 'shelf' });
  });
}
