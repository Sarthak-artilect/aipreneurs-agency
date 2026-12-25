// Shopify port: sections/main-product.liquid (blocks: breadcrumb, title, type, price, rating, gallery, variant
// swatches as product links, size picker, quantity, buy buttons, policy line, help + share, delivery card) +
// snippets/size-guide.liquid, snippets/share-sheet.liquid, snippets/media-zoom.liquid, snippets/sticky-atc.liquid.
// Product 1 · BUY BLOCK + Product 2 · Delivery and payment + Product 12 · the sticky buy bar (DESIGN-DIRECTION §5,
// CRO-SPEC P1–P12, P18, P19; first phone screen per the CRO-SPEC §5 pixel map). One template, driven by the handle.
// Phone (< 1024 px): title and price ABOVE the gallery (Kuru / Orthofeet order), the gallery 250 px tall (less on short
// phones, so Add to bag stays inside the first screen at 390 × 664 and 360 × 640: section.css) (tile 1 the
// pair on its series ground, swipe, dots, "1 / 10", tap to zoom), then colour, sizes in one row, fit line, quantity +
// "Add to bag · ₹5,499", "Buy now", the policy line: all inside 844 px, no sticky bar at load (live issue P-1).
// Desktop: gallery 7 columns as a 2-up grid, the info column 5 columns, sticky (its top is set so a column taller
// than the screen scrolls until its foot shows, then sticks).
// Picker: native radios (they select before the page's JS has loaded; sold-out sizes are disabled, greyed and struck
// before the tap, from products.json `available`). The main button reads "Choose your size" until a size is set, and
// then "Add to bag · ₹5,499" (× quantity); tapped without a size it brings the sizes into view and says so (never a
// disabled button). "Buy now" is the outline secondary (toast: checkout is not part of this preview).
// Gallery images 2–10 are not fetched until the visitor swipes (phones; then only the next tile ahead) or until the
// grid is laid out (desktop, lazy) (§4 budget: product first screen ≤ 60 KB). Desktop shows tiles 1–6 in the 2-up
// grid and "See all 10 photos", which opens the zoom viewer (the worn shots and the brand cards live only there), so
// Measured arrives sooner; the phone swipe gallery shows every tile. Keyboard: one tab stop (the current tile, a
// roving tabindex); arrow keys move between tiles (phones: the track follows).
// A size chosen in the sticky bar's size step (the bag drawer) is written back to the size radio (bag:add), so the
// bar and the buy block always agree.
// Motion: none on the buy block (§3 "The buying path never waits"); the bar's 300 ms slide (lib/sticky-bar.js).
import { escapeHtml, formatPrice, img, srcset, route, linkAttrs, needsInput, LIVE_ORIGIN } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';
import { info, inSeries, priceHtml, ratingHtml, addPayload } from '../../lib/catalogue.js';
import { qtyStepper } from '../../lib/shell.js';
import { icon } from '../../lib/icons.js';
import { content } from '../../lib/product-content.js';
import grounds from '../../lib/grounds.json';
import { galleryAlt, sizeFitHtml } from '../../lib/pdp.js';
import { MAX_QTY, toast } from '../../lib/ui.js';
import { makeDialog } from '../../lib/dialog.js';
import { mountBar } from '../../lib/sticky-bar.js';
import { smoothScrollTo, prefersReduced } from '../../lib/motion-core.js';

const BLANK = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
/** The gallery tile's rendered width: the whole phone screen; a 2-up grid tile in 7 of 12 columns on desktop. */
export const GALLERY_SIZES = '(min-width: 1440px) 380px, (min-width: 1024px) 27vw, 100vw';
const COVER = new Set([1, 4]); // the pair and the side view: product centred on a plain ground, so a crop only trims ground

const bagItem = (x, size, qty) => ({ handle: x.handle, title: x.name, price: x.price, img: `${x.img}-480.webp`, series: x.series.key, qty, size: `UK ${size}` });

function gallery(x, c) {
  const n = c.galleryOrder.length;
  const slides = c.galleryOrder.map((k, i) => {
    const base = `${x.handle}-${k}`;
    const alt = galleryAlt(x, k);
    const first = i === 0;
    const media = first
      ? `src="${img(`${base}-780.webp`)}" srcset="${srcset(base, [780, 1200])}" sizes="${GALLERY_SIZES}" fetchpriority="high" decoding="async"`
      : `src="${BLANK}" data-src="${img(`${base}-780.webp`)}" data-srcset="${srcset(base, [780, 1200])}" sizes="${GALLERY_SIZES}" decoding="async"`;
    return `<li class="gal__s${COVER.has(k) ? ' is-cover' : ''}" style="--g:${grounds[base] || 'var(--paper)'}"${first ? ' id="pdp-tile-1"' : ''} data-i="${i}">
        <button class="gal__btn" type="button" data-zoom="${i}" tabindex="${first ? 0 : -1}" data-track="product_zoom" data-track-value="${i + 1}"><img class="gal__img" ${media} width="1200" height="1500" alt="${escapeHtml(alt)}"><span class="visually-hidden">: open photo ${i + 1} of ${n} larger</span></button>
      </li>`;
  }).join('\n      ');
  return `<div class="pdp__gallery gal" data-gallery data-n="${n}">
    <ul class="gal__track" role="list" aria-label="Photos of ${escapeHtml(x.title)}. Arrow keys move between photos" data-gal-track>
      ${slides}
    </ul>
    <button class="btn btn--ghost gal__all" type="button" data-gal-all data-track="product_gallery_all">See all ${n} photos</button>
    <div class="gal__ui" aria-hidden="true">
      <span class="gal__dots">${c.galleryOrder.map((_, i) => `<span class="gal__dot${i ? '' : ' is-on'}"></span>`).join('')}</span>
      <span class="gal__count num"><span data-gal-n>1</span> / ${n}</span>
    </div>
  </div>`;
}

function swatches(x) {
  return `<div class="pdp__colour" data-series="${x.series.key}">
      <p class="pdp__label">Colour: <strong>${escapeHtml(x.colour)}</strong></p>
      <ul class="sw" role="list" aria-label="Colours of Silwer ${escapeHtml(x.series.name)}">
        ${inSeries(x.series.key).map((y) => {
          const pic = `<img src="${img(`${y.handle}-sw-96.webp`)}" width="48" height="48" alt="" decoding="async">`;
          return y.handle === x.handle
            ? `<li><span class="sw__a is-on" aria-current="true">${pic}<span class="visually-hidden">${escapeHtml(y.colour)}, shown</span></span></li>`
            : `<li><a class="sw__a" ${linkAttrs(y.path)} data-track="product_swatch" data-track-value="${y.handle}">${pic}<span class="visually-hidden">${escapeHtml(y.colour)}</span></a></li>`;
        }).join('')}
      </ul>
    </div>`;
}

function sizes(x) {
  return `<div class="pdp__sizes">
      <div class="pdp__sizehead">
        <p class="pdp__label" id="pdp-size-l">Size (${escapeHtml(brand.sizeSystem)})<span class="pdp__picked" role="status" aria-live="polite" data-size-picked></span></p>
        <button class="pdp__guide" type="button" data-guide-open aria-haspopup="dialog" aria-controls="pdp-guide" data-track="product_size_guide">${icon.ruler()}Size guide</button>
      </div>
      <div class="sizes" role="radiogroup" aria-labelledby="pdp-size-l" data-pdp-sizes>
        ${x.sizes.map((s) => `<label class="size${s.available ? '' : ' is-sold'}"><input class="size__in" type="radio" name="pdp-size" value="${escapeHtml(s.size)}"${s.available ? '' : ' disabled'} data-track="product_size" data-track-value="${escapeHtml(s.size)}">${escapeHtml(s.size)}${s.available ? '' : '<span class="visually-hidden"> (sold out)</span>'}</label>`).join('')}
      </div>
      <p class="pdp__fit">${escapeHtml(brand.fitLine)}</p>
    </div>`;
}

function delivery() {
  return `<section class="dlv" aria-labelledby="dlv-h">
      <h2 class="dlv__h" id="dlv-h">Delivery and payment</h2>
      <form class="dlv__form" data-pin data-track="product_pincode" novalidate>
        <label class="dlv__label" for="dlv-pin">Check delivery to your PIN code</label>
        <div class="dlv__row">
          <input class="dlv__in" id="dlv-pin" name="pin" inputmode="numeric" autocomplete="postal-code" maxlength="6" pattern="[1-9][0-9]{5}" required placeholder="e.g. 110001" aria-describedby="dlv-msg">
          <button class="btn btn--ghost dlv__go" type="submit">Check</button>
        </div>
        <div class="dlv__msg" id="dlv-msg" role="status" aria-live="polite" data-pin-msg></div>
      </form>
      ${'' /* the four trust facts (brand.trust), as the strip under the product button */}
      <ul class="dlv__list" role="list">
        <li><span class="dlv__ic">${icon.truck()}</span><span><strong>Free standard delivery</strong>, 5–7 working days · Express <span class="num">${formatPrice(199)}</span>, 3–4 working days. We aim to ship within 3 working days (Standard), 1 working day (Express).</span></li>
        <li><span class="dlv__ic">${icon.return()}</span><span><strong>10-day return or exchange</strong>, free reverse pickup (serviceable pin codes)</span></li>
        <li><span class="dlv__ic">${icon.shield()}</span><span><strong>90-day limited warranty</strong> on manufacturing defects</span></li>
        <li><span class="dlv__ic">${icon.cash()}</span><span><strong>Cash on Delivery</strong>: +<span class="num">${formatPrice(199)}</span> cash handling charge (non-refundable)</span></li>
      </ul>
      <p class="dlv__pay">${escapeHtml(brand.payment.line)}</p>
    </section>`;
}

/** The share sheet: Copy link, WhatsApp, Facebook, X, Pinterest, Email (as the live page offers), for the live URL. */
function share(x) {
  const url = `${LIVE_ORIGIN}${x.path}`;
  const u = encodeURIComponent(url), t = encodeURIComponent(x.title);
  const links = [
    ['whatsapp', 'WhatsApp', `https://wa.me/?text=${t}%20${u}`],
    ['facebook', 'Facebook', `https://www.facebook.com/sharer/sharer.php?u=${u}`],
    ['x', 'X', `https://twitter.com/intent/tweet?url=${u}&text=${t}`],
    ['pinterest', 'Pinterest', `https://www.pinterest.com/pin/create/button/?url=${u}&description=${t}`],
    ['email', 'Email', `mailto:?subject=${t}&body=${u}`],
  ];
  return `<div class="sheet pdp-share" id="pdp-share" role="dialog" aria-modal="true" aria-labelledby="pdp-share-h" hidden>
    <div class="sheet__scrim" data-dialog-close></div>
    <div class="sheet__panel">
      <div class="sheet__top"><p class="sheet__h" id="pdp-share-h">Share this pair</p><button class="icon-btn" type="button" data-dialog-close>${icon.close()}<span class="visually-hidden">Close</span></button></div>
      <ul class="pdp-share__list" role="list">
        <li><button class="pdp-share__a" type="button" data-copy="${escapeHtml(url)}" data-track="product_share" data-track-value="copy">Copy link</button></li>
        ${links.map(([k, label, href]) => `<li><a class="pdp-share__a" href="${escapeHtml(href)}" target="_blank" rel="noopener" data-track="product_share" data-track-value="${k}">${label}<span class="ext" aria-hidden="true">↗</span><span class="visually-hidden"> (opens ${label})</span></a></li>`).join('')}
      </ul>
      <p class="t-small">Links share the pair's page on silwer.in.</p>
    </div>
  </div>`;
}

function zoom(x, n) {
  return `<div class="sheet pdp-zoom" id="pdp-zoom" role="dialog" aria-modal="true" aria-label="Photos of ${escapeHtml(x.title)}, larger" hidden>
    <div class="sheet__scrim" data-dialog-close></div>
    <div class="pdp-zoom__panel">
      <div class="pdp-zoom__top"><p class="pdp-zoom__n num" aria-live="polite"><span data-zoom-n>1</span> / ${n}</p><button class="icon-btn" type="button" data-dialog-close>${icon.close()}<span class="visually-hidden">Close the photos</span></button></div>
      <div class="pdp-zoom__stage" data-zoom-stage><img class="pdp-zoom__img" src="${BLANK}" alt="" width="1200" height="1500" data-zoom-img></div>
      <div class="pdp-zoom__nav">
        <button class="btn btn--ghost" type="button" data-zoom-step="-1">Previous<span class="visually-hidden"> photo</span></button>
        <p class="pdp-zoom__hint">Tap the photo to zoom in</p>
        <button class="btn btn--ghost" type="button" data-zoom-step="1">Next<span class="visually-hidden"> photo</span></button>
      </div>
    </div>
  </div>`;
}

function guide(x, c) {
  return `<div class="sheet plp-size" id="pdp-guide" role="dialog" aria-modal="true" aria-labelledby="pdp-guide-h" hidden>
    <div class="sheet__scrim" data-dialog-close></div>
    <div class="sheet__panel">
      <div class="sheet__top"><p class="sheet__h" id="pdp-guide-h">Size guide</p><button class="icon-btn" type="button" data-dialog-close>${icon.close()}<span class="visually-hidden">Close the size guide</span></button></div>
      <div class="plp-size__in">${sizeFitHtml(x, c)}</div>
    </div>
  </div>`;
}

/** Product 12 · the sticky phone bar: thumb, "Ink Blue · UK 8" (or "Choose your size"), price, Add to bag. */
function bar(x) {
  return `<aside class="sbar sbar--pdp" data-sbar aria-label="Add ${escapeHtml(x.name)} to your bag" aria-hidden="true">
    <div class="sbar__in">
      <span class="sbar__thumb" data-series="${x.series.key}"><img src="${img(`${x.handle}-sw-96.webp`)}" width="48" height="48" alt="" loading="lazy" decoding="async"></span>
      <span class="sbar__meta"><span class="sbar__var" data-bar-var>Choose your size</span><span class="sbar__price num" data-bar-price>${formatPrice(x.price)}</span></span>
      <button class="btn btn--solid sbar__add" type="button" data-bar-add data-add="${addPayload(x)}" data-track="product_bar_sizes" data-add-track="product_bar_add">Add to bag</button>
    </div>
  </aside>`;
}

export function render({ handle }) {
  const x = info(handle);
  const c = content(handle);
  const series = x.series;
  return `<section class="pdp" id="buy" data-handle="${x.handle}" aria-labelledby="pdp-h">
  <div class="container pdp__grid">
    <div class="pdp__info" data-pdp-info>
      <div class="pdp__top">
        <nav class="pdp__crumb" aria-label="Breadcrumb"><ol role="list"><li><a href="${route('/') || './'}">Home</a></li><li><a ${linkAttrs(`/collections/all?series=${series.key}`)}>${series.name}</a></li><li aria-current="page">${escapeHtml(x.colour)}</li></ol></nav>
        <h1 class="pdp__h1" id="pdp-h"><span class="pdp__series">Silwer ${series.name}</span> — ${escapeHtml(x.colour)}</h1>
        <p class="pdp__type">${escapeHtml(series.type)}</p>
        <div class="pdp__pricerow">
          <p class="pdp__price">${priceHtml(x, { lg: true }).replace(/ (<s class="t-strike">.*)$/s, ' <span class="pdp__was">$1</span>') /* MRP and % off wrap as one */}</p>
          ${x.rating ? `<a class="pdp__rating" href="#reviews" data-track="product_reviews_jump">${ratingHtml(x.rating, { long: true })}</a>` : ''}
          <p class="pdp__tax">Inclusive of all taxes</p>
        </div>
      </div>
      <div class="pdp__pick">
        ${swatches(x)}
        ${sizes(x)}
        <div class="pdp__buyrow" data-pdp-buyrow>
          ${qtyStepper({ value: 1, max: MAX_QTY, label: 'Quantity', id: 'pdp-qty' }).replace('data-qty-step="-1"', 'data-qty-step="-1" data-track="product_qty" data-track-value="minus"').replace('data-qty-step="1"', 'data-qty-step="1" data-track="product_qty" data-track-value="plus"')}
          <button class="btn btn--solid btn--lg pdp__add" type="button" data-pdp-add data-track="product_choose_size">Choose your size</button>
        </div>
        <button class="btn btn--ghost btn--block pdp__now" type="button" data-pdp-now data-track="product_buy_now">Buy now</button>
        <button class="pdp__policy" type="button" data-promise-open aria-haspopup="dialog" aria-controls="promises" data-track="promise_open" data-track-value="product_buy">Free delivery in 5–7 working days · 10-day return or exchange, free pickup · COD +<span class="num">${formatPrice(199)}</span><span class="pdp__chev" aria-hidden="true">${icon.chevron()}</span><span class="visually-hidden"> · Our promises</span></button>
        <div class="pdp__help">
          <a class="pdp__wa" href="${brand.whatsapp.href}" target="_blank" rel="noopener" data-track="product_whatsapp">${icon.whatsapp()}<span>Questions about fit? <span class="pdp__u">WhatsApp us</span></span></a>
          <button class="pdp__share" type="button" data-share-open aria-haspopup="dialog" aria-controls="pdp-share" data-track="product_share" data-track-value="open">Share</button>
        </div>
        ${delivery()}
      </div>
    </div>
    ${gallery(x, c)}
  </div>
  ${guide(x, c)}
  ${share(x)}
  ${zoom(x, c.galleryOrder.length)}
  ${bar(x)}
</section>`;
}

/* ================================================================== behaviour */
const push = (o) => (window.dataLayer = window.dataLayer || []).push(o);
const load = (im) => { if (!im?.dataset.src) return; im.srcset = im.dataset.srcset; im.src = im.dataset.src; delete im.dataset.src; };

function mountGallery(el) {
  const gal = el.querySelector('[data-gallery]');
  const track = gal.querySelector('[data-gal-track]');
  const slides = [...track.children];
  const imgs = slides.map((s) => s.querySelector('img'));
  const dots = [...gal.querySelectorAll('.gal__dot')];
  const count = gal.querySelector('[data-gal-n]');
  const wide = matchMedia('(min-width: 1024px)');
  let cur = 0;
  // Desktop: the 2-up grid; every tile is a lazy image (the browser fetches them as they near the screen).
  const desk = () => { if (!wide.matches) return; imgs.forEach((im) => { if (im.dataset.src) { im.loading = 'lazy'; load(im); } }); };
  desk(); wide.addEventListener('change', desk);
  // Phones: the first touch or scroll of the track fetches the next tile; each new tile fetches the one after it.
  const ahead = () => load(imgs[cur + 1]);
  track.addEventListener('pointerdown', ahead, { once: true, passive: true });
  track.addEventListener('touchstart', ahead, { once: true, passive: true });
  track.addEventListener('focusin', ahead, { once: true });
  // Roving tabindex: the current tile is the one tab stop; arrows move (desktop: among the six shown)
  const btns = slides.map((s) => s.querySelector('.gal__btn'));
  let tab = 0;
  const go = (i) => {
    const last = (wide.matches ? Math.min(6, btns.length) : btns.length) - 1;
    i = Math.max(0, Math.min(last, i));
    if (i !== tab) { btns[tab].tabIndex = -1; btns[i].tabIndex = 0; tab = i; }
    btns[i].focus({ preventScroll: wide.matches });
    if (!wide.matches) track.scrollTo({ left: i * track.clientWidth, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  track.addEventListener('keydown', (e) => {
    const k = { ArrowRight: 1, ArrowDown: wide.matches ? 2 : 0, ArrowLeft: -1, ArrowUp: wide.matches ? -2 : 0, Home: -99, End: 99 }[e.key];
    if (!k) return;
    e.preventDefault();
    const i = btns.indexOf(document.activeElement);
    go(Math.abs(k) === 99 ? (k < 0 ? 0 : btns.length) : (i < 0 ? tab : i) + k);
  });
  let raf = 0;
  track.addEventListener('scroll', () => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      if (wide.matches) return;
      const i = Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
      if (i === cur || i < 0 || i >= slides.length) return;
      dots[cur]?.classList.remove('is-on'); dots[i]?.classList.add('is-on');
      cur = i; count.textContent = i + 1;
      if (i !== tab && !track.contains(document.activeElement)) { btns[tab].tabIndex = -1; btns[i].tabIndex = 0; tab = i; } // a swipe moves the tab stop too
      load(imgs[i]); load(imgs[i + 1]);
      push({ event: 'product_gallery_swipe', value: i + 1 });
    });
  }, { passive: true });

  // Zoom: a full-screen viewer of the 1200 px photos; tap the photo to zoom 2× around the tap point; Previous / Next.
  const zEl = el.querySelector('#pdp-zoom');
  const zImg = zEl.querySelector('[data-zoom-img]');
  const zN = zEl.querySelector('[data-zoom-n]');
  const stage = zEl.querySelector('[data-zoom-stage]');
  let zi = 0;
  const show = (i) => {
    zi = (i + slides.length) % slides.length;
    const src = imgs[zi];
    stage.classList.remove('is-zoomed');
    zImg.src = (src.dataset.src || src.currentSrc || src.src).replace(/-780\.webp$/, '-1200.webp');
    zImg.alt = src.alt;
    zN.textContent = zi + 1;
  };
  const dlg = makeDialog(zEl, { initialFocus: '[data-zoom-step="1"]' });
  track.addEventListener('click', (e) => { const b = e.target.closest('[data-zoom]'); if (b) { show(Number(b.dataset.zoom)); dlg.open(b); } });
  gal.querySelector('[data-gal-all]').addEventListener('click', (e) => { show(0); dlg.open(e.currentTarget); });
  zEl.addEventListener('click', (e) => { const s = e.target.closest('[data-zoom-step]'); if (s) show(zi + Number(s.dataset.zoomStep)); });
  zEl.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') show(zi + 1); if (e.key === 'ArrowLeft') show(zi - 1); });
  stage.addEventListener('click', (e) => {
    const r = stage.getBoundingClientRect();
    zImg.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
    stage.classList.toggle('is-zoomed');
  });
}

export function mount(el) {
  const x = info(el.dataset.handle);
  const sizesBox = el.querySelector('[data-pdp-sizes]');
  const picked = el.querySelector('[data-size-picked]');
  const add = el.querySelector('[data-pdp-add]');
  const now = el.querySelector('[data-pdp-now]');
  const qtyBox = el.querySelector('#pdp-qty');
  const barVar = el.querySelector('[data-bar-var]');
  const barPrice = el.querySelector('[data-bar-price]');
  const barAdd = el.querySelector('[data-bar-add]');
  let size = sizesBox.querySelector('input:checked')?.value || null; // a size tapped before this script ran is kept
  let qty = 1;
  let last = '';

  // One paint per state change: the main button, the bar (variant line, price, payload). DOM writes only on change.
  const paint = () => {
    const key = `${size}|${qty}`;
    if (key === last) return;
    last = key;
    const total = formatPrice(x.price * qty);
    if (size) {
      add.dataset.add = JSON.stringify(bagItem(x, size, qty));
      add.dataset.track = 'product_add';
      add.innerHTML = `Add to bag · <span class="num">${total}</span>`;
      barAdd.dataset.add = JSON.stringify(bagItem(x, size, qty));
      barAdd.dataset.track = 'product_bar_add';
      barVar.textContent = `${x.colour} · UK ${size}`;
      picked.classList.remove('is-ask');
      picked.innerHTML = `: <span class="num">UK ${size}</span>`;
    } else {
      delete add.dataset.add;
      add.dataset.track = 'product_choose_size';
      add.textContent = 'Choose your size';
      barAdd.dataset.add = JSON.stringify({ handle: x.handle, title: x.name, price: x.price, img: `${x.img}-480.webp`, series: x.series.key, qty });
      barAdd.dataset.track = 'product_bar_sizes';
      barVar.textContent = 'Choose your size';
      picked.textContent = '';
    }
    barPrice.textContent = total;
  };
  sizesBox.addEventListener('change', (e) => { if (e.target.name === 'pdp-size') { size = e.target.value; paint(); } });
  qtyBox?.addEventListener('qty:change', (e) => { qty = e.detail.qty; paint(); });

  // Without a size, the buy buttons point at the sizes: bring them into view and say so (never a disabled button). The
  // hint is written into the size label itself ("Size (UK / India): tap a size", bold slate, a status), so the fit line
  // under the sizes stays in view while the visitor chooses, and nothing below moves (fix round 2, B1).
  const askForSize = () => {
    if (!size && !picked.classList.contains('is-ask')) { picked.classList.add('is-ask'); picked.textContent = ': tap a size'; }
    const r = sizesBox.getBoundingClientRect();
    const first = sizesBox.querySelector('input:not(:disabled)');
    if (r.top < 64 || r.bottom > innerHeight - 24) smoothScrollTo(sizesBox, { offset: -160 });
    first?.focus({ preventScroll: true });
    if (!prefersReduced()) { sizesBox.classList.remove('is-asking'); void sizesBox.offsetWidth; sizesBox.classList.add('is-asking'); }
  };
  // The bar's size step (bag drawer) added this pair in a size: the page's picker takes that size too
  addEventListener('bag:add', (e) => {
    const it = e.detail?.item;
    const s = it?.handle === x.handle && String(it.size || '').replace(/^UK\s*/, '');
    if (!s || s === size) return;
    const radio = sizesBox.querySelector(`input[value="${CSS.escape(s)}"]`);
    if (!radio || radio.disabled) return;
    radio.checked = true; size = s; paint();
  });
  add.addEventListener('click', () => { if (!size) askForSize(); });
  now.addEventListener('click', () => (size ? toast('Buy now goes to checkout on silwer.in: checkout is not part of this preview') : askForSize()));
  paint();

  // The bar: on once the main buy row has scrolled out above; hidden over the footer and while a sheet or the bag is open.
  mountBar(el.querySelector('[data-sbar]'), el.querySelector('[data-pdp-buyrow]'));

  // Sheets: size guide, share
  const guideDlg = makeDialog(el.querySelector('#pdp-guide'));
  el.querySelector('[data-guide-open]').addEventListener('click', (e) => guideDlg.open(e.currentTarget));
  const shareDlg = makeDialog(el.querySelector('#pdp-share'));
  el.querySelector('[data-share-open]').addEventListener('click', (e) => shareDlg.open(e.currentTarget));
  el.querySelector('[data-copy]')?.addEventListener('click', (e) => {
    const url = e.currentTarget.dataset.copy;
    (navigator.clipboard?.writeText(url) || Promise.reject()).then(() => toast('Link copied'), () => toast(url));
  });

  // Pincode: 6 digits; the result states the delivery facts, and that serviceability by PIN is still a client question.
  const form = el.querySelector('[data-pin]');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('input');
    const msg = form.querySelector('[data-pin-msg]');
    const pin = input.value.trim();
    if (!/^[1-9][0-9]{5}$/.test(pin)) { input.setAttribute('aria-invalid', 'true'); msg.textContent = 'Please enter a 6-digit PIN code.'; input.focus(); return; }
    input.removeAttribute('aria-invalid');
    // Not a check that passed: the preview has no serviceability data, so it says so and states where-we-deliver facts.
    // "India only": content/pages__faq.md ("We currently ship within India only")
    msg.innerHTML = `<p>This preview cannot check PIN codes. How we deliver (India only): Standard free, 5–7 working days · Express ${formatPrice(199)}, 3–4 working days · COD +${formatPrice(199)}</p><p>${needsInput('Serviceability by PIN code and other payment methods')}</p>`;
  });

  // Desktop: the info column sticks at 96 px, or, when it is taller than the screen, as soon as its foot is in view.
  const col = el.querySelector('[data-pdp-info]');
  let top = null;
  const fit = () => {
    const t = Math.round(Math.min(96, innerHeight - col.offsetHeight - 24));
    if (t !== top) { top = t; col.style.setProperty('--pdp-top', `${t}px`); }
  };
  new ResizeObserver(fit).observe(col);
  addEventListener('resize', fit, { passive: true });

  mountGallery(el);
}
