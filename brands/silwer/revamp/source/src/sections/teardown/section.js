// Shopify port: sections/hero-teardown.liquid (settings: eyebrow, heading, subheading, two collection CTAs with their
// series price, proof line; the four part layers as image blocks with their state offsets from snippets/parts-stack.liquid;
// label blocks: part name, material, spec lines) + snippets/sticky-shop.liquid for the phone bar.
// Home 1 · The Teardown (DESIGN-DIRECTION §4.1, opened by The Settle §4.2) · CRO H1, S7 · first phone screen CRO-SPEC §5.
//
// Load frame (prerendered, the LCP): eyebrow "Men's walking shoes · 40+", H1 "For the Seasoned." (owner decision 2),
// sub, the Active Ink Blue stack on its sage panel (the flattened still at state O), "Shop Active · ₹5,499" +
// "Shop Ease · ₹4,299", proof "Active Ink Blue ★ 5.0 (6 reviews) · After 18 months and 8 versions" (rating first, so it
// survives a two-line wrap on 390 × 664 and 360 × 640).
// The Settle: once the four layers decode, they replace the still invisibly and close O → C in 0.9 s, once, on a
// timer (calm until touched), only before the first lift; a visitor who lands mid-runway (reload, back, a jump) gets
// the frame the scrub would show there (close-out fix: no Settle, still kept until the layers decode). The Teardown (scrub, CSS sticky stage, never pin): .00–.16 Open (sage clips to full
// bleed, H1 slices into four strips, text leaves, CTAs dock in a cream tray) · .14–.62 Lift (each part travels to its
// place and its label lands after it stops: phones = four zig-zag rows with a 24 px tick; desktop = the photo's
// diagonal with side columns and slate leaders) · .62–.80 Dwell (nothing moves) · .80–1.00 Close (parts back to C,
// bottom up; the tray grows into the buy card: the brand's sentence, ₹5,499, "See all seven parts", the two CTAs and the
// promise line). Desktop end frame: "Made to last, part by part." as an H2 and ₹5,499 at 40 px straight on the sage
// (no card ground), the stack at x 30 % and scale 1, the CTAs aligned to the text's left edge.
// One buy pair on screen at a time (CRO ★2): on phones the CTAs never leave the bottom tray slot; the card grows up
// around them, and in the frame the hold ends the sticky bar shows in the same slot and the docked pair hides
// (html.sbar-on, lib/sticky-bar.js), so the two never overlap. The bar also stays hidden while the static buy card
// (reduced motion) or the closing band's pair is on screen ([data-cta-pair]).
// Reduced motion (and no JS): no Settle, no sticky stage, no scrub; the load frame, then a static "Made to last, part
// by part." figure with all four labels and the buy card. Labels are verbatim (lib/curation.js TEARDOWN).
import { escapeHtml, formatPrice, img, linkAttrs } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';
import { SERIES, info, priceHtml, STAR } from '../../lib/catalogue.js';
import { stackHtml, partsOf, setState, settleStack, yOf, GEOM, PART_KEYS } from '../../lib/parts.js';
import { shopBar, promiseLink } from '../../lib/shell.js';
import { mountBar } from '../../lib/sticky-bar.js';
import { gsap, ScrollTrigger, mm, PHONE_MQ, WIDE_MQ, prefersReduced, liveLayers, sliceLines } from '../../lib/motion.js';
import { TEARDOWN, SEVEN_PARTS } from '../../lib/curation.js';

/** The stack box's rendered width (CSS .tear__box): the preload in pages/home.js head() uses the same string. */
export const STILL_SIZES = '(min-width: 1024px) 480px, 210px';
const ALT = 'Silwer Active Ink Blue taken apart into its four layers: upper, insole, midsole and outsole';

const cta = (series, track, cls) => {
  const s = SERIES[series];
  return `<a class="btn ${cls}" ${linkAttrs(`/collections/all?series=${series}`)} data-track="${track}" data-track-value="${series}">Shop ${s.name} · <span class="num">${formatPrice(s.price)}</span></a>`;
};
const specLine = ([label, value], cls = '') => `<p class="lbl__spec${cls}"><span>${escapeHtml(label)}</span> <span class="num">${escapeHtml(value)}</span></p>`;

/** Static part image for the reduced-motion figure (no stack: one row per part). */
function partImg(k, sizes) {
  const p = GEOM.active.parts[k];
  const ss = Object.values(p.files).map((f) => `${img(`parts/${f.file}`)} ${f.width}w`).join(', ');
  return `<img class="tf__img" src="${img(`parts/${p.files.s.file}`)}" srcset="${ss}" sizes="${sizes}" width="${p.files.s.width}" height="${p.files.s.height}" alt="" loading="lazy" decoding="async">`;
}

export function render() {
  const ink = info('silwer-active-ink-blue');
  const r = ink.rating;
  const proof = `Active Ink Blue <span class="rating">${STAR}<span class="num">${r.score}</span> <span class="rating__n">(${r.count} reviews)</span></span> · ${escapeHtml(brand.lines.versions)}`;
  const parts = `<a class="link link--block tear__parts" ${linkAttrs('/products/silwer-active-ink-blue#parts')} data-track="home_teardown_parts">See all seven parts <span class="arrow" aria-hidden="true">→</span></a>`;
  const price = `<p class="tear__price"><span class="tear__price-l">Active</span> ${priceHtml(ink, { lg: true })}</p>`;

  const labels = TEARDOWN.map((t, k) => `<li class="lbl lbl--${k % 2 ? 'R' : 'L'}" data-lbl style="--k:${k}">
        <div class="lbl__in" data-lbl-in>
          <p class="lbl__name t-part">${escapeHtml(t.name)}</p>
          <p class="lbl__mat">${escapeHtml(t.material)}</p>
          ${t.specs.map((s) => specLine(s, t.short.some((x) => x[0] === s[0]) ? '' : ' lbl__spec--full')).join('')}
          ${t.short.filter((s) => !t.specs.some((x) => x[0] === s[0])).map((s) => specLine(s, ' lbl__spec--short')).join('')}
          <span class="lbl__tick" data-tick aria-hidden="true"></span>
        </div>
      </li>`).join('\n      ');

  const rows = TEARDOWN.map((t, k) => `<li class="tf__row tf__row--${k % 2 ? 'R' : 'L'}" style="--k:${k}">
          <div class="tf__media">${partImg(t.key, '(min-width: 1024px) 400px, 50vw')}</div>
          <div class="tf__lbl">
            <p class="lbl__name t-part">${escapeHtml(t.name)}</p>
            <p class="lbl__mat">${escapeHtml(t.material)}</p>
            ${t.specs.map((s) => specLine(s)).join('')}
          </div>
        </li>`).join('\n        ');

  return `<section class="tear" id="teardown" aria-labelledby="tear-h">
  <div class="tear__stage" data-stage>
    <div class="tear__ground" data-ground aria-hidden="true"></div>
    <div class="tear__copy">
      <p class="t-eyebrow tear__eyebrow" data-fade="eyebrow">Men's walking shoes · 40+</p>
      <h1 class="t-h1 tear__h1" id="tear-h" data-h1>For the Seasoned.</h1>
      <p class="tear__sub" data-fade="sub">${escapeHtml(brand.lines.evolve)}</p>
    </div>
    <div class="tear__panel" data-panel>
      <div class="tear__box" data-box>
        ${stackHtml({ product: 'active', frame: 'O', state: 'O', still: true, live: true, eager: true, sizes: STILL_SIZES, alt: ALT })}
      </div>
    </div>
    <div class="tear__tray" data-tray aria-hidden="true"></div>
    <div class="tear__ctas" data-ctas>
      ${cta('active', 'home_hero_shop', 'btn--solid')}
      ${cta('ease', 'home_hero_shop', 'btn--ghost')}
    </div>
    <p class="tear__proof" data-fade="proof">${proof}</p>
    <p class="tear__hint" data-fade="proof">Scroll to take it apart</p>

    <ol class="tear__lbls" role="list" aria-label="The four parts of Silwer Active">
      ${labels}
    </ol>
    <svg class="tear__leaders" data-leaders aria-hidden="true" focusable="false">
      ${PART_KEYS.map((k) => `<g data-leader="${k}"><path pathLength="1" d="M0 0"/><circle r="4" cx="0" cy="0"/></g>`).join('')}
    </svg>
    <p class="tear__count" aria-hidden="true"><span class="num" data-count>01</span><span class="num"> / 04</span></p>
    <span class="tear__ruler" aria-hidden="true"><span class="tear__fill" data-fill></span></span>
    <div class="tear__cardwrap">
      <div class="tear__card" data-card data-series="active">
        <span class="tear__cardbg" data-cardbg aria-hidden="true"></span>
        <div class="tear__cardin" data-cardin>
          <h2 class="t-h2 tear__card-h">${escapeHtml(brand.lines.partByPart)}</h2>
          <p class="tear__seven">${escapeHtml(SEVEN_PARTS)}</p>
          ${price}
          ${parts}
          <span class="tear__slot" data-slot aria-hidden="true"></span>
          ${promiseLink('tear__promise', 'home_teardown')}
        </div>
      </div>
    </div>
  </div>
  <span class="tear__end" data-hero-end aria-hidden="true"></span>

  <div class="tf">
    <div class="tf__panel">
      <h2 class="t-h3 tf__h">${escapeHtml(brand.lines.partByPart)}</h2>
      <ol class="tf__rows" role="list">
        ${rows}
      </ol>
    </div>
    <div class="tf__card">
      <p class="tear__seven">${escapeHtml(SEVEN_PARTS)}</p>
      ${price}
      ${parts}
      <div class="tf__ctas" data-cta-pair>${cta('active', 'home_teardown_shop', 'btn--solid')}${cta('ease', 'home_teardown_shop', 'btn--ghost')}</div>
      ${promiseLink('tear__promise', 'home_teardown')}
    </div>
  </div>
  ${shopBar('home')}
</section>`;
}

/* ------------------------------------------------------------------------------------------------ behaviour */
/** Layout position of `el` inside `root` (offset chain: transforms are ignored, so it is safe mid-animation). */
function rel(el, root) {
  let x = 0, y = 0, n = el;
  while (n && n !== root) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
  return { x, y, w: el.offsetWidth, h: el.offsetHeight };
}

export function mount(el) {
  const stage = el.querySelector('[data-stage]');
  const stack = el.querySelector('.stack');
  const { layers, still } = partsOf(stack);
  const bar = el.querySelector('[data-sbar]');
  const live = !prefersReduced() && document.documentElement.classList.contains('js');

  // Sticky phone bar (S7): after the hold on the motion page (the sentinel crosses the top in the frame the hold ends);
  // after the hero CTAs in the static page.
  // handoff: the bar replaces the docked pair in the same frame (no slide) when the hold ends, and gives it back the same way.
  mountBar(bar, live ? el.querySelector('[data-hero-end]') : el.querySelector('[data-ctas]'), { handoff: live });
  if (!live) return; // reduced motion: the still (state O) stays, nothing is fetched for the hero, the figure is static

  // The Settle (§4.2): swap the still for the decoded layers, then close O → C once, but only while the scrub does not
  // own the layers yet (the page at the top, or a landing inside Open, before the first lift). A visitor who lands
  // mid-runway (reload, back, a jump) gets the swap with no Settle: parts the playhead has not reached rest at C (where
  // the scrub expects them), then the timeline re-renders, so every part it has passed takes its scrubbed place.
  // The hidden layers wait at rest (C) behind the still from the start, so the scrub's tweens record C as the value
  // to return to when the playhead goes back above a part's lift (and on a refresh); the Settle starts them from O.
  layers.forEach((l, k) => gsap.set(l, { y: yOf(stack, 'C', k)() }));
  let swapped = false, forcing = false, tlNow = null; // tlNow: the current breakpoint's timeline (build below)
  const LIFT0 = 0.14; // the first part leaves at .14
  const rerender = () => { const tl = tlNow; if (!tl) return; const t = tl.time(); tl.time(0, true); tl.time(t); };
  const beforeLift = () => {
    if (scrollY <= el.offsetTop + 2) return !tlNow || tlNow.progress() < LIFT0;
    const p = (scrollY - el.offsetTop) / Math.max(1, el.offsetHeight - innerHeight);
    return p < LIFT0 - 0.02 && (!tlNow || tlNow.progress() < LIFT0 - 0.02);
  };
  const swap = (settle) => {
    if (swapped) return;
    swapped = true;
    for (const l of layers) l.style.visibility = 'visible';
    still.style.visibility = 'hidden';
    stack.classList.remove('is-pending');
    if (settle && beforeLift()) { settleStack(stack, { onDone: rerender }); return; }
    setState(stack, 'C');
    rerender();
  };
  liveLayers(still, layers).then((ok) => { if (ok) swap(true); });
  // The visitor reached the Open before the layers decoded: the still stays on until all four have decoded, then the
  // swap (no Settle). Never an empty stage with labels beside it.
  const forceSwap = () => {
    if (swapped || forcing) return;
    forcing = true;
    Promise.all(layers.map((l) => l.decode()))
      .then(() => new Promise((r) => requestAnimationFrame(r)))
      .then(() => swap(false), () => {}); // a layer failed: the still stays (state O), the labels still land
  };

  // will-change on the four parts only while the hero is within a screen
  ScrollTrigger.create({ trigger: el, start: 'top bottom', end: 'bottom top', onToggle: (s) => el.classList.toggle('is-near', s.isActive) });

  const els = {
    ground: el.querySelector('[data-ground]'), panel: el.querySelector('[data-panel]'), box: el.querySelector('[data-box]'),
    h1: el.querySelector('[data-h1]'), ctas: el.querySelector('[data-ctas]'),
    eyebrow: el.querySelector('[data-fade="eyebrow"]'), sub: el.querySelector('[data-fade="sub"]'), proof: [...el.querySelectorAll('[data-fade="proof"]')],
    tray: el.querySelector('[data-tray]'), lbls: [...el.querySelectorAll('[data-lbl]')], lblIn: [...el.querySelectorAll('[data-lbl-in]')],
    ticks: [...el.querySelectorAll('[data-tick]')], leaders: [...el.querySelectorAll('[data-leader]')], svg: el.querySelector('[data-leaders]'),
    count: el.querySelector('[data-count]'), fill: el.querySelector('[data-fill]'), counter: el.querySelector('.tear__count'), ruler: el.querySelector('.tear__ruler'),
    card: el.querySelector('[data-card]'), cardbg: el.querySelector('[data-cardbg]'), cardin: el.querySelector('[data-cardin]'), slot: el.querySelector('[data-slot]'),
  };

  // The H1 strips copy laid-out text: build once the fonts are in (they are preloaded).
  (document.fonts?.ready || Promise.resolve()).then(() => {
    const strips = sliceLines(els.h1, { strips: 4 });
    mm.add(PHONE_MQ, () => build('phone', strips));
    mm.add(WIDE_MQ, () => build('wide', strips));
  });

  function build(mode, strips) {
    const phone = mode === 'phone';
    const G = {}; // geometry, re-measured on every refresh (resize, fonts, the svh change of a rotated phone)
    const measure = () => {
      const W = stage.clientWidth, H = stage.clientHeight;
      const gut = parseFloat(getComputedStyle(stage).paddingLeft) || 16;
      const P = rel(els.panel, stage), B = rel(els.box, stage), C = rel(els.ctas, stage);
      const u = B.w / GEOM.active.frames.O.w; // one source px in css px
      G.W = W; G.H = H; G.P = P; G.B = B; G.C = C; G.u = u;
      G.clip0 = `inset(${P.y}px ${W - P.x - P.w}px ${H - P.y - P.h}px ${P.x}px round 20px)`;
      G.boxX0 = phone ? 0 : W / 2 - (B.x + B.w / 2); // desktop: the stack moves to the stage centre during Open
      const tray = rel(els.tray, stage);
      G.trayW = tray.w; G.trayH = tray.h;
      const S = rel(els.slot, stage), K = rel(els.card, stage);
      G.cardW = K.w; G.cardH = K.h;
      // desktop: the pair rides into the card, its left edge on the text's left edge (phones never call this)
      G.ctaSlot = { x: S.x - C.x, y: S.y + S.h / 2 - (C.y + C.h / 2) };
      G.parts = layers.map((l) => ({ x: B.x + l.offsetLeft, y: B.y + l.offsetTop, w: l.offsetWidth, h: l.offsetHeight }));
      const src = PART_KEYS.map((k) => GEOM.active.parts[k]);

      if (phone) {
        // Four rows from 104 px to the tray; parts zig-zag (upper right, insole left, midsole right, outsole left)
        const inner = W - 2 * gut, top0 = 104, bottom = H - 100, pitch = (bottom - top0) / 4;
        const partCol = 0.54 * inner - 8, lblCol = 0.46 * inner;
        stage.style.setProperty('--r0', `${top0}px`); stage.style.setProperty('--pitch', `${pitch}px`);
        stage.style.setProperty('--lblw', `${lblCol}px`);
        G.ctaTray = tray.y + 32 - (C.y + C.h / 2); // the pair sits where the bar's pair sits: 32 px into the strip
        G.target = G.parts.map((p, k) => {
          const right = k % 2 === 0;
          const cx = right ? gut + inner - partCol / 2 : gut + partCol / 2;
          const cy = top0 + pitch * (k + 0.5);
          const s = Math.min(partCol / p.w, (pitch - 16) / p.h, 1.5);
          return { x: cx - (p.x + p.w / 2), y: cy - (p.y + p.h / 2), s };
        });
        // Close: the closed stack (C) sits centred above the buy card, as large as the room allows. At C the parts
        // fill the box from source y 4 to 769 (frame O), so that band is what gets centred.
        const g = GEOM.active, f = g.frames.O;
        const cTop = H - G.cardH;
        const top = (g.parts.upper.y - f.y) * u, bot = (g.parts.outsole.y + g.parts.outsole.h - g.states.C[3] - f.y) * u;
        const room = cTop - 16 - 72;
        const bs = Math.max(0.6, Math.min(1.35, room / (bot - top), (inner * 0.82) / B.w));
        const cy = B.y + B.h / 2;
        G.boxEnd = { x: W / 2 - (B.x + B.w / 2), y: 72 + room / 2 - cy - ((top + bot) / 2 - B.h / 2) * bs, s: bs };
      } else {
        // Diagonal: state E vertically (spare height shared by the three gaps), fanned sideways, stack at the centre
        const span = (G.parts[3].y + G.parts[3].h) - G.parts[0].y;
        const spare = Math.max(0, (H - 230) - span);
        const spreadH = span + spare;
        const top = Math.max(110, (H - spreadH) / 2);
        const fan = [-0.04, -0.015, 0.015, 0.04];
        G.target = G.parts.map((p, k) => ({ x: fan[k] * W, y: top + (p.y - G.parts[0].y) + (k * spare) / 3 - p.y, s: 1 }));
        // labels: vertical centre on their part; leaders from the label's text edge to the part's anchor
        const anchors = GEOM.active.anchors;
        els.lbls.forEach((lb, k) => {
          const p = G.parts[k], t = G.target[k];
          const cy = p.y + t.y + p.h / 2;
          const inEl = els.lblIn[k];
          lb.style.setProperty('--ly', `${Math.round(cy - inEl.offsetHeight / 2)}px`);
          const L = rel(lb, stage);
          const left = k % 2 === 0;
          const textW = Math.max(...[...inEl.children].filter((c) => !c.matches('[data-tick]')).map((c) => c.offsetWidth));
          const sx = left ? L.x + textW + 20 : L.x - 20;
          const sy = Math.round(cy - inEl.offsetHeight / 2) + (inEl.querySelector('.lbl__name').offsetHeight / 2);
          const [axs, ays] = anchors[PART_KEYS[k]];
          const ax = p.x + G.boxX0 + t.x + (axs - src[k].x) * u;
          const ay = p.y + t.y + (ays - src[k].y) * u;
          const ex = sx + (left ? 1 : -1) * Math.max(24, Math.abs(ax - sx) * 0.45);
          const g = els.leaders[k];
          g.querySelector('path').setAttribute('d', `M${sx.toFixed(1)} ${sy.toFixed(1)} L${ex.toFixed(1)} ${sy.toFixed(1)} L${ax.toFixed(1)} ${ay.toFixed(1)}`);
          g.querySelector('circle').setAttribute('cx', ax.toFixed(1)); g.querySelector('circle').setAttribute('cy', ay.toFixed(1));
        });
        els.svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
        G.boxEnd = { x: 0.3 * W - (B.x + B.w / 2), y: 0, s: 1 };
        // the CTA pair docks bottom-left in its cream tray (clear of the label columns), then rides into the card
        const trayY = H - 24 - 76;
        stage.style.setProperty('--tray-x', `${C.x - 12}px`); stage.style.setProperty('--tray-y', `${trayY}px`);
        stage.style.setProperty('--tray-w', `${C.w + 24}px`);
        G.ctaTray = trayY + 38 - (C.y + C.h / 2);
      }
    };
    measure();
    ScrollTrigger.addEventListener('refreshInit', measure);

    gsap.set(els.ground, { clipPath: () => G.clip0, visibility: 'visible' });
    gsap.set(els.box, { transformOrigin: '50% 50%' });

    // Counter: "0k / 04" when part k starts; written only when it changes. Layers not decoded by the Open: forceSwap.
    // In the vars (not added after the build), and on every refresh too (a refresh renders the timeline with its
    // events suppressed), so a landing mid-runway writes the counter and starts the swap on its first render.
    let shown = '';
    const tick = (anim) => {
      if (!anim?.duration()) return; // not built yet
      const p = anim.progress();
      if (p > 0.02) forceSwap();
      const k = Math.max(0, Math.min(3, Math.floor((p - LIFT0) / 0.1)));
      const v = `0${k + 1}`;
      if (v !== shown) { shown = v; els.count.textContent = v; }
    };
    const tl = gsap.timeline({
      defaults: { ease: 'none', immediateRender: false },
      onUpdate() { tick(this); },
      scrollTrigger: {
        trigger: el, start: 'top top', end: 'bottom bottom', scrub: phone ? 0.4 : 0.5, invalidateOnRefresh: true,
        onRefresh: (self) => tick(self.animation),
      },
    });
    tlNow = tl;

    /* .00–.16 Open */
    tl.fromTo(els.ground, { clipPath: () => G.clip0 }, { clipPath: 'inset(0px 0px 0px 0px round 0px)', duration: 0.16, ease: 'power1.inOut' }, 0);
    // The eyebrow is gone (.00–.03) before strip 0 slides up through it; the proof line and the hint are gone by .04,
    // before the CTA pair travels down over them (390 × 664, 360 × 640); the sub leaves by .10.
    tl.fromTo(els.eyebrow, { y: 0, autoAlpha: 1 }, { y: -12, autoAlpha: 0, duration: 0.03, ease: 'power1.in' }, 0);
    tl.fromTo(els.proof, { y: 0, autoAlpha: 1 }, { y: 12, autoAlpha: 0, duration: 0.04, ease: 'power1.in' }, 0);
    strips.forEach((s, i) => tl.fromTo(s, { yPercent: 0, x: 0, autoAlpha: 1 }, { yPercent: -140, x: (i % 2 ? -1 : 1) * (phone ? 6 : 8), autoAlpha: 0, duration: 0.08, ease: 'power2.in' }, 0.03 + i * 0.02));
    tl.fromTo(els.sub, { y: 0, autoAlpha: 1 }, { y: -24, autoAlpha: 0, duration: 0.1, ease: 'power2.in' }, 0);
    if (!phone) tl.fromTo(els.box, { x: 0 }, { x: () => G.boxX0, duration: 0.16, ease: 'power2.inOut' }, 0);
    tl.fromTo(els.ctas, { y: 0 }, { y: () => G.ctaTray, duration: 0.16, ease: 'power2.inOut' }, 0);
    tl.fromTo(els.tray, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.1 }, 0.06);
    tl.fromTo([els.counter, els.ruler], { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.04 }, 0.12);

    /* .14–.62 Lift: part k from C to its place; its label lands once it has stopped */
    layers.forEach((l, k) => {
      const t0 = 0.14 + 0.1 * k;
      tl.fromTo(l, { x: 0, y: () => -GEOM.active.states.C[k] * G.u, scale: 1 },
        { x: () => G.target[k].x, y: () => G.target[k].y, scale: () => G.target[k].s, duration: 0.18, ease: 'power3.out' }, t0);
      tl.fromTo(els.lblIn[k], { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.06, ease: 'power2.out' }, t0 + 0.12);
      if (phone) tl.fromTo(els.ticks[k], { scaleX: 0 }, { scaleX: 1, duration: 0.05 }, t0 + 0.12);
      else {
        tl.fromTo(els.leaders[k].querySelector('path'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.05 }, t0 + 0.12);
        tl.fromTo(els.leaders[k].querySelector('circle'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.02 }, t0 + 0.15);
      }
      tl.fromTo(els.fill, { scaleY: k / 4 }, { scaleY: (k + 1) / 4, duration: 0.04 }, t0);
    });
    const shadow = stack.querySelector('.stack__shadow');
    if (shadow) tl.fromTo(shadow, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.06 }, 0.44);

    /* .62–.80 Dwell: nothing moves */

    /* .80–1.00 Close: labels go, parts return to C from the bottom up, the tray grows into the buy card */
    tl.fromTo([...els.lblIn, els.counter, els.ruler], { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.04 }, 0.8);
    tl.fromTo(phone ? els.ticks : els.leaders, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.04 }, 0.8);
    [3, 2, 1, 0].forEach((k, i) => {
      tl.fromTo(layers[k], { x: () => G.target[k].x, y: () => G.target[k].y, scale: () => G.target[k].s },
        { x: 0, y: () => -GEOM.active.states.C[k] * G.u, scale: 1, duration: 0.08, ease: 'power2.inOut' }, 0.82 + Math.min(i, 2) * 0.02);
    });
    if (shadow) tl.fromTo(shadow, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.06 }, 0.88);
    tl.fromTo(els.box, { x: () => G.boxX0, y: 0, scale: 1 }, { x: () => G.boxEnd.x, y: () => G.boxEnd.y, scale: () => G.boxEnd.s, duration: 0.12, ease: 'power2.inOut' }, 0.84);
    if (phone) {
      // the cream card grows up out of the tray around the docked pair; the pair itself never moves
      tl.fromTo(els.cardbg, { autoAlpha: 0, scaleX: () => G.trayW / G.cardW, scaleY: () => G.trayH / G.cardH },
        { autoAlpha: 1, scaleX: 1, scaleY: 1, duration: 0.12, ease: 'power2.inOut' }, 0.88);
      tl.fromTo(els.tray, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.04 }, 0.9);
    } else {
      // no card ground: the tray dissolves as the pair rides up onto the sage, under the text's left edge
      tl.fromTo(els.tray, { x: 0, y: 0 }, { x: () => G.ctaSlot.x, y: () => G.ctaSlot.y - G.ctaTray, duration: 0.12, ease: 'power2.inOut' }, 0.88);
      tl.fromTo(els.tray, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.06 }, 0.88);
      tl.fromTo(els.ctas, { x: 0, y: () => G.ctaTray }, { x: () => G.ctaSlot.x, y: () => G.ctaSlot.y, duration: 0.12, ease: 'power2.inOut' }, 0.88);
    }
    tl.fromTo(els.cardin, { y: 12, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.08, ease: 'power2.out' }, 0.92);
    tl.set({}, {}, 1);
    // The tweens exist only now: if the swap already happened, or the trigger rendered while the timeline was still
    // empty, render the current playhead again so every part the scrub has passed takes its place.
    if (swapped) rerender();

    return () => {
      if (tlNow === tl) tlNow = null;
      ScrollTrigger.removeEventListener('refreshInit', measure);
      stage.style.removeProperty('--r0'); stage.style.removeProperty('--pitch');
      els.lbls.forEach((lb) => lb.style.removeProperty('--ly'));
    };
  }
}
