// Platform port: MEDIA_BACKGROUND_WITH_CTA → custom component (scroll stage + layers; server-rendered <img>).
// Shopify-style equivalent: sections/hero-unfold.liquid (image, heading, 2 CTAs, 5 label-panel blocks).
// Hero V2: The Unfold (DESIGN-DIRECTION §4.1; V2-PLAN §5 Home, §6; W3 r1). Frame 0: the category eyebrow, H1 "Food
// meets democracy." (content/home.md) at 128 / 60 px, the mono line, "7 Critical Lab Tests" + the stamp component, Order
// Now with the listed price (products.json) and Check test reports, one scroll cue; the 1 kg cocoa whey pouch (cut-out
// of products/whey-protein-2-1.webp, the LCP) at 820 px / 100 vw on a whey-blue panel. Scrolling pushes into the pouch,
// floods it, lifts the printed label (③), and hands it over to five live label panels (④), each a pastel tile with the
// facts that part of the label carries at readable size (01 the printed percentages, 02 the "No …" line, 03 the 7
// tests + PASSED stamp, 04 the vote count, 05 "Nothing to hide."). The tiles then fly into the sticky 01–05 chapter
// index while the pouch comes home with its CTAs (the landed frame); the trust strip and the products rise over it. Phones: the same beats over a 110 svh runway
// (5 stacked bands held for 36 % of it; W3 r2). No-JS / reduced motion: the stage is a normal block
// and ④ is a 5-tile grid linking to the chapters.
import { brand, wheyInside, reportsHref, votes, tests, made } from '../../lib/brand.js';
import { cutout, linkAttrs, escapeHtml, formatPrice, HERO_LABEL_RECT, HERO_LABEL_HD, getProduct } from '../../lib/data.js';
import { stamp } from '../../lib/components/stamp.js';
import { CHAPTERS, srcMark } from '../../lib/chapter.js';
import { ScrollTrigger, afterLCP, prefersReduced } from '../../lib/motion.js';
import { pressStamps } from '../../lib/components/stamp.js';
import { unfold } from '../../lib/moments.js';

// W3 r2 (speed): phones pick the 828 w file at up to 3x (the pouch is 100 vw; 828 w = 2.1x at 390 px, and the push-in
// hands over to the HD label crop), never the 1200 w; desktop unchanged (820 px → 828 / 1600 w at 1x / 2x).
export const SIZES = '(max-width: 767px) 70vw, min(820px, 57vw)';
// The five label panels (chapter order). fig: the panel's key figure at display size; note: its label; ph: one extra
// mono line on phones; more: the desktop detail. Every string is a brand line from lib/brand.js (sources there).
const tests7 = brand.lines.sevenPassed.text.replace(/\s*PASSED$/, '');
const mk = (src) => srcMark(src, { plain: true }); // decorative copy (aria-hidden in live mode): plain marks
const PANELS = [
  { tile: '#fff', fig: `${wheyInside.rows[0].pct}${mk(wheyInside.pctSource)}`, note: wheyInside.rows[0].name,
    ph: wheyInside.rows.slice(1).map((r) => `${r.pct} ${r.name}`).join(' · '),
    more: `<span class="lpanel__rows">${wheyInside.rows.slice(1).map((r) => `<span class="lpanel__row"><b class="lpanel__pv">${escapeHtml(r.pct)}${mk(wheyInside.pctSource)}</b><span>${escapeHtml(r.name)}</span></span>`).join('')}</span>` },
  { tile: 'var(--isolate)', cls: 'not', fig: 'No', note: wheyInside.notInside.replace(/^No /, ''),
    more: `<span class="lpanel__strikes">${wheyInside.notItems.map((t) => `<s>${escapeHtml(t)}</s>`).join('')}</span>` },
  { tile: 'var(--paper)', fig: '7', note: `${escapeHtml(tests7.replace(/^7\s*/, ''))} ${stamp({ small: true, press: false })}`, raw: true,
    more: `<span class="lpanel__tests">${tests.map((t) => `<span>${escapeHtml(t.name)}</span>`).join('')}</span>` },
  { tile: 'var(--plant)', fig: `${votes.total.value}${mk(votes.total.source)}`, note: votes.total.text,
    more: `<span class="lpanel__line">${escapeHtml(brand.lines.builtByVotes.text)}${mk(brand.lines.builtByVotes.source)}</span>` },
  // 05 Made: ch-05's own line (made.nothingToHide, brand/home-image-17), not a repeat of 03's tested line (W3 r2).
  { tile: 'var(--yeast)', cls: 'strip', note: made.nothingToHide.text },
];
const panel = (q, i) => `<a class="lpanel${q.cls ? ` lpanel--${q.cls}` : ''}" href="#${CHAPTERS[i].id}" data-unfold-panel style="--tile:${q.tile}">
        <span class="lpanel__box" data-unfold-box aria-hidden="true"></span>
        <span class="lpanel__c" data-unfold-content>
          <span class="lpanel__k">${escapeHtml(CHAPTERS[i].label)}</span><span class="lpanel__n t-num">${CHAPTERS[i].n}</span>
          <span class="lpanel__fig">${q.fig ? `<span class="lpanel__fv t-num">${q.fig}</span>` : ''}<span class="lpanel__fl">${q.raw ? q.note : escapeHtml(q.note)}</span></span>
          ${q.ph ? `<span class="lpanel__ph">${escapeHtml(q.ph)}</span>` : ''}
          ${q.more ? `<span class="lpanel__more">${q.more}</span>` : ''}
        </span>
      </a>`;

export function render() {
  const pouch = cutout('hero');
  const p = getProduct('whey-protein-2');
  const alt = `${p?.title || '24g Whey Protein Concentrate | 1Kg Pack | Cocoa'}, front of pack with its full label and a scoop of cocoa powder`;
  const L = HERO_LABEL_RECT;
  const tests = brand.lines.sevenPassed.text.replace(/\s*PASSED$/, '');
  return `
<section class="hero" data-unfold aria-labelledby="hero-h" style="--lx:${L.x}%;--ly:${L.y}%;--lw:${L.w}%;--lh:${L.h}%">
  <div class="hero__stage" data-unfold-stage>
    <div class="hero__panel" aria-hidden="true"><i class="hero__shelf"></i></div>
    <div class="hero__flood" data-unfold-flood aria-hidden="true"></div>
    <div class="hero__copy" data-unfold-copy>
      <p class="hero__kicker t-eyebrow">Protein powders · whey, plant, yeast · ${escapeHtml(brand.byline)}</p>
      <h1 class="hero__h t-display" id="hero-h"><span class="line">Food meets</span> <span class="line">democracy.</span></h1>
      <p class="hero__line t-mono">${escapeHtml(brand.lines.everyBatch.text)}</p>
    </div>
    <div class="hero__pack">
      <img class="hero__pouch" data-unfold-pouch src="${pouch.src}" srcset="${pouch.srcset}" sizes="${SIZES}" width="${pouch.width}" height="${pouch.height}" alt="${escapeHtml(alt)}" fetchpriority="high" loading="eager" decoding="async">
      <div class="hero__raster" data-unfold-raster aria-hidden="true"><img src="${pouch.src}" srcset="${pouch.srcset}" sizes="${SIZES}" width="${pouch.width}" height="${pouch.height}" alt="" decoding="async"></div>
    </div>
    <div class="hero__act" data-hero-ctas>
      <p class="hero__proof t-mono"><span>${escapeHtml(tests)}</span> ${stamp()}<span class="visually-hidden">PASSED</span></p>
      <div class="hero__ctas">
        <a class="btn btn--solid" ${linkAttrs('/product/whey-protein-2')} data-track="home_hero_order">Order Now<span class="hero__price"> · ${formatPrice(p?.price_min || 3899)}</span><span class="visually-hidden"> (24g Whey Protein Concentrate, 1 kg, Cocoa)</span></a>
        <a class="btn btn--ghost" href="${escapeHtml(reportsHref)}" target="_blank" rel="noopener" data-track="home_hero_reports">Check test reports<span class="visually-hidden"> (opens the live site)</span></a>
      </div>
    </div>
    <p class="hero__cue t-mono" data-unfold-cue aria-hidden="true">Scroll to read the label <span>↓</span></p>
    <div class="hero__label" data-unfold-label>
      <p class="hero__label-h t-eyebrow">The front label, as text</p>
      ${PANELS.map(panel).join('')}
    </div>
  </div>
</section>`;
}

export function mount(el) {
  const html = document.documentElement;
  pressStamps(el);
  if (prefersReduced() || !('IntersectionObserver' in window)) { unfold(el); return; } // static end state, Label world
  html.classList.add('unfold-on');
  const panels = [...el.querySelectorAll('[data-unfold-panel]')];
  const gut = (sw) => Math.min(56, Math.max(16, sw * 0.04)); // = --gutter
  // The pouch comes back: desktop 0.8 x its frame-0 size, 40 % in view at the right edge beside the panels; phones
  // full size, 42 % in view at the bottom-right corner for the landed frame.
  const park = (G, phone) => {
    const b = G.box;
    if (phone) return { s: 1, left: G.sw - 0.42 * b.w, top: G.sh - 0.6 * b.h };
    const s = 0.8;
    return { s, left: G.sw - 0.4 * b.w * s, top: (G.sh - b.h * s) / 2 + 24 };
  };
  // Unfolded layout, in chapter order and tiled: 5 bands on phones; on desktop the label's own 3 + 2 grid (01 | 02 /
  // 03 | 04 / 05 strip) left of the parked pouch, between the index strip and the bottom.
  const layout = (G, phone) => {
    const g = gut(G.sw), top = G.dockBottom + (phone ? 12 : 28), bottom = G.sh - (phone ? 20 : 40);
    if (phone) {
      const gap = 8, h = (bottom - top - 4 * gap) / 5;
      return [0, 1, 2, 3, 4].map((i) => ({ l: g, t: top + i * (h + gap), w: G.sw - 2 * g, h }));
    }
    const P = park(G, false), right = Math.min(G.sw - g, P.left - 24), gap = 20;
    const W = right - g, H = bottom - top - 2 * gap, xl = (W - gap) * 0.46, xr = W - gap - xl, x2 = g + xl + gap;
    return [
      { l: g, t: top, w: xl, h: H * 0.46 }, { l: x2, t: top, w: xr, h: H * 0.4 },
      { l: g, t: top + H * 0.46 + gap, w: xl, h: H * 0.4 }, { l: x2, t: top + H * 0.4 + gap, w: xr, h: H * 0.46 },
      { l: g, t: top + H * 0.86 + 2 * gap, w: W, h: H * 0.14 },
    ];
  };
  // Runway of the timeline (the section CSS: 110 svh phones / 100 svh desktop). Phones: the page after the hero overlaps
  // the stage's last screen and starts rising at ~0.68 of this runway; desktop: it starts on the pouch's shelf line.
  // Landed frame: the pouch back on its frame-0 spot (desktop) / centred under the docked index (phones), with the
  // proof line and both CTAs back under it: "read the label, now order". Phones: the page rises over it.
  const land = (G, phone) => (phone ? { s: 1, left: (G.sw - G.box.w) / 2, top: G.dockBottom + 8 } : { s: 1, left: G.box.l, top: G.box.t });
  const runway = () => innerHeight * (matchMedia("(max-width: 767px)").matches ? 1.1 : 1);
  afterLCP(() => {
    const st = unfold(el, { labelRect: HERO_LABEL_RECT, docks: '.cindex [data-unfold-dock]', layout, park, land, runway,
      hd: HERO_LABEL_HD ? { src: HERO_LABEL_HD.src(), width: HERO_LABEL_HD.width } : null, scale: { phone: 2.2, desktop: 2 } });
    if (!st) { html.classList.remove('unfold-on'); return; }
    // The live label is an overlay of the chapter index: keep it out of the tab order and the AT tree.
    el.querySelector('[data-unfold-label]').setAttribute('aria-hidden', 'true');
    panels.forEach((p) => p.setAttribute('tabindex', '-1'));
    const act = el.querySelector('[data-hero-ctas]'), pouch = el.querySelector('[data-unfold-pouch]');
    const phone = matchMedia('(max-width: 767px)').matches;
    // Phones: the act returns right under the landed pouch (index bottom + 8 + pouch height + 12).
    const actY = () => {
      if (!phone) return 0;
      const bar = document.querySelector('.cindex__bar');
      return (bar ? bar.offsetHeight : 48) + 8 + pouch.offsetHeight + 12 - act.offsetTop;
    };
    const T = st.T;
    st.animation.to(act, { y: 40, autoAlpha: 0, duration: T(0.08) }, 0);
    st.animation.fromTo(act, { y: () => actY() + 32, autoAlpha: 0 }, { y: actY, autoAlpha: 1, duration: T(0.82) - T(0.74), ease: 'power2.out', immediateRender: false }, T(0.74));
    ScrollTrigger.refresh();
  });
}
