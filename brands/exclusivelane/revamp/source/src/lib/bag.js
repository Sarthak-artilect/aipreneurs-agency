// Mock bag drawer (CRO checklist ★19, CRO-SPEC S3; DESIGN-DIRECTION §4.8 "Into the bag"). Preview only: line items
// live in sessionStorage (lib/ui.js), nothing is ordered.
// Lazy chunk: imported by lib/ui.js on the first add or bag tap, so it is in no page's initial JS.
// Content: "Your bag" on a kraft tag with the count; line items (thumb, stall tag, name, quantity stepper, line price,
// remove); "Gift wrapping ₹30" (the live drawer's checkbox, home.md; cleared when the bag empties); subtotal; the policy
// line (brand.bagNote); no "COD charges and discount will be calculated at checkout." line (brand.codNote is empty
// until client Q3 confirms the prepaid discount; product fact check r0); the payment line "Cards, UPI, net banking, COD" (brand.paymentLine); Checkout → toast.
// Motion: the drawer opens at once (300 ms slide); from 80 ms the new line slides in along the dashed cyan edge
// (translateX 24 px → 0, 320 ms) and the count rolls (240 ms). Phone: the same as a full-width sheet. Reduced motion:
// instant. Focus is trapped, Esc closes, scroll is locked.
// Styles: the "Bag drawer" block in styles/base.css. Shopify port: assets/bag.js + snippets/cart-drawer.liquid (Ajax Cart API).
import { formatPrice, escapeHtml, img, client, ROOT } from './data.js';
import { brand } from './brand.js';
import { readBag, writeBag, bagTotal, readGift, writeGift, toast, MAX_QTY } from './ui.js';
import { stopScroll, startScroll, prefersReduced } from './motion-base.js';

let root, panel, list, empty, sub, count, gift, opener = null, fresh = null;
const html = document.documentElement;
const shopHref = client.pages?.collection ? ROOT + client.pages.collection.html.replace(/index\.html$/, '') : ROOT;
const GIFT = brand.giftWrap;

function build() {
  root = document.createElement('div');
  root.className = 'bag';
  root.dataset.section = 'bag';
  root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-labelledby', 'bag-h');
  root.hidden = true;
  root.innerHTML = `
<div class="bag__scrim" data-bag-close></div>
<div class="bag__panel" tabindex="-1">
  <div class="bag__top">
    <h2 class="bag__h" id="bag-h">Your bag <span class="bag__n" data-bag-n>0</span></h2>
    <button class="icon-btn" type="button" data-bag-close><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg><span class="visually-hidden">Close bag</span></button>
  </div>
  <ul class="bag__list" role="list" data-bag-list aria-live="polite"></ul>
  <div class="bag__empty" data-bag-empty hidden><p>Your bag is empty.</p><a class="btn btn--ghost" href="${shopHref}">Shop spice boxes</a></div>
  <div class="bag__foot">
    ${GIFT ? `<label class="bag__gift"><span><input type="checkbox" data-bag-gift data-track="bag_gift_wrap">${escapeHtml(GIFT.label)}</span><span class="t-num">${formatPrice(GIFT.price)}</span></label>` : ''}
    <p class="bag__sub"><span>Subtotal</span><span data-bag-sub>${formatPrice(0)}</span></p>
    ${brand.bagNote ? `<p class="bag__policy">${escapeHtml(brand.bagNote)}</p>` : ''}
    ${brand.codNote ? `<p class="bag__cod">${escapeHtml(brand.codNote)}</p>` : ''}
    ${brand.paymentLine ? `<p class="bag__pay">${escapeHtml(brand.paymentLine)}</p>` : ''}
    <button class="btn btn--solid bag__checkout" type="button" data-bag-checkout data-track="bag_checkout">Checkout</button>
    <p class="bag__note">Concept preview: the bag is not live and nothing is ordered.</p>
  </div>
</div>`;
  document.body.append(root);
  panel = root.querySelector('.bag__panel');
  list = root.querySelector('[data-bag-list]');
  empty = root.querySelector('[data-bag-empty]');
  sub = root.querySelector('[data-bag-sub]');
  count = root.querySelector('[data-bag-n]');
  gift = root.querySelector('[data-bag-gift]');
  root.querySelectorAll('[data-bag-close]').forEach((b) => b.addEventListener('click', close));
  root.querySelector('[data-bag-checkout]').addEventListener('click', () => toast('Checkout is not part of this preview'));
  gift?.addEventListener('change', () => { writeGift(gift.checked); render(); });
  root.addEventListener('click', (e) => {
    const q = e.target.closest('[data-qty]');
    const rm = e.target.closest('[data-remove]');
    if (!q && !rm) return;
    const i = Number((q || rm).closest('[data-i]').dataset.i);
    const items = readBag();
    if (rm) items.splice(i, 1);
    else items[i].qty = Math.max(1, Math.min(MAX_QTY, (Number(items[i].qty) || 1) + Number(q.dataset.qty)));
    writeBag(items);
    fresh = null;
    render();
    // The list was redrawn: put focus back on the same control (or the panel), so the keyboard never drops out of the dialog.
    const again = q && list.querySelector(`[data-i="${i}"] [data-qty="${q.dataset.qty}"]:not([disabled])`);
    (again || list.querySelector(`[data-i="${Math.min(i, items.length - 1)}"] button:not([disabled])`) || panel).focus();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !root.hidden) close(); });
  root.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const f = [...root.querySelectorAll('a[href], button:not([disabled]), input:not([disabled])')];
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
}

const line = (x, i) => {
  const qty = Number(x.qty) || 1;
  const isNew = fresh && (x.handle || x.title) === (fresh.handle || fresh.title);
  return `<li class="bag__item${isNew ? ' is-new' : ''}" data-i="${i}">
  <span class="bag__thumb${x.white ? ' bag__thumb--white' : ''}">${x.img ? `<img src="${img(x.img)}" width="160" height="160" alt="" loading="lazy" decoding="async">` : ''}</span>
  <span class="bag__body">
    ${x.tag ? `<span class="bag__tag">${escapeHtml(x.tag)}</span>` : ''}
    <span class="bag__name">${escapeHtml(x.title)}</span>
    ${x.size ? `<span class="bag__var">${escapeHtml(x.size)}</span>` : ''}
    <span class="qty" role="group" aria-label="Quantity of ${escapeHtml(x.title)}">
      <button class="qty__b" type="button" data-qty="-1" aria-label="One less"${qty <= 1 ? ' disabled' : ''}>−</button>
      <span class="qty__n" aria-live="polite">${qty}</span>
      <button class="qty__b" type="button" data-qty="1" aria-label="One more"${qty >= MAX_QTY ? ' disabled' : ''}>+</button>
    </span>
  </span>
  <span class="bag__end">
    <span class="bag__price">${x.price ? formatPrice(Number(x.price) * qty) : ''}</span>
    <button class="bag__rm" type="button" data-remove aria-label="Remove ${escapeHtml(x.title)}">Remove</button>
  </span>
</li>`;
};

function render() {
  const items = readBag();
  if (!items.length && readGift()) writeGift(false); // an empty bag carries no gift wrap into the next add
  list.innerHTML = items.map(line).join('');
  empty.hidden = items.length > 0;
  const giftOn = !!gift && readGift() && items.length > 0;
  if (gift) { gift.checked = readGift(); gift.disabled = !items.length; }
  sub.textContent = formatPrice(bagTotal(items) + (giftOn ? GIFT.price : 0));
  const n = items.reduce((k, x) => k + (Number(x.qty) || 1), 0);
  if (count.textContent !== String(n)) {
    count.textContent = n;
    if (!prefersReduced()) { count.classList.remove('is-roll'); void count.offsetWidth; count.classList.add('is-roll'); }
  }
  root.querySelector('[data-bag-checkout]').disabled = !items.length;
}

export function open({ added } = {}) {
  if (!root) build();
  fresh = added || null;
  render();
  if (!root.hidden) return;
  opener = document.activeElement;
  root.hidden = false;
  html.classList.add('dialog-open');
  dispatchEvent(new CustomEvent('dialog:change'));
  stopScroll();
  requestAnimationFrame(() => { root.classList.add('is-open'); (added ? root.querySelector('button[data-bag-close]') : panel).focus(); });
}
export function close() {
  if (!root || root.hidden) return;
  root.classList.remove('is-open');
  html.classList.remove('dialog-open');
  dispatchEvent(new CustomEvent('dialog:change'));
  startScroll();
  const done = () => { root.hidden = true; };
  prefersReduced() ? done() : setTimeout(done, 320);
  opener?.focus?.();
}
