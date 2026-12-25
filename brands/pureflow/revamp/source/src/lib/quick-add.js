// Quick-add pack sheet (CRO-SPEC C3 "Quick add '+' opens a pack sheet"). Lazy chunk: imported by lib/card.js on the
// first tap of a "+" on a product with packs or colours. Shopify port: snippets/quick-add.liquid (product form).
// Phones: a bottom sheet with the flow seam on top. Desktop: a right-hand drawer like the bag.
// Picker rules (CRO checklist 18): every option value that cannot be bought with the current other choices is greyed
// BEFORE the tap; choosing a value whose combination is sold out switches the other option to an available one, so the
// Add button is never disabled while a valid choice exists. Price, strike and per-strip readout write in the same frame.
// The Add button carries [data-add] (bag drawer) and the card's data-track event (design/MEASUREMENT.md).
import { escapeHtml, formatPrice, img } from './data.js';
import { brand } from './brand.js';
import { sheetData, formatUnit, packCount } from './catalogue.js';
import { makeDialog, closeIcon } from './dialog.js';

let root, dlg, body, state = null;

function build() {
  root = document.createElement('div');
  root.className = 'qa';
  root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-labelledby', 'qa-h');
  root.hidden = true;
  root.innerHTML = `
<div class="qa__scrim" data-dialog-close></div>
<div class="qa__panel">
  <span class="seam" aria-hidden="true"></span>
  <div class="qa__top">
    <p class="t-eyebrow">Choose your pack</p>
    <button class="icon-btn" type="button" data-dialog-close>${closeIcon}<span class="visually-hidden">Close</span></button>
  </div>
  <div class="qa__body" data-qa-body></div>
</div>`;
  document.body.append(root);
  body = root.querySelector('[data-qa-body]');
  dlg = makeDialog(root, { initialFocus: () => root.querySelector('.qa__opt[aria-checked="true"]') || root.querySelector('[data-add]') });
  root.addEventListener('click', (e) => {
    const opt = e.target.closest('.qa__opt');
    if (opt && !opt.disabled) {
      choose(Number(opt.dataset.oi), opt.dataset.v);
      // paint() re-rendered the options: keep focus inside the sheet (Esc and the focus trap need it).
      root.querySelector(`.qa__opt[data-oi="${opt.dataset.oi}"][aria-checked="true"]`)?.focus({ preventScroll: true });
    }
    // Close first (this listener runs before the document one in lib/ui.js), so the bag drawer then owns the scroll lock.
    if (e.target.closest('[data-add]')) dlg.close();
  });
  root.addEventListener('keydown', (e) => {
    const opt = e.target.closest?.('.qa__opt');
    if (!opt || !['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'].includes(e.key)) return;
    e.preventDefault();
    const group = [...opt.parentElement.querySelectorAll('.qa__opt:not([disabled])')];
    const i = group.indexOf(opt) + (/Right|Down/.test(e.key) ? 1 : -1);
    const next = group[(i + group.length) % group.length];
    choose(Number(next.dataset.oi), next.dataset.v);
    root.querySelector(`.qa__opt[data-oi="${next.dataset.oi}"][data-v="${CSS.escape(next.dataset.v)}"]`)?.focus();
  });
}

const variantOf = (sel) => state.p.variants.find((v) => v.opts.every((o, i) => o === sel[i]));
const canBuy = (oi, value) => state.p.variants.some((v) => v.available && v.opts[oi] === value && v.opts.every((o, i) => i === oi || o === state.sel[i]));

function choose(oi, value) {
  const sel = [...state.sel];
  sel[oi] = value;
  if (!variantOf(sel)?.available) {
    const alt = state.p.variants.find((v) => v.available && v.opts[oi] === value);
    if (alt) alt.opts.forEach((o, i) => { sel[i] = o; });
  }
  state.sel = sel;
  paint();
}

function paint() {
  const { p, sel, track } = state;
  const v = variantOf(sel);
  const n = p.sizeIndex > -1 ? packCount(sel[p.sizeIndex]) : null;
  const per = p.unit && n ? `${formatUnit(v.price / n)} per ${p.unit}` : '';
  const payload = escapeHtml(JSON.stringify({ handle: p.handle, title: p.title, price: v.price, size: v.title, img: p.img?.small || null, qty: 1 }));
  body.innerHTML = `
<div class="qa__head">
  ${p.img ? `<span class="qa__thumb card--${p.surface}"><img src="${img(p.img.small)}" width="96" height="96" alt="" decoding="async"></span>` : ''}
  <div>
    <h2 class="qa__name" id="qa-h">${escapeHtml(p.title)}</h2>
    <p class="qa__price"><span class="t-price" data-qa-price>${formatPrice(v.price)}</span>${v.compare && v.compare > v.price ? ` <s class="t-strike"><span class="visually-hidden">was </span>${formatPrice(v.compare)}</s>` : ''}</p>
    ${per ? `<p class="t-readout qa__per">${escapeHtml(per)}</p>` : ''}
    ${p.reviews ? `<p class="t-readout qa__rev">${p.reviews} reviews</p>` : ''}
  </div>
</div>
${p.options.map((o, oi) => `
<div class="qa__group" role="radiogroup" aria-label="${escapeHtml(o.name)}">
  <p class="qa__label">${escapeHtml(o.name)}: <strong>${escapeHtml(sel[oi])}</strong></p>
  <div class="qa__opts">
    ${o.values.map((val) => {
      const on = sel[oi] === val; const ok = canBuy(oi, val) || p.variants.some((x) => x.available && x.opts[oi] === val);
      const sold = !canBuy(oi, val);
      return `<button class="qa__opt${sold ? ' is-sold' : ''}" type="button" role="radio" aria-checked="${on}" tabindex="${on ? 0 : -1}" data-oi="${oi}" data-v="${escapeHtml(val)}"${ok ? '' : ' disabled'}>${escapeHtml(val)}${sold ? '<span class="visually-hidden"> (sold out in this choice)</span>' : ''}</button>`;
    }).join('')}
  </div>
</div>`).join('')}
<button class="btn btn--solid qa__add" type="button" data-add="${payload}"${track ? ` data-track="${escapeHtml(track)}"` : ''}>Add to bag · <span class="t-mono">${formatPrice(v.price)}</span></button>
<p class="qa__policy t-small">${escapeHtml(brand.bagNote)}</p>`;
}

export function open(handle, { track = '', opener } = {}) {
  const p = sheetData(handle);
  if (!p) return;
  if (!root) build();
  const first = p.variants.filter((v) => v.available).sort((a, b) => a.price - b.price)[0] || p.variants[0];
  state = { p, sel: [...first.opts], track };
  paint();
  dlg.open(opener);
}
