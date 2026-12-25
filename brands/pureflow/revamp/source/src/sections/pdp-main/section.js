// Shopify port: sections/main-product.liquid (blocks: breadcrumb, gallery, title, review count, price, variant picker,
// purchase options (selling plans), quantity, buy button, policy line, delivery, help, share).
// Product 1–2 + 12 (DESIGN-DIRECTION §5 Product rows 1, 2, 12; CRO-SPEC P1–P12, P19, §5 first phone screen).
//
// First phone screen (390 × 844): breadcrumb · gallery (200–280 px, dots) · title · "5012 reviews" · price with the
// compare-at struck · per-strip readout · colour · 4 pack tiles (pack, price, per strip) · One-time / Subscribe (inside
// the picker, never a second button) · quantity + ONE solid "Add to bag · ₹749" · the policy line. Everything is final
// at first paint (prerendered into products/pureflow-nasal-strips/index.html by vite.config.js); nothing on the buying
// path animates (§3 "The buying path never waits").
// §4.7 Pack readout: a choice writes the price, per-strip readout and button in the same frame, then a 200 ms tide
// underline sweeps under the readout. Colour swaps the gallery with crossfade() (300 ms): Black on --flow, Transparent on
// --wall. Pack tiles press at scale(.97). Reduced motion: values only.
// Facts: names, options, prices and compare-at from source/products.json; review count verbatim
// (content/products__pureflow-nasal-strips.md); no star average (client to confirm). Subscription prices are computed
// (15 % off the listed price: "Subscribe and Save Extra 15%"), labelled, with the cancel terms verbatim
// (content/policies__refund-policy.md). Per-strip prices are computed (price ÷ strips) and labelled with the pack.
// Gallery: 16:10 crops of the brand's photos (scripts/pdp-crops.mjs) that leave out every baked hold-time or benefit
// claim; images whose claims cannot be cropped out are not used (list in scripts/pdp-crops.mjs and the build report).
import { escapeHtml, formatPrice, getProduct, img, linkAttrs, lqipStyle } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';
import { cardData, formatUnit, packCount } from '../../lib/catalogue.js';
import { trustStrip, policyLine, whatsappLink, nowrapRanges } from '../../lib/shell.js';

export const HANDLE = 'pureflow-nasal-strips';
const P = getProduct(HANDLE);
const C = cardData(HANDLE);
const COLORS = P.options[0].values; // ["Black", "Transparent"]
const SIZES = P.options[1].values; // ["10 Strips", "20 Strips", "30 Strips", "3 Month Supply (90 Strips)"]
const SUB_RATE = brand.subscription.rate; // 0.15
const THUMB = { Black: 'pureflow-nasal-strips-10-card-w640.webp', Transparent: 'pureflow-nasal-strips-14-card-w640.webp' };

/* Gallery per colour (DESIGN-DIRECTION §5 Product row 2). `surface`: the tile's backdrop, matched to the photo's own. */
const T = (stem, w, h, surface, alt) => ({ stem, w, h, surface, alt });
const RENDER = T('pureflow-nasal-strips-19-gal', 1104, 690, 'lab', 'The PureFlow Pro strip drawn apart in its layers: the black non-woven top fabric, the support layer with its spring, and the adhesive layer');
export const GALLERY = {
  Black: [
    T('pureflow-nasal-strips-10-lead', 809, 455, 'flow', 'PureFlow Pro Nasal Strips pouch, Black, with the line Perform | Breathe | Recover'),
    // Desktop shows tiles 2–5 as a 2 × 2 under the large tile 1 (KK-style gallery), in this order.
    T('pureflow-nasal-strips-16-gal', 640, 400, 'wall', 'An athlete wearing a black PureFlow Pro strip'),
    T('pureflow-nasal-strips-3-gal', 684, 428, 'wall', 'A man in sunglasses wearing a black PureFlow Pro strip outdoors'),
    T('pureflow-nasal-strips-18-gal', 1000, 625, 'flow', 'The PureFlow Pro strip, black, printed PURE and FLOW'),
    T('pureflow-nasal-strips-4-gal', 720, 450, 'wall', 'A man in a cap wearing a black PureFlow Pro strip, eyes closed'),
    RENDER,
  ],
  Transparent: [
    T('pureflow-nasal-strips-14-gal', 920, 575, 'wall', 'PureFlow Pro Nasal Strips pouch, Transparent, with the line Perform | Breathe | Recover'),
    RENDER,
  ],
};
export const TILE1 = GALLERY.Black[0];
export const TILE_SIZES = '(min-width: 768px) 50vw, 100vw';
const SMALL_SIZES = '(min-width: 768px) 25vw, 100vw'; // desktop 2 × 2 tiles
/* Tile 1 shows the pouch's full width above its badge row (owner decision 4): one 16:9 cut for both widths, the pouch
   top 10 % below the tile top, the crop line just under "PREMIUM NOSE STRIPS" faded into the tile's flow surface
   (scripts/pdp-crops.mjs, section.css). The phone file is the same cut at 640 w. */
export const TILE1_PHONE = 'pureflow-nasal-strips-10-lead-m-w640.webp';
const srcset = (t) => `${img(`${t.stem}-w640.webp`)} 640w, ${img(`${t.stem}.webp`)} ${t.w}w`;

/* ---------- Pricing (computed, never quoted): one place for the buy block and the sticky bar ---------- */
export const shortPack = (size) => `${packCount(size)} strips`;
/** The quote for a choice: unit price (15 % off when subscribed, to the paisa), total, per strip, strike, bag payload. */
export function quote({ color = COLORS[0], size = SIZES[0], sub = false, qty = 1 } = {}) {
  const v = P.variants.find((x) => x.title === `${color} / ${size}`) || P.variants[0];
  const n = packCount(size);
  const unit = sub ? Math.round(v.price * (1 - SUB_RATE) * 100) / 100 : v.price;
  const total = Math.round(unit * qty * 100) / 100;
  return {
    v, n, unit, total, qty, sub, color, size,
    per: unit / n,
    compare: v.compare_at_price && v.compare_at_price > unit ? v.compare_at_price : null, // strike only where higher
    perText: `per strip · ${n}-pack${sub ? ', subscribed' : ''}`,
    payload: { handle: HANDLE, title: P.title, price: unit, size: v.title, img: THUMB[color], qty, ...(sub ? { sub: true } : {}) },
  };
}
const subPrice = (price) => Math.round(price * (1 - SUB_RATE) * 100) / 100;
/** The Add button's accessible name starts with its visible text ("Add to bag · ₹749"), then the choice. */
const addLabel = (q) => `Add to bag · ${formatPrice(q.total)}, ${q.color}, ${shortPack(q.size)}${q.sub ? ', subscribe and save 15%' : ''}, quantity ${q.qty}`;
/* The live choice (written by mount's paint on every change), so the sticky bar can be drawn from the current form
   state even when a pack or colour was tapped before the app started (pages/product.js). */
let live = null;
export const current = () => live || quote();

/* ---------- Markup ---------- */
function tile(t, i, color) {
  const eager = i === 0 && color === 'Black';
  const sizes = i === 0 ? TILE_SIZES : SMALL_SIZES;
  const im = `<img ${eager ? `src="${img(`${t.stem}-w640.webp`)}" srcset="${srcset(t)}"` : `data-src="${img(`${t.stem}-w640.webp`)}" data-srcset="${srcset(t)}"`} sizes="${sizes}" width="${t.w}" height="${t.h}" alt="${escapeHtml(t.alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
  return `<li class="gal__tile gal__tile--${t.surface}${i === 0 ? ' gal__tile--lead' : ''}" data-i="${i}"${eager ? '' : lqipStyle(`${t.stem}-w640.webp`)}>
    <button class="gal__zoom" type="button" data-zoom="${i}" aria-label="Zoom image ${i + 1} of ${GALLERY[color].length}: ${escapeHtml(t.alt)}">
      ${eager ? `<picture><source media="(max-width: 767px)" srcset="${img(TILE1_PHONE)}" width="640" height="360">${im}</picture>` : im}
    </button>
  </li>`;
}
const gallery = (color, hidden = false) => `
  <div class="gal__set" data-set="${color}"${hidden ? ' hidden' : ''}>
    <ul class="gal__track" role="list" aria-label="${color} pack photos" tabindex="0">${GALLERY[color].map((t, i) => tile(t, i, color)).join('')}</ul>
    <div class="gal__dots" aria-hidden="true">${GALLERY[color].map((_, i) => `<span class="gal__dot${i ? '' : ' is-on'}"></span>`).join('')}</div>
  </div>`;

const radio = (name, value, label, checked, extra = '') =>
  `<input class="opt__in visually-hidden" type="radio" name="${name}" id="pdp-${name}-${escapeHtml(value).replace(/\W+/g, '-')}" value="${escapeHtml(value)}"${checked ? ' checked' : ''}${extra}><label class="opt__tile" for="pdp-${name}-${escapeHtml(value).replace(/\W+/g, '-')}">${label}</label>`;

export function render() {
  const q = quote();
  const shop = linkAttrs('/collections/frontpage');
  return `
<section class="pdp" data-section="pdp-main" aria-labelledby="pdp-h">
  <div class="container pdp__in">
    <nav class="pdp__crumb" aria-label="Breadcrumb">
      <ol role="list"><li><a ${shop}>Shop all</a></li><li><a ${shop.replace(/href="([^"]*)"/, 'href="$1#grid"')}>Nasal Strips</a></li><li aria-current="page">Pro</li></ol>
    </nav>

    <div class="pdp__gallery gal" data-gallery data-color="Black">
      ${gallery('Black')}${gallery('Transparent', true)}
    </div>

    <div class="pdp__buy" data-buy>
      <h1 class="pdp__title" id="pdp-h">${escapeHtml(P.title)}</h1>
      <p class="pdp__tag">Designed for sleep, workouts and everyday breathing support</p>
      <p class="pdp__rev"><a class="t-readout" href="#reviews">${C.reviews} reviews</a></p>
      <div class="pdp__price" aria-live="polite">
        <p class="pdp__now"><span class="t-price pdp__amt" data-o="price">${formatPrice(q.unit)}</span> <s class="t-strike" data-o="strike"><span class="visually-hidden">was </span><span data-o="compare">${formatPrice(q.compare)}</span></s></p>
        <p class="pdp__per" data-o="per-wrap"><span class="t-mono" data-o="per">${formatUnit(q.per)}</span> <span data-o="per-text">${q.perText}</span></p>
      </div>

      <form class="pdp__form" data-form data-rate="${SUB_RATE}" action="#" onsubmit="return false" novalidate>
        <fieldset class="opt opt--color">
          <legend class="visually-hidden">Colour</legend>
          <p class="opt__lg" aria-hidden="true">Colour</p>
          <div class="opt__row">${COLORS.map((c, i) => radio('color', c, `<span class="opt__sw opt__sw--${c.toLowerCase()}" aria-hidden="true"></span>${c}`, i === 0)).join('')}</div>
        </fieldset>
        <fieldset class="opt opt--pack">
          <legend class="visually-hidden">Pack</legend>
          <div class="opt__packs">${SIZES.map((s, i) => {
            const v = P.variants.find((x) => x.title === `${COLORS[0]} / ${s}`);
            const n = packCount(s);
            // Prices per colour on the tile ([listed, compare-at]), so the inline head script can write the price row,
            // per strip and button in the same frame as a tap made before the app has started (CRO ★19, fix round 2).
            const pp = Object.fromEntries(COLORS.map((c) => { const x = P.variants.find((y) => y.title === `${c} / ${s}`) || v; return [c, [x.price, x.compare_at_price || 0]]; }));
            return radio('size', s, `<span class="opt__n">${n} strips${s !== `${n} Strips` ? `<span class="visually-hidden"> (${escapeHtml(s)})</span>` : ''}</span><span class="opt__p t-mono" data-pack-price="${escapeHtml(s)}">${formatPrice(v.price)}</span><span class="opt__u t-mono"><span data-pack-per="${escapeHtml(s)}">${formatUnit(v.price / n)}</span><span class="visually-hidden"> per strip</span></span>`, i === 0, `${v.available ? '' : ' disabled'} data-n="${n}" data-pp="${escapeHtml(JSON.stringify(pp))}"`);
          }).join('')}</div>
        </fieldset>
        <fieldset class="opt opt--buy">
          <legend class="visually-hidden">Purchase type</legend>
          <div class="opt__row opt__row--2">
            ${radio('plan', 'once', `<span class="opt__k">One-time</span><span class="opt__p t-mono" data-plan-price="once">${formatPrice(q.v.price)}</span>`, true)}
            ${radio('plan', 'sub', `<span class="opt__k">Subscribe</span><span class="opt__p"><span class="t-mono" data-plan-price="sub">${formatPrice(subPrice(q.v.price))}</span> · save 15%</span>`, false)}
          </div>
        </fieldset>
        <div class="pdp__act">
          <span class="qty qty--lg" role="group" aria-label="Quantity">
            <button class="qty__b" type="button" data-step="-1" aria-label="One less" disabled>−</button>
            <span class="qty__n" data-o="qty" aria-live="polite">1</span>
            <button class="qty__b" type="button" data-step="1" aria-label="One more">+</button>
          </span>
          <button class="btn btn--solid pdp__add" type="submit" data-add="${escapeHtml(JSON.stringify(q.payload))}" data-track="pdp_add_to_bag" aria-label="${escapeHtml(addLabel(q))}">Add to bag · <span class="t-mono" data-o="btn">${formatPrice(q.total)}</span></button>
        </div>
      </form>
      ${policyLine('pdp__policy')}
      <p class="pdp__subterms" data-o="terms" hidden>${escapeHtml(brand.subscription.label)} · ${escapeHtml(brand.subscription.termsVerbatim)}, on WhatsApp.</p>

      <div class="pdp__more">
        <button class="link-arrow pdp__buynow" type="button" data-buy-now data-track="pdp_buy_now">Buy now</button>
        ${trustStrip({ cls: 'pdp__trust' })}
        <form class="pin" data-pin data-track="pdp_pincode_check" onsubmit="return false" novalidate>
          <label class="pin__l" for="pdp-pin">Delivery to your pincode</label>
          <div class="pin__row">
            <input class="pin__in" id="pdp-pin" name="pin" type="text" inputmode="numeric" autocomplete="postal-code" pattern="[1-9][0-9]{5}" maxlength="6" placeholder="6-digit pincode" aria-describedby="pdp-pin-out">
            <button class="btn btn--ghost pin__go" type="submit">Check</button>
          </div>
          <p class="pin__out" id="pdp-pin-out" data-pin-out aria-live="polite"></p>
        </form>
        <p class="pdp__help">${whatsappLink({ track: 'pdp_whatsapp', label: `Questions? WhatsApp ${brand.contact.whatsapp}`, msg: 'Hi PureFlow, I have a question about the Pro Nasal Strips' })}<span class="t-small"> · ${escapeHtml(brand.contact.whatsappNote)}</span></p>
        <p class="pdp__share"><button class="link-arrow" type="button" data-share data-track="pdp_share">Share this product</button></p>
      </div>
    </div>
  </div>
</section>`;
}

/* ---------- Behaviour ---------- */
export function mount(el) {
  const form = el.querySelector('[data-form]');
  const add = el.querySelector('.pdp__add');
  const gal = el.querySelector('[data-gallery]');
  const out = Object.fromEntries([...el.querySelectorAll('[data-o]')].map((n) => [n.dataset.o, n]));
  const packPrice = [...el.querySelectorAll('[data-pack-price]')];
  const packPer = [...el.querySelectorAll('[data-pack-per]')];
  const planPrice = Object.fromEntries([...el.querySelectorAll('[data-plan-price]')].map((n) => [n.dataset.planPrice, n]));
  const qtyBtns = el.querySelectorAll('[data-step]');
  // A quantity stepped before the app started was written on screen by the inline head script: start from it.
  let qty = Math.max(1, Math.min(5, parseInt(out.qty.textContent, 10) || 1));
  let last = '';
  const state = () => {
    const f = new FormData(form);
    return { color: f.get('color'), size: f.get('size'), sub: f.get('plan') === 'sub', qty };
  };
  const set = (node, text) => { if (node && node.textContent !== text) node.textContent = text; };

  /** Write every value in the same frame (§4.7); then the 200 ms underline confirms the change. */
  const paint = (tick = true) => {
    const s = state();
    const q = quote(s);
    const key = JSON.stringify(q.payload);
    if (key === last) return;
    last = key;
    set(out.price, formatPrice(q.unit));
    out.strike.hidden = !q.compare;
    if (q.compare) set(out.compare, formatPrice(q.compare));
    set(out.per, formatUnit(q.per));
    set(out['per-text'], q.perText);
    set(out.btn, formatPrice(q.total));
    set(out.qty, String(qty));
    out.terms.hidden = !s.sub;
    // Pack tiles show the listed (one-time) price and per strip for the chosen colour; the subscription price is in the
    // plan tile, the price row and the button (all Pro packs cost the same in both colours today).
    packPrice.forEach((n) => { const v = quote({ ...s, sub: false, size: n.dataset.packPrice, qty: 1 }); set(n, formatPrice(v.unit)); });
    packPer.forEach((n) => { const v = quote({ ...s, sub: false, size: n.dataset.packPer, qty: 1 }); set(n, formatUnit(v.per)); });
    set(planPrice.once, formatPrice(q.v.price));
    set(planPrice.sub, formatPrice(subPrice(q.v.price)));
    live = q;
    add.dataset.add = key;
    add.setAttribute('aria-label', addLabel(q));
    qtyBtns[0].disabled = qty <= 1;
    qtyBtns[1].disabled = qty >= 5;
    if (tick) { out['per-wrap'].classList.remove('is-tick'); requestAnimationFrame(() => out['per-wrap'].classList.add('is-tick')); }
    el.dispatchEvent(new CustomEvent('pdp:change', { bubbles: true, detail: q }));
  };

  form.addEventListener('change', (e) => {
    if (e.target.name === 'color') swapGallery(e.target.value);
    paint();
  });
  qtyBtns.forEach((b) => b.addEventListener('click', () => { qty = Math.max(1, Math.min(5, qty + Number(b.dataset.step))); paint(); }));
  // The button is the form's submit: Enter on a focused option adds too. The global [data-add] handler (lib/ui.js) adds.
  form.addEventListener('submit', (e) => e.preventDefault());
  paint(false);
  // A colour tapped before the app started (native radios keep their state) still swaps the gallery.
  queueMicrotask(() => { const c = new FormData(form).get('color'); if (c !== gal.dataset.color) swapGallery(c); });

  el.querySelector('[data-buy-now]')?.addEventListener('click', () => import('../../lib/ui.js').then((m) => m.toast('Checkout is not part of this preview')));

  /* Pincode: answers with the policy text (no pincode service in source/). lib/track.js sends pdp_pincode_check with the
     PIN on a valid submit only. */
  const pin = el.querySelector('[data-pin]');
  pin?.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = pin.pin.value.trim();
    const o = pin.querySelector('[data-pin-out]');
    if (!/^[1-9]\d{5}$/.test(v)) { o.textContent = 'Enter a 6-digit pincode.'; return; }
    // No pincode service in source/: say so, then the policy (content/policies__shipping-policy.md).
    o.innerHTML = `${nowrapRanges(escapeHtml(`Our delivery policy (no pincode check in this preview): Delivered in 2–10 business days, depending on location · Processed in 1–2 business days · ${brand.shippingNote}`))} · COD ${brand.cod}`;
  });
  el.querySelector('[data-share]')?.addEventListener('click', async () => {
    const url = location.href.split('#')[0];
    try {
      if (navigator.share) await navigator.share({ title: P.title, url });
      else { await navigator.clipboard.writeText(url); (await import('../../lib/ui.js')).toast('Link copied'); }
    } catch {}
  });

  /* Gallery: tiles 2+ carry data-src until the page has loaded (or the visitor touches the gallery), so they never share
     the phone's first bytes with tile 1, the LCP image. Before that their LQIP shows. */
  const hydrate = () => gal.querySelectorAll('img[data-src]').forEach((i) => { i.srcset = i.dataset.srcset; i.src = i.dataset.src; i.removeAttribute('data-src'); i.removeAttribute('data-srcset'); });
  const later = () => ('requestIdleCallback' in window ? requestIdleCallback(hydrate, { timeout: 2500 }) : setTimeout(hydrate, 1200));
  if (document.readyState === 'complete') later(); else addEventListener('load', later, { once: true });
  ['pointerdown', 'focusin', 'scroll'].forEach((ev) => gal.addEventListener(ev, hydrate, { once: true, passive: true, capture: true }));
  /* Dots follow the swipe (written on change only); thumbs scroll the track; a tap zooms. */
  const sets = [...gal.querySelectorAll('[data-set]')];
  sets.forEach((set) => {
    const track = set.querySelector('.gal__track');
    const dots = [...set.querySelectorAll('.gal__dot')];
    let on = 0;
    const show = (i) => {
      if (i === on) return;
      dots[on]?.classList.remove('is-on');
      on = i;
      dots[on]?.classList.add('is-on');
    };
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) show(Number(e.target.dataset.i)); }), { root: track, threshold: 0.6 });
      track.querySelectorAll('.gal__tile').forEach((t) => io.observe(t));
    }
    track.addEventListener('click', (e) => {
      const z = e.target.closest('[data-zoom]');
      if (z) import('./zoom.js').then((m) => m.open(GALLERY[set.dataset.set], Number(z.dataset.zoom), z));
    });
  });

  function swapGallery(color) {
    if (gal.dataset.color === color) return;
    const apply = () => {
      gal.dataset.color = color;
      sets.forEach((s) => { s.hidden = s.dataset.set !== color; });
    };
    import('../../lib/motion.js').then(({ crossfade }) => crossfade(gal, apply, { duration: 0.3 }));
  }
}
