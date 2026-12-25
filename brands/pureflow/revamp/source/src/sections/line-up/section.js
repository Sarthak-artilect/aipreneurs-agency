// Shopify port: sections/compare-strips.liquid (blocks: one per product, metafields custom.material, custom.age_line),
// rendered by sections/main-collection-product-grid.liquid after row 2. Collection 5 "The line-up" (DESIGN-DIRECTION
// §4.5, §5 Collection row 5; CRO-SPEC C6 "Help choosing"). It lives inside the grid (a full-width item placed after row 2
// by CSS order), so the comparison sits where the three near-identical strip names first meet.
// Facts, verbatim: names, options, prices and compare-at from source/products.json; materials from each page's
// "Material used?" (products__pureflow-nasal-strips.md, products__pureflow-nasal-strips-classic.md) and the Junior page's
// "We use Premium satin material" (products__pureflow-junior-nasal-strips.md); age "can be used by anyone over 5 years
// of age" (Pro and classic pages, "Age Restrictions?"); Junior "Ages 5–12" from the Best Nasal Strips in India (2026) page.
// Computed, not quoted: "from" price and per strip at the 90 pack (₹36.66 · ₹35.54 · ₹36.66). Review counts verbatim.
// Images: the three pouches keyed off their shot cyan (scripts/lineup-cutouts.mjs): same scale, cut at the same line above
// every badge row, standing on the band's bottom edge on the one flat --flow surface.
// Motion (§4.5). Desktop ≥ 768: scrubbed, start 'top 75%' → end 'top 20%', scrub .3, no pin: 0–.35 the band surface
// scaleY .4 → 1; .15–.65 the three pouches part from overlapped at the centre into their columns, scale .9 → 1;
// .45–1 the six spec rows reveal left to right (clip-path inset on each row box). Phones: playInView at 50 %, a 1.2 s
// scene (band opens, pouches part into three ~110 px columns, names land); the specs are a snap rail of 3 cards with a
// dot row: snapping a card underlines its pouch, tapping a pouch snaps to its card (a pointer shortcut: the pouches overlap
// mid-scene, so they are not buttons; the dots are the keyboard path); each card reveals (initReveals) as
// it snaps in. Tap the band (not a pouch) to replay. Reduced motion: static three columns, static table and rail.
import { escapeHtml, linkAttrs, img, getProduct, formatPrice } from '../../lib/data.js';
import { cardData, formatUnit } from '../../lib/catalogue.js';
import { quickAdd, priceHtml } from '../../lib/card.js';
import { LIVE_MARK, liveLink } from '../../lib/shell.js';
import { gsap, mm, prefersReduced, playInView, PIN_MQ, PHONE_MQ } from '../../lib/motion.js';

const AGE = 'Anyone over 5 years of age'; // "Our PureFlow Nasal Strips can be used by anyone over 5 years of age"
const STRIPS = [
  { handle: 'pureflow-nasal-strips', material: ['Ultra Strong single spring band', 'Soft hypoallergenic non-woven fabric'], age: AGE },
  { handle: 'pureflow-nasal-strips-classic', material: ['Strong spring-like band (4 bars)', 'Soft non-woven material'], age: AGE },
  // "a separate PureFlow Junior strip for ages 5–12" (source/content/pages__best-nasal-strips-in-india-2026.md; the
  // Junior product page states no range: the footer's open questions ask the client to confirm it).
  { handle: 'pureflow-junior-nasal-strips', material: ['Premium satin material'], age: 'Ages 5–12' },
];
const TRACK = 'collection_lineup_add';
// The pouch cut-outs (scripts/lineup-cutouts.mjs), 600 × 396 and 320 w.
const POUCH = { 'pureflow-nasal-strips': 'pureflow-nasal-strips-10', 'pureflow-nasal-strips-classic': 'pureflow-nasal-strips-classic-1', 'pureflow-junior-nasal-strips': 'pureflow-junior-nasal-strips-1' };

/** Colours from the product's own Color option (source/products.json); the Junior strips have none. */
const colours = (c) => getProduct(c.handle)?.options.find((o) => /colou?r/i.test(o.name))?.values.join(' · ') || 'No colour choice';

const rows = (c, s) => [
  ['Price', `<span class="lu__price">${priceHtml(c)}</span>`],
  ['Per strip at 90', `<span class="t-mono">${escapeHtml(formatUnit(c.perUnit.value))}</span>`],
  ['Colours', escapeHtml(colours(c))],
  ['Material', s.material.map((m) => `<span class="lu__mat">${escapeHtml(m)}</span>`).join('')],
  ['Age', escapeHtml(s.age)],
  ['Reviews', `<span class="t-mono">${c.reviews} reviews</span>`],
];

const nameLink = (c, cls) => `<a class="${cls}" ${linkAttrs(c.live)}>${escapeHtml(c.title)}${c.href ? '' : LIVE_MARK}</a>`;

export function render() {
  const cs = STRIPS.map((s) => ({ s, c: cardData(s.handle) }));
  const labels = rows(cs[0].c, cs[0].s).map((r) => r[0]);
  return `
<li class="lu" data-section="line-up" aria-labelledby="lu-h">
  <div class="lu__band">
    <span class="lu__surface" aria-hidden="true"></span>
    <div class="lu__head">
      <p class="t-eyebrow lu__eyebrow">Three nasal strips, side by side</p>
      <h2 class="t-h2 lu__h" id="lu-h">The line-up</h2>
    </div>
    <ul class="lu__pouches" role="list">
      ${cs.map(({ c }, i) => `<li class="lu__p" data-col="${i}">
        <p class="lu__pname" aria-hidden="true">${escapeHtml(c.title.replace(/^PUREFLOW\s+/, ''))}<span class="lu__pprice t-mono">${c.from ? 'from ' : ''}${formatPrice(c.price)}</span></p>
        <div class="lu__pick" data-pick="${i}">
          <img class="lu__img" src="${img(`${POUCH[c.handle]}-lineup.webp`)}" srcset="${img(`${POUCH[c.handle]}-lineup-w320.webp`)} 320w, ${img(`${POUCH[c.handle]}-lineup.webp`)} 600w" sizes="(max-width: 767px) 132px, 320px" width="600" height="396" alt="${escapeHtml(c.img.alt)}" loading="lazy" decoding="async">
        </div>
      </li>`).join('')}
    </ul>
  </div>

  <div class="lu__table" role="table" aria-labelledby="lu-h">
    <div class="lu__row lu__row--head" role="row">
      <span class="lu__cell lu__cell--label" role="columnheader"><span class="visually-hidden">Spec</span></span>
      ${cs.map(({ c }, i) => `<span class="lu__cell" role="columnheader" data-col="${i}">${nameLink(c, 'lu__name')}</span>`).join('')}
    </div>
    ${labels.map((label, r) => `<div class="lu__row" role="row" data-row>
      <span class="lu__cell lu__cell--label t-eyebrow" role="rowheader">${label}</span>
      ${cs.map(({ c, s }, i) => `<span class="lu__cell" role="cell" data-col="${i}">${rows(c, s)[r][1]}</span>`).join('')}
    </div>`).join('')}
    <div class="lu__row lu__row--add" role="row">
      <span class="lu__cell lu__cell--label" role="rowheader"><span class="visually-hidden">Add to bag</span></span>
      ${cs.map(({ c }, i) => `<span class="lu__cell" role="cell" data-col="${i}">${quickAdd(c, TRACK)}</span>`).join('')}
    </div>
  </div>

  <div class="lu__railwrap">
    <ul class="lu__rail" role="list" aria-label="The line-up, one strip per card">
      ${cs.map(({ c, s }, i) => `<li class="lu__card" id="lu-card-${i}" data-col="${i}" data-reveal>
        <h3 class="lu__cname">${nameLink(c, 'lu__name')}</h3>
        <dl class="lu__dl">${rows(c, s).map(([k, v]) => `<div><dt class="t-eyebrow">${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
        <div class="lu__cfoot">${quickAdd(c, TRACK)}</div>
      </li>`).join('')}
    </ul>
    <div class="lu__dots" role="group" aria-label="Choose a strip">
      ${cs.map(({ c }, i) => `<button class="lu__dot" type="button" data-pick="${i}" aria-controls="lu-card-${i}" aria-label="${escapeHtml(c.title)}"${i === 0 ? ' aria-current="true"' : ''}><span aria-hidden="true"></span></button>`).join('')}
    </div>
  </div>

  <p class="lu__foot">Not sure which one? ${liveLink('/pages/fix-your-breathing-quiz', 'Find yours in 5 questions', 'link-arrow').replace('<a ', '<a data-track="collection_lineup_quiz" ')}</p>
</li>`;
}

export function mount(el) {
  const band = el.querySelector('.lu__band');
  const surface = el.querySelector('.lu__surface');
  const pouches = [...el.querySelectorAll('.lu__p')];
  const names = [...el.querySelectorAll('.lu__pname')];
  const rowsEls = [...el.querySelectorAll('.lu__row[data-row]')];
  const rail = el.querySelector('.lu__rail');
  const cards = [...el.querySelectorAll('.lu__card')];
  const dots = [...el.querySelectorAll('.lu__dot')];

  /* ---- Picking: phones snap the rail to the strip's card; desktop marks the strip's column. ---- */
  let current = -1;
  const mark = (i) => {
    if (i === current) return; // write only on change
    current = i;
    el.dataset.pick = String(i);
    dots.forEach((d, k) => (k === i ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current')));
  };
  const railOn = () => rail && rail.offsetParent !== null;
  el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-pick]');
    if (!b) return;
    const i = Number(b.dataset.pick);
    mark(i);
    if (railOn()) rail.scrollTo({ left: cards[i].offsetLeft - rail.offsetLeft - parseFloat(getComputedStyle(rail).scrollPaddingLeft || 0), behavior: prefersReduced() ? 'auto' : 'smooth' });
  });
  if (rail && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting && railOn()) mark(cards.indexOf(en.target)); });
    }, { root: rail, threshold: 0.6 });
    cards.forEach((c) => io.observe(c));
  }

  if (prefersReduced()) return; // static columns, table and rail (CSS end state)

  /* ---- Desktop: one scrub, no pin ---- */
  // Layout positions (offsetLeft ignores transforms, so a refresh mid-tween measures the same columns). The ul is the
  // pouches' offsetParent (position: relative in CSS).
  const row = el.querySelector('.lu__pouches');
  const centreX = (p) => row.clientWidth / 2 - (p.offsetLeft + p.offsetWidth / 2);
  mm.add(PIN_MQ, () => {
    const tl = gsap.timeline({ defaults: { ease: 'none' },
      scrollTrigger: { trigger: el, start: 'top 75%', end: 'top 20%', scrub: 0.3, invalidateOnRefresh: true } });
    tl.fromTo(surface, { scaleY: 0.4 }, { scaleY: 1, duration: 0.35 }, 0);
    pouches.forEach((p, i) => tl.fromTo(p, { x: () => centreX(p) * 0.82, scale: 0.9 },
      { x: 0, scale: 1, duration: 0.5 }, 0.15));
    rowsEls.forEach((r, i) => tl.fromTo(r, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.2 }, 0.45 + i * 0.07));
    return () => gsap.set([surface, ...pouches, ...rowsEls], { clearProps: 'transform,clipPath' });
  });

  /* ---- Phones: the same scene, played once it is half in view (1.2 s); tap the band to replay ---- */
  mm.add(PHONE_MQ, () => {
    let tl;
    const stop = playInView(band, () => (tl = gsap.timeline({ defaults: { ease: 'lift' } })
      .fromTo(surface, { scaleY: 0.4 }, { scaleY: 1, duration: 0.55 }, 0)
      .fromTo(pouches, { x: (i, p) => centreX(p) * 0.82, scale: 0.9 }, { x: 0, scale: 1, duration: 0.75 }, 0.2)
      .fromTo(names, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.06, ease: 'expo.out' }, 0.62)), { threshold: 0.5, tapToReplay: false });
    const replay = (e) => { if (!e.target.closest('button, a, [data-pick]')) tl?.restart(); };
    band.addEventListener('click', replay);
    return () => { stop(); band.removeEventListener('click', replay); gsap.set([surface, ...pouches, ...names], { clearProps: 'transform,opacity' }); };
  });
}
