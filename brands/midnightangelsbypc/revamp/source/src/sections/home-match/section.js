// Shopify port: sections/make-it-a-match.liquid (blocks: product + twin product; links to the matching collections).
// Home §7 Chapter 03 MATCH (CRO H4, H7; DESIGN-DIRECTION §4.4). Kinetic MATCH steps in pairs (§4.2). Real twins only
// (products.json): each slide starts "Just me"; "+ Mini" makes room, the main photo slides to share the frame and the
// kids' twin steps in with its own size and price (flipReflow, 600 ms), and the button becomes "Add both to bag".
// Sizes are native selects (44 px); impossible sizes are disabled before the tap; the button is never disabled: until
// sizes are chosen it reads "Pick sizes" and moves focus to the first empty picker. No bundle saving is claimed.
// Phone: one pair per snap slide, photos side by side (≈ 170 px each), same Flip. Desktop: three pairs.
// Fix round 2: the Hearts On Display pair is dropped until the print match is confirmed (fact check). Measurement: the
// button reads data-track="home_match_pick" until the sizes are chosen; then "home_match_add" with data-add (handle,
// price, qty, size). "Add both" adds the mini here and pushes its own home_match_add, ui.js adds the main set.
// Fix round 3: the rest frame shows the pairing. Each "Just me" photo carries a fixed 96 px thumbnail of the kids' twin
// in its bottom-right corner, labelled "Mini · ₹1,299–₹1,499" (the twin's real price range); tapping it does what
// "+ Mini" does (home_match_mini). Static at rest, hidden once the mini column is open. The main photos are each set's
// other daylight photo (lib/curation.js), so no photo appears twice on the home page.
import { escapeHtml, img, linkAttrs, countOf, formatPrice, lqipStyle } from '../../lib/data.js';
import { cardData } from '../../lib/catalogue.js';
import { homeCard } from '../../lib/curation.js';
import { getProduct } from '../../lib/data.js';
import { kineticWord, mountKineticWord } from '../../lib/kinetic.js';
import { flipReflow } from '../../lib/motion.js';
import { addToBag } from '../../lib/ui.js';

const PAIRS = [
  ['pretty-gangsta-tshirt-pjs-by-pc', 'pretty-gangsta-kids-tshirt-pjs-by-pc'],
  ['amalfi-tshirt-pjs-by-pc', 'amalfi-kids-tshirt-pjs-by-pc'],
  ['sardines-tshirt-pjs-by-pc', 'sardines-kids-tshirt-pjs-by-pc'],
].map(([a, b]) => [homeCard('match', a), cardData(b)]).filter(([a, b]) => a && b);

const priceText = (c) => `${c.from ? 'from ' : ''}${formatPrice(c.price)}`;
const sizeSelect = (c, id, who) => `<label class="pair__size"><span class="visually-hidden">Size for ${escapeHtml(who)}</span>
  <select id="${id}" data-size data-handle="${c.handle}">
    <option value="">Size</option>
    ${c.variants.map((v) => `<option value="${escapeHtml(v.size)}"${v.available ? '' : ' disabled'}>${escapeHtml(v.size)}${v.available ? '' : ' (sold out)'}</option>`).join('')}
  </select></label>`;
/** "₹1,299–₹1,499" from the twin's own variants (products.json price_min / price_max). */
const rangeOf = (c) => { const p = getProduct(c.handle); return p && p.price_max > p.price_min ? `${formatPrice(p.price_min)}–${formatPrice(p.price_max)}` : formatPrice(c.price); };
const miniThumb = (b) => `<button class="pair__mini" type="button" data-mini data-track="home_match_mini" aria-label="Add the mini: ${escapeHtml(b.name)}, ${escapeHtml(rangeOf(b))}">
    <img src="${img(b.img.thumb)}" width="96" height="96" alt="" loading="lazy" decoding="async">
    <span class="pair__minil t-num" aria-hidden="true">Mini · ${rangeOf(b)}</span>
  </button>`;
const col = (c, i, role, twin) => `<div class="pair__col pair__col--${role}"${role === 'mini' ? ' hidden' : ''} data-col="${role}">
  <div class="pair__mwrap"><a class="pair__media" ${linkAttrs(c.live)} data-fold-src${lqipStyle(`c/${c.img.file}`)}><img src="${img(c.img.small)}" width="${c.img.width}" height="${c.img.height}" sizes="(max-width: 767px) 80vw, 26vw" alt="${escapeHtml(c.img.alt)}" loading="lazy" decoding="async"></a>${twin ? miniThumb(twin) : ''}</div>
  <p class="pair__name">${escapeHtml(c.name)}</p>
  <p class="pair__price t-price" data-price>${priceText(c)}</p>
  ${role === 'me' && c.reviews ? `<p class="pair__rev t-num">${c.reviews} review${c.reviews === 1 ? '' : 's'}</p>` : ''}
  ${sizeSelect(c, `pair-${i}-${role}`, role === 'mini' ? `${c.name} (kids)` : c.name)}
</div>`;

export function render() {
  return `
<section class="chapter chapter--match section" data-chapter="match" data-section="match" aria-labelledby="match-h">
  <div class="container chapter__head">
    <p class="chapter__n t-eyebrow">Chapter 03</p>
    ${kineticWord('MATCH')}
    <h2 class="t-h2 chapter__h" id="match-h">Match: the same print for your mini</h2>
    <p class="match__links">
      <a class="chip" ${linkAttrs('/collections/family-matching-pyjama-sets')} data-track="home_match_family">Family Matching Pyjama Sets <span class="t-num">${countOf('family-matching-pyjama-sets')}</span></a>
      <a class="chip" ${linkAttrs('/collections/all-couple-nightwears')} data-track="home_match_couple">Couple <span class="t-num">${countOf('all-couple-nightwears')}</span></a>
      <a class="chip" ${linkAttrs('/collections/mom-baby')} data-track="home_match_mombaby">MOM &amp; BABY!</a>
    </p>
  </div>
  <div class="container">
    <ul class="pairs" role="list" data-rail>
      ${PAIRS.map(([a, b], i) => `
      <li class="pair" data-pair="${i}" data-fold-scope>
        <div class="pair__chips" role="group" aria-label="${escapeHtml(a.name)}: who is it for?">
          <button class="chip is-on" type="button" aria-pressed="true" data-who="me">Just me</button>
          <button class="chip" type="button" aria-pressed="false" data-who="mini">+ Mini</button>
        </div>
        <div class="pair__frame" data-frame>${col(a, i, 'me', b)}${col(b, i, 'mini')}</div>
        <button class="btn btn--outline pair__add" type="button" data-pair-add data-track="home_match_pick">Pick a size · ${formatPrice(a.price)}</button>
        <p class="pair__msg t-small" aria-live="polite" data-msg></p>
      </li>`).join('')}
    </ul>
  </div>
</section>`;
}

export function mount(el) {
  mountKineticWord(el.querySelector('[data-kword]'));
  el.querySelectorAll('[data-pair]').forEach((li) => {
    const [a, b] = PAIRS[Number(li.dataset.pair)];
    const mini = li.querySelector('[data-col="mini"]');
    const btn = li.querySelector('[data-pair-add]');
    const msg = li.querySelector('[data-msg]');
    const sel = { me: li.querySelector('[data-col="me"] select'), mini: mini.querySelector('select') };
    const both = () => !mini.hidden;
    const priceOf = (c, s) => c.variants.find((v) => v.size === s.value)?.price;
    const item = (c, s) => ({ handle: c.handle, title: c.name, line: c.line, price: priceOf(c, s), size: s.value, img: c.img?.small || null, qty: 1 });
    const paint = () => {
      const pa = priceOf(a, sel.me), pb = priceOf(b, sel.mini);
      mini.querySelector('[data-price]').textContent = pb ? formatPrice(pb) : priceText(b);
      const ready = both() ? pa && pb : pa;
      const total = both() ? (pa || a.price) + (pb || b.price) : (pa || a.price);
      const fromTxt = both() && !pb && b.from ? 'from ' : '';
      btn.textContent = ready
        ? `${both() ? 'Add both to bag' : 'Add to bag'} · ${formatPrice(total)}`
        : `${both() ? 'Pick both sizes' : 'Pick a size'} · ${fromTxt}${formatPrice(total)}`;
      // One solid action per phone screen (CRO): outline while it asks for a size, solid once it can add.
      btn.classList.toggle('btn--solid', Boolean(ready)); btn.classList.toggle('btn--outline', !ready);
      // Count an add only when one happens: pick → add, with the main set's payload for ui.js and track.js.
      btn.dataset.track = ready ? 'home_match_add' : 'home_match_pick';
      if (ready) btn.dataset.add = JSON.stringify(item(a, sel.me));
      else btn.removeAttribute('data-add');
      msg.textContent = '';
    };
    sel.me.addEventListener('change', paint);
    sel.mini.addEventListener('change', paint);
    // The twin's thumbnail on the "Just me" photo does what "+ Mini" does.
    li.querySelector('[data-mini]')?.addEventListener('click', () => li.querySelector('[data-who="mini"]').click());
    li.querySelectorAll('[data-who]').forEach((chip) => chip.addEventListener('click', () => {
      const want = chip.dataset.who === 'mini';
      if (want === both()) return;
      li.querySelectorAll('[data-who]').forEach((c) => { const on = c === chip; c.classList.toggle('is-on', on); c.setAttribute('aria-pressed', String(on)); });
      const cols = li.querySelectorAll('[data-col]');
      flipReflow(cols, () => { mini.hidden = !want; li.classList.toggle('is-both', want); paint(); }, { duration: want ? 0.6 : 0.4 });
    }));
    btn.addEventListener('click', () => {
      const missing = !sel.me.value ? sel.me : both() && !sel.mini.value ? sel.mini : null;
      if (missing) { msg.textContent = both() ? 'Pick a size for each set first' : 'Pick your size first'; missing.focus(); return; }
      // Ready: ui.js adds the main set from data-add (and opens the bag); track.js pushes its home_match_add.
      // "Add both": the mini goes in first, quietly, with its own home_match_add event.
      if (both()) {
        const m = item(b, sel.mini);
        addToBag(m, { open: false });
        (window.dataLayer = window.dataLayer || []).push({ event: 'home_match_add', handle: m.handle, price: m.price, qty: 1, size: m.size });
      }
    });
  });
}
