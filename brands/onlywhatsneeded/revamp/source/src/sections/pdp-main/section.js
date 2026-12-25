// Shopify port: sections/main-product.liquid (blocks: breadcrumb, media gallery, title, rating, price, variant picker,
// quantity, buy buttons, policy notes, pincode, share, highlights). Platform port: EXPANDED_MEDIA + BUTTON +
// PRODUCT_SUMMARY + PRODUCT_SWITCHER + INSTALLMENT_OPTIONS + PRODUCT_CALL_TO_ACTION.
// Breadcrumb, gallery and buy box (DESIGN-DIRECTION §5 product rows 1-3; V2-PLAN §3 and §5 Product; CRO audit P-1).
// First screen on a phone: one-line breadcrumb, the gallery (tile 1 = the badge-free hero cut-out on the pouch pastel
// with ONE stamp component; swipe dots), Archivo name + mono subline, rating + count (linked) + units sold, price +
// ₹/kg + wallet and EMI line, type / flavour / size chips (sizes with ₹/kg; impossible choices greyed before the tap,
// the available size auto-selected so the picker never dead-ends; the isolate's own first highlight shows under the
// type chips when Isolate is picked), quantity 1-5, Add to bag + Buy now side by side, the wallet / EMI line, then the
// cancel / 7-day replacement / payment ticks, the PIN-code field (its answer, shown only after Check, is the one
// honest placeholder: no shipping policy in source/), a WhatsApp line, the 4 highlights as a compact icon strip and
// "View test results". Phones (W1 r2): the breadcrumb is one plain 13 px line on the tile pastel (no current-page crumb
// shown); tile 1 is 390:304 with the whole pouch and scoop; the dots sit in its bottom margin; Add to bag says only that.
// Facts: title, price, rating, review count, units-sold label and highlights from products.json, verbatim; the review
// pool is shared with the 500 g pack (missing.md); the wallet line is the live PDP's announcement bar and the EMI /
// UPI line its payment line (both read from the live-page screenshot: footnotes). Switcher labels from
// content/product__whey-protein-2.md; other packs' names and prices from products.json or the /shop/all card data.
import { formatPrice, escapeHtml, linkAttrs, img, lqipStyle, needsInput } from '../../lib/data.js';
import { policies, brand, made, waLink } from '../../lib/brand.js';
import { srcMark } from '../../lib/chapter.js';
import { product, emi, steps, CURRENT, combos, sizeKg, CARD_SOURCE, gallery, gfile, gsrcset, gthumb, titleParts } from '../../lib/pdp.js';
import { stamp, pressStamps } from '../../lib/components/stamp.js';
import { mountZoom } from '../../lib/lightbox.js';
import { toast, noteViewed } from '../../lib/ui.js';

export const SIZES = '(max-width: 767px) 100vw, (max-width: 1439px) 48vw, 680px';
export const tile1 = () => ({ srcset: gsrcset(gallery[0], img), sizes: SIZES });

/** The rating line for one switcher pack (lib/pdp.js pack()): its own verbatim rating, reviews and units sold, only
 *  its card star for a card-only pack, or "No rating yet". Never another pack's numbers. Runs on the server and in mount(). */
const esc = (v) => String(v).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export function metaHtml(k) {
  if (!k) return '';
  if (!k.rating) return '<span class="buy__new">No rating yet</span>';
  const star = `<span aria-hidden="true">★</span>${esc(k.rating)}<span class="visually-hidden"> out of 5</span>`;
  if (k.fromCard) return `<span title="The star shown on its Shop all card; the card carries no review count">${star}</span>`;
  const rev = k.reviews ? `${star} · ${Number(k.reviews).toLocaleString('en-IN')} reviews` : star;
  return [k.shared ? `<a class="buy__rating" href="#reviews">${rev}</a>` : `<span>${rev}</span>`,
    k.units ? `<span>${esc(k.units)} units sold</span>` : ''].filter(Boolean).join('<span class="buy__dot" aria-hidden="true">·</span>');
}
/** The shared-pool note (missing.md: the 500 g and 1 kg cocoa concentrate pages show one rating and one count): an
 *  observable fact, both pages show it; empty for every other pack. */
export const sharedNote = (k) => (k?.sharedWith ? `Same rating and review count as ${k.sharedWith}.` : '');

/* The 4 highlights as a compact icon strip (CRO audit: "USP icons"). Icons are decorative line glyphs picked by the
   highlight's own words (scoop, cocoa, nothing added, tested); the text stays verbatim. */
const ICON = {
  scoop: '<path d="M4 10h11v6a4 4 0 01-4 4H8a4 4 0 01-4-4v-6z"/><path d="M15 12h3l3-6"/><path d="M6 10c1-2 3-3 5-3s3 1 4 3"/>',
  cocoa: '<path d="M12 3c4 2 6 6 6 10a6 6 0 01-12 0c0-4 2-8 6-10z"/><path d="M12 3v16M8 9c1.5 1 2.5 2.5 4 4 1.5-1.5 2.5-3 4-4"/>',
  none: '<circle cx="12" cy="12" r="8.5"/><path d="M6 6l12 12"/>',
  tested: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 001.8 3h10.4a2 2 0 001.8-3l-5-9V3"/><path d="M8 15h8"/>',
};
const iconFor = (h) => (/scoop/i.test(h) ? 'scoop' : /cocoa/i.test(h) ? 'cocoa' : /^No /i.test(h) ? 'none' : 'tested');
const svg = (d) => `<svg class="hls__ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square" aria-hidden="true" focusable="false">${d}</svg>`;
export const hlHtml = (list) => (list || []).map((h) => `<li class="hls__i" data-reveal>${svg(ICON[iconFor(h)])}<span>${esc(h)}</span></li>`).join('');

function galleryHtml() {
  const n = gallery.length;
  const slide = (g, i) => {
    const im = `<img class="gal__img${g.cut ? ' gal__img--cut' : g.fit === 'contain' ? ' gal__img--contain' : ''}" src="${img(gfile(g, 828))}" srcset="${gsrcset(g, img)}" sizes="${SIZES}" width="${g.w}" height="${g.h}" alt="${escapeHtml(g.alt)}" ${i === 0 ? 'fetchpriority="high" loading="eager"' : 'loading="lazy"'} decoding="async">`;
    if (g.video) {
      return `<li class="gal__slide gal__slide--video" id="gal-${i + 1}"${lqipStyle(gfile(g, 480))}>
        <button class="gal__play" type="button" data-tour-play aria-label="Play ${escapeHtml(made.tour)} video (loads on tap)">${im}<span class="gal__playtag t-mono"><span class="gal__tri" aria-hidden="true"></span>Play ${escapeHtml(made.tour)}</span></button>
      </li>`;
    }
    return `<li class="gal__slide${g.cut ? ' gal__slide--cut' : ''}" id="gal-${i + 1}"${g.cut ? '' : lqipStyle(gfile(g, 480))}>
        <button class="gal__zoom" type="button" data-zoom="${img(gfile(g, g.cut ? 1600 : 1200))}" aria-label="Zoom photo ${i + 1} of ${n}: ${escapeHtml(g.alt)}">${im}</button>
        ${g.cut ? `<span class="gal__stamp">${stamp()}<span class="visually-hidden">${escapeHtml(brand.lines.sevenPassed.text)}</span></span>` : ''}
      </li>`;
  };
  const go = (i, cls, inner) => `<li><button class="${cls}" type="button" data-gal-go="${i}" aria-controls="gal-rail" aria-label="Show photo ${i + 1} of ${n}"${i === 0 ? ' aria-current="true"' : ''}>${inner}</button></li>`;
  return `<div class="gal" data-gal>
  <div class="gal__stage">
    <ul class="gal__rail" id="gal-rail" role="list" tabindex="0" aria-label="Product photos, ${n} images. Swipe, or use the dots and thumbnails.">
      ${gallery.map(slide).join('')}
    </ul>
    <p class="gal__plabel t-mono" data-gal-plabel hidden></p>
    <p class="gal__count t-num" aria-hidden="true"><span data-gal-n>1</span> / ${n}</p>
  </div>
  <ol class="gal__thumbs" role="list">
    ${gallery.map((g, i) => go(i, `gal__thumb${g.cut ? ' gal__thumb--cut' : ''}`, `<img src="${img(gthumb(g))}" width="160" height="160" alt="" loading="lazy" decoding="async">${g.video ? '<span class="gal__thumbtri" aria-hidden="true"></span>' : ''}`)).join('')}
  </ol>
  <ol class="gal__dots" role="list">
    ${gallery.map((g, i) => go(i, 'gal__dot', '<span aria-hidden="true"></span>')).join('')}
  </ol>
</div>`;
}

function picker() {
  const map = combos();
  const cardMark = Object.values(map).some((c) => c?.fromCard) ? srcMark(CARD_SOURCE) : '';
  const opt = (s, o) => {
    const kg = s.key === 'size' ? sizeKg(o) : null;
    return `<label class="pick__o"><input type="radio" name="pick-${s.key}" value="${escapeHtml(o)}"${CURRENT[s.key] === o ? ' checked' : ''}><span class="pick__t t-mono"><span>${escapeHtml(o)}</span>${s.key === 'size' ? `<small class="pick__kg" data-kg="${escapeHtml(o)}">${kg || 'not sold'}</small>` : ''}</span></label>`;
  };
  // Each step is a labelled group (div, so the label can sit beside the chips on phones). The verbatim "Step n : "
  // prefix of the live switcher stays in the text; phones hide it (CSS) so the rows fit 390 px.
  const set = (s, extra = '') => {
    const [, n, rest] = s.label.match(/^(Step \d+ : )?(.*)$/);
    // Sizes: every chip is two lines (size + ₹/kg); what the 2 kg pack is (its /shop/all title: "2Kg Pack (1Kg x 2)")
  // shows in a helper line under the chips while 2 Kg is selected.
    return `<div class="pick__step${extra}" role="group" aria-labelledby="pick-l-${s.key}">
    <p class="pick__l t-mono" id="pick-l-${s.key}">${n ? `<span class="pick__ln">${escapeHtml(n)}</span>` : ''}${escapeHtml(rest)}${s.key === 'size' ? cardMark : ''}</p>
    <div class="pick__opts">${s.options.map((o) => opt(s, o)).join('')}</div>
    ${s.key === 'size' ? `<p class="pick__help t-mono" data-pick-help${CURRENT.size === '2 Kg' ? '' : ' hidden'}>2 × 1 kg</p>` : ''}
  </div>`;
  };
  const [type, flavour, size] = steps;
  return `<div class="pick" data-pick data-combos="${escapeHtml(JSON.stringify(map))}">
  <div class="pick__row">${set(type, ' pick__step--inline')}${set(flavour, ' pick__step--inline')}</div>
  <p class="pick__why" data-pick-why hidden></p>
  ${set(size, ' pick__step--size')}
  <div class="pick__step" role="group" aria-labelledby="pick-l-pack" data-pick-pack hidden>
    <p class="pick__l t-mono" id="pick-l-pack">This choice has two packs</p>
    <div class="pick__opts" data-pick-packs></div>
  </div>
  <p class="pick__sel t-mono" data-pick-sel aria-live="polite" hidden></p>
</div>`;
}

export function render() {
  const p = product();
  const cur = combos()[`${CURRENT.type}|${CURRENT.flavour}|${CURRENT.size}`]?.[0];
  const kg = cur?.perKg;
  const [name, ...rest] = titleParts(p.title);
  const wa = waLink(`Hi, I have a question about ${p.title.trim()}`);
  const payload = escapeHtml(JSON.stringify({ handle: p.handle, title: p.title, price: p.price_min, size: rest.join(' · '), img: 'whey-protein-2-1-pack-480.webp', qty: 1 }));
  return `
<section class="pdp" aria-labelledby="pdp-h">
  <div class="container">
    <nav class="crumbs t-mono" aria-label="Breadcrumb">
      <ol role="list">
        <li><a ${linkAttrs('/')}>Home</a></li>
        <li><a ${linkAttrs('/shop/all')}>Shop all</a></li>
        <li><a ${linkAttrs('/shop/all')}>Whey Protein</a></li>
        <li class="crumbs__last"><span aria-current="page">${escapeHtml(p.generic_name)}</span></li>
      </ol>
    </nav>
    <div class="pdp__grid">
      ${galleryHtml()}
      <div class="buy" data-buy>
        <div class="buy__top">
          <h1 class="buy__h" id="pdp-h"><span class="buy__name t-display" data-buy-name>${escapeHtml(name)}</span> <span class="buy__sub t-mono" data-buy-sub>${escapeHtml(rest.join(' · '))}</span></h1>
          <button class="buy__share" type="button" data-share data-track="pdp_share" aria-label="Share this product"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square" aria-hidden="true" focusable="false"><path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 13v7h14v-7"/></svg></button>
        </div>
        <p class="buy__meta t-mono" data-buy-meta>${metaHtml(cur)}</p>
        <div class="buy__price">
          <p class="buy__p t-num" data-buy-price>${formatPrice(p.price_min)}</p>
          ${kg ? `<p class="buy__kg t-mono" data-buy-kg>${kg}</p>` : ''}
        </div>
        ${picker()}
        <div class="buy__row">
          <div class="qty buy__qty" role="group" aria-label="Quantity">
            <button class="qty__b" type="button" data-qty="-1" aria-label="One less" disabled>−</button>
            <span class="qty__n t-num" data-qty-n aria-live="polite">1</span>
            <button class="qty__b" type="button" data-qty="1" aria-label="One more">+</button>
          </div>
          <button class="btn btn--solid buy__order" type="button" data-order data-track="pdp_add_to_bag" data-title="${escapeHtml(p.title)}" data-add="${payload}"><span data-order-l>Add to bag</span></button>
          <button class="btn btn--ghost buy__buynow" type="button" data-buy-now data-track="pdp_buy_now">Buy now</button>
        </div>
        <p class="buy__offer t-mono" data-emi><span class="buy__wallet">${escapeHtml(brand.announcementPdp.label)}${srcMark(brand.announcementPdp.source)}</span><span>or ${emi.monthly.n} Monthly Payments of <b>${formatPrice(emi.monthly.amount)}</b> <span class="buy__nowrap"><span class="buy__emitag">Buy on EMI</span>${srcMark(emi.source)}</span></span></p>
        <p class="buy__shared t-mono" data-buy-shared>${sharedNote(cur)}</p>
        <ul class="buy__policy t-mono" role="list">
          <li>${escapeHtml(policies.cancel.summary)}</li>
          <li>${escapeHtml(policies.returns.summary)} <a class="link-underline" ${linkAttrs('/refunds-policy')}>Returns &amp; Refunds</a></li>
          <li><span title="${escapeHtml(brand.payment.source)}">${escapeHtml(brand.payment.line)}</span>${srcMark(emi.source)} <span class="buy__marks" aria-hidden="true"><i>UPI</i><i>Cards</i><i>EMI</i></span></li>
        </ul>
        <form class="buy__pin" data-pin data-track="pdp_pincode_check" novalidate>
          <label class="buy__pinl t-mono" for="pdp-pin">Delivery to PIN code</label>
          <div class="buy__pinrow">
            <input class="buy__pinin t-mono" id="pdp-pin" name="pin" inputmode="numeric" autocomplete="postal-code" maxlength="6" pattern="[1-9][0-9]{5}" placeholder="6 digits" aria-describedby="pdp-pin-out">
            <button class="btn btn--ghost buy__pincheck" type="submit">Check</button>
          </div>
          <p class="buy__pinout t-mono" id="pdp-pin-out" data-pin-out aria-live="polite"></p>
        </form>
        <p class="buy__wa t-mono">Questions? <a class="link-underline" href="${escapeHtml(wa)}" target="_blank" rel="noopener" data-track="pdp_whatsapp">WhatsApp ${escapeHtml(brand.contact.whatsapp)}</a><span class="visually-hidden"> (opens WhatsApp)</span></p>
        <ul class="hls" role="list" data-buy-hl data-reveal-group="80">${hlHtml(p.highlights)}</ul>
        <a class="buy__tests t-mono link-underline" href="#stamps">View test results for every batch <span aria-hidden="true">↓</span></a>
      </div>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  noteViewed(product().handle);
  // Gallery: the rail is a native scroll-snap strip; dots (phones) and thumbnails (desktop) scroll it; the counter
  // follows the visible slide. The stamp on tile 1 presses once in view (the same on every device).
  const rail = el.querySelector('.gal__rail');
  const gos = [...el.querySelectorAll('[data-gal-go]')];
  const nEl = el.querySelector('[data-gal-n]');
  const slides = [...rail.children];
  const show = (i) => {
    nEl.textContent = i + 1;
    gos.forEach((t) => (Number(t.dataset.galGo) === i ? t.setAttribute('aria-current', 'true') : t.removeAttribute('aria-current')));
  };
  gos.forEach((t) => t.addEventListener('click', () => {
    const i = Number(t.dataset.galGo);
    rail.scrollTo({ left: slides[i].offsetLeft - rail.offsetLeft, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    show(i);
  }));
  const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && show(slides.indexOf(e.target))), { root: rail, threshold: 0.6 });
  slides.forEach((s) => io.observe(s));
  mountZoom(el);
  pressStamps(el);
  // Tile 6: the Factory Tour video replaces its poster on tap (77 MB: never autoloaded).
  el.querySelector('[data-tour-play]')?.addEventListener('click', (e) => {
    const b = e.currentTarget;
    const v = document.createElement('video');
    Object.assign(v, { src: made.video, controls: true, playsInline: true, preload: 'auto', poster: b.querySelector('img')?.currentSrc || '' });
    v.className = 'gal__video'; v.setAttribute('aria-label', made.tour);
    b.replaceWith(v); v.play().catch(() => {}); v.focus();
  });

  // Share: the Web Share API where it exists, else the link is copied.
  el.querySelector('[data-share]').addEventListener('click', async () => {
    const data = { title: document.title, url: location.href };
    try { if (navigator.share) await navigator.share(data); else { await navigator.clipboard.writeText(data.url); toast('Link copied'); } } catch {}
  });
  // PIN code: a 6-digit check with an inline error; the answer, shown only after Check, is the one honest placeholder
  // (no shipping policy in source/; the standing item sits in the footer's needs list).
  const pin = el.querySelector('[data-pin]'), pinIn = pin.querySelector('input'), pinOut = pin.querySelector('[data-pin-out]');
  pin.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = pinIn.value.trim();
    if (!/^[1-9][0-9]{5}$/.test(v)) { pinIn.setAttribute('aria-invalid', 'true'); pinOut.innerHTML = '<span class="buy__pinerr">Enter a 6-digit PIN code.</span>'; pinIn.focus(); return; }
    pinIn.removeAttribute('aria-invalid');
    pinOut.innerHTML = `For ${v}: ${needsInput('Delivery window, shipping fee and cash on delivery')}`;
  });
  pinIn.addEventListener('input', () => { if (pinIn.getAttribute('aria-invalid')) { pinIn.removeAttribute('aria-invalid'); pinOut.innerHTML = ''; } });
  el.querySelector('[data-buy-now]').addEventListener('click', () => toast('Checkout is not part of this preview'));

  // Quantity 1-5: the Add to bag payload carries it (lib/ui.js addToBag); the sticky bars hear it through 'pdp:pack'.
  const qtyN = el.querySelector('[data-qty-n]'), qtyBs = [...el.querySelectorAll('[data-qty]')];
  let qty = 1;
  const order = el.querySelector('[data-order]');
  let addObj = JSON.parse(order.dataset.add);
  const setAdd = (obj) => { addObj = obj; if (obj) order.dataset.add = JSON.stringify({ ...obj, qty }); else order.removeAttribute('data-add'); };
  qtyBs.forEach((b) => b.addEventListener('click', () => {
    qty = Math.max(1, Math.min(5, qty + Number(b.dataset.qty)));
    qtyN.textContent = qty;
    qtyBs[0].disabled = qty <= 1; qtyBs[1].disabled = qty >= 5;
    setAdd(addObj);
    update();
  }));

  // Switcher: every combination shows the live pack it switches to (name, subline, price, its own rating line) or a
  // choice when the combination has two packs. It never dead-ends: a flavour with no pack for the chosen type, or a
  // size not made in that type and flavour, is greyed before the tap and the nearest available one is selected.
  const pick = el.querySelector('[data-pick]');
  const map = JSON.parse(pick.dataset.combos);
  const [types, flavours, sizes] = steps.map((s) => s.options);
  const has = (t, f, s) => !!map[`${t}|${f}|${s}`];
  const anyS = (t, f) => sizes.some((s) => has(t, f, s));
  const sel = el.querySelector('[data-pick-sel]');
  const priceEl = el.querySelector('[data-buy-price]'), orderL = el.querySelector('[data-order-l]'), help = el.querySelector('[data-pick-help]');
  const kgEl = el.querySelector('[data-buy-kg]');
  const metaEl = el.querySelector('[data-buy-meta]');
  const sharedEl = el.querySelector('[data-buy-shared]');
  const packSet = el.querySelector('[data-pick-pack]');
  const packOpts = el.querySelector('[data-pick-packs]');
  const why = el.querySelector('[data-pick-why]');
  const strip = (t) => t.replace(/[<>&"]/g, '');
  const nameEl = el.querySelector('[data-buy-name]'), subEl = el.querySelector('[data-buy-sub]'), hlEl = el.querySelector('[data-buy-hl]'), plabel = el.querySelector('[data-gal-plabel]');
  const t1 = el.querySelector('.gal__slide img');
  const base = { title: nameEl.textContent, sub: subEl.textContent, doc: document.title, docName: document.title.split(' · ')[0], hl: hlEl.innerHTML,
    src: t1.getAttribute('src'), srcset: t1.getAttribute('srcset'), alt: t1.alt, zoom: t1.closest('[data-zoom]').dataset.zoom };
  const input = (k, v) => pick.querySelector(`input[name="pick-${k}"][value="${CSS.escape(v)}"]`);
  const checked = (k) => pick.querySelector(`input[name="pick-${k}"]:checked`)?.value;
  const off = (inp, on, why) => { const o = inp.closest('.pick__o'); inp.disabled = !on; o.classList.toggle('is-off', !on); if (on) o.removeAttribute('title'); else o.title = why; };
  let packKey = '';
  const update = () => {
    const type = checked('type');
    let flavour = checked('flavour'), size = checked('size');
    if (!anyS(type, flavour)) { flavour = flavours.find((f) => anyS(type, f)); input('flavour', flavour).checked = true; }
    if (!has(type, flavour, size)) { size = sizes.find((s) => has(type, flavour, s)); input('size', size).checked = true; }
    flavours.forEach((f) => off(input('flavour', f), anyS(type, f), `${type} is not sold in ${f}`));
    sizes.forEach((s) => off(input('size', s), has(type, flavour, s), `No ${s} pack of ${type} ${flavour} in the store`));
    types.forEach((t) => off(input('type', t), flavours.some((f) => anyS(t, f)), 'No pack in the store'));
    const key = `${type}|${flavour}|${size}`, list = map[key];
    if (key !== packKey) { // two packs → a radio choice (titles and prices verbatim); the live switcher's pack first
      packKey = key;
      packSet.hidden = !(list && list.length > 1);
      packOpts.innerHTML = list && list.length > 1 ? list.map((k, i) => `<label class="pick__o"><input type="radio" name="pick-pack" value="${i}"${i ? '' : ' checked'}><span class="pick__t t-mono">${strip(k.title.split('|').pop().trim())}<small class="pick__kg">${formatPrice(k.price)}</small></span></label>`).join('') : '';
    }
    const c = list ? list[Number(pick.querySelector('input[name="pick-pack"]:checked')?.value || 0)] : null;
    const isCurrent = c?.handle === 'whey-protein-2';
    sel.hidden = !!c;
    sel.innerHTML = c ? '' : '<span class="needs-input">[This combination — needs client input]</span>';
    const parts = c ? titleParts(strip(c.title)) : [base.title, base.sub];
    nameEl.textContent = parts[0]; subEl.textContent = parts.slice(1).join(' · ');
    document.title = base.doc.replace(base.docName, c && !isCurrent ? strip(c.title) : base.docName);
    if (!(c && isCurrent)) { // card-only packs have no highlights in source/: the strip empties; swapped rows show at once
      hlEl.innerHTML = hlHtml(c?.hl);
      hlEl.querySelectorAll('[data-reveal]').forEach((n) => n.classList.add('is-in'));
    } else if (hlEl.innerHTML !== base.hl) hlEl.innerHTML = base.hl;
    const ph = c?.photo;
    if (ph) Object.assign(t1, { src: ph.src, srcset: ph.srcset, sizes: SIZES, alt: `${strip(c.title)}, front of pack` });
    else Object.assign(t1, { src: base.src, srcset: base.srcset, sizes: SIZES, alt: base.alt });
    t1.closest('[data-zoom]').dataset.zoom = ph ? ph.src.replace('-240.', '-480.') : base.zoom;
    plabel.textContent = c ? (ph ? '' : c.photoLabel) : 'photo: 1 kg cocoa concentrate pack';
    plabel.hidden = !plabel.textContent;
    order.disabled = !c;
    priceEl.textContent = c ? formatPrice(c.price) : '—';
    if (kgEl) { kgEl.textContent = c ? c.perKg : ''; kgEl.hidden = !c; }
    orderL.textContent = c ? 'Add to bag' : 'No pack in the store for this choice';
    if (help) help.hidden = size !== '2 Kg';
    // Why isolate: the isolate pack's own first highlight (products.json, verbatim) under the type chips; nothing else.
    const w = type === 'Isolate' && c?.hl?.[0] ? c.hl[0] : '';
    why.textContent = w; why.hidden = !w;
    order.dataset.title = c ? c.title : '';
    setAdd(c ? { handle: c.handle, title: c.title, price: c.price, size: parts.slice(1).join(' · '), img: ph ? ph.src.split('/').pop() : 'whey-protein-2-1-pack-480.webp' } : null);
    metaEl.innerHTML = c ? metaHtml(c) : '&nbsp;';
    sharedEl.textContent = sharedNote(c);
    el.querySelector('[data-emi]').hidden = !isCurrent; // the wallet and EMI lines were read for this pack only
    pick.querySelectorAll('[data-kg]').forEach((k) => { // ₹/kg under each size for this type and flavour; "not sold" where none
      const x = map[`${type}|${flavour}|${k.dataset.kg}`]?.[0];
      k.textContent = x ? x.perKg : 'not sold';
    });
    document.dispatchEvent(new CustomEvent('pdp:pack', { detail: { pack: c || null, type, flavour, size, qty, label: parts.slice(1).join(' · ') } }));
  };
  pick.addEventListener('change', update);
  order.addEventListener('click', () => { if (!order.dataset.add) toast('Pick a pack'); }); // the add itself: lib/ui.js initAddButtons ([data-add])
  update();
}
