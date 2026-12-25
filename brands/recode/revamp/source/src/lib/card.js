// The one product card (CRO: "cards sell"), used by every grid and rail: image + second image on hover, name-led
// title (R6), variant line, price + MRP, the real review count where the crawl has one, and a quick add whose label
// states the outcome and the price. The whole card is tappable (stretched link); the add button and the shade select
// sit above the link. Multi-variant products get a native shade select so quick add never ends in a dead end.
// Shopify port: snippets/card-product.liquid (+ assets/card.js for the select → variant id).
import '../styles/card.css';
import { getProduct, productImages, formatPrice, escapeHtml, linkAttrs, srcTag } from './data.js';

/** "Recode Perfect Grip Primer- 12 ML" → "Perfect Grip Primer- 12 ML" (the brand prefix is dropped, as in the nav). */
export const displayName = (title = '') => title.replace(/^Recode\s+/i, '').trim();

/** JSON for [data-add] (lib/ui.js): handle, title, price, size, img, shade. Safe inside a double-quoted attribute. */
export const addAttr = (o) => `data-add="${escapeHtml(JSON.stringify(o))}"`;

/**
 * @param {string} handle  product handle (products.json)
 * @param {object} o
 *   line      variant line, a fragment of the title or variant ("12 ML", "17 shades")
 *   reviews   Judge.me review count from the crawled text (content/home.md); omitted when unknown
 *   images    [mainIndex, altIndex] into the product's photos (only files copied to public/img/)
 *   eager     first card above the fold
 *   track     data-track for the quick add (design/MEASUREMENT.md)
 *   big       display-size name over the image (tiles), with an optional fx class ("pixel" | "glitch")
 *   dot       CSS colour of the card's swatch dot
 *   reveal    adds data-reveal (in-view rise)
 *   stroke    CSS colour sampled from the product's own photo → a 40 px swipe under the title, drawn in view on
 *             phone and desktop (data-reveal="draw" → drawStroke). Turns the card name-led (R6): the title leads
 *             in Bricolage 600 20 px, the size line sits under the stroke. Home rails only.
 *   media     extra class on the media box ("card__media--tight": the packshot fills ~80 % of the tile)
 *   (collection additions, all optional; the home cards don't pass them)
 *   name      display name, a verbatim fragment of the title (name-led cards, R6); default: title minus "Recode "
 *   sub       replaces the variant line text ("2 ML × 10"); multi-variant products prefix "N shades · "
 *   unit      units in the pack, as the title states ("x 10") → per-unit price "₹80 each" (≈ when not exact)
 *   swatches  CSS colours sampled from the product's own swatch photo → a dot row; the first dot is the
 *             "mark" that turns into a short swipe (.is-stroked, drawn by the collection with drawStroke)
 *   title     {line, what}: the shelf card's display title "Line · what" ("True Stay · 8 shades"); the line leads
 *             in the display face. Multi-shade products default `what` to "N shades". `name` stays the bag title.
 *   rating    true → shelf mode; the review count shows only where the crawl has one (no empty rating rows)
 *   choices   sibling products sold as shades of one line (True Stay): [{label, handle, price, color, image}]
 *   shadeOf   variant title → CSS colour, so the bag line shows the picked shade's dot
 */
export function card(handle, { line = '', reviews = null, images = [0, 1], eager = false, track = 'home_card_add', big = '', fx = '', dot = '', reveal = true, cls = '',
  name: nameIn = '', title = null, sub = '', unit = 0, swatches = null, rating = false, choices = null, shadeOf = null, stroke = '', media = '',
  noCount = false, fit = 0 } = {}) {
  const p = getProduct(handle);
  if (!p) return '';
  const pics = productImages(p);
  const main = pics[images[0]] || pics[0];
  const alt = images[1] != null ? pics[images[1]] : null;
  const name = nameIn || displayName(p.title);
  const href = linkAttrs(`/products/${p.handle}`);
  const variants = (p.variants || []).filter((v) => v.available);
  const multi = (p.variants || []).length > 1 || !!choices;
  const v0 = choices ? { title: choices[0].label, price: choices[0].price, compare_at_price: choices[0].mrp } : (variants[0] || p.variants?.[0]);
  const price = v0?.price ?? p.price_min;
  const mrp = v0?.compare_at_price ?? p.compare_at_max;
  const size = multi ? v0.title : line;
  const shade0 = choices ? choices[0].color : shadeOf ? shadeOf(v0?.title) : dot;
  const payload = { handle: p.handle, title: name, price, size, img: main?.file, ...(shade0 ? { shade: shade0 } : {}) };
  const nShades = choices ? choices.length : (p.variants || []).length;
  const lineText = sub ? (multi ? `${nShades} shades · ${sub}` : sub) : (multi ? `${nShades} shades` : line);
  const each = unit > 1 ? price / unit : 0;
  const perUnit = each ? `<span class="card__unit">${Number.isInteger(each) ? '' : '≈ '}${formatPrice(Math.round(each))} each</span>` : '';
  const sw = swatches?.length ? swatchRow(swatches) : '';
  const sold = !p.available;
  const label = sold ? 'Sold out' : `Add to bag · ${formatPrice(price)}`;

  const shelfMode = rating; // collection grids: dot picker, inline rating, fixed rows (Add buttons align per row)
  if (shelfMode) {
    // Picker options: True Stay siblings, or the product's own variants. Colour only where it is known per shade
    // (True Stay sampled per product, Velvet Vibes tokens); elsewhere a neutral ring, never a guessed colour.
    const opts = !multi ? [] : choices
      ? choices.map((c) => ({ label: c.label, price: c.price, color: c.color, handle: c.handle, image: c.image, alt: c.alt, ok: true }))
      : p.variants.map((v) => ({ label: v.title, price: v.price, color: shadeOf ? shadeOf(v.title) : '', ok: v.available }));
    const sel = opts.findIndex((o) => o.ok);
    const s0 = opts[sel] || null;
    const shadeLabel = s0 ? shadeName(s0.label) : '';
    const addLabel = sold ? 'Sold out' : addHtml(s0 ? shadeLabel.replace(' · ', ' ') : 'to bag', s0?.price ?? price);
    const markColor = s0?.color || (swatches?.[0] ?? '');
    const uid = `sh-${track}-${p.handle}`;
    const rate = reviews ? `${Number(reviews).toLocaleString('en-IN')} ${Number(reviews) === 1 ? 'review' : 'reviews'}` : '';
    const join = (...a) => a.filter(Boolean).join(' · ');
    // Picker dots: all shades stay in the form; CSS shows 4 (phone) / 6 / 8 / 10 (wide) and the matching "+N" span, so
    // the row never runs off the card. Each dot keeps its 24 px hit area.
    const more = (cap) => (opts.length > cap ? `<span class="card__dmore card__dmore--${cap}">+${opts.length - cap}</span>` : '');
    const picker = opts.length && !sold
      ? `<div class="card__sw card__sw--pick" style="--dot:${markColor || 'var(--ink)'}">${markSvg()}
      <fieldset class="card__dots" data-card-dots><legend class="visually-hidden">Shade of ${escapeHtml(name)}</legend>${opts.map((o, i) => `<label class="card__dotr" title="${escapeHtml(shadeName(o.label))}"><input type="radio" name="${escapeHtml(uid)}" value="${escapeHtml(o.label)}" data-card-variant data-price="${o.price}" data-name="${escapeHtml(shadeName(o.label))}"${o.color ? ` data-shade="${escapeHtml(o.color)}"` : ''}${o.handle ? ` data-handle="${escapeHtml(o.handle)}"` : ''}${o.image ? ` data-src="${o.image.src}" data-file="${escapeHtml(o.image.file)}" data-alt="${escapeHtml(o.alt || '')}"` : ''}${i === sel ? ' checked' : ''}${o.ok ? '' : ' disabled'}><span class="card__dotv${o.color ? '' : ' is-ring'}" style="--dot:${o.color || 'transparent'}" aria-hidden="true"></span><span class="visually-hidden">${escapeHtml(shadeName(o.label))}${o.ok ? '' : ' (sold out)'}</span></label>`).join('')}</fieldset>${opts.length > 4 ? `<span class="card__dmores" aria-hidden="true">${more(4)}${more(6)}${more(8)}${more(10)}</span>` : ''}
    </div>
    <p class="card__pick" data-card-pick>${escapeHtml(shadeLabel)}</p>`
      : `${swatches?.length ? swatchRow(swatches, noCount ? 0 : unit) : '<p class="card__sw" aria-hidden="true"></p>'}
    <p class="card__pick">${escapeHtml(join(sub || line || '', rate))}</p>`;
    const what = title ? (title.what || (multi ? `${nShades} shades` : '')) : '';
    const titleHtml = title
      ? `<span class="card__nl">${escapeHtml(title.line)}</span>${what ? `<span class="card__nv"><span class="card__nd"> · </span>${escapeHtml(what)}</span>` : ''}`
      : escapeHtml(name);
    // One fixed meta line, multi-shade cards only (size · review count); single products carry it on the pick line.
    const meta = !opts.length || sold ? '' : title ? join(sub, rate) : join(`${nShades} shades${sub ? ` · ${sub}` : ''}`, rate);
    return `<article class="card card--shelf${title ? ' card--titled' : ''}${cls ? ` ${cls}` : ''}${sold ? ' is-sold' : ''}"${reveal ? ' data-reveal' : ''}>
  <div class="card__media"${fit ? ` style="--fit:${fit}"` : ''}>
    ${main ? `<img class="card__img" src="${main.src}" width="${main.width}" height="${main.height}" alt="${escapeHtml(p.title)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">` : ''}
    ${alt ? `<img class="card__img card__img--alt" src="${alt.src}" width="${alt.width}" height="${alt.height}" alt="" loading="lazy" decoding="async">` : ''}
  </div>
  <div class="card__body">
    <h3 class="card__name"><a class="card__link" ${href}>${titleHtml}</a></h3>
    ${picker}
    ${meta ? `<p class="card__line card__meta">${escapeHtml(meta)}</p>` : ''}
    <p class="card__price price"><span class="visually-hidden">Price </span>${formatPrice(s0?.price ?? price)}${mrp > price ? `<s class="price__mrp"><span class="visually-hidden">MRP </span>${formatPrice(mrp)}</s>` : ''}${perUnit}</p>
    <button class="btn btn--solid card__add" type="button" ${addAttr(s0 ? { ...payload, size: s0.label, price: s0.price, ...(s0.handle ? { handle: s0.handle } : {}), ...(s0.color ? { shade: s0.color } : {}) } : payload)} data-track="${track}"${sold ? ' disabled' : ''}>${addLabel}</button>
  </div>
</article>`;
  }

  const lead = stroke ? `<p class="card__swash" aria-hidden="true" data-reveal="draw" data-draw-ms="500" style="--swash:${escapeHtml(stroke)}"><svg viewBox="0 0 600 40" preserveAspectRatio="none" focusable="false"><path d="M6 30 C60 10 110 8 150 22 C190 36 230 34 280 18 C330 4 380 6 420 22 C460 36 520 30 594 12" pathLength="1" fill="none" vector-effect="non-scaling-stroke" style="stroke-dasharray:1;stroke-dashoffset:0"/></svg></p>` : '';
  return `<article class="card${cls ? ` ${cls}` : ''}${stroke ? ' card--lead' : ''}${sold ? ' is-sold' : ''}"${reveal ? ' data-reveal' : ''}${dot ? ` style="--dot:${dot}"` : ''}>
  <div class="card__media${media ? ` ${media}` : ''}">
    ${main ? `<img class="card__img" src="${main.src}" width="${main.width}" height="${main.height}" alt="${escapeHtml(p.title)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">` : ''}
    ${alt ? `<img class="card__img card__img--alt" src="${alt.src}" width="${alt.width}" height="${alt.height}" alt="" loading="lazy" decoding="async">` : ''}
    ${big ? `<p class="card__big" aria-hidden="true"><span class="fx${fx ? ` fx--${fx}` : ''}" data-text="${escapeHtml(big)}">${escapeHtml(big)}</span></p>` : ''}
  </div>
  <div class="card__body">
    <h3 class="card__name"><a class="card__link" ${href}>${escapeHtml(name)}</a></h3>
    ${lead}${sw}
    <p class="card__line">${dot && !sw ? '<span class="card__dot" aria-hidden="true"></span>' : ''}${escapeHtml(lineText)}</p>
    <p class="card__price price"><span class="visually-hidden">Price </span>${formatPrice(price)}${mrp > price ? `<s class="price__mrp"><span class="visually-hidden">MRP </span>${formatPrice(mrp)}</s>` : ''}${perUnit}</p>
    ${reviews ? `<p class="card__rev" title="Judge.me count on the live store; star rating comes from the live widget">${Number(reviews).toLocaleString('en-IN')} reviews ${srcTag('live widget')}</p>`
      : rating ? `<p class="card__rev"><span aria-hidden="true">★</span> Rating ${srcTag('live widget')}</p>` : ''}
    ${choices && !sold ? `<label class="card__opt"><span class="visually-hidden">Choose a shade of ${escapeHtml(name)}</span>
      <select class="card__select" data-card-variant>${choices.map((c) => `<option value="${escapeHtml(c.label)}" data-price="${c.price}" data-handle="${escapeHtml(c.handle)}" data-shade="${escapeHtml(c.color)}"${c.image ? ` data-src="${c.image.src}" data-file="${escapeHtml(c.image.file)}" data-alt="${escapeHtml(c.alt || '')}"` : ''}>${escapeHtml(c.label)}</option>`).join('')}</select></label>`
      : multi && !sold ? `<label class="card__opt"><span class="visually-hidden">Choose a shade of ${escapeHtml(name)}</span>
      <select class="card__select" data-card-variant>${p.variants.map((v) => `<option value="${escapeHtml(v.title)}" data-price="${v.price}"${shadeOf ? ` data-shade="${escapeHtml(shadeOf(v.title))}"` : ''}${v.available ? '' : ' disabled'}${v === v0 ? ' selected' : ''}>${escapeHtml(v.title)}${v.available ? '' : ' · sold out'}</option>`).join('')}</select></label>` : ''}
    <button class="btn btn--solid card__add" type="button" ${addAttr(payload)} data-track="${track}"${sold ? ' disabled' : ''}>${label}</button>
  </div>
</article>`;
}

/** "01 Cocoa Glaze 1.5 G" → "01 · Cocoa Glaze"; "Shade-5" → "Shade 5"; "B.F.F 02" stays. Words come from the variant
 *  title only (the size suffix is dropped because the card states it once). */
export function shadeName(t = '') {
  const s = String(t).replace(/\s+\d+(\.\d+)?\s*(G|ML)$/i, '').replace(/^Shade-(\d+)$/i, 'Shade $1').trim();
  const m = s.match(/^(\d{2})\s+(.+)$/);
  return m ? `${m[1]} · ${m[2]}` : s;
}

const markSvg = () => `<span class="card__mark" aria-hidden="true"><svg class="card__stroke" viewBox="0 0 600 40" preserveAspectRatio="none" focusable="false"><path d="M6 30 C60 10 110 8 150 22 C190 36 230 34 280 18 C330 4 380 6 420 22 C460 36 520 30 594 12" pathLength="1" fill="none" vector-effect="non-scaling-stroke" style="stroke-dasharray:1;stroke-dashoffset:1"/></svg></span>`;

/** Swatch dot row: the first dot is the mark (dot → short swipe), then up to 6 dots and "+N". Decorative: the line
 *  under it states the shade count in words. */
function swatchRow(list, total = 0) {
  const [first, ...rest] = list;
  const shown = rest.slice(0, 6);
  // "+N" counts the rest of the pack (a 10-pack sampled at 5 dots shows "+5"), else the unsampled colours.
  const more = Math.max(list.length, total) - 1 - shown.length;
  return `<p class="card__sw" aria-hidden="true" style="--dot:${first}">
      <span class="card__mark"><svg class="card__stroke" viewBox="0 0 600 40" preserveAspectRatio="none" focusable="false"><path d="M6 30 C60 10 110 8 150 22 C190 36 230 34 280 18 C330 4 380 6 420 22 C460 36 520 30 594 12" pathLength="1" fill="none" vector-effect="non-scaling-stroke" style="stroke-dasharray:1;stroke-dashoffset:1"/></svg></span>
      <span class="card__rest">${shown.map((c) => `<span class="card__sd" style="--dot:${c}"></span>`).join('')}${more > 0 ? `<span class="card__more">+${more}</span>` : ''}</span>
    </p>`;
}

/** Shelf quick-add label: "Add 01 Cherry Rush · ₹449" on wide screens; phones hide the middle (CSS) and read
 *  "Add · ₹449" on one line. Screen readers always get the full label. */
function addHtml(what, price) {
  return `<span class="card__add-t">Add<span class="card__add-v"> ${escapeHtml(what)}</span> · ${formatPrice(price)}</span>`;
}

/** Shade select → the quick add's payload and label (one delegated listener for the whole document). */
let wired = false;
export function mountCards() {
  if (wired || typeof document === 'undefined') return;
  wired = true;
  document.addEventListener('change', (e) => {
    const s = e.target.closest?.('[data-card-variant]');
    if (!s) return;
    const btn = s.closest('.card')?.querySelector('.card__add');
    if (!btn) return;
    const d = JSON.parse(btn.dataset.add);
    const radio = s.type === 'radio';
    const o = (radio ? s.dataset : s.selectedOptions[0]?.dataset) || {};
    d.size = s.value;
    d.price = Number(o.price) || d.price;
    if (o.shade) d.shade = o.shade;
    if (o.handle) {
      // A shade that is its own product (True Stay): the card's photo, link and payload follow it.
      d.handle = o.handle;
      const c = s.closest('.card');
      const im = c.querySelector('.card__img:not(.card__img--alt)');
      if (o.src && im) { d.img = o.file; im.src = o.src; im.alt = o.alt || im.alt; }
      const a = c.querySelector('.card__link');
      if (a?.dataset.unbuilt) a.dataset.unbuilt = `/products/${o.handle}`;
      if (o.shade) c.querySelector('.card__sw')?.style.setProperty('--dot', o.shade);
    }
    btn.dataset.add = JSON.stringify(d);
    if (radio) {
      const c = s.closest('.card');
      if (o.shade) c.querySelector('.card__sw')?.style.setProperty('--dot', o.shade);
      const pick = c.querySelector('[data-card-pick]');
      if (pick) pick.textContent = o.name;
      const pr = c.querySelector('.card__price');
      if (pr?.firstChild?.nextSibling?.nodeType === 3) pr.firstChild.nextSibling.textContent = formatPrice(d.price);
      btn.innerHTML = addHtml(o.name.replace(' · ', ' '), d.price);
    } else if (btn.querySelector('.card__add-v')) btn.innerHTML = addHtml('to bag', d.price);
    else btn.textContent = `Add to bag · ${formatPrice(d.price)}`;
  });
}
