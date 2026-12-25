// Home page: sections in order (DESIGN-DIRECTION §5 Home, rows 1–14; the footer is the shell's). Mirrors a Shopify
// templates/index.json. mount() adds the page-level pieces: the sticky phone bar (S7) and the flow line (§4.3).
import * as hero from '../sections/hero-wide-open/section.js';
import * as trust from '../sections/trust-strip/section.js';
import * as finder from '../sections/finder/section.js';
import * as range from '../sections/range-rail/section.js';
import * as chapter from '../sections/chapter-band/section.js';
import * as measured from '../sections/measured/section.js';
import * as proof from '../sections/proof/section.js';
import * as offers from '../sections/offers/section.js';
import * as words from '../sections/in-our-words/section.js';
import * as faq from '../sections/faq/section.js';
import * as capture from '../sections/capture/section.js';
import * as closing from '../sections/closing/section.js';
import '../sections/hero-wide-open/section.css';
import '../sections/trust-strip/section.css';
import '../sections/finder/section.css';
import '../sections/range-rail/section.css';
import '../sections/chapter-band/section.css';
import '../sections/measured/section.css';
import '../sections/proof/section.css';
import '../sections/offers/section.css';
import '../sections/in-our-words/section.css';
import '../sections/faq/section.css';
import '../sections/capture/section.css';
import '../sections/closing/section.css';
import './home.css';
import { escapeHtml, formatPrice } from '../lib/data.js';
import { cardData } from '../lib/catalogue.js';
import { mountBar } from '../lib/sticky-bar.js';
import { gsap, ScrollTrigger, prefersReduced } from '../lib/motion.js';

export const sections = [
  hero,
  finder,
  range,
  trust,
  { section: chapter, data: { chapter: 'perform' } },
  { section: chapter, data: { chapter: 'breathe' } },
  { section: chapter, data: { chapter: 'recover' } },
  measured,
  proof,
  words,
  capture,
  offers,
  faq,
  closing,
];

export function mount(app) {
  /* ---- S7 sticky phone bar (a real add, as on the product page): on once the hero CTA has scrolled out; off again
     while the combo, newsletter or closing button is on screen ---- */
  const tpl = document.createElement('template');
  const pro = cardData('pureflow-nasal-strips');
  const payload = { handle: pro.handle, title: pro.title, price: pro.price, size: 'Black / 10 Strips', img: pro.img?.small || null, qty: 1 };
  tpl.innerHTML = `<aside class="sbar sbar--pdp" data-sbar aria-label="Add to bag" aria-hidden="true">
  <span class="seam" aria-hidden="true"></span>
  <div class="sbar__in">
    <p class="sbar__meta"><span>Pro strips</span><span>Black · 10 strips</span></p>
    <button class="btn btn--solid sbar__main" type="button" data-add="${escapeHtml(JSON.stringify(payload))}" data-track="home_bar_add_to_bag">Add to bag · <span class="t-mono">${formatPrice(pro.price)}</span></button>
  </div>
</aside>`.trim();
  const bar = tpl.content.firstElementChild;
  document.body.append(bar);
  // Quiet while another solid ask is on screen (CRO ★2: one solid button per phone screen).
  mountBar(bar, app.querySelector('.wo__cta'), { quiet: '.offer__btn.btn--solid, .close__btn' });

  /* ---- §4.3 The flow line: a 3 px flow line in the left gutter, from the hero's end to the closing CTA ---- */
  const hero = app.querySelector('.wo');
  const close = app.querySelector('.close__cta');
  if (!hero || !close) return;
  const line = document.createElement('div');
  line.className = 'flowline';
  line.setAttribute('aria-hidden', 'true');
  line.innerHTML = '<span class="flowline__fill"></span>';
  app.prepend(line);
  let last = '';
  const place = () => {
    const a = app.getBoundingClientRect().top; // positions inside #app (position: relative); none of these is transformed
    const hb = hero.getBoundingClientRect(), cb = close.getBoundingClientRect();
    const top = Math.round(hb.bottom - a);
    const h = Math.max(0, Math.round(cb.top + cb.height * 0.4 - a - top));
    const s = `${top}|${h}`;
    if (s === last) return; // write only when the geometry changes
    last = s;
    line.style.top = `${top}px`;
    line.style.height = `${h}px`;
  };
  place();
  ScrollTrigger.addEventListener('refreshInit', place);
  if (prefersReduced()) return; // drawn in full
  // The fill's tip rides the middle of the screen and stops when the scroll stops.
  gsap.fromTo(line.firstElementChild, { scaleY: 0 }, {
    scaleY: 1, ease: 'none',
    scrollTrigger: { trigger: line, start: 'top center', end: 'bottom center', scrub: true },
  });
}
