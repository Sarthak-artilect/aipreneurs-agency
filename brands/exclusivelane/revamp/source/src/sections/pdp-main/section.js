// Shopify port: sections/main-product.liquid (blocks: breadcrumb, media gallery, title, rating, price, quantity, buy
// buttons, policy line, delivery / pincode, payment marks, help, share) + snippets/product-zoom.liquid.
// Product #2–#3 (DESIGN-DIRECTION §5; CRO-SPEC P1–P12, P19, §5 first phone screen).
//   Breadcrumb Home / Spice Boxes / Spice Box With Spoon In Sheesham Wood (one line, truncated).
//   Gallery: all 8 photos in the direction's order (lib/pdp.js GALLERY). Phone: a full-bleed swipe rail ≈ 312 px tall
//     (220 px on phones ≤ 700 px tall), dots + "1 / 8" under it, no thumbs. ≥ 768: a square stage with arrows and a
//     row of 8 thumbnails. Photo 1 (…-2) is the LCP: prerendered, fetchpriority high, preloaded by the page head
//     (src/pages/product.js), no entrance, never at opacity 0; it carries view-transition-name pdp-photo (CSS) so a card
//     photo from the collection grows into it. Tap a photo: the zoom dialog (same-document View Transition, 300 ms;
//     reduced motion: none), swipeable, Esc / × to close, focus kept inside, page scroll locked.
//     Stall tag on the stage: "In Azaad Ji's collection" (collection membership only: collections.json azaad-ji lists
//     EL-005-058) · Sheesham wood · Handcrafted · Made in India (phones and tablets show its first part; 1024–1679 px the
//     first two, each part whole: the full strip wrapped raggedly on the ≤ 600 px stage at 1366 and 1440).
//   Buy block: H1, "67 reviews · 34 five-star, 33 four-star" → #reviews (no average, no stars), "₹999" + "Inclusive of
//     all taxes" + SKU (no MRP, no % off, no coupon box: owner decision 3a), quantity 1–5 + "Add to bag · ₹999" (the
//     price follows the quantity), "Buy now" (toast), the policy line (brand.policyLine: free shipping in India on
//     prepaid, COD ₹49, return or replacement if damaged, wrong or different from the image: the return scope is the
//     rule), delivery row (delivery time [needs client input]; the pincode check answers with the verbatim shipping facts
//     and keeps the one placeholder), payment marks, WhatsApp help + bulk line (prefilled), share.
//   Under the gallery (≥ 768) / under the buy block (phones): the handmade-variation line, verbatim. Phones keep it under
//     the buy block because under the dots it pushes the policy line out of the first screen (CRO-SPEC §4, Category add-ons).
//   Keyboard (fix round 1, CRO item 20): one Tab stop for the photos (a roving tabindex: the current slide's zoom button;
//     ← / → on it step the photos) and one for the thumbnails (← / → / Home / End move between them and show the photo).
//     The arrows and thumbnails move the photos' stop with them. 38 → 24 Tab presses to Add to bag at 1440.
// First phone screen (390 × 844): header 0–102 · crumb → 130 · gallery → 442 · dots → 464 · H1 (2 lines) · reviews ·
// price · quantity + Add to bag · Buy now · policy line ending ≈ 780. Nothing floats over the buy area (no chat bubble).
// Motion: none here beyond the zoom (calm until touched); the sticky phone bar is section pdp-bar.
import { escapeHtml, formatPrice, img, srcset, picture, linkAttrs, route, collectionPath, getProduct, cardItem, lqipStyle, absoluteImage, needsInput, client } from '../../lib/data.js';
import { brand, waLink } from '../../lib/brand.js';
import { addPayload } from '../../lib/components/stall-card.js';
import { policyLine, payMarks } from '../../lib/components/trust.js';
import { icon } from '../../lib/components/icons.js';
import { HANDLE, NAME, SKU, TAX, MAKER, TAG_REST, REVIEW_LINE, NOTES, galleryPhotos } from '../../lib/pdp.js';
import { noteViewed, toast, MAX_QTY } from '../../lib/ui.js';
import { stopScroll, startScroll, prefersReduced, promote } from '../../lib/motion-base.js';

// The phone frame is the full width; ≥ 768 the stage is a square of ≤ 680 px (section.css).
export const GAL_SIZES = '(max-width: 767px) 100vw, (max-width: 1023px) 44vw, min(680px, 52vw, calc(100vh - 250px))';
export const GAL_WIDTHS = [360, 480, 720, 960];
// Photos 2–8 carry their files in data-src / data-srcset until mount() (after the LCP paint, main.js phase 2): a lazy
// image inside a horizontal rail sits within Chrome's load distance, so all seven started with the LCP photo and
// pushed Lighthouse's simulated LCP to 2.7 s (builder pass r0). The slide keeps its jute well (and placeholder) meanwhile.
export const BLANK = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
export { promote }; // lib/motion-base.js (main.js gives §4.7's photos their files early with it, earlyImages)
const share = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 4v11M7.5 8.5L12 4l4.5 4.5"/><path d="M5 13v6.5h14V13"/></svg>';


/** A cover slide: its focus point and its blurred placeholder (lib/catalog.js lqipStyle); a contain slide sits on jute. */
function slideStyle(g) {
  if (g.fit !== 'cover') return '';
  const pos = `--pos:${g.pos || '50% 50%'}`;
  const lq = lqipStyle(g.file); // ' style="--lqip:url(…)"' or ''
  return lq ? lq.replace(' style="', ` style="${pos};`) : ` style="${pos}"`;
}

function gallery(photos) {
  const n = photos.length;
  const slide = (g, i) => {
    const first = i === 0;
    const pic = first
      ? picture(g, { sizes: GAL_SIZES, widths: GAL_WIDTHS, eager: true, priority: true, avif: true, full: true, cls: 'gal__img', alt: g.alt })
      : `<img class="gal__img" src="${BLANK}" data-src="${img(g.file, 480)}" data-srcset="${srcset(g.file, g.width, { widths: GAL_WIDTHS, full: true })}" sizes="${GAL_SIZES}" width="${g.width}" height="${g.height}" alt="${escapeHtml(g.alt)}" loading="lazy" decoding="async">`;
    return `<li class="gal__slide gal__slide--${g.fit}" id="gal-${i + 1}"${slideStyle(g)}>
      <button class="gal__zoom" type="button"${first ? '' : ' tabindex="-1"'} data-zoom="${i}" data-full="${img(g.file)}" data-fit="${g.fit}" data-w="${g.width}" data-h="${g.height}" data-track="pdp_gallery_zoom" aria-label="Zoom photo ${i + 1} of ${n}: ${escapeHtml(g.alt)}">${pic}</button>
    </li>`;
  };
  const tagLive = route(collectionPath(MAKER.handle)) === null;
  return `<div class="gal" data-gal>
    <div class="gal__stage">
      <ul class="gal__rail" id="gal-rail" role="list" aria-label="Photos of ${escapeHtml(NAME)}, ${n} images. Swipe, or use the arrows and thumbnails.">${photos.map(slide).join('')}</ul>
      <p class="gal__tag"><a class="gal__maker" ${linkAttrs(collectionPath(MAKER.handle))} data-track="pdp_maker_open" data-track-value="gallery"><span class="gal__tag-a">${escapeHtml(MAKER.label)}${tagLive ? '<span class="live-mark" aria-hidden="true"></span><span class="visually-hidden"> (on the live site)</span>' : ''}</span></a><span class="gal__tag-b">${TAG_REST.map((t) => ` <span class="gal__tp">· ${escapeHtml(t)}</span>`).join('')}</span></p>
      <button class="gal__arrow gal__arrow--prev" type="button" data-gal-step="-1" aria-controls="gal-rail" aria-label="Previous photo" disabled>${icon.chevron()}</button>
      <button class="gal__arrow gal__arrow--next" type="button" data-gal-step="1" aria-controls="gal-rail" aria-label="Next photo">${icon.chevron()}</button>
    </div>
    <div class="gal__meta">
      <ol class="gal__dots" aria-hidden="true">${photos.map((_, i) => `<li${i === 0 ? ' class="is-on"' : ''}></li>`).join('')}</ol>
      <p class="gal__count t-num" aria-hidden="true"><span data-gal-n>1</span> / ${n}</p>
    </div>
    <ol class="gal__thumbs" role="list">${photos.map((g, i) => `<li><button class="gal__thumb${g.fit === 'contain' ? ' gal__thumb--white' : ''}" type="button" data-gal-go="${i}" aria-controls="gal-rail" aria-label="Show photo ${i + 1} of ${n}"${i === 0 ? ' aria-current="true"' : ' tabindex="-1"'}><img src="${img(g.file, 160)}" width="160" height="160" alt="" loading="lazy" decoding="async"></button></li>`).join('')}</ol>
  </div>`;
}

export function render() {
  const p = getProduct(HANDLE);
  const c = cardItem(p); // the bag line uses the card's own words, tag and thumb (lib/components/stall-card.js addPayload)
  const photos = galleryPhotos();
  const price = formatPrice(p.price_min);
  const ask = (m) => escapeHtml(waLink(m));
  const ld = {
    '@context': 'https://schema.org', '@type': 'Product', name: NAME, sku: SKU, brand: { '@type': 'Brand', name: brand.name },
    image: photos.slice(0, 3).map((g) => absoluteImage(g.file)).filter(Boolean), material: 'Sheesham Wood', color: 'Brown',
    description: 'Made in Sheesham Wood & the top is covered with glass for a see through effect.',
    offers: { '@type': 'Offer', price: String(p.price_min), priceCurrency: client.currency || 'INR', availability: `https://schema.org/${p.available ? 'InStock' : 'OutOfStock'}`, url: `${client.liveOrigin}/products/${HANDLE}` },
  };
  return `<section class="pdp" data-section="pdp-main" aria-labelledby="pdp-h" data-handle="${escapeHtml(HANDLE)}">
  <div class="container">
    <nav class="pcrumb" aria-label="Breadcrumb"><ol role="list">
      <li><a href="${route('/')}">Home</a></li>
      <li><a ${linkAttrs(collectionPath('spice-boxes'))}>Spice Boxes</a></li>
      <li class="pcrumb__last"><span aria-current="page">${escapeHtml(NAME)}</span></li>
    </ol></nav>
    <div class="pdp__grid">
      ${gallery(photos)}
      <div class="buy" id="buy">
        <h1 class="buy__h" id="pdp-h">${escapeHtml(NAME)}</h1>
        <p class="buy__meta"><a class="buy__rev" href="#reviews">${escapeHtml(REVIEW_LINE)}</a></p>
        <div class="buy__prow">
          <p class="buy__price" data-price>${price}</p>
          <p class="buy__tax">${escapeHtml(TAX)}</p>
          <p class="buy__sku">SKU ${escapeHtml(SKU)}</p>
        </div>
        <div class="buy__row">
          <div class="qty buy__qty" role="group" aria-label="Quantity">
            <button class="qty__b" type="button" data-step="-1" aria-label="One less" disabled>−</button>
            <output class="qty__n" id="pdp-qty" aria-live="polite" aria-label="Quantity">1</output>
            <button class="qty__b" type="button" data-step="1" aria-label="One more">+</button>
          </div>
          <button class="btn btn--solid buy__add" id="pdp-add" type="button" data-add="${addPayload(c)}" data-qty-from="#pdp-qty" data-unit="${p.price_min}" data-track="pdp_add_to_bag">Add to bag · <span class="btn__price" data-line-price>${price}</span></button>
        </div>
        <button class="btn btn--ghost btn--block buy__now" type="button" data-buy-now data-track="pdp_buy_now">Buy now</button>
        ${policyLine('buy__policy')}
        <div class="dlv">
          <p class="dlv__line"><span class="dlv__k">Delivery</span> ${needsInput('Delivery time')}</p>
          <form class="dlv__form" data-pin data-track="pdp_pincode_check" novalidate>
            <label class="dlv__label" for="pdp-pin">Check a pincode</label>
            <div class="dlv__row">
              <input class="dlv__in" id="pdp-pin" name="pin" type="text" inputmode="numeric" autocomplete="postal-code" maxlength="6" pattern="[1-9][0-9]{5}" required placeholder="6 digits" aria-describedby="pdp-pin-out">
              <button class="btn btn--ghost dlv__btn" type="submit">Check</button>
            </div>
            <p class="dlv__out" id="pdp-pin-out" data-pin-out aria-live="polite"></p>
          </form>
        </div>
        ${payMarks()}
        <div class="buy__help">
          <p>Questions? <a class="buy__wa" href="${ask(`Hi ExclusiveLane, I have a question about the ${NAME} (${SKU})`)}" target="_blank" rel="noopener" data-track="pdp_whatsapp" data-track-value="question">${icon.whatsapp()} WhatsApp ${escapeHtml(brand.contact.whatsapp)}<span class="visually-hidden"> (opens WhatsApp)</span></a></p>
          <p>For bulk orders: <a class="buy__wa" href="${ask(`Hi ExclusiveLane, I would like to place a bulk order for the ${NAME} (${SKU})`)}" target="_blank" rel="noopener" data-track="pdp_whatsapp" data-track-value="bulk">${icon.whatsapp()} WhatsApp ${escapeHtml(brand.contact.whatsapp)}<span class="visually-hidden"> (opens WhatsApp)</span></a></p>
        </div>
        <button class="buy__share" type="button" data-share data-track="pdp_share">${share} Share</button>
      </div>
      <p class="pdp__note"><span class="pdp__mark" aria-hidden="true"></span>${escapeHtml(NOTES[2])}</p>
    </div>
  </div>
  <script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
</section>`;
}

/* ---------- Zoom dialog (built on first open; same-document View Transition where supported) ---------- */
function zoomer(buttons, galleryGo, name) {
  let root = null, rail = null, nEl = null, opener = null, cur = 0, io = null;
  const n = buttons.length;
  const html = document.documentElement;
  const build = () => {
    root = document.createElement('div');
    root.className = 'zoom';
    root.dataset.section = 'pdp-zoom';
    root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-label', `Photos of ${name}`);
    root.hidden = true;
    root.innerHTML = `<div class="zoom__top"><p class="zoom__n t-num"><span data-zn>1</span> / ${n}</p>
      <button class="icon-btn zoom__x" type="button" data-zoom-close>${icon.close()}<span class="visually-hidden">Close photos</span></button></div>
      <ul class="zoom__rail" role="list">${buttons.map((b, i) => `<li class="zoom__s${b.dataset.fit === 'contain' ? ' zoom__s--white' : ''}"><img src="${b.dataset.full}" width="${b.dataset.w}" height="${b.dataset.h}" alt="${escapeHtml(b.querySelector('img')?.alt || '')}" loading="${i === 0 ? 'eager' : 'lazy'}" decoding="async"></li>`).join('')}</ul>
      <button class="icon-btn zoom__step zoom__step--prev" type="button" data-zstep="-1" aria-label="Previous photo">${icon.chevron()}</button>
      <button class="icon-btn zoom__step zoom__step--next" type="button" data-zstep="1" aria-label="Next photo">${icon.chevron()}</button>`;
    document.body.append(root);
    rail = root.querySelector('.zoom__rail');
    nEl = root.querySelector('[data-zn]');
    root.querySelector('[data-zoom-close]').addEventListener('click', close);
    root.querySelectorAll('[data-zstep]').forEach((b) => b.addEventListener('click', () => go(cur + Number(b.dataset.zstep))));
    io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { cur = [...rail.children].indexOf(e.target); nEl.textContent = cur + 1; }
    }), { root: rail, threshold: 0.6 });
    [...rail.children].forEach((s) => io.observe(s));
    root.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { e.preventDefault(); close(); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1); }
      else if (e.key === 'Tab') { // focus stays inside: close, previous, next
        const f = [...root.querySelectorAll('button')];
        const i = f.indexOf(document.activeElement);
        e.preventDefault();
        f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
      }
    });
  };
  const go = (i, instant = false) => {
    cur = Math.max(0, Math.min(n - 1, i));
    rail.scrollTo({ left: rail.children[cur].offsetLeft, behavior: instant || prefersReduced() ? 'instant' : 'smooth' });
    nEl.textContent = cur + 1;
  };
  const vt = (fn) => (document.startViewTransition && !prefersReduced() ? document.startViewTransition(fn) : (fn(), null));
  function open(i, btn) {
    if (!root) build();
    opener = btn;
    const from = btn.querySelector('img');
    const show = () => {
      if (from) from.style.viewTransitionName = '';
      root.hidden = false;
      html.classList.add('dialog-open');
      dispatchEvent(new CustomEvent('dialog:change'));
      stopScroll();
      go(i, true);
      const to = rail.children[i]?.querySelector('img');
      if (to) to.style.viewTransitionName = 'pdp-zoom';
      root.querySelector('[data-zoom-close]').focus({ preventScroll: true });
    };
    if (from) from.style.viewTransitionName = 'pdp-zoom';
    const t = vt(show);
    const clear = () => rail.querySelectorAll('img').forEach((m) => { m.style.viewTransitionName = ''; });
    if (t) t.finished.then(clear, clear); else clear();
  }
  function close() {
    if (!root || root.hidden) return;
    const at = cur;
    const shut = () => {
      root.hidden = true;
      html.classList.remove('dialog-open');
      dispatchEvent(new CustomEvent('dialog:change'));
      startScroll();
      galleryGo(at, true);
      (buttons[at] || opener)?.focus?.({ preventScroll: true });
    };
    const t = vt(shut);
    t?.finished.catch(() => {});
  }
  return { open };
}

export function mount(el) {
  promote(el);
  noteViewed(el.dataset.handle);

  /* Quantity 1–5: the Add buttons read it (data-qty-from), and their price follows it (here and in the phone bar). */
  const out = el.querySelector('#pdp-qty');
  const less = el.querySelector('[data-step="-1"]'), more = el.querySelector('[data-step="1"]');
  const unit = Number(el.querySelector('#pdp-add')?.dataset.unit) || 0;
  const setQty = (q) => {
    out.value = String(q);
    less.disabled = q <= 1; more.disabled = q >= MAX_QTY;
    const label = formatPrice(unit * q);
    document.querySelectorAll('[data-qty-from="#pdp-qty"]').forEach((b) => {
      const s = b.querySelector('[data-line-price]');
      if (s && s.textContent !== label) s.textContent = label;
      try { const d = JSON.parse(b.dataset.add); d.qty = q; b.dataset.add = JSON.stringify(d); } catch { /* keep the payload */ } // the event's qty (lib/track.js)
    });
  };
  [less, more].forEach((b) => b.addEventListener('click', () => setQty(Math.max(1, Math.min(MAX_QTY, (Number(out.value) || 1) + Number(b.dataset.step))))));

  /* Gallery: a native scroll-snap rail; dots and the count (phones), thumbnails and arrows (≥ 768) follow it. */
  const rail = el.querySelector('.gal__rail');
  const slides = [...rail.children];
  const dots = [...el.querySelectorAll('.gal__dots li')];
  const thumbs = [...el.querySelectorAll('[data-gal-go]')];
  const nEl = el.querySelector('[data-gal-n]');
  const prev = el.querySelector('[data-gal-step="-1"]'), next = el.querySelector('[data-gal-step="1"]');
  const zooms = [...el.querySelectorAll('[data-zoom]')];
  let cur = 0;
  const show = (i) => {
    if (i === cur && nEl.textContent === String(i + 1)) return;
    cur = i;
    nEl.textContent = i + 1;
    dots.forEach((d, k) => d.classList.toggle('is-on', k === i));
    thumbs.forEach((t, k) => {
      if (k === i) { t.setAttribute('aria-current', 'true'); t.tabIndex = 0; } else { t.removeAttribute('aria-current'); t.tabIndex = -1; }
    });
    zooms.forEach((z, k) => { z.tabIndex = k === i ? 0 : -1; }); // the photos' one Tab stop follows the photo shown
    prev.disabled = i <= 0; next.disabled = i >= slides.length - 1;
  };
  const go = (i, instant = false) => {
    const k = Math.max(0, Math.min(slides.length - 1, i));
    rail.scrollTo({ left: slides[k].offsetLeft, behavior: instant || prefersReduced() ? 'instant' : 'smooth' });
    show(k);
  };
  const sio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) show(slides.indexOf(e.target)); }), { root: rail, threshold: 0.6 });
  slides.forEach((s) => sio.observe(s));
  thumbs.forEach((t) => t.addEventListener('click', () => go(Number(t.dataset.galGo))));
  [prev, next].forEach((b) => b.addEventListener('click', () => go(cur + Number(b.dataset.galStep))));
  // Roving keys: ← / → on the focused photo or thumbnail step the photos and keep focus on the matching control.
  const keyStep = (list) => (e) => {
    const i = list.indexOf(e.currentTarget);
    const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: list.length - 1 }[e.key];
    if (to == null) return;
    e.preventDefault();
    const k = Math.max(0, Math.min(list.length - 1, to));
    go(k);
    list[k].focus({ preventScroll: true });
  };
  thumbs.forEach((t) => t.addEventListener('keydown', keyStep(thumbs)));
  zooms.forEach((z) => z.addEventListener('keydown', keyStep(zooms)));

  const name = el.querySelector('#pdp-h')?.textContent.trim() || '';
  const zoom = zoomer(zooms, go, name);
  zooms.forEach((b) => b.addEventListener('click', () => zoom.open(Number(b.dataset.zoom), b)));

  /* Pincode: the delivery time is not in source (3–5 vs 7–10 business days, client Q2, Q13) and no serviceability list
     exists, so a valid PIN gets the shipping facts that hold for all of India, said as such (fix round 1, facts B3), and
     the line above keeps the one placeholder. */
  const form = el.querySelector('[data-pin]');
  const pinOut = el.querySelector('[data-pin-out]');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const pin = form.querySelector('input').value.trim();
    pinOut.textContent = /^[1-9][0-9]{5}$/.test(pin)
      ? 'Same for every pincode in India: free shipping on prepaid orders · COD shipping flat ₹49 · delivery time as above.'
      : 'Enter a 6-digit pincode.';
  });

  /* Share: the system sheet where there is one, else the link is copied. */
  el.querySelector('[data-share]')?.addEventListener('click', async () => {
    const url = location.href.split('#')[0];
    try {
      if (navigator.share) { await navigator.share({ title: name, url }); return; }
      await navigator.clipboard.writeText(url);
      toast('Link copied');
    } catch { /* the visitor closed the sheet */ }
  });
}
