// Shopify port: sections/product-notes.liquid (metafields custom.notes_top / notes_heart / notes_base, custom.wear;
// piece select setting → cut-out image + zone settings crown/body/base). Same section for all four PDPs.
// Signature moment "Rank by Rank" (DESIGN-DIRECTION §4.5): on the --orion-deep square the Orion piece stands still,
// pinned with its three ranks beside it (one sticky stage, ~220svh of scroll). A band of light scans it crown → body →
// base, ridden by a full-width 1 px scan line (--orion-lit, soft glow) on the same progress. As the line reaches each
// rank's tick, that part of the glass brightens behind it (masked overlay), the rank's hairline draws from the scan
// point on the glass to its text and its notes light to --orion-lit, then settle back to ink when the next rank lights.
// Rest state (armed): ranks at .72, tier names and squares at full --orion-lit, ticks at .6, so all three anchors
// read from the first frame. Ends on the wear sentence.
// The zones are a design device (where the light is), not brand copy: no part names are printed.
// Facts (content/products__orion.md, verbatim): TOP NOTES "Lavender, Lemon", HEART NOTES "Geranium, Rose, Cherry",
// BASE NOTES "Patchouli, Sandalwood, Musk"; wear sentence from FAQ 1. Rank titles are the page's own
// (TOP / HEART / BASE NOTES); the image tier names (The Entry / The Core / The Foundation) wait for the client
// (pitch note, client question 10).
// Technique: existing scrub() (GSAP ScrollTrigger); the band sits in a layer masked by the cut-out itself (one request),
// so light only touches the glass. CSS default = all ranks lit; JS adds .rank-armed to dim them (no JS = readable).
// Reduced motion / low power: never armed, band hidden, all lit, sentence static.
import './section.css';
import { escapeHtml, pitchNote } from '../../lib/data.js';
import { PIECES, cutoutAttrs } from '../../lib/pieces.js';
import { gsap, scrub, isDesktop, wordRise, motionAllowed } from '../../lib/motion.js';

/** Zone marks per piece, % of the cut-out height (measured on cutouts/orion.webp). `zone` = the soft-edged band of
 *  glass that brightens with each rank; `tick` = where each rank's hairline meets the bottle (and where the rank sits). */
const ZONES = { orion: { crown: 12, body: 45, base: 76, end: 92, tick: [24, 57, 87], zone: [[0, 40], [36, 78], [74, 100]] } };
const RANKS = [
  { key: 'top', title: 'TOP NOTES', n: 8 },
  { key: 'heart', title: 'HEART NOTES', n: 5 },
  { key: 'base', title: 'BASE NOTES', n: 2 },
];
const REST = 0.72; // armed rank opacity: legible before the light reaches it (tier names stay at full --orion-lit)
const SETTLE = 0.88; // a rank the light has passed

const zoneMask = ([a, b]) => {
  const g = `linear-gradient(to bottom, transparent ${Math.max(0, a - 4)}%, #000 ${a + 3}%, #000 ${b - 3}%, transparent ${Math.min(100, b + 4)}%)`;
  return `-webkit-mask-image:${g};mask-image:${g}`;
};

export function render({ piece = 'orion' } = {}) {
  const p = PIECES[piece];
  const z = ZONES[piece] || ZONES.orion;
  // 480w / 720w re-exports (scripts/cutouts.mjs); the light mask uses the 720w file, the same URL as the img src.
  const cut = cutoutAttrs(piece, '(min-width: 1024px) 33vh, (min-width: 600px) 30vh, 28vh');
  return `<section class="rbr" id="notes" data-square="deep" data-piece="${piece}" aria-labelledby="rbr-title">
  <div class="container rbr__wrap">
    <header class="rbr__head">
      <p class="t-label rbr__eyebrow"><span class="board-label">${p.name.toLowerCase()}</span> Notes, top to base${pitchNote('tiers')}</p>
      <h2 class="t-h2 rbr__title" id="rbr-title">Rank by rank.</h2>
    </header>
    <div class="rbr__track">
      <div class="rbr__stage">
        <span class="rbr__scanbox" aria-hidden="true"><span class="rbr__scan"><i></i></span></span>
        <div class="rbr__bottle">
          <span class="rbr__glass">
            <img class="rbr__img" ${cut.attrs} alt="${escapeHtml(p.title)} bottle, shaped like a chess king" loading="lazy" decoding="async">
            ${z.zone.map((zz, i) => `<img class="rbr__zone" data-zone="${i}" ${cut.attrs} alt="" aria-hidden="true" loading="lazy" decoding="async" style="${zoneMask(zz)}">`).join('')}
            <span class="rbr__light" aria-hidden="true" style="-webkit-mask-image:url('${cut.mask}');mask-image:url('${cut.mask}')"><span class="rbr__band"></span></span>
            <span class="rbr__halo" aria-hidden="true"></span>
            <span class="rbr__floor" aria-hidden="true"></span>
          </span>
          ${RANKS.map((r, i) => `<span class="rbr__tick" data-tick="${r.key}" style="--y:${z.tick[i]}%" aria-hidden="true"><b></b><i></i></span>`).join('')}
        </div>
        <ol class="rbr__ranks" role="list">
          ${RANKS.map((r, i) => `<li class="rbr__rank" data-rank="${r.key}" style="--y:${z.tick[i]}%">
            <span class="rbr__line" aria-hidden="true"></span>
            <p class="rbr__tier"><span class="board-label rbr__sq" aria-hidden="true">${['a', 'b', 'c'][i]}${r.n}</span>${r.title}</p>
            <p class="rbr__notes">${p.notes[r.key].split(', ').map((n, j, all) => `<span>${escapeHtml(n)}${j < all.length - 1 ? '<span class="rbr__comma">,</span>' : ''}</span>`).join(' ')}</p>
          </li>`).join('')}
        </ol>
      </div>
    </div>
    <p class="rbr__wear" data-wear>${escapeHtml(p.wear)}</p>
  </div>
</section>`;
}

/** Progress (0–1 within a tween) at which an eased tween from a to b first reaches y (bisection on the ease). */
function reach(ease, a, b, y) {
  let lo = 0, hi = 1;
  for (let k = 0; k < 24; k++) {
    const m = (lo + hi) / 2;
    if (a + (b - a) * ease(m) < y) lo = m; else hi = m;
  }
  return (lo + hi) / 2;
}

export function mount(el) {
  const wear = el.querySelector('[data-wear]');
  if (!motionAllowed()) return;
  wordRise(wear, { stagger: 0.03, start: 'top 80%' });

  const band = el.querySelector('.rbr__band');
  const halo = el.querySelector('.rbr__halo');
  const scan = el.querySelector('.rbr__scan');
  const ranks = [...el.querySelectorAll('.rbr__rank')];
  const ticks = [...el.querySelectorAll('.rbr__tick')];
  const draws = ticks.map((t) => t.querySelector('b'));
  const zones = [...el.querySelectorAll('.rbr__zone')];
  const lines = ranks.map((r) => r.querySelector('.rbr__line'));
  const z = ZONES[el.dataset.piece] || ZONES.orion;
  // Band + halo span the glass; their bright centre sits at 11 % of their own height, so yPercent = pos - 11.
  // The scan line's box spans the same height as the glass, so its yPercent IS the position.
  const at = (pct) => pct - 11;
  const E = 'power3.inOut';
  const ease = gsap.parseEase(E);
  // The light's path (§4.5 table): [from %, to %, start, duration] per leg, crown → collar + body → base.
  const legs = [[z.crown, 38, 0.02, 0.31], [38, 72, 0.33, 0.33], [72, z.end, 0.66, 0.24]];
  const move = (t, [a, b, t0, d]) => t
    .fromTo([band, halo], { yPercent: at(a) }, { yPercent: at(b), duration: d, ease: E, immediateRender: false }, t0)
    .fromTo(scan, { yPercent: a }, { yPercent: b, duration: d, ease: E, immediateRender: false }, t0);
  // When the line crosses each tick (inverting the leg's ease), so every rank lights exactly as the line reaches it.
  const when = z.tick.map((y) => {
    const leg = legs.find(([a, b]) => y >= a && y <= b) || legs[legs.length - 1];
    return leg[2] + leg[3] * reach(ease, leg[0], leg[1], Math.min(y, leg[1]));
  });

  // One request for glass and light: the light layer stays display:none until the cut-out has loaded, then its mask
  // is pointed at the file the <img> srcset actually chose (the inline 720w URL is the fallback, e.g. for 3x phones).
  const im = el.querySelector('.rbr__img');
  const lightEl = el.querySelector('.rbr__light');
  const ready = () => {
    const u = `url("${im.currentSrc || im.src}")`;
    lightEl.style.webkitMaskImage = u;
    lightEl.style.maskImage = u;
    lightEl.classList.add('is-ready');
  };
  if (im.complete && im.naturalWidth) ready(); else im.addEventListener('load', ready, { once: true });

  el.classList.add('rank-armed');
  const track = el.querySelector('.rbr__track');
  const D = 0.07; // light-up length: hairline draws scan point → text, notes light, zone brightens
  const lightRank = (t, i) => {
    const t0 = when[i];
    t.fromTo(zones[i], { opacity: 0 }, { opacity: 1, duration: D * 1.6, ease: E }, t0 - D * 1.2)
      .fromTo(ticks[i], { opacity: 0.6 }, { opacity: 1, duration: D * 0.6, ease: 'none' }, t0)
      .fromTo(draws[i], { scaleX: 0 }, { scaleX: 1, duration: D * 0.6, ease: 'power2.out' }, t0)
      .fromTo(lines[i], { scaleX: 0 }, { scaleX: 1, duration: D * 0.4, ease: 'power2.out' }, t0 + D * 0.55)
      .fromTo(ranks[i], { opacity: REST, '--lit': 0 }, { opacity: 1, '--lit': 1, duration: D, ease: 'power2.out' }, t0 + D * 0.5);
    if (i > 0) { // the previous rank settles: notes back to ink, still near full, its hairline stays drawn
      t.to(ranks[i - 1], { opacity: SETTLE, '--lit': 0, duration: D * 1.4, ease: E }, t0)
        .to(zones[i - 1], { opacity: 0, duration: D * 1.4, ease: E }, t0 - D * 0.6);
    }
  };
  const tl = scrub(track, { start: 'top 30%', end: 'bottom 95%', scrub: isDesktop() ? 0.6 : 0.35 }, (t) => {
    t.fromTo([band, halo, scan], { opacity: 0 }, { opacity: 1, duration: 0.04, ease: 'none' }, 0);
    legs.forEach((leg) => move(t, leg));
    RANKS.forEach((_, i) => lightRank(t, i));
    // .90 → 1: the light fades; every rank at full, the last one settles, the glass back to rest.
    t.to([band, halo, scan], { opacity: 0, duration: 0.08, ease: 'expo.out' }, 0.91)
      .to(zones[2], { opacity: 0, duration: 0.08, ease: 'expo.out' }, 0.92)
      .to(ranks, { opacity: 1, '--lit': 0, duration: 0.08, ease: 'expo.out' }, 0.92);
  });
  if (!tl) { el.classList.remove('rank-armed'); return; }
  gsap.set([band, halo], { yPercent: at(z.crown) });
  gsap.set(scan, { yPercent: z.crown });
}
