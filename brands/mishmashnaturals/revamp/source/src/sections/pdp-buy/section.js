// Shopify port: sections/main-product.liquid (blocks: breadcrumb, title, rating, gallery, price, contents line, name
// link, quantity + buy buttons, policy line, help + share, delivery card; snippets/sticky-buy.liquid for the phone bar).
// Product 1 · Buy block, 2 · Delivery and payment, 11 · Sticky buy bar (DESIGN-DIRECTION §5 Product; CRO P1–P12, P18,
// P19; first phone screen CRO-SPEC §5 and the pixel map under the Product table).
//
// Phone (390 × 844, nothing covers it): breadcrumb · H1 (Caprasimo, 2 lines) · "★ 4.9 (310 reviews)" (→ #reviews) +
// "Made for Kids 3–12 yrs" · the gallery, a swipe rail whose height is clamp(180px, 100svh − 552px, 292px) (also capped
// so a 4:3 frame fits the width), tag "5 pieces", counter "1 / 7", tap to zoom · ₹1,998 ₹3,701 46% off · "Inclusive of
// all taxes · Free gift worth ₹699 above ₹1,499*" · What's inside · stepper + "Add to bag · ₹1,998" · "Buy now" (toast)
// · the policy line. At 390 × 664 the gallery clamps to 180 px and Add to bag stays on screen. Under the fold: call +
// share, then the delivery card.
// Desktop: the gallery in 7 columns (a 2-up grid; a 4:3 lead spans both), the buy column in 5, sticky under the header.
// Motion: none on the buy block (§3 "Conversion first"). The gallery swipes natively; zoom fades in 240 ms (reduced
// motion: instant). The sticky phone bar appears only after the main Add to bag has scrolled above the viewport
// (mountBar), so it never covers the price (P-1, P-12), and hides over the footer and dialogs.
// Facts: everything from lib/pdp.js (the product's own page and products.json); the gift line is the product pages'
// own offer ("Free Gift worth ₹699 on purchase above ₹1499"), terms: client (the promises sheet carries the tag).
import { escapeHtml, keep, formatPrice, addPayload, needsInput, linkAttrs, categoryPath, img } from '../../lib/data.js';
import { brand, gift, policies } from '../../lib/brand.js';
import { ratingHtml } from '../../lib/card.js';
import { qtyStepper, policyLine, buyBar } from '../../lib/shell.js';
import { icon } from '../../lib/icons.js';
import { pdp } from '../../lib/pdp.js';
import { mountBar } from '../../lib/sticky-bar.js';
import { toast } from '../../lib/ui.js';

/** The gallery tiles' rendered size (CSS .gal): phones about 268 px tall; desktop a 2-up grid in 7 of 12 columns. */
export const GALLERY_SIZES = '(min-width: 1024px) 380px, 300px';
export const LEAD_SIZES = (wide) => (wide ? '(min-width: 1024px) 780px, 360px' : GALLERY_SIZES);
const SHOWN = 7; // desktop shows the lead + 6; "Show all N photos" opens the rest in place

function tile(t, i, n, m) {
  const wide = i === 0 && t.w / t.h > 1.2;
  const lead = i === 0;
  const load = lead ? 'fetchpriority="high" decoding="async"' : 'loading="lazy" decoding="async"';
  return `<li class="gal__i${wide ? ' gal__i--wide' : ''}${i >= SHOWN ? ' gal__i--more' : ''}" style="--ar:${t.w} / ${t.h}"${lead ? ' id="pdp-tile-1"' : ''} data-gal-i="${i}">
      <button class="gal__btn" type="button" data-zoom="${i}" aria-label="Photo ${i + 1} of ${n}: ${escapeHtml(t.alt)}. Open larger">
        <img class="gal__img" src="${t.src}" srcset="${t.srcset}" sizes="${lead ? LEAD_SIZES(wide) : GALLERY_SIZES}" width="${t.w}" height="${t.h}" alt="${escapeHtml(t.alt)}" ${load}${lead ? ' data-fly-src' : ''}>
      </button>
      ${lead && m.tag ? `<span class="gal__tag gal__tag--in" aria-hidden="true">${keep(m.tag)}</span>` : ''}
    </li>`;
}

export function render({ handle }) {
  const m = pdp(handle);
  const { x } = m;
  const n = m.gallery.length;
  const cat = m.cat;
  const add = addPayload(x);
  const share = `https://wa.me/?text=${encodeURIComponent(`${x.name} – Mishmash Naturals ${'https://www.mishmashnaturals.com'}/products/${handle}`)}`;
  return `<section class="pb" data-section="buy" aria-labelledby="pb-h">
  <div class="container pb__grid" data-fly-root>
    <div class="pb__head">
      <nav class="pb__crumb crumbs" aria-label="Breadcrumb"><ol class="crumbs__l" role="list">
        <li><a class="crumbs__a" ${linkAttrs('/')}>Home</a><span aria-hidden="true">/</span></li>
        <li><a class="crumbs__a" ${linkAttrs(categoryPath(cat.key))}>${escapeHtml(cat.label)}</a><span aria-hidden="true">/</span></li>
        <li class="pb__crumb-me"><span aria-current="page">${escapeHtml(m.short)}</span></li>
      </ol></nav>
      <h1 class="pb__h" id="pb-h">${escapeHtml(m.title)}</h1>
      <p class="pb__meta">
        ${m.rating ? `<a class="pb__rating t-rating" href="#reviews">${ratingHtml(m.rating).replace(`(${m.rating.count})`, `(${m.rating.count} reviews)`)}</a>` : ''}
        ${m.age ? `<span class="pb__age">${escapeHtml(brand.ageProduct)}</span>` : ''}
      </p>
    </div>

    <div class="pb__gal">
      <div class="gal" data-gal>
        <ul class="gal__track" role="list" aria-label="Photos of ${escapeHtml(x.name)}" data-gal-track tabindex="0">
          ${m.gallery.map((t, i) => tile(t, i, n, m)).join('\n          ')}
        </ul>
        ${m.tag ? `<span class="gal__tag gal__tag--out" aria-hidden="true">${keep(m.tag)}</span>` : ''}
        ${n > 1 ? `<p class="gal__count num" aria-hidden="true"><span data-gal-n>1</span> / ${n}</p>` : ''}
      </div>
      ${n > SHOWN ? `<button class="btn btn--ghost btn--sm gal__all" type="button" data-gal-all aria-expanded="false">Show all ${n} photos</button>` : ''}
    </div>

    <div class="pb__buy">
      <p class="pb__price"><span class="t-price pb__now" data-price>${formatPrice(x.price)}</span>${x.compare ? ` <s class="t-strike pb__was"><span class="visually-hidden">was </span>${formatPrice(x.compare)}</s>${x.off ? ` <span class="t-off pb__off">${x.off}% off</span>` : ''}` : ''}</p>
      <p class="pb__tax">Inclusive of all taxes · Free gift worth <span class="num">${formatPrice(gift.value)}</span> above <span class="num">${formatPrice(gift.threshold)}</span>*</p>
      ${m.inside ? `<p class="pb__inside"><span class="pb__inside-k">${m.isKit || m.cards.length > 1 ? 'What’s inside' : 'In the box'}</span> ${keep(m.inside)}</p>` : ''}
      ${m.pouchMode === 'name' ? `<a class="link pb__namelink" href="#into-pouch">Add their name to the pouch <span aria-hidden="true">↓</span></a>` : ''}
      <div class="pb__row">
        ${qtyStepper({ id: 'pb-qty', label: `Quantity of ${x.name}` })}
        <button class="btn btn--solid pb__add" type="button" data-add="${add}" data-qty-from="#pb-qty" data-track="pdp_add_to_bag">Add to bag · <span class="num">${formatPrice(x.price)}</span></button>
      </div>
      <button class="btn btn--ghost btn--block pb__now-btn" type="button" data-toast="Checkout is not part of this preview" data-track="pdp_buy_now">Buy now</button>
      ${policyLine('pb__policy')}
      <div class="pb__help">
        <a class="pb__call" href="${brand.contact.tel}" data-track="pdp_call"><span aria-hidden="true">${icon.phone()}</span>Questions? Call us · ${escapeHtml(brand.contact.hoursShort)}</a>
        <div class="pb__share" role="group" aria-label="Share this product">
          <button class="pb__sh" type="button" data-share-copy data-track="pdp_share_copy">Copy link</button>
          <a class="pb__sh" href="${share}" target="_blank" rel="noopener" data-track="pdp_share_whatsapp">WhatsApp<span class="ext" aria-hidden="true">↗</span><span class="visually-hidden"> (share on WhatsApp, opens a new tab)</span></a>
        </div>
      </div>

      <div class="pdel" id="delivery" data-delivery>
        <h2 class="pdel__h">Delivery</h2>
        <form class="pdel__form" data-track="pdp_pincode_check" data-pin novalidate onsubmit="return false">
          <label class="visually-hidden" for="pdel-pin">Pincode</label>
          <input class="pdel__in" id="pdel-pin" name="pincode" type="text" inputmode="numeric" autocomplete="postal-code" maxlength="6" pattern="[1-9][0-9]{5}" placeholder="6-digit pincode" required>
          <button class="btn btn--ghost btn--sm pdel__go" type="submit">Check</button>
        </form>
        <p class="pdel__out" data-pin-out aria-live="polite" hidden></p>
        <ul class="pdel__list" role="list">
          <li>${keep(policies.shipping.summary)}</li>
          <li>${keep(policies.shipping.lines[0])}</li>
          <li>${keep(policies.shipping.lines[1])}</li>
        </ul>
        <p class="pdel__ni">${needsInput('COD, payment methods and pincode serviceability')}</p>
      </div>
    </div>
  </div>
  ${buyBar(handle).replace('data-track="pdp_bar_add_to_bag"', 'data-track="pdp_bar_add_to_bag" data-qty-from="#pb-qty"')}

  <div class="sheet zoom" role="dialog" aria-modal="true" aria-label="Photos of ${escapeHtml(x.name)}" id="pdp-zoom" hidden data-zoom-sheet>
    <div class="sheet__scrim" data-dialog-close></div>
    <div class="zoom__panel">
      <div class="zoom__top">
        <p class="zoom__n num" aria-live="polite"><span data-zoom-n>1</span> / ${n}</p>
        <button class="icon-btn zoom__x" type="button" data-dialog-close aria-label="Close photos">${icon.close()}</button>
      </div>
      <ul class="zoom__track" role="list" data-zoom-track>
        ${m.gallery.map((t, i) => `<li class="zoom__i"><img src="${t.zoom}" width="${t.w}" height="${t.h}" alt="${escapeHtml(t.alt)}" loading="lazy" decoding="async"></li>`).join('\n        ')}
      </ul>
      ${n > 1 ? `<div class="zoom__nav"><button class="icon-btn zoom__b" type="button" data-zoom-step="-1" aria-label="Previous photo">←</button><button class="icon-btn zoom__b" type="button" data-zoom-step="1" aria-label="Next photo">→</button></div>` : ''}
    </div>
  </div>
</section>`;
}

export function mount(el) {
  const track = el.querySelector('[data-gal-track]');
  const out = el.querySelector('[data-gal-n]');
  const tiles = [...el.querySelectorAll('[data-gal-i]')];
  // counter: the tile most in view (phones); writes only when it changes
  if (out && 'IntersectionObserver' in window) {
    let cur = 1;
    const vis = new Map();
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => vis.set(e.target, e.intersectionRatio));
      let best = null, r = 0;
      vis.forEach((v, t) => { if (v > r + 0.01) { r = v; best = t; } });
      const i = best ? Number(best.dataset.galI) + 1 : cur;
      if (i !== cur) { cur = i; out.textContent = i; }
    }, { root: track, threshold: [0.5, 0.75, 1] });
    tiles.forEach((t) => io.observe(t));
  }
  // desktop: the rest of the photos, in place
  const allBtn = el.querySelector('[data-gal-all]');
  allBtn?.addEventListener('click', () => { el.querySelector('[data-gal]').classList.add('is-all'); allBtn.hidden = true; allBtn.setAttribute('aria-expanded', 'true'); });

  // zoom: a full-screen sheet with the same photos, larger, opened at the tapped one (a lazy chunk, ./zoom.js)
  const sheet = el.querySelector('[data-zoom-sheet]');
  el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-zoom]');
    if (b) import('./zoom.js').then((m) => m.openZoom(sheet, b));
  });

  // share: copy the link (the live product page: the preview is a concept)
  el.querySelector('[data-share-copy]')?.addEventListener('click', async () => {
    const url = `${location.origin}${location.pathname}`;
    try { await navigator.clipboard.writeText(url); toast('Link copied'); } catch { toast(url); }
  });

  // delivery: the policy for any valid PIN (serviceability by pincode: client, A-19); the PIN is the only value tracked
  const form = el.querySelector('.pdel__form');
  const pinOut = el.querySelector('[data-pin-out]');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = form.pincode.value.trim();
    const ok = /^[1-9][0-9]{5}$/.test(v);
    form.pincode.setAttribute('aria-invalid', String(!ok));
    pinOut.hidden = false;
    pinOut.textContent = ok
      ? `${v}: usually dispatched in 1–2 business days · most orders are delivered in 5–7 working days (up to 10 days for remote locations) · free shipping`
      : 'Please enter a 6-digit pincode.';
  });

  // the phone bar: once the main Add to bag has scrolled above the viewport (never at load, never over the price)
  const bar = el.querySelector('[data-sbar]');
  mountBar(bar, el.querySelector('.pb__add'));

  // the stepper's quantity in every Add label (fix round 1, C4): "Add 3 to bag · ₹5,994"; the bar's price "₹1,998 × 3".
  // Writes only when the quantity changes.
  const price = (() => { try { return JSON.parse(el.querySelector('.pb__add').dataset.add).price; } catch { return 0; } })();
  const priced = [...document.querySelectorAll('[data-qty-from="#pb-qty"]')].filter((b) => !b.closest('[data-sbar]'));
  const barBtn = bar?.querySelector('[data-add]');
  const barPrice = bar?.querySelector('.sbar__price');
  let q0 = 1;
  el.addEventListener('qty:change', (e) => {
    const q = e.detail?.qty || 1;
    if (q === q0) return;
    q0 = q;
    const label = q > 1 ? `Add ${q} to bag` : 'Add to bag';
    priced.forEach((b) => { b.innerHTML = `${label} · <span class="num">${formatPrice(price * q)}</span>`; });
    if (barBtn) barBtn.textContent = label;
    if (barPrice) barPrice.textContent = q > 1 ? `${formatPrice(price)} × ${q}` : formatPrice(price);
  });
}
