// The store card (V2-PLAN §6 "Cards"; audit §2.6). Shopify port: snippets/product-card.liquid.
// One component for all 14 packs: a 4:5 pastel tile with the pouch-only cut-out at 72 % of the tile height on one
// baseline (bundles: pouch + shaker on the same baseline; 2 kg packs: the 1 kg pouch twice, as the name says), the
// small PASSED stamp on protein packs, badges only from source ("without lecithin": in its name; no "New": whether
// the yeast protein carries a new-launch label is asked in the footer list), a neutral outline tile with "Photo to
// come" for a pack with no photo of its own (lib/components/pouch-soon.js), Archivo 22 name (2 lines max; the full verbatim name in title and for AT), a mono
// 13 variant line built from the name's own segments ("24g · 1 kg · Cocoa"), price (formatPrice) 18 mono, ₹/kg from
// the listed price and the pack size, "★4.5 (1,396)" verbatim (card-only packs: the star alone, no count, no
// placeholder), a 40 px "+" corner add button. Hover: image scale 1.03 + top rule draw; press: translateY 1 px.
// DOM-free render (prerendered at build time) and reused client-side by lib/search.js from the header's JSON index.
import { escapeHtml, formatPrice, linkAttrs, packCut, crop, sizeOf } from '../data.js';
import { stamp } from './stamp.js';
import { pouchOutline } from './pouch-soon.js';

const WEIGHT = /^\d+(\.\d+)?\s*(kg|g)\b|pack/i;
const GRAMS = /^(\d+\s*g)\s+/i;

/** Plain card data from a catalogue item (lib/catalogue.js shopAll()). Serialisable: the header's search index. */
export function cardItem(it) {
  if (!it || !it.title) return null;
  const [first, ...rest] = it.title.split(' | ').map((s) => s.trim());
  const bundle = !!it.bundle || / \+ /.test(first);
  let name = first, variant = [], kind = 'pouch';
  if (bundle) {
    const [a, b] = first.split(' + ');
    // "24g Whey Protein Concentrate 1kg + Stainless Steel Metal Shaker (White) 750ml" → name "Whey Protein Concentrate",
    // variant "1 kg + Metal Shaker 750 ml": every word is a segment of the title (W2 fix: no "24g · + Stainless…").
    const w = a.match(/(\d+(?:\.\d+)?)\s*(kg|g)\s*$/i);
    name = a.replace(GRAMS, '').replace(/\s*\d+(?:\.\d+)?\s*(?:kg|g)\s*$/i, '');
    const cap = b.match(/(\d+)\s*ml\b/i);
    const part = b.match(/Metal Shaker/i)?.[0] || b.replace(/\s*\(.*?\)|\s*\d+\s*ml\b/gi, '').trim();
    variant = [`${w ? `${w[1]} ${w[2].toLowerCase()} + ` : '+ '}${part}${cap ? ` ${cap[1]} ml` : ''}`];
    kind = 'bundle';
  } else if (it.capacity) {
    kind = 'shaker';
    variant = [it.capacity];
  } else {
    name = first.replace(GRAMS, '');
    const flavour = rest.filter((v) => !WEIGHT.test(v));
    variant = [first.match(GRAMS)?.[1], it.size?.label, ...flavour].filter(Boolean);
    if (it.multi) kind = 'multi';
  }
  // Size for the bag and tracking (W2 carry-over): the PDP's string ("1Kg Pack · Cocoa"), never the protein grams.
  // Bundles: the pouch weight in the name + the shaker part, verbatim ("1kg + Stainless Steel Metal Shaker (White) 750ml").
  const size = sizeOf(it.title) || (bundle ? [first.split(' + ')[0].match(/(\d+(?:\.\d+)?\s*(?:kg|g))\s*$/i)?.[1], first.split(' + ')[1]].filter(Boolean).join(' + ') : it.capacity || null);
  const mediaKey = it.media?.[0] && it.media[0] !== 'shaker' ? it.media[0] : null;
  const pouch = mediaKey ? packCut(mediaKey) : null;
  // W2: the shaker tile uses its own studio crop of products/metal-shaker-1 (3000 px source, scripts/shaker-card.mjs),
  // shown on its own backdrop colour and never above its native size (the white-balanced shelf crop read as blurred).
  const shaker = kind === 'shaker' || kind === 'bundle' ? crop('metal-shaker-1-card', [320, 640, 752]) : null;
  const badge = /without lecithin/i.test(it.title) ? 'without lecithin' : null;
  return {
    handle: it.handle, title: it.title, name, variant: variant.join(' · '), size, price: it.price, kg: it.kg || null,
    rating: it.rating ? { star: String(it.rating.star), count: it.rating.count ?? null } : null,
    pack: it.pack || null, kind: it.photoNote && !pouch ? 'soon' : kind, badge, multi: it.multi ? it.size?.label || null : null, groups: it.groups || [],
    pouch: pouch ? { file: pouch.file, src: pouch.src, srcset: pouch.srcset, w: pouch.width, h: pouch.height } : null,
    shaker: shaker ? { src: shaker.src, srcset: shaker.srcset, w: shaker.width, h: shaker.height } : null,
    live: `/product/${it.handle}`,
  };
}

const SIZES = '(max-width: 767px) 46vw, 23vw';
const ratingHtml = (r) => (r ? `<span class="card__rating t-mono"><span aria-hidden="true">★</span>${escapeHtml(r.star)}<span class="visually-hidden"> out of 5</span>${r.count ? ` (${Number(r.count).toLocaleString('en-IN')})` : ''}</span>` : '');

/** The card. `c` = cardItem(); o.reveal adds the in-view entrance; o.eager loads the image at once; o.track names the
 *  "+" event (lib/track.js; design/MEASUREMENT.md); o.attrs adds attributes to the <li> (Shop All filter/sort data). `c.note`: one
 *  optional mono line under the price, for a fact computed from listed prices (bundle savings, V2-PLAN §3). */
export function storeCard(c, { reveal = true, eager = false, cls = '', track = '', attrs = '' } = {}) {
  if (!c) return '';
  const id = `item-${c.handle}`;
  const alt = `${c.title}${c.kind === 'bundle' ? ': the pouch' : c.kind === 'multi' ? ': the 1 kg pouch' : ''}`;
  const pic = (p, extra = '', altText = alt) => `<img class="card__img${extra}" src="${p.src}" srcset="${p.srcset}" sizes="${SIZES}" width="${p.w}" height="${p.h}" alt="${escapeHtml(altText)}" ${eager ? 'loading="eager"' : 'loading="lazy"'} decoding="async">`;
  let media = '';
  if (c.kind === 'shaker' && c.shaker) media = pic(c.shaker, ' card__img--shaker');
  else if (c.kind === 'bundle') media = `${c.pouch ? pic(c.pouch, ' card__img--left') : ''}${c.shaker ? `<span class="card__plinth">${pic(c.shaker, ' card__img--plinth', 'Metal Shaker (White)')}</span>` : ''}`;
  else if (c.kind === 'multi' && c.pouch) media = `${pic(c.pouch, ' card__img--back', '')}${pic(c.pouch)}`;
  else if (c.pouch) media = pic(c.pouch);
  else if (c.kind === 'soon') media = `<span class="card__soon" role="img" aria-label="Pack photo to come">${pouchOutline('card__soon-svg')}<span class="card__soon-l t-mono" aria-hidden="true">Photo to come</span></span>`;
  const add = escapeHtml(JSON.stringify({ handle: c.handle, title: c.title, price: c.price, size: c.size || c.variant, qty: 1, img: c.pouch?.file || null }));
  return `<li class="card${c.kind === 'shaker' ? ' card--paper' : ''}${cls ? ` ${cls}` : ''}"${c.pack ? ` data-pack="${c.pack}"` : ''}${reveal ? ' data-reveal' : ''} data-item data-groups="${escapeHtml(c.groups.join(' '))}"${attrs ? ` ${attrs}` : ''} id="${id}">
  <div class="card__tile">
    ${media}
    ${c.multi ? `<span class="card__tag t-mono" aria-hidden="true">${escapeHtml(c.multi)}</span>` : c.badge ? `<span class="card__tag t-mono">${escapeHtml(c.badge)}</span>` : ''}
    ${c.pack && c.kind !== 'shaker' ? `<span class="card__stamp">${stamp({ small: true })}<span class="visually-hidden">7 Critical Lab Tests PASSED</span></span>` : ''}
    ${linkAttrs(c.live).includes('data-unbuilt') ? '<span class="card__pv t-mono" aria-hidden="true">Preview only</span>' : ''}
    <button class="card__add" type="button" data-add="${add}"${track ? ` data-track="${escapeHtml(track)}"` : ''} aria-label="Add ${escapeHtml(c.title)} to bag"><span aria-hidden="true">+</span></button>
  </div>
  <div class="card__body">
    <h3 class="card__name" title="${escapeHtml(c.title)}"><a class="card__link" ${linkAttrs(c.live)}>${escapeHtml(c.name)}<span class="visually-hidden"> (${escapeHtml(c.title)})</span></a></h3>
    ${c.variant ? `<p class="card__var t-mono">${escapeHtml(c.variant)}</p>` : ''}
    <p class="card__row">
      <span class="card__price"><span class="t-price">${c.price ? formatPrice(c.price) : ''}</span>${c.kg ? `<span class="card__kg t-mono">${escapeHtml(c.kg)}</span>` : ''}</span>
      ${ratingHtml(c.rating)}
    </p>
    ${c.note ? `<p class="card__note t-mono">${escapeHtml(c.note)}</p>` : ''}
  </div>
</li>`;
}
