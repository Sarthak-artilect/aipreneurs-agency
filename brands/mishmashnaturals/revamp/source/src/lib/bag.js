// Mock bag drawer, "the pouch" (CRO checklist ★19; DESIGN-DIRECTION §5 Shell, §4.8 Into the bag). Preview only: line
// items live in sessionStorage (lib/ui.js), nothing is ordered. Lazy chunk: imported by lib/ui.js on the first add or bag
// tap, so it is in no page's initial JS.
// A canvas sheet with a stitched inner edge and the pouch's four-colour rainbow along its top: a bottom sheet on phones,
// a right-hand drawer from 768 px. Line items: thumb, name, "what's inside" line, for a pouch item "Name: … ·
// *Our team will call you for name confirmation" (verbatim note), quantity stepper (48 px), line price, remove; the gift
// progress toward ₹1,499 (terms: client); subtotal; the verbatim policy line; Checkout → toast.
// A pouch line with no name yet says "Add their name" (fix round 1, CRO): a tap opens one inline field in that line
// (lib/name.js bindNameField: letters, spaces, hyphens, ≤ 12; event bag_name_typed once, never the name); the name is
// the session's one name, so it prints on every pouch line and every pouch on the page. "Change" reopens it.
// Motion (§4.8): the count updates in the same frame; the sheet opens in 360 ms on --ease-out; the rainbow edge grows
// scaleX 0 → 1 over 400 ms from +120 ms (CSS); the added product's photo flies into its line's thumb (flyTo, 420 ms,
// GSAP loaded on demand); the new line's ground fades marigold-soft → canvas over 1.1 s once, then stays still.
// Reduced motion: the drawer appears at once, no fly. Focus is trapped, Esc closes, scroll is locked.
// Styles: "Bag drawer" in styles/components.css (class names kept from the starter).
// Shopify port: assets/bag.js + snippets/cart-drawer.liquid on the Ajax Cart API (properties[Name] on pouch lines).
import { formatPrice, escapeHtml, keep, img, route, NAMED } from './data.js';
import { brand, gift } from './brand.js';
import { readBag, writeBag, bagTotal, toast, MAX_QTY } from './ui.js';
import { bindNameField, NAME_MAX } from './name.js';
import { stopScroll, startScroll, prefersReduced } from './motion-core.js';
import { icon } from './icons.js';
import { CURATED_COUNT } from './data.js';

let root, panel, list, empty, sub, count, giftEl, checkout, opener = null, closeTimer = 0;
let editing = -1, unbindName = null; // the pouch line whose name field is open
const html = document.documentElement;

function build() {
  const shopHref = route('/collections/shop-all') || './';
  root = document.createElement('div');
  root.className = 'bag';
  root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-labelledby', 'bag-h');
  root.hidden = true;
  root.innerHTML = `
<div class="bag__scrim" data-bag-close></div>
<div class="bag__panel" tabindex="-1">
  <span class="bag__edge" aria-hidden="true"></span>
  <div class="bag__top">
    <h2 class="bag__h" id="bag-h">Your bag <span class="bag__n num" data-bag-n>0</span></h2>
    <button class="icon-btn" type="button" data-bag-close>${icon.close()}<span class="visually-hidden">Close bag</span></button>
  </div>
  <ul class="bag__list" role="list" data-bag-list aria-live="polite"></ul>
  <div class="bag__empty" data-bag-empty hidden>
    <p>Your bag is empty.</p>
    <a class="btn btn--ghost btn--sm" href="${shopHref}">Shop all <span class="num">${CURATED_COUNT}</span></a>
  </div>
  <div class="bag__foot">
    <div class="bag__gift" data-bag-gift></div>
    <p class="bag__sub"><span>Subtotal</span><span class="num" data-bag-sub>${formatPrice(0)}</span></p>
    <p class="bag__policy">${keep(brand.bagNote)}</p>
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
  giftEl = root.querySelector('[data-bag-gift]');
  checkout = root.querySelector('[data-bag-checkout]');
  root.querySelectorAll('[data-bag-close]').forEach((b) => b.addEventListener('click', close));
  checkout.addEventListener('click', () => toast('Checkout is not part of this preview'));
  root.addEventListener('click', (e) => {
    const nb = e.target.closest('[data-name-edit]');
    if (nb) { editName(Number(nb.closest('[data-i]').dataset.i)); return; }
    if (e.target.closest('[data-name-done]')) { doneName(); return; }
    const q = e.target.closest('[data-qty]');
    const rm = e.target.closest('[data-remove]');
    if (!q && !rm) return;
    if (editing > -1) { unbindName?.(); unbindName = null; editing = -1; } // the list is about to redraw
    const i = Number((q || rm).closest('[data-i]').dataset.i);
    const items = readBag();
    if (rm) items.splice(i, 1);
    else items[i].qty = Math.max(1, Math.min(MAX_QTY, (Number(items[i].qty) || 1) + Number(q.dataset.qty)));
    writeBag(items);
    render();
    // The list was redrawn: put focus back on the same control (or the panel), so the keyboard never drops out.
    const again = q && list.querySelector(`[data-i="${i}"] [data-qty="${q.dataset.qty}"]:not([disabled])`);
    (again || list.querySelector(`[data-i="${Math.min(i, items.length - 1)}"] button:not([disabled])`) || panel).focus();
  });
  // A name typed elsewhere while the drawer is open (lib/ui.js rewrites the lines) shows at once. While the bag's own
  // name field is being typed in, the list is left alone (a redraw would drop the field's focus); it redraws on Done.
  addEventListener('bag:change', () => { if (!root.hidden && editing < 0) render(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !root.hidden) close(); });
  root.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const f = [...root.querySelectorAll('a[href], button:not([disabled]), input')];
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
}

const line = (x, i, isNew) => {
  const qty = Number(x.qty) || 1;
  const named = NAMED.has(x.handle);
  const who = (x.name || '').trim();
  return `<li class="bag__item${isNew ? ' is-new' : ''}" data-i="${i}" data-handle="${escapeHtml(x.handle || '')}">
  <span class="bag__thumb">${x.img ? `<img src="${img(x.img)}" width="400" height="300" alt="" decoding="async">` : ''}</span>
  <span class="bag__body">
    <span class="bag__name">${escapeHtml(x.title)}</span>
    ${x.size ? `<span class="bag__var">${keep(x.size)}</span>` : ''}
    ${named ? namedHtml(who, i) : ''}
    <span class="qty" role="group" aria-label="Quantity of ${escapeHtml(x.title)}">
      <button class="qty__b" type="button" data-qty="-1" aria-label="One less"${qty <= 1 ? ' disabled' : ''}>${icon.minus()}</button>
      <span class="qty__n num" aria-live="polite">${qty}</span>
      <button class="qty__b" type="button" data-qty="1" aria-label="One more"${qty >= MAX_QTY ? ' disabled' : ''}>${icon.plus()}</button>
    </span>
  </span>
  <span class="bag__end">
    <span class="bag__price num">${x.price ? formatPrice(Number(x.price) * qty) : ''}</span>
    <button class="bag__rm" type="button" data-remove>Remove<span class="visually-hidden"> ${escapeHtml(x.title)}</span></button>
  </span>
</li>`;
};

/** The pouch line's name: "Add their name" (no name yet), "Name: AARYA · Change", or the open field; the call-back note
 *  stays under it, verbatim. */
function namedHtml(who, i) {
  const note = `<span class="bag__call">${escapeHtml(brand.nameNote)}</span>`;
  if (editing === i) {
    return `<span class="bag__named bag__named--edit">
      <label class="bag__nl" for="bag-name-${i}">Their name, printed on the pouch</label>
      <span class="bag__nf"><input class="bag__ni" id="bag-name-${i}" type="text" name="bag-child-name" inputmode="text" enterkeyhint="done" maxlength="${NAME_MAX}" placeholder="e.g. Gaurish" value="${escapeHtml(who)}" data-bag-name><button class="bag__nd" type="button" data-name-done>Done</button></span>
      ${note}</span>`;
  }
  return `<span class="bag__named">${who
    ? `<span class="bag__who">Name: <strong>${escapeHtml(who)}</strong></span> <button class="bag__ne" type="button" data-name-edit>Change<span class="visually-hidden"> the name on the pouch</span></button>`
    : `<button class="bag__ne bag__ne--add" type="button" data-name-edit>Add their name</button>`} ${note}</span>`;
}

/** Open the name field in pouch line i (one at a time) and focus it. */
function editName(i) {
  unbindName?.();
  editing = i;
  render();
  const input = list.querySelector('[data-bag-name]');
  if (!input) { editing = -1; return; }
  unbindName = bindNameField(input, { event: 'bag_name_typed' });
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); doneName(); } });
  input.focus({ preventScroll: false });
}
/** Close the field: the name the visitor typed is already stored (lib/name.js); redraw the lines with it. */
function doneName() {
  if (editing < 0) return;
  const i = editing;
  unbindName?.(); unbindName = null;
  editing = -1;
  render();
  list.querySelector(`[data-i="${i}"] [data-name-edit]`)?.focus({ preventScroll: true });
}

/** Gift progress toward the threshold ("Free Gift worth ₹699 on purchase above ₹1499"); terms are the client's. */
function giftHtml(total) {
  const terms = `<span class="needs-input">[${gift.termsLabel}: needs client input]</span>`;
  const above = total > gift.threshold;
  const p = Math.min(1, total / gift.threshold);
  const text = above
    ? `Above ${formatPrice(gift.threshold)}: a free gift worth ${formatPrice(gift.value)} with this order`
    : `<span class="num">${formatPrice(Math.max(1, gift.threshold + 1 - total))}</span> away from the free gift worth <span class="num">${formatPrice(gift.value)}</span>`;
  return `<p class="bag__gift-t"><span class="bag__gift-ic">${icon.gift()}</span><span>${text} ${terms}</span></p>
  <span class="bag__meter${above ? ' is-full' : ''}" role="progressbar" aria-label="Toward the free gift" aria-valuemin="0" aria-valuemax="${gift.threshold}" aria-valuenow="${Math.min(total, gift.threshold)}"><span style="transform:scaleX(${p.toFixed(3)})"></span></span>`;
}

function render(addedHandle) {
  const items = readBag();
  const at = addedHandle ? items.findIndex((x) => x.handle === addedHandle) : -1;
  list.innerHTML = items.map((x, i) => line(x, i, i === at && !prefersReduced())).join('');
  empty.hidden = items.length > 0;
  const total = bagTotal(items);
  sub.textContent = formatPrice(total);
  count.textContent = items.reduce((n, x) => n + (Number(x.qty) || 1), 0);
  giftEl.hidden = !items.length;
  if (items.length) giftEl.innerHTML = giftHtml(total);
  checkout.disabled = !items.length;
  checkout.innerHTML = items.length ? `Checkout · <span class="num">${formatPrice(total)}</span>` : 'Checkout';
  return at;
}

export function open({ added, from } = {}) {
  if (!root) build();
  clearTimeout(closeTimer);
  const at = render(added?.handle);
  const wasOpen = !root.hidden && root.classList.contains('is-open');
  if (!wasOpen) {
    opener = document.activeElement;
    root.hidden = false;
    html.classList.add('dialog-open');
    dispatchEvent(new CustomEvent('dialog:change'));
    stopScroll();
    requestAnimationFrame(() => { root.classList.add('is-open'); (added ? root.querySelector('button[data-bag-close]') : panel).focus({ preventScroll: true }); });
  }
  // Into the bag: the source photo flies into the new line's thumbnail while the sheet settles (GSAP on demand).
  if (from && at > -1 && !prefersReduced()) {
    const thumb = list.querySelector(`[data-i="${at}"] .bag__thumb`);
    const timg = thumb?.querySelector('img');
    if (timg) {
      timg.style.opacity = '0';
      const land = () => { timg.style.opacity = ''; };
      import('./motion.js').then((m) => m.flyTo(from, thumb, { onLand: land }) || land()).catch(land);
    }
  }
}
export function close() {
  if (!root || root.hidden) return;
  if (editing > -1) { unbindName?.(); unbindName = null; editing = -1; }
  root.classList.remove('is-open');
  html.classList.remove('dialog-open');
  dispatchEvent(new CustomEvent('dialog:change'));
  startScroll();
  const done = () => { root.hidden = true; };
  if (prefersReduced()) done(); else closeTimer = setTimeout(done, 380);
  opener?.focus?.({ preventScroll: true });
}
