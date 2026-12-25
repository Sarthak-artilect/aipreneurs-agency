// ONE card component for every grid and rail (CRO checklist: "Cards sell"). A stay card: the whole card opens the home;
// no quick add and no "add to bag" (a stay is picked with dates on its own page). Photo 4:3, the area as an eyebrow, the
// name (2 lines at most), the spec line, "★ 4.71 · 69" (the page figure, from source/products.json) and the price line the
// home's own page prints (source/stay-prices.json, "AED 1,688 · 3 nights from 29 Nov", never computed, never "total").
// Input is a compact row (lib/catalog.js homeRow(): h t a c b s r n p k f e i), so the same function renders at build
// (prerender) and in the browser (load more, search results, "Homes you opened").
// Port: components/HomeCard.tsx. Styles: styles/components.css (.card).
import { escapeHtml, srcset, img, linkAttrs, homePath, lqipStyle, isBuilt, priceHtml } from './data.js';
import { dubaiToday, refundableAt, cardCheckIn } from './dates.js';

// Most home photos carry a bnbme mark at the top left. A card crop (16:10 or 16:9 of a 3:2 photo) can cut it in half, which reads as a mistake:
// SHOW_MARK photos are anchored to the top so the whole mark stays in the frame; HIDE_MARK photos (a small mark at the very corner) are enlarged
// from the bottom right so the mark leaves the frame. Matched on the handle's last token.
const SHOW_MARK = ['adde6', '0855a', '13ae6', '9e899', '57dfc', '1cf4b', 'e7525', '17219', '180bc', '12cc4', '6b2c8', '6929e', '87fc0', 'cf58b'];
const HIDE_MARK = ['c6fbb', '6b774', '120d9', '54403', '236a1', '09e63', '8ccfa', '8f32f', '676f8', 'b999b'];
const markOf = (h) => (SHOW_MARK.some((k) => h.endsWith(`-${k}`)) ? 'show' : HIDE_MARK.some((k) => h.endsWith(`-${k}`)) ? 'hide' : '');

export const specLine = (r) => {
  const bed = r.x ? r.x : r.b == null ? '' : r.b === 0 ? 'Studio' : `${r.b} bedroom${r.b > 1 ? 's' : ''}`;
  const sl = r.s ? `sleeps ${r.s}` : '';
  return [bed, sl].filter(Boolean).join(' · ');
};

const NBSP = '\u00A0';
/** Split card (collection grids): the spec keeps a "+ room" and "· sleeps N" together, so "· sleeps 3" is never alone ("1 bedroom +" / "study · sleeps 3"). */
export function specHtml(r) {
  const sl = r.s ? `sleeps ${r.s}` : '';
  const bed = r.x || (r.b == null ? '' : r.b === 0 ? 'Studio' : `${r.b} bedroom${r.b > 1 ? 's' : ''}`);
  const m = bed.match(/^(.+? \+) (.+)$/);
  if (!m) return escapeHtml([bed, sl].filter(Boolean).join(' · '));
  const tail = [m[2], sl].filter(Boolean).join(' · ').replace(/ /g, NBSP);
  return `${escapeHtml(m[1])} <span class="nb">${escapeHtml(tail)}</span>`;
}
/** The price in two parts (every priced card since 2026-11-30, the rails too): "AED 1,433" and "3 nights from 29 Nov" (CSS hides the dot below 1024 px, so the nights line never breaks mid-phrase in Montserrat); the two nightly homes: "from" and "AED 495 a night". Text unchanged, never "total". */
export function splitPrice(label = '') {
  const s = String(label);
  if (s.startsWith('from ')) return `<span class="card__nts">from</span> <span class="card__amt">${escapeHtml(s.slice(5))}</span>`;
  const i = s.indexOf(' · ');
  if (i < 0) return escapeHtml(s);
  return `<span class="card__amt">${escapeHtml(s.slice(0, i))}</span><span class="card__dot"> · </span><span class="card__nts">${escapeHtml(s.slice(i + 3))}</span>`;
}
/** "Has a refundable rate" on a card: shown only when check-in is 6 or more calendar days after today in Dubai (lib/dates.js). The row always keeps its height. */
export const freeOn = (r, picked = '') => refundableAt(cardCheckIn(r.d || '', picked), dubaiToday());

/** @param {object} r compact row  @param {object} o { eager, priority, sizes, track, freeCancel, vt } */
export function homeCard(r, { eager = false, priority = false, sizes = '(min-width:1024px) 22vw, 46vw', track = 'card_open', freeCancel = false, vt = true, headingLevel = 3, marker = false, compact = false, phoneLine = false, split = false, keepSpec = split } = {}) {
  const file = `${r.i}.webp`;
  const href = linkAttrs(homePath(r.h));
  const priced = r.k !== 'request';
  const H = `h${headingLevel}`;
  const on = freeCancel && priced ? freeOn(r) : true;
  const free = freeCancel && priced ? `<span class="card__free" data-free${on ? '' : ' data-off aria-hidden="true"'}><span aria-hidden="true">✓</span> Has a refundable rate</span>` : '';
  const title = split ? escapeHtml(r.t).replace(/ [|] (\S+)/g, ' <span class="nb">| $1</span>') : escapeHtml(r.t);
  return `<article class="card${compact ? ' card--compact' : ''}" data-card data-handle="${escapeHtml(r.h)}"${r.d ? ` data-from="${r.d}" data-nights="${r.m}"` : ''}>
  <a class="card__link" ${href} data-track="${track}" data-track-value="${escapeHtml(r.h)}">
    <span class="card__photo"${lqipStyle(file)}>
      <img src="${img(file, 480)}" srcset="${srcset(file, 1280, { widths: [360, 480, 720] })}" sizes="${sizes}" width="480" height="${split ? 320 : 360}" alt="${escapeHtml(r.t)}" ${eager ? `${priority ? 'fetchpriority="high" ' : ''}loading="eager"` : 'loading="lazy"'} decoding="async"${vt ? ' data-vt-photo' : ''}${markOf(r.h) && !split ? ` data-wm="${markOf(r.h)}"` : ''}>
      ${r.f ? '<span class="card__tag card__tag--fav">Guest favourite</span>' : ''}
      ${isBuilt(`/properties/${r.h}`) ? '' : '<span class="card__out" role="img" aria-label="Opens on bnbmehomes.com">↗</span>'}
    </span>
    <span class="card__body${phoneLine ? ' card__body--pl' : ''}">
      ${phoneLine ? `<span class="card__line">${escapeHtml(specLine(r))}${r.r ? ` · <span class="card__star" aria-hidden="true">★</span> ${escapeHtml(r.r)} · ${r.n}` : ''}</span>` : ''}
      ${r.a ? `<span class="card__area${split && r.a.length >= 19 ? ' card__area--long' : ''}">${escapeHtml(r.a)}</span>` : ''}
      <${H} class="card__name">${title}</${H}>
      <span class="card__price${priced ? '' : ' card__price--ask'}" data-price>${priced ? splitPrice(r.p) : priceHtml(r.p)}</span>
      ${freeCancel ? free : ''}
      <span class="card__spec">${keepSpec ? specHtml(r) : escapeHtml(specLine(r))}</span>
      ${r.r ? `<span class="card__rate"><span aria-hidden="true"><span class="card__star">★</span> ${escapeHtml(r.r)} · ${r.n}</span><span class="visually-hidden">Rated ${escapeHtml(r.r)} from ${r.n} review${r.n === 1 ? '' : 's'}</span></span>` : ''}
    </span>
  </a>
</article>`;
}

/** A snap rail of cards (phones swipe natively; desktop gets arrows from lib/rail.js). */
export function homeRail(rows, o = {}) {
  return `<ul class="rail" role="list">${rows.map((r, i) => `<li class="rail__i">${homeCard(r, { ...o, eager: o.eager && i < (o.eagerCount ?? 2) })}</li>`).join('')}</ul>`;
}
