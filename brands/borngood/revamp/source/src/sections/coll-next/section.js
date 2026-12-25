// Shopify port: sections/next-rooms.liquid (two collection blocks with image, ground select and a reason text).
// Collection §5 row 7 (CRO-SPEC C8): the page never ends on a dead end. The two sibling rooms, Household Cleaners and
// Kitchen care, with in-stock counts (lib/curation.js ROOM_MENU), "from ₹" (lowest in-stock price, computed) and the
// brand's own line for each (quoted, source per line). Same tile as home's room tiles (.rtile, §4.2): the label wave
// rises to 48 % and the bottle lifts on hover/focus (desktop) or once in view (phones); the tap plays the room wipe
// (§4.7, cross-document View Transitions) where the room is in the preview, else the "live store ↗" mark says so.
// Then "shop all 43 products" (the overlay with quick add). Reduced motion: the end frame.
// Payoff (the page's closing moment): as the section reaches 70 % of the screen, a blush wave (the home crest, the
// label-foot path from lib/wave.js; 72 px phone / 120 px desktop) rises through the section with maskWipe, and halfway
// lib/room.js flips <html data-room="floors">: the header underline, the bag badge and the sticky bar turn coral. It
// ends at rest as the floors ground behind the two tiles. Desktop: plays once at top 70 % (1.2 s). Phones: the section
// is ≥ 100svh, so the wash (72 px crest) rises through the whole screen; playInView once at 30 % in view, 1.2 s. Scrolling back above the section returns the room to laundry.
// Reduced motion: the end frame (blush at rest; the room still follows the scroll).
import { escapeHtml, img, srcset, linkAttrs, formatPrice } from '../../lib/data.js';
import { ROOM_MENU, roomProducts, packsOf, cardItem, SHOP_ALL, shopAllAttrs } from '../../lib/curation.js';
import { waveSvg } from '../../lib/wave.js';
import { prefersReduced, maskWipe, gsap, ScrollTrigger, mm, playInView, EASE_WAVE } from '../../lib/motion.js';
import { setRoom } from '../../lib/room.js';

const NEXT = [
  { key: 'floors', photo: 'disinfecting-floor-cleaner-born-good', why: 'plant-based ingredients like coconut extracts, sugarcane extracts and soybean oil', by: 'from the Household Cleaners page' }, // collections__household-cleaning-products.md
  { key: 'kitchen', photo: 'dishwash-gel-born-good', why: 'as tough on grease as it is gentle and safe on your hands', by: '— Plant-Based Dishwash Gel' }, // products.json dishwash-gel-born-good description
];

function tile(n, i) {
  const r = ROOM_MENU.find((x) => x.key === n.key);
  const ph = cardItem(n.photo).img;
  const from = Math.min(...roomProducts(r.handle).flatMap((p) => packsOf(p).map((k) => k.price)));
  return `<li class="rtile" data-ground="${r.ground}" style="--ground:${ph.ground || 'var(--haze)'}" data-rtile>
  <span class="rtile__media">
    <img class="rtile__img${ph.badge ? ' rtile__img--badge' : ''}" src="${img(ph.file.replace(/\.webp$/, '-480.webp'))}" srcset="${srcset(ph.file, ph.w)}" sizes="(max-width: 767px) 46vw, 30vw" width="${ph.w}" height="${ph.h}" alt="" loading="lazy" decoding="async">
    <span class="rtile__wave" aria-hidden="true"><span class="rtile__wave-in">${waveSvg({ cls: 'rtile__wave-svg', fill: 'var(--metal)', band: 'var(--paper)', strokeWidth: 3 })}</span></span>
    <span class="rtile__n" aria-hidden="true">${String(i + 2).padStart(2, '0')}</span>
  </span>
  <span class="rtile__txt">
    <a class="rtile__link" ${linkAttrs(r.live)} data-track="collection_next_room" data-track-value="${r.key}">${escapeHtml(r.label)}</a>
    <span class="rtile__count">${r.count} products · from ${formatPrice(from)} <span class="computed">computed</span></span>
    <span class="rtile__why">“${escapeHtml(n.why)}” <span class="cn__by">${escapeHtml(n.by)}</span></span>
  </span>
</li>`;
}

export function render() {
  return `<section class="cn section" aria-labelledby="cn-h" data-cn>
  <div class="cn__wash wipe" aria-hidden="true" data-cn-wash><div class="wipe__in"><span class="cn__crest">${waveSvg({ cls: 'cn__crest-svg', fill: 'var(--blush)', stroke: 'var(--label-coral)', band: 'var(--paper)', strokeWidth: 5 })}</span><span class="cn__fill"></span></div></div>
  <div class="container cn__in">
    <header class="cn__head" data-reveal>
      <p class="cn__kicker">01 laundry, done. next room</p>
      <h2 class="t-h2" id="cn-h">the rest of the home</h2>
    </header>
    <ul class="cn__grid" role="list">${NEXT.map(tile).join('')}</ul>
    <p class="cn__all"><a class="btn btn--ghost" ${shopAllAttrs()} data-track="collection_next_shop">shop all ${SHOP_ALL.count} products</a></p>
  </div>
</section>`;
}

/* The payoff wash: build one 1.2 s timeline (the wave rises and rests; the room flips at 50 %). */
function washTimeline(wash, onComplete) {
  const tl = gsap.timeline({ onComplete });
  tl.add(maskWipe(wash, { from: 1, to: 0, duration: 1.2, ease: EASE_WAVE }), 0);
  tl.call(() => setRoom('floors'), null, 0.6);
  return tl;
}

export function mount(el) {
  const wash = el.querySelector('[data-cn-wash]');
  let played = false;
  const done = () => { played = true; };
  // Hidden below its rest line until it plays (no-JS and reduced motion: the end frame).
  if (!prefersReduced()) { gsap.set(wash, { yPercent: 100 }); gsap.set(wash.firstElementChild, { yPercent: -100 }); }
  // The room follows the scroll both ways (the wash itself plays once).
  ScrollTrigger.create({ trigger: el, start: 'top 70%', onEnter: () => { if (played || prefersReduced()) setRoom('floors'); }, onLeaveBack: () => setRoom('laundry') });
  if (prefersReduced()) maskWipe(wash, { from: 1, to: 0 }); // end frame
  else {
    mm.add('(min-width: 768px)', () => {
      const st = ScrollTrigger.create({ trigger: el, start: 'top 70%', once: true, onEnter: () => washTimeline(wash, done) });
      return () => st.kill();
    });
    // Phones: the section is at least one screen tall, so the wash rises from its foot through the whole screen and
    // the coral flip fills the phone (playInView at 30 % in view).
    mm.add('(max-width: 767px)', () => playInView(el, () => washTimeline(wash, done), { threshold: 0.3, replay: false, tapToReplay: false }));
  }

  const tiles = [...el.querySelectorAll('[data-rtile]')];
  if (prefersReduced()) { tiles.forEach((t) => t.classList.add('is-in')); return; }
  if (matchMedia('(hover: hover) and (pointer: fine)').matches || !('IntersectionObserver' in window)) return;
  // Phones: the hover moment plays once in view (60 %), 90 ms apart across the row.
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.style.setProperty('--rt-delay', `${tiles.indexOf(e.target) * 90}ms`);
      e.target.classList.add('is-in');
      io.unobserve(e.target);
    }
  }, { threshold: 0.6 });
  tiles.forEach((t) => io.observe(t));
}
