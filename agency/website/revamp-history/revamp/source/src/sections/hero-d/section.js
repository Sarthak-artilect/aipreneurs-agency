// hero-d: the home page's opening and hero (owner-approved hero test D, 2026-11-14; source and audits in
// design/hero-tests/, words in research/messaging/MESSAGING-FINDINGS.md rounds 6 to 8).
// The cover plays on a clock (logo in the middle, the headline under it in three lines, nothing else); then the word
// goes, the logo's mark shrinks to the middle and grows into the 3D logo of the main hero while the cover rises into the
// header band (one logo all the way through); then the main hero with the logo in 3D (click
// it: it blasts and the page scrolls on by itself), the offer, and the tower film growing to full screen.
// render() is plain markup (prerendered at build); mount() loads the choreography, and three.js only after first paint.
// The root also carries .hero__runway: the phone's sticky button (sections/sticky-cta) waits for the end of that element.
// Cursor disc (lib/cursor.js): the whole section is a "Scroll" zone; run.js makes the stage its own zone, "Hold to blast",
// while the pointer is on the logo. The offer and the film carry their own scheme so the disc's ink suits the surface.
import './section.css';
import { bookAttrs } from '../../lib/brand.js';
import { ROOT } from '../../lib/data.js';

export const name = 'hero-d';

export function render() {
  return `<div class="hd-root hero__runway" id="top" data-section="hero-d" data-scheme="night" data-scheme-manual data-cursor="Scroll">
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<g id="wmMark"><polygon points="20.09 0 9.07 0 6.2 0 2.97 0 7.73 2.6 22 26.93 5.53 69.19 0 71.66 4.57 71.66 5.63 71.66 18.47 71.66 35.89 26.93 20.09 0"/><polygon points="40.62 0 29.59 0 26.73 0 23.49 0 28.25 2.6 42.53 26.93 26.06 69.17 20.5 71.66 25.1 71.66 26.13 71.66 39 71.66 56.42 26.93 40.62 0"/><polygon points="50.12 0 47.26 0 44.02 0 48.79 2.6 63.06 26.94 52.25 54.72 47.66 57.23 51.28 57.23 53.76 57.23 65.17 57.23 76.95 26.94 61.15 0 50.12 0"/></g><g id="wmWord"><rect x="158.73" width="9.09" height="8.56"/><path d="M116.52,0h-4l2.66,2.93-23.9,53.55h10.12l6.49-14.67h29.84l6.49,14.67h10.28L129.3,0h-12.78ZM111.51,33.64l7.67-17.2,3.29-8.01h.67l3.29,8.01,7.67,17.2h-22.59Z"/><polygon points="156.03 14.49 158.73 17.46 158.73 56.48 167.83 56.48 167.83 14.49 158.73 14.49 156.03 14.49"/><g><path d="M203.91,0h-30.34l2.69,2.97v53.52h9.1v-17.03h18.55c12.56,0,21.16-7.25,21.16-19.73S216.47,0,203.91,0ZM203.07,31.28h-17.7V8.18h17.7c8.51,0,12.9,3.2,12.9,11.55s-4.39,11.55-12.9,11.55Z"/><path d="M253.91,13.74c-8.6,0-13.15,5.4-14.42,12.14h-.59v-11.3h-8.35s-2.69,0-2.69,0l2.69,2.97v38.93h9.1v-23.52c0-7.5,2.95-11.47,10.12-11.47,6.24,0,8.77,2.78,8.77,8.77v3.71h9.02v-5.48c0-7.93-4.13-14.75-13.66-14.75Z"/><path d="M294.2,13.74c-13.66,0-22.59,8.77-22.59,21.83,0,13.99,9.02,21.75,22.76,21.75,12.48,0,21.25-6.15,21.25-15.09v-.76h-9.1v.67c0,4.97-3.63,7.84-12.39,7.84-9.7,0-13.66-4.3-14-12.39h35.58c.25-1.26.34-2.44.34-3.96,0-12.73-8.85-19.9-21.83-19.9ZM307.44,32.54h-27.23c.51-7.5,4.55-11.63,13.83-11.63s13.4,3.71,13.4,11.47v.17Z"/><path d="M349.26,13.74c-10.62,0-16.19,6.74-17.45,13.83h-.59v-12.98h-8.34s-2.69,0-2.69,0l2.69,2.97v38.93h9.1v-20.74c0-9.11,4.13-13.83,13.32-13.83,8.68,0,12.22,3.96,12.22,11.8v22.76h9.11v-25.21c0-9.69-5.73-17.54-17.37-17.54Z"/><path d="M395.62,13.74c-13.66,0-22.59,8.77-22.59,21.83,0,13.99,9.02,21.75,22.76,21.75,12.48,0,21.25-6.15,21.25-15.09v-.76h-9.11v.67c0,4.97-3.62,7.84-12.39,7.84-9.69,0-13.66-4.3-13.99-12.39h35.57c.25-1.26.34-2.44.34-3.96,0-12.73-8.85-19.9-21.83-19.9ZM408.86,32.54h-27.23c.5-7.5,4.55-11.63,13.83-11.63s13.4,3.71,13.4,11.47v.17Z"/><path d="M499.91,13.74c-8.6,0-13.15,5.4-14.41,12.14h-.59v-11.3h-8.34s-2.69,0-2.69,0l2.69,2.97v38.93h9.1v-23.52c0-7.5,2.95-11.47,10.12-11.47,6.24,0,8.77,2.78,8.77,8.77v3.71h9.02v-5.48c0-7.93-4.13-14.75-13.66-14.75Z"/><path d="M544.17,33.3l-9.7-1.35c-6.32-.84-8.01-2.02-8.01-5.31,0-3.96,2.7-5.65,10.37-5.65,9.27,0,11.8,2.61,11.8,7.59v.51h9.02v-.25c0-9.95-7.76-15.09-20.57-15.09s-19.56,5.23-19.56,12.56,4.8,10.37,12.73,11.38l11.46,1.52c5.99.84,8.01,1.94,8.01,5.4,0,3.71-2.44,5.4-10.62,5.4-8.77,0-12.06-1.77-12.06-7.25v-.67h-9.1v.25c0,9.69,7.67,15.01,21.16,15.01,11.8,0,19.56-4.64,19.56-12.48,0-6.91-4.55-10.28-14.5-11.55Z"/><path d="M459.26,17.54v17.79c0,9.08-4.28,13.81-13.56,13.81s-12.47-3.96-12.47-11.79V14.59h-11.73l2.7,2.95v22.24c0,9.71,5.73,17.54,17.54,17.54,10.78,0,16.34-6.74,17.71-13.83h.49v12.99h8.35V14.59h-11.7l2.67,2.95Z"/></g></g>
<symbol id="wm" viewBox="0 0 558.67 71.66"><use href="#wmMark"/><use href="#wmWord"/></symbol>
<symbol id="mk" viewBox="0 0 183.23 179.18"><polygon points="51.62 0 26.09 0 19.46 0 11.97 0 22.99 6.01 56.03 62.35 12.81 173.46 0 179.18 10.58 179.18 13.04 179.18 42.76 179.18 88.18 62.35 51.62 0"/><polygon points="99.13 0 73.61 0 66.98 0 59.49 0 70.51 6.01 103.55 62.35 60.34 173.43 47.45 179.18 58.1 179.18 60.48 179.18 90.27 179.18 135.7 62.35 99.13 0"/><polygon points="121.13 0 114.51 0 107.01 0 118.04 6.02 151.08 62.37 126.76 124.89 116.14 130.68 124.51 130.68 130.26 130.68 156.66 130.68 183.23 62.37 146.67 0 121.13 0"/></symbol>
</defs></svg>
<div class="hd-cover" id="cover">
  <div class="hd-cover__bg" id="coverBg"></div>
  <div class="hd-cover__big" id="big">
    <div class="hd-cover__stack" id="stack">
      <div class="hd-cover__wm" id="bigWm"><svg viewBox="0 0 558.67 71.66" role="img" aria-label="The AiPreneurs"><use id="cwMark" href="#wmMark"/><use id="cwWord" href="#wmWord"/></svg></div>
      <h1 class="hd-cover__h" id="h1"><span class="hd-ln"><span>We put AI</span></span> <span class="hd-ln"><span>to work for</span></span> <span class="hd-ln"><span>growing brands.</span></span></h1>
    </div>
  </div>
  <div class="hd-band" id="band">
    <div class="hd-band__track" id="track" aria-hidden="true"></div>
    <a class="hd-band__cta" ${bookAttrs("hero-header")}>Book a free call</a>
  </div>
</div>
<!-- the cover's logo mark on its way to the stage: it leaves the wordmark, comes to the middle and grows into the 3D logo -->
<div class="hd-fly" id="fly" aria-hidden="true"><svg class="hd-fly__glow" viewBox="0 0 183.23 179.18"><use href="#mk"/></svg><svg class="hd-fly__ink" viewBox="0 0 183.23 179.18"><use href="#mk"/></svg><svg class="hd-fly__brand" viewBox="0 0 183.23 179.18"><use href="#mk"/></svg></div>
<section class="hd-hero hd-dA" id="hero">
  <div class="hd-stage" id="stage">
    <canvas id="gl" aria-hidden="true"></canvas>
    <canvas id="fx" aria-hidden="true"></canvas>
    <div class="hd-fallback" id="fallback" hidden><svg viewBox="0 0 183.23 179.18"><use href="#mk"/></svg></div>
    <div class="hd-s2" id="s2">
      <div class="hd-s2__head" id="s2head">
        <p class="hd-s2__eyebrow">AI services agency for D2C brands</p>
        <h2 class="hd-s2__title" id="s2t"><span>We make brands</span><span>stand out differently.</span></h2>
        <p class="hd-s2__sub" id="s2sub">We help growing brands scale with Shopify development, conversion-focused UI/UX, ecommerce branding, and performance optimization.</p>
        <div class="hd-s2__cta" id="s2cta">
          <a class="hd-btn hd-s2__btn" id="s2btn" ${bookAttrs("hero")}>Book a free call <i aria-hidden="true">→</i></a>
          <p class="hd-s2__note">Free call. Free working demo. Then you decide.</p>
        </div>
      </div>
      <div class="hd-s2__tips" id="s2tips">
        <span class="hd-s2__scroll" aria-hidden="true"><i>↓</i><span>Scroll</span></span>
        <p class="hd-s2__hint" id="s2hint">
          <span id="tipTouch"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 1L4 13.5h6.2L8.5 23 20 9.5h-6.6z"/></svg> <span><b id="touchWord">Touch</b> the lines</span></span>
          <span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1l2.2 6.3L20 4.6l-2.9 5.8L23 12l-5.9 1.6L20 19.4l-5.8-2.7L12 23l-2.2-6.3L4 19.4l2.9-5.8L1 12l5.9-1.6L4 4.6l5.8 2.7z"/></svg> <span id="blastTip"><b>Hold</b> to blast</span></span>
        </p>
      </div>
      <!-- The three ways in, one per chevron. Lines are the site's own (lib/content.js: pillars). On phones only the three names show, as chips. -->
      <ul class="hd-s2__fixes" id="s2fixes">
        <li><b><i>01</i>Build</b><span>Shopify stores, websites and apps.</span></li>
        <li><b><i>02</i>Automate</b><span>Workflows, WhatsApp, chatbots and AI calling, with a person to hand over to.</span></li>
        <li><b><i>03</i>Grow</b><span>Performance marketing checked against real orders. AI content and video ads.</span></li>
      </ul>
    </div>
  </div>
</section>
<section class="hd-dB" id="filmSec" data-scheme="paper" data-scheme-manual>
  <div class="hd-lead">
    <p class="hd-lead__label">Free AI growth audit</p>
    <p class="hd-lead__say"><span>A free 30-minute call.</span> <span>You leave with your</span> <em>first three steps.</em></p>
  </div>
  <div class="hd-grow" id="grow" data-scheme="night" data-scheme-manual>
    <div class="hd-grow__pin">
      <div class="hd-frame" id="frame">
        <video id="film" muted loop playsinline preload="metadata" poster="${ROOT}media/hero-f1-2400.webp"></video>
        <div class="hd-scrim"></div>
        <div class="hd-end" id="end">
          <h2 class="hd-end__title">Stay three steps ahead.</h2>
          <a class="hd-btn" ${bookAttrs("hero-film")}>Book a free call</a>
        </div>
      </div>
    </div>
  </div>
</section>
</div>`;
}

export function mount() { import('./run.js'); }
