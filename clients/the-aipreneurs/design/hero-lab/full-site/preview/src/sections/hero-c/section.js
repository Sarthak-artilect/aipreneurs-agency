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
import { ROOT } from '../../lib/data.js';
import { MARK_POLYGONS, MARK_VIEWBOX, wordmarkSvg } from '../../lib/logo.js';

export const name = 'hero-c';

// The mark, one <polygon> per chevron, so the chapter tag can light them one at a time.
const mark = `<svg viewBox="${MARK_VIEWBOX}" aria-hidden="true" focusable="false">${MARK_POLYGONS.map((p, i) => `<polygon class="mk mk--${i + 1}" points="${p}"/>`).join('')}</svg>`;

export function render() {
  return `<div class="hc-root hero__runway" id="top" data-section="hero-c">
<!-- The opening (restored 2026-12-12, owner's brief): hero-d's green cover as the live site plays it. Brand green, the
     wordmark first, then the headline one line at a time on a clock; then the cover rises off the top and uncovers the
     stage (Today, black). Any wheel, touch, key or scroll hurries it. Reduced motion, no script, or a page opened
     part-way down: no cover. The headline here is decorative (aria-hidden): the page's h1 is the stage's own. -->
<div class="hd-cover" id="cover" aria-hidden="true">
  <div class="hd-cover__bg" id="coverBg"></div>
  <div class="hd-cover__big">
    <div class="hd-cover__stack">
      <div class="hd-cover__wm" id="bigWm">${wordmarkSvg()}</div>
      <p class="hd-cover__h" id="coverH"><span class="hd-ln"><span>We put AI</span></span> <span class="hd-ln"><span>to work for</span></span> <span class="hd-ln"><span>growing brands.</span></span></p>
    </div>
  </div>
</div>
<section class="c-hero" id="hero" data-scheme="night" data-scheme-manual data-cursor="Scroll" aria-label="What we do">
  <div class="c-stage" id="stage" data-n="1">
    <p class="c-word is-on" data-w="1" aria-hidden="true">Today</p>
    <p class="c-word" data-w="2" aria-hidden="true">Next</p>
    <p class="c-word" data-w="3" aria-hidden="true">Ahead</p>
    <canvas id="scene" aria-hidden="true"></canvas>

    <div class="c-copy">
      <div class="c-lines">
        <div class="c-line is-on" data-beat="0">
          <p class="c-kicker">AI services agency for D2C brands</p>
          <h1 class="c-head">We put AI to work for growing brands.</h1>
          <p class="c-sub">We build your store, automate the manual work and answer your customers.</p>
        </div>
        <div class="c-line" data-beat="1">
          <p class="c-kicker c-kicker--hand">Today</p>
          <h2 class="c-head">Your business is growing. Your workload is growing with it.</h2>
          <p class="c-sub">Manual processes, missed sales opportunities and repetitive customer queries limit how efficiently you can scale.</p>
        </div>
        <div class="c-line" data-beat="2">
          <p class="c-kicker c-kicker--on">01 Build</p>
          <h2 class="c-head">Stores and websites that work for your brand.</h2>
          <p class="c-sub">Conversion-focused ecommerce experiences designed around your products and customers.</p>
        </div>
        <div class="c-line" data-beat="3">
          <p class="c-kicker c-kicker--on">02 Automate</p>
          <h2 class="c-head">Less manual work. More time to grow.</h2>
          <p class="c-sub">We automate repetitive tasks and everyday business operations.</p>
        </div>
        <div class="c-line" data-beat="4">
          <p class="c-kicker c-kicker--on">03 Converse</p>
          <h2 class="c-head">Every customer conversation matters.</h2>
          <p class="c-sub">AI-powered assistance across WhatsApp, chat and phone, with a human when one is needed.</p>
        </div>
        <div class="c-line" data-beat="5">
          <p class="c-kicker c-kicker--on">Ahead</p>
          <h2 class="c-head">More sales. Higher profit. Lower costs.</h2>
          <p class="c-sub">A more connected, efficient business, built to scale.</p>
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
<section class="hd-dB" id="filmSec" data-scheme="paper" data-scheme-manual data-cursor="Scroll">
  <!-- The offer and the tower film: hero-d's markup, unchanged but for the button label (the site's one label, lib/brand.js). -->
  <div class="hd-lead">
    <p class="hd-lead__label">Free AI growth audit</p>
    <p class="hd-lead__say"><span>A free 30-minute call.</span> <span>You leave with your</span> <em>first three steps.</em></p>
    <p class="hd-lead__sub">We go through your store, ads and workflows with you.</p>
  </div>
  <div class="hd-grow" id="grow" data-scheme="night" data-scheme-manual>
    <div class="hd-grow__pin">
      <div class="hd-frame" id="frame">
        <video id="film" muted loop playsinline preload="metadata" poster="${ROOT}media/hero-f1-2400.webp"></video>
        <div class="hd-scrim"></div>
        <div class="hd-end" id="end">
          <h2 class="hd-end__title">Stay three steps ahead.</h2>
          <a class="hd-btn" ${bookAttrs('hero-film')}>${cta.label}</a>
        </div>
      </div>
    </div>
  </div>
</section>
</div>`;
}

export function mount(el) { import('./run.js').then((m) => m.run(el)); }
