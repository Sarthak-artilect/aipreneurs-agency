// Mock bag drawer (CRO shell S3) + the Bag swipe moment (DESIGN-DIRECTION §4.7). Preview only: line items live in
// sessionStorage (lib/ui.js), nothing is ordered. Lazy chunk: imported by lib/ui.js on the first add or bag tap.
// Each line shows its shade dot (data-add "shade", a CSS colour) + the variant ("05 Red Flag Energy 1.5 G").
// The free-shipping meter is a crayon swipe with two marks, ₹499 prepaid and ₹1,000 all orders (owner decision 2),
// drawn to the bag total on open and extended on every change (drawStroke, 600 ms --ease-swipe; reduced motion: set).
// Phone: bottom sheet; ≥ 768 px: right drawer. Focus is trapped, Esc closes, scroll is locked.
// Styles: "Bag drawer" in styles/base.css (classes kept from the starter).
// Shopify port: assets/bag.js + snippets/cart-drawer.liquid on the Ajax Cart API.
import { formatPrice, escapeHtml, img, client, ROOT } from './data.js';
import { brand } from './brand.js';
import { readBag, writeBag, bagTotal, toast, MAX_QTY } from './ui.js';
import { stopScroll, startScroll, prefersReduced, drawStroke } from './motion-lite.js';
import { SWIPE_LINE_D, SWIPE_LINE_VIEWBOX } from './swipe.js';

let root, panel, list, empty, sub, count, meter, meterPath, meterMsg, opener = null;
const html = document.documentElement;
const shopHref = client.pages?.collection ? ROOT + client.pages.collection.html.replace(/index\.html$/, '') : ROOT;
const FS = brand.freeShipping; // { prepaid: 499, all: 1000 }

function build() {
  root = document.createElement('div');
  root.className = 'bag';
  root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-labelledby', 'bag-h');
  root.hidden = true;
  const markPct = (FS.prepaid / FS.all) * 100;
  root.innerHTML = `
<div class="bag__scrim" data-bag-close></div>
<div class="bag__panel" tabindex="-1">
  <div class="bag__top">
    <h2 class="bag__h" id="bag-h">Your bag <span class="bag__n" data-bag-n>0</span></h2>
    <button class="icon-btn" type="button" data-bag-close><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg><span class="visually-hidden">Close bag</span></button>
  </div>
  <div class="bag__meter" data-bag-meter>
    <p class="bag__meter-msg" data-bag-meter-msg aria-live="polite"></p>
    <div class="bag__meter-track">
      <svg class="bag__meter-svg" viewBox="${SWIPE_LINE_VIEWBOX}" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path class="bag__meter-base" d="${SWIPE_LINE_D}" fill="none" vector-effect="non-scaling-stroke"/>
        <path class="bag__meter-fill" d="${SWIPE_LINE_D}" fill="none" vector-effect="non-scaling-stroke" pathLength="1" style="stroke-dasharray:1;stroke-dashoffset:1"/>
      </svg>
      <span class="bag__mark" style="--at:${markPct}%"><span>${formatPrice(FS.prepaid)} prepaid</span></span>
      <span class="bag__mark bag__mark--end" style="--at:100%"><span>${formatPrice(FS.all)} all orders</span></span>
    </div>
  </div>
  <ul class="bag__list" role="list" data-bag-list aria-live="polite"></ul>
  <div class="bag__empty" data-bag-empty hidden>
    <img src="${brand.monogram.src}" width="${brand.monogram.width}" height="${brand.monogram.height}" alt="" loading="lazy" decoding="async">
    <p>Your bag is empty.</p>
    <a class="btn btn--ghost" href="${shopHref}" data-track="bag_empty_shop">Shop lipsticks</a>
  </div>
  <div class="bag__foot">
    <p class="bag__sub"><span>Subtotal</span><span data-bag-sub>${formatPrice(0)}</span></p>
    ${brand.bagNote ? `<p class="bag__policy">${escapeHtml(brand.bagNote)}</p>` : ''}
    <button class="btn btn--solid bag__checkout" type="button" data-bag-checkout data-track="bag_checkout">Checkout</button>
    <p class="bag__note">${escapeHtml(brand.payment)} · Concept preview: nothing is ordered.</p>
  </div>
</div>`;
  document.body.append(root);
  panel = root.querySelector('.bag__panel');
  list = root.querySelector('[data-bag-list]');
  empty = root.querySelector('[data-bag-empty]');
  sub = root.querySelector('[data-bag-sub]');
  count = root.querySelector('[data-bag-n]');
  meter = root.querySelector('[data-bag-meter]');
  meterPath = root.querySelector('.bag__meter-fill');
  meterMsg = root.querySelector('[data-bag-meter-msg]');
  root.querySelectorAll('[data-bag-close]').forEach((b) => b.addEventListener('click', close));
  root.querySelector('[data-bag-checkout]').addEventListener('click', () => toast('Checkout is not part of this preview'));
  root.addEventListener('click', (e) => {
    const q = e.target.closest('[data-qty]');
    const rm = e.target.closest('[data-remove]');
    if (!q && !rm) return;
    const i = Number((q || rm).closest('[data-i]').dataset.i);
    const items = readBag();
    if (rm) items.splice(i, 1);
    else items[i].qty = Math.max(1, Math.min(MAX_QTY, (Number(items[i].qty) || 1) + Number(q.dataset.qty)));
    writeBag(items);
    render();
    const again = q && list.querySelector(`[data-i="${i}"] [data-qty="${q.dataset.qty}"]:not([disabled])`);
    (again || list.querySelector(`[data-i="${Math.min(i, items.length - 1)}"] button:not([disabled])`) || panel).focus();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !root.hidden) close(); });
  root.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const f = [...root.querySelectorAll('a[href], button:not([disabled])')].filter((x) => x.offsetParent !== null);
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
}

const line = (x, i, isNew) => {
  const qty = Number(x.qty) || 1;
  const shade = x.shade ? ` style="--dot:${escapeHtml(x.shade)}"` : '';
  return `<li class="bag__item${isNew ? ' is-new' : ''}" data-i="${i}">
  <span class="bag__thumb">${x.img ? `<img src="${img(x.img)}" width="96" height="120" alt="" loading="lazy" decoding="async">` : ''}</span>
  <span class="bag__body">
    <span class="bag__name">${escapeHtml(x.title)}</span>
    ${x.size ? `<span class="bag__var">${x.shade ? `<span class="bag__dot"${shade} aria-hidden="true"></span>` : ''}${escapeHtml(x.size)}</span>` : ''}
    <span class="qty" role="group" aria-label="Quantity">
      <button class="qty__b" type="button" data-qty="-1" aria-label="One less"${qty <= 1 ? ' disabled' : ''}>−</button>
      <span class="qty__n" aria-live="polite">${qty}</span>
      <button class="qty__b" type="button" data-qty="1" aria-label="One more"${qty >= MAX_QTY ? ' disabled' : ''}>+</button>
    </span>
  </span>
  <span class="bag__end">
    <span class="bag__price">${x.price ? formatPrice(Number(x.price) * qty) : ''}</span>
    <button class="bag__rm" type="button" data-remove>Remove<span class="visually-hidden"> ${escapeHtml(x.title)}</span></button>
  </span>
</li>`;
};

function meterText(total) {
  if (total >= FS.all) return 'Free shipping on all orders: unlocked.';
  if (total > FS.prepaid) return `Free shipping on prepaid orders: unlocked. ${formatPrice(FS.all - total)} more for free shipping on all orders.`;
  // The rule is "above ₹499": exactly ₹499 is not there yet (never "₹0 more").
  if (total === FS.prepaid) return `Free shipping on prepaid orders above ${formatPrice(FS.prepaid)}: add any item to get there.`;
  return `${formatPrice(FS.prepaid - total)} more for free shipping on prepaid orders.`;
}

function render(added) {
  const items = readBag();
  const addedKey = added && `${added.handle || added.title}|${added.size || ''}`;
  list.innerHTML = items.map((x, i) => line(x, i, addedKey && `${x.handle || x.title}|${x.size || ''}` === addedKey)).join('');
  empty.hidden = items.length > 0;
  meter.hidden = !items.length;
  const total = bagTotal(items);
  sub.textContent = formatPrice(total);
  count.textContent = items.reduce((n, x) => n + (Number(x.qty) || 1), 0);
  root.querySelector('[data-bag-checkout]').disabled = !items.length;
  if (meterMsg.textContent !== meterText(total)) meterMsg.textContent = meterText(total);
  root.classList.toggle('is-free', total > FS.prepaid);
  const to = 1 - Math.min(total, FS.all) / FS.all;
  drawStroke(meterPath, { to, duration: 600 });
}

export function open({ added } = {}) {
  if (!root) build();
  render(added);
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
  prefersReduced() ? done() : setTimeout(done, 340);
  opener?.focus?.();
}
