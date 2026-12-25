// Shopify port: sections/chapter-colour.liquid (settings: chapter number, word, heading, sub-line, FAQ answer, swatch
// image; blocks: the pieces as product blocks with an ingredients metafield).
// Home 5 · 02 Colour: where each colour comes from (DESIGN-DIRECTION §5 Home row 5, §4.4) · CRO H5.
// Copy, verbatim: H2 "Produced with Natural Ingredients & Food-grade Colors" + "We use gentle, time-tested ingredients
// that nourish kids' skin, without harsh chemicals." (content/home.md); the five pieces of the pouch set with their
// full ingredient lists (lib/curation.js PIECES, from products__mishmash-playsafe-makeup-combo-copy.md); the FAQ answer
// "We use only natural and food-grade colors! Just like colorful cakes, …" (the product FAQ); the brand's swatch photo
// (natural-radiance-ritual-…-4, cropped, never graded).
// Motion (§4.4): each piece rises onto its pastel ground (y 24 → 0, back.out(0.6), 600 ms), its ingredient sticker
// slides in (x −12 → 0, +150 ms) and a dashed curl draws from the sticker to the piece (+300 ms, 500 ms). Desktop: one
// timeline for the row (cards 120 ms apart) once it is 40 % in view; phones: the same 0.9 s scene per card as each
// enters a snap rail of ~1.2 cards (threshold .5, once, the playInView translation that never pauses mid-scene). The FAQ line sets word by word once (wordRise). §4.3 Puff type on "Colour".
// Reduced motion: everything in place.
import { img, escapeHtml } from '../../lib/data.js';
import { PIECES } from '../../lib/curation.js';
import { chapterHead, mountChapter } from '../../lib/chapter.js';
import { gsap, mm, PHONE_MQ, WIDE_MQ, LAND, drawOn, wordRise, prefersReduced, whenNear } from '../../lib/motion.js';

const W200 = { 'piece-blush': 270, 'piece-vanilla-gloss': 194, 'piece-strawberry-gloss': 188, 'piece-eyeshadow': 287, 'piece-balm': 127 };
const GROUND = ['peach', 'peri', 'pink', 'mint', 'lilac'];
const FAQ_Q = 'What gives the color in your products?';
const FAQ_A = 'We use only natural and food-grade colors! Just like colorful cakes, we use edible tints, food-grade mica, and natural powders. For example, our beetroot shade comes from real dehydrated beetroot powder. Our eyeshadows use the same food-grade mica used for cupcake decorations.';

export function render() {
  return `<section class="colour section" data-section="colour" data-chapter="colour" aria-labelledby="colour-h">
  <div class="container">
    ${chapterHead({ n: '02', word: 'Colour', title: 'Produced with Natural Ingredients & Food-grade Colors', sub: "We use gentle, time-tested ingredients that nourish kids' skin, without harsh chemicals.", id: 'colour-h' })}
    <ol class="colour__row" role="list">
      ${PIECES.map((p, k) => `<li class="cc" data-cc>
        <div class="cc__media" data-ground="${GROUND[k]}">
          <img class="cc__img" data-cc-img src="${img(`cutouts/${p.cutout}-200.webp`)}" srcset="${img(`cutouts/${p.cutout}-200.webp`)} ${W200[p.cutout]}w, ${img(`cutouts/${p.cutout}-360.webp`)} ${Math.round(W200[p.cutout] * 1.8)}w" sizes="(min-width: 1024px) 200px, ${Math.floor(W200[p.cutout] / 3)}px" width="${W200[p.cutout]}" height="200" style="--ps:${p.scale}" alt="${escapeHtml(p.name)} and its box" loading="lazy" decoding="async">
          <svg class="cc__curl" viewBox="0 0 64 44" aria-hidden="true" focusable="false"><path data-cc-curl d="M60 38 C 40 44, 18 34, 6 8"/></svg>
        </div>
        <div class="cc__sticker" data-cc-st>
          <h3 class="cc__name">${escapeHtml(p.name)}</h3>
          <p class="cc__job">${escapeHtml(p.job)}</p>
          <p class="cc__ing"><span class="cc__lbl">Ingredients:</span> ${escapeHtml(p.ingredients).replace(/Vitamin E/g, 'Vitamin&nbsp;E')}</p>
        </div>
      </li>`).join('\n      ')}
    </ol>
    <div class="colour__faq">
      <figure class="colour__swatch">
        <img src="${img('home/swatch-400.webp')}" srcset="${img('home/swatch-400.webp')} 400w, ${img('home/swatch-640.webp')} 640w" sizes="(min-width: 1024px) 360px, 70vw" width="400" height="500" alt="The five shades swatched on the back of a hand: strawberry gloss, blush, coral red lip balm, eyeshadow and vanilla gloss" loading="lazy" decoding="async">
        <figcaption>The five shades on skin (brand photo)</figcaption>
      </figure>
      <div class="colour__q">
        <p class="colour__qq">${escapeHtml(FAQ_Q)}</p>
        <p class="colour__qa" data-colour-a>${escapeHtml(FAQ_A)}</p>
      </div>
    </div>
  </div>
</section>`;
}

/** One card's 0.9 s scene: the piece lands, the sticker slides in, the curl draws. */
function scene(card, tl = gsap.timeline(), at = 0) {
  const piece = card.querySelector('[data-cc-img]'), st = card.querySelector('[data-cc-st]'), curl = card.querySelector('[data-cc-curl]');
  tl.fromTo(piece, { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, ease: LAND }, at);
  tl.fromTo(st, { x: -12, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.6, ease: 'expo.out' }, at + 0.15);
  const d = drawOn(curl, { duration: 0.5, ease: 'power2.out' });
  if (d) tl.add(d, at + 0.3);
  return tl;
}

export function mount(el) { whenNear(el, () => build(el)); }

function build(el) {
  mountChapter(el, { gsap, drawOn, prefersReduced });
  wordRise(el.querySelector('[data-colour-a]'), { stagger: 0.02 });
  if (prefersReduced()) return;
  const cards = [...el.querySelectorAll('[data-cc]')];
  mm.add(WIDE_MQ, () => {
    const tl = gsap.timeline({ paused: true });
    cards.forEach((c, i) => scene(c, tl, i * 0.12));
    tl.progress(0).pause();
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { tl.play(); io.disconnect(); } }, { threshold: 0.4 });
    io.observe(el.querySelector('.colour__row'));
    return () => { io.disconnect(); tl.progress(1).kill(); };
  });
  // Phones (playInView's translation, once): each card plays its scene when half in view and always finishes it
  // (a fast flick past it never leaves a sticker half-shown).
  mm.add(PHONE_MQ, () => {
    const tls = new Map(cards.map((c) => [c, scene(c).pause(0)]));
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { tls.get(e.target).play(); io.unobserve(e.target); } }), { threshold: 0.5 });
    cards.forEach((c) => io.observe(c));
    return () => { io.disconnect(); tls.forEach((t) => t.progress(1).kill()); };
  });
}
