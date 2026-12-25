// Store card: ONE component for every grid, rail, search result and pack row (DESIGN-DIRECTION §5 "Card data
// everywhere"; CRO-SPEC C3, H4). Shopify port: snippets/product-card.liquid.
// - Photo on its OWN sampled ground (--ground, from scripts/lqip.mjs), so the photo edge disappears; the "AS SEEN ON
//   TV" corner box is clipped where the photo has one (static clip-path; the ground behind is the same colour).
//   The photo is never edited. Second photo on hover ((hover: hover) only; it is never fetched on phones).
// - Name verbatim; pack line (the first in-stock pack); price + MRP as in products.json ("₹199 · MRP ₹319");
//   ₹ per litre where the pack is stated in litres (mono, "computed"); review COUNT verbatim (stars only for the
//   fragrance detergent's verbatim 4.8); a pooled count carries a footnote to the footer's verbatim grouping line.
// - Quick add "+" (48 px): one in-stock pack → [data-add] straight to the bag; more → opens the pack sheet
//   (lib/pack-sheet.js) whose rows are [data-add] buttons with the same data-track name.
// - The whole card is tappable (stretched link); the "+" and the footnote sit above it.
// DOM-free: prerendered at build time, and rendered client-side by lib/search.js from the header's JSON index.
import { escapeHtml, formatPrice, linkAttrs, img, srcset } from '../data.js';
import { isTrial, TRIAL_NOTE } from '../ui.js';

const SIZES = '(max-width: 767px) 46vw, (max-width: 1279px) 30vw, 22vw';
const fmtCount = (n) => Number(n).toLocaleString('en-IN');

/** "Fragrance Liquid Laundry Detergent · 1 L Bottle · ₹199" for labels and the bag. */
export const cardLabel = (c) => [c.title, c.pack, c.price ? formatPrice(c.price) : ''].filter(Boolean).join(', ');

/** The [data-add] JSON for a card's shown pack (or a given pack from c.packs). */
export function addPayload(c, pack) {
  const p = pack || { label: c.pack, price: c.price };
  // The bag thumb must show the pack chosen. Packs from cardItem() carry their own photo (or null: no thumb, never
  // another pack's photo); a bare pack from packsOf() keeps the caller's c.img (bottle-once passes the pack's photo).
  const file = pack && 'img' in pack ? pack.img?.file || null : c.img?.file || null;
  return escapeHtml(JSON.stringify({ handle: c.handle, title: c.title, price: p.price, size: p.label || '', img: file, qty: 1 }));
}

/** Review line: "★ 4.8 · 438 reviews*" / "179 reviews". Empty when the live card shows none. */
export function reviewLine(r, { foot = true } = {}) {
  if (!r?.count) return '';
  const star = r.star ? `<span aria-hidden="true">★</span> ${escapeHtml(r.star)}<span class="visually-hidden"> out of 5</span> · ` : '';
  // A pooled count: "*" links to the verbatim pooled-reviews note (which products share it is a client question).
  const fn = !r.pooled || !foot ? '' : `<a class="card__fn" href="#pooled-note" aria-label="About this review count">*</a>`;
  return `<p class="card__rev">${star}${fmtCount(r.count)} review${Number(r.count) === 1 ? '' : 's'}${fn}</p>`;
}

/** Media block: pack shot on its own ground, optional hover photo. */
function media(c, { eager }) {
  if (!c.img) return '<span class="card__media card__media--none" aria-hidden="true"></span>';
  const a = c.img, b = c.img2;
  const main = `<img class="card__img" src="${img(a.file.replace(/\.webp$/, '-480.webp'))}" srcset="${srcset(a.file, a.w)}" sizes="${SIZES}" width="${a.w}" height="${a.h}" alt="${escapeHtml(c.title)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
  const alt = b ? `<img class="card__img card__img--alt${b.badge ? ' card__img--badge' : ''}" src="${img(b.file.replace(/\.webp$/, '-480.webp'))}" srcset="${srcset(b.file, b.w)}" sizes="${SIZES}" width="${b.w}" height="${b.h}" alt="" loading="lazy" decoding="async" style="--ground2:${b.ground || 'transparent'}">` : '';
  return `<span class="card__media${a.badge ? ' card__media--badge' : ''}">${main}${alt}</span>`;
}

/**
 * The card. `c` = cardItem() (lib/curation.js) or a search-index entry.
 * o.track: data-track name for the add ("home_card_add", "collection_card_add", "pdp_pairs_add", "search_card_add").
 * o.eager: load the photo at once (first row only). o.reveal: in-view entrance. o.tag: 'li' (default) or 'div'.
 * o.attrs: extra attributes on the root (filter/sort data). o.note: one optional mono line (a computed saving).
 * o.direct: the add adds the shown pack at once even when the product has more packs (the collection grid after a
 * filter fixed the pack: "+ add · ₹699", never a sheet asking again). o.contents: one line naming what a bundle holds.
 */
export function storeCard(c, { track = '', eager = false, reveal = true, tag = 'li', attrs = '', note = '', cls = '', bar = false, direct = false, contents = '', unitFoot = false } = {}) {
  if (!c) return '';
  const many = !direct && Array.isArray(c.packs) && c.packs.length > 1;
  const total = Array.isArray(c.packs) ? c.packs.length : 1;
  const trackAttr = track ? ` data-track="${escapeHtml(track)}"` : '';
  // o.bar (collection grid): the quick add is a labelled tonal bar across the card foot, "+ add · ₹199" (one pack) or
  // "+ add · choose pack" (opens the pack sheet), instead of the round "+": it states the outcome and the price.
  const inner = bar ? `<span aria-hidden="true">+</span> add · ${many ? 'choose pack' : formatPrice(c.price)}` : '<span aria-hidden="true">+</span>';
  const addCls = bar ? 'card__add card__add--bar' : 'card__add';
  const add = many
    ? `<button class="${addCls}" type="button" data-sheet="${escapeHtml(c.handle)}"${track ? ` data-sheet-track="${escapeHtml(track)}" data-track="${escapeHtml(track.replace(/_add$/, ''))}_pack_open" data-track-value="${escapeHtml(c.handle)}"` : ''} aria-haspopup="dialog" aria-label="Add to bag: choose a pack of ${escapeHtml(c.title)} (${c.packs.length} packs)">${inner}</button>`
    : `<button class="${addCls}" type="button" data-add="${addPayload(c)}"${trackAttr} aria-label="Add to bag: ${escapeHtml(cardLabel(c))}">${inner}</button>`;
  // Unit line: ₹ per load where the pack's loads are stated (or its dose is), else ₹ per litre; both COMPUTED.
  // The dose basis is named where the loads come from a stated dose ("/load at 40 ml"); a load count printed on the pack
  // needs none. o.unitFoot (the collection grid): one "*" here and one "* computed" footnote under the grid.
  const basis = c.perLoad && c.doseMl ? `<span class="card__basis"> at ${c.doseMl} ml</span>` : '';
  const tip = c.perLoad ? `computed: listed price ÷ ${c.loads} loads${c.doseMl ? ` at the stated ${c.doseMl} ml dose` : ''}` : 'computed: listed price ÷ litres in the pack';
  const tag2 = unitFoot ? '<span class="card__ast" aria-hidden="true">*</span><span class="visually-hidden"> (computed)</span>' : '';
  const word = unitFoot ? '' : ' <span class="computed">computed</span>';
  const unit = c.perLoad
    ? `<p class="card__unit" title="${escapeHtml(tip)}"><span class="t-mono">${formatPrice(c.perLoad)}/load${basis}${tag2}</span>${word}</p>`
    : c.perL ? `<p class="card__unit" title="${escapeHtml(tip)}"><span class="t-mono">${formatPrice(c.perL)}/L${tag2}</span>${word}</p>` : '';
  const dose = c.dose ? `<p class="card__dose">${escapeHtml(c.dose)}</p>` : '';
  // Off-preview product page: on the bar cards the "↗" sits after the name (the link text), never on the photo.
  const ext = bar && linkAttrs(c.live).includes('data-unbuilt') ? '<span class="card__ext" aria-hidden="true">\u2197</span>' : '';
  // Pack line. Bar cards with a choice: the size and how many packs, "1 L Bottle · 13 packs" / "· 1 more pack" (the
  // price is the next line; the sheet names the fragrance); a fixed pack (one pack, or o.direct) keeps its full label.
  let packLine = c.pack || '';
  if (bar && many) packLine = `${c.pack.split(' · ').pop()} · ${total === 2 ? '1 more pack' : `${total} packs`}`;
  const more = total === 2 ? '1 more pack' : `+${total - 1} packs`;
  return `<${tag} class="card${bar ? ' card--bar' : ''}${cls ? ` ${cls}` : ''}" data-item data-handle="${escapeHtml(c.handle)}"${reveal ? ' data-reveal' : ''}${attrs ? ` ${attrs}` : ''} style="--ground:${c.img?.ground || 'var(--bottle)'}">
  ${media(c, { eager })}
  <div class="card__body">
    <h3 class="card__name"><a class="card__link" ${linkAttrs(c.live)}>${escapeHtml(c.title)}${ext}</a></h3>
    ${contents ? `<p class="card__contents">${escapeHtml(contents)}</p>` : ''}
    ${packLine ? `<p class="card__pack">${many && !bar ? `${escapeHtml(c.pack)} <span class="card__more">${more}</span>` : escapeHtml(packLine)}</p>` : ''}
    <p class="card__price"><span class="t-price">${formatPrice(c.price)}</span>${c.mrp && c.mrp > c.price ? ` <span class="t-mrp">MRP <s>${formatPrice(c.mrp)}</s></span>` : ''}</p>
    ${unit}
    ${dose}
    ${reviewLine(c.reviews)}
    ${note ? `<p class="card__note t-mono">${escapeHtml(note)}</p>` : ''}
    ${isTrial(c.handle) ? `<p class="card__cap">${TRIAL_NOTE}</p>` : ''}
  </div>
  ${add}
</${tag}>`;
}
