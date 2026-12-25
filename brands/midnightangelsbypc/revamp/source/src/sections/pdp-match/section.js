// Shopify port: snippets/make-it-a-match.liquid, rendered as a block of sections/main-product.liquid (product + the
// kids twin product from a metafield). Product §5 "Make it a Match": the PDP's hero moment (DESIGN-DIRECTION §4.4; CRO P17).
// Chips "Just me · + Mini" (no "+ Partner": no couple twin exists for this print).
// Rest frame (fix round 2): the story is told at rest, and nothing moves. A fixed 8:5 stage holds her daylight photo
// (-8, the red bucket hat: not the gallery's first photo) at 70 % and the kids twin as a 30 % peek at the right edge
// (clip-path inset, its "Mini" tag and "₹1,299" on it), plus the teaser "Same print for your mini · from ₹1,299".
// Tap "+ Mini" or the peek: flipReflow 600 ms power3.out, the twin fills to 50 %, both photos re-crop so the chest
// prints sit on one line (CSS vars per photo), then a 1.5 px stitched seam draws from her print to the mini's
// (clip-path, 400 ms). Names, prices and two size-pill rows appear under the stage (it keeps its height: no shift).
// The button reads "Pick both sizes · from ₹3,098" (outline) and turns solid --angel-deep "Add both to bag · ₹3,098"
// once both sizes are picked. Add both: both photos fold into the bag (§4.7), her set first, the mini 120 ms later.
// "Just me" reverses in 400 ms (seam hidden first). Chip indicator: CSS 240 ms.
// Phone (390 px): the same rest frame, tap, Flip, seam and fold. The block sits below the first screen and grows
// downward only, so the buy block never moves.
// Picker rules (CRO 18): every size here is in stock; no size is preselected; the button is never disabled: until both
// sizes are chosen a tap names the missing one and moves focus to its pills.
// Reduced motion: instant layout swap, the seam shown at once, no fold.
import { escapeHtml, formatPrice, linkAttrs } from '../../lib/data.js';
import { card, twin, state, setState, photo, photoLqip, HANDLE } from '../../lib/pdp.js';
import { flipReflow, gsap, prefersReduced } from '../../lib/motion.js';
import { addToBag } from '../../lib/ui.js';
import { foldTo } from '../../lib/fold.js';

const HER_PHOTO = 8; // the red-bucket-hat daylight shot (fix round 2: -9 is the gallery's first photo)
const lowest = (c) => Math.min(...c.variants.map((v) => v.price));
const range = (c) => {
  const lo = lowest(c), hi = Math.max(...c.variants.map((v) => v.price));
  return lo === hi ? formatPrice(lo) : `${formatPrice(lo)}–${formatPrice(hi)}`;
};
/** "2–4: ₹1,299 · 6–12: ₹1,499" from the kids variants (grouped by price, store order). */
const priceBands = (c) => {
  const out = [];
  for (const v of c.variants) {
    const last = out[out.length - 1];
    if (last && last.price === v.price) last.to = v.size; else out.push({ from: v.size, to: v.size, price: v.price });
  }
  return out.map((b) => `${b.from === b.to ? b.from : `${b.from}–${b.to}`}: ${formatPrice(b.price)}`).join(' · ');
};
const pills = (c, who, label) => `<div class="mpills" role="radiogroup" aria-label="${escapeHtml(label)}" data-pills="${who}">
  ${c.variants.map((v, i) => `<button class="mpill t-num" type="button" role="radio" aria-checked="false" tabindex="${i ? -1 : 0}" data-v="${escapeHtml(v.size)}"${v.available ? '' : ' disabled'}>${escapeHtml(v.size)}${v.available ? '' : '<span class="visually-hidden"> (sold out)</span>'}</button>`).join('')}
</div>`;

export function render() {
  const a = card(), b = twin();
  if (!a || !b) return '<div hidden></div>';
  const kidsName = 'Pretty Gangsta Kids';
  return `<section class="match" data-section="pdp-match" data-chapter="match" aria-labelledby="match-h" data-fold-scope>
  <div class="match__head">
    <p class="t-eyebrow">Twin with your mini</p>
    <h2 class="match__h" id="match-h">Make it a Match</h2>
  </div>
  <div class="match__chips" role="group" aria-label="Who is it for?">
    <span class="match__ind" aria-hidden="true"></span>
    <button class="match__chip is-on" type="button" aria-pressed="true" data-who="me" data-track="pdp_match_mini" data-track-value="me">Just me</button>
    <button class="match__chip" type="button" aria-pressed="false" data-who="mini" data-track="pdp_match_mini" data-track-value="mini">+ Mini</button>
  </div>
  <div class="match__frame" data-frame>
    <div class="match__stage" data-stage>
      <span class="match__media match__media--her" data-col="her" data-fold-src${photoLqip(HER_PHOTO)}>${photo(HER_PHOTO, { sizes: '(max-width: 767px) 70vw, 24vw', alt: a.img?.alt || a.name })}<span class="match__tag" aria-hidden="true">Her</span></span>
      <button class="match__media match__media--mini match__peek" type="button" data-col="mini" data-peek data-mini data-track="pdp_match_mini" data-track-value="peek" aria-label="Twin with your mini: show ${kidsName}, from ${formatPrice(lowest(b))}"${photoLqip(1, b.handle)}>${photo(1, { h: b.handle, sizes: '(max-width: 767px) 46vw, 17vw', alt: b.img?.alt || kidsName })}<span class="match__tag" aria-hidden="true">Mini</span><span class="match__peekprice t-price" aria-hidden="true">${formatPrice(lowest(b))}</span></button>
      <span class="match__seam" data-seam aria-hidden="true" hidden></span>
    </div>
    <div class="match__infos" data-both hidden>
      <div class="match__info">
        <p class="match__name">${escapeHtml(a.name)}</p>
        <p class="match__price t-price">${formatPrice(a.price)} <span class="match__sizes t-small">${escapeHtml(a.range)}</span></p>
        ${pills(a, 'her', `Size for ${a.name}`)}
      </div>
      <div class="match__info">
        <p class="match__name"><a ${linkAttrs(b.live)}>${kidsName}</a></p>
        <p class="match__price t-price" data-mini-price>${range(b)}</p>
        <p class="match__bands t-small">Kids sizes ${escapeHtml(priceBands(b))}</p>
        ${pills(b, 'mini', `Kids size for ${kidsName}`)}
      </div>
    </div>
  </div>
  <p class="match__teaser" data-teaser>Same print for your mini <span aria-hidden="true">·</span> <strong class="t-price">from ${formatPrice(lowest(b))}</strong></p>
  <button class="btn btn--outline match__add" type="button" data-match-add data-both hidden data-track="pdp_match_pick">Pick both sizes · from ${formatPrice(a.price + lowest(b))}</button>
  <p class="match__msg t-small" data-msg aria-live="polite"></p>
</section>`;
}

export function mount(el) {
  const a = card(), b = twin();
  if (!a || !b) return;
  const peek = el.querySelector('[data-peek]');
  const btn = el.querySelector('[data-match-add]');
  const msg = el.querySelector('[data-msg]');
  const ind = el.querySelector('.match__ind');
  const seam = el.querySelector('[data-seam]');
  const frame = el.querySelector('[data-frame]');
  const herMedia = el.querySelector('.match__media--her');
  const miniMedia = el.querySelector('.match__media--mini');
  const teaser = el.querySelector('[data-teaser]');
  const local = { mini: '' };
  const both = () => el.classList.contains('is-both');
  const priceOf = (c, s) => c.variants.find((v) => v.size === s)?.price;
  const paintPills = (who, val) => el.querySelectorAll(`[data-pills="${who}"] .mpill`).forEach((p, i, all) => {
    const on = p.dataset.v === val;
    p.setAttribute('aria-checked', String(on));
    p.tabIndex = on || (!val && i === [...all].findIndex((x) => !x.disabled)) ? 0 : -1;
  });
  const paint = () => {
    paintPills('her', state.size);
    paintPills('mini', local.mini);
    const pa = priceOf(a, state.size), pb = priceOf(b, local.mini);
    el.querySelector('[data-mini-price]').textContent = pb ? formatPrice(pb) : range(b);
    const ready = Boolean(pa && pb);
    const total = (pa || a.price) + (pb || lowest(b));
    const label = ready ? `Add both to bag · ${formatPrice(total)}` : `Pick both sizes · ${pb ? '' : 'from '}${formatPrice(total)}`;
    if (btn.textContent !== label) btn.textContent = label;
    btn.classList.toggle('btn--solid', ready); btn.classList.toggle('btn--outline', !ready);
    btn.dataset.track = ready ? 'pdp_match_add' : 'pdp_match_pick';
    if (ready) btn.dataset.add = JSON.stringify({ handle: a.handle, title: a.name, line: a.line, price: pa, size: state.size, img: a.img?.small || null, qty: 1 });
    else btn.removeAttribute('data-add');
  };
  paint();
  addEventListener('pdp:change', paint);

  // The seam: from her print to the mini's print (both cropped so the print sits at 50 % of the photo height, CSS),
  // drawn once per "+ Mini".
  const placeSeam = () => {
    const f = frame.getBoundingClientRect(), h = herMedia.getBoundingClientRect(), m = miniMedia.getBoundingClientRect();
    const inset = Math.min(22, h.width * 0.1); // stop short of each print so the stitch never covers it
    const x1 = h.left + h.width / 2 - f.left + inset, x2 = m.left + m.width / 2 - f.left - inset;
    seam.style.left = `${x1}px`; seam.style.width = `${Math.max(0, x2 - x1)}px`;
    seam.style.top = `${h.top + h.height / 2 - f.top}px`;
  };
  const drawSeam = () => {
    if (!both()) return;
    placeSeam(); seam.hidden = false;
    if (prefersReduced()) return;
    gsap.fromTo(seam, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.4, ease: 'power2.inOut', clearProps: 'clipPath' });
  };
  addEventListener('resize', () => { if (both() && !seam.hidden) placeSeam(); }, { passive: true });

  // Pills: tap, or arrow keys inside a group (radio pattern).
  el.addEventListener('click', (e) => {
    const p = e.target.closest('.mpill');
    if (!p || p.disabled) return;
    msg.textContent = '';
    if (p.closest('[data-pills="her"]')) setState({ size: p.dataset.v }); else { local.mini = p.dataset.v; paint(); }
  });
  el.addEventListener('keydown', (e) => {
    const p = e.target.closest?.('.mpill');
    if (!p || !['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'].includes(e.key)) return;
    e.preventDefault();
    const group = [...p.parentElement.querySelectorAll('.mpill:not([disabled])')];
    const next = group[(group.indexOf(p) + (/Right|Down/.test(e.key) ? 1 : -1) + group.length) % group.length];
    next.click(); next.focus();
  });

  // Chips: the Flip reflow (§4.4), then the seam. The indicator pill slides under the active chip (CSS transform, 240 ms).
  const chips = el.querySelectorAll('.match__chip');
  const moveInd = (chip) => { ind.style.width = `${chip.offsetWidth}px`; ind.style.transform = `translateX(${chip.offsetLeft - 4}px)`; };
  requestAnimationFrame(() => moveInd(chips[0]));
  addEventListener('resize', () => moveInd(el.querySelector('.match__chip.is-on')), { passive: true });
  const choose = (want) => {
    if (want === both()) return;
    const chip = [...chips].find((c) => (c.dataset.who === 'mini') === want);
    chips.forEach((c) => { const on = c === chip; c.classList.toggle('is-on', on); c.setAttribute('aria-pressed', String(on)); });
    moveInd(chip);
    msg.textContent = '';
    seam.hidden = true;
    const items = el.querySelectorAll('[data-col], [data-both], [data-teaser]');
    flipReflow(items, () => {
      el.querySelectorAll('[data-both]').forEach((n) => { n.hidden = !want; });
      teaser.hidden = want;
      el.classList.toggle('is-both', want);
      peek.tabIndex = want ? -1 : 0;
      paint();
    }, { duration: want ? 0.6 : 0.4, onComplete: want ? drawSeam : undefined });
  };
  chips.forEach((chip) => chip.addEventListener('click', () => choose(chip.dataset.who === 'mini')));
  // The peek is the second way in: a tap on the twin at the edge runs the same "+ Mini" Flip.
  peek.addEventListener('click', () => choose(true));

  // Add both: the mini goes in first, quietly (its own pdp_match_add event); then lib/ui.js adds her set from data-add
  // (her photo folds into the bag, the drawer opens) and the mini's photo folds 120 ms after hers.
  btn.addEventListener('click', () => {
    const missing = !state.size ? 'her' : !local.mini ? 'mini' : null;
    if (missing) {
      msg.textContent = missing === 'her' ? `Pick a size for ${a.name} first (${a.range})` : 'Pick a kids size for the mini first';
      el.querySelector(`[data-pills="${missing}"] .mpill:not([disabled])`)?.focus();
      return;
    }
    const m = { handle: b.handle, title: 'Pretty Gangsta Kids', line: b.line, price: priceOf(b, local.mini), size: local.mini, img: b.img?.small || null, qty: 1 };
    addToBag(m, { open: false });
    (window.dataLayer = window.dataLayer || []).push({ event: 'pdp_match_add', handle: m.handle, price: m.price, qty: 1, size: m.size });
    const miniImg = miniMedia.querySelector('img');
    setTimeout(() => foldTo(miniImg), 120);
  });
}

export { HANDLE };
