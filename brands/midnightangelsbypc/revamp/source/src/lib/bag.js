// Mock bag drawer (CRO checklist ★19). Preview only: line items live in sessionStorage (lib/ui.js), nothing is ordered.
// Lazy chunk: imported by lib/ui.js on the first add or bag tap, so it is in no page's initial JS.
// Line items: thumb, name, variant line, quantity stepper, line price, remove; subtotal; the brand's own policy line
// (brand.bagNote in lib/brand.js, verbatim from source/); Checkout → toast. Focus is trapped, Esc closes, scroll is
// locked; the panel slides in from the right in 300 ms on every device; reduced motion: instant.
// Styles: the "Bag drawer" block in styles/base.css (tokens only; restyle it in the brand's language, keep the classes).
// Shopify port: assets/bag.js + snippets/cart-drawer.liquid on the Ajax Cart API.
import { formatPrice, escapeHtml, img, client, ROOT } from './data.js';
import { brand } from './brand.js';
import { readBag, writeBag, bagTotal, toast, MAX_QTY } from './ui.js';
import { stopScroll, startScroll, prefersReduced } from './motion.js';
import { twinOf, cardData } from './catalogue.js';
import { quickAdd } from './card.js';

let root, panel, list, empty, sub, count, opener = null;
const html = document.documentElement;
const shopHref = client.pages?.collection ? ROOT + client.pages.collection.html.replace(/index\.html$/, '') : ROOT;

function build() {
  root = document.createElement('div');
  root.className = 'bag';
  root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-labelledby', 'bag-h');
  root.hidden = true;
  root.innerHTML = `
<div class="bag__scrim" data-bag-close></div>
<div class="bag__panel" tabindex="-1">
  <div class="bag__top">
    <h2 class="bag__h" id="bag-h">Bag <span class="bag__n" data-bag-n>0</span></h2>
    <button class="icon-btn" type="button" data-bag-close><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg><span class="visually-hidden">Close bag</span></button>
  </div>
  <ul class="bag__list" role="list" data-bag-list aria-live="polite"></ul>
  <p class="bag__empty" data-bag-empty hidden>Your bag is empty. <a class="link-underline" href="${shopHref}">Shop all</a></p>
  <div class="bag__match" data-bag-match hidden></div>
  <div class="bag__foot">
    <p class="bag__sub"><span>Subtotal</span><span data-bag-sub>${formatPrice(0)}</span></p>
    ${brand.bagNote ? `<p class="bag__policy">${escapeHtml(brand.bagNote)}</p>` : ''}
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
  root.querySelectorAll('[data-bag-close]').forEach((b) => b.addEventListener('click', close));
  root.querySelector('[data-bag-checkout]').addEventListener('click', () => toast('Checkout is not part of this preview'));
  root.addEventListener('click', (e) => {
    if (e.target.closest('[data-quick]')) { close(); return; } // the size sheet takes over; it reopens the bag on add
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
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !root.hidden) close(); });
  root.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const f = [...root.querySelectorAll('a[href], button:not([disabled])')];
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
}

const line = (x, i) => {
  const qty = Number(x.qty) || 1;
  return `<li class="bag__item" data-i="${i}">
  <span class="bag__thumb">${x.img ? `<img src="${img(x.img)}" width="96" height="120" alt="" loading="lazy" decoding="async">` : ''}</span>
  <span class="bag__body">
    <span class="bag__name">${escapeHtml(x.title)}</span>
    <span class="bag__var">${escapeHtml([x.line, x.size ? `Size ${x.size}` : ''].filter(Boolean).join(' · '))}</span>
    <span class="qty" role="group" aria-label="Quantity">
      <button class="qty__b" type="button" data-qty="-1" aria-label="One less"${qty <= 1 ? ' disabled' : ''}>−</button>
      <span class="qty__n" aria-live="polite">${qty}</span>
      <button class="qty__b" type="button" data-qty="1" aria-label="One more"${qty >= MAX_QTY ? ' disabled' : ''}>+</button>
    </span>
  </span>
  <span class="bag__end">
    <span class="bag__price">${x.price ? formatPrice(Number(x.price) * qty) : ''}</span>
    <button class="bag__rm link-underline" type="button" data-remove>Remove</button>
  </span>
</li>`;
};

/* "Make it a match" (DESIGN-DIRECTION §5 Shell "Bag drawer"): when a line has a kids twin in products.json that is
   not in the bag yet, offer it with its own size sheet. Brand addition to the starter drawer. */
function renderMatch(items) {
  const box = root.querySelector('[data-bag-match]');
  const have = new Set(items.map((x) => x.handle));
  const twin = items.map((x) => twinOf(x.handle)).find((t) => t && !have.has(t.handle));
  const c = twin && cardData(twin);
  box.hidden = !c;
  box.innerHTML = c ? `<p class="t-eyebrow">Make it a match</p>
  <div class="bag__match-row" data-fold-scope>
    <span class="bag__thumb" data-fold-src>${c.img ? `<img src="${img(c.img.thumb)}" width="64" height="80" alt="" loading="lazy" decoding="async">` : ''}</span>
    <span class="bag__body"><span class="bag__name">${escapeHtml(c.name)}</span><span class="bag__var">${escapeHtml(c.line)} · ${c.range} · ${c.from ? 'from ' : ''}${formatPrice(c.price)}</span></span>
    ${quickAdd(c, 'bag_match_add', 'bag__match-add')}
  </div>` : '';
}

function render() {
  const items = readBag();
  renderMatch(items);
  list.innerHTML = items.map(line).join('');
  empty.hidden = items.length > 0;
  sub.textContent = formatPrice(bagTotal(items));
  count.textContent = items.reduce((n, x) => n + (Number(x.qty) || 1), 0);
  const co = root.querySelector('[data-bag-checkout]');
  co.disabled = !items.length;
  co.textContent = items.length ? `Checkout · ${formatPrice(bagTotal(items))}` : 'Checkout';
}

export function open({ added } = {}) {
  if (!root) build();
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
