// Shopify port: none (Port: static). Would be sections/hero-steps.liquid (4 image pickers, video, heading, sub, CTA).
// Three Steps (DESIGN-DIRECTION §0 revised hero, §4.2). The Monument in daylight (F1, the LCP still, in the HTML);
// the Seedance cloud loop fades in over it after load (~1 s) and pauses at stroke 1. Scroll pushes three full-height
// chevron blades left to right: F1 day -> F2 golden hour -> F3 ember sunset -> white with the free-audit line.
// Owner review 2026-10-31: three scrolls, one heading per step (hero.titles): each blade carries in the next heading.
// One real H1, visually hidden, plus aria-hidden title layers so the edge cuts through the letters. The chapter tag
// (real mark, n chevrons lit) replaces the typed kicker pill, and the white frame is a full statement, not a paragraph.
// Desktop: sticky 100svh in a 300svh runway. Phone (same pass, gsap.matchMedia): 280svh runway, longer holds on the two shareable frames (F2 32-42, F3 66-74), blades 9.5 / 24 / 9.5vw, full depth on both
// (incoming xPercent -6 -> 0, scale 1.1 -> 1 across the whole viewport; fix r3), Scroll chip.
// Scrub: true on desktop, .25 on phones (§3). F2/F3 load on the first touch or scroll. Reduced motion: F1 + title, then
// the white line stacked below in normal flow; F2/F3 never load.
import './section.css';
import { hero } from '../../lib/content.js';
import { cta, bookAttrs } from '../../lib/brand.js';
import { media, lqip, escapeHtml } from '../../lib/data.js';
import { gsap, mm, DESK_Q, PHONE_Q, lineRise, prefersReduced, saveData, afterLoad, EASE_OUT, SplitText } from '../../lib/motion.js';
import { wipeSetter } from '../../lib/chevron.js';
import { chapterTag, markSvg } from '../../lib/logo.js';
import { setHeaderScheme } from '../../lib/scheme.js';

const chev = '<svg class="chev" viewBox="0 0 10 10" aria-hidden="true"><path d="M2 1l5 4-5 4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
const F1_ALT = 'Three chevron-shaped glass towers on a rocky headland above the sea, in daylight';

/** One frame of the Monument. F1 is eager (LCP); F2/F3 keep their URLs in data-* until after load. */
function frame(n) {
  const desk = `${media(`hero-f${n}-828.webp`)} 828w, ${media(`hero-f${n}-2400.webp`)} 2400w`;
  const phone = media(n === 1 ? 'hero-f1-phone-crop-828.webp' : `hero-f${n}-phone-828.webp`);
  const lq = lqip(n === 1 ? 'media/hero-f1-phone-crop-828.webp' : `media/hero-f${n}-phone-828.webp`);
  const lqDesk = lqip(`media/hero-f${n}-828.webp`);
  const eager = n === 1;
  const src = (a, v) => (eager ? `${a}="${v}"` : `data-${a}="${v}"`);
  return `
      <div class="hero__media" style="--lqip:${lq};--lqip-desk:${lqDesk}">
        <picture>
          <source media="(max-width: 767px)" ${src('srcset', phone)} width="828" height="1484">
          <img class="hero__img hero__img--f${n}" ${src('srcset', desk)} sizes="100vw" ${eager ? `src="${media('hero-f1-2400.webp')}"` : ''}
            width="2400" height="1340" alt="${eager ? F1_ALT : ''}" ${eager ? 'fetchpriority="high"' : ''} decoding="async">
        </picture>
        ${eager ? `<video class="hero__loop" muted playsinline loop preload="none" aria-hidden="true" tabindex="-1"
          data-src="${media('hero-1080.mp4')}" data-src-small="${media('hero-720.mp4')}"></video>` : ''}
      </div>`;
}

const title = (n) => `<p class="hero__title hero__title--${n} t-hero" aria-hidden="true">${escapeHtml(hero.titles[n - 1])}</p>`;

export function render() {
  return `
<section class="hero" id="top" data-section="hero-steps" data-scheme="night" data-scheme-manual data-cursor="Scroll" aria-labelledby="hero-h1">
  <h1 id="hero-h1" class="visually-hidden">${escapeHtml(hero.title)}</h1>
  <div class="hero__runway">
    <div class="hero__stage">
      <div class="hero__layers">
        <div class="hero__layer hero__layer--1">${frame(1)}<span class="hero__scrim"></span>${title(1)}</div>
        <div class="hero__layer hero__layer--2">${frame(2)}<span class="hero__scrim"></span>${title(2)}</div>
        <div class="hero__layer hero__layer--3">${frame(3)}<span class="hero__scrim hero__scrim--light"></span>${title(3)}</div>
        <span class="hero__blade hero__blade--1" aria-hidden="true"></span>
        <span class="hero__blade hero__blade--2" aria-hidden="true"></span>
      </div>
      <div class="hero__layer hero__layer--4 hero__white" data-scheme="paper">
        ${markSvg({ cls: 'hero__white-mark' })}
        <div class="hero__white-inner">
          <p class="hero__white-eyebrow">${escapeHtml(hero.whiteEyebrow)}</p>
          <h2 class="hero__white-line">${escapeHtml(hero.whiteBig)}</h2>
          <ul class="hero__white-items" role="list">${hero.whiteItems.map((t) => `<li>${escapeHtml(t)}</li>`).join('')}</ul>
          <p class="hero__white-plan">${escapeHtml(hero.whitePlan)}</p>
        </div>
      </div>
      <span class="hero__blade hero__blade--3" aria-hidden="true"></span>
      <div class="hero__ui" data-ink="light">
        <div class="hero__kicker">
          <p class="hero__kicker-text">${escapeHtml(hero.kicker)}</p>
          ${chapterTag(1, hero.chapters[0], 'hero__chapter')}
        </div>
        <div class="hero__act">
          <p class="hero__sub">${escapeHtml(hero.sub)}</p>
          <a class="btn btn--ember hero__cta" data-cta-primary ${bookAttrs('hero')}>${cta.label}${chev}</a>
        </div>
        <span class="hero__chip" aria-hidden="true"><span>Scroll</span>${chev}</span>
      </div>
    </div>
  </div>
</section>`;
}

/* ---------------------------------------------------------------------------------------------------------- */

export function mount(el) {
  const runway = el.querySelector('.hero__runway');
  const layers = [1, 2, 3, 4].map((n) => el.querySelector(`.hero__layer--${n}`));
  const blades = [1, 2, 3].map((n) => el.querySelector(`.hero__blade--${n}`));
  const imgs = [1, 2, 3].map((n) => el.querySelector(`.hero__layer--${n} .hero__media`));
  const titles = [1, 2, 3].map((n) => el.querySelector(`.hero__title--${n}`));
  const ui = el.querySelector('.hero__ui');
  const tag = el.querySelector('.hero__chapter');
  const word = el.querySelector('.chapter-tag__word');
  const video = el.querySelector('.hero__loop');
  const white = el.querySelector('.hero__white-line');
  const html = document.documentElement;

  /* Landing: the page arrives through the logo (§4.1) and the title lines rise from +.25 s. */
  if (!prefersReduced() && !html.classList.contains('no-pre')) {
    const land = el.querySelector('.hero__layers');
    gsap.set(land, { scale: 1.14, xPercent: -3, transformOrigin: '60% 50%' });
    const split = SplitText.create(titles[0], { type: 'lines', mask: 'lines', linesClass: 'line' });
    gsap.set(split.lines, { yPercent: 105, rotate: 6, transformOrigin: '0% 100%' });
    const go = () => {
      gsap.to(land, { scale: 1, xPercent: 0, duration: 1.1, ease: EASE_OUT, clearProps: 'transform' });
      gsap.to(split.lines, { yPercent: 0, rotate: 0, duration: 1.1, stagger: 0.1, delay: 0.25, ease: EASE_OUT,
        onComplete: () => split.revert() });
    };
    document.addEventListener('preloader:exit', go, { once: true });
  }

  if (prefersReduced()) return; // finished frame: CSS stacks F1 + title, then the white line

  /* F2 / F3: fetched on idle after load, or at the first scroll if that comes sooner (a fast thumb on a phone), then
     decoded, so a blade never meets an undecoded frame. Until decode the layer shows its own LQIP (never white). */
  let framesOn = false;
  const loadFrames = () => {
    if (framesOn) return;
    framesOn = true;
    removeEventListener('scroll', earlyFrames);
    removeEventListener('touchstart', earlyFrames);
    el.querySelectorAll('[data-srcset]').forEach((n) => { n.srcset = n.dataset.srcset; n.removeAttribute('data-srcset'); });
    el.querySelectorAll('.hero__layer--2 img, .hero__layer--3 img').forEach((i) => {
      const ready = () => i.classList.add('is-ready');
      if (i.complete && i.naturalWidth) { i.decode?.().then(ready, ready); return; }
      i.addEventListener('load', () => i.decode?.().then(ready, ready) ?? ready(), { once: true });
    });
  };
  const earlyFrames = () => loadFrames();
  addEventListener('scroll', earlyFrames, { passive: true, once: true });
  addEventListener('touchstart', earlyFrames, { passive: true, once: true }); // a thumb lands before the first scroll event
  afterLoad(loadFrames);

  /* Cloud loop: desktop after load; phones only when Save-Data is off and the connection is fast enough. */
  let loopOk = false, heldAt = false;
  afterLoad(() => {
    if (!video || saveData()) return;
    const c = navigator.connection;
    const phone = matchMedia('(max-width: 767px)').matches;
    if (phone && c && c.effectiveType && c.effectiveType !== '4g') return;
    video.src = innerWidth > 1300 && !phone ? video.dataset.src : video.dataset.srcSmall;
    video.addEventListener('playing', () => video.classList.add('is-on'), { once: true });
    loopOk = true;
    if (!heldAt) video.play().catch(() => {});
  }, 2000);
  const holdLoop = (hold) => {
    if (hold === heldAt) return;
    heldAt = hold;
    if (!loopOk) return;
    hold ? video.pause() : video.play().catch(() => {});
  };

  /* Scroll chip (phone): gone after 24 px, back at the top. */
  const onScroll = () => el.classList.toggle('is-scrolled', scrollY > 24);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* White line: lineRise at 88 % of the runway, reverses on the way back. */
  const rise = lineRise(white, { trigger: false });
  let riseOn = false;
  const whiteRest = gsap.timeline({ paused: true })
    .fromTo(el.querySelector('.hero__white-mark'), { xPercent: 22, autoAlpha: 0 }, { xPercent: 0, autoAlpha: 1, duration: 1.1, ease: EASE_OUT }, 0)
    .fromTo(el.querySelectorAll('.hero__white-items li, .hero__white-plan'), { y: 26, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.09, ease: EASE_OUT }, 0.25);

  let chapter = 0;
  const setChapter = (i) => {
    if (i === chapter) return;
    chapter = i;
    gsap.to(tag, { autoAlpha: i ? 1 : 0, duration: 0.3, overwrite: 'auto' }); // no tag on the first frame: the header already shows the logo
    gsap.to(word, { yPercent: -110, autoAlpha: 0, duration: 0.2, ease: 'power2.in', overwrite: true, onComplete: () => {
      word.textContent = hero.chapters[i];
      tag.dataset.n = String(i + 1);
      gsap.fromTo(word, { yPercent: 110, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.45, ease: EASE_OUT });
    } });
  };

  mm.add({ desk: DESK_Q, phone: PHONE_Q }, (c) => {
    const phone = c.conditions.phone;
    const k = 1; // full depth on both widths (fix r3: the phone keeps the desktop's travel, not half of it)
    const vw = innerWidth / 100;
    // Same progress map on both (below); only the blade thickness and depth differ.
    // Blade thickness per stroke (§4.2): 8 / 16 / 8vw desktop, 9.5 / 24 / 9.5vw phone.
    const bladeVw = phone ? [9.5, 24, 9.5] : [8, 16, 8];
    const setters = [1, 2, 3].map((n, i) => wipeSetter(layers[n], { bladeEl: blades[i], bladePx: (w) => (w * bladeVw[i]) / 100 }));
    const P = [0, 0, 0];
    const apply = () => {
      setters.forEach((s, i) => s.set(P[i]));
      // Two layers live at most: a layer is drawn only while its own wipe has started and the next has not finished.
      layers.forEach((l, i) => {
        const inP = i === 0 ? 1 : P[i - 1];
        const outP = i < 3 ? P[i] : 0;
        l.style.visibility = inP > 0 && outP < 1 ? 'visible' : 'hidden';
      });
      // Ink follows the drawn frame (here, not in the ScrollTrigger callback: with scrub .25 the timeline is still
      // catching up after the last scroll event, so P read there is stale and the sub could stay over the white line).
      ui.dataset.ink = P[1] >= 0.5 && P[2] < 0.5 ? 'dark' : P[2] >= 0.5 ? 'paper' : 'light';
      if (st?.isActive) setHeaderScheme(P[2] >= 0.5 ? 'paper' : 'night');
    };
    let st = null;
    apply();

    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: runway, start: 'top top', end: 'bottom bottom',
        scrub: phone ? 0.25 : true,
        onUpdate: (self) => {
          const p = self.progress;
          setChapter(p < (phone ? 0.42 : 0.4) ? 0 : p < (phone ? 0.74 : 0.72) ? 1 : 2);
          holdLoop(p > 0.06);
          const on = p >= 0.88;
          if (on !== riseOn) {
            riseOn = on;
            if (rise?.tween) on ? rise.tween.timeScale(1).play() : rise.tween.timeScale(2).reverse();
            on ? whiteRest.timeScale(1).play() : whiteRest.timeScale(2).reverse();
          }
        },
        onLeave: () => setHeaderScheme('paper'),
        onLeaveBack: () => setHeaderScheme('night'),
        onEnterBack: () => setHeaderScheme('paper'),
      },
    });
    st = tl.scrollTrigger;
    tl.set({}, {}, 100); // timeline length = 100 (positions below are % of the runway)

    // Desktop: hold F1 0-6 · s1 6-32 · hold F2 32-40 · s2 40-66 · hold F3 66-72 · s3 72-94 · hold white 94-100.
    // Phone: hold F1 0-6 · s1 6-32 · hold F2 32-42 · s2 42-66 · hold F3 66-74 · s3 74-94 · hold white 94-100.
    const strokes = phone ? [[6, 26], [42, 24], [74, 20]] : [[6, 26], [40, 26], [72, 22]];
    strokes.forEach(([at, dur], i) => {
      const proxy = { v: 0 };
      tl.to(proxy, { v: 1, duration: dur, ease: 'power1.inOut', onUpdate: () => { P[i] = proxy.v; apply(); } }, at);
      const incoming = i < 2 ? imgs[i + 1] : null;
      const outgoing = imgs[i];
      // Depth: incoming image xPercent -6 -> 0, scale 1.1 -> 1; outgoing scale 1 -> 1.06; incoming title x 5vw -> 0.
      if (incoming) tl.fromTo(incoming, { xPercent: -6 * k, scale: 1 + 0.1 * k }, { xPercent: 0, scale: 1, duration: dur, ease: 'power1.inOut' }, at);
      tl.fromTo(outgoing, { scale: 1 }, { scale: 1 + 0.06 * k, duration: dur, ease: 'power1.inOut' }, at);
      if (i < 2) tl.fromTo(titles[i + 1], { x: 5 * vw * k }, { x: 0, duration: dur, ease: 'power1.inOut' }, at);
    });
    return () => { P.fill(0); layers.forEach((l, i) => { if (i) { l.style.clipPath = ''; l.style.visibility = ''; } }); };
  });
}
