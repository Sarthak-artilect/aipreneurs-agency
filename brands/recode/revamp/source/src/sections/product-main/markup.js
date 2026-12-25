// Shopify port: sections/main-product.liquid (gallery = product.media; picker = the "Colour" option rendered as swatch
// dots in two blocks, "The Moods 01–08" and "The Week 09–15", colours from a variant metafield; buy block with quantity,
// Add to bag (Ajax Cart API), policy line from shop policies; snippets/pincode-check.liquid keeps the live delivery app).
// Markup only (no window): vite.config.js prerenders it into products/recode-velvet-vibes-lip-crayon-1-5-g/index.html,
// so the first packshot (eager, fetchpriority=high, sized) and the H1 are static HTML (DESIGN-DIRECTION §4.10 LCP).
// section.js adds moment 6 "Shade takeover" (§4.6), the gallery, the quantity stepper, the pincode check and the
// sticky phone bar.
//
// Product §5 rows 1–3 + 8. First phone screen (390 × 844, CRO-SPEC §5 stand-in = §5 "Product, first phone screen"):
// gallery (~34 % of the screen; dots, no thumbs), name, 1.5 G, ₹299 ~~₹349~~, the selected shade in full, the 15-dot
// picker, quantity, Add to bag and the policy line, all above the phone tab bar.
import { getProduct, productImages, formatPrice, escapeHtml, route } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';
import { addAttr } from '../../lib/card.js';
import { shadeVar, SWIPE_LINE_D, SWIPE_LINE_VIEWBOX } from '../../lib/swipe.js';

export const HANDLE = 'recode-velvet-vibes-lip-crayon-1-5-g';
export const TITLE = 'Velvet Vibes Lip Crayon'; // products.json title minus the "Recode" prefix and the size

/** Photo groups, read off the brand's own photos (each packshot's label band names its shade; DESIGN-DIRECTION
 *  appendix): 01–08 one photo each (1–8); each weekday four (crayon + swatch, capped, uncapped, swatch only):
 *  09 Sunday 9–12, 10 Monday 13–16 … 15 Saturday 33–36. Photo numbers are products.json image positions. */
const photosOf = (n) => (n <= 8 ? [n] : [0, 1, 2, 3].map((k) => 9 + (n - 9) * 4 + k));

/** The 15 shades, verbatim from products.json variants ("05 Red Flag Energy 1.5 G" → n "05", name "Red Flag Energy"). */
export function shades() {
  const p = getProduct(HANDLE);
  return p.variants.map((v) => {
    const m = v.title.match(/^(\d{2})\s+(.+?)\s+1\.5\s*G$/i) || [null, v.title.slice(0, 2), v.title];
    const num = Number(m[1]);
    return {
      id: v.id, title: v.title, n: m[1], name: m[2], label: `${m[1]} · ${m[2]}`,
      price: v.price, mrp: v.compare_at_price, available: v.available,
      color: shadeVar(v.title), group: num <= 8 ? 'moods' : 'week', photos: photosOf(num),
    };
  });
}

/** All 36 photos in products.json order, each tagged with the shade it shows. Alt = product name + shade (P-8). */
export function gallery() {
  const p = getProduct(HANDLE);
  const pics = productImages(p);
  const list = shades();
  return pics.map((im, i) => {
    const s = list.find((x) => x.photos.includes(i + 1));
    const k = s ? s.photos.indexOf(i + 1) : 0;
    const of = s ? s.photos.length : 1;
    return { ...im, i, shade: s, alt: `${TITLE}, ${s ? `${s.n} ${s.name}` : ''}${of > 1 ? `, photo ${k + 1} of ${of}` : ''}` };
  });
}

/** Selected shade on first paint: the first available variant (Shopify's selected_or_first_available_variant). */
export const firstShade = () => shades().find((s) => s.available) || shades()[0];

export const payload = (s, qty = 1) => ({
  handle: HANDLE, title: TITLE, price: s.price, size: s.title, img: `${HANDLE}-${s.photos[0]}.webp`, shade: s.color, qty,
});
export const addLabel = (s, qty = 1) => `Add ${qty > 1 ? `${qty} ` : ''}to bag · ${formatPrice(s.price * qty)}`;

const swipeLine = (cls) => `<svg class="${cls}" viewBox="${SWIPE_LINE_VIEWBOX}" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="${SWIPE_LINE_D}" pathLength="1" fill="none" vector-effect="non-scaling-stroke" style="stroke-dasharray:1;stroke-dashoffset:0"/></svg>`;

/** Kinetic shade name: one span per letter (CSS rises + widens each on change), hidden from screen readers. */
export const kinetic = (label) => label.split(' ').map((w) => `<span class="kn__w">${[...w].map((c, i) => `<span class="kn__l" style="--i:${i}">${escapeHtml(c)}</span>`).join('')}</span>`).join(' ');

const opt = (s, sel) => `<label class="pick__o" style="--dot:${s.color}" data-tip="${escapeHtml(s.label)}">
            <input type="radio" name="vv-shade" value="${s.id}" data-n="${s.n}"${s.id === sel.id ? ' checked' : ''}${s.available ? '' : ' disabled'}>
            <span class="pick__v" aria-hidden="true"></span><span class="visually-hidden">${escapeHtml(`${s.n} ${s.name}`)}${s.available ? '' : ' (sold out)'}</span>
          </label>`;

export function render() {
  const p = getProduct(HANDLE);
  const list = shades();
  const sel = firstShade();
  const pics = gallery();
  const mrp = sel.mrp ?? p.compare_at_max;
  const lipsHref = route('/collections/best-lipsticks');
  const moods = list.filter((s) => s.group === 'moods');
  const week = list.filter((s) => s.group === 'week');
  const first = pics[0];
  const total = pics.length;
  const pad = (n) => String(n).padStart(2, '0');

  const html = `<section class="pdp" data-ssr="product-main" aria-labelledby="pdp-h" style="--shade:${sel.color}">
  <div class="container pdp__grid">
    <div class="pdp__media">
      <div class="pdp__gal" role="region" aria-roledescription="carousel" aria-label="${TITLE} photos">
        <ul class="pdp__rail" role="list" data-rail tabindex="0" aria-label="Photos, swipe or use the arrow keys">
          ${pics.map((im, i) => `<li class="pdp__slide" data-k="${i}" data-n="${im.shade?.n || ''}" aria-label="${i + 1} of ${total}"><img class="pdp__img" src="${im.src}" width="${im.width}" height="${im.height}" alt="${escapeHtml(im.alt)}" ${i === 0 ? 'fetchpriority="high" style="view-transition-name:pdp-hero"' : 'loading="lazy"'} decoding="async" sizes="(min-width: 768px) 55vw, 100vw"></li>`).join('\n          ')}
        </ul>
        <a class="pdp__back" href="${lipsHref}"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M14.5 6l-6 6 6 6"/></svg>Lipsticks</a>
        <p class="pdp__cap" aria-hidden="true"><span class="pdp__cap-dot" data-cap-dot style="--dot:${first.shade?.color || 'var(--shade)'}"></span><span data-cap>${escapeHtml(first.shade?.label || '')}</span></p>
        <p class="pdp__count" aria-hidden="true"><span data-count>${pad(1)}</span>/${total}</p>
        <div class="pdp__gdots" data-gdots></div>
        <button class="pdp__arrow pdp__arrow--prev" type="button" data-step="-1" aria-label="Previous photo"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M14.5 6l-6 6 6 6"/></svg></button>
        <button class="pdp__arrow pdp__arrow--next" type="button" data-step="1" aria-label="Next photo"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M9.5 6l6 6-6 6"/></svg></button>
      </div>
      <ol class="pdp__thumbs" role="list" aria-label="All ${total} photos" data-thumbs>
        ${pics.map((im, i) => `<li><button class="pdp__thumb" type="button" data-go="${i}" aria-label="Show photo ${i + 1} of ${total}: ${escapeHtml(im.alt)}" aria-current="${i === 0}"><img src="${im.src}" width="${im.width}" height="${im.height}" alt="" loading="lazy" decoding="async" sizes="72px"></button></li>`).join('\n        ')}
      </ol>
    </div>

    <div class="pdp__buy" data-buy>
      <nav class="pdp__crumb" aria-label="Breadcrumb"><ol role="list"><li><a href="${route('/')}">Home</a></li><li><a href="${lipsHref}">Lipsticks</a></li><li aria-current="page">${TITLE}</li></ol></nav>
      <div class="pdp__title">
        <h1 class="pdp__h" id="pdp-h">${TITLE}</h1>
        <a class="pdp__rate" href="#reviews" title="Star rating and count come from the live Judge.me widget"><span aria-hidden="true">★ —</span><span class="pdp__rate-t">reviews</span><span class="visually-hidden"> (rating shown from the live store)</span></a>
      </div>
      <p class="pdp__price price price--lg"><span class="visually-hidden">Price </span><span data-price>${formatPrice(sel.price)}</span>${mrp > sel.price ? `<s class="price__mrp"><span class="visually-hidden">MRP </span>${formatPrice(mrp)}</s>` : ''}<span class="pdp__unit">1.5 g · Inclusive of all taxes</span></p>

      <div class="pdp__shade" data-shade-row>
        <p class="pdp__kn"><span class="visually-hidden">Selected shade: </span><span class="kn" data-kn aria-hidden="true">${kinetic(sel.label)}</span><span class="visually-hidden" data-kn-sr>${escapeHtml(`${sel.n} ${sel.name}`)}</span></p>
        <span class="pdp__swipe" style="view-transition-name:shade-swipe">${swipeLine('pdp__swipe-svg')}</span>
      </div>

      <fieldset class="pick" data-pick>
        <legend class="visually-hidden">Choose a shade, 15 shades</legend>
        <div class="pick__row" role="group" aria-labelledby="pick-moods">
          <p class="pick__l" id="pick-moods">The Moods <span>01–08</span></p>
          <div class="pick__dots">${moods.map((s) => opt(s, sel)).join('')}</div>
        </div>
        <div class="pick__row" role="group" aria-labelledby="pick-week">
          <p class="pick__l" id="pick-week">The Week <span>09–15</span></p>
          <div class="pick__dots">${week.map((s) => opt(s, sel)).join('')}</div>
        </div>
      </fieldset>
      <p class="visually-hidden" role="status" data-live></p>

      <div class="pdp__cta" data-cta>
        <span class="qty" role="group" aria-label="Quantity">
          <button class="qty__b" type="button" data-q="-1" aria-label="One less" disabled>−</button>
          <span class="qty__n" data-qn aria-live="polite">1</span>
          <button class="qty__b" type="button" data-q="1" aria-label="One more">+</button>
        </span>
        <button class="btn btn--solid pdp__add" type="button" data-add-main ${addAttr(payload(sel))} data-track="pdp_add_to_bag"><span class="btn__dot" aria-hidden="true"></span><span data-add-label>${addLabel(sel)}</span>${swipeLine('btn__swipe')}</button>
      </div>
      <p class="pdp__policy">${escapeHtml(brand.policyLine)}</p>

      <div class="pdp__more">
        <button class="btn btn--ghost pdp__now" type="button" data-now data-track="pdp_buy_now"><span>Buy now · <span data-now-price>${formatPrice(sel.price)}</span></span></button>
        <ul class="trust trust--pdp" role="list" aria-label="Shipping and delivery">
          ${brand.trust.filter((t) => t.key === 'ship' || t.key === 'time').map((t) => `<li class="trust__i">${escapeHtml(t.text)}</li>`).join('')}
        </ul>
        <form class="pin" data-pin data-track="pdp_pincode_check" novalidate>
          <label class="pin__l" for="pin-in">Delivery to your PIN code</label>
          <div class="pin__row">
            <input class="pin__in" id="pin-in" name="pin" type="text" inputmode="numeric" autocomplete="postal-code" maxlength="6" pattern="[1-9][0-9]{5}" required placeholder="6-digit PIN" aria-describedby="pin-out">
            <button class="btn btn--ghost pin__b" type="submit">Check</button>
          </div>
          <p class="pin__out" id="pin-out" data-pin-out aria-live="polite">Enter your PIN to see delivery time and COD for your area.</p>
        </form>
        <p class="pdp__help">Not sure which shade? <a class="link" href="${brand.whatsapp}" target="_blank" rel="noopener" data-track="pdp_whatsapp">WhatsApp us<span class="visually-hidden"> (opens WhatsApp in a new tab)</span></a> · chat only, ${escapeHtml(brand.contact.hours)}</p>
      </div>
    </div>
  </div>
</section>`;
  // Prerender (no document): the shared helpers write root-relative paths ("./img/…"); this page sits two levels down.
  return typeof document === 'undefined' ? html.replace(/(src|href)="\.\//g, '$1="../../') : html;
}
