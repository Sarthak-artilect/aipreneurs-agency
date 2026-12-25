// Shopify port: sections/kit-ladder.liquid (blocks: one rung per piece count, each with 1–2 kit products; the pieces and
// contents from product metafields; quick add per kit).
// Collection 5 · Block by Block (DESIGN-DIRECTION §4.6, the page's hero moment; §5 Collection row 5) · CRO C6.
//   H2 "Which kit is theirs?" (our line, approved). Pastel toy blocks stack into a ladder of kits by piece count, one
//   block per piece, coloured by type (lib/curation.js PIECE_TYPES: gloss pink, blush peach, eyeshadow mint, balm lilac,
//   name pouch canvas with the four-stripe rule), so look-alike kits differ by colour: Natural Radiance has two pink
//   glosses, Kids Magical two lilac balms. Rungs (lib/curation.js LADDER): 2 pieces ₹999 (five duos; Sweet Coral Duo
//   shown, "See all 5 duos" filters the grid) → 3 ₹1,399 (three trios) → 4 ₹1,699 Sunshine Glow (vanilla gloss) vs
//   Shimmery Glam (strawberry gloss) → 5 ₹1,998 Natural Radiance (two glosses) vs ₹1,999 Kids Magical (two lip balms) →
//   5 + name pouch ₹2,499 → 6 ₹2,999 Complete Beauty Kit. Each kit: name, its contents verbatim ("Combo Includes" /
//   Net Quantity, lib/curation.js CONTENTS.includes), rating verbatim, price + compare-at + % off (products.json), Add
//   (collection_ladder_add). The policy line sits under the ladder (fix round 1: once, not also under the head).
// Motion (§4.6). Labels (name, rating, price, Add) never move; only the blocks do.
//   Desktop (≥ 1024 px): eight towers, no pin. Scrubbed (fix round 1: scrub 0.9, a softer set-down than 0.6): each
//   block falls from y −200 px (fix round 1, was −140; opacity 0 → 1 in its first 20 %) and lands on back.out(0.6),
//   bottom-up, tower by tower from the left, 0.04 apart. One scrub per row of towers (close-out: two rows at
//   1024–1199 px), on the row's own range (its floor at 96 % → its tops at 8 %), so every block lands on screen. A
//   tower's count fades in once its last block has landed. Once a row has run to the end, it stays built (the phone
//   rows also stack once).
//   Phones and tablets (< 1024 px): the rungs are cards; each kit's tower is rows of three 44 px bricks (15 px word),
//   the bottom row first, each row on its own four-stripe floor, so a 5–6 piece kit stands two rows high. As the kit
//   enters, its bricks slide in SIDEWAYS: playInView(kit, { threshold .6, replay false, tapToReplay false }), x −40 → 0 +
//   fade, 420 ms back.out(0.6), staggered 70 ms. Built lazily (whenNear). Reduced motion: towers and rows already built.
import { escapeHtml, formatPrice, info, addPayload, productLink } from '../../lib/data.js';
import { LADDER, PIECE_TYPES, CONTENTS } from '../../lib/curation.js';
import { ratingHtml, priceHtml } from '../../lib/card.js';
import { policyLine } from '../../lib/shell.js';
import { gsap, mm, PHONE_MQ, WIDE_MQ, LAND, scrub, playInView, whenNear } from '../../lib/motion.js';
// Read at import, before the grid's mount() syncs the URL (it clears the hash when it writes ?type=).
const ARRIVED = typeof location !== 'undefined' && location.hash === '#ladder';

/** Bottom → top (desktop) and left → right (phones): the pouch is the base, the glosses the top, so the same piece
 *  always sits in the same place and two kits differ only where their pieces differ. */
const STACK = ['pouch', 'balm', 'eyeshadow', 'blush', 'gloss'];
const SET_WORD = { 2: 'duos', 3: 'trios' };
/** In the ladder only (narrow columns): the kit name without the brand's own prefix ("Mishmash Naturals Kids Magical
 *  Makeup Combo" → "Kids Magical Makeup Combo"); the link's accessible name keeps the full product name. */
const ladderName = (name) => name.replace(/^Mishmash Naturals\s+/i, '');

function block(type) {
  const t = PIECE_TYPES[type];
  return `<span class="blk" data-t="${type}">${escapeHtml(t.word)}</span>`;
}

function kit(h, note, more = '') {
  const x = info(h);
  const c = CONTENTS[h];
  const blocks = [...c.pieces].sort((a, b) => STACK.indexOf(a) - STACK.indexOf(b));
  const makeup = c.pieces.filter((p) => p !== 'pouch').length;
  const pouch = c.pieces.includes('pouch');
  const short = ladderName(x.name);
  // phones build the tower as rows of three (bottom row first), so 4–6 piece kits stand two rows high
  return `<li class="kit" data-kit>
          <div class="kit__tower kit__tower--r${Math.ceil(blocks.length / 3)}" aria-hidden="true" data-tower>
            ${blocks.map(block).join('')}
            <span class="kit__n"><span class="kit__num">${makeup}</span><span class="kit__pw">${pouch ? 'pieces + pouch' : 'pieces'}</span></span>
          </div>
          <div class="kit__info">
            <h3 class="kit__name"><a ${productLink(x)}${short !== x.name ? ` aria-label="${escapeHtml(x.name)}"` : ''}>${escapeHtml(short)}</a></h3>
            ${note ? `<p class="kit__note">${escapeHtml(note)}</p>` : ''}
            <p class="kit__in"><span class="visually-hidden">In the box: </span>${c.includes.map(escapeHtml).join(' · ')}</p>
            <p class="kit__meta">${x.rating ? `<span class="t-rating">${ratingHtml(x.rating)}</span>` : ''}</p>
            <p class="kit__price">${priceHtml(x)}</p>
            <button class="btn btn--ghost kit__add" type="button" data-add="${addPayload(x)}" data-track="collection_ladder_add" aria-label="Add ${escapeHtml(x.name)} to bag, ${formatPrice(x.price)}"><span>Add · <span class="num">${formatPrice(x.price)}</span></span></button>
            ${more}
          </div>
        </li>`;
}

function rung(r) {
  const shown = r.lead ? [r.lead] : r.kits;
  const label = r.pouch ? 'pieces + name pouch' : 'pieces';
  const note = (h) => r.notes?.[h] ? `With ${r.notes[h]}` : r.pouch ? 'With their name pouch' : '';
  // the duo and trio rungs show one kit and open the grid on all of them ("See all 5 duos", pieces filter)
  const more = r.lead ? `<button class="kit__more" type="button" data-ladder-more="${r.pieces}" data-track="collection_ladder_more" data-track-value="${r.pieces}"><span>See all <span class="num">${r.kits.length}</span> ${SET_WORD[r.pieces] || 'kits'}, each <span class="num">${formatPrice(info(r.lead).price)}</span><span aria-hidden="true"> ↑</span></span></button>` : '';
  return `<li class="rung" style="--kits:${shown.length}">
      <p class="rung__h"><span class="rung__num" aria-hidden="true">${r.pieces}</span><span class="rung__lbl">${r.pieces} ${label}</span></p>
      <ul class="rung__kits" role="list">
        ${shown.map((h) => kit(h, note(h), more)).join('\n        ')}
      </ul>
    </li>`;
}

export function render() {
  const legend = ['gloss', 'blush', 'eyeshadow', 'balm', 'pouch'];
  return `<section class="ladder section" id="ladder" data-section="ladder" aria-labelledby="ladder-h">
  <div class="container">
    <div class="ladder__head">
      <p class="t-eyebrow ladder__eyebrow"><span class="ladder__dot" aria-hidden="true"></span>Block by Block</p>
      <h2 class="t-h2 ladder__h" id="ladder-h">Which kit is theirs?</h2>
      <div class="ladder__key">
        <p class="ladder__sub">One block for every piece in the box.</p>
        <ul class="ladder__legend" role="list" aria-label="Block colours">
          ${legend.map((t) => `<li><span class="blk blk--sw" data-t="${t}" aria-hidden="true"></span>${escapeHtml(PIECE_TYPES[t].label)}</li>`).join('\n          ')}
        </ul>
      </div>
    </div>
    <ol class="ladder__rungs" role="list" data-rungs>
    ${LADDER.map(rung).join('\n    ')}
    </ol>
    ${policyLine('ladder__policy ladder__policy--end')}
  </div>
</section>`;
}

export function mount(el) {
  el.querySelectorAll('[data-ladder-more]').forEach((b) => b.addEventListener('click', () => {
    dispatchEvent(new CustomEvent('collection:filter', { detail: { type: 'kits', pieces: [b.dataset.ladderMore] } }));
  }));
  whenNear(el, () => {
    const kits = [...el.querySelectorAll('[data-kit]')];
    // Desktop: eight towers, scrubbed drops (no pin). One scrub per ROW of towers (close-out: 1024–1199 px lays them out
    // in two rows of four; ≥ 1200 px is one row), each watching its own row's first tower: it starts when that row's
    // floor is at 96 % of the screen and ends when its tops reach 8 % (the header hides on the way down), so every block
    // lands with its rainbow floor on screen. A tower's count ("5 pieces") appears only once its last block has landed
    // (0 → 1 over 0.08): it is the tower's payoff, and no falling block ever crosses a visible count. Once a row's scrub
    // has played to the end it stays built (like the phone rows, which stack once): scrolling back up never takes the
    // toys off the table again.
    mm.add(WIDE_MQ, () => {
      const rows = [];
      kits.forEach((kitEl) => {
        const top = Math.round(kitEl.querySelector('[data-tower]').getBoundingClientRect().top + scrollY);
        let row = rows.find((r) => Math.abs(r.top - top) < 8);
        if (!row) rows.push((row = { top, kits: [] }));
        row.kits.push(kitEl);
      });
      const built = [];
      rows.forEach((row) => {
        const tl = scrub(row.kits[0].querySelector('[data-tower]'), { start: 'bottom 96%', end: 'top 8%', scrub: 0.9 }, (tl) => {
          let k = 0;
          row.kits.forEach((kitEl) => {
            const blocks = [...kitEl.querySelectorAll('[data-tower] .blk')];
            let last = 0;
            blocks.forEach((b) => {
              last = k++ * 0.04;
              tl.fromTo(b, { y: -200 }, { y: 0, ease: LAND, duration: 0.5 }, last);
              tl.fromTo(b, { opacity: 0 }, { opacity: 1, ease: 'none', duration: 0.1 }, last);
            });
            const count = kitEl.querySelector('.kit__n');
            if (count) tl.fromTo(count, { opacity: 0 }, { opacity: 1, ease: 'none', duration: 0.08 }, last + 0.5);
          });
        });
        // stays built once the scrub itself has played to the end (a fast flick past still sees the blocks fall)
        tl?.eventCallback('onComplete', () => { tl.scrollTrigger?.kill(); tl.progress(1); });
        if (tl) built.push({ tl, tower: row.kits[0].querySelector('[data-tower]') });
      });
      // Arriving by a link ("Compare the kits, block by block", or /collections/shop-all#ladder from a product page) lands
      // the visitor mid-range with half the blocks still up in the air. The tap is the touch: once the jump has settled,
      // every row on screen plays its drops to the end (1.1 s) and stays built. Scrolling in by hand keeps the scrub.
      const playOnScreen = () => built.forEach(({ tl, tower }) => {
        if (tl.progress() === 1) return;
        const r = tower.getBoundingClientRect();
        if (r.top < innerHeight && r.bottom > 0) { tl.scrollTrigger?.kill(); gsap.to(tl, { progress: 1, duration: 1.1, ease: 'power1.out' }); }
      });
      let timer = 0;
      const settled = () => { clearTimeout(timer); removeEventListener('scrollend', settled); playOnScreen(); };
      const arrive = () => { addEventListener('scrollend', settled, { once: true }); timer = setTimeout(settled, 900); };
      const onClick = (e) => { if (e.target.closest?.('a[href="#ladder"]')) arrive(); };
      document.addEventListener('click', onClick);
      // On a page load with #ladder the browser's own jump and the late layout settle at different moments: check again.
      let late = 0;
      if (ARRIVED) { arrive(); late = setTimeout(playOnScreen, 1600); }
      return () => { document.removeEventListener('click', onClick); removeEventListener('scrollend', settled); clearTimeout(timer); clearTimeout(late); };
    });
    // Phones and tablets: each kit's bricks slide in from the left as its row enters (bottom row first), 70 ms apart
    mm.add(PHONE_MQ, () => {
      const offs = kits.map((kitEl) => playInView(kitEl, () => gsap.timeline().fromTo(kitEl.querySelectorAll('[data-tower] .blk'),
        { x: -40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.42, ease: LAND, stagger: 0.07 }), { threshold: 0.6, replay: false, tapToReplay: false }));
      return () => offs.forEach((off) => off());
    });
  });
}
