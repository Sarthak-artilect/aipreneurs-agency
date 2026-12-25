// Shopify port: sections/main-product.liquid (media gallery filtered by the selected Color variant + buy form;
// blocks: title, rating, price, variant picker, compression snippet, buy buttons, policy notes).
// Product §5 rows 2–3 (+ the small compression meter from row 4), signature §4.7 "Colour-true gallery".
// Facts: title, price, options from source/products.json; "Inclusive of all taxes", "4.7 · 2708 Reviews", the
// highlights line and the return line verbatim from source/content/products__strapless-butt-lifting-bodysuit.md;
// shipping and COD lines from the shipping policy page (lib/brand.js), never the conflicting PDP wording (§6, P-C2).
// Colour → photo index: lib/curation.js COLOUR_GALLERY (made by looking at the photos; no variant mapping in source).
// Stock: per colour + size from the products.json variants (crawl snapshot). Sold-out sizes for the chosen colour are
// disabled with "Sold out"; a colour with no size available (Black) is marked sold out and cannot be added.
// Desktop infographics (lib/curation.js GALLERY_WIDE) are full-width tiles, placed after the photos, so labels read.
// Motion: choosing a swatch crossfades the gallery to that colour's photos (photos rise 16 px, staggered, --t-base);
// the swatch ring glides to the chosen colour. Reduced motion: instant swap. Phone: a short swipe rail of whole 3:4
// photos (the next one peeks), so title, price, rating, size and "Add to bag" fit the 390 x 844 first screen.
// "Add to bag" / "Buy now" are UI only (lib/ui.js).
import { getProduct, productImages, imgTag, escapeHtml, linkAttrs, lqipStyle, img, client } from '../../lib/data.js';
import { cardData, ratingOf, swatchColour, optionValues, COLOUR_GALLERY, GALLERY_WIDE } from '../../lib/curation.js';
import { compressionMeter, LEVELS } from '../../lib/compression.js';
import { policies, brand } from '../../lib/brand.js';
import { addToBag, toast } from '../../lib/ui.js';
import { gsap, prefersReduced, smoothScrollTo } from '../../lib/motion.js';
import { initSizeSheet, setSheetHooks } from '../../lib/sheet.js';

export const HANDLE = 'strapless-butt-lifting-bodysuit';

// source/content/products__strapless-butt-lifting-bodysuit.md (verbatim)
const TAXES = 'Inclusive of all taxes';
const HIGHLIGHT = 'Seamless, strapless, and made to move with you, not against you.';
const RETURN_LINE = 'This product is not eligible for return or exchange due to hygiene and safety reasons.';
const GREAT_FOR = 'Daily use and special events with flexible shaping.';

const p = getProduct(HANDLE);
const c = cardData(p);
const COLOURS = optionValues(p, 'Color');
const SIZES = optionValues(p, 'Size');
const ALL = productImages(p);
const byIndex = (i) => ALL.find((m) => m.file === `${HANDLE}-${i}.webp`);

const WIDE = new Set(GALLERY_WIDE[HANDLE] || []);

/** Photos for a colour, with alt text from the product name, the colour option and a view count.
 *  Infographics (wide tiles) go after the photos so the 2-up desktop grid never leaves a hole. */
function shotsFor(colour) {
  const idx = COLOUR_GALLERY[HANDLE]?.[colour] || [];
  const order = [...idx.filter((i) => !WIDE.has(i)), ...idx.filter((i) => WIDE.has(i))];
  const list = order.map((i) => { const m = byIndex(i); return m && { ...m, wide: WIDE.has(i) }; }).filter(Boolean);
  return list.map((m, i) => ({ ...m, alt: `${c.name} in ${colour}, view ${i + 1} of ${list.length}` }));
}

/* Availability per colour + size from the variants (titles are option values joined by " / " in option order). */
const optIdx = (name) => (p.options || []).findIndex((o) => o.name.toLowerCase() === name);
const AVAIL = new Map();
for (const v of p.variants || []) {
  const parts = String(v.title || '').split(' / ');
  AVAIL.set(`${parts[optIdx('color')]}|${parts[optIdx('size')]}`, !!v.available);
}
const isSold = (colour, size) => AVAIL.get(`${colour}|${size}`) === false;
const colourSold = (colour) => SIZES.length > 0 && SIZES.every((s) => isSold(colour, s));
const sizeChip = (s, colour) => {
  const sold = isSold(colour, s);
  return `<label class="sheet__chip${sold ? ' is-sold' : ''}"><input type="radio" name="pdp-size" value="${escapeHtml(s)}"${sold ? ' disabled' : ''}><span>${escapeHtml(s)}${sold ? ' <small>Sold out</small>' : ''}</span></label>`;
};

/* Shared PDP state (the bag bar and the size sheet read and write it). */
const listeners = new Set();
export const pdp = {
  handle: HANDLE, name: c.name, price: c.price,
  state: { colour: COLOURS[0], size: null, soldOut: colourSold(COLOURS[0]) },
  on(fn) { listeners.add(fn); return () => listeners.delete(fn); },
  emit() { listeners.forEach((fn) => fn({ ...this.state })); },
  setSize: null, add: null,
};

const SIZES_ATTR = '(min-width: 1024px) 30vw, (min-width: 768px) 62vw, 100vw';
const shot = (m, i, wide) => `
      <li class="pdp__shot${wide ? ' pdp__shot--wide' : ''}${m.wide ? ' pdp__shot--info' : ''}"${lqipStyle(m.file)}>
        ${imgTag(m, { sizes: wide ? '(min-width: 1024px) 60vw, (min-width: 768px) 62vw, 100vw' : SIZES_ATTR,
          eager: i < 2, priority: i === 0 ? 'high' : 'low', cls: 'pdp__img' })}
      </li>`;
const track = (colour) => {
  const s = shotsFor(colour);
  // The first photo spans both columns when the 2-up photos would otherwise leave an odd one out.
  const leadWide = s.filter((m) => !m.wide).length % 2 === 1;
  return s.map((m, i) => shot(m, i, m.wide || (i === 0 && leadWide))).join('');
};

const jsonLd = () => {
  const r = ratingOf(HANDLE);
  return JSON.stringify({
    '@context': 'https://schema.org', '@type': 'Product',
    name: c.name, brand: { '@type': 'Brand', name: brand.name },
    image: shotsFor(COLOURS[0]).slice(0, 3).map((m) => new URL(m.src, location.href).href),
    offers: { '@type': 'Offer', price: String(p.price_min), priceCurrency: client.currency || 'INR', url: `${client.liveOrigin}/products/${HANDLE}` },
    ...(r ? { aggregateRating: { '@type': 'AggregateRating', ratingValue: r.value, reviewCount: r.count } } : {}),
  }).replace(/</g, '\\u003c');
};

export function render() {
  const r = ratingOf(HANDLE);
  const first = shotsFor(COLOURS[0]);
  return `
<section class="pdp" aria-labelledby="pdp-title">
  <div class="container pdp__inner">
    <nav class="pdp__crumbs" aria-label="Breadcrumb">
      <ol role="list">
        <li><a class="link-underline" ${linkAttrs('/')}>Home</a></li>
        <li><a class="link-underline" ${linkAttrs('/collections/shapewear')}>Shapewear</a></li>
        <li aria-current="page">${escapeHtml(c.name)}</li>
      </ol>
    </nav>

    <div class="pdp__gallery" data-gallery>
      <h2 class="visually-hidden" id="pdp-photos-h">Photos, <span data-colour-name>${escapeHtml(COLOURS[0])}</span></h2>
      <p class="pdp__showing t-count" aria-live="polite">Showing <span data-show-colour>${escapeHtml(COLOURS[0])}</span> · <span data-show-n>${first.length}</span> photos</p>
      <div class="pdp__stage" data-stage>
        <ul class="pdp__track" role="list" tabindex="0" aria-labelledby="pdp-photos-h" data-track>${track(COLOURS[0])}</ul>
      </div>
      <p class="pdp__count t-count" aria-hidden="true"><span data-count-i>1</span> / <span data-count-n>${first.length}</span></p>
    </div>

    <div class="pdp__buy" data-buy>
      <div class="pdp__buyin">
        <p class="pdp__kicker"><span class="t-eyebrow">${escapeHtml(p.category || 'Bodysuit')}</span>${c.airflow ? '<a class="tag" href="#airflow">Airflow+<span class="visually-hidden">: what it means</span></a>' : ''}</p>
        <h1 class="pdp__title" id="pdp-title">${escapeHtml(c.name)}</h1>
        <p class="pdp__line">${escapeHtml(HIGHLIGHT)}</p>
        <div class="pdp__pricerow">
          <p class="pdp__price"><span class="t-price">${c.price}</span> <span class="pdp__tax">${TAXES}</span></p>
          ${r ? `<a class="pdp__rating" href="#reviews"><span aria-hidden="true">★ ${escapeHtml(r.value)} · ${escapeHtml(r.count)} Reviews</span><span class="visually-hidden">Rated ${escapeHtml(r.value)}, ${escapeHtml(r.count)} reviews. Go to reviews</span></a>` : ''}
        </div>

        <form class="pdp__form" data-form novalidate>
          <fieldset class="pdp__field pdp__field--colour">
            <legend class="pdp__legend">Colour: <strong data-colour-label>${escapeHtml(COLOURS[0])}</strong><span class="pdp__soldtag" data-colour-sold${colourSold(COLOURS[0]) ? '' : ' hidden'}> · Sold out</span></legend>
            <div class="pdp__swatches" data-swatches>
              <span class="pdp__swring" aria-hidden="true" data-swring></span>
              ${COLOURS.map((n, i) => `
              <label class="pdp__sw${colourSold(n) ? ' is-sold' : ''}" title="${escapeHtml(n)}${colourSold(n) ? ' · Sold out' : ''}">
                <input type="radio" name="pdp-colour" value="${escapeHtml(n)}"${i === 0 ? ' checked' : ''}>
                <span class="pdp__swdot" style="--sw:${swatchColour(n)}"></span>
                <span class="visually-hidden">${escapeHtml(n)}${colourSold(n) ? ', sold out' : ''}</span>
              </label>`).join('')}
            </div>
          </fieldset>

          <fieldset class="pdp__field" data-size-field aria-describedby="pdp-size-err">
            <legend class="pdp__legend">Size: <strong data-size-label>Select</strong></legend>
            <button class="pdp__guide" type="button" data-size-sheet="${HANDLE}" data-mode="guide" aria-haspopup="dialog">Size guide</button>
            <div class="sheet__chips pdp__sizes">
              ${SIZES.map((s) => sizeChip(s, COLOURS[0])).join('')}
            </div>
            <p class="pdp__err" id="pdp-size-err" data-size-err hidden>Choose a size first</p>
          </fieldset>

          ${c.compression ? `<div class="pdp__cm">
            <div class="pdp__cmhead">
              <p class="t-count">Compression level: ${escapeHtml(LEVELS.find((l) => l.key === c.compression)?.label || '')}</p>
              <a class="pdp__cmlink" href="#fit">What this means</a>
            </div>
            ${compressionMeter(c.compression, { size: 'lg' })}
            <div class="pdp__day">
              <span class="pdp__daymark t-count" aria-hidden="true">9 AM</span>
              <p class="pdp__great"><strong>Great for:</strong> ${escapeHtml(GREAT_FOR)}</p>
              <span class="pdp__daymark t-count" aria-hidden="true">9 PM</span>
            </div>
          </div>` : ''}

          <div class="pdp__actions" data-actions>
            <button class="btn btn--solid btn--block" type="submit" data-add>Add to bag</button>
            <button class="btn btn--ghost btn--block" type="button" data-buy-now>Buy now</button>
          </div>
        </form>

        <ul class="pdp__notes" role="list">
          <li>${escapeHtml(policies.shipping.summary)}</li>
          <li>${escapeHtml(RETURN_LINE)}</li>
          <li>${escapeHtml(policies.shipping.cod)}</li>
        </ul>
        <p class="pdp__help">
          <a class="link-underline" href="#details">Shipping &amp; returns details</a>
          <a class="link-underline" href="${brand.contact.whatsappHref}" target="_blank" rel="noopener">Fit question? WhatsApp ${escapeHtml(brand.contact.whatsapp)}<span class="visually-hidden"> (opens in a new tab)</span></a>
        </p>
      </div>
    </div>
  </div>
  <script type="application/ld+json">${jsonLd()}</script>
</section>`;
}

export function mount(el) {
  initSizeSheet();
  const stage = el.querySelector('[data-stage]');
  const trackEl = el.querySelector('[data-track]');
  const gallery = el.querySelector('[data-gallery]');
  const countI = el.querySelector('[data-count-i]');
  const countN = el.querySelector('[data-count-n]');
  const colourLabel = el.querySelector('[data-colour-label]');
  const colourName = el.querySelector('[data-colour-name]');
  const sizeLabel = el.querySelector('[data-size-label]');
  const sizeField = el.querySelector('[data-size-field]');
  const err = el.querySelector('[data-size-err]');
  const ring = el.querySelector('[data-swring]');
  const swatches = el.querySelector('[data-swatches]');
  const form = el.querySelector('[data-form]');
  const showColour = el.querySelector('[data-show-colour]');
  const showN = el.querySelector('[data-show-n]');
  const colourSoldTag = el.querySelector('[data-colour-sold]');
  const addBtn = el.querySelector('[data-add]');
  const buyBtn = el.querySelector('[data-buy-now]');
  const sizesBox = el.querySelector('.pdp__sizes');
  const desktop = matchMedia('(min-width: 1024px)');

  /* Loaded photos drop their LQIP background. */
  const markLoaded = (root) => root.querySelectorAll('.pdp__img').forEach((im) => {
    const done = () => im.closest('.pdp__shot')?.classList.add('is-loaded');
    if (im.complete && im.naturalWidth) done(); else im.addEventListener('load', done, { once: true });
  });
  markLoaded(trackEl);

  /* Counter (phones/tablets): which photo is in view. */
  let raf = 0;
  const updateCount = () => {
    raf = 0;
    const first = trackEl.children[0];
    if (!first) return;
    const step = first.getBoundingClientRect().width || 1;
    const i = Math.min(trackEl.children.length, Math.round(trackEl.scrollLeft / step) + 1);
    countI.textContent = String(i);
  };
  trackEl.addEventListener('scroll', () => { raf ||= requestAnimationFrame(updateCount); }, { passive: true });

  /* Swatch ring glides to the chosen colour (CSS transition --t-base; none under reduced motion). */
  const placeRing = () => {
    const on = swatches.querySelector('input:checked')?.closest('.pdp__sw');
    if (!on) return;
    ring.style.transform = `translateX(${on.offsetLeft}px)`;
    ring.style.width = `${on.offsetWidth}px`;
    ring.classList.add('is-ready');
  };
  placeRing();
  addEventListener('resize', placeRing, { passive: true });
  document.fonts?.ready.then(placeRing);

  /* Colour → gallery crossfade. */
  let tl = null;
  function setColour(colour) {
    if (colour === pdp.state.colour) return;
    pdp.state.colour = colour;
    colourLabel.textContent = colour;
    colourName.textContent = colour;
    placeRing();
    applyStock(colour);
    const swap = () => {
      trackEl.innerHTML = track(colour);
      trackEl.scrollLeft = 0;
      countI.textContent = '1';
      countN.textContent = String(trackEl.children.length);
      showColour.textContent = colour;
      showN.textContent = String(trackEl.children.length);
      markLoaded(trackEl);
    };
    // Desktop: if the gallery top has scrolled away, bring the new photos into view.
    if (desktop.matches && gallery.getBoundingClientRect().top < -40) smoothScrollTo(gallery, { offset: -120 });
    tl?.progress(1);
    if (prefersReduced()) { swap(); pdp.emit(); return; }
    tl = gsap.timeline()
      .to(stage, { opacity: 0, duration: 0.24, ease: 'power1.in' })
      .add(swap)
      .set(stage, { opacity: 1 })
      .add(() => gsap.fromTo([...trackEl.children].slice(0, 4), { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.07, ease: 'expo.out', clearProps: 'opacity,transform' }));
    pdp.emit();
  }

  /* Stock for the chosen colour: rebuild the size chips, clear a size that is sold out in it, lock the buttons
     when the whole colour is sold out. */
  function applyStock(colour) {
    const sold = colourSold(colour);
    pdp.state.soldOut = sold;
    if (pdp.state.size && isSold(colour, pdp.state.size)) pdp.state.size = null;
    sizesBox.innerHTML = SIZES.map((s) => sizeChip(s, colour)).join('');
    if (pdp.state.size) sizesBox.querySelector(`input[value="${CSS.escape(pdp.state.size)}"]`).checked = true;
    sizeLabel.textContent = sold ? 'Sold out' : (pdp.state.size || 'Select');
    colourSoldTag.hidden = !sold;
    err.hidden = true;
    sizeField.classList.remove('is-error');
    addBtn.disabled = sold;
    buyBtn.disabled = sold;
    addBtn.textContent = sold ? `Sold out in ${colour}` : 'Add to bag';
  }
  setSheetHooks(HANDLE, {
    soldOut: () => SIZES.filter((s) => isSold(pdp.state.colour, s)),
    label: () => `${c.name}, ${pdp.state.colour}`,
  });

  /* Size, from the chips or from the shared size sheet. */
  function setSize(size) {
    if (!SIZES.includes(size) || isSold(pdp.state.colour, size)) return;
    pdp.state.size = size;
    sizeLabel.textContent = size;
    const input = el.querySelector(`input[name="pdp-size"][value="${CSS.escape(size)}"]`);
    if (input && !input.checked) input.checked = true;
    err.hidden = true;
    sizeField.classList.remove('is-error');
    pdp.emit();
  }
  pdp.setSize = setSize;

  form.addEventListener('change', (e) => {
    if (e.target.name === 'pdp-colour') setColour(e.target.value);
    if (e.target.name === 'pdp-size') setSize(e.target.value);
  });
  // The shared size sheet (lib/sheet.js) uses radios named "sheet-size": keep the buy panel in step.
  document.addEventListener('change', (e) => { if (e.target.name === 'sheet-size') setSize(e.target.value); });
  // When the sheet opens for this product, start it on the size already chosen here.
  document.addEventListener('click', (e) => {
    if (!e.target.closest(`[data-size-sheet="${HANDLE}"]`) || !pdp.state.size) return;
    const r = document.querySelector(`dialog.sheet[open] input[name="sheet-size"][value="${CSS.escape(pdp.state.size)}"]`);
    if (r && !r.disabled) { r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); }
  });

  /** Add to bag (UI only). Without a size: on the panel, show the message; from elsewhere, the caller decides. */
  pdp.add = () => {
    if (pdp.state.soldOut || !pdp.state.size || isSold(pdp.state.colour, pdp.state.size)) return false;
    addToBag(`${c.name}, ${pdp.state.colour} (${pdp.state.size})`);
    return true;
  };
  const needSize = () => {
    err.hidden = false;
    sizeField.classList.add('is-error');
    el.querySelector('input[name="pdp-size"]:not(:disabled)')?.focus();
  };
  form.addEventListener('submit', (e) => { e.preventDefault(); if (pdp.state.soldOut) return; if (!pdp.add()) needSize(); });
  buyBtn.addEventListener('click', () => {
    if (pdp.state.soldOut) return;
    if (!pdp.state.size) return needSize();
    toast('Checkout is not part of the concept preview');
  });

  /* Warm the first photo of every other colour in idle time, so a swatch tap never meets an empty frame. */
  const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 1200));
  const warm = () => COLOURS.slice(1).forEach((n) => {
    const m = shotsFor(n)[0];
    if (m) new Image().src = img(`960/${m.file}`);
  });
  if (document.readyState === 'complete') idle(warm); else addEventListener('load', () => idle(warm), { once: true });
}

