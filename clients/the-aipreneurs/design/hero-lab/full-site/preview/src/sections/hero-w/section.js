// hero-w: the home page's opening, v3 (owner's brief 2026-12-23, "white-first, green identity, sculptural logo").
// One white screen: the nav, the mark of the logo as a sculpted object in the brand's own greens, one headline, one
// line under it, the call. No cover, no clock. The mark is drawn live (run.js -> logo3d.js, three.js, the real chevron
// geometry from hero-d/mark.js) and tilts a little toward the pointer; before the script arrives, with no WebGL, or with
// reduced motion, the same mark at rest is an image rendered from the same scene (public/img/mark-3d.png, made by
// tools/logo-still.mjs), so the first paint is complete and the live mark fades in over it without a jump.
// Composition studied on thatworks.agency (centred brand object, one line, one call); the object, the words and the
// code are ours. render() is plain markup (prerendered at build). Copy: the brief; CTA labels lib/brand.js.
// v4 (owner, 23 Dec evening): the headline is "We put AI to work for growing brands." (content.js), the line under it and
// the call line carry one pass of light each (hw__gloss, section.css + run.js), and the mark wakes on hover or tap (run.js).
import './section.css';
import { bookAttrs, cta } from '../../lib/brand.js';
import { ROOT, homeAnchor } from '../../lib/data.js';
import { hero } from '../../lib/content.js';

export const name = 'hero-w';

export function render() {
  return `<section class="hw is-arriving" id="top" data-section="hero-w" data-scheme="paper" data-cursor="Scroll" aria-labelledby="hw-title">
  <div class="hw__wash" aria-hidden="true"></div>
  <div class="hw__in">
    <div class="hw__logo" aria-hidden="true">
      <img class="hw__still" src="${ROOT}img/mark-3d.png" width="880" height="880" alt="" decoding="async" fetchpriority="high">
      <canvas class="hw__gl"></canvas>
      <span class="hw__shadow"></span>
    </div>
    <h1 class="hw__title" id="hw-title">${hero.title}</h1>
    <p class="hw__sub hw__gloss hw__gloss--1">Better ecommerce. Intelligent automation. AI-powered customer experiences.</p>
    <div class="hw__cta">
      <a class="hw__book" data-cta-primary ${bookAttrs('hero')}>${cta.labelHero} <span aria-hidden="true">→</span></a>
      <a class="hw__more" href="${homeAnchor('services')}">See services</a>
    </div>
    <p class="hw__micro hw__gloss hw__gloss--2">Free 30-minute call for your next step. Opens WhatsApp.</p>
  </div>
  <p class="hw__scroll" aria-hidden="true">Scroll <b>↓</b></p>
</section>`;
}

export function mount(el) { import('./run.js').then((m) => m.run(el)); }
