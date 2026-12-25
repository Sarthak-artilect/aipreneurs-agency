// Port: src/components/LearnHype.astro + <script> importing mount().
// Home 02 LEARN · The Hype Filter (DESIGN-DIRECTION §4.3, §5 home row 6, STORYBOARD home 6). Sky tint. The words
// from Rohit's "Never use" list (tone-of-voice.md §5) float round the turning-point paragraph [needs Rohit's OK];
// scroll strikes each one through (his left brow rises on every strike), they fall away, and the TAPS principles
// (✅ FACTS.md row 8, pages__facts.md + pages__manifesto.md) ink in as the closing line, credited to the school with a
// link to its manifesto (fact-check r0 M2): they are the school's rules, not a claim about this site.
// a11y: the words are <del> in a list introduced by "Words you will not read here:", so hype is never read as a claim.
// Desktop: stickyScene 1.6 screens, scrub. Phone: in-flow column; each strike is scrubbed by its own word's position;
// the host bust is sticky (<= 28 svh) and plays the brow beat; the closing line inks in view.
import { brand, hypeWords, principles, manifesto } from '../../lib/brand.js';
import { rigSVG, rigLayers, PIVOTS } from '../../lib/rig.js';
import { gsap, mm, stickyScene, playInView, prefersReduced, STROKE_HIDDEN } from '../../lib/motion.js';
import './section.css';

export const id = 'learn-hype';

/** Seeded RNG (mulberry32): the same layout and tilts on every load, so nothing shifts (no CLS). */
function rng(seed) { return () => { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
// Desktop slots (left %, top %), spread across the whole stage and clear of title, story, closing line and bust.
const SLOTS = [[8, 13], [71, 9], [9, 49], [75, 31], [69, 71]];
const STRIKES = ['M2 12 C20 7 38 15 58 10 S88 12 98 7', 'M2 9 C22 14 44 6 64 11 S90 9 98 13', 'M2 13 C26 8 48 13 70 8 S92 12 98 9', 'M2 8 C18 13 40 10 62 13 S86 7 98 11', 'M2 11 C24 6 46 14 66 9 S90 13 98 8'];

export function render() {
  const r = rng(20261106);
  const words = hypeWords.map((w, i) => {
    const [x, y] = SLOTS[i];
    const style = `--x:${(x + (r() - 0.5) * 4).toFixed(1)}%;--y:${(y + (r() - 0.5) * 4).toFixed(1)}%;--r:${((r() - 0.5) * 8).toFixed(1)}deg`;
    return `<li class="hw" style="${style}" data-speed="${(0.3 + r() * 0.5).toFixed(2)}"><del>${w}</del><svg class="hw__strike" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path pathLength="1" d="${STRIKES[i]}"/></svg></li>`;
  }).join('');
  const close = principles.join(' ');
  return `<section class="learn scene" id="learn" data-tint="--t-learn" data-chapter="02" style="--scene-desktop:1.6;--scene-phone:0" aria-labelledby="learn-title">
  <div class="scene__stage learn__stage">
    <div class="learn__head">
      <p class="spec learn__kicker"><span>02</span> Learn</p>
      <h2 id="learn-title" class="learn__title">The AI turning point.</h2>
    </div>
    <div class="learn__host" aria-hidden="true">${rigSVG({ id: 'rk-learn', view: 'bust', mouth: 'closed', decorative: true })}</div>
    <p class="learn__story">${brand.story}</p>
    <p class="visually-hidden" id="hype-intro">Words you will not read here:</p>
    <ul class="learn__words" role="list" aria-labelledby="hype-intro">${words}</ul>
    <div class="learn__rules">
      <p class="spec learn__credit">The AiPreneurs School's rules:</p>
      <p class="learn__close inkable"><span class="inkable__pencil">${close}</span><span class="inkable__ink" aria-hidden="true">${close}</span></p>
      <a class="learn__src" href="${manifesto.url}" target="_blank" rel="noopener">Read the manifesto<span class="visually-hidden"> (opens in a new tab)</span> <span aria-hidden="true">↗</span></a>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  const svg = el.querySelector('.learn__host svg');
  const L = rigLayers(svg);
  const words = [...el.querySelectorAll('.hw')];
  const strikes = words.map((w) => w.querySelector('path'));
  const close = el.querySelector('.learn__close');
  const closeInk = close.querySelector('.inkable__ink') || close; // --ink-p only on its reader
  if (prefersReduced()) { gsap.set(L.browL, { rotation: -8, y: -3, svgOrigin: PIVOTS.browL }); return; }
  // Skeptic brow: up 300 ms, holds, down after 600 ms (time-based beat). ONE timeline, restarted by every strike.
  const browTl = gsap.timeline({ paused: true })
    .fromTo(L.browL, { rotation: 0, y: 0 }, { rotation: -8, y: -3, svgOrigin: PIVOTS.browL, duration: 0.3, ease: 'expo.out' })
    .to(L.browL, { rotation: 0, y: 0, svgOrigin: PIVOTS.browL, duration: 0.4, ease: 'power4.in' }, 0.9);
  const brow = () => browTl.timeScale(1).restart();

  // Desktop: one sticky scene.
  stickyScene(el, {
    length: { desktop: 1.6, phone: 0 },
    beats: words.map((_, i) => ({ at: 0.25 + i * 0.12, play: brow })),
  }, (tl, { phone }) => {
    if (phone) return; // the phone builds its own per-word triggers below
    words.forEach((w, i) => {
      tl.fromTo(w, { y: 120 * +w.dataset.speed, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.15 }, 0);
      tl.fromTo(strikes[i], { strokeDashoffset: STROKE_HIDDEN }, { strokeDashoffset: 0, duration: 0.1 }, 0.15 + i * 0.12);
    });
    tl.to(words, { y: 40, autoAlpha: 0, duration: 0.12, ease: 'power4.in', stagger: 0.01 }, 0.78)
      .fromTo(closeInk, { '--ink-p': 0 }, { '--ink-p': 1, duration: 0.15 }, 0.85);
  });

  // Phone: each strike is scrubbed by its own word; the brow beat fires as the strike completes.
  mm.add('(max-width: 767.98px)', () => {
    const raw = new URLSearchParams(location.search).get('scrub') === 'raw';
    const sts = words.map((w, i) => {
      let done = false;
      const tw = gsap.fromTo(strikes[i], { strokeDashoffset: STROKE_HIDDEN }, {
        strokeDashoffset: 0, ease: 'none',
        scrollTrigger: { trigger: w, start: 'top 75%', end: 'top 45%', scrub: raw ? true : 0.3,
          onUpdate: (s) => { if (!done && s.progress > 0.95) { done = true; brow(); } else if (s.progress < 0.5) done = false; } },
      });
      return tw;
    });
    const off = playInView(close, () => gsap.timeline().fromTo(closeInk, { '--ink-p': 0 }, { '--ink-p': 1, duration: 0.9, ease: 'expo.out' }), { threshold: 0.6, tapToReplay: false });
    return () => { sts.forEach((t) => { t.scrollTrigger?.kill(); t.kill(); }); off(); };
  });
}
