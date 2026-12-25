// Shopify port: sections/main-product.liquid (+ snippets/product-gallery.liquid, snippets/variant-pills.liquid,
// snippets/delivery-block.liquid, snippets/sticky-atc.liquid). Variant pills map to product.options_with_values; the pack
// photo to variant.featured_media; the pincode check to a serviceability metaobject once the client supplies it.
// Product §5 row 1 + row 10 (CRO-SPEC P1–P12, P18; first phone screen §5; add-ons: dose near the button, per-litre and
// per-load price).
// - Breadcrumb Clothing Care / Fragrance Liquid Laundry Detergent.
// - Gallery: slide 1 is ALWAYS the selected pack's own photo (lib/pdp.js variants(); every photo opened and its label
//   read); slides 2–5 the other pack shots in ladder order (2L refill, 3L can, 5L can of the selected fragrance, 2 L × 2
//   refills; lib/pdp.js packSlides), then four brand panels (benefits, 47% more washes, how to bathe, key ingredients).
//   Slides 2+ get their photo after the first paint (or the first touch of the gallery), so they never compete
//   with the first photo. Phones: native swipe with dots, ≈ 290 px; desktop: thumbnails + hover zoom; tap/click zooms.
//   Only the visible slide's zoom button is in the tab order.
//   The flat-ground trick: the slide ground is the photo's sampled ground, the pack is contained, the edge vanishes.
// - Buy block: H1, fragrance · pack subline, "★ 4.8 · 438 reviews*" (verbatim; * = pooled-review line in #reviews),
//   price · MRP · % off · inclusive of all taxes, quantity, ₹/load · loads at 40 ml · ₹/L (computed), fragrance pills
//   (label-foot swatch), pack pills (price + ₹/L each). A pack the fragrance lacks is greyed BEFORE the tap and says
//   "Cypress only"; tapping it switches the fragrance (never a dead end). A fragrance without the current pack moves to
//   the nearest pack it has. "Add to bag · ₹199" (solid) + "Buy now" (tonal) + the policy line, all inside 844 px.
// - Delivery block: dispatch, fee, replacement rule, COD, pincode field (serviceability is a client question), payment
//   marks as on the live footer, the help line.
// - Sticky phone bar from the moment the buy row leaves the screen: "Add Rosewood 1 L · ₹199" + "Buy now".
// Motion (same on every screen size): the gallery's label-wave foot rises to rest once after first paint (maskWipe,
// 1100 ms, --ease-wave, decorative); a pill change crossfades the pack photo (240 ms). Nothing moves at rest. The H1,
// price and buttons never animate. Reduced motion: the wave sits at rest, photos swap at once.
import { escapeHtml, formatPrice, img, srcset, route, ROOT, linkAttrs } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';
import { ROOM_MENU } from '../../lib/curation.js';
import { policyLine } from '../../lib/components/trust.js';
import { waveSvg } from '../../lib/wave.js';
import { HANDLE, TITLE, FRAGS, PACKS, REFILLS, DEFAULT, variants, findVariant, RATING, DOSE, unitLine, clipStyle, packSlides } from '../../lib/pdp.js';
import { mountBar } from '../../lib/sticky-bar.js';
import { maskWipe, crossfade, prefersReduced, afterFirstPaint } from '../../lib/motion.js';
import { toast, noteViewed, MAX_QTY } from '../../lib/ui.js';

const REFILL_F = 'Brazilian Rosewood'; // the fragrance whose refills are in stock (products.json)

// Gallery sizes: phones show the pack contained in a ≈ 290 px tall slide (≈ 250 px wide); desktop the 7-column stage.
export const SIZES = '(max-width: 767px) 260px, (max-width: 1279px) 46vw, 620px';

/** Neutral brand panels after the pack photo (fragrance-detergents-4, 5, 7, 8; opened and read). None shows a pack
 *  other than the 1 L bottle as part of the brand's own diagram, and none is a pack shot. Ground: white (their body). */
const PANELS = [
  { file: 'fragrance-detergents-4.webp', w: 1125, h: 1300, alt: 'Benefits panel: effectively removes stains, safe for sensitive skin, makes clothes last longer, good for baby clothes' },
  { file: 'fragrance-detergents-5.webp', w: 1080, h: 1080, alt: '47% more washes panel: ordinary detergent 60ml a load, 17 washes a litre; Born Good 40ml a load, 25 washes a litre' },
  { file: 'fragrance-detergents-7.webp', w: 1125, h: 1300, alt: 'How to bathe your clothes panel: machine wash and hand wash doses' },
  { file: 'fragrance-detergents-8.webp', w: 1125, h: 1300, alt: 'Key ingredients panel: citric acid from citrus fruits, glycerine from vegetable oil, C-18 palmitic surfactant from palm oil' },
];

const packAlt = (v) => `${TITLE}, ${v.f}, ${v.k}`;
const shortF = (f) => FRAGS.find((x) => x.name === f)?.short || f;
const shortK = (k) => [...PACKS, ...REFILLS].find((x) => x.name === k)?.short || k;
const payload = (v) => escapeHtml(JSON.stringify({ handle: HANDLE, title: TITLE, price: v.price, size: v.label, img: v.img?.file || null, qty: 1 }));

/** The LCP: the default pack photo, preloaded with the same srcset / sizes as its <img> (pages/product.js head()). */
export function leadPhoto() {
  const v = findVariant(variants(), DEFAULT.f, DEFAULT.k);
  return { ...v.img, price: v.price };
}

function slideImg(im, { eager = false, alt = '', badge = false, pack = false, kind = '' } = {}) {
  const src = img(im.file.replace(/\.webp$/, '-480.webp'));
  // slide 1 loads at once (the LCP); the rest carry their sources in data-* until mount() hands them over
  const load = eager ? `src="${src}" srcset="${srcset(im.file, im.w)}" sizes="${SIZES}" fetchpriority="high"` : `data-src="${src}" data-srcset="${srcset(im.file, im.w)}" sizes="${SIZES}" loading="lazy"`;
  return `<img class="pg__img${badge ? ' pg__img--badge' : ''}"${clipStyle(im)} ${load} width="${im.w}" height="${im.h}" alt="${escapeHtml(alt)}" decoding="async" data-file="${im.file}"${pack ? ' data-pack-img' : ''}${kind ? ` data-slide-img="${escapeHtml(kind)}"` : ''}>`;
}

function gallery(v0, list) {
  const slides = [
    { im: v0.img, alt: packAlt(v0), ground: v0.img.ground, badge: v0.img.badge, pack: true },
    ...packSlides(list, v0.f).map((v) => ({ im: v.img, alt: packAlt(v), ground: v.img.ground, badge: v.img.badge, kind: v.k })),
    ...PANELS.map((p) => ({ im: { file: p.file, w: p.w, h: p.h }, alt: p.alt, ground: '#ffffff', badge: false })),
  ];
  const n = slides.length;
  return `<div class="pg" data-pg>
    <div class="pg__stage">
      <ul class="pg__track" role="list" data-pg-track tabindex="0" aria-label="Product photos, ${n} in all: swipe or use the thumbnails">
        ${slides.map((s, i) => `<li class="pg__slide" data-slide="${i}" style="--ground:${s.ground}"${i === 0 ? ' data-pack-slide' : ''}>
          <button class="pg__zoom" type="button" data-zoom="${i}" aria-label="Zoom photo ${i + 1} of ${n}"${i ? ' tabindex="-1"' : ''}>${slideImg(s.im, { eager: i === 0, alt: s.alt, badge: s.badge, pack: s.pack, kind: s.kind })}</button>
        </li>`).join('')}
      </ul>
      <p class="pg__dots" aria-hidden="true">${slides.map((_, i) => `<span class="pg__dot${i === 0 ? ' is-on' : ''}"></span>`).join('')}</p>
      <div class="pg__foot wipe" aria-hidden="true" data-pg-foot><div class="wipe__in">${waveSvg({ cls: 'pg__wave', fill: 'var(--paper)', band: 'var(--metal)', strokeWidth: 4 })}</div></div>
    </div>
    <div class="pg__thumbs" role="group" aria-label="Choose a photo (arrow keys move between photos)">
      ${slides.map((s, i) => `<button class="pg__thumb" type="button" data-thumb="${i}" aria-label="Show photo ${i + 1} of ${n}" aria-pressed="${i === 0}"${i ? ' tabindex="-1"' : ''} style="--ground:${s.ground}"><img${s.badge ? ' class="pg__img--badge"' : ''}${clipStyle(s.im)} src="${img(s.im.file.replace(/\.webp$/, '-480.webp'))}" width="${s.im.w}" height="${s.im.h}" alt="" loading="lazy" decoding="async"${s.pack ? ' data-pack-thumb' : ''}${s.kind ? ` data-thumb-img="${escapeHtml(s.kind)}"` : ''}></button>`).join('')}
    </div>
  </div>`;
}

function fragPills(list, v0) {
  return FRAGS.map((f) => {
    const on = f.name === v0.f;
    const n = list.filter((v) => v.f === f.name && !v.refill).length;
    // scoped to the pack pills on this page (the feed lists more packs for both fragrances, e.g. refills and combos)
    return `<button class="pill pill--frag" type="button" data-frag="${escapeHtml(f.name)}" aria-pressed="${on}" data-track="pdp_fragrance" data-track-value="${escapeHtml(f.name)}" aria-label="${escapeHtml(`${f.name} fragrance: ${n} of the ${PACKS.length} pack sizes shown here`)}">
      <span class="pill__dot" style="--foot:${f.foot}" aria-hidden="true"></span>${escapeHtml(f.name)}</button>`;
  }).join('');
}

/** The selected fragrance's own packs first (ladder order), then the packs only the other fragrance has. */
export const packOrder = (list, f) => [...PACKS.filter((k) => findVariant(list, f, k.name)), ...PACKS.filter((k) => !findVariant(list, f, k.name))];
const pillSub = (v, other, money = formatPrice) => (v
  ? `${money(v.price)} · <span class="t-mono">${money(v.perL)}/L</span>`
  : `${escapeHtml(shortF(other.f))} only`);

function packPills(list, v0) {
  return packOrder(list, v0.f).map((k) => {
    const v = findVariant(list, v0.f, k.name);
    const other = v ? null : list.find((x) => x.k === k.name);
    if (!v && !other) return '';
    const on = !!v && k.name === v0.k;
    const sub = pillSub(v, other);
    const label = v ? `${k.name}, ${formatPrice(v.price)}, ${formatPrice(v.perL)} a litre (computed)` : `${k.name}: ${other.f} only. Switches the fragrance.`;
    return `<button class="pill pill--pack${v ? '' : ' is-other'}" type="button" data-pack="${escapeHtml(k.name)}" aria-pressed="${on}" data-track="pdp_pack" data-track-value="${escapeHtml(k.name)}" aria-label="${escapeHtml(label)}">
      <span class="pill__k">${escapeHtml(k.name)}</span><span class="pill__v" data-pill-v>${sub}</span></button>`;
  }).join('');
}

/** Rosewood's refills: one line under the pack pills while Rosewood is selected (each a button that selects it). */
const refillBtn = (v, on) => `<button class="pb__rf" type="button" data-refill="${escapeHtml(v.k)}" aria-pressed="${on}" data-track="pdp_refill" data-track-value="${escapeHtml(v.k)}" aria-label="${escapeHtml(`${REFILL_F} ${v.k}, ${formatPrice(v.price)}`)}">${escapeHtml(v.k)} <b>${formatPrice(v.price)}</b></button>`;
function refillLine(list, v0) {
  const rs = REFILLS.map((k) => findVariant(list, REFILL_F, k.name)).filter(Boolean);
  if (!rs.length) return '';
  return `<p class="pb__refills" data-refills${v0.f === REFILL_F ? '' : ' hidden'}><span class="pb__rf-l">Rosewood refills:</span> ${rs.map((v) => refillBtn(v, v === v0)).join('<span class="pb__rf-dot" aria-hidden="true"> · </span>')}</p>`;
}

export function render() {
  const list = variants();
  const v0 = findVariant(list, DEFAULT.f, DEFAULT.k);
  const room = ROOM_MENU.find((r) => r.key === 'laundry');
  const home = route('/') ?? ROOT;
  const sh = brand.shipping;
  const bar = `Add ${shortF(v0.f)} ${shortK(v0.k)} · ${formatPrice(v0.price)}`;
  return `<section class="pdp" aria-labelledby="pdp-h" data-pdp>
  <div class="container pdp__in">
    <nav class="pdp__crumb" aria-label="Breadcrumb"><ol role="list">
      <li class="pdp__crumb-home"><a href="${home}">Home</a></li>
      <li><a ${linkAttrs(room.live)}>${escapeHtml(room.label)}</a></li>
      <li aria-current="page">${escapeHtml(TITLE)}</li>
    </ol></nav>
    ${gallery(v0, list)}
    <div class="pdp__side">
      <div class="pb" data-pb>
        <h1 class="pb__h" id="pdp-h">${escapeHtml(TITLE)}</h1>
        <p class="pb__meta">
          <span class="pb__sub"><span data-sub>${escapeHtml(v0.label)}</span> · plant-based</span>
          <span class="pb__rev"><a class="pb__rev-a" href="#reviews" data-track="pdp_rating"><span aria-hidden="true">★</span> ${escapeHtml(RATING.star)}<span class="visually-hidden"> out of 5</span> · ${RATING.count} reviews</a><a class="pb__fn" href="#pdp-pooled" aria-label="About this review count">*</a></span>
        </p>
        <div class="pb__price">
          <p class="pb__row">
            <span class="pb__now" data-price>${formatPrice(v0.price)}</span>
            <span class="pb__was"><span class="t-mrp">MRP <s data-mrp>${formatPrice(v0.mrp)}</s></span> <span class="pb__off" data-off>${v0.off}% off</span></span>
            <span class="qty pb__qty" role="group" aria-label="Quantity">
              <button class="qty__b" type="button" data-step="-1" aria-label="One less" disabled>−</button>
              <output class="qty__n" id="pdp-qty" aria-live="polite">1</output>
              <button class="qty__b" type="button" data-step="1" aria-label="One more">+</button>
            </span>
          </p>
          <p class="pb__unit"><span class="t-mono" data-unit>${escapeHtml(unitLine(v0))}</span> <span class="computed" title="computed: listed price ÷ litres; loads at the stated dose, 40 ml (1 capful) a normal load">computed</span> <span class="pb__tax">· incl. all taxes</span></p>
        </div>
        <div class="pick" role="group" aria-label="Fragrance">${fragPills(list, v0)}</div>
        <div class="pick-pack"><span class="pick-pack__c" aria-hidden="true"><span class="t-mono">₹/L</span> computed</span><div class="pick pick--pack" role="group" aria-label="Pack size (₹ per litre computed from the listed price)" data-packs>${packPills(list, v0)}</div></div>
        ${refillLine(list, v0)}
        <div class="pb__buy" data-buy>
          <button class="btn btn--solid pb__add" type="button" data-add="${payload(v0)}" data-qty-from="#pdp-qty" data-track="pdp_add_to_bag" data-add-label>Add to bag · ${formatPrice(v0.price)}</button>
          <button class="btn btn--tonal pb__buynow" type="button" data-buy-now data-track="pdp_buy_now">Buy now</button>
        </div>
        ${policyLine('pb__policy')}
      </div>

      <div class="pd" aria-labelledby="pd-h">
        <h2 class="pd__h" id="pd-h">delivery, returns and payment</h2>
        <ul class="pd__list" role="list">
          <li><b>Dispatch.</b> ${escapeHtml(sh.dispatch)} From our warehouse in ${escapeHtml(sh.from)}.</li>
          <li><b>Shipping.</b> ${escapeHtml(sh.line)}</li>
          <li><b>Returns.</b> ${escapeHtml(brand.bagNote)}</li>
          <li><b>Dose.</b> Use ${escapeHtml(DOSE.short)}: <a class="link-underline" href="#how-to-use">how to use ↓</a></li>
        </ul>
        <form class="pin" data-pin data-track="pdp_pincode_check" novalidate>
          <label class="pin__l" for="pin-in">Check delivery to your pincode</label>
          <span class="pin__row"><input class="pin__in" id="pin-in" name="pin" inputmode="numeric" autocomplete="postal-code" pattern="[1-9][0-9]{5}" maxlength="6" required placeholder="6-digit pincode"><button class="btn btn--ghost pin__go" type="submit">check</button></span>
          <p class="pin__out" aria-live="polite" data-pin-out><span class="needs-input">[serviceable pincodes and arrival time — needs client input]</span></p>
        </form>
        <p class="pd__pay"><b>Payment marks as on the live footer:</b> ${brand.paymentMarks.map((m) => `<span class="pd__mark">${escapeHtml(m)}</span>`).join('')} <span class="pd__more">${escapeHtml(brand.paymentMarksNote)}</span></p>
        <p class="pd__help">Questions? <a class="link-underline" href="tel:${brand.contact.tel}">${escapeHtml(brand.helpLine)}</a> · <a class="link-underline" href="mailto:${brand.contact.email}">${escapeHtml(brand.contact.email)}</a></p>
      </div>
    </div>
  </div>

  <dialog class="pz" data-pz aria-label="Photo zoom">
    <button class="icon-btn pz__x" type="button" data-pz-close><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg><span class="visually-hidden">Close zoom</span></button>
    <img class="pz__img" data-pz-img src="" alt="" width="1125" height="1300">
  </dialog>

  <aside class="sbar sbar--pdp" data-sbar aria-label="Buy ${escapeHtml(TITLE)}" aria-hidden="true">
    <div class="sbar__in">
      <button class="btn btn--solid sbar__add" type="button" data-add="${payload(v0)}" data-qty-from="#pdp-qty" data-track="pdp_bar_add_to_bag" data-bar-label>${escapeHtml(bar)}</button>
      <button class="btn btn--tonal sbar__buy" type="button" data-buy-now data-track="pdp_bar_buy_now">Buy now</button>
    </div>
  </aside>
  <script type="application/json" data-variants>${JSON.stringify({ list, frags: FRAGS, packs: [...PACKS, ...REFILLS], sizes: SIZES, title: TITLE, handle: HANDLE, live: DEFAULT }).replace(/</g, '\\u003c')}</script>
</section>`;
}

/* ================= behaviour (browser only) ================= */

export function mount(el) {
  noteViewed(HANDLE);
  const data = JSON.parse(el.querySelector('[data-variants]').textContent);
  const { list } = data;
  const root = el.ownerDocument.documentElement.dataset.root || './';
  const pic = (file) => `${root}img/${file}`;
  const set = (file, w) => [480, 960].filter((x) => x < w).map((x) => `${pic(file.replace(/\.webp$/, `-${x}.webp`))} ${x}w`).concat(`${pic(file)} ${w}w`).join(', ');
  const money = (n) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: Number.isInteger(n) ? 0 : 2, minimumFractionDigits: Number.isInteger(n) ? 0 : 2 }).format(n);
  const shortF = (f) => data.frags.find((x) => x.name === f)?.short || f;
  const shortK = (k) => data.packs.find((x) => x.name === k)?.short || k;
  const find = (f, k) => list.find((v) => v.f === f && v.k === k) || null;

  const q = (s) => el.querySelector(s);
  const qtyOut = q('#pdp-qty');
  const add = q('[data-add-label]');
  const barAdd = q('[data-bar-label]');
  const track = q('[data-pg-track]');
  const packSlide = q('[data-pack-slide]');
  const packImg = q('[data-pack-img]');
  const packThumb = q('[data-pack-thumb]');
  let cur = find(...(() => { const d = list.find((v) => v.label === q('[data-sub]').textContent.trim()); return [d.f, d.k]; })());
  let qty = 1;

  /* ---- writes: only what changed ---- */
  const writeButtons = () => {
    const total = cur.price * qty;
    const body = JSON.stringify({ handle: data.handle, title: data.title, price: cur.price, size: cur.label, img: cur.img?.file || null, qty });
    add.dataset.add = body; barAdd.dataset.add = body;
    add.textContent = `Add ${qty > 1 ? `${qty} ` : ''}to bag · ${money(total)}`;
    // the bar names fragrance + pack for one; with a quantity it names the count and the pack (the fragrance is the
    // selected pill above), so the label never clips on a 375 px phone
    // Full label first; if it would clip in the bar (long refill names at 375 px), drop the fragrance word.
    barAdd.textContent = qty > 1 ? `Add ${qty} · ${shortK(cur.k)} · ${money(total)}` : `Add ${shortF(cur.f)} ${shortK(cur.k)} · ${money(total)}`;
    if (barAdd.scrollWidth > barAdd.clientWidth + 1) barAdd.textContent = `Add ${qty > 1 ? `${qty} · ` : ''}${shortK(cur.k)} · ${money(total)}`;
    add.setAttribute('aria-label', `Add to bag: ${data.title}, ${cur.label}, quantity ${qty}, ${money(total)}`);
    barAdd.setAttribute('aria-label', `Add to bag: ${data.title}, ${cur.label}, quantity ${qty}, ${money(total)}`);
  };
  const packRow = q('[data-packs]');
  const refills = q('[data-refills]');
  const writeVariant = () => {
    q('[data-sub]').textContent = cur.label;
    q('[data-price]').textContent = money(cur.price);
    q('[data-mrp]').textContent = money(cur.mrp);
    q('[data-off]').textContent = `${cur.off}% off`;
    q('[data-unit]').textContent = `${money(cur.perLoad)}/load · ${cur.loads} loads · ${money(cur.perL)}/L`;
    if (refills) {
      const show = cur.f === REFILL_F;
      if (refills.hidden === show) refills.hidden = !show;
      refills.querySelectorAll('[data-refill]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.refill === cur.k && show)));
    }
    el.querySelectorAll('[data-frag]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.frag === cur.f)));
    el.querySelectorAll('[data-pack]').forEach((b) => {
      const v = find(cur.f, b.dataset.pack);
      const other = v ? null : list.find((x) => x.k === b.dataset.pack);
      b.classList.toggle('is-other', !v);
      b.setAttribute('aria-pressed', String(!!v && b.dataset.pack === cur.k));
      const html = pillSub(v, other, money);
      const pv = b.querySelector('[data-pill-v]');
      if (pv.innerHTML !== html) pv.innerHTML = html;
      b.setAttribute('aria-label', v ? `${v.k}, ${money(v.price)}, ${money(v.perL)} a litre (computed)` : `${b.dataset.pack}: ${other.f} only. Switches the fragrance.`);
    });
    // this fragrance's packs first, the other fragrance's after (moved only when the order changes)
    const want = packOrder(list, cur.f).map((k) => k.name);
    const pills = [...packRow.querySelectorAll('[data-pack]')];
    if (pills.map((b) => b.dataset.pack).join('|') !== want.join('|')) want.forEach((k) => packRow.append(pills.find((b) => b.dataset.pack === k)));
    swapSlides();
    writeButtons();
    swapPhoto();
    railEnd();
  };

  /* ---- the pack photo follows the pack (its own photo; every variant here has one) ---- */
  let photoReq = 0;
  function swapPhoto() {
    const im = cur.img;
    if (!im || packImg.dataset.file === im.file) return;
    const id = ++photoReq;
    const apply = () => {
      if (id !== photoReq) return;
      packImg.srcset = set(im.file, im.w); packImg.src = pic(im.file.replace(/\.webp$/, '-480.webp'));
      packImg.alt = `${data.title}, ${cur.f}, ${cur.k}`; packImg.dataset.file = im.file;
      packImg.classList.toggle('pg__img--badge', !!im.badge);
      packImg.style.clipPath = im.clip || ''; // the per-photo badge cut (lib/pdp.js BADGE_CLIP), else the CSS one
      packSlide.style.setProperty('--ground', im.ground || 'var(--sky)');
      if (packThumb) { packThumb.src = pic(im.file.replace(/\.webp$/, '-480.webp')); packThumb.classList.toggle('pg__img--badge', !!im.badge); packThumb.style.clipPath = im.clip || ''; }
    };
    // decode the new photo first (capped at 400 ms), so the crossfade never shows an empty slide
    const pre = new Image(); pre.sizes = data.sizes; pre.srcset = set(im.file, im.w); pre.src = pic(im.file.replace(/\.webp$/, '-480.webp'));
    Promise.race([pre.decode().catch(() => {}), new Promise((r) => setTimeout(r, 400))]).then(() => {
      if (id !== photoReq) return;
      if (track.scrollLeft > 4) track.scrollTo({ left: 0, behavior: prefersReduced() ? 'auto' : 'smooth' });
      crossfade(packImg, apply);
    });
  }
  packImg.dataset.file = cur.img.file;

  /* ---- slides 2–5: the 5 L can follows the fragrance (the other pack shots exist in Japanese Cypress only) ---- */
  const slideFor = (k) => find(cur.f, k) || list.find((v) => v.k === k);
  function swapSlides() {
    el.querySelectorAll('[data-slide-img]').forEach((im) => {
      const v = slideFor(im.dataset.slideImg);
      if (!v?.img || im.dataset.file === v.img.file) return;
      const on = !!im.getAttribute('src');
      im.dataset.file = v.img.file; im.alt = `${data.title}, ${v.f}, ${v.k}`;
      im.dataset.src = pic(v.img.file.replace(/\.webp$/, '-480.webp')); im.dataset.srcset = set(v.img.file, v.img.w);
      if (on) { im.srcset = im.dataset.srcset; im.src = im.dataset.src; }
      im.closest('.pg__slide').style.setProperty('--ground', v.img.ground || 'var(--sky)');
      const th = el.querySelector(`[data-thumb-img="${CSS.escape(im.dataset.slideImg)}"]`);
      if (th) th.src = pic(v.img.file.replace(/\.webp$/, '-480.webp'));
    });
  }
  /* ---- slides 2+ get their photos after the load event or the first touch of the gallery (never before the LCP) ---- */
  let fed = false;
  const feed = () => {
    if (fed) return; fed = true;
    el.querySelectorAll('.pg__img[data-src]').forEach((im) => { im.srcset = im.dataset.srcset; im.src = im.dataset.src; });
  };
  ['pointerdown', 'focusin', 'scroll'].forEach((t) => track.addEventListener(t, feed, { once: true, passive: true }));
  el.querySelector('.pg__thumbs')?.addEventListener('pointerenter', feed, { once: true });
  afterFirstPaint(feed);

  /* ---- pills ---- */
  const isRefill = (k) => /refill/i.test(k);
  const nearest = (f, k) => {
    const want = list.find((v) => v.k === k)?.litres ?? 1;
    const rf = isRefill(k);
    // same kind first (a refill moves to a refill, a bottle or can to a bottle or can), then the nearest litres
    return list.filter((v) => v.f === f).sort((a, b) => (isRefill(a.k) !== rf) - (isRefill(b.k) !== rf) || Math.abs(a.litres - want) - Math.abs(b.litres - want) || a.price - b.price)[0];
  };
  el.querySelectorAll('[data-frag]').forEach((b) => b.addEventListener('click', () => {
    if (b.dataset.frag === cur.f) return;
    const same = find(b.dataset.frag, cur.k);
    const next = same || nearest(b.dataset.frag, cur.k);
    // a refill stays a refill: Cypress 2L refill → Rosewood "1 L x 2 refills" (nearest by litres, refills first)
    if (!same) toast(`${cur.k} isn't available in ${next.f}: showing ${next.f} ${next.k}`);
    cur = next; setTimeout(writeVariant);
  }));
  el.querySelectorAll('[data-pack]').forEach((b) => b.addEventListener('click', () => {
    const k = b.dataset.pack;
    let v = find(cur.f, k);
    if (!v) { v = list.find((x) => x.k === k); toast(`${k} isn't available in ${cur.f}: switched to ${v.f}`); }
    if (v === cur) return;
    cur = v; setTimeout(writeVariant); // after the click reaches track.js on document
    b.scrollIntoView?.({ block: 'nearest', inline: 'nearest', behavior: prefersReduced() ? 'auto' : 'smooth' });
  }));

  refills?.querySelectorAll('[data-refill]').forEach((b) => b.addEventListener('click', () => {
    const v = find(REFILL_F, b.dataset.refill);
    if (!v || v === cur) return;
    cur = v; setTimeout(writeVariant);
  }));

  /* ---- the pack rail: the right-edge fade goes once the last pill is in view (written only on a change) ---- */
  let atEnd = null;
  const railEnd = () => {
    const end = packRow.scrollLeft + packRow.clientWidth >= packRow.scrollWidth - 2;
    if (end !== atEnd) { atEnd = end; packRow.classList.toggle('is-end', end); }
  };
  packRow.addEventListener('scroll', railEnd, { passive: true });
  addEventListener('resize', railEnd, { passive: true });
  requestAnimationFrame(railEnd);

  /* ---- quantity (the stepper writes the <output> the add buttons read through data-qty-from) ---- */
  const minus = el.querySelector('[data-step="-1"]'), plus = el.querySelector('[data-step="1"]');
  el.querySelectorAll('[data-step]').forEach((b) => b.addEventListener('click', () => {
    qty = Math.max(1, Math.min(MAX_QTY, qty + Number(b.dataset.step)));
    qtyOut.value = String(qty);
    minus.disabled = qty <= 1; plus.disabled = qty >= MAX_QTY;
    writeButtons();
  }));

  /* ---- gallery: dots / thumbs follow the swipe; thumbs and dots jump; zoom ---- */
  const dots = [...el.querySelectorAll('.pg__dot')];
  const thumbs = [...el.querySelectorAll('[data-thumb]')];
  const slides = [...el.querySelectorAll('.pg__slide')];
  const zooms = slides.map((sl) => sl.querySelector('[data-zoom]'));
  let shown = 0;
  const mark = (i) => {
    if (i === shown) return;
    dots[shown]?.classList.remove('is-on'); dots[i]?.classList.add('is-on');
    thumbs[shown]?.setAttribute('aria-pressed', 'false'); thumbs[i]?.setAttribute('aria-pressed', 'true');
    thumbs[shown]?.setAttribute('tabindex', '-1'); thumbs[i]?.removeAttribute('tabindex'); // the thumbs are one tab stop
    zooms[shown]?.setAttribute('tabindex', '-1'); zooms[i]?.removeAttribute('tabindex'); // only the visible slide's zoom is tabbable
    shown = i;
  };
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) mark(Number(e.target.dataset.slide)); }), { root: track, threshold: 0.6 });
  slides.forEach((s) => io.observe(s));
  thumbs.forEach((t) => t.addEventListener('click', () => {
    const i = Number(t.dataset.thumb);
    track.scrollTo({ left: slides[i].offsetLeft - track.offsetLeft, behavior: prefersReduced() ? 'auto' : 'smooth' });
    mark(i);
  }));
  // arrow keys move between the thumbs (one tab stop, roving): ↑ ↓ ← →, Home, End
  el.querySelector('.pg__thumbs')?.addEventListener('keydown', (e) => {
    const k = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1, Home: -Infinity, End: Infinity }[e.key];
    if (k === undefined) return;
    e.preventDefault();
    const i = Math.max(0, Math.min(thumbs.length - 1, k === Infinity ? thumbs.length - 1 : k === -Infinity ? 0 : shown + k));
    thumbs[i].click(); thumbs[i].focus();
  });
  const pz = el.querySelector('[data-pz]');
  const pzImg = el.querySelector('[data-pz-img]');
  const html = document.documentElement;
  el.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => {
    const im = b.querySelector('img');
    const full = (im.dataset.file || im.src.split('/').pop()).replace(/-(480|960)\.webp$/, '.webp');
    pzImg.src = pic(full); pzImg.alt = im.alt; pzImg.width = im.width; pzImg.height = im.height;
    pzImg.style.clipPath = getComputedStyle(im).clipPath; // the "AS SEEN ON TV" box stays cut in the zoom too
    pz.showModal(); html.classList.add('dialog-open'); dispatchEvent(new CustomEvent('dialog:change'));
  }));
  const pzClose = () => { if (pz.open) pz.close(); };
  el.querySelector('[data-pz-close]').addEventListener('click', pzClose);
  pz.addEventListener('click', (e) => { if (e.target === pz) pzClose(); });
  pz.addEventListener('close', () => { html.classList.remove('dialog-open'); dispatchEvent(new CustomEvent('dialog:change')); });
  // Desktop hover zoom (effects only under the pointer): the photo scales 1.8× toward the cursor.
  if (matchMedia('(hover: hover) and (pointer: fine)').matches && !prefersReduced()) {
    el.querySelectorAll('.pg__zoom').forEach((z) => {
      z.addEventListener('pointermove', (e) => { const r = z.getBoundingClientRect(); z.style.setProperty('--zx', `${((e.clientX - r.left) / r.width) * 100}%`); z.style.setProperty('--zy', `${((e.clientY - r.top) / r.height) * 100}%`); });
      z.addEventListener('pointerenter', () => z.classList.add('is-zoom'));
      z.addEventListener('pointerleave', () => z.classList.remove('is-zoom'));
    });
  }

  /* ---- pincode: the check is honest about what is not known yet ---- */
  const form = el.querySelector('[data-pin]');
  const out = el.querySelector('[data-pin-out]');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const pin = form.querySelector('input').value.trim();
    if (!/^[1-9][0-9]{5}$/.test(pin)) { out.textContent = 'Enter a 6-digit pincode.'; return; }
    out.innerHTML = `Ships from Hosur, TN within 1-2 business days. Delivery to ${pin} and the arrival time: <span class="needs-input">[serviceable pincodes and arrival time — needs client input]</span>`;
  });

  /* ---- motion: the gallery's wave foot rises to rest once after first paint (decorative) ---- */
  const foot = el.querySelector('[data-pg-foot]');
  requestAnimationFrame(() => maskWipe(foot, { from: 1, to: 0, duration: 1.1, delay: 0.05 }));

  /* ---- sticky phone bar: from the moment the buy row leaves the screen ---- */
  mountBar(el.querySelector('[data-sbar]'), el.querySelector('[data-buy]'));
}
