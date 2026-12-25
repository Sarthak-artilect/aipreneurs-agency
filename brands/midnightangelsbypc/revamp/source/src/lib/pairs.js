// "Make it a Match" pairs (DESIGN-DIRECTION §4.4; CRO C7) for the collection band "Twin with your mini". Same markup and
// look as the home chapter (classes .pairs / .pair from sections/home-match/section.css), with the collection's own
// events. Real twins only (products.json): each slide starts "Just me"; "+ Mini" makes room (flipReflow 600 ms, 400 ms
// back), the kids twin steps in with its own size select and price, and the button becomes "Add both to bag".
// Both prices are shown; no bundle saving is claimed (none exists). Sizes that cannot be bought are disabled before the
// tap; the button is never disabled: until the sizes are chosen it reads "Pick a size" and moves focus to the picker.
// Phone: one pair per snap slide, photos side by side (≈ 170 px). Desktop: three pairs in view, the rest scroll.
// duo (collection band): both pieces show at rest, her set ≈ 60 % + the kids twin ≈ 40 % in one 4:5 frame, with both
// prices on one line ("Her ₹1,799 · Mini ₹1,299–₹1,499", from products.json). "Just me / + Mini" then only sets the
// sizes and what is added (the kids size select steps in; the button becomes "Add both to bag").
// Shopify port: snippets/match-pair.liquid (product + twin product blocks).
import { escapeHtml, img, linkAttrs, formatPrice, lqipStyle } from './data.js';
import { cardData } from './catalogue.js';
import { flipReflow } from './motion.js';
import { addToBag } from './ui.js';

/** [women's set, kids twin] card data; pairs whose twin is missing are dropped. */
export const pairsFor = (list) => list.map(([a, b]) => [cardData(a), cardData(b)]).filter(([a, b]) => a && b);

const priceText = (c) => `${c.from ? 'from ' : ''}${formatPrice(c.price)}`;
/** "₹1,299–₹1,499" from the variants (or one price). */
const rangeText = (c) => {
  const ps = c.variants.map((v) => v.price).filter((n) => n > 0);
  const lo = Math.min(...ps), hi = Math.max(...ps);
  return !ps.length ? formatPrice(c.price) : lo === hi ? formatPrice(lo) : `${formatPrice(lo)}–${formatPrice(hi)}`;
};
const duoImg = (c, who, sizes) => `<a class="pair__duo-i" ${linkAttrs(c.live)} data-fold-src${lqipStyle(`c/${c.img.file}`)}><img src="${img(c.img.small)}" width="${c.img.width}" height="${c.img.height}" sizes="${sizes}" alt="${escapeHtml(c.img.alt)}" loading="lazy" decoding="async"><span class="pair__duo-tag" aria-hidden="true">${who}</span></a>`;
const duoHtml = (a, b) => `<div class="pair__duo">${duoImg(a, 'Her', '(max-width: 767px) 170px, 16vw')}${duoImg(b, 'Mini', '(max-width: 767px) 110px, 11vw')}</div>
    <div>
      <p class="pair__duo-name"><a ${linkAttrs(a.live)}>${escapeHtml(a.name)}</a> <span class="visually-hidden">with ${escapeHtml(kidsName(b))}</span></p>
      <p class="pair__duo-prices t-num">Her ${rangeText(a)} · Mini ${rangeText(b)}</p>
      ${a.reviews ? `<p class="pair__duo-rev t-num">Her set: ${a.reviews} review${a.reviews === 1 ? '' : 's'}</p>` : ''}
    </div>`;
/** "Amalfi  - Kids" (the store title minus the line) → "Amalfi Kids". */
const kidsName = (c) => `${c.name.replace(/\s*-\s*Kids$/i, '').replace(/\s+/g, ' ')} Kids`;
const sizeSelect = (c, id, who) => `<label class="pair__size"><span class="visually-hidden">Size for ${escapeHtml(who)}</span>
  <select id="${id}" data-size>
    <option value="">${c.sizes.length && /^\d/.test(c.sizes[0]) ? 'Kids size' : 'Size'}</option>
    ${c.variants.map((v) => `<option value="${escapeHtml(v.size)}"${v.available ? '' : ' disabled'}>${escapeHtml(v.size)}${v.available ? '' : ' (sold out)'}</option>`).join('')}
  </select></label>`;
const col = (c, id, role) => {
  const name = role === 'mini' ? kidsName(c) : c.name;
  return `<div class="pair__col pair__col--${role}"${role === 'mini' ? ' hidden' : ''} data-col="${role}">
  <a class="pair__media" ${linkAttrs(c.live)} data-fold-src${lqipStyle(`c/${c.img.file}`)}><img src="${img(c.img.small)}" width="${c.img.width}" height="${c.img.height}" sizes="(max-width: 767px) 80vw, 26vw" alt="${escapeHtml(c.img.alt)}" loading="lazy" decoding="async"></a>
  <p class="pair__name">${escapeHtml(name)}</p>
  <p class="pair__price t-price" data-price>${priceText(c)}</p>
  ${role === 'me' && c.reviews ? `<p class="pair__rev t-num">${c.reviews} review${c.reviews === 1 ? '' : 's'}</p>` : ''}
  ${sizeSelect(c, `${id}-${role}`, name)}
</div>`;
};

/** Markup for a list of pairs. `id` prefixes element ids. */
export function pairsHtml(pairs, { id = 'pair', label = 'Matching pairs', duo = false } = {}) {
  return `<ul class="pairs" role="list" data-rail aria-label="${escapeHtml(label)}">
  ${pairs.map(([a, b], i) => `
  <li class="pair${duo ? ' pair--duo' : ''}" data-pair="${i}" data-fold-scope>
    ${duo ? duoHtml(a, b) : ''}
    <div class="pair__chips" role="group" aria-label="${escapeHtml(a.name)}: who is it for?">
      <button class="chip is-on" type="button" aria-pressed="true" data-who="me">Just me</button>
      <button class="chip" type="button" aria-pressed="false" data-who="mini">+ Mini</button>
    </div>
    <div class="pair__frame" data-frame>${col(a, `${id}-${i}`, 'me')}${col(b, `${id}-${i}`, 'mini')}</div>
    <button class="btn btn--outline pair__add" type="button" data-pair-add>Pick a size · ${formatPrice(a.price)}</button>
    <p class="pair__msg t-small" aria-live="polite" data-msg></p>
  </li>`).join('')}
</ul>`;
}

/** Wire the pairs under `root`. Events: `${prefix}_pick` until the sizes are chosen, then `${prefix}_add` (one per item). */
export function mountPairs(root, pairs, { prefix = 'collection_match' } = {}) {
  root.querySelectorAll('[data-pair]').forEach((li) => {
    const [a, b] = pairs[Number(li.dataset.pair)];
    const mini = li.querySelector('[data-col="mini"]');
    const btn = li.querySelector('[data-pair-add]');
    const msg = li.querySelector('[data-msg]');
    const sel = { me: li.querySelector('[data-col="me"] select'), mini: mini.querySelector('select') };
    const both = () => !mini.hidden;
    const priceOf = (c, s) => c.variants.find((v) => v.size === s.value)?.price;
    const item = (c, s, name) => ({ handle: c.handle, title: name, line: c.line, price: priceOf(c, s), size: s.value, img: c.img?.small || null, qty: 1 });
    const paint = () => {
      const pa = priceOf(a, sel.me), pb = priceOf(b, sel.mini);
      mini.querySelector('[data-price]').textContent = pb ? formatPrice(pb) : priceText(b);
      const ready = both() ? pa && pb : pa;
      const total = both() ? (pa || a.price) + (pb || b.price) : (pa || a.price);
      const fromTxt = both() && !pb && b.from ? 'from ' : '';
      btn.textContent = ready
        ? `${both() ? 'Add both to bag' : 'Add to bag'} · ${formatPrice(total)}`
        : `${both() ? 'Pick both sizes' : 'Pick a size'} · ${fromTxt}${formatPrice(total)}`;
      // One solid ask per screen: outline while it asks for a size, solid once it can add.
      btn.classList.toggle('btn--solid', Boolean(ready)); btn.classList.toggle('btn--outline', !ready);
      btn.dataset.track = ready ? `${prefix}_add` : `${prefix}_pick`;
      if (ready) btn.dataset.add = JSON.stringify(item(a, sel.me, a.name));
      else btn.removeAttribute('data-add');
      msg.textContent = '';
    };
    paint();
    sel.me.addEventListener('change', paint);
    sel.mini.addEventListener('change', paint);
    li.querySelectorAll('[data-who]').forEach((chip) => chip.addEventListener('click', () => {
      const want = chip.dataset.who === 'mini';
      if (want === both()) return;
      li.querySelectorAll('[data-who]').forEach((c) => { const on = c === chip; c.classList.toggle('is-on', on); c.setAttribute('aria-pressed', String(on)); });
      flipReflow(li.querySelectorAll('[data-col]'), () => { mini.hidden = !want; li.classList.toggle('is-both', want); paint(); }, { duration: want ? 0.6 : 0.4 });
    }));
    btn.addEventListener('click', () => {
      const missing = !sel.me.value ? sel.me : both() && !sel.mini.value ? sel.mini : null;
      if (missing) { msg.textContent = both() ? 'Pick a size for each set first' : 'Pick your size first'; missing.focus(); return; }
      // Ready: ui.js adds the main set from data-add (and opens the bag); track.js pushes its add event.
      // "Add both": the mini goes in first, quietly, with its own add event.
      if (both()) {
        const m = item(b, sel.mini, kidsName(b));
        addToBag(m, { open: false });
        (window.dataLayer = window.dataLayer || []).push({ event: `${prefix}_add`, handle: m.handle, price: m.price, qty: 1, size: m.size });
      }
    });
  });
}
