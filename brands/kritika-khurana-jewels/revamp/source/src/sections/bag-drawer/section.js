// Shopify port: snippets/cart-drawer.liquid (cart.items, item.variant, line quantity via /cart/change.js).
// Mock bag drawer (preview only): line items, variant switch, quantity, remove, subtotal, shipping and
// final-sale lines, prepaid note, Checkout -> toast. Native <dialog> (showModal) keeps focus inside and closes on Esc.
// Every line of copy is verbatim or a direct summary of source/content (see lib/data.js policies, announcements).
import {
  formatPrice, escapeHtml, productImages, productHref, skyOf, skyName, materialLine, route, linkAttrs, countOf, brand, liveMark,
} from '../../lib/data.js';
import { bagLines, bagCount, bagSubtotal, setQty, removeItem, changeVariant, MAX_QTY } from '../../lib/bag.js';
import { toast } from '../../lib/ui.js';
import { stopScroll, startScroll, prefersReduced } from '../../lib/motion.js';

export function render() {
  return `
<dialog class="bag" aria-labelledby="bag-title" data-bag-drawer>
  <div class="bag__panel">
    <header class="bag__head">
      <h2 class="bag__title" id="bag-title">Your bag <span class="bag__n mono" data-bag-n></span></h2>
      <button class="bag__close" type="button" data-bag-close aria-label="Close bag"><span aria-hidden="true">×</span></button>
    </header>
    <p class="bag__ship mono"><span class="bag__ship-dot" aria-hidden="true"></span>Free standard shipping within India · dispatched in 7–10 working days</p>
    <div class="bag__body" data-bag-body></div>
    <footer class="bag__foot" data-bag-foot></footer>
    <p class="visually-hidden" role="status" aria-live="polite" data-bag-live></p>
  </div>
</dialog>`;
}

function lineHtml(l) {
  const im = productImages(l.p)[0];
  const { href, built } = productHref(l.p);
  const link = built ? `href="${href}"` : `href="${href}" target="_blank" rel="noopener"`;
  const s = skyOf(l.p);
  const name = escapeHtml(l.p.title);
  const multi = l.variants.length > 1;
  const optName = escapeHtml(l.v?.option || 'Option');
  const variant = multi
    ? `<label class="bag__var mono"><span>${optName}</span>
        <select data-variant="${l.id}" aria-label="${optName} for ${name}">
          ${l.variants.map((v) => `<option value="${v.id}"${v.id === l.v.id ? ' selected' : ''}${v.available ? '' : ' disabled'}>${escapeHtml(v.label)} · ${formatPrice(v.price)}${v.available ? '' : ' (sold out)'}</option>`).join('')}
        </select></label>`
    : (l.v?.label ? `<p class="bag__var mono">${escapeHtml(l.v.option ? `${l.v.option}: ` : '')}${escapeHtml(l.v.label)}</p>` : '');
  return `<li class="bag__line" data-line="${l.id}">
    <a class="bag__thumb" ${link} tabindex="-1" aria-hidden="true">${im ? `<img src="${im.src}" width="${im.width}" height="${im.height}" alt="" sizes="80px" loading="lazy" decoding="async">` : ''}</a>
    <div class="bag__info">
      <div class="bag__top">
        <h3 class="bag__name"><a class="link-underline" ${link}>${name}${built ? '' : liveMark()}</a></h3>
        <p class="bag__price price">${formatPrice(l.total)}</p>
      </div>
      <p class="bag__meta mono">${s ? `${skyName(s)} · ` : ''}${escapeHtml(materialLine(l.p))}</p>
      ${variant}
      <div class="bag__row">
        <div class="qty bag__qty" role="group" aria-label="Quantity, ${name}">
          <button type="button" data-q="-1" data-id="${l.id}" aria-label="Decrease quantity of ${name}"${l.qty <= 1 ? ' aria-disabled="true"' : ''}>−</button>
          <output class="mono" aria-label="Quantity">${l.qty}</output>
          <button type="button" data-q="1" data-id="${l.id}" aria-label="Increase quantity of ${name}"${l.qty >= MAX_QTY ? ' aria-disabled="true"' : ''}>+</button>
        </div>
        ${l.qty > 1 ? `<span class="bag__each mono">${formatPrice(l.unit)} each</span>` : ''}
        <button class="bag__remove mono" type="button" data-remove="${l.id}" aria-label="Remove ${name} from bag">Remove</button>
      </div>
    </div>
  </li>`;
}

function emptyHtml() {
  return `<div class="bag__empty">
    <p class="bag__empty-title">Your bag is empty.</p>
    <p class="small">Two skies to choose from: Solaris and Luna.</p>
    <div class="bag__empty-ctas">
      <a class="btn btn--solid" ${linkAttrs('/collections/luna')} data-bag-close-link>Shop Luna <span class="mono">${countOf('luna')}</span></a>
      <a class="btn btn--ghost" ${linkAttrs('/collections/solaris')} data-bag-close-link>Shop Solaris <span class="mono">${countOf('solaris')}</span></a>
    </div>
    ${waLine()}
  </div>`;
}

/** Contact path inside the bag (source/content/social-links.md): a question before paying goes to WhatsApp. */
const waLine = () => `<p class="bag__wa mono">Question before you order? <a class="link-underline" href="${brand.whatsapp.url}" target="_blank" rel="noopener">WhatsApp ${escapeHtml(brand.contact.phone)} <span aria-hidden="true">↗</span><span class="visually-hidden"> (opens WhatsApp)</span></a></p>`;

function footHtml(sub) {
  return `<dl class="bag__sum">
      <div><dt>Subtotal</dt><dd class="price" data-bag-sub>${formatPrice(sub)}</dd></div>
      <div><dt>Shipping</dt><dd class="mono">Free standard, within India</dd></div>
    </dl>
    <button class="btn btn--solid bag__checkout" type="button" data-checkout>Checkout · ${formatPrice(sub)}</button>
    <ul class="bag__notes mono" role="list">
      <li><span aria-hidden="true">◐</span> Prepaid only: UPI, net banking, debit and credit cards. No cash on delivery.</li>
      <li class="bag__final"><span aria-hidden="true">◐</span> Final sale: no returns or refunds. Damaged on delivery? Report it within 24 to 48 hours with an unboxing video; once verified and approved, a replacement is dispatched.</li>
      <li><span aria-hidden="true">◐</span> Free repairs for the first 6 months. ${escapeHtml(brand.giftBox)}</li>
    </ul>
    ${waLine()}`;
}

export function mount(el) {
  const body = el.querySelector('[data-bag-body]');
  const foot = el.querySelector('[data-bag-foot]');
  const n = el.querySelector('[data-bag-n]');
  const live = el.querySelector('[data-bag-live]');
  let opener = null;

  const paint = () => {
    const lines = bagLines();
    const c = bagCount();
    n.textContent = c ? `(${c})` : '';
    body.innerHTML = lines.length ? `<ul class="bag__lines" role="list">${lines.map(lineHtml).join('')}</ul>` : emptyHtml();
    foot.innerHTML = lines.length ? footHtml(bagSubtotal()) : '';
    foot.hidden = !lines.length;
  };
  /** Re-render, then put focus back on the same control (or a sensible neighbour). */
  const repaint = (focusSel, fallback) => {
    paint();
    const t = (focusSel && body.querySelector(focusSel)) || (fallback && body.querySelector(fallback)) || el.querySelector('[data-bag-close]');
    t?.focus();
  };

  const open = (focusLine) => {
    paint();
    if (!el.open) {
      opener = document.activeElement;
      el.showModal();
      stopScroll();
      document.documentElement.classList.add('bag-open');
    }
    el.classList.remove('is-closing');
    const line = focusLine && body.querySelector(`[data-line="${CSS.escape(focusLine)}"]`);
    if (line) {
      line.classList.add('is-new');
      live.textContent = `${line.querySelector('.bag__name').textContent.trim()} added to bag. Subtotal ${formatPrice(bagSubtotal())}.`;
      line.scrollIntoView({ block: 'nearest' });
    }
    el.querySelector('[data-bag-close]').focus();
  };
  const close = () => {
    if (!el.open || el.classList.contains('is-closing')) return;
    const done = () => { el.classList.remove('is-closing'); el.close(); };
    if (prefersReduced()) done();
    else { el.classList.add('is-closing'); setTimeout(done, 280); }
  };
  el.addEventListener('close', () => {
    startScroll();
    document.documentElement.classList.remove('bag-open');
    if (opener && document.contains(opener)) opener.focus();
  });
  el.addEventListener('cancel', (e) => { e.preventDefault(); close(); }); // Esc: animate out
  el.addEventListener('click', (e) => {
    if (e.target === el) return close(); // backdrop
    if (e.target.closest('[data-bag-close]')) return close();
    if (e.target.closest('[data-bag-close-link]')) {
      const a = e.target.closest('a');
      if (a.hash && a.pathname === location.pathname) { e.preventDefault(); close(); setTimeout(() => window.dispatchEvent(new CustomEvent('kk:jump', { detail: a.hash })), 300); }
      else if (!a.hasAttribute('data-unbuilt')) close();
      return;
    }
    const q = e.target.closest('[data-q]');
    if (q) {
      if (q.getAttribute('aria-disabled') === 'true') return;
      const l = bagLines().find((x) => x.id === q.dataset.id);
      if (!l) return;
      setQty(l.id, l.qty + Number(q.dataset.q));
      live.textContent = `${l.p.title}: quantity ${Math.max(1, Math.min(MAX_QTY, l.qty + Number(q.dataset.q)))}. Subtotal ${formatPrice(bagSubtotal())}.`;
      return repaint(`[data-q="${q.dataset.q}"][data-id="${CSS.escape(l.id)}"]`);
    }
    const r = e.target.closest('[data-remove]');
    if (r) {
      const lines = bagLines();
      const i = lines.findIndex((x) => x.id === r.dataset.remove);
      const name = lines[i]?.p.title || 'Item';
      removeItem(r.dataset.remove);
      live.textContent = `${name} removed. ${bagCount() ? `Subtotal ${formatPrice(bagSubtotal())}.` : 'Your bag is empty.'}`;
      const next = bagLines()[Math.min(i, bagLines().length - 1)];
      return repaint(next ? `[data-remove="${CSS.escape(next.id)}"]` : null, '.bag__empty a');
    }
    if (e.target.closest('[data-checkout]')) toast('Checkout is not part of this concept preview');
  });
  el.addEventListener('change', (e) => {
    const s = e.target.closest('[data-variant]');
    if (!s) return;
    changeVariant(s.dataset.variant, s.value);
    live.textContent = `Option changed. Subtotal ${formatPrice(bagSubtotal())}.`;
    repaint(`[data-variant="${CSS.escape(s.value)}"]`);
  });

  window.addEventListener('bag:open', (e) => open(e.detail?.focusLine));
  // Another tab of the same session, or a section, changed the bag while the drawer is open.
  window.addEventListener('bag:change', () => { if (el.open && !el.contains(document.activeElement)) paint(); });
}
