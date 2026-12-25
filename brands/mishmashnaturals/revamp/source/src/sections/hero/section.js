// Shopify port: sections/hero-out-of-the-pouch.liquid (settings: heading, subheading, the two kit products, proof line;
// blocks: the five pieces as product blocks with their cut-outs; the pouch figure from snippets/name-pouch.liquid; the
// name sheet from snippets/name-sheet.liquid; the phone bar from snippets/sticky-shop.liquid).
// Home 1 · Out of the Pouch (DESIGN-DIRECTION §4.1, §4.1a; opened by §4.2 The Name Print) · CRO H1, S7 · first phone
// screen CRO-SPEC §5.
//
// Load frame (prerendered, the LCP is the pouch <img>): H1 "Kids Want To Play. Parents Want Safety." (the brand's line,
// content/home.md; owner decision 2), the sub-line "We make play-safe makeup for kids 3–14." (approved), the pouch on
// the pastel sky with "Your Kid's Name" printed on its band (the opening, an inline script + CSS: pages/home.js head()),
// the CTA tray: "Shop the set with their name · ₹2,499" (opens the name sheet: the set, the live name, Add), "Or just
// the 5-piece kit · ₹1,998 ›" (the Natural Radiance page), and the proof line (card ratings verbatim, content/home.md).
//
// The scene (scrub on a CSS-sticky frame, never pin; phone 0.3 / desktop 0.6; label snap), progress through the runway:
//   0–.12 open     copy lifts away · the sky panel grows to the whole frame · pouch → its slot · tray → its dock
//   .08–.20 unzip  the zip pull runs right → left to 22 % of the seam; the slit opens behind it
//   .16–.40 rise   the print's twin (G0, §4.1a) rises out of the open zip and grows into the arch (G1)
//   .40–.66 climb  five pieces climb out one by one and land on the arch (blush, vanilla, strawberry = the crown,
//                  eyeshadow, coral balm); as each lands, the ingredient card shows its full verbatim list and a
//                  dashed curl draws to it (desktop: a name tag too). Labels at each landing: .46 .51 .56 .61 .66
//   .66–.84 dwell  nothing moves: "5 pieces · 1 pouch" / "Tap a piece to see its ingredients" (tap = recall)
//   .84–.94 fold   legs retract, the cap flattens into the card's four-stripe rule (G2); the pieces stand on it in
//                  front of the pouch; the zip closes
//   .86–.96 card   the tray's panel grows up into the buy card: the set (₹2,499) first, then Natural Radiance (₹1,998,
//                  never with the pouch), "Type their name ›"; its buttons lose `inert` at .92
// The CTA tray is never faded and never inert: it docks at the frame bottom and becomes the buy card's footer.
// Phones: the same scene, vertical only — the arch grows upward out of the pouch (taller than wide), pieces in the top
// half, one ingredient card, names by tap; short screens (≤ 720 px) sink the pouch while the card shows.
// Before JS, without JS, if the module fails, and under reduced motion: no runway. The load frame, then (same DOM) the
// static block: the four-stripe rule, the five pieces with their names and full ingredient lists, and the buy card.
// The phone bar (S7): after the whole hero section has gone (mountBar(bar, section)); it opens the name sheet too.
import { escapeHtml, formatPrice, img, info, addPayload, productLink, POUCH_SET, NR, POUCH, keep } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';
import { PIECES, POUCH_SET_LINE } from '../../lib/curation.js';
import { ratingHtml, priceHtml } from '../../lib/card.js';
import { policyLine } from '../../lib/shell.js';
import { icon } from '../../lib/icons.js';
import { pouchHtml, printName, fitName, TRACE, ZIP_TRAVEL, seamY, POUCH_RATIO } from '../../lib/pouch.js';
import { subscribe, bindNameField } from '../../lib/name.js';
import { makeDialog, closeAll } from '../../lib/dialog.js';
import { mountBar } from '../../lib/sticky-bar.js';
import { gsap, ScrollTrigger, mm, PHONE_MQ, WIDE_MQ, prefersReduced, LAND, puffLetters, isDesktop, lenis } from '../../lib/motion.js';
import { g0 as archG0, uniform, mix, standing, flattening, onCap, onPrint, COLORS } from './arch.js';

/** The pouch's rendered width (CSS .hero__stage .pouch): the preload in pages/home.js uses the same string. */
export const HERO_SIZES = '(min-width: 1024px) 460px, 330px';
/** Climb order (§4.1): blush, vanilla gloss, strawberry gloss (the crown), eyeshadow, coral balm = PIECES order. */
const LAND_AT = [0.46, 0.51, 0.56, 0.61, 0.66];
const FLY0 = [0.40, 0.46, 0.51, 0.56, 0.61]; // each flight ends on its label and starts where the last one landed
// Snap labels (§4.1, fix round 1): 0.12 (an empty sky) became 0.26: the arch about 80 % risen, the zip run, the tray
// docked. Going up past the first beat lands on the page top (label 0 → scroll 0), so the returning header never sits
// over the H1 of a parked load frame.
const LABELS = [0, 0.26, 0.40, 0.46, 0.51, 0.56, 0.61, 0.66, 0.75, 0.96, 1];
/** The beat to rest on from progress p moving in direction d: a label, 'top' (the page top) or null (stay). */
function beat(p, d) {
  const near = LABELS.find((l) => Math.abs(l - p) <= 0.004);
  if (near != null) return near === 0 ? (d < 0 ? 'top' : null) : near;
  const t = d > 0 ? LABELS.find((l) => l > p) : [...LABELS].reverse().find((l) => l < p);
  if (t == null) return null;
  return t === 0 ? 'top' : t;
}
/** Shelf order, left → right, in size order (compacts outside, the glosses in the middle). */
const SHELF = [0, 4, 1, 2, 3];
/** Desktop: the pieces on the cap (degrees from +x) and the side each name tag sits on. Change from §4.1 ("on the side
 *  facing the centre"): the tags face outward (the crown's sits beside it, level with its top, clear of the header's
 *  64 px zone), because on 760–800 px tall screens a tag
 *  facing the centre runs into the ingredient card; the middle of the arch is the card's. */
const CAP_DEG = [162, 126, 90, 54, 18];
const TAG = ['l', 'l', 'tr', 'r', 'r'];

const ctaShop = (track, cls = 'btn btn--solid') => `<button class="${cls}" type="button" data-name-open aria-haspopup="dialog" aria-controls="name-sheet" data-track="${track}">Shop the set with their name · <span class="num">${formatPrice(info(POUCH_SET).price)}</span></button>`;
const ctaKit = (track, cls = 'btn btn--ghost') => { const nr = info(NR); return `<a class="${cls}" ${productLink(nr)} data-track="${track}">Or just the 5-piece kit · <span class="num">${formatPrice(nr.price)}</span><span aria-hidden="true">${icon.chevron()}</span></a>`; };
/** "★ 4.7 (137) the set · ★ 4.9 (310) the kit · As Seen on Shark Tank India" (card counts verbatim, content/home.md;
 *  client to confirm which count is current: the two product pages also badge 58 and 193). */
export function proofLine() {
  const s = info(POUCH_SET).rating, k = info(NR).rating;
  const r = (x) => `<span class="rating"><span class="star" aria-hidden="true">★</span> <span class="num">${x.value}</span> <span class="rating__n num">(${x.count})</span></span>`;
  return `<span class="nw">${r(s)} the set ·</span> <span class="nw">${r(k)} the kit ·</span> <span class="nw">${escapeHtml(brand.sharkTank)}</span>`;
}
export { ctaShop, ctaKit };

// Phones show the pieces about 84 px tall: `sizes` = the 200 px file's width ÷ 3, so even a 3× phone takes the
// 200 px files (≈ 10 KB each; the hero's phone media stays under 100 KB, §4 budget). Desktop takes the 360 px files.
function pieceHtml(p, k) {
  const ss = [200, 360].map((h) => `${img(`cutouts/${p.cutout}-${h}.webp`)} ${Math.round((PIECE_W[p.cutout] * h) / 200)}w`).join(', ');
  return `<li class="pc pc--${TAG[k]}" data-pc="${k}" style="--ps:${p.scale}">
        <span class="pc__btn" data-pc-btn data-label="${escapeHtml(p.name)}: show its ingredients">
          <img class="pc__img" src="${img(`cutouts/${p.cutout}-200.webp`)}" srcset="${ss}" sizes="(min-width: 1024px) 240px, ${Math.floor(PIECE_W[p.cutout] / 3)}px" width="${PIECE_W[p.cutout]}" height="200" alt="" loading="lazy" fetchpriority="low" decoding="async">
          <span class="pc__tag" aria-hidden="true">${escapeHtml(p.name)}</span>
        </span>
        <div class="pc__txt" data-pc-txt>
          <p class="pc__n num" aria-hidden="true">${k + 1} / ${PIECES.length}</p>
          <h3 class="pc__name">${escapeHtml(p.name)}</h3>
          <p class="pc__ing"><span class="pc__lbl">Ingredients:</span> ${escapeHtml(p.ingredients).replace(/Vitamin E/g, 'Vitamin&nbsp;E')}</p>
        </div>
      </li>`;
}
/** Cut-out widths at 200 px tall (public/img/cutouts, README "Files"). */
const PIECE_W = { 'piece-blush': 270, 'piece-vanilla-gloss': 194, 'piece-strawberry-gloss': 188, 'piece-eyeshadow': 287, 'piece-balm': 127 };

function kitRow(handle, meta, track) {
  const x = info(handle);
  return `<li class="hk">
          <div class="hk__txt">
            <h3 class="hk__name"><a ${productLink(x)}>${escapeHtml(x.name)}</a></h3>
            <p class="hk__meta">${escapeHtml(meta)} · <span class="t-rating">${ratingHtml(x.rating)}</span></p>
          </div>
          <p class="hk__price">${priceHtml(x)}</p>
          <button class="btn btn--ghost hk__add" type="button" data-add="${addPayload(x)}" data-track="${track}" aria-label="Add ${escapeHtml(x.name)} to bag, ${formatPrice(x.price)}">${icon.plus()}<span>Add</span></button>
        </li>`;
}

export function render() {
  const set = info(POUCH_SET), pouch = info(POUCH);
  return `<section class="hero" data-section="hero" aria-labelledby="hero-h">
  <div class="hero__frame" data-frame>
    <div class="hero__load">
      <div class="hero__copy" data-copy>
        <h1 class="t-hero hero__h1" id="hero-h"><span class="hero__l">Kids Want To Play.</span> <span class="hero__l">Parents Want Safety.</span></h1>
        <p class="hero__sub">${keep('We make play-safe makeup for kids 3–14.')}</p>
      </div>
      <div class="hero__stage" data-stage>
        <span class="hero__sky" data-sky aria-hidden="true"></span>
        ${pouchHtml({ sizes: HERO_SIZES, eager: true, zip: true, slit: true, cls: 'hero__pouch', print: 'wait', attrs: 'data-pouch', imgAttrs: 'data-hero-img' })}
      </div>
      <div class="hero__tray" data-tray>
        <div class="hero__ctas">
          ${ctaShop('home_hero_shop', 'btn btn--solid hero__cta')}
          ${ctaKit('home_hero_kit', 'btn btn--ghost hero__cta2')}
        </div>
        <p class="hero__proof">${proofLine()}</p>
      </div>
    </div>

    <svg class="hero__arch" data-arch aria-hidden="true" focusable="false">
      ${COLORS.map((c) => `<path fill="none" stroke="${c}" stroke-linecap="butt" d="M0 0"/>`).join('')}
    </svg>
    <span class="hero__traypanel" data-traypanel aria-hidden="true"></span>

    <div class="hero__more" data-more>
      <span class="hero__rule" aria-hidden="true"></span>
      <p class="hero__inset" data-inset>${keep(POUCH_SET_LINE)}</p>
      <h2 class="visually-hidden">The five pieces in the set, and what each is made of</h2>
      <ol class="hero__pieces" data-pieces role="list">
      ${PIECES.map(pieceHtml).join('\n      ')}
      </ol>
      <p class="hero__dwell" data-dwell><span class="hero__dwell-a">5 pieces · 1 pouch</span><span class="hero__dwell-b">Tap a piece to see its ingredients</span></p>
      <svg class="hero__curls" data-curls aria-hidden="true" focusable="false">
        <defs>${PIECES.map((_, k) => `<mask id="curl-m${k}" maskUnits="userSpaceOnUse"><path data-curl-m pathLength="1" d="M0 0"/></mask>`).join('')}</defs>
        ${PIECES.map((_, k) => `<path class="hero__curl" data-curl mask="url(#curl-m${k})" d="M0 0"/>`).join('')}
      </svg>
      <span class="hero__shadow" data-shadow aria-hidden="true"></span>
      <div class="hero__card" data-card>
        <div class="hero__cardin">
          <ul class="hero__kits" role="list">
        ${kitRow(POUCH_SET, '5 pieces + Personalized Pouch', 'home_hero_card_add')}
        ${kitRow(NR, '5 pieces', 'home_hero_card_add')}
          </ul>
          ${policyLine('hero__policy')}
        </div>
      </div>
    </div>
  </div>

  <div class="sheet sheet--name" id="name-sheet" role="dialog" aria-modal="true" aria-labelledby="name-sheet-h" hidden>
    <div class="sheet__scrim" data-dialog-close></div>
    <div class="sheet__panel">
      <span class="sheet__edge" aria-hidden="true"></span>
      <div class="sheet__top">
        <h2 class="sheet__h" id="name-sheet-h">Their name on the pouch</h2>
        <button class="icon-btn" type="button" data-dialog-close>${icon.close()}<span class="visually-hidden">Close</span></button>
      </div>
      <div class="ns">
        ${pouchHtml({ sizes: '(min-width: 768px) 400px, 86vw', cls: 'ns__pouch', attrs: 'data-ns-pouch' })}
        <label class="ns__label" for="ns-name">Your child’s name</label>
        <input class="ns__in" id="ns-name" type="text" name="child-name" inputmode="text" enterkeyhint="done" placeholder="e.g. Amay" aria-describedby="ns-hint" data-ns-name>
        <p class="ns__hint" id="ns-hint">Letters, spaces and hyphens<span class="ns__lim">, up to 12 letters in this preview</span><span class="ns__lim-s" aria-hidden="true"> (preview)</span>. ${escapeHtml(brand.nameNote)}</p>
        <div class="ns__kit">
          <p class="ns__kit-name">${escapeHtml(set.name)}</p>
          <p class="ns__kit-meta">5 pieces + Personalized Pouch · <span class="t-rating">${ratingHtml(set.rating)}</span></p>
          <p class="ns__kit-price">${priceHtml(set)}</p>
        </div>
      </div>
      <div class="ns__foot">
        <p class="ns__foot-r"><span class="t-rating">${ratingHtml(set.rating)}</span> · 5 pieces + Personalized Pouch</p>
        <button class="btn btn--solid btn--block" type="button" data-add="${addPayload(set)}" data-track="home_sheet_add" data-ns-add>Add the pouch set · <span class="num">${formatPrice(set.price)}</span></button>
        <button class="btn btn--ghost btn--block" type="button" data-add="${addPayload(pouch)}" data-track="home_sheet_pouch_add" data-ns-add>Or just the pouch · <span class="num">${formatPrice(pouch.price)}</span></button>
        ${policyLine('ns__policy')}
      </div>
    </div>
  </div>

  <aside class="sbar" data-sbar aria-label="Quick shop" aria-hidden="true" inert>
    <div class="sbar__in sbar__in--one">${ctaShop('home_bar_shop', 'btn btn--solid sbar__cta')}</div>
  </aside>
</section>`;
}

/* ================================================================================================== behaviour */
/** Layout box of `el` inside `root` (offset chain: transforms are ignored, so it is safe mid-animation). */
function rel(el, root) {
  let x = 0, y = 0, n = el;
  while (n && n !== root) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
  return { x, y, w: el.offsetWidth, h: el.offsetHeight };
}
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export function mount(el) {
  const frame = el.querySelector('[data-frame]');
  const bar = el.querySelector('[data-sbar]');
  const heroName = el.querySelector('[data-pouch] [data-pouch-name]');

  /* ---- The name: every pouch in this section prints the session's name (lib/name.js); the sheet's puffs in ---- */
  const sheetPouch = el.querySelector('[data-ns-pouch]');
  const sheetName = sheetPouch.querySelector('[data-pouch-name]');
  subscribe((n) => {
    if (heroName) { heroName.removeAttribute('data-print'); printName(heroName, n); }
  }, { now: false });
  subscribe((n) => printName(sheetName, n, { puff: prefersReduced() ? null : (e, o) => puffLetters(e, o) }), { now: false });

  /* ---- The name sheet (§4.1 "Name field"): never an input inside the scrubbed frame ---- */
  const sheetEl = el.querySelector('#name-sheet');
  const input = sheetEl.querySelector('[data-ns-name]');
  bindNameField(input, { event: 'home_name_typed' });
  // The on-screen keyboard: while the sheet is open, its panel follows the visual viewport (bottom + height), so the
  // sticky footer (Add + the policy line) stays above the keyboard. Written only on visualViewport resizes.
  const vv = window.visualViewport;
  const foot = sheetEl.querySelector('.ns__foot'), panel = sheetEl.querySelector('.sheet__panel');
  const fitVV = () => {
    if (!vv) return;
    sheetEl.style.setProperty('--vv-h', `${Math.round(vv.height)}px`);
    sheetEl.style.setProperty('--vv-b', `${Math.max(0, Math.round(innerHeight - vv.height - vv.offsetTop))}px`);
    const kb = innerHeight - vv.height > 150; // the keyboard is up: the footer keeps both buttons, the policy line waits
    if (sheetEl.classList.contains('is-kb') !== kb) sheetEl.classList.toggle('is-kb', kb);
    // the field scrolls into view above the footer, whatever the footer's height is now
    const pad = `${foot.offsetHeight + 12}px`;
    if (panel.style.scrollPaddingBottom !== pad) panel.style.scrollPaddingBottom = pad;
    keepField();
  };
  // the field being typed in stays in view above the sticky footer (the panel's scroll-padding reserves its height)
  const keepField = () => { if (document.activeElement === input) requestAnimationFrame(() => input.scrollIntoView({ block: 'nearest' })); };
  input.addEventListener('focus', keepField);
  const sheet = makeDialog(sheetEl, {
    initialFocus: () => (matchMedia('(hover: hover) and (pointer: fine)').matches ? input : sheetEl.querySelector('.sheet__top [data-dialog-close]')),
    onOpen: () => { printName(sheetName, input.value); requestAnimationFrame(() => fitName(sheetName)); fitVV(); vv?.addEventListener('resize', fitVV); vv?.addEventListener('scroll', fitVV); },
    onClose: () => { vv?.removeEventListener('resize', fitVV); vv?.removeEventListener('scroll', fitVV); },
  });
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-name-open]'); if (b) { e.preventDefault(); sheet.open(b); } });
  // An add from the sheet closes it first, so the bag opens on a clear page (lib/ui.js opens the bag on the same click).
  sheetEl.querySelectorAll('[data-ns-add]').forEach((b) => b.addEventListener('click', () => closeAll()));
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); input.blur(); } });

  const live = !prefersReduced() && document.documentElement.classList.contains('js');
  // Sticky phone bar: only once the whole hero section has gone, so the bar and the docked tray never overlap.
  mountBar(bar, el);
  if (!live) return;

  /* ---- The scene ---- */
  const q = (s) => el.querySelector(s), qa = (s) => [...el.querySelectorAll(s)];
  const els = {
    copy: q('[data-copy]'), load: q('.hero__load'), stage: q('[data-stage]'), sky: q('[data-sky]'), pouch: q('[data-pouch]'), pouchImg: q('[data-hero-img]'),
    zip: q('[data-pouch] [data-zip]'), slit: q('[data-pouch] [data-slit]'), tray: q('[data-tray]'), traypanel: q('[data-traypanel]'),
    arch: q('[data-arch]'), paths: qa('[data-arch] path'), more: q('[data-more]'), inset: q('[data-inset]'),
    pieces: q('[data-pieces]'), pcs: qa('[data-pc]'), btns: qa('[data-pc-btn]'), txts: qa('[data-pc-txt]'), dwell: q('[data-dwell]'),
    curls: qa('[data-curl]'), curlMasks: qa('[data-curl-m]'), curlSvg: q('[data-curls]'), shadow: q('[data-shadow]'), card: q('[data-card]'),
    tags: qa('.pc__tag'),
  };

  let tlNow = null, recallAt = -1;
  // Tap a piece to recall its ingredients (climb, dwell). A 2 px ring marks it; scrolling on clears it.
  const recall = (k) => {
    if (!tlNow) return;
    const p = tlNow.progress();
    if (p < 0.4 || p > 0.84) return;
    if (el.dataset.recall === String(k)) { delete el.dataset.recall; recallAt = -1; return; }
    el.dataset.recall = String(k);
    recallAt = p;
  };
  els.btns.forEach((b, k) => {
    b.setAttribute('role', 'button');
    b.setAttribute('aria-label', b.dataset.label);
    b.tabIndex = 0;
    b.addEventListener('click', () => recall(k));
    b.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); recall(k); } });
  });

  // will-change only while the hero is within a screen
  ScrollTrigger.create({ trigger: el, start: 'top bottom', end: 'bottom top', onToggle: (s) => el.classList.toggle('is-near', s.isActive) });

  const build = (mode) => {
    el.dataset.live = mode; // the runway and the scene layout (CSS), before measuring
    try { return scene(mode); }
    catch (err) { console.error('[hero] scene failed; static page kept', err); delete el.dataset.live; ScrollTrigger.refresh(); return () => {}; }
  };
  // The scene builds in its own task, right after the other sections hydrate (round 2: the idle mount was one long task)
  setTimeout(() => {
    mm.add(PHONE_MQ, () => build('phone'));
    mm.add(WIDE_MQ, () => build('wide'));
  }, 0);

  function scene(mode) {
    const phone = mode === 'phone';
    const G = {};
    let archOut = ['', '', '', ''], archSw = ['', '', '', ''];
    const A = { rise: 0, fold: 0 };

    const measure = () => {
      const W = frame.clientWidth, H = frame.clientHeight;
      const short = H <= 720;
      const gut = parseFloat(getComputedStyle(els.load).paddingLeft) || 16;
      const P0 = rel(els.pouch, frame); // pouch at load (frame coords)
      const S0 = rel(els.stage, frame);
      const T0 = rel(els.tray, frame);
      G.W = W; G.H = H; G.P0 = P0;
      const k0 = P0.w / TRACE.frame[0];
      // pieces: base heights (CSS sets --ph per size), read once from a piece
      const ph = phone ? (short ? 72 : 84) : clamp(0.15 * H, 120, 170);
      frame.style.setProperty('--ph', `${ph}px`);
      const sizes = els.btns.map((b, k) => { const s = PIECES[k].scale; const h = ph * s; return { w: (h * (PIECE_W[PIECES[k].cutout] / 200)), h }; });
      G.sizes = sizes;

      /* sky: the panel (identity) → covering the frame with an overshoot, so the corners leave the frame */
      const mx = 48, my = Math.max(48, (32 * H) / Math.max(1, S0.h - 64));
      G.sky = { x: W / 2 - (S0.x + S0.w / 2), y: H / 2 - (S0.y + S0.h / 2), sx: (W + 2 * mx) / S0.w, sy: (H + 2 * my) / S0.h };

      /* dock: the tray at the frame bottom, its panel 8 px around it (phone: the full gutter width) */
      const dockGap = phone ? 12 : 24;
      const trayX = phone ? T0.x : (W - T0.w) / 2;
      G.tray = { x: trayX - T0.x, y: H - dockGap - T0.h - T0.y };
      const pad = 8;
      const tp = phone ? { x: gut - pad, w: W - 2 * (gut - pad) } : { x: trayX - 24, w: T0.w + 48 };
      tp.y = H - dockGap - T0.h - pad; tp.h = T0.h + 2 * pad;
      G.tp = tp;
      els.traypanel.style.cssText = `left:${tp.x}px;top:${tp.y}px;width:${tp.w}px;height:${tp.h}px`;

      /* pouch: risen slot (centred, its bottom just under the tray panel's top edge) */
      let wR = phone ? Math.min(300, W - 90) : clamp(0.49 * H, 320, 440);
      if (phone && short) wR = Math.min(wR, 0.26 * H * POUCH_RATIO);
      const hR = wR / POUCH_RATIO;
      const R = { x: (W - wR) / 2, y: tp.y + 2 - hR, w: wR, h: hR };
      G.R = R;
      const toSlot = (b) => ({ x: b.x - P0.x, y: b.y - P0.y, s: b.w / P0.w });
      G.pR = toSlot(R);
      const kR = wR / TRACE.frame[0];
      const seamAt = (box) => box.y + seamY(TRACE.arch.cx) * (box.w / TRACE.frame[0]);

      /* arch: G0 (the print's twin, behind the pouch) → G1 */
      G.g0 = archG0(R, seamAt(R));
      let g1;
      if (phone) {
        const Ro = Math.min((W - 30) / 2, 0.36 * H);
        const w = clamp(0.056 * W, 18, 26);
        const cy = 64 + Ro;
        g1 = uniform(W / 2, cy, Ro, w, H - cy + 8);
      } else {
        const cy = R.y + TRACE.arch.sidesTo * kR; // the print line
        const Ro = Math.min(0.42 * W, cy - 72);
        const w = clamp(0.028 * W, 32, 48);
        g1 = uniform(W / 2, cy, Ro, w, H - cy + 8);
      }
      G.g1 = g1;
      G.g1flat = { ...g1, L: 0 };

      /* anchors on the arch */
      const legDy = short ? -8 : 12;
      const rc = onCap(g1, 90).rc;
      G.anchor = phone
        ? [{ x: g1.cx - rc, y: g1.cy + legDy }, onCap(g1, 140), onCap(g1, 90), onCap(g1, 40), { x: g1.cx + rc, y: g1.cy + legDy }]
        : CAP_DEG.map((d) => onCap(g1, d));

      /* the ingredient card: phone — between the legs, under the side pieces; desktop — under the crown, centred */
      const cw = phone ? Math.min(short ? 300 : 260, W - 2 * gut) : Math.min(340, 0.3 * W);
      frame.style.setProperty('--ing-w', `${cw}px`);
      const faceH = Math.max(...els.txts.map((t) => t.offsetHeight), els.dwell.offsetHeight);
      const lowest = phone ? Math.max(...[0, 1, 3, 4].map((k) => G.anchor[k].y + sizes[k].h / 2)) : G.anchor[2].y + sizes[2].h / 2;
      const ingY = Math.round(lowest + 14);
      const ingX = Math.round((W - cw) / 2);
      G.ing = { x: ingX, y: ingY, w: cw, h: faceH };
      frame.style.setProperty('--ing-x', `${ingX}px`);
      frame.style.setProperty('--ing-y', `${ingY}px`);

      /* while the card shows: sink (phone) or shrink (desktop) the pouch so the card never covers it (nor its zip pull,
         which stands 18.5 % of the pouch's height above the box) */
      const zipUpR = (-TRACE.zipPull.y0 / TRACE.frame[1]) * hR;
      const room = R.y - zipUpR - (ingY + faceH + 12);
      if (phone) {
        // Short phones: the pouch moves below the card (its zip pull may tuck under the card) and scales down so the
        // printed name's band ends at least 8 px above the docked tray's panel (fix round 1, item 5).
        const BAND = TRACE.nameBand.y1 / TRACE.frame[1]; // the name band's bottom, as a share of the pouch height
        if (room < 0) {
          const top = Math.max(R.y, ingY + faceH + 4);
          const h = Math.min(hR, (tp.y - 10 - top) / BAND); // 8 px + 2 px for rounding
          G.C = { x: (W - h * POUCH_RATIO) / 2, y: top, w: h * POUCH_RATIO, h };
        } else G.C = { ...R };
      } else {
        const s = room < 0 ? Math.max(0.75, (R.y + R.h - (ingY + faceH + 12)) / (R.h + zipUpR)) : 1;
        G.C = { x: R.x + (R.w * (1 - s)) / 2, y: R.y + R.h * (1 - s), w: R.w * s, h: R.h * s };
      }
      G.pC = toSlot(G.C);

      /* pieces: start behind the slit of the pouch as it stands during the climb, rise out, glide to their anchors */
      const kC = G.C.w / TRACE.frame[0];
      const slitL = G.C.x + (TRACE.seam.line[0][0] + 0.22 * (TRACE.seam.line[1][0] - TRACE.seam.line[0][0])) * kC;
      const slitR = G.C.x + TRACE.zipPull.slider[0] * kC;
      const seamC = seamAt(G.C);
      G.fly = sizes.map((s, k) => {
        const sx = slitL + ((k + 0.5) / 5) * (slitR - slitL);
        return {
          start: { x: sx - s.w / 2, y: seamC + 0.1 * s.h, s: 0.7 },
          up: { x: sx - s.w / 2, y: seamC - 0.55 * s.h - s.h / 2, s: 0.85 },
          land: { x: G.anchor[k].x - s.w / 2, y: G.anchor[k].y - s.h / 2, s: 1 },
        };
      });

      /* the end frame: the buy card from the dock up; the rule on its top edge; pieces on the rule in front of the
         pouch's lower third; the pouch above them; the "In the set" line at the top */
      const cardW = phone ? tp.w : Math.max(560, tp.w);
      const cardX = phone ? tp.x : (W - cardW) / 2;
      frame.style.setProperty('--card-x', `${cardX}px`);
      frame.style.setProperty('--card-w', `${cardW}px`);
      frame.style.setProperty('--card-b', `${H - (tp.y + tp.h)}px`);
      frame.style.setProperty('--card-pb', `${tp.h}px`);
      const cardH = els.card.offsetHeight;
      const cardTop = tp.y + tp.h - cardH;
      G.card = { x: cardX, y: cardTop, w: cardW, h: cardH, clip0: `inset(${cardH - tp.h}px ${tp.x - cardX}px 0px ${tp.x - cardX}px round 24px)` };
      const ruleTop = cardTop - 18;
      G.rule = { cx: W / 2, top: ruleTop, C: cardW - 48, w: 3 };
      // very short phones (< 660 px tall): the end frame drops the "In the set" line (CSS; the card's rows and the static
      // block still say what is inside), so the pouch keeps room above the shelf
      const insetB = 64 + (getComputedStyle(els.inset).display === 'none' ? -10 : els.inset.offsetHeight);
      // pieces on the shelf, in size order, at one scale that fits the card's width
      const gap = phone ? 6 : 14;
      const rowW = SHELF.reduce((a, k) => a + sizes[k].w, 0) + gap * 4;
      let sc = Math.min(1, (cardW - 32) / rowW);
      const tallest = Math.max(...sizes.map((s) => s.h));
      // the pouch behind them: the tallest piece covers its lower third, so the printed name (its band ends at 60.4 %
      // of the height) always shows above the pieces; the zip pull (18.5 % above the box) stays clear of the line on top
      const zipUp = -TRACE.zipPull.y0 / TRACE.frame[1];
      let wE = Math.min(phone ? 330 : 420, W - 60);
      let hE = wE / POUCH_RATIO;
      const COVER = 0.28; // the share of the pouch's height the tallest piece covers (the name's band ends at 60.4 %)
      const topOf = (h) => ruleTop - tallest * sc + h * COVER - h;
      if (topOf(hE) - hE * zipUp < insetB + 10) {
        // shrink the pouch to fit: top = ruleTop − T + h/3 − h ≥ insetB + 10 + h·zipUp
        hE = Math.max(80, (ruleTop - tallest * sc - (insetB + 10)) / (1 - COVER + zipUp));
        wE = hE * POUCH_RATIO;
      }
      const E = { x: (W - wE) / 2, y: topOf(hE), w: wE, h: hE };
      G.pE = toSlot(E);
      let x = W / 2 - (rowW * sc) / 2;
      G.shelf = [];
      SHELF.forEach((k) => {
        const s = sizes[k];
        const w = s.w * sc, h = s.h * sc;
        // scale about the centre: place the unscaled box so the scaled one stands on the rule
        G.shelf[k] = { x: x + w / 2 - s.w / 2, y: ruleTop - h / 2 - s.h / 2, s: sc };
        x += w + gap * sc;
      });
      els.shadow.style.cssText = `left:${W / 2 - (rowW * sc) / 2 - 10}px;top:${ruleTop - 9}px;width:${rowW * sc + 20}px`;

      /* curls: from the ingredient card's nearest edge to each landed piece */
      els.curlSvg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      els.arch.setAttribute('viewBox', `0 0 ${W} ${H}`);
      G.anchor.forEach((a, k) => {
        const s = sizes[k];
        const px0 = clamp(a.x, ingX + 16, ingX + cw - 16), py0 = a.y < ingY ? ingY - 4 : clamp(a.y, ingY + 12, ingY + faceH - 12);
        const sx0 = a.y < ingY ? px0 : (a.x < ingX ? ingX - 4 : ingX + cw + 4);
        const dx = a.x - sx0, dy = a.y - py0, d = Math.hypot(dx, dy) || 1;
        const reach = Math.min(s.w, s.h) * 0.42 + 6;
        const ex = a.x - (dx / d) * reach, ey = a.y - (dy / d) * reach;
        const len = Math.hypot(ex - sx0, ey - py0);
        const bend = (k < 2 ? -1 : 1) * Math.min(28, len * 0.3);
        const cx = (sx0 + ex) / 2 + (-dy / d) * bend, cy = (py0 + ey) / 2 + (dx / d) * bend;
        const dd = `M${sx0.toFixed(1)} ${py0.toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`;
        els.curls[k].setAttribute('d', dd);
        els.curlMasks[k].setAttribute('d', dd);
      });

      /* the zip's travel (in the pouch's own px: the group's scale applies on top) */
      G.zip = { x: ZIP_TRAVEL.dx * k0, y: ZIP_TRAVEL.dy * k0 };
      G.insetY = 64;
      frame.style.setProperty('--inset-y', `${G.insetY}px`);
      drawArch(true);
    };

    /* the arch: 4 path writes, only when a value changes (rise and fold only) */
    function drawArch(force = false) {
      if (!G.g1) return;
      let bands;
      if (A.fold <= 0) bands = standing(mix(G.g0, G.g1, A.rise));
      else if (A.fold < 0.4) bands = standing({ ...G.g1, L: G.g1.L * (1 - A.fold / 0.4) });
      else bands = flattening(G.g1flat, G.rule, (A.fold - 0.4) / 0.6);
      bands.forEach((b, i) => {
        if (force || b.d !== archOut[i]) { archOut[i] = b.d; els.paths[i].setAttribute('d', b.d); }
        const sw = String(b.sw);
        if (force || sw !== archSw[i]) { archSw[i] = sw; els.paths[i].setAttribute('stroke-width', sw); }
      });
    }

    measure();
    ScrollTrigger.addEventListener('refreshInit', measure);

    /* state written only when it changes: pieces in front of the pouch (fold), which parts take taps, recall cleared
       once the scroll moves on */
    let front = null, pcsLive = null, cardLive = null;
    const states = (p) => {
      const f = p >= 0.85;
      if (f !== front) { front = f; els.pieces.classList.toggle('is-front', f); }
      const pl = p >= 0.4 && p < 0.84;
      if (pl !== pcsLive) { pcsLive = pl; els.pieces.inert = !pl; }
      const cl = p >= 0.92;
      if (cl !== cardLive) { cardLive = cl; els.card.inert = !cl; }
      if (el.dataset.recall && Math.abs(p - recallAt) > 0.02) { delete el.dataset.recall; recallAt = -1; }
    };

    // Snap to whole beats (labels). Native scroll (phones, touch laptops): ScrollTrigger's own directional snap. With
    // Lenis (desktop, fine pointer) the two fight, so (§3 "Stack", Lenis row) the snap is ours: once the scroll has
    // ended inside the runway, Lenis glides to the next label in the direction of travel in 0.5 s.
    const viaLenis = isDesktop();
    let dir = 1;
    const tl = gsap.timeline({
      defaults: { ease: 'none', immediateRender: false },
      onUpdate() { states(this.progress()); },
      scrollTrigger: {
        trigger: el, start: 'top top', end: 'bottom bottom', scrub: phone ? 0.3 : 0.6, invalidateOnRefresh: true,
        ...(viaLenis ? {} : { snap: { snapTo: (v, self) => { const b = beat(v, self.direction); return b === 'top' ? -self.start / Math.max(1, self.end - self.start) : (b ?? v); }, duration: { min: 0.2, max: 0.6 }, delay: 0.1, ease: 'power1.inOut', inertia: false } }),
        onUpdate: (self) => { if (self.direction) dir = self.direction; },
        onRefresh: (self) => states(self.progress),
      },
    });
    const lenisSnap = () => {
      const st = tl.scrollTrigger;
      if (!st || !st.isActive) return;
      const b = beat(st.progress, dir);
      if (b == null) return;
      const y = b === 'top' ? 0 : st.start + b * (st.end - st.start);
      if (Math.abs(y - scrollY) < 2) return;
      if (lenis) lenis.scrollTo(y, { duration: 0.5 });
      else window.scrollTo({ top: y, behavior: 'smooth' });
    };
    if (viaLenis) ScrollTrigger.addEventListener('scrollEnd', lenisSnap);
    // Before the runway (0 < scrollY < its start, the load frame half under the sticky header): a drag that stops here
    // moves on to the .26 beat (down) or back to the page top (up), on phones and with Lenis alike (round 2).
    let lastY = scrollY, preDir = 1;
    const onScrollDir = () => { const y = scrollY; if (y !== lastY) { preDir = y > lastY ? 1 : -1; lastY = y; } };
    addEventListener('scroll', onScrollDir, { passive: true });
    const preStart = () => {
      const st = tl.scrollTrigger;
      if (!st) return;
      const y = scrollY;
      if (y <= 1) return;
      // moving up: also a stop on (or just past) the runway's start, so the returning header never parks over the H1
      if (preDir < 0 ? y > st.start + 6 : y >= st.start - 1) return;
      // moving down: only a real drag (> 24 px) launches the scene; a stray touch at the top stays where it is
      if (preDir > 0 && y <= 24) return;
      const to = preDir > 0 ? st.start + 0.26 * (st.end - st.start) : 0;
      if (lenis) lenis.scrollTo(to, { duration: 0.5 });
      else window.scrollTo({ top: to, behavior: 'smooth' });
    };
    ScrollTrigger.addEventListener('scrollEnd', preStart);
    tlNow = tl;
    LABELS.forEach((t, i) => tl.addLabel(`b${i}`, t));

    /* .00–.12 open */
    tl.fromTo(els.copy, { y: 0, autoAlpha: 1 }, { y: -32, autoAlpha: 0, duration: 0.06, ease: 'power1.in' }, 0);
    tl.fromTo(els.sky, { x: 0, y: 0, scaleX: 1, scaleY: 1 }, { x: () => G.sky.x, y: () => G.sky.y, scaleX: () => G.sky.sx, scaleY: () => G.sky.sy, duration: 0.1, ease: 'power1.inOut' }, 0);
    tl.fromTo(els.pouch, { x: 0, y: 0, scale: 1 }, { x: () => G.pR.x, y: () => G.pR.y, scale: () => G.pR.s, duration: 0.12, ease: 'power2.inOut' }, 0);
    tl.fromTo(els.tray, { x: 0, y: 0 }, { x: () => G.tray.x, y: () => G.tray.y, duration: 0.12, ease: 'power2.inOut' }, 0);
    tl.fromTo(els.traypanel, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.06 }, 0.06);

    /* .08–.20 unzip */
    tl.fromTo(els.zip, { x: 0, y: 0 }, { x: () => G.zip.x, y: () => G.zip.y, duration: 0.12, ease: 'power2.inOut' }, 0.08);
    tl.fromTo(els.slit, { scaleX: 0 }, { scaleX: 1, duration: 0.12, ease: 'power2.inOut' }, 0.08);

    /* .16–.40 rise */
    tl.set(els.arch, { autoAlpha: 1 }, 0.16);
    tl.fromTo(A, { rise: 0 }, { rise: 1, duration: 0.24, ease: 'power3.out', onUpdate: () => drawArch() }, 0.16);

    /* the pouch makes room for the ingredient card (short phones sink it; desktop shrinks it), before the first card */
    tl.fromTo(els.pouch, { x: () => G.pR.x, y: () => G.pR.y, scale: () => G.pR.s }, { x: () => G.pC.x, y: () => G.pC.y, scale: () => G.pC.s, duration: 0.05, ease: 'power2.inOut' }, 0.35);

    /* .40–.66 climb */
    PIECES.forEach((_, k) => {
      const b = els.btns[k], t0 = FLY0[k], t1 = LAND_AT[k], d = t1 - t0;
      tl.set(b, { autoAlpha: 1 }, t0);
      tl.fromTo(b, { x: () => G.fly[k].start.x, y: () => G.fly[k].start.y, scale: () => G.fly[k].start.s },
        { x: () => G.fly[k].up.x, y: () => G.fly[k].up.y, scale: () => G.fly[k].up.s, duration: d * 0.4, ease: 'power2.out' }, t0);
      tl.fromTo(b, { x: () => G.fly[k].up.x }, { x: () => G.fly[k].land.x, duration: d * 0.6, ease: 'power2.inOut' }, t0 + d * 0.4);
      tl.fromTo(b, { y: () => G.fly[k].up.y }, { y: () => G.fly[k].land.y, duration: d * 0.6, ease: 'power3.out' }, t0 + d * 0.4);
      tl.fromTo(b, { scale: () => G.fly[k].up.s }, { scale: 1, duration: d * 0.6, ease: LAND }, t0 + d * 0.4);
      // the card shows this piece as it lands; the curl draws to it; the last one's leaves
      if (k > 0) tl.fromTo(els.txts[k - 1], { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.015 }, t1 - 0.02);
      tl.fromTo(els.txts[k], { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.015 }, t1 - 0.015);
      if (k > 0) tl.fromTo(els.curls[k - 1], { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.01 }, t1 - 0.02);
      tl.set(els.curls[k], { autoAlpha: 1 }, t1 - 0.016);
      tl.fromTo(els.curlMasks[k], { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.014, ease: 'power1.out' }, t1 - 0.015);
      if (!phone) tl.fromTo(els.tags[k], { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.012 }, t1 - 0.012);
    });

    /* .66–.84 dwell: the card says what to do; nothing else moves */
    tl.fromTo(els.txts[4], { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.02 }, 0.68);
    tl.fromTo(els.curls[4], { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.02 }, 0.68);
    tl.fromTo(els.dwell, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.02 }, 0.69);

    /* .84–.94 fold */
    tl.fromTo(els.dwell, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.02 }, 0.84);
    if (!phone) tl.fromTo(els.tags, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.02 }, 0.84);
    tl.fromTo(A, { fold: 0 }, { fold: 1, duration: 0.1, ease: 'power2.inOut', onUpdate: () => drawArch() }, 0.84);
    tl.fromTo(els.zip, { x: () => G.zip.x, y: () => G.zip.y }, { x: 0, y: 0, duration: 0.06, ease: 'power2.inOut' }, 0.84);
    tl.fromTo(els.slit, { scaleX: 1 }, { scaleX: 0, duration: 0.06, ease: 'power2.inOut' }, 0.84);
    tl.fromTo(els.pouch, { x: () => G.pC.x, y: () => G.pC.y, scale: () => G.pC.s }, { x: () => G.pE.x, y: () => G.pE.y, scale: () => G.pE.s, duration: 0.1, ease: 'power2.inOut' }, 0.84);
    PIECES.forEach((_, k) => {
      tl.fromTo(els.btns[k], { x: () => G.fly[k].land.x, y: () => G.fly[k].land.y, scale: 1 },
        { x: () => G.shelf[k].x, y: () => G.shelf[k].y, scale: () => G.shelf[k].s, duration: 0.08, ease: 'power2.inOut' }, 0.86);
    });
    tl.fromTo(els.shadow, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.03 }, 0.91);

    /* .86–.96 card: the tray's panel grows up into the buy card; its body shows from the top edge down */
    tl.set(els.card, { autoAlpha: 1 }, 0.86);
    tl.set(els.traypanel, { autoAlpha: 0 }, 0.86);
    tl.fromTo(els.card, { clipPath: () => G.card.clip0 }, { clipPath: 'inset(0px 0px 0px 0px round 24px)', duration: 0.08, ease: 'power2.inOut' }, 0.86);
    tl.fromTo(els.inset, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.05, ease: 'power2.out' }, 0.9);
    tl.set({}, {}, 1);

    // test hook (scripts/calm-check.mjs, the 2× arch check): read-only geometry and the live timeline
    el._hero = { G, tl, onPrint, standing };
    states(tl.progress());

    return () => {
      if (tlNow === tl) tlNow = null;
      ScrollTrigger.removeEventListener('refreshInit', measure);
      ScrollTrigger.removeEventListener('scrollEnd', lenisSnap);
      ScrollTrigger.removeEventListener('scrollEnd', preStart);
      removeEventListener('scroll', onScrollDir);
      ['--ph', '--ing-w', '--ing-x', '--ing-y', '--card-x', '--card-w', '--card-b', '--card-pb', '--inset-y'].forEach((p) => frame.style.removeProperty(p));
      els.traypanel.style.cssText = ''; els.shadow.style.cssText = '';
      els.pieces.inert = false; els.card.inert = false; els.pieces.classList.remove('is-front');
      delete el.dataset.recall; delete el.dataset.live;
    };
  }
}

/** The Name Print opening (§4.2), inlined in <head> by pages/home.js so it never waits for the page's JS: once the
 *  pouch image has decoded and Nunito 900 has loaded, +200 ms, the letters puff in (CSS keyframes, 45 ms apart, 420 ms
 *  each, wght 300 → 900); if that has not happened 2 s after DOMContentLoaded, the name is shown printed. A name typed
 *  earlier in this session (lib/name.js, sessionStorage) is printed instead of the placeholder. Widths are locked at
 *  weight 900 (in em) first, so no letter moves another. Reduced motion: printed at once. Never a gate. */
export const PRINT_SCRIPT = `(()=>{const d=document,go=()=>{const n=d.querySelector('[data-print="wait"]');if(!n)return;let s='';try{s=(sessionStorage.getItem('mm-child-name')||'').replace(/[^\\p{L} -]/gu,'').replace(/\\s{2,}/g,' ').replace(/^[\\s-]+/,'').slice(0,12)}catch(e){}if(s.trim()){n.innerHTML='<span class="visually-hidden">'+s+'</span><span class="pl" aria-hidden="true">'+[...s].map(c=>'<span class="pl__c'+(c===' '?' pl__sp">&nbsp;':'">'+c)+'</span>').join('')+'</span>'}if(matchMedia('(prefers-reduced-motion: reduce)').matches){n.dataset.print='done';return}const im=d.querySelector('[data-hero-img]');let done=0;const t=setTimeout(()=>{if(!done){done=1;n.dataset.print='done'}},2000);Promise.all([im&&im.decode?im.decode().catch(()=>0):0,d.fonts?d.fonts.load('900 1em Nunito').catch(()=>0):0]).then(()=>setTimeout(()=>{if(done)return;done=1;clearTimeout(t);n.querySelectorAll('.pl__c').forEach((c,i)=>{c.style.width=(c.offsetWidth/parseFloat(getComputedStyle(c).fontSize)).toFixed(3)+'em';c.style.setProperty('--i',i)});n.dataset.print='go'},200))};d.readyState==='loading'?d.addEventListener('DOMContentLoaded',go):go()})();`;
