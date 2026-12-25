// Shopify port: sections/chapter-band.liquid (setting "chapter": perform / breathe / recover; blocks: line, safety line,
// photo (desktop + phone crops), products). One section, three configs, as KK's sky-chapter (structure only). Home 5–7
// (DESIGN-DIRECTION §5; CRO H5). The chapters are the pack line "Perform | Breathe | Recover" (products/pureflow-nasal-
// strips-10.webp). Each body is one verbatim line plus the mini cards (lib/card.js miniCard); RECOVER adds the mouth-tape
// age line (CRO-SPEC safety row). Only cleared images (image register): crops leave out baked text and named reviews.
// Band (§4.2 "FLOW opens"), two forms:
// · PERFORM and RECOVER open onto a full-bleed photo inside the cyan passage: the photo shows through a narrow channel
//   (72 % × 10 %) that opens to the full band while the word widens on Archivo's wdth axis (62 → 125). Window and photo
//   are counter-scaled (transform only), so the photo never stretches; it settles from 1.12 to 1. Payoff frame (word at
//   125, photo fully open) = the band's bottom on the screen's bottom edge. Desktop: top 70% → bottom bottom, scrub .3.
//   Phones: the same payoff over the band's own height, top 75% → bottom bottom, scrub .25.
// · BREATHE keeps the large packshot rising into its band (cyan surface scaleY .6 → 1, word 62 → 125).
// Scrubbed, never pinned, still at rest. Reduced motion and no JS: photo open, band open, word at wdth 100.
// Copy is verbatim from source/content (file named on each entry). No condition labels, no health promise beyond them.
import { escapeHtml, img, lqipStyle } from '../../lib/data.js';
import { cardData } from '../../lib/catalogue.js';
import { miniCard } from '../../lib/card.js';
import { gsap, mm, axisScrub, prefersReduced, PHONE_MQ } from '../../lib/motion.js';

const DESK_MQ = '(min-width: 768px) and (prefers-reduced-motion: no-preference)';
/** A chapter photo: `stem` has a full file and a 640 w copy in public/img. `shape`: tall (4:5), square or wide (3:2). */
const photo = (stem, alt, w, h, shape) => ({ stem, alt, w, h, shape });

export const CHAPTERS = {
  perform: {
    n: '01', word: 'Perform',
    // content/pages__faq.md, "Can I Use PureFlow for My Workouts?" (its first sentence after "Absolutely!").
    line: 'PureFlow Nose Strips are designed for all kinds of sports and workouts, whether you’re into running, weightlifting, yoga, cycling, or even motocross.',
    // Band photo, products/pureflow-nasal-strips-4.webp: desktop x 0–1280, y 212–852 (2:1, below the named review card,
    // which is left out); phones the 4:5 crop x 212–1068, y 210–1280. -3 and -16 are left out (baked benefit text).
    band: { desk: { stem: 'pureflow-nasal-strips-4-band', w: 1280, h: 640 }, phone: { stem: 'pureflow-nasal-strips-4-tall', w: 856, h: 1070, small: 'pureflow-nasal-strips-4-tall-w640.webp' },
      alt: 'A man in a cap breathing in, eyes closed, wearing a black PureFlow nasal strip', pos: '50% 30%' },
    cards: ['pureflow-nasal-strips'],
  },
  breathe: {
    n: '02', word: 'Breathe',
    line: 'PureFlow Nasal Strips offer optimal breathing day or night', // content/products__pureflow-nasal-strips.md ("PURE BREATH 24/7")
    // The Junior pack on its own cyan (brand/home-image-5.webp = products/pureflow-junior-nasal-strips-1.webp, the "-card"
    // crop that leaves out the printed badge rows).
    hero: photo('pureflow-junior-nasal-strips-1-card', 'PureFlow Junior Nasal Strips pack, Play | Breathe | Sleep, on cyan', 1280, 1280, 'square'),
    cards: ['pureflow-nasal-strips-classic', 'pureflow-junior-nasal-strips'],
  },
  recover: {
    n: '03', word: 'Recover',
    // content/pages__faq.md, Mouth Tape FAQ "How Does It Work?" (its first sentence).
    line: 'By gently sealing your lips, PureFlow Mouth Tape helps you breathe through your nose, promoting deeper, more restful sleep.',
    safety: 'Do not use it if you are below 10 years of age.', // content/products__pureflow-mouth-tape.md, important disclaimer
    // Band photo, products/deep-sleep-pillow-by-pureflow-1.webp: desktop x 282–1200, y 450–990; phones x 300–900,
    // y 450–1110. The "DEEP SLEEP PILLOW" title, the Shark Tank badge and the wordmark are left out.
    band: { desk: { stem: 'deep-sleep-pillow-by-pureflow-1-band', w: 918, h: 540 }, phone: { stem: 'deep-sleep-pillow-by-pureflow-1-tall', w: 600, h: 660 },
      alt: 'A woman asleep on her side on the Deep Sleep Pillow by PureFlow', pos: '50% 40%' },
    cards: ['pureflow-mouth-tape', 'deep-sleep-mask-by-pureflow', 'deep-sleep-pillow-by-pureflow'],
  },
};

/** The kinetic band: also used by the closing section. `words` = one or more lines, each widening. */
export const band = ({ id, words, eyebrow = '', cls = '', level = 2, photo: ph = null }) => `
<div class="band${cls ? ` ${cls}` : ''}${ph ? ' band--photo' : ''}">
  <span class="band__surface" aria-hidden="true"></span>
  ${eyebrow ? `<p class="band__eyebrow t-readout">${eyebrow}</p>` : ''}
  <h${level} class="band__word" id="${id}">${words.map((w) => `<span class="band__line t-kinetic">${escapeHtml(w)}</span>`).join('')}</h${level}>
  ${ph ? bandPhoto(ph) : ''}
</div>`;

/** The full-bleed photo inside a band: art-directed (wide crop from 768 px, tall crop on phones), lazy, sized by CSS. */
const bandPhoto = (b) => {
  const d = b.desk, p = b.phone, pSmall = p.small || null;
  return `<figure class="band__photo"><div class="band__open"${lqipStyle(`${d.stem}-w640.webp`)}><picture class="band__pic">
    <source media="(min-width: 768px)" srcset="${img(`${d.stem}-w640.webp`)} 640w, ${img(`${d.stem}.webp`)} ${d.w}w" sizes="100vw" width="${d.w}" height="${d.h}">
    <img src="${img(pSmall || `${p.stem}.webp`)}" srcset="${pSmall ? `${img(pSmall)} 640w, ` : ''}${img(`${p.stem}.webp`)} ${p.w}w" sizes="100vw" width="${p.w}" height="${p.h}" alt="${escapeHtml(b.alt)}" style="object-position:${b.pos}" loading="lazy" decoding="async">
  </picture></div></figure>`;
};

/** §4.2: scrub the band surface open and its word(s) wide. Both breakpoints in one place (gsap.matchMedia). */
export function bandMotion(root, { from = 0.6 } = {}) {
  const surface = root.querySelector('.band__surface');
  const lines = [...root.querySelectorAll('.band__line')];
  const bandEl = root.querySelector('.band');
  if (prefersReduced()) { lines.forEach((l) => axisScrub(l, { wdth: [62, 125] }, { rest: { wdth: 100 } })); return; }
  if (bandEl.classList.contains('band--photo')) { photoMotion(bandEl, lines); return; }
  mm.add({ desk: DESK_MQ, phone: PHONE_MQ }, (ctx) => {
    const { phone } = ctx.conditions;
    const st = phone ? { start: 'top 90%', end: 'center 50%', scrub: 0.25 } : { start: 'top 85%', end: 'center 45%', scrub: 0.3 };
    const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: bandEl, ...st } });
    tl.fromTo(surface, { scaleY: from }, { scaleY: 1, duration: 1 }, 0);
    lines.forEach((l) => tl.add(axisScrub(l, { wdth: [62, 125] }, { nested: true }), 0));
    return () => gsap.set(surface, { clearProps: 'transform' });
  });
}

/** PERFORM / RECOVER: the word widens while the photo opens from a channel to the full band (one payoff frame on both
 *  breakpoints). The window scales (sx, sy) and the picture inside it scales (k/sx, k/sy), so the photo itself only
 *  settles from k = 1.12 to 1, never stretched. Transform only; writes only when the scrub moves. */
function photoMotion(bandEl, lines) {
  const win = bandEl.querySelector('.band__open');
  const pic = bandEl.querySelector('.band__pic');
  const S0 = { x: 0.72, y: 0.1, k: 1.12 };
  const lerp = (a, b, t) => a + (b - a) * t;
  let last = -1;
  const set = (t) => {
    const q = Math.round(t * 1000) / 1000;
    if (q === last) return;
    last = q;
    const sx = lerp(S0.x, 1, q), sy = lerp(S0.y, 1, q), k = lerp(S0.k, 1, q);
    win.style.transform = `scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;
    pic.style.transform = `scale(${(k / sx).toFixed(4)}, ${(k / sy).toFixed(4)})`;
  };
  mm.add({ desk: DESK_MQ, phone: PHONE_MQ }, (ctx) => {
    const { phone } = ctx.conditions;
    const st = phone ? { start: 'top 75%', end: 'bottom bottom', scrub: 0.25 } : { start: 'top 70%', end: 'bottom bottom', scrub: 0.3 };
    const o = { t: 0 };
    set(0);
    const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: bandEl, ...st } });
    lines.forEach((l) => tl.add(axisScrub(l, { wdth: [62, 125] }, { nested: true }), 0));
    // The opening runs over the last 70 % (the photo is below the fold before that) and ends with the word.
    tl.to(o, { t: 1, duration: 0.7, ease: 'power1.inOut', onUpdate: () => set(o.t) }, 0.3);
    return () => { last = -1; win.style.transform = ''; pic.style.transform = ''; };
  });
}

const SIZES = { tall: '(max-width: 767px) calc(100vw - 40px), 40vw', square: '(max-width: 767px) calc(100vw - 40px), 40vw', wide: '(max-width: 767px) calc(100vw - 40px), 55vw' };
const heroFig = (p) => `<figure class="chap__hero chap__hero--${p.shape}" data-reveal${lqipStyle(`${p.stem}-w640.webp`)}>
  <img src="${img(`${p.stem}-w640.webp`)}" srcset="${img(`${p.stem}-w640.webp`)} 640w, ${img(`${p.stem}.webp`)} ${p.w}w" sizes="${SIZES[p.shape]}" width="${p.w}" height="${p.h}" alt="${escapeHtml(p.alt)}" loading="lazy" decoding="async">
</figure>`;

export function render({ chapter = 'perform' } = {}) {
  const c = CHAPTERS[chapter];
  const id = `chap-${chapter}-h`;
  const kind = c.band ? 'photo' : c.hero.shape;
  return `
<section class="chap chap--${chapter} chap--${kind}" data-section="chapter-${chapter}" aria-labelledby="${id}">
  ${band({ id, words: [c.word], eyebrow: `${c.n} / 03 · Perform | Breathe | Recover`, photo: c.band })}
  <div class="chap__body container">
    ${c.hero ? heroFig(c.hero) : ''}
    <div class="chap__main">
      <p class="chap__line" data-reveal>${escapeHtml(c.line)}</p>
      <div class="chap__shop" data-reveal>
        <h3 class="chap__shop-h t-eyebrow">Shop ${escapeHtml(c.word.toLowerCase())}</h3>
        <ul class="mcards" role="list">${c.cards.map((h) => miniCard(cardData(h), { track: 'home_card_add' })).join('')}</ul>
        ${c.safety ? `<p class="chap__safe readout"><strong>PureFlow Mouth Tape:</strong> ${escapeHtml(c.safety)}</p>` : ''}
      </div>
    </div>
  </div>
</section>`;
}

export function mount(el) { bandMotion(el); }
