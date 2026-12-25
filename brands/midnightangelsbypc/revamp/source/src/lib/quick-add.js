// Size sheet (CRO-SPEC H4/C3: quick add "+" → size sheet → bag drawer). Lazy chunk: imported by lib/card.js on the
// first tap of a "+". Shopify port: snippets/quick-add.liquid (product form). Pattern from Pureflow's pack sheet.
// Phones: a bottom sheet with the stitched seam on top. Desktop: a right-hand sheet like the bag.
// Picker rules (CRO checklist 18): sizes that cannot be bought are greyed BEFORE the tap; no size is preselected, and
// the button is never disabled: until a size is chosen it reads "Pick a size · ₹1,799" and points the visitor at the
// sizes. The price follows the size (kids sets: ₹1,299 for 2–4, ₹1,499 for 6–12) in the same frame.
// "Size guide" beside the Size label opens the verbatim chart for the set's line (brand.sizeCharts; T-shirt PJs only in
// source/), or "Size chart: [needs client input]" for the other lines. The WhatsApp size help line stays.
// The Add button carries [data-add] (bag drawer) and the card's data-track event (design/MEASUREMENT.md).
import { escapeHtml, formatPrice, img, needsInput } from './data.js';
import { brand, sizeCharts } from './brand.js';
import { cardData, addPayload } from './catalogue.js';
import { makeDialog, closeIcon } from './dialog.js';

let root, dlg, body, state = null;

/** The verbatim size chart for a set's line (brand.sizeCharts), or null when source/ has none for it. */
const chartFor = (handle) => (/-kids-tshirt-pjs-by-pc/.test(handle) ? sizeCharts.kidsTshirt
  : /tshirt-pjs-by-pc/.test(handle) && !/-men-|-mens-/.test(handle) ? sizeCharts.tshirt : null);
const chartHtml = (ch) => ch
  ? `<p class="qa__chart-h">Size chart · ${escapeHtml(ch.title)} · inches</p>
  <div class="qa__chart-scroll" tabindex="0" role="region" aria-label="${escapeHtml(ch.title)} size chart"><table>
    <thead><tr>${ch.cols.map((c) => `<th scope="col">${escapeHtml(c)}</th>`).join('')}</tr></thead>
    <tbody>${ch.rows.map(([h, ...r]) => `<tr><th scope="row">${escapeHtml(h)}</th>${r.map((v) => `<td class="t-num">${escapeHtml(v)}</td>`).join('')}</tr>`).join('')}</tbody>
  </table></div>
  ${ch.notes.map((n) => `<p class="qa__chart-note t-small">${escapeHtml(n)}</p>`).join('')}`
  : `<p class="qa__nochart t-small">Size chart: ${needsInput()}</p>`;

function build() {
  root = document.createElement('div');
  root.className = 'qa';
  root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-labelledby', 'qa-h');
  root.hidden = true;
  root.innerHTML = `
<div class="qa__scrim" data-dialog-close></div>
<div class="qa__panel" data-fold-scope>
  <div class="qa__top">
    <p class="t-eyebrow">Choose your size</p>
    <button class="icon-btn" type="button" data-dialog-close>${closeIcon}<span class="visually-hidden">Close</span></button>
  </div>
  <div class="qa__body" data-qa-body></div>
</div>`;
  document.body.append(root);
  body = root.querySelector('[data-qa-body]');
  dlg = makeDialog(root, { initialFocus: () => root.querySelector('.qa__opt:not([disabled])') || root.querySelector('.qa__add') });
  root.addEventListener('click', (e) => {
    const opt = e.target.closest('.qa__opt');
    if (opt && !opt.disabled) { state.size = opt.dataset.v; paint(); root.querySelector(`.qa__opt[data-v="${CSS.escape(opt.dataset.v)}"]`)?.focus(); return; }
    const guide = e.target.closest('[data-qa-guide]');
    if (guide) {
      state.guide = !state.guide;
      guide.setAttribute('aria-expanded', String(state.guide));
      root.querySelector('[data-qa-chart]').hidden = !state.guide;
      return;
    }
    const add = e.target.closest('.qa__add');
    if (add && !add.hasAttribute('data-add')) { // no size yet: show where to choose, never a dead button
      const msg = root.querySelector('[data-qa-msg]');
      msg.textContent = 'Pick your size first';
      root.querySelector('.qa__opt:not([disabled])')?.focus();
      return;
    }
    // Close first (runs before the document listener in lib/ui.js), so the bag drawer then owns the scroll lock.
    if (add) dlg.close();
  });
  root.addEventListener('keydown', (e) => {
    const opt = e.target.closest?.('.qa__opt');
    if (!opt || !['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'].includes(e.key)) return;
    e.preventDefault();
    const group = [...root.querySelectorAll('.qa__opt:not([disabled])')];
    const next = group[(group.indexOf(opt) + (/Right|Down/.test(e.key) ? 1 : -1) + group.length) % group.length];
    state.size = next.dataset.v; paint();
    root.querySelector(`.qa__opt[data-v="${CSS.escape(next.dataset.v)}"]`)?.focus();
  });
}

function paint() {
  const { c, size, track } = state;
  const v = c.variants.find((x) => x.size === size);
  const price = v ? v.price : c.price;
  const label = v ? `Add to bag · ${formatPrice(price)}` : `Pick a size · ${c.from ? 'from ' : ''}${formatPrice(price)}`;
  body.innerHTML = `
<div class="qa__head">
  ${c.img ? `<span class="qa__thumb" data-fold-src><img src="${img(c.img.small)}" width="${c.img.width}" height="${c.img.height}" alt="" decoding="async"></span>` : ''}
  <div class="qa__info">
    <h2 class="qa__name" id="qa-h">${escapeHtml(c.name)}</h2>
    <p class="qa__line t-small">${escapeHtml(c.line)}</p>
    <p class="qa__price"><span class="t-price${c.sale ? ' t-sale' : ''}">${formatPrice(price)}</span>${v?.compare && v.compare > v.price ? ` <s class="t-strike"><span class="visually-hidden">was </span>${formatPrice(v.compare)}</s>` : ''}</p>
    ${c.reviews ? `<p class="t-small t-num">${c.reviews} review${c.reviews === 1 ? '' : 's'}</p>` : ''}
  </div>
</div>
<div class="qa__group">
  <div class="qa__labelrow">
    <p class="qa__label">Size${size ? `: <strong>${escapeHtml(size)}</strong>` : ''}</p>
    <button class="qa__guide" type="button" data-qa-guide aria-expanded="${Boolean(state.guide)}" aria-controls="qa-chart" data-track="sheet_size_guide">Size guide</button>
  </div>
  <div class="qa__chart" id="qa-chart" data-qa-chart${state.guide ? '' : ' hidden'}>${chartHtml(chartFor(c.handle))}</div>
  <div class="qa__opts" role="radiogroup" aria-label="Size">
    ${c.variants.map((x, i) => {
      const on = x.size === size;
      const first = !size && i === c.variants.findIndex((y) => y.available);
      return `<button class="qa__opt t-num" type="button" role="radio" aria-checked="${on}" tabindex="${on || first ? 0 : -1}" data-v="${escapeHtml(x.size)}"${x.available ? '' : ' disabled'}>${escapeHtml(x.size)}${x.available ? '' : '<span class="visually-hidden"> (sold out)</span>'}</button>`;
    }).join('')}
  </div>
  <p class="qa__msg t-small" data-qa-msg aria-live="polite"></p>
</div>
<button class="btn btn--solid qa__add" type="button"${v ? ` data-add="${addPayload(c, size)}"` : ''}${v && track ? ` data-track="${escapeHtml(track)}"` : ''}>${label}</button>
<p class="qa__policy t-small">${escapeHtml(c.sale ? `${brand.saleLine} · ${brand.saleShipLine}` : brand.policyLine)}</p>
<p class="qa__help t-small">Not sure about the size? <a class="link-underline" href="${brand.whatsappSize}%20${encodeURIComponent(c.name)}" target="_blank" rel="noopener" data-track="sheet_whatsapp">Chat with us on WhatsApp</a></p>`;
}

export function open(handle, { track = '', opener } = {}) {
  const c = cardData(handle);
  if (!c) return;
  if (!root) build();
  const avail = c.variants.filter((v) => v.available);
  state = { c, size: avail.length === 1 ? avail[0].size : '', track, guide: false };
  paint();
  dlg.open(opener);
}
