// Shopify port: sections/product-into-the-pouch.liquid (settings: the kit's pouch twin product, the pouch product; blocks:
// the kit's pieces with their cut-outs; the pouch figure from snippets/name-pouch.liquid + assets/pouch.js).
// Product 4 · Into the Pouch (DESIGN-DIRECTION §4.7, the page's hero moment; §5 Product row 4; CRO P17 + the
// personalised-name add-on). Two modes, from lib/pdp.js:
//   'into' (makeup kits sold without a pouch): the kit's own pieces hover in two rows above the open pouch and drop into
//          it one by one, the zip closes, the name prints. Then "Make it theirs.": the kit's pouch twin where one exists
//          (Natural Radiance → the Kids Makeup Set with Personalised Pouch, ₹2,499; Sunshine Glow → Sunshine Glow Makeup
//          with Pouch, ₹1,999), with the computed step ("₹501 more than this kit, ₹48 less than adding the pouch
//          separately"), and the Personalized Pouch on its own (₹549). The copy says first that the kit comes WITHOUT a
//          pouch (owner decision 3: never imply Natural Radiance includes one); on kits with no twin it says "The
//          Personalized Pouch is sold separately" (fix round 1, F12: the Kids Magical page's own Storage line mentions a
//          pouch; client question). The twin's pieces are named below the buttons, never called "the same" (their lip
//          balm ingredient lines differ: client question 10).
//   'name' (the pouch, the pouch set, Sunshine Glow with Pouch): the pouch with the name printing live, the field, the
//          call-back note and the product's own Add.
// The name field prints on this pouch as it is typed (§4.2: the new letter puffs, deleted letters vanish at once) and in
// every pouch line in the bag (lib/name.js); pdp_name_typed fires once, never with the name.
// Order (fix round 1, D2): phones: kicker + H2 → the stage → the name field → "… comes without a pouch." → the offer →
// the buttons → the policy line → the set's pieces; with the keyboard up the stage and the field share the view (the page
// scrolls the stage to the top on focus). Desktop: the stage left (6 columns), the copy right (6), no pin.
// Motion (§4.7):
//   desktop  ONE timeline scrubbed from the stage's top at 50 % of the screen to its bottom at 75 % (scrub .6; fix round
//            1, D3: the seam is on screen from the first drop at 1440 × 760 and 1366 × 768): 0–.12 still · the front row
//            (compacts), then the back row (glosses, balms) fall in turn, each onto the slit (x onto its centre, y to just
//            under the seam on power2.in, scale .85), gone behind the pouch's front; each landing dips the pouch 3 px once
//            (never looped) · .66–.82 the zip runs back and the slit closes · .84 the name prints once (time-based
//            puffLetters) and stays printed if the visitor scrolls back. Pieces about 136 px tall in two staggered rows
//            (fix round 1, D4). The copy, prices and buttons never move.
//   phones   one inline stage (about 358 × 260) under the heading: playInView (threshold .5) plays the same scene in about
//            2.8 s; it replays on re-entry and on a tap ("Tap to play it again" appears after the first play).
//   reduced  the pouch closed with the name printed; the pieces are not shown (the copy names them all).
// Every fall is measured from the stage's own geometry (fix round 1, D1: the pouch's left edge comes from its rect, so
// its CSS translate(-50%) is included). Built lazily (whenNear), so the scene costs nothing until the visitor comes near.
import { escapeHtml, formatPrice, info, addPayload, img, POUCH } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';
import { KIT_PIECES, CONTENTS } from '../../lib/curation.js';
import { ratingHtml, priceHtml } from '../../lib/card.js';
import { policyLine } from '../../lib/shell.js';
import { pouchHtml, printName, fitName } from '../../lib/pouch.js';
import { subscribe, bindNameField, getName } from '../../lib/name.js';
import { readBag, writeBag } from '../../lib/ui.js';
import { PHONE_MQ, puffLetters, prefersReduced, whenNear } from '../../lib/motion.js';
import { pdp } from '../../lib/pdp.js';

/** The cut-outs' widths at 360 px tall (cutouts/README.md), for srcset. */
const W360 = { 'piece-blush': 486, 'piece-vanilla-gloss': 349, 'piece-strawberry-gloss': 338, 'piece-eyeshadow': 516, 'piece-balm': 228, 'piece-beetroot-balm': 212 };
const scaleOf = (c) => KIT_PIECES.find((p) => p.cutout === c)?.scale ?? 1;

function piece(k) {
  const c = k.cutout;
  const w360 = W360[c] || 300;
  const w200 = Math.round((w360 * 200) / 360);
  return `<li class="ip__pc" style="--ps:${scaleOf(c)};--pr:${(w360 / 360).toFixed(3)}" data-ip-pc><img src="${img(`cutouts/${c}-200.webp`)}" srcset="${img(`cutouts/${c}-200.webp`)} ${w200}w, ${img(`cutouts/${c}-360.webp`)} ${w360}w" sizes="(min-width: 1024px) 200px, 90px" width="${w200}" height="200" alt="" loading="lazy" decoding="async"></li>`;
}

/** A price card: a thumb, the name, the rating and the price (+ the computed step for a twin). */
function offerCard(x, step = '') {
  return `<div class="ip__offer">
        <img class="ip__thumb" src="${img(`${x.img}-400.webp`)}" width="400" height="400" alt="" loading="lazy" decoding="async">
        <div class="ip__ot">
          <p class="ip__on t-name">${escapeHtml(x.name)}</p>
          <p class="ip__om">${x.rating ? `<span class="t-rating">${ratingHtml(x.rating)}</span> · ` : ''}${priceHtml(x)}</p>
          ${step}
        </div>
      </div>`;
}

export function render({ handle }) {
  const m = pdp(handle);
  if (!m.pouchMode) return '<div hidden data-none></div>';
  const into = m.pouchMode === 'into';
  const twinX = into && m.twin ? info(m.twin) : null;
  const pouch = info(POUCH);
  let without = '', offer = '', set = '', btns;
  if (into && twinX) {
    const more = twinX.price - m.x.price;
    const less = m.x.price + pouch.price - twinX.price;
    const names = CONTENTS[m.twin]?.includes || [];
    without = `<p class="ip__without">${escapeHtml(m.short)} comes without a pouch.</p>`;
    offer = offerCard(twinX, `<p class="ip__step"><span class="num">${formatPrice(more)}</span> more than this kit${less > 0 ? `, <span class="num">${formatPrice(less)}</span> less than adding the pouch separately` : ''}</p>`);
    set = `<p class="ip__set">The ${escapeHtml(twinX.name)} has ${escapeHtml(names.filter((n) => !/pouch/i.test(n)).join(', ').replace(/, ([^,]*)$/, ' and $1'))}, plus a ${escapeHtml(names.find((n) => /pouch/i.test(n)) || 'Personalized Pouch')}.</p>`;
    // "Switch to the pouch set · ₹2,499" never wraps; below 380 px it reads "Switch to the set" (fix round 1, D5)
    btns = `<div class="ip__btns">
        <button class="btn btn--solid ip__b" type="button" data-add="${addPayload(twinX, { qty: 1 })}" data-track="pdp_pouch_switch" data-ip-switch><span class="ip__bl">Switch to the pouch set</span><span class="ip__bs">Switch to the set</span> · <span class="num">${formatPrice(twinX.price)}</span></button>
        <button class="btn btn--ghost ip__b" type="button" data-add="${addPayload(pouch, { qty: 1 })}" data-track="pdp_pouch_add">Add just the pouch · <span class="num">${formatPrice(pouch.price)}</span></button>
      </div>`;
  } else if (into) {
    without = `<p class="ip__without">The Personalized Pouch is sold separately, “printed with your child’s name and bursting with joyful colours”.</p>`;
    offer = offerCard(pouch);
    btns = `<div class="ip__btns"><button class="btn btn--solid ip__b" type="button" data-add="${addPayload(pouch, { qty: 1 })}" data-track="pdp_pouch_add">Add the pouch · <span class="num">${formatPrice(pouch.price)}</span></button></div>`;
  } else {
    without = '<p class="ip__without">A pouch as unique as your little one! Whether it’s for school, travel, or gifting, this pouch keeps their favourites safe while adding a magical, personal touch to every moment.</p>';
    btns = `<div class="ip__btns"><button class="btn btn--solid ip__b" type="button" data-add="${addPayload(m.x, { qty: 1 })}" data-track="pdp_name_add">Add to bag · <span class="num">${formatPrice(m.x.price)}</span></button></div>`;
  }
  const rows = into ? `<div class="ip__pieces" aria-hidden="true" data-ip-pieces>
        <ul class="ip__row ip__row--back" role="list">${m.dropPieces.back.map(piece).join('')}</ul>
        <ul class="ip__row ip__row--front" role="list">${m.dropPieces.front.map(piece).join('')}</ul>
      </div>` : '';
  return `<section class="ip section" id="into-pouch" data-section="into-pouch" data-ip-mode="${m.pouchMode}" aria-labelledby="ip-h">
  <div class="container ip__grid">
    <div class="ip__head">
      <p class="t-eyebrow ip__k">${into ? 'Into the pouch' : 'Their name'}</p>
      <h2 class="t-h2 ip__h" id="ip-h">Make it theirs.</h2>
    </div>
    <div class="ip__stage${into ? '' : ' ip__stage--name'}" data-ip-stage>
      ${rows}
      ${pouchHtml({ sizes: '(min-width: 1024px) 440px, 200px', zip: true, slit: into, cls: 'ip__pouch', attrs: 'data-ip-pouch' })}
      ${into ? '<p class="ip__replay" aria-hidden="true">Tap to play it again</p>' : ''}
    </div>
    <div class="ip__copy" data-cta-pair>
      <div class="ip__field">
        <label class="ip__label" for="ip-name">Type their name to see it on the pouch</label>
        <input class="ip__in" id="ip-name" type="text" name="child-name" inputmode="text" enterkeyhint="done" placeholder="e.g. Aarya" aria-describedby="ip-note" data-ip-name>
        <p class="ip__note" id="ip-note">Letters, spaces and hyphens, up to 12 letters in this preview. ${escapeHtml(brand.nameNote)}</p>
      </div>
      ${without}
      ${offer}
      ${btns}
      ${policyLine('ip__policy')}
      ${set}
    </div>
  </div>
</section>`;
}

export function mount(el, data = {}) {
  if (!el.matches('[data-ip-mode]')) return;
  const into = el.dataset.ipMode === 'into';
  const stage = el.querySelector('[data-ip-stage]');
  const pouchEl = el.querySelector('[data-ip-pouch]');
  const nameEl = pouchEl.querySelector('[data-pouch-name]');
  const input = el.querySelector('[data-ip-name]');
  let printed = !into || prefersReduced();
  const puff = prefersReduced() ? null : (e, o) => puffLetters(e, o);
  const show = () => { if (nameEl.classList.contains('is-waiting')) nameEl.classList.remove('is-waiting'); };

  bindNameField(input, { event: 'pdp_name_typed' });
  subscribe((n, prev) => {
    if (prev !== null) { printed = true; show(); }
    printName(nameEl, n, { puff: printed ? puff : null });
  });
  fitName(nameEl);

  // Phones (fix round 1, D2; close-out 4, 5): with the keyboard up, bring the stage to the top so the pouch and the field
  // share the view. Driven by the visual viewport's resize (the keyboard opening, after the phone's own scroll-into-view),
  // with a timeout only as a fallback; the sticky bar is held back while the field has focus.
  const html = document.documentElement;
  const hold = (on) => { if (html.classList.contains('sbar-hold') !== on) { html.classList.toggle('sbar-hold', on); dispatchEvent(new CustomEvent('sbar:change')); } };
  const align = () => {
    const vh = window.visualViewport?.height || innerHeight;
    const st = stage.getBoundingClientRect().top, ib = input.getBoundingClientRect().bottom;
    // scrolling up brings the header back (hideOnScroll), so the stage then stops under it
    const d = st - (st < 8 ? (document.querySelector('.site-header, header')?.offsetHeight || 58) + 8 : 8);
    if (Math.abs(d) > 4 && ib - d <= vh - 8) window.scrollTo({ top: scrollY + d, behavior: 'auto' });
  };
  input.addEventListener('focus', () => {
    hold(true);
    if (!matchMedia(PHONE_MQ).matches) return;
    const vv = window.visualViewport;
    let done = false, timer = 0;
    const run = () => { if (done) return; done = true; clearTimeout(timer); vv?.removeEventListener('resize', onResize); requestAnimationFrame(align); };
    const onResize = () => run();
    vv?.addEventListener('resize', onResize);
    timer = setTimeout(run, 700); // no keyboard resize (a hardware keyboard, a desktop phone emulator): align anyway
  });
  input.addEventListener('blur', () => hold(false));

  // "Switch to the pouch set": the set replaces this kit's bag line, at that line's quantity; with the kit not in the bag
  // it adds one set. The quantity is written on EVERY click, so an earlier switch never leaks into the next one (fix
  // round 1, C1). This listener runs before the page-wide [data-add] one.
  el.querySelector('[data-ip-switch]')?.addEventListener('click', (e) => {
    const btn = e.currentTarget;
    const list = readBag();
    const i = list.findIndex((x) => x.handle === data.handle);
    const qty = i >= 0 ? Number(list[i].qty) || 1 : 1;
    try { const o = JSON.parse(btn.dataset.add); o.qty = qty; btn.dataset.add = JSON.stringify(o); } catch {}
    if (i >= 0) { list.splice(i, 1); writeBag(list); }
  });
  if (!into || prefersReduced()) return;

  const printOnce = (animate = true) => {
    if (printed) return;
    printed = true;
    show();
    if (animate && puff) {
      const tl = puff(nameEl, { text: nameEl.querySelector('.visually-hidden')?.textContent, from: 300, to: 900 });
      tl?.eventCallback('onComplete', () => nameEl.querySelectorAll('.pl__c').forEach((c) => { c.style.width = ''; }));
    }
  };
  const hide = () => { if (!getName().trim() && !nameEl.classList.contains('is-waiting')) nameEl.classList.add('is-waiting'); };

  // the scene itself is a lazy chunk (./scene.js), fetched within a screen of the viewport
  whenNear(el, () => import('./scene.js').then((m) => m.buildScene(el, stage, pouchEl, nameEl, {
    printed: () => printed, setPrinted: (v) => { printed = v; }, printOnce, hide,
  })));
}
