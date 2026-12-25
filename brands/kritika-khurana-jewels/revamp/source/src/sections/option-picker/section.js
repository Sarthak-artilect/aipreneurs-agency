// Shopify port: snippets/quick-add-modal.liquid (product.options_with_values, variant ids, /cart/add.js).
// Quick-add option picker: opens when a quick add hits a piece sold in several options (Cleo's letters,
// Phe's tones). Options, prices and sold-out states come from products.json variants. Choosing one adds it
// and opens the bag. Native <dialog> (showModal): focus stays inside, Esc closes and focus returns.
import { getProduct, variantsOf, productImages, formatPrice, priceLabel, escapeHtml, materialLine } from '../../lib/data.js';
import { optionWord } from '../../lib/card.js';
import { addToBag } from '../../lib/ui.js';
import { stopScroll, startScroll } from '../../lib/motion.js';

export function render() {
  return `
<dialog class="pick" aria-labelledby="pick-title" data-picker>
  <form class="pick__panel" method="dialog" data-pick-form>
    <button class="pick__close" type="button" data-pick-close aria-label="Close"><span aria-hidden="true">×</span></button>
    <div class="pick__body" data-pick-body></div>
  </form>
</dialog>`;
}

function bodyHtml(p, qty) {
  const vs = variantsOf(p);
  const im = productImages(p)[0];
  const opt = vs[0]?.option || 'Option';
  const first = vs.find((v) => v.available) || vs[0];
  return `
    <div class="pick__head">
      ${im ? `<span class="pick__thumb"><img src="${im.src}" width="${im.width}" height="${im.height}" alt="" sizes="72px" decoding="async"></span>` : ''}
      <div>
        <h2 class="pick__title" id="pick-title">${escapeHtml(p.title)}</h2>
        <p class="pick__meta mono"><span class="price">${priceLabel(p)}</span>${materialLine(p) ? ` · ${escapeHtml(materialLine(p))}` : ''}</p>
      </div>
    </div>
    <fieldset class="pick__set">
      <legend class="pick__legend mono">Choose ${escapeHtml(optionWord(opt))} <span class="pick__opt">${escapeHtml(opt)}</span></legend>
      <div class="pick__opts${vs.length > 6 ? ' pick__opts--grid' : ''}">
        ${vs.map((v) => `<label class="pick__o${v.available ? '' : ' is-out'}">
          <input type="radio" name="variant" value="${v.id}"${v.id === first?.id ? ' checked' : ''}${v.available ? '' : ' disabled'}>
          <span>${escapeHtml(v.label)}${v.available ? '' : ' <em class="pick__out">sold out</em>'}</span>
        </label>`).join('')}
      </div>
    </fieldset>
    <input type="hidden" name="qty" value="${qty}">
    <button class="btn btn--solid pick__add" type="submit" data-pick-add>Add to bag · <span data-pick-price>${formatPrice(first?.price ?? p.price_min)}</span></button>`;
}

export function mount(el) {
  const body = el.querySelector('[data-pick-body]');
  const form = el.querySelector('[data-pick-form]');
  let handle = null, opener = null;

  const close = () => { if (el.open) el.close(); };
  el.addEventListener('close', () => {
    if (document.querySelector('dialog[open]')) return; // the bag took over: it owns scroll lock and focus now
    startScroll();
    if (opener && document.contains(opener)) opener.focus();
  });
  el.addEventListener('click', (e) => {
    if (e.target === el || e.target.closest('[data-pick-close]')) close();
  });
  form.addEventListener('change', () => {
    const p = getProduct(handle);
    const v = variantsOf(p).find((x) => x.id === form.elements.variant.value);
    if (v) el.querySelector('[data-pick-price]').textContent = formatPrice(v.price);
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const variantId = form.elements.variant?.value;
    const qty = Number(form.elements.qty?.value) || 1;
    if (!variantId) return;
    const h = handle;
    el.close();
    addToBag(h, { variantId, qty }); // opens the bag, which then returns focus to the original opener
  });

  window.addEventListener('picker:open', (e) => {
    const p = getProduct(e.detail?.handle);
    if (!p) return;
    handle = p.handle;
    opener = document.activeElement;
    body.innerHTML = bodyHtml(p, e.detail.qty || 1);
    if (!el.open) { el.showModal(); stopScroll(); }
    (body.querySelector('input[name="variant"]:checked') || body.querySelector('[data-pick-add]')).focus();
  });
}
