// Shopify port: sections/home-chooser.liquid (4 blocks: protein type, pack image, highlight line, filter key; the link is
// the collection URL with ?type=<key>). Platform port: custom component.
// "Which protein is mine?" on home (V2-PLAN §3 Home; CRO audit H-5/HIGH "no which-protein entry"): the four proteins
// as pastel tiles right under the trust strip, each with its own pouch cut-out, the first highlight line verbatim
// (products.json, same lines and trims as the Shop All chooser), the number of packs and "From ₹…" (the lowest listed
// price, formatPrice). A tap deep-links to Shop All filtered to that protein (/collections/shop-all/?type=<key>; the
// collection page reads it on load). Phones: a 2 x 2 grid of short tiles (so the first product card is one screen
// below); desktop: one row of four. Motion: the tiles rise as a group in view (initReveals), the same on phones.
import { getProduct, escapeHtml, formatPrice, route, img as imgUrl } from '../../lib/data.js';
import cutoutMeta from '../../lib/cutouts.json';
import { shopAll } from '../../lib/catalogue.js';
import { TILES, trimLine, packsOf, minOf } from '../protein-chooser/section.js';

// W3 r1: the pouch-only -pack-240 / -480 crops (never upscaled: 96 px tall on phones, 160 px on desktop, ≤ 2x).
const PACK_IMG = { concentrate: 'home-image-11', isolate: 'home-image-12', plant: 'home-image-9', yeast: 'home-image-10' };
const packImg = (key) => {
  const base = PACK_IMG[key], f = (w) => `${base}-pack-${w}.webp`, m = cutoutMeta.files[f(480)];
  return m && { src: imgUrl(f(240)), srcset: `${imgUrl(f(240))} 240w, ${imgUrl(f(480))} 480w`, width: m.width, height: m.height };
};

export function render() {
  const items = shopAll();
  const base = route('/shop/all') || '#';
  const tile = (t) => {
    const p = getProduct(t.from);
    const packs = packsOf(items, t);
    const min = minOf(packs);
    const img = packImg(t.key);
    return `<li class="hch__t" data-pack="${t.pack}" data-reveal>
      <a class="hch__a" href="${base}?type=${t.key}" data-track="home_chooser" data-track-value="${t.key}">
        <span class="hch__img" aria-hidden="true">${img ? `<img src="${img.src}" srcset="${img.srcset}" sizes="(max-width: 767px) 90px, 150px" width="${img.width}" height="${img.height}" alt="" loading="lazy" decoding="async">` : ''}</span>
        <span class="hch__name">${escapeHtml(t.name)}</span>
        <span class="hch__line">${escapeHtml(trimLine(p.highlights[t.lines[0]]))}</span>
        <span class="hch__go t-mono">${min ? `<span class="hch__from">From <span class="t-num">${formatPrice(min)}</span></span>` : ''}<span class="hch__count">${packs.length} ${packs.length === 1 ? 'pack' : 'packs'}</span><span class="hch__arrow" aria-hidden="true">→</span></span>
      </a>
    </li>`;
  };
  return `
<section class="hch" aria-labelledby="hch-h">
  <div class="container">
    <h2 class="hch__h t-display" id="hch-h" data-reveal="widen"><span class="line">Which protein</span> <span class="line">is mine?</span></h2>
    <ul class="hch__grid" role="list" data-reveal-group="80">${TILES.map(tile).join('')}</ul>
  </div>
</section>`;
}
