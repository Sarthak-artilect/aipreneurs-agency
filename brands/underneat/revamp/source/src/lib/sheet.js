// Size sheet (DESIGN-DIRECTION R3 + R5): one <dialog> shared by every product card. Opens from the card's
// "Size guide" / "Choose size" buttons ([data-size-sheet="<handle>"]). Bottom sheet on phones, side sheet on desktop.
// Content: the product's Size option values (products.json), the verbatim PDP chart (lib/sizing.js) or a visible
// needs-input placeholder, the verbatim "choose the bigger size" tip, and links to Find your fit + the product.
// "Add to bag" is preview-only (lib/ui.js addToBag). Motion: slide up --t-fast; reduced motion: no slide.
// Shopify port: snippets/size-sheet.liquid + assets/size-sheet.js (product JSON from the card's data attribute).
import { cardData, optionValues, sizeLabel } from './curation.js';
import { sizeChart, SIZE_TIP, CHART_CONFLICT } from './sizing.js';
import { linkAttrs, escapeHtml, needsInput } from './data.js';
import { addToBag } from './ui.js';
import { stopScroll, startScroll } from './motion.js';

let dialog, opener, inited = false;

/* Per-product hooks set by a page that knows the selected variant (the PDP): extra sold-out sizes for the chosen
   colour, and the name used in the "added" message. { soldOut(): Set<string>, label(): string } */
const hooks = new Map();
export function setSheetHooks(handle, h) { hooks.set(handle, h); }

/** Sizes whose every variant is `available: false` in products.json (crawl snapshot; live stock is live data).
 *  Variant titles are the option values joined by " / " in option order. */
function soldOutSizes(p) {
  const idx = (p.options || []).findIndex((o) => o.name.toLowerCase() === 'size');
  if (idx < 0 || !p.variants?.length) return new Set();
  const by = new Map();
  for (const v of p.variants) {
    const size = String(v.title || '').split(' / ')[idx];
    if (size == null) continue;
    by.set(size, (by.get(size) || false) || !!v.available);
  }
  return new Set([...by].filter(([, ok]) => !ok).map(([s]) => s));
}

const table = (chart, unit) => `
  <table class="sheet__table" data-unit="${unit}"${unit === 'cm' ? ' hidden' : ''}>
    <caption class="visually-hidden">Size chart in ${unit === 'in' ? 'inches' : 'centimetres'}</caption>
    <thead><tr><th scope="col">Size</th>${chart.cols.map((c) => `<th scope="col">${escapeHtml(c)}</th>`).join('')}</tr></thead>
    <tbody>${chart[unit === 'in' ? 'inches' : 'cm'].map(([s, ...v]) =>
      `<tr><th scope="row">${escapeHtml(s)}</th>${v.map((x) => `<td>${escapeHtml(x)}</td>`).join('')}</tr>`).join('')}</tbody>
  </table>`;

/** True on the product's own page (no "View product" link back to itself). */
const onOwnPage = (handle) => document.body.dataset.page === 'product' && location.pathname.includes(`/products/${handle}/`);

function content(handle) {
  const c = cardData(handle);
  const sizes = optionValues(c.product, 'Size');
  const sold = new Set([...soldOutSizes(c.product), ...(hooks.get(handle)?.soldOut?.() || [])]);
  const chart = sizeChart(handle);
  return `
  <div class="sheet__head">
    <div>
      <p class="t-count sheet__kicker">Size guide</p>
      <h2 class="sheet__title" id="sheet-title">${escapeHtml(c.name)}</h2>
      <p class="t-price">${c.price}</p>
    </div>
    <button class="sheet__close" type="button" data-sheet-close aria-label="Close size guide">×</button>
  </div>
  ${sizes.length ? `
  <fieldset class="sheet__sizes">
    <legend class="sheet__h">Choose size</legend>
    <div class="sheet__chips">${sizes.map((s) => `
      <label class="sheet__chip${sold.has(s) ? ' is-sold' : ''}"><input type="radio" name="sheet-size" value="${escapeHtml(s)}"${sold.has(s) ? ' disabled' : ''}><span>${escapeHtml(sizeLabel(s))}${sold.has(s) ? ' <small>Sold out</small>' : ''}</span></label>`).join('')}
    </div>
  </fieldset>
  <button class="btn btn--solid sheet__add" type="button" data-sheet-add disabled>Select a size</button>` : ''}
  <section class="sheet__chart" aria-labelledby="sheet-chart-h" tabindex="-1">
    <div class="sheet__chart-head">
      <h3 class="sheet__h" id="sheet-chart-h">Size chart</h3>
      ${chart ? `<div class="sheet__units" role="group" aria-label="Units">
        <button class="chip" type="button" aria-pressed="true" data-unit-btn="in">Inches (in)</button>
        <button class="chip" type="button" aria-pressed="false" data-unit-btn="cm">Centimetres (cm)</button>
      </div>` : ''}
    </div>
    ${chart ? `<div class="sheet__table-wrap">${table(chart, 'in')}${table(chart, 'cm')}</div>`
      : `<p>${needsInput(CHART_CONFLICT[c.handle] || `Size chart for ${c.name}`)}</p>`}
  </section>
  <p class="sheet__tip"><span class="t-count">Note</span> ${escapeHtml(SIZE_TIP)}</p>
  <p class="sheet__links">
    <a class="link-underline" ${linkAttrs('/pages/find-your-fit')}>Find your fit</a>
    <a class="link-underline" ${linkAttrs('/pages/size-guide')}>Full size guide</a>
    ${onOwnPage(c.handle) ? '' : `<a class="link-underline" ${linkAttrs(c.live)}>View product</a>`}
  </p>`;
}

function ensure() {
  if (dialog) return dialog;
  dialog = document.createElement('dialog');
  dialog.className = 'sheet';
  dialog.setAttribute('aria-labelledby', 'sheet-title');
  dialog.setAttribute('data-lenis-prevent', '');
  dialog.innerHTML = '<div class="sheet__panel"></div>';
  document.body.append(dialog);
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog || e.target.closest('[data-sheet-close]')) return close();
    const u = e.target.closest('[data-unit-btn]');
    if (u) {
      dialog.querySelectorAll('[data-unit-btn]').forEach((b) => b.setAttribute('aria-pressed', String(b === u)));
      dialog.querySelectorAll('.sheet__table').forEach((t) => { t.hidden = t.dataset.unit !== u.dataset.unitBtn; });
    }
    const add = e.target.closest('[data-sheet-add]');
    if (add && !add.disabled) {
      const size = dialog.querySelector('input[name="sheet-size"]:checked')?.value;
      addToBag(`${dialog.dataset.name} (${size})`);
      close();
    }
  });
  dialog.addEventListener('change', (e) => {
    if (e.target.name !== 'sheet-size') return;
    const add = dialog.querySelector('[data-sheet-add]');
    add.disabled = false;
    add.textContent = `Add ${e.target.value} to bag`;
  });
  dialog.addEventListener('close', () => { startScroll(); opener?.focus(); });
  return dialog;
}

export function openSizeSheet(handle, mode = 'guide', from = null) {
  const c = cardData(handle);
  if (!c) return;
  const d = ensure();
  opener = from;
  d.dataset.name = hooks.get(handle)?.label?.() || c.name;
  d.querySelector('.sheet__panel').innerHTML = content(handle);
  d.showModal();
  stopScroll();
  const panel = d.querySelector('.sheet__panel');
  panel.scrollTop = 0;
  if (mode === 'guide') {
    d.querySelector('.sheet__chart').focus({ preventScroll: true });
  } else {
    d.querySelector('input[name="sheet-size"]:not(:disabled)')?.focus();
  }
}

function close() { dialog?.close(); }

/** One delegated listener for every [data-size-sheet] button on the page. Safe to call more than once. */
export function initSizeSheet() {
  if (inited || typeof document === 'undefined') return;
  inited = true;
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-size-sheet]');
    if (!b) return;
    e.preventDefault();
    openSizeSheet(b.dataset.sizeSheet, b.dataset.mode || 'guide', b);
  });
}
