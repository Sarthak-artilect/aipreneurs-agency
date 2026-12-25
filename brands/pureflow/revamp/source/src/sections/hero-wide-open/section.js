// Shopify port: sections/hero-wide-open.liquid (settings: eyebrow, heading, sub, proof line, product for the CTA and the
// quiz link; image = the pouch cutout). Home 1 "Wide Open" (DESIGN-DIRECTION §4.1, §5 Home row 1; CRO-SPEC H1, §5).
//
// Two walls (--wall) with a cyan passage (--flow) between them. Frame 0 = the first phone screen of CRO-SPEC §5: eyebrow,
// H1 and sub in the top wall; the Pro pouch and a condensed FLOW in the channel; proof, the CTA "Shop Pro Nasal Strips ·
// from ₹749", the finder link and the policy line in the bottom wall. All of it is final at first paint.
// Opening (timer, once, 1.2 s, never waits for a scroll): two wall-coloured lips part from a 6 px hairline to the
// channel (scaleY, transform only), the pouch rises 24 px and settles, air line 1 draws. Scrolling during it jumps to
// its end. After it nothing moves at rest.
// Scroll (PM pass 2026-11-26, no pin, one screen): the hero is the frame-0 height (100 svh) and nothing is held. As it
// scrolls away FLOW widens on Archivo's wdth axis (62 → 125, scrub .25 phone / .3 desktop) and air lines 2–6 draw. The
// walls, H1, sub, proof, CTA, finder link and policy readouts never move or fade. Phones: FLOW stays behind the pouch
// and reads "FL[pouch]OW". The add-to-bag lives in the phone bar (pages/home.js), not in a chip.
// Reduced motion: no opening, no hold, the static half-open frame (CSS), FLOW at wdth 100, all lines drawn.
// The pouch: products/pureflow-nasal-strips-10.webp, the whole pouch cut out of its cyan backdrop at the source's native
// pixels (606 × 872; never upscaled), shown at most 440 px tall on desktop and 300 px on phones, so it stays sharp at 2×
// and 3×. Owner decision 4 ("RELIEF UPTO 10 HOURS" never readable; no hold-time claim on the page): a strip on the pouch,
// an HTML layer in the nasal strip's own silhouette (flared rounded ends, narrow waist; SVG clipPath), set at a slight
// angle over the printed badge row and the PRO strip graphic, from the first frame (also reduced motion and no JS). It
// carries the Pro page's own line "Feel the Flow" (content/products__pureflow-nasal-strips.md: "Feel the Flow | Own the
// day"). Measured on the 606 × 872 file: badge row y 51.5–64 %, PRO tail x 63–100 %, y 42.5–64 %; the strip spans
// x 7.5–99.5 % (92 % wide), y 41.5–69.5 %, rotated −6.5°. The product image itself is not painted.
import { escapeHtml, formatPrice, img, linkAttrs } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';
import { cardData } from '../../lib/catalogue.js';
import { liveLink, nowrapRanges } from '../../lib/shell.js';
import { gsap, mm, axisScrub, prefersReduced, PHONE_MQ } from '../../lib/motion.js';

const DESK_MQ = '(min-width: 768px) and (prefers-reduced-motion: no-preference)';
// 606 × 872: the whole pouch at the source's native pixels (1280² packshot, cyan backdrop keyed out), plus a 400 w copy.
const POUCH = { src: img('pureflow-nasal-strips-10-pouch-full.webp'), src400: img('pureflow-nasal-strips-10-pouch-full-w400.webp'), width: 606, height: 872 };
export const POUCH_SIZES = '(min-width: 768px) 306px, 208px';
// Six air lines. Each bows away from the centre line, the way the passage opens. `w`, `h`: the box they are drawn in
// (render: a 100 × 100 box stretched with non-scaling strokes; mount: the stage in pixels, so pathLength dashes work).
// The nasal strip's silhouette in a 1 × 1 box: rounded pads at both ends, a narrow waist over the bridge.
const STRIP = 'M.06 0C.16 0 .24 .02 .33 .11C.42 .165 .58 .165 .67 .11C.76 .02 .84 0 .94 0C.995 0 1 .1 1 .5C1 .9 .995 1 .94 1C.84 1 .76 .98 .67 .89C.58 .835 .42 .835 .33 .89C.24 .98 .16 1 .06 1C.005 1 0 .9 0 .5C0 .1 .005 0 .06 0Z';
// Fractions of the PASSAGE height (the air layer sits in the passage's grid row): all six lines cross the cyan band.
const LINE_Y = [0.5, 0.12, 0.26, 0.74, 0.88, 0.38];
const linePath = (f, w = 100, h = 100, bow = 0.32) => {
  const y = f * h, b = y + (f - 0.5) * bow * h, r = (n) => n.toFixed(1);
  return `M${r(-0.02 * w)} ${r(y)} C ${r(0.24 * w)} ${r(y)}, ${r(0.34 * w)} ${r(b)}, ${r(0.5 * w)} ${r(b)} S ${r(0.76 * w)} ${r(y)}, ${r(1.02 * w)} ${r(y)}`;
};

export function render() {
  const pro = cardData('pureflow-nasal-strips');
  return `
<section class="wo" data-section="hero-wide-open" aria-labelledby="wo-h">
  <div class="wo__stage">
    <svg class="wo__defs" width="0" height="0" aria-hidden="true" focusable="false"><clipPath id="wo-strip" clipPathUnits="objectBoundingBox"><path d="${STRIP}"/></clipPath></svg>
    <svg class="wo__air" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      ${LINE_Y.map((f, i) => `<path class="wo__line${i ? '' : ' wo__line--1'}" d="${linePath(f)}" pathLength="1"/>`).join('')}
    </svg>
    <div class="wo__mark">
      <p class="wo__word t-kinetic" aria-hidden="true"><span class="wo__wi"><span class="wo__fl">Fl</span><span class="wo__gap"></span><span class="wo__ow">ow</span></span></p>
      <div class="wo__pouch">
        <img src="${POUCH.src400}" srcset="${POUCH.src400} 400w, ${POUCH.src} ${POUCH.width}w" sizes="${POUCH_SIZES}" width="${POUCH.width}" height="${POUCH.height}" alt="PureFlow Pro Nasal Strips pouch, black, with the line Perform | Breathe | Recover" fetchpriority="high" decoding="async">
        <span class="wo__band" aria-hidden="true"><span class="wo__band-t">Feel the Flow</span></span>
      </div>
    </div>

    <div class="wo__wall wo__wall--top">
      <div class="wo__in" data-wtext>
        <p class="t-eyebrow wo__eyebrow">Nasal strips · Mouth tape</p>
        <h1 class="t-h1 wo__h1" id="wo-h">Breathe better. Live better.</h1>
        <p class="wo__sub">Designed for sleep, workouts and everyday breathing support</p>
      </div>
    </div>
    <div class="wo__channel" aria-hidden="true"><span class="wo__lip wo__lip--t"></span><span class="wo__lip wo__lip--b"></span></div>
    <div class="wo__wall wo__wall--bot">
      <div class="wo__in">
        <p class="wo__proof" data-wtext><span>${escapeHtml(brand.sharkTank)}</span><span class="wo__rev t-readout">${pro.reviews} reviews</span></p>
        <div class="wo__hold">
          <a class="btn btn--solid wo__cta" ${linkAttrs(pro.live)} data-track="home_hero_shop">Shop Pro Nasal Strips · <span class="t-mono wo__price">from ${formatPrice(pro.price)}</span></a>
        </div>
        <p class="wo__finder" data-wtext>${liveLink('/pages/fix-your-breathing-quiz', 'Not sure? Find yours in 5 questions', 'link-arrow').replace('<a ', '<a data-track="home_hero_finder" ')}</p>
        <ul class="wo__policy" role="list" aria-label="Shipping, returns and payment" data-wtext>${brand.trust.map((t) => `<li>${nowrapRanges(escapeHtml(t.text))}</li>`).join('')}</ul>
      </div>
    </div>

  </div>
</section>`;
}

/** Offset of `el` inside `root`, ignoring transforms (offsetParent chain), so scrubbed transforms never skew a measure. */
function posIn(el, root) {
  let x = 0, y = 0;
  for (let n = el; n && n !== root; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; }
  return { x, y, w: el.offsetWidth, h: el.offsetHeight };
}

export function mount(el) {
  const stage = el.querySelector('.wo__stage');
  const channel = el.querySelector('.wo__channel');
  const lips = el.querySelectorAll('.wo__lip');
  const pouch = el.querySelector('.wo__pouch');
  const mark = el.querySelector('.wo__mark');
  const word = el.querySelector('.wo__word');
  const band = el.querySelector('.wo__band');
  const lines = [...el.querySelectorAll('.wo__line')];
  
  const phoneNow = matchMedia('(max-width: 767px)').matches;
  if (prefersReduced()) {
    axisScrub(word, { wdth: [62, 125] }, { rest: { wdth: phoneNow ? 80 : 100 } });
    return;
  }
  el.classList.add('is-live');
  const air = el.querySelector('.wo__air');
  const fl = el.querySelector('.wo__fl');
  const ow = el.querySelector('.wo__ow');
  const gapEl = el.querySelector('.wo__gap');
  const bow = { v: 0 };
  let airKey = '', aw = 100, ah = 100;
  const drawLines = () => lines.forEach((l, i) => l.setAttribute('d', linePath(LINE_Y[i], aw, ah, bow.v)));
  const fitLines = () => { // viewBox only when the passage size changes; the curves are redrawn from bow.v
    const ar = air.getBoundingClientRect(), w = Math.round(ar.width), h = Math.round(ar.height), k = `${w}x${h}`;
    if (k === airKey) return;
    airKey = k; aw = w; ah = h;
    air.setAttribute('viewBox', `0 0 ${w} ${h}`);
    air.classList.add('is-px');
    drawLines();
  };
  fitLines();

  /* ---- Frame-0 geometry of the mark (desktop holds the end-size mark scaled into the passage; phones lay it out as is) ---- */
  const geo = { x: 0, y: 0, s: 1 };
  const measureGeo = () => {
    fitLines();
    if (phoneNow) return;
    const ch = posIn(channel, stage), p = posIn(pouch, stage), w = posIn(word, stage);
    geo.s = Math.min(1, (ch.h * 0.88) / p.h, (stage.offsetWidth * 0.9) / p.w);
    const pc = p.y + p.h / 2;
    geo.y = (ch.y + ch.h / 2) - pc;
    geo.x = Math.round(stage.offsetWidth / 2 - (p.x + p.w / 2));
    gsap.set(pouch, { transformOrigin: '50% 50%' });
    gsap.set(word, { transformOrigin: `${Math.round(p.x + p.w / 2 - w.x)}px ${Math.round(pc - w.y)}px` });
  };
  measureGeo();
  const chH = channel.offsetHeight, gap = gapEl.offsetWidth;
  gsap.set(pouch, { transformOrigin: '50% 50%' });
  if (!phoneNow) gsap.set(word, { x: geo.x, y: geo.y, scale: geo.s });
  const fv = { v: 62 };
  const wEnd = phoneNow ? 80 : 95;
  let lastW = '';
  const writeW = () => { const t = `"wdth" ${Math.round(fv.v)}`; if (t !== lastW) { lastW = t; word.style.fontVariationSettings = t; } };
  writeW();

  /* ---- Opening (1.2 s, once, on a timer): "FLOW parts for the pouch".
     0–.45 s FLOW set whole and closed (FL +gap/2, OW −gap/2, wdth 62), the pouch waits behind the bottom wall;
     .35–1.2 s the lips part, the pouch rises into the passage (scale .9 → 1) and pushes FL and OW apart while they
     widen to 80 (phone) / 95 (desktop); the six air lines bow open from flat to their curves and draw. ---- */
  gsap.set(lines, { strokeDasharray: '1 1', strokeDashoffset: 1 });
  gsap.set(fl, { x: gap / 2 });
  gsap.set(ow, { x: -gap / 2 });
  gsap.set(pouch, { x: geo.x, y: geo.y + chH * 0.9, scale: geo.s * 0.9 });
  const open = gsap.timeline({ paused: true, defaults: { ease: 'lift' } })
    .to(lips, { scaleY: 0, duration: 0.8 }, 0)
    .to(pouch, { y: geo.y, scale: geo.s, duration: 0.85 }, 0.35)
    .to([fl, ow], { x: 0, duration: 0.85 }, 0.35)
    .to(fv, { v: wEnd, duration: 0.85, ease: 'power2.out', onUpdate: writeW }, 0.35)
    .to(bow, { v: 0.32, duration: 0.85, ease: 'power2.out', onUpdate: drawLines }, 0.35)
    .to(lines[0], { strokeDashoffset: 0, duration: 0.8, ease: 'power2.inOut' }, 0.4)
    .to(lines.slice(1), { strokeDashoffset: 0, duration: 0.5, ease: 'power2.inOut', stagger: 0.04 }, 0.5)
    .add(() => el.classList.add('is-open'));
  let started = false;
  const start = () => { if (started) return; started = true; open.play(); };
  const image = pouch.querySelector('img');
  (image.decode ? image.decode() : Promise.resolve()).then(() => requestAnimationFrame(start), start);
  requestAnimationFrame(() => setTimeout(start, 400));
  // A scroll during the opening jumps it to its end.
  addEventListener('scroll', () => { start(); open.progress(1); }, { once: true, passive: true });

  /* ---- Scroll-away: no pin; runs while the passage leaves (its bottom passes the header). Transform only.
     Phone: air bows .32 → .55 and the pouch grows 1 → 1.08. Desktop: FLOW widens 95 → 125 and the air bows the same. ---- */
  mm.add({ desk: DESK_MQ, phone: PHONE_MQ }, (ctx) => {
    const { phone } = ctx.conditions;
    const hdr = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 88;
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: el, start: 'top top', end: () => '+=' + Math.max(120, Math.round(channel.getBoundingClientRect().bottom - el.getBoundingClientRect().top - hdr)),
        scrub: phone ? 0.25 : 0.3, invalidateOnRefresh: true, onRefreshInit: measureGeo,
      },
    });
    tl.fromTo(bow, { v: 0.32 }, { v: 0.55, duration: 1, onUpdate: drawLines, immediateRender: false }, 0);
    if (phone) tl.fromTo(pouch, { scale: () => geo.s }, { scale: () => geo.s * 1.08, duration: 1, immediateRender: false }, 0);
    else tl.fromTo(fv, { v: wEnd }, { v: 125, duration: 1, onUpdate: writeW, immediateRender: false }, 0);
    return () => { gsap.set([pouch, word], { clearProps: 'all' }); };
  });
}
