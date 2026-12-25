// Mock bag drawer (CRO checklist ★19; CRO-SPEC S3/S5; DESIGN-DIRECTION §4.5 "the wave line"). Preview only: line items
// live in sessionStorage (lib/ui.js), nothing is ordered.
// Lazy chunk: imported by lib/ui.js on the first add or bag tap, so it is in no page's initial JS.
// Born Good: a bottom sheet on phones, a side drawer from 768 px, on --bottle. Line items: thumb on its own photo
// ground, name, pack switch (in-stock packs from the header's JSON index), quantity stepper, line price, remove;
// the free-shipping WAVE LINE toward Rs. 299 (brand.shipping; maskWipe on the x axis, 600 ms --ease-wave, the crest
// shifts phase only during the fill); subtotal; the replacement policy line; the help line; Checkout → toast.
// Focus is trapped, Esc closes, scroll is locked. Reduced motion: no slide, the fill is set at once.
// Styles: the "Bag drawer" block in styles/base.css (class names kept from the starter).
// Shopify port: assets/bag.js + snippets/cart-drawer.liquid on the Ajax Cart API.
import { formatPrice, escapeHtml, img, client, ROOT, linkAttrs } from './data.js';
import { brand } from './brand.js';
import { readBag, writeBag, bagTotal, toast, MAX_QTY, capOf, isTrial, TRIAL_NOTE, indexItem } from './ui.js';
import { stopScroll, startScroll, prefersReduced, maskWipe, gsap } from './motion.js';
import { waveSvg } from './wave.js';

let root, panel, list, empty, sub, count, ship, shipText, shipFill, shipCrest, opener = null, shownHidden = 1;
const html = document.documentElement;
const shopHref = client.pages?.collection ? ROOT + client.pages.collection.html.replace(/index\.html$/, '') : ROOT;
const { threshold, fee } = brand.shipping;

function build() {
  root = document.createElement('div');
  root.className = 'bag';
  root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-labelledby', 'bag-h');
  root.hidden = true;
  root.innerHTML = `
<div class="bag__scrim" data-bag-close></div>
<div class="bag__panel" tabindex="-1">
  <div class="bag__top">
    <h2 class="bag__h" id="bag-h">your bag <span class="bag__n" data-bag-n>0</span></h2>
    <button class="icon-btn" type="button" data-bag-close><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg><span class="visually-hidden">Close bag</span></button>
  </div>
  <div class="ship" data-ship>
    <p class="ship__text" data-ship-text aria-live="polite"></p>
    <div class="ship__track" aria-hidden="true">
      <div class="ship__fill" data-ship-fill><div class="ship__in"><span class="ship__crest" data-ship-crest>${waveSvg({ cls: 'ship__wave' })}</span></div></div>
    </div>
  </div>
  <ul class="bag__list" role="list" data-bag-list aria-live="polite"></ul>
  <p class="bag__empty" data-bag-empty hidden>Your bag is empty. <a class="link-underline" href="${shopHref}">Shop clothing care</a></p>
  <div class="bag__foot">
    <p class="bag__sub"><span>Subtotal</span><span data-bag-sub>${formatPrice(0)}</span></p>
    <p class="bag__tax">Inclusive of all taxes. ${escapeHtml(brand.codLine)}</p>
    ${brand.bagNote ? `<p class="bag__policy">${escapeHtml(brand.bagNote)} <a class="link-underline" ${linkAttrs('/policies/refund-policy')}>Refund policy</a></p>` : ''}
    <button class="btn btn--solid bag__checkout" type="button" data-bag-checkout data-track="bag_checkout">Checkout</button>
    <p class="bag__help">Questions? <a class="link-underline" href="tel:${brand.contact.tel}">${escapeHtml(brand.helpLine)}</a> · <a class="link-underline" href="mailto:${brand.contact.email}">${escapeHtml(brand.contact.email)}</a></p>
    <p class="bag__note">Concept preview: the bag is not live and nothing is ordered.</p>
  </div>
</div>`;
  document.body.append(root);
  panel = root.querySelector('.bag__panel');
  list = root.querySelector('[data-bag-list]');
  empty = root.querySelector('[data-bag-empty]');
  sub = root.querySelector('[data-bag-sub]');
  count = root.querySelector('[data-bag-n]');
  ship = root.querySelector('[data-ship]');
  shipText = root.querySelector('[data-ship-text]');
  shipFill = root.querySelector('[data-ship-fill]');
  shipCrest = root.querySelector('[data-ship-crest]');
  gsap.set(shipFill, { xPercent: -100 }); gsap.set(shipFill.firstElementChild, { xPercent: 100 });
  root.querySelectorAll('[data-bag-close]').forEach((b) => b.addEventListener('click', close));
  root.querySelector('[data-bag-checkout]').addEventListener('click', () => toast('Checkout is not part of this preview'));
  root.addEventListener('click', (e) => {
    const q = e.target.closest('[data-qty]');
    const rm = e.target.closest('[data-remove]');
    if (!q && !rm) return;
    const i = Number((q || rm).closest('[data-i]').dataset.i);
    const items = readBag();
    if (rm) items.splice(i, 1);
    else {
      const cap = capOf(items[i].handle), want = (Number(items[i].qty) || 1) + Number(q.dataset.qty);
      items[i].qty = Math.max(1, Math.min(cap, want));
      if (want > cap) toast(isTrial(items[i].handle) ? TRIAL_NOTE : `This preview's bag holds up to ${MAX_QTY} of one pack`);
    }
    writeBag(items);
    render();
    // The list was redrawn: put focus back on the same control (or the panel), so the keyboard never drops out of the dialog.
    const again = q && list.querySelector(`[data-i="${i}"] [data-qty="${q.dataset.qty}"]:not([disabled])`);
    (again || list.querySelector(`[data-i="${Math.min(i, items.length - 1)}"] button:not([disabled])`) || panel).focus();
  });
  // Pack switch: change the line's pack (in-stock packs only); merge with an existing line of that pack.
  root.addEventListener('change', (e) => {
    const s = e.target.closest('[data-pack]');
    if (!s) return;
    const i = Number(s.closest('[data-i]').dataset.i);
    const items = readBag();
    const c = indexItem(items[i].handle);
    const p = c?.packs?.find((x) => x.label === s.value);
    if (!p) return;
    const twin = items.findIndex((x, j) => j !== i && x.handle === items[i].handle && x.size === p.label);
    if (twin >= 0) { items[twin].qty = Math.min(capOf(items[i].handle), (Number(items[twin].qty) || 1) + (Number(items[i].qty) || 1)); items.splice(i, 1); }
    // the thumb follows the pack: its own photo, the card photo for the card's own pack, else none (never a wrong pack)
    else Object.assign(items[i], { size: p.label, price: p.price, img: p.img?.file || (p.label === c.pack ? c.img?.file : null) || null });
    writeBag(items);
    render();
    list.querySelector(`[data-i="${twin >= 0 ? Math.min(twin, items.length - 1) : i}"] [data-pack]`)?.focus();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !root.hidden) close(); });
  root.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const f = [...root.querySelectorAll('a[href], button:not([disabled]), select')];
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
}

const thumb = (x) => {
  const c = x.handle ? indexItem(x.handle) : null;
  // the photo record for this file (its sampled ground and whether it carries the corner badge to clip)
  const rec = x.img && c ? [c.img, c.img2, ...(c.packs || []).map((k) => k.img)].find((r) => r?.file === x.img) : null;
  const ground = rec?.ground || c?.img?.ground || 'var(--haze)';
  return `<span class="bag__thumb${rec?.badge ? ' bag__thumb--badge' : ''}" style="--ground:${ground}">${x.img ? `<img src="${img(x.img.replace(/\.webp$/, '-480.webp'))}" width="96" height="111" alt="" loading="lazy" decoding="async">` : ''}</span>`;
};

// "Japanese Cypress · 1 L Bottle x 2" → "1 L Bottle x 2 · Japanese Cypress": the pack size leads (the choice people scan).
const sizeFirst = (label) => { const parts = String(label).split(' · '); const k = parts.findIndex((t) => /\d\s*(L|ml|loads)\b/i.test(t)); return k > 0 ? [parts[k], ...parts.filter((_, j) => j !== k)].join(' · ') : label; };
const packSwitch = (x, i) => {
  const c = x.handle ? indexItem(x.handle) : null;
  if (!c?.packs || c.packs.length < 2) return x.size ? `<span class="bag__var">${escapeHtml(x.size)}</span>` : '';
  return `<label class="bag__packw"><span class="visually-hidden">Pack for ${escapeHtml(x.title)}</span>
    <select class="bag__pack" data-pack id="bag-pack-${i}">${c.packs.map((p) => `<option value="${escapeHtml(p.label)}"${p.label === x.size ? ' selected' : ''}>${escapeHtml(sizeFirst(p.label))} · ${formatPrice(p.price)}</option>`).join('')}</select></label>`;
};

const line = (x, i) => {
  const qty = Number(x.qty) || 1;
  return `<li class="bag__item" data-i="${i}">
  ${thumb(x)}
  <span class="bag__body">
    <span class="bag__name">${escapeHtml(x.title)}</span>
    ${packSwitch(x, i)}
    <span class="qty" role="group" aria-label="Quantity of ${escapeHtml(x.title)}">
      <button class="qty__b" type="button" data-qty="-1" aria-label="One less"${qty <= 1 ? ' disabled' : ''}>−</button>
      <span class="qty__n" aria-live="polite">${qty}</span>
      <button class="qty__b" type="button" data-qty="1" aria-label="One more"${qty >= capOf(x.handle) ? ' disabled' : ''}>+</button>
    </span>
    ${isTrial(x.handle) ? `<span class="bag__cap">${TRIAL_NOTE}</span>` : ''}
  </span>
  <span class="bag__end">
    <span class="bag__price">${x.price ? formatPrice(Number(x.price) * qty) : ''}</span>
    <button class="bag__rm link-underline" type="button" data-remove aria-label="Remove ${escapeHtml(x.title)}">Remove</button>
  </span>
</li>`;
};

/** The wave line toward free shipping (brand.shipping, content/pages__faqs.md). Never an urgency message. */
function renderShip(total) {
  // "free for orders above Rs. 299" (pages__faqs.md): exactly Rs. 299 is not above it, so it does not unlock.
  const reached = total > threshold;
  const text = !total
    ? `Free shipping above Rs. ${threshold}. Rs. ${fee} below.`
    : reached ? 'Free shipping unlocked.'
      : `Free shipping on orders above Rs. ${threshold} (your bag: ${formatPrice(total)}). Rs. ${fee} below.`;
  const swap = () => { shipText.textContent = text; ship.classList.toggle('is-done', reached); };
  if (shipText.textContent && shipText.textContent !== text && !prefersReduced()) {
    gsap.timeline().to(shipText, { opacity: 0, duration: 0.12 }).add(swap).to(shipText, { opacity: 1, duration: 0.12 });
  } else swap();
  const hidden = reached ? 0 : Math.max(0.02, 1 - Math.min(1, total / threshold)); // the line completes only above the threshold
  if (hidden !== shownHidden) {
    maskWipe(shipFill, { axis: 'x', dir: -1, from: shownHidden, to: hidden, duration: 0.6 });
    if (!prefersReduced()) gsap.fromTo(shipCrest, { x: 0 }, { x: -40, duration: 0.6, ease: 'power2.inOut' }); // phase shift only during the fill
    shownHidden = hidden;
  }
}

function render() {
  const items = readBag();
  list.innerHTML = items.map(line).join('');
  empty.hidden = items.length > 0;
  const total = bagTotal(items);
  sub.textContent = formatPrice(total);
  count.textContent = items.reduce((n, x) => n + (Number(x.qty) || 1), 0);
  root.querySelector('[data-bag-checkout]').disabled = !items.length;
  renderShip(total);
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
