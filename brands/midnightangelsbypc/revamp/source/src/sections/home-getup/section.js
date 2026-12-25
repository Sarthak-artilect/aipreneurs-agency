// Shopify port: sections/hero-get-up.liquid (blocks: set × 3 = product + flat-lay image + worn image + chest-print x/y;
// settings: heading, proof line, primary link, secondary link). Home §1 "The Get-Up" (DESIGN-DIRECTION §4.1; CRO H1, H4, H6).
// The buying path never waits: H1, proof line, CTA and the price chip are in this render() at full opacity and at their
// final position. Only things INSIDE the fixed-size stage move (transform, clip-path, opacity, font axes), so no motion
// changes the height of anything in the first phone screen (CRO-SPEC §5).
// Layers (scrubbed together, reversible): the flat-lay straightens and lifts · SLEEP morphs to SLAY · a round window opens
// from the chest print onto the same set worn in daylight · the cream card fills its box · at 55 % the page flips to Slay.
// PM pass 2026-11-26: no pin on any width (desktop used to pin for 120 vh). Phone and desktop (MOBILE-PARITY §1): no pin, the same timeline scrubbed while the
// stage itself crosses the screen (top 12 % → bottom 35 %, follow 0.4 s), and played once by itself per session after
// the opening settles (1.1 s), so the worn photo, SLAY and the window are seen before the stage leaves; scroll and tap
// take over from there. Tap/click on the stage plays it to the other end (1.1 s). Dots switch between three real sets.
// Blend gotcha: the flat-lay's white is removed with mix-blend-mode: multiply against .getup__bg. Both sit in .getup__sheet,
// whose clip-path (the gingham card, inset 6% → 0) is the blend group, so nothing of the flat-lay or its shadow can show
// outside the card. The <img> carries its own transform; nothing else between it and the sheet transforms.
// The word: one fixed line box, the same font size for SLEEP and SLAY on every device. SLEEP sits along the top of the
// card (16 px inside the gingham edge); while the window is still small (0.3 → 0.5) the box slides to the bottom edge,
// above the price chip, so SLAY never lies across the worn photo's face. The flat-lay fades out early and fast
// (0.42 → 0.54, fix round 3) so it is gone before the window passes r ≈ 50 %: the halfway frame reads as one set turning
// into the worn look, never two gingham patterns and a half-faded cutout.
// Rest frame (fix round 3): the flat-lay lies at −6° (CSS, from the first frame) and SLEEP is set at the payoff's size
// (140 px at 1440, 72 px at 390; wdth 50 / wght 200), so the morph is SLEEP → SLAY at equal scale. LCP: the flat-lay is
// painted by CSS alone at full opacity; no JS sets its opacity or clip before the first frame.
import { escapeHtml, formatPrice, img, route, linkAttrs, countOf, lqipStyle } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';
import { cardData } from '../../lib/catalogue.js';
import { gsap, ScrollTrigger, mm, PIN_MQ, prefersReduced, morphWord } from '../../lib/motion.js';
import { setBaseMode } from '../../lib/mode.js';

// The three flat-lay → worn pairs the brand owns (DESIGN-DIRECTION §1 hinge table, §4.1 "Touch / click").
// chest = the print's point on the flat-lay photo (% of the image), where the window opens.
const SETS = [
  { handle: 'pretty-gangsta-tshirt-pjs-by-pc', flat: 'pretty-gangsta-tshirt-pjs-by-pc-4.webp', worn: 'pretty-gangsta-tshirt-pjs-by-pc-9.webp', chest: [50, 30], wornPos: '50% 35%' },
  { handle: 'be-hot-tshirt-pjs-by-pc', flat: 'be-hot-tshirt-pjs-by-pc-2.webp', worn: 'be-hot-tshirt-pjs-by-pc-4.webp', chest: [35, 42], wornPos: '50% 40%' },
  { handle: 'sardines-tshirt-pjs-by-pc', flat: 'sardines-tshirt-pjs-by-pc-10.webp', worn: 'sardines-tshirt-pjs-by-pc-1.webp', chest: [28, 33], wornPos: '50% 30%' },
].map((s) => ({ ...s, c: cardData(s.handle) })).filter((s) => s.c);

const srcset = (file) => `${img(file)} 480w, ${img(`w720/${file}`)} 720w, ${img(`w1080/${file}`)} 1080w`;
const SIZES = '(max-width: 767px) 92vw, 46vw'; // the worn photo fills the stage
// The flat-lay is ~76 % of the stage's height at its own 3:4 ratio: ≈ 230 px wide on phones, ≈ 400 px at 1440 (LCP: the
// phone gets the 480 w file, not the 720 w one). Keep in sync with the <link rel=preload imagesizes> in index.html.
const FLAT_SIZES = '(max-width: 767px) 200px, 34vw';
const COLLECTION = '/collections/all-sleepwear-women';
const chipLabel = (s) => `${escapeHtml(s.c.name)} · <span class="getup__price" data-price>${formatPrice(s.c.price)}</span> · Add to bag`;

export function render() {
  const s = SETS[0];
  const count = countOf('all-sleepwear-women');
  return `
<section class="getup" data-section="getup" aria-labelledby="getup-h">
  <div class="getup__in">
    <div class="getup__stage" data-stage data-set="0">
      <div class="getup__sheet" data-sheet>
        <div class="getup__bg" aria-hidden="true"></div>
        <div class="getup__shadow" aria-hidden="true"></div>
        <img class="getup__flat" data-flat src="${img(`w720/${s.flat}`)}" srcset="${srcset(s.flat)}" sizes="${FLAT_SIZES}" width="896" height="1200" alt="${escapeHtml(`${s.c.img.alt}, laid flat`)}" fetchpriority="high">
      </div>
      <img class="getup__worn" data-worn data-src="${img(`w720/${s.worn}`)}" data-srcset="${srcset(s.worn)}" sizes="${SIZES}" width="928" height="1152" alt="${escapeHtml(`${s.c.img.alt}, worn`)}" decoding="async" style="object-position:${s.wornPos}">
      <span class="getup__sleep t-small" aria-hidden="true">Sleep</span>
      <p class="kinetic getup__word" aria-hidden="true" data-word>SLEEP</p>
      <button class="getup__play" type="button" data-play aria-label="Play the change from Sleep to Slay"></button>
      <div class="getup__dots" role="group" aria-label="Choose a set">
        ${SETS.map((x, i) => `<button class="getup__dot" type="button" data-dot="${i}" aria-pressed="${i === 0}" aria-label="Show ${escapeHtml(x.c.name)}"><span aria-hidden="true"></span></button>`).join('')}
      </div>
      <button class="getup__chip" type="button" data-chip data-quick="${s.handle}" data-quick-track="home_hero_add" data-track="home_hero_quick" aria-haspopup="dialog">
        <span class="getup__chipname" data-chipname>${chipLabel(s)}</span>
      </button>
    </div>
    <div class="getup__copy">
      <h1 class="t-h1 getup__h" id="getup-h">We make sleep, lounge &amp; travel wear for her, and matching sets for the family.</h1>
      <p class="getup__proof">${escapeHtml(brand.proof.line)}</p>
      <div class="getup__ctas">
        <a class="btn btn--solid getup__cta" ${linkAttrs(COLLECTION)} data-track="home_hero_shop" data-hero-cta>Shop women's PJs · <span class="t-num">${count}</span></a>
        <a class="getup__sec link-underline" ${linkAttrs('/collections/family-matching-pyjama-sets')} data-track="home_hero_match">Matching sets for kids &amp; couples <span aria-hidden="true">→</span></a>
      </div>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  const stage = el.querySelector('[data-stage]');
  const flat = stage.querySelector('[data-flat]');
  const worn = stage.querySelector('[data-worn]');
  const sheet = stage.querySelector('[data-sheet]');
  const shadow = stage.querySelector('.getup__shadow');
  const word = stage.querySelector('[data-word]');
  const chip = stage.querySelector('[data-chip]');
  const chipName = stage.querySelector('[data-chipname]');
  const dots = [...stage.querySelectorAll('[data-dot]')];
  let set = 0;

  /* ---- worn photo: loads after first paint (idle), or at once on the first scroll / tap (Save-Data) ---- */
  const loadWorn = () => {
    if (!worn.dataset.src) return;
    worn.srcset = worn.dataset.srcset; worn.src = worn.dataset.src;
    worn.removeAttribute('data-src'); worn.removeAttribute('data-srcset');
  };
  const saveData = navigator.connection?.saveData;
  if (!saveData) addEventListener('load', () => (window.requestIdleCallback || setTimeout)(loadWorn, { timeout: 1500 }), { once: true });
  addEventListener('scroll', loadWorn, { once: true, passive: true });

  /* ---- window origin: the chest-print point of the flat-lay, in stage coordinates ---- */
  const placeOrigin = () => {
    const s = stage.getBoundingClientRect();
    const f = flat.getBoundingClientRect();
    const [cx, cy] = SETS[set].chest;
    if (!s.width || !f.width) return;
    stage.style.setProperty('--ox', `${(((f.left - s.left) + f.width * cx / 100) / s.width * 100).toFixed(1)}%`);
    stage.style.setProperty('--oy', `${(((f.top - s.top) + f.height * cy / 100) / s.height * 100).toFixed(1)}%`);
  };

  /* ---- reduced motion: the finished Slay frame from first paint, flat-lay as a small "Sleep" inset ---- */
  if (prefersReduced()) {
    loadWorn();
    el.classList.add('is-still');
    morphWord(word, { from: 'SLEEP', to: 'SLAY' });
    setBaseMode('slay', { instant: true });
    wireDots(true);
    return;
  }

  /* ---- the timeline (built per breakpoint: phone re-timed so the word lands by 56 px of scroll) ---- */
  const build = (phone) => {
    const T = phone
      ? { lift: [0, 0.4], word: [0, 0.35], win: [0.15, 0.9], fill: [0.4, 0.85] }
      : { lift: [0, 0.3], word: [0.1, 0.45], win: [0.25, 0.85], fill: [0.4, 0.85] };
    const d = (r) => r[1] - r[0];
    const mw = morphWord(word, { from: 'SLEEP', to: 'SLAY', axes: [{ wdth: 50, wght: 200 }, { wdth: 150, wght: 900 }], duration: 0.6, stagger: 0.03 });
    const tl = gsap.timeline({ paused: true, defaults: { ease: 'none' } });
    tl.fromTo(flat, { rotation: -6, scale: 1 }, { rotation: 0, scale: 1.08, duration: d(T.lift), ease: 'power1.inOut' }, T.lift[0])
      .fromTo(shadow, { opacity: 0, rotation: -6, scale: 1 }, { opacity: 1, rotation: 0, scale: 1.08, duration: d(T.lift) }, T.lift[0])
      .fromTo(mw, { progress: 0 }, { progress: 1, duration: d(T.word) }, T.word[0])
      .fromTo(stage, { '--r': '0%' }, { '--r': '112%', duration: d(T.win), ease: 'power2.in' }, T.win[0])
      .fromTo(sheet, { clipPath: 'inset(6% round 18px)' }, { clipPath: 'inset(0% round 18px)', duration: d(T.fill) }, T.fill[0])
      .fromTo(stage, { '--wd': 0 }, { '--wd': 1, duration: 0.2, ease: 'power2.inOut' }, 0.3)
      .fromTo(flat, { opacity: 1 }, { opacity: 0, duration: 0.12, immediateRender: false }, 0.42)
      .to({}, { duration: 0 }, 1);
    let mode = null;
    tl.eventCallback('onUpdate', () => {
      const m = tl.progress() >= 0.55 ? 'slay' : 'sleep';
      if (m !== mode) { mode = m; setBaseMode(m); }
    });
    return tl;
  };

  const variant = (phone) => () => {
    placeOrigin();
    const tl = build(phone);
    let manual = false;
    let follow = null;
    let opening = null;
    const scrubTo = (p) => { follow?.kill(); follow = gsap.to(tl, { progress: p, duration: phone ? 0.4 : 0.6, ease: 'power3.out', overwrite: true }); };
    // PM pass: no pin on any width. The payoff plays by itself after the opening, plays on tap, and follows scroll only
    // while the stage crosses the screen (no scroll is held).
    const st = ScrollTrigger.create({ trigger: stage, start: 'top 12%', end: 'bottom 35%', onUpdate: (self) => onScroll(self) });
    function onScroll(self) {
      loadWorn();
      opening?.progress(1);
      if (manual) { if (self.progress <= 0.001) release(0); else if (self.progress >= 0.999) release(1); return; }
      scrubTo(self.progress);
    }
    function release(p) { manual = false; scrubTo(p); }
    // Tap / click: play to the other end in 1.1 s, then hold until the scroll returns to the top or leaves the hero.
    const play = () => {
      loadWorn();
      opening?.progress(1);
      manual = true;
      follow?.kill();
      follow = gsap.to(tl, { progress: tl.progress() > 0.5 ? 0 : 1, duration: 1.1, ease: 'power2.inOut', overwrite: true });
    };
    // Phone: the payoff plays itself once, after the settle; then it holds until scroll or tap takes over.
    function autoPlay() {
      if (manual || scrollY > 0) return;
      loadWorn(); manual = true; follow?.kill();
      follow = gsap.to(tl, { progress: 1, duration: 1.1, ease: 'power2.inOut', delay: 1, overwrite: true }); // a 1 s beat on SLEEP first
    }
    const btn = stage.querySelector('[data-play]');
    btn.addEventListener('click', play);
    tl.progress(st.progress);
    const onResize = () => placeOrigin();
    addEventListener('resize', onResize);

    /* ---- the opening: plays itself once per session, only from the top, only if the font is ready in 400 ms ---- */
    if (scrollY === 0 && !sessionStorage.getItem('getup-opened')) {
      Promise.race([document.fonts?.load('300 1em Anybody') || Promise.resolve(), new Promise((r) => setTimeout(() => r('late'), 400))]).then((res) => {
        if (scrollY > 0 || manual) return;
        sessionStorage.setItem('getup-opened', '1');
        if (res === 'late') { autoPlay(); return; } // no letter rise on a late font; the phone payoff still plays
        const letters = word.querySelectorAll('.mw-keep, .mw-out .k-l');
        opening = gsap.timeline({ onComplete: () => {
          opening = null;
          autoPlay();
        } })
          .fromTo(letters, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.06, ease: 'expo.out', clearProps: 'transform' }, 0)
          .fromTo(flat, { y: -8, rotation: -4 }, { y: 0, rotation: -6, duration: 1.1, ease: 'expo.out' }, 0);
      });
    }
    return () => {
      st.kill(); follow?.kill(); opening?.progress(1); tl.progress(0).kill();
      btn.removeEventListener('click', play); removeEventListener('resize', onResize);
      gsap.set([flat, shadow, sheet, stage], { clearProps: 'all' });
      stage.style.removeProperty('--r'); stage.style.removeProperty('--wd');
    };
  };
  mm.add(PIN_MQ, variant(false));
  mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', variant(true));
  if (document.readyState !== 'complete') addEventListener('load', placeOrigin, { once: true });
  flat.complete || flat.addEventListener('load', placeOrigin, { once: true });
  wireDots(false);

  /* ---- set dots: crossfade both photos and the chip's name (600 ms); the timeline keeps its progress ---- */
  function wireDots(still) {
    dots.forEach((b) => b.addEventListener('click', () => {
      const i = Number(b.dataset.dot);
      if (i === set) return;
      set = i;
      const s = SETS[i];
      dots.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      const swap = () => {
        flat.srcset = srcset(s.flat); flat.src = img(`w720/${s.flat}`); flat.alt = `${s.c.img.alt}, laid flat`;
        worn.removeAttribute('data-src'); worn.removeAttribute('data-srcset');
        worn.srcset = srcset(s.worn); worn.src = img(`w720/${s.worn}`); worn.alt = `${s.c.img.alt}, worn`; worn.style.objectPosition = s.wornPos;
        chip.dataset.quick = s.handle;
        chipName.innerHTML = chipLabel(s);
        stage.dataset.set = String(i);
        placeOrigin();
      };
      if (still) return swap();
      const flatO = Number(gsap.getProperty(flat, 'opacity')); // the timeline owns the flat-lay's opacity: restore it
      gsap.timeline()
        .to([flat, worn, chipName], { opacity: 0, duration: 0.3, ease: 'power1.in' })
        .add(swap)
        .to([worn, chipName], { opacity: 1, duration: 0.3, ease: 'power3.out', clearProps: 'opacity' })
        .to(flat, { opacity: flatO, duration: 0.3, ease: 'power3.out' }, '<');
    }));
  }
}
