// hero-c: the home page's opening and hero, Version C final ("The line"), from design/hero-lab/c-final (owner pick
// 2026-12-11; NOT yet approved by Rohit, so this lives in a review copy of the site, never in the live folder).
// One tracking shot along a brand's line of orders. Today the orders wait at three gates, each still manual. Next, each
// gate switches on (Build, Automate, Converse) and stamps what passes. Ahead, the three gates close ranks and are the
// logo. Scroll moves the camera and throws the switches; the line itself runs on a clock. Drawn in code, no media.
// It replaces hero-d's timed cover and 3D logo. The offer and the tower film that follow are hero-d's own markup and
// classes, unchanged (their styles are copied into this section's CSS), so the rest of the page meets what it met before.
// render() is plain markup (prerendered at build). The flat layout for reduced motion or no script is CSS only
// (section.css), so the page does not shift when run.js arrives.
// The root carries .hero__runway: the phone's sticky button (sections/sticky-cta) waits for the end of that element.
import './section.css';
import { bookAttrs, cta } from '../../lib/brand.js';
import { MARK_POLYGONS, MARK_VIEWBOX } from '../../lib/logo.js';

export const name = 'hero-c';

// The mark, one <polygon> per chevron, so the chapter tag can light them one at a time.
const mark = `<svg viewBox="${MARK_VIEWBOX}" aria-hidden="true" focusable="false">${MARK_POLYGONS.map((p, i) => `<polygon class="mk mk--${i + 1}" points="${p}"/>`).join('')}</svg>`;

export function render() {
  return `<div class="hc-root hero__runway" id="top" data-section="hero-c">
<section class="c-hero" id="hero" data-scheme="paper" data-room="paper" data-scheme-manual data-cursor="Scroll" aria-label="What we do">
  <div class="c-stage" id="stage" data-n="1">
    <div class="c-hue" aria-hidden="true"></div>
    <p class="c-word is-on" data-w="1" aria-hidden="true">Today</p>
    <p class="c-word" data-w="2" aria-hidden="true">Next</p>
    <p class="c-word" data-w="3" aria-hidden="true">Ahead</p>
    <canvas id="scene" aria-hidden="true"></canvas>

    <div class="c-copy">
      <!-- v3 (owner's brief 2026-12-23 §6): the story told in fewer words; the line itself does the explaining. The
           opening hero holds the page's h1, so these are h2s. v4 (same day, evening): the opening beat ("We put AI to
           work…") moved to the first hero and is gone from here, so the stage opens on Today; Build and Converse carry
           the owner's words. The last beat names intended outcomes, not results. -->
      <div class="c-lines">
        <div class="c-line is-on" data-beat="0">
          <p class="c-kicker c-kicker--hand">Today</p>
          <h2 class="c-head">Your business is growing. Your workload is growing with it.</h2>
          <p class="c-sub">Orders, replies and store updates are still manual.</p>
        </div>
        <div class="c-line" data-beat="1">
          <p class="c-kicker c-kicker--on">01 Build</p>
          <h2 class="c-head">Ecommerce built for higher conversions.</h2>
          <p class="c-sub">Conversion-focused stores and websites designed to turn more visitors into customers.</p>
        </div>
        <div class="c-line" data-beat="2">
          <p class="c-kicker c-kicker--on">02 Automate</p>
          <h2 class="c-head">Less manual work. More time to grow.</h2>
        </div>
        <div class="c-line" data-beat="3">
          <p class="c-kicker c-kicker--on">03 Converse</p>
          <h2 class="c-head">Better conversations. More opportunities to convert.</h2>
          <p class="c-sub">AI-powered replies on WhatsApp, chat and phone, with a human when one is needed.</p>
        </div>
        <div class="c-line" data-beat="4">
          <p class="c-kicker c-kicker--on">Ahead</p>
          <h2 class="c-head">More sales. Higher profit. Lower costs.</h2>
          <p class="c-sub">The outcomes we build toward: a more connected, efficient business.</p>
        </div>
      </div>
    </div>

    <div class="c-foot">
      <p class="c-chapter"><span id="chap-mk">${mark}</span><span id="chap-word">Today</span></p>
      <p class="c-scroll" aria-hidden="true">Scroll <b>↓</b></p>
      <div class="c-cta">
        <a class="c-btn" id="book" ${bookAttrs('hero')}>${cta.label} <span aria-hidden="true">→</span></a>
        <p class="c-micro">Free · 30 min · opens WhatsApp</p>
      </div>
    </div>
  </div>
</section>
<section class="hd-dB" id="offer" data-scheme="paper" data-cursor="Scroll" aria-labelledby="offer-title">
  <!-- The offer (v3, owner's brief §8 row 4): the free 30-minute audit, one screen, the call under it. The tower film and
       "Stay three steps ahead." that followed it are gone (owner, 2026-12-23: unnecessary scroll distance). -->
  <div class="hd-lead">
    <p class="hd-lead__label">Free AI growth audit</p>
    <h2 class="hd-lead__say" id="offer-title"><span>A free 30-minute call.</span> <span>You leave with your</span> <em>first three steps.</em></h2>
    <p class="hd-lead__sub">We go through your store, ads and workflows with you.</p>
    <div class="hd-lead__cta">
      <a class="c-btn" data-cta-primary ${bookAttrs('offer')}>${cta.labelHero} <span aria-hidden="true">→</span></a>
      <p class="c-micro">Free · 30 min · opens WhatsApp</p>
    </div>
  </div>
</section>
</div>`;
}

export function mount(el) { import('./run.js').then((m) => m.run(el)); }
