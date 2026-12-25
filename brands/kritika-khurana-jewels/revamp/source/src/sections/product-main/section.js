// Main product: gallery + buy panel + policy accordions. Shopify port: sections/main-product.liquid
// (blocks: breadcrumbs, share, title, price, variant_picker, buy_buttons (+ dynamic checkout), policy line,
// payment marks, delivery check (app block), gift text, icon-with-text x3, collapsible_tab x6).
// Buy block sits directly under the price (owner decision); the description lives in the "Description" accordion.
// Every fact is verbatim from products.json / source/content via lib/data.js.
// Gallery: vertical scroll-snap, sticky on desktop; horizontal swipe rail on phones; tap any photo to zoom.
// Hero moment: the name rises and one specular glint crosses the first photo (skipped under reduced motion).
// The first photo is the page's LCP, so it is never clipped, faded or scaled in: it paints as soon as it loads.
// Every product renders through this section (pages/product.js). Pieces sold in several options get an inline
// option picker (prices and sold-out states per variant); missing facts show needsInput placeholders.
// CRO: founder + press proof (sections/proof-line) right after the "Why" block.
import {
  getProduct, productImages, productCopy, priceLabel, escapeHtml, kern, linkAttrs, route,
  skyOf, skyName, lqipStyle, policies, brand, LIVE_ORIGIN, altFor, variantsOf, needsInput, payments, pdpTrustFor,
  formatPrice, MATERIAL_HOLD,
} from '../../lib/data.js';
import { render as proofLine } from '../proof-line/section.js';
import { optionWord } from '../../lib/card.js';
import { gsap, prefersReduced, lightSweep, stopScroll, startScroll, smoothScrollTo } from '../../lib/motion.js';
import { addToBag, toast } from '../../lib/ui.js';

const pad = (n) => String(n).padStart(2, '0');

// Thin line glyphs for the live "Why Kritika Khurana Jewels?" block (same stroke language as the trust strip).
const WHY_ICON = {
  hand: '<path d="M12 3l2.2 5.6L20 9l-4.5 3.8L17 19l-5-3.2L7 19l1.5-6.2L4 9l5.8-.4z"/>',
  repair: '<path d="M14.5 5.5a4 4 0 0 0-5 5L4 16l4 4 5.5-5.5a4 4 0 0 0 5-5l-2.6 2.6-2.4-.6-.6-2.4z"/>',
  gold: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/>',
};

// Art direction: open the gallery on the tightest jewellery crop (0-based source index), so the piece,
// not the face, fills the hero frame. Remaining photos keep their source order. Alt text is renumbered.
const LEAD = { medusa: 3 };
function galleryImages(p) {
  const src = productImages(p);
  const lead = LEAD[p.handle];
  const list = lead != null && src[lead] ? [src[lead], ...src.filter((_, i) => i !== lead)] : src;
  return list.map((im, i) => ({ ...im, alt: altFor(p, i, list.length) }));
}

function accordion(id, title, body, { summary, open = false, flag = false } = {}) {
  return `<details class="acc${flag ? ' acc--flag' : ''}" data-acc${open ? ' open' : ''}>
    <summary class="acc__sum" id="${id}">
      <span class="acc__title">${title}</span>
      ${summary ? `<span class="acc__hint mono">${escapeHtml(summary)}</span>` : ''}
      <span class="acc__icon" aria-hidden="true"></span>
    </summary>
    <div class="acc__body"><div class="acc__inner small">${body}</div></div>
  </details>`;
}
const lines = (arr) => `<ul class="acc__list" role="list">${arr.map((l) => `<li>${escapeHtml(l)}</li>`).join('')}</ul>`;
const fullPolicy = (path, label) => `<a class="acc__more link-underline mono" href="${LIVE_ORIGIN}${path}" target="_blank" rel="noopener">${label} <span aria-hidden="true">↗</span><span class="visually-hidden">(opens the live site)</span></a>`;

export function render({ handle = 'medusa' } = {}) {
  const p = getProduct(handle);
  if (!p) return `<section class="pdp"><p class="needs-input">[product ${escapeHtml(handle)} — needs client input]</p></section>`;
  const imgs = galleryImages(p);
  const n = imgs.length;
  const copy = productCopy(p);
  const sky = skyOf(p);
  const skyCol = sky === 'luna' ? '/collections/luna' : '/collections/solaris';
  const vs = variantsOf(p);
  const multi = vs.length > 1;
  const first = vs.find((v) => v.available) || vs[0];
  // Multi-option pieces show the selected option's price (it changes with the pick); one-option pieces their price.
  const price = multi && first ? formatPrice(first.price) : priceLabel(p);
  const t = escapeHtml(p.title);
  const why = pdpTrustFor(p);

  return `
<section class="pdp" aria-labelledby="pdp-title" data-pdp>
  <div class="container pdp__grid">
    <div class="pdp__gallery" data-gallery>
      <div class="pdp__viewer">
        <ul class="pdp__track" role="list" tabindex="0" aria-label="${t} photos, ${n} views. Scroll to see more, select one to zoom" data-track data-lenis-prevent>
          ${imgs.map((im, i) => `<li class="pdp__slide" data-slide>
            <button class="pdp__zoomable" type="button" data-zoom="${i}" aria-label="Zoom: ${escapeHtml(im.alt)}">
              <span class="pdp__media${i === 0 ? ' pdp__media--hero' : ''}" data-sweep${lqipStyle(im.file)}>
                <span class="pdp__idx mono" aria-hidden="true">${pad(i + 1)} / ${pad(n)}</span>
                ${i === 0 ? '<span class="pdp__glint" aria-hidden="true"></span>' : ''}
                <img src="${im.src}" width="${im.width}" height="${im.height}" alt="${escapeHtml(im.alt)}" sizes="(min-width: 900px) ${i < 2 ? 28 : 18}vw, 82vw" ${i === 0 ? 'fetchpriority="high"' : i === 1 ? 'loading="eager"' : 'loading="lazy"'} decoding="async">
              </span>
            </button>
          </li>`).join('')}
        </ul>
        <div class="pdp__hud mono" aria-hidden="true">
          <span class="pdp__count"><span data-cur>01</span> / ${pad(n)}</span>
          <span class="pdp__hint">Tap to zoom</span>
        </div>
        <div class="pdp__dots" aria-hidden="true">${imgs.map((_, i) => `<span${i === 0 ? ' class="is-on"' : ''}></span>`).join('')}<span class="pdp__dots-n mono"><span data-cur2>1</span>/${n}</span></div>
      </div>
    </div>

    <div class="pdp__panel">
      <div class="pdp__top">
        <nav class="pdp__crumbs mono" aria-label="Breadcrumb">
          <ol role="list">
            <li><a href="${route('/')}">Home</a></li>
            ${sky ? `<li><a ${linkAttrs(skyCol)}>${skyName(sky)}</a></li>` : ''}
            <li aria-current="page">${t}</li>
          </ol>
        </nav>
        <button class="pdp__share mono" type="button" data-share aria-label="Share ${t}">
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path d="M12 15V4M7.5 8.5 12 4l4.5 4.5M5 13v6h14v-6" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
          <span>Share</span>
        </button>
      </div>
      <p class="pdp__sky mono"><span class="card__dot card__dot--${sky || 'sol'}" aria-hidden="true"></span>${skyName(sky)} · ${escapeHtml(p.category || '')}</p>
      <div class="pdp__head">
        <h1 class="pdp__title" id="pdp-title" data-title>${kern(p.title)}</h1>
        <p class="pdp__price price" data-price>${price}</p>
        ${multi && p.price_min !== p.price_max ? `<p class="pdp__range mono">${priceLabel(p)} across options</p>` : ''}
      </div>

      <form class="pdp__buy" data-buy novalidate aria-label="Buy ${t}">
        ${multi ? `<fieldset class="pdp__vars">
          <legend class="visually-hidden">${escapeHtml(vs[0].option || 'Option')}: choose a ${escapeHtml(optionWord(vs[0].option))}</legend>
          <div class="pdp__vars-head" aria-hidden="true"><span class="eyebrow">${escapeHtml(vs[0].option || 'Option')}</span>${copy.size && !/^size$/i.test(vs[0].option || '') ? `<span class="pdp__vars-size mono"><span class="eyebrow">Size</span> ${escapeHtml(copy.size)}</span>` : ''}</div>
          <div class="pdp__var-list${vs.length > 6 ? ' pdp__var-list--grid' : ''}">
            ${vs.map((v) => `<label class="pdp__var${v.available ? '' : ' is-out'}">
              <input type="radio" name="variant" value="${v.id}" data-price="${v.price}"${v.id === first?.id ? ' checked' : ''}${v.available ? '' : ' disabled'}>
              <span>${escapeHtml(v.label)}${v.available ? '' : ' <em class="pdp__var-out">sold out</em>'}</span>
            </label>`).join('')}
          </div>
          ${copy.size ? `<p class="visually-hidden">Size: ${escapeHtml(copy.size)}</p>` : ''}
        </fieldset>`
        : `<p class="pdp__opt mono"><span class="eyebrow">Size</span><span>${copy.size ? escapeHtml(copy.size) : needsInput('size')}</span></p>`}
        <div class="pdp__row">
          <div class="qty" role="group" aria-label="Quantity">
            <button type="button" data-qty="-1" aria-label="Decrease quantity">−</button>
            <output class="mono" data-qty-out aria-live="polite" aria-label="Quantity">1</output>
            <button type="button" data-qty="1" aria-label="Increase quantity">+</button>
          </div>
          <button class="btn btn--solid pdp__add" type="submit" data-add-main${p.available ? '' : ' disabled'}>
            ${p.available ? `Add to bag <span class="pdp__add-price mono" aria-hidden="true" data-add-price>${price}</span><span class="visually-hidden" data-add-price>, ${price}</span>` : 'Sold out'}
          </button>
        </div>
        ${p.available ? '<button class="btn btn--ghost pdp__now" type="button" data-buy-now>Buy now</button>' : ''}
      </form>

      <div class="pdp__assure">
        <ul class="pdp__policy" role="list" aria-label="Shipping, repairs and returns">
          ${policies.buyLine.map((l) => `<li class="pdp__pol${l.key === 'final' ? ' pdp__pol--final' : ''}"><span class="pdp__pdot" aria-hidden="true"></span><span>${escapeHtml(l.text)}${l.key === 'final' ? ' <a class="pdp__pol-more link-underline" href="#acc-returns" data-open-acc="acc-returns">Policy</a>' : ''}</span></li>`).join('')}
        </ul>
        <div class="pdp__pay" aria-label="Payments">
          <span class="eyebrow">Prepaid only</span>
          <ul class="pdp__marks mono" role="list">${payments.map((m) => `<li>${escapeHtml(m)}</li>`).join('')}<li class="pdp__mark--no">No COD</li></ul>
        </div>
      </div>

      <form class="pdp__pin" data-pin novalidate>
        <label class="eyebrow" for="pdp-pin">Check delivery</label>
        <div class="pdp__pin-row">
          <input class="pdp__pin-input mono" id="pdp-pin" name="pincode" type="text" inputmode="numeric" autocomplete="postal-code" maxlength="6" pattern="[1-9][0-9]{5}" placeholder="6-digit pincode" aria-describedby="pdp-pin-out">
          <button class="btn btn--ghost pdp__pin-btn" type="submit">Check</button>
        </div>
        <div class="pdp__pin-out small" id="pdp-pin-out" aria-live="polite" data-pin-out></div>
      </form>

      <div class="pdp__gift">
        <svg class="pdp__gift-icon" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path d="M4 10h16v10H4zM3 7h18v3H3zM12 7v13M12 7c-1.5-3-5-3.5-5-1.2C7 7 9.5 7 12 7Zm0 0c1.5-3 5-3.5 5-1.2C17 7 14.5 7 12 7Z" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg>
        <div>
          <p class="pdp__gift-line">${escapeHtml(brand.giftBox)}</p>
          <p class="pdp__gift-note mono">Gift note ${needsInput('gift note')}</p>
        </div>
      </div>

      <ul class="pdp__why" role="list" aria-label="Why ${escapeHtml(brand.name)}" style="--n:${why.length}">
        ${why.map((x) => `<li class="pdp__why-item">
          <svg class="pdp__why-icon" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">${WHY_ICON[x.key]}</svg>
          <span class="pdp__why-title">${escapeHtml(x.title)}</span>
          <span class="pdp__why-sub">${escapeHtml(x.sub)}</span>
        </li>`).join('')}
      </ul>

      ${proofLine({ variant: 'line', tag: 'div' })}

      <div class="pdp__accs">
        ${accordion('acc-desc', 'Description', (copy.description ? `<p class="pdp__desc">${escapeHtml(copy.description)}</p>` : '<p><span class="needs-input">[description — needs client input]</span></p>')
          + `<dl class="pdp__specs"><div><dt class="mono">Category</dt><dd>${escapeHtml(p.category || '')}</dd></div><div><dt class="mono">Size</dt><dd>${(p.options || []).some((o) => /^size$/i.test(o.name) && o.values.length > 1) ? needsInput(`size: options ${(p.options.find((o) => /^size$/i.test(o.name)).values).join(' / ')} vs "${copy.size || '—'}" in the description`) : copy.size ? escapeHtml(copy.size) : '<span class="needs-input">[size — needs client input]</span>'}</dd></div>${MATERIAL_HOLD.has(p.handle) ? `<div><dt class="mono">Material</dt><dd>${needsInput('silver or gold finish')}</dd></div>` : ''}</dl>`
          + (copy.details.length ? `<ul class="pdp__list" role="list">${copy.details.map((d) => `<li>${escapeHtml(d)}</li>`).join('')}</ul>` : ''))}
        ${accordion('acc-size', 'Size guide',
          (copy.size ? `<p>Size: ${escapeHtml(copy.size)}</p>` : '') + `<p>${needsInput('size guide and measurements')}</p>`,
          { summary: copy.size || '' })}
        ${accordion('acc-ship', 'Shipping', lines(policies.shipping.lines) + fullPolicy(policies.shipping.source, 'Shipping &amp; Delivery'), { summary: '7–10 working days' })}
        ${accordion('acc-returns', 'Returns', lines(policies.returns.lines) + fullPolicy(policies.returns.source, 'Exchange &amp; Return Policy'), { summary: 'Final sale', flag: true })}
        ${accordion('acc-care', 'Care', (policies.productCare[handle] ? `<p class="acc__sub mono">Care Guide</p>` + lines(policies.productCare[handle]) : '') + `<p>${escapeHtml(policies.care.intro)}</p>` + lines(policies.care.lines) + fullPolicy(policies.care.source, 'FAQ'))}
        ${accordion('acc-repairs', 'Free repairs for 6 months', lines(policies.repairs.lines) + `<p class="acc__contact mono"><a class="link-underline" href="mailto:${brand.contact.email}">${brand.contact.email}</a> · <a class="link-underline" href="tel:${brand.contact.phone.replace(/\s/g, '')}">${brand.contact.phone}</a></p>`)}
      </div>

      <figure class="pdp__handmade">
        <blockquote><p>${escapeHtml(policies.handmade)}</p></blockquote>
        <figcaption class="eyebrow">Founder’s Note</figcaption>
      </figure>
    </div>
  </div>

  <dialog class="zoom" aria-label="${t}, zoomed photo" data-zoom-dialog>
    <div class="zoom__stage" data-zoom-stage data-lenis-prevent>
      <img class="zoom__img" alt="" data-zoom-img>
    </div>
    <div class="zoom__bar mono">
      <button type="button" class="zoom__btn" data-zstep="-1" aria-label="Previous photo">←</button>
      <span data-zcount aria-live="polite">01 / ${pad(n)}</span>
      <button type="button" class="zoom__btn" data-zstep="1" aria-label="Next photo">→</button>
      <span class="zoom__tip">Tap photo to zoom in or out</span>
      <button type="button" class="zoom__btn zoom__close" data-zclose aria-label="Close zoom">✕</button>
    </div>
  </dialog>
</section>`;
}

export function mount(el, { handle = 'medusa' } = {}) {
  const p = getProduct(handle);
  if (!p) return;
  const vs = variantsOf(p);
  const imgs = galleryImages(p);
  const n = imgs.length;
  const track = el.querySelector('[data-track]');
  const slides = [...el.querySelectorAll('[data-slide]')];
  const thumbs = [...el.querySelectorAll('[data-goto]')];
  const dots = [...el.querySelectorAll('.pdp__dots > span:not(.pdp__dots-n)')];
  const cur = el.querySelector('[data-cur]');
  const cur2 = el.querySelector('[data-cur2]');

  el.querySelectorAll('[data-sweep]').forEach((m) => lightSweep(m));

  /* ---------- Gallery position (works for vertical desktop and horizontal phone tracks) ---------- */
  const vertical = () => getComputedStyle(track).scrollSnapType.startsWith('y');
  let index = 0, raf = 0;
  const setIndex = (i) => {
    index = i;
    cur.textContent = pad(i + 1);
    if (cur2) cur2.textContent = String(i + 1);
    thumbs.forEach((b, k) => (k === i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')));
    dots.forEach((d, k) => d.classList.toggle('is-on', k === i));
  };
  const onScroll = () => {
    raf = 0;
    const v = vertical();
    const pos = v ? track.scrollTop : track.scrollLeft;
    const max = v ? track.scrollHeight - track.clientHeight : track.scrollWidth - track.clientWidth;
    const step = v ? slides[0].offsetHeight : (slides[1] ? slides[1].offsetLeft - slides[0].offsetLeft : 1);
    const i = pos >= max - 2 ? n - 1 : Math.round(pos / Math.max(1, step));
    if (i !== index) setIndex(Math.max(0, Math.min(n - 1, i)));
  };
  track.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(onScroll); }, { passive: true });
  addEventListener('resize', () => { if (!raf) raf = requestAnimationFrame(onScroll); });
  const goTo = (i) => {
    const s = slides[i];
    if (!s) return;
    const behavior = prefersReduced() ? 'auto' : 'smooth';
    if (vertical()) track.scrollTo({ top: s.offsetTop - slides[0].offsetTop, behavior });
    else track.scrollTo({ left: s.offsetLeft - slides[0].offsetLeft, behavior });
  };
  thumbs.forEach((b) => b.addEventListener('click', () => goTo(Number(b.dataset.goto))));
  // Tabbing through the phone rail: snap kept the previous slide in place, leaving the focused photo mostly off screen.
  track.addEventListener('focusin', (e) => { const s = e.target.closest('[data-slide]'); if (s) goTo(slides.indexOf(s)); });
  track.addEventListener('keydown', (e) => {
    const k = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!k || track.scrollWidth <= track.clientWidth + 2) return; // desktop stack: let the page scroll
    e.preventDefault();
    goTo(Math.max(0, Math.min(n - 1, index + k)));
  });
  onScroll();

  /* ---------- Desktop: the photo mosaic is sticky beside the panel. When it is taller than the window it
     sticks by its bottom edge instead (top = window - gallery), so no photo is ever cut off. ---------- */
  const gallery = el.querySelector('[data-gallery]');
  const fitGallery = () => gallery.style.setProperty('--gal-top', `${Math.min(96, innerHeight - gallery.offsetHeight - 24)}px`);
  fitGallery();
  addEventListener('resize', fitGallery);
  if ('ResizeObserver' in window) new ResizeObserver(fitGallery).observe(gallery);

  /* ---------- Hero moment: eclipse-disc reveal of the first photo + name rise ---------- */
  if (!prefersReduced()) {
    const hero = el.querySelector('.pdp__media--hero');
    const title = el.querySelector('[data-title]');
    // Split by word (never by letter) so Bodoni's kerning pairs survive the mask.
    const words = p.title.trim().split(/\s+/).map((w) => `<span class="pdp__ch"><span>${kern(w)}</span></span>`).join(' ');
    title.innerHTML = `<span class="visually-hidden">${escapeHtml(p.title)}</span><span aria-hidden="true">${words}</span>`;
    // The photo itself is never animated in (it is the LCP element): the name, price and buy block rise beside it.
    const tl = gsap.timeline({ delay: 0.05 });
    tl.from(title.querySelectorAll('.pdp__ch > span'), { yPercent: 110, duration: 1.1, stagger: 0.08, ease: 'expo.out' }, 0.1)
      .from(el.querySelectorAll('.pdp__sky, .pdp__price, .pdp__buy, .pdp__top'), { opacity: 0, y: 14, duration: 0.8, stagger: 0.06, ease: 'expo.out', clearProps: 'all' }, 0.25)
      .from(el.querySelector('.pdp__hud'), { opacity: 0, duration: 0.8 }, 0.6)
      // Signature: one slow specular band crosses the metal of the hero photo (6 s, one pass).
      .fromTo(hero.querySelector('.pdp__glint'), { xPercent: -130, opacity: 1 }, { xPercent: 130, duration: 6, ease: 'sine.inOut' }, 0.8)
      .to(hero.querySelector('.pdp__glint'), { opacity: 0, duration: 0.4 }, 6.6);
  }

  /* ---------- Buy form (UI only) ---------- */
  const out = el.querySelector('[data-qty-out]');
  let qty = 1;
  el.querySelectorAll('[data-qty]').forEach((b) => b.addEventListener('click', () => {
    qty = Math.max(1, Math.min(10, qty + Number(b.dataset.qty)));
    out.textContent = String(qty);
  }));
  const buy = el.querySelector('[data-buy]');
  const chosen = () => buy.elements.variant?.value || buy.elements.variant?.[0]?.value || undefined;
  // Option pick: price, Add button and the sticky bar follow the chosen variant.
  buy.addEventListener('change', (e) => {
    const r = e.target.closest('input[name="variant"]');
    if (!r) return;
    const label = formatPrice(Number(r.dataset.price));
    el.querySelector('[data-price]').textContent = label;
    const [vis, sr] = el.querySelectorAll('[data-add-price]');
    if (vis) vis.textContent = label;
    if (sr) sr.textContent = `, ${label}`;
    window.dispatchEvent(new CustomEvent('pdp:variant', { detail: { handle: p.handle, price: label } }));
  });
  buy.addEventListener('submit', (e) => {
    e.preventDefault();
    addToBag(p.handle, { qty, variantId: vs.length > 1 ? chosen() : undefined });
  });
  el.querySelector('[data-buy-now]')?.addEventListener('click', () => toast('Buy now goes to checkout, which is not part of this concept preview'));

  /* ---------- Share: Web Share API on phones, copy link elsewhere ---------- */
  el.querySelector('[data-share]').addEventListener('click', async () => {
    const data = { title: `${p.title} | ${brand.name}`, text: `${p.title}, ${priceLabel(p)}`, url: location.href };
    if (navigator.share && (!navigator.canShare || navigator.canShare(data))) {
      try { await navigator.share(data); } catch (err) { if (err?.name !== 'AbortError') toast('Sharing did not work. Copy the link from the address bar'); }
      return;
    }
    try { await navigator.clipboard.writeText(data.url); toast('Link copied'); }
    catch { toast('Copy the link from the address bar'); }
  });

  /* ---------- Delivery check: the pincode is only validated. Dispatch time and free shipping are the store's
     policy for every Indian pincode; an ETA per pincode needs the client's courier data. ---------- */
  const pin = el.querySelector('[data-pin]');
  const pinIn = pin.querySelector('input');
  const pinOut = pin.querySelector('[data-pin-out]');
  pinIn.addEventListener('input', () => { pinIn.value = pinIn.value.replace(/\D/g, '').slice(0, 6); pinIn.removeAttribute('aria-invalid'); });
  pin.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = pinIn.value.trim();
    if (!/^[1-9]\d{5}$/.test(v)) {
      pinIn.setAttribute('aria-invalid', 'true');
      pinOut.innerHTML = '<p class="pdp__pin-err">Enter a 6-digit Indian pincode.</p>';
      pinIn.focus();
      return;
    }
    pinOut.innerHTML = `<p class="pdp__pin-ok"><span class="mono">${v}</span> · Dispatched in 7–10 working days · Free standard shipping within India</p>
      <p>Delivery date for this pincode ${needsInput('ETA by pincode')}</p>
      <p class="pdp__pin-remote">${escapeHtml(policies.remote)}</p>`;
  });

  /* ---------- "Policy" link in the buy block: open the Returns accordion and bring it into view ---------- */
  el.querySelectorAll('[data-open-acc]').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    const sum = el.querySelector(`#${a.dataset.openAcc}`);
    const d = sum?.closest('details');
    if (!d) return;
    d.open = true;
    smoothScrollTo(d, { offset: -110 });
    sum.focus({ preventScroll: true });
  }));

  /* ---------- Accordions: animate height (details/summary stays the accessible base) ---------- */
  el.querySelectorAll('[data-acc]').forEach((d) => {
    const sum = d.querySelector('summary');
    const body = d.querySelector('.acc__body');
    sum.addEventListener('click', (e) => {
      if (prefersReduced()) return; // native instant toggle
      e.preventDefault();
      if (d.open) {
        d.classList.add('is-closing');
        gsap.fromTo(body, { height: body.offsetHeight }, { height: 0, duration: 0.5, ease: 'expo.out', onComplete: () => { d.open = false; d.classList.remove('is-closing'); body.style.height = ''; } });
      } else {
        d.open = true;
        gsap.fromTo(body, { height: 0 }, { height: body.scrollHeight, duration: 0.7, ease: 'expo.out', onComplete: () => { body.style.height = ''; } });
      }
    });
  });

  /* ---------- Zoom dialog ---------- */
  const dlg = el.querySelector('[data-zoom-dialog]');
  const stage = el.querySelector('[data-zoom-stage]');
  const zimg = el.querySelector('[data-zoom-img]');
  const zcount = el.querySelector('[data-zcount]');
  let zi = 0, zoomed = false, opener = null;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const show = (i) => {
    zi = (i + n) % n;
    const im = imgs[zi];
    zimg.src = im.src; zimg.width = im.width; zimg.height = im.height; zimg.alt = im.alt;
    zcount.textContent = `${pad(zi + 1)} / ${pad(n)}`;
    setZoom(false);
  };
  const setZoom = (on, at) => {
    zoomed = on;
    dlg.classList.toggle('is-zoomed', on);
    if (on) {
      const fitW = Math.min(stage.clientWidth, stage.clientHeight * (2 / 3));
      const w = Math.min(imgs[zi].width, Math.max(fitW * 2.2, stage.clientWidth * 1.4));
      zimg.style.width = `${w}px`;
      requestAnimationFrame(() => {
        const fx = at ? at.x : 0.5, fy = at ? at.y : 0.4;
        stage.scrollLeft = fx * (stage.scrollWidth - stage.clientWidth);
        stage.scrollTop = fy * (stage.scrollHeight - stage.clientHeight);
      });
    } else {
      zimg.style.width = '';
      stage.scrollTo(0, 0);
    }
  };
  el.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => {
    opener = b;
    show(Number(b.dataset.zoom));
    dlg.showModal();
    stopScroll();
  }));
  zimg.addEventListener('click', (e) => {
    const r = zimg.getBoundingClientRect();
    setZoom(!zoomed, { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height });
  });
  if (fine) stage.addEventListener('pointermove', (e) => {
    if (!zoomed) return;
    const r = stage.getBoundingClientRect();
    stage.scrollLeft = ((e.clientX - r.left) / r.width) * (stage.scrollWidth - stage.clientWidth);
    stage.scrollTop = ((e.clientY - r.top) / r.height) * (stage.scrollHeight - stage.clientHeight);
  });
  stage.addEventListener('click', (e) => { if (e.target === stage && !zoomed) dlg.close(); });
  el.querySelectorAll('[data-zstep]').forEach((b) => b.addEventListener('click', () => show(zi + Number(b.dataset.zstep))));
  el.querySelector('[data-zclose]').addEventListener('click', () => dlg.close());
  dlg.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') show(zi + 1);
    if (e.key === 'ArrowLeft') show(zi - 1);
  });
  dlg.addEventListener('close', () => { startScroll(); setZoom(false); opener?.focus(); });
}
