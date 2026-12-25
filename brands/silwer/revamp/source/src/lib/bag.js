// Mock bag drawer (CRO checklist ★19). Preview only: line items live in sessionStorage (lib/ui.js), nothing is ordered.
// Lazy chunk: imported by lib/ui.js on the first add or bag tap, so it is in no page's initial JS.
// Line items: the shoe on its series tile, name, "UK 8", quantity stepper, line price, remove; subtotal; the brand's
// policy line and the COD charge (brand.bagNote / codNote, verbatim short forms from source/); Checkout → toast.
// Silwer addition, the SIZE STEP: a [data-add] without a size (a card's quick-add "+") opens the drawer on a size step
// for that pair: sizes 6–11 with sold-out sizes greyed before the tap (products.json `available`), quantity, the fit
// line, and "Add to bag · ₹5,499" (reads "Choose your size" until a size is set; tapping it then points at the sizes,
// it is never disabled). The add lands as a line in the same frame: count and subtotal change at once, and the new
// line's shoe drops 16 px onto its tile (DESIGN-DIRECTION §4.8; reduced motion: no drop).
// Focus is trapped, Esc closes, scroll is locked; the panel slides in from the right in 300 ms on every device.
// Styles: the "Bag drawer" block in styles/base.css. Shopify port: assets/bag.js + snippets/cart-drawer.liquid.
import { formatPrice, escapeHtml, img, route } from './data.js';
import { brand } from './brand.js';
import { info, priceHtml } from './catalogue.js';
import { sizeChips, qtyStepper } from './shell.js';
import { readBag, writeBag, bagTotal, toast, MAX_QTY } from './ui.js';
import { stopScroll, startScroll, prefersReduced } from './motion-core.js';
import { closeAll } from './dialog.js';
import { icon } from './icons.js';

let root, panel, list, empty, sub, count, pickSlot, checkout, opener = null, pick = null, lastAdded = null;
const html = document.documentElement;

function build() {
  const shopHref = route('/collections/all') || './';
  root = document.createElement('div');
  root.className = 'bag';
  root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-labelledby', 'bag-h');
  root.hidden = true;
  root.innerHTML = `
<div class="bag__scrim" data-bag-close></div>
<div class="bag__panel" tabindex="-1">
  <div class="bag__top">
    <h2 class="bag__h" id="bag-h">Your bag <span class="bag__n" data-bag-n>0</span></h2>
    <button class="icon-btn" type="button" data-bag-close>${icon.close()}<span class="visually-hidden">Close bag</span></button>
  </div>
  <div class="bag__scroll">
    <div data-bag-pick></div>
    <ul class="bag__list" role="list" data-bag-list aria-live="polite"></ul>
    <div class="bag__empty" data-bag-empty hidden><p>Your bag is empty.</p><a class="btn btn--ghost" href="${shopHref}">Shop all 5 styles</a></div>
  </div>
  <div class="bag__foot">
    <p class="bag__sub"><span>Subtotal</span><span data-bag-sub>${formatPrice(0)}</span></p>
    <p class="bag__policy">${escapeHtml(brand.bagNote)}<br>${escapeHtml(brand.codNote)}</p>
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
  pickSlot = root.querySelector('[data-bag-pick]');
  checkout = root.querySelector('[data-bag-checkout]');
  root.querySelectorAll('[data-bag-close]').forEach((b) => b.addEventListener('click', close));
  root.querySelector('[data-bag-checkout]').addEventListener('click', () => {
    if (!readBag().length) return pick ? ask() : toast('Your bag is empty');
    toast('Checkout is not part of this preview');
  });
  root.addEventListener('click', onClick);
  root.addEventListener('keydown', onKey);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !root.hidden) close(); });
  addEventListener('bag:change', () => { if (!root.hidden) render(); });
}

function onClick(e) {
  // Size step
  const size = e.target.closest('.pick .size');
  if (size) {
    if (size.getAttribute('aria-disabled') === 'true') { say(`UK ${size.dataset.size} is sold out in ${pick.x.colour}.`); return; }
    pick.size = size.dataset.size; paintPick(); pickSlot.querySelector(`.size[data-size="${CSS.escape(pick.size)}"]`)?.focus(); return;
  }
  const step = e.target.closest('.pick [data-qty-step]');
  if (step) { pick.qty = Math.max(1, Math.min(MAX_QTY, pick.qty + Number(step.dataset.qtyStep))); paintPick(); pickSlot.querySelector(`[data-qty-step="${step.dataset.qtyStep}"]:not([disabled])`)?.focus(); return; }
  if (e.target.closest('[data-pick-ask]')) { ask(); return; }
  if (e.target.closest('[data-pick-cancel]')) { pick = null; render(); panel.focus(); return; }
  // Line items
  const q = e.target.closest('[data-qty]');
  const rm = e.target.closest('[data-remove]');
  if (!q && !rm) return;
  const i = Number((q || rm).closest('[data-i]').dataset.i);
  const items = readBag();
  if (rm) items.splice(i, 1);
  else items[i].qty = Math.max(1, Math.min(MAX_QTY, (Number(items[i].qty) || 1) + Number(q.dataset.qty)));
  writeBag(items);
  render();
  // The list was redrawn: put focus back on the same control (or the panel), so the keyboard never drops out of the dialog.
  const again = q && list.querySelector(`[data-i="${i}"] [data-qty="${q.dataset.qty}"]:not([disabled])`);
  (again || list.querySelector(`[data-i="${Math.min(i, items.length - 1)}"] button:not([disabled])`) || panel).focus();
}
function onKey(e) {
  // Arrow keys move through the size radio group, skipping sold-out sizes
  const chip = e.target.closest?.('.pick .size');
  if (chip && ['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'].includes(e.key)) {
    e.preventDefault();
    const group = [...pickSlot.querySelectorAll('.size:not([aria-disabled="true"])')];
    const i = group.indexOf(chip) + (/Right|Down/.test(e.key) ? 1 : -1);
    const next = group[(i + group.length) % group.length];
    pick.size = next.dataset.size; paintPick(); pickSlot.querySelector(`.size[data-size="${CSS.escape(pick.size)}"]`)?.focus();
    return;
  }
  if (e.key !== 'Tab') return;
  const f = [...root.querySelectorAll('a[href], button:not([disabled]):not([tabindex="-1"]), input')].filter((el) => el.offsetParent !== null);
  const first = f[0], last = f[f.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
}
const say = (msg) => { const m = pickSlot.querySelector('[data-pick-msg]'); if (m) m.textContent = msg; };
/** "Choose your size" tapped without a size: point at the sizes (never a dead, disabled button). */
function ask() {
  const box = pickSlot.querySelector('.pick');
  if (!box) return;
  say('Choose your size first: tap a size above.');
  box.classList.remove('is-asking'); void box.offsetWidth; box.classList.add('is-asking');
  (pickSlot.querySelector('.size[tabindex="0"]') || pickSlot.querySelector('.size'))?.focus();
}

function paintPick() {
  if (!pick) { pickSlot.innerHTML = ''; return; }
  const { x, size, qty, track } = pick;
  const payload = { handle: x.handle, title: x.name, price: x.price, img: `${x.img}-480.webp`, series: x.series.key, qty };
  if (size) payload.size = `UK ${size}`;
  const btn = size
    ? `<button class="btn btn--solid btn--lg" type="button" data-add="${escapeHtml(JSON.stringify(payload))}"${track ? ` data-track="${escapeHtml(track)}"` : ''}>Add to bag · <span class="num">${formatPrice(x.price * qty)}</span></button>`
    : '<button class="btn btn--solid btn--lg" type="button" data-pick-ask>Choose your size</button>';
  pickSlot.innerHTML = `
<section class="pick" data-series="${x.series.key}" aria-labelledby="pick-h">
  <div class="pick__head">
    <span class="bag__thumb"><img src="${img(`${x.img}-480.webp`)}" width="84" height="105" alt="" decoding="async"></span>
    <div>
      <h3 class="pick__name" id="pick-h">${escapeHtml(x.name)}</h3>
      <p class="pick__price">${priceHtml(x)}</p>
    </div>
  </div>
  <div>
    <p class="pick__label"><span>Size (${escapeHtml(brand.sizeSystem)})${size ? `: <span class="num">UK ${escapeHtml(size)}</span>` : ''}</span></p>
    ${sizeChips(x.sizes, { selected: size })}
    <p class="pick__msg" data-pick-msg role="status" aria-live="polite"></p>
    <p class="pick__fit">${escapeHtml(brand.fitLine)}</p>
  </div>
  <div class="pick__row"><span class="pick__label">Quantity</span>${qtyStepper({ value: qty, max: MAX_QTY })}</div>
  ${btn.replace('class="btn btn--solid btn--lg"', 'class="btn btn--solid btn--lg btn--block"')}
  <button class="bag__rm" type="button" data-pick-cancel>Not now</button>
</section>`;
}

const line = (x, i) => {
  const qty = Number(x.qty) || 1;
  const isNew = lastAdded && x.handle === lastAdded.handle && (x.size || '') === (lastAdded.size || '');
  return `<li class="bag__item" data-i="${i}">
  <span class="bag__thumb${isNew && !prefersReduced() ? ' is-new' : ''}"${x.series ? ` data-series="${escapeHtml(x.series)}"` : ''}>${x.img ? `<img src="${img(x.img)}" width="84" height="105" alt="" loading="lazy" decoding="async">` : ''}</span>
  <span class="bag__body">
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
    <button class="bag__rm" type="button" data-remove>Remove<span class="visually-hidden"> ${escapeHtml(x.title)}</span></button>
  </span>
</li>`;
};

function render() {
  const items = readBag();
  paintPick();
  list.innerHTML = items.map(line).join('');
  lastAdded = null;
  empty.hidden = items.length > 0 || !!pick;
  sub.textContent = formatPrice(bagTotal(items));
  const n = items.reduce((k, x) => k + (Number(x.qty) || 1), 0);
  count.textContent = n;
  count.classList.toggle('is-empty', !n); // "0" is an outline badge: never a lime spot beside the size step's lime button
  // One filled button per screen: while the bag is empty (₹0) or the size step is open, Checkout is the outline capsule
  // and the size step's "Add to bag" is the only filled one. It turns lime again the moment the add lands.
  checkout.classList.toggle('btn--solid', items.length > 0 && !pick);
  checkout.classList.toggle('btn--ghost', !items.length || !!pick);
}

/** Open the drawer. `added`: the item just added (its line plays the drop). `pick`: {handle, track} opens the size step. */
export function open({ added, pick: wanted } = {}) {
  if (!root) build();
  closeAll(); // a sheet (search) may have launched the add
  if (wanted) {
    const x = info(wanted.handle);
    if (x) pick = { x, size: null, qty: 1, track: wanted.track || '' };
  } else if (added) {
    if (pick && added.handle === pick.x.handle) pick = null; // the size step is done
    lastAdded = added;
  }
  render();
  if (!root.hidden) {
    if (added) (list.querySelector('.bag__item:last-child .qty__b') || panel).focus();
    return;
  }
  opener = document.activeElement;
  root.hidden = false;
  html.classList.add('dialog-open');
  dispatchEvent(new CustomEvent('dialog:change'));
  stopScroll();
  requestAnimationFrame(() => {
    root.classList.add('is-open');
    const first = pick ? pickSlot.querySelector('.size:not([aria-disabled="true"])') : null;
    (first || (added ? root.querySelector('button[data-bag-close]') : panel)).focus({ preventScroll: true });
  });
}
export function close() {
  if (!root || root.hidden) return;
  root.classList.remove('is-open');
  pick = null;
  html.classList.remove('dialog-open');
  dispatchEvent(new CustomEvent('dialog:change'));
  startScroll();
  const done = () => { root.hidden = true; };
  prefersReduced() ? done() : setTimeout(done, 320);
  // preventScroll: the opener may be the header's bag icon while the header is slid away; focusing it must never
  // scroll the page (it threw a phone page up about 430 px, fix round 2)
  opener?.focus?.({ preventScroll: true });
}
