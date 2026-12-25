// Shopify port: sections/main-collection-banner.liquid (collection.title, collection.description, products_count; the
// passage is a block with three words, each with a product image). Collection 1 (DESIGN-DIRECTION §5 Collection row 1;
// CRO-SPEC C1, S8, §5).
// One row above the passage: the breadcrumb "Home / Shop all", then the count line "Nasal strips, mouth tape, sleep and
// recovery · 9 products" (count from source/collections.json frontpage) and, from 768 px, the collection's own description
// verbatim (source/content/collections__frontpage.md). On phones the count sits at the end of the breadcrumb row and the
// description closes the grid (collection-grid .cgrid__desc), so row 1 stays high.
// The passage IS the headline: the band's words are the page's h1 "Breathe · Sleep · Recover" (owner decision 2), so the
// title is said once, at the band's size, and the first row of cards moves up a full H1 row.
// A product passage (§4.2 collection variant): a full-bleed cyan band with a fixed height (row 1 never moves). Under the
// words stand the three strip pouches (the line-up cut-outs, scripts/lineup-cutouts.mjs, cut above every badge row, so no
// hold-time badge is ever readable) on the band's bottom edge. Desktop: one line, each pouch under its word. Phones: the
// three words stacked (owner decision 2) and the three pouches in a row under them.
// The opening plays once on its own at first paint (calm until touched: a timer, never a scroll), ~1.0 s on --ease-lift:
// the surface opens from a narrow passage (scaleX → 1), the words widen on Archivo's wdth axis (62 → 125, written only when
// the rounded value changes), and the pouches part from the centre, where they start overlapped (--t 1 → 0: CSS places
// them, so first paint already shows the start frame). Nothing moves after it. Same timeline on phones and desktop
// (gsap.matchMedia); only the distances differ (CSS). Reduced motion: open passage, words at wdth 100, pouches in place.
// The pouch images are decorative (alt ""): the same three strips are named, priced and pictured in the grid below.
import { escapeHtml, linkAttrs, getCollection, countOf, img } from '../../lib/data.js';
import { gsap, mm, prefersReduced, PIN_MQ, PHONE_MQ } from '../../lib/motion.js';

// Word → the strip pouch that stands under it (line-up cut-outs, 320 w: ≤ 160 CSS px at DPR 2).
const WORDS = [
  { w: 'Breathe', pouch: 'pureflow-nasal-strips-10' },
  { w: 'Sleep', pouch: 'pureflow-nasal-strips-classic-1' },
  { w: 'Recover', pouch: 'pureflow-junior-nasal-strips-1' },
];
// collections__frontpage.md: "Discover PureFlow essentials designed to help you breathe better, sleep deeper and recover stronger."
const DESCRIPTION = (getCollection('frontpage')?.description_text || '').trim();

export function render() {
  const n = countOf('frontpage');
  return `
<section class="chead" data-section="collection-head" aria-labelledby="chead-h">
  <div class="container chead__in">
    <nav class="chead__crumb" aria-label="Breadcrumb">
      <ol role="list"><li><a ${linkAttrs('/')}>Home</a></li><li aria-current="page">Shop all</li></ol>
    </nav>
    <span class="chead__n t-mono" aria-hidden="true">${n}&nbsp;products</span>
    <p class="chead__text"><span class="chead__count">Nasal strips, mouth tape, sleep and recovery&nbsp;· <span class="t-mono">${n}&nbsp;products</span>.</span><span class="chead__desc"> ${escapeHtml(DESCRIPTION)}</span></p>
  </div>
  <div class="chead__channel">
    <span class="chead__surface" aria-hidden="true"></span>
    <h1 class="chead__words" id="chead-h">${WORDS.map(({ w, pouch }, i) => `${i ? '<span class="chead__sep"> · </span>' : ''}<span class="chead__w">${w}<img class="chead__pouch" data-i="${i}" src="${img(`${pouch}-lineup-w320.webp`)}" width="320" height="211" alt="" fetchpriority="low" decoding="async"></span>`).join('')}</h1>
  </div>
</section>`;
}

export function mount(el) {
  const surface = el.querySelector('.chead__surface');
  const words = el.querySelector('.chead__words');
  let last = '';
  const wdth = (v) => { const s = `"wdth" ${Math.round(v)}`; if (s !== last) { last = s; words.style.fontVariationSettings = s; } };
  if (prefersReduced()) { wdth(100); return; }
  // The opening: once, on a timer, at first paint (both breakpoints, the same feel). A scroll during it changes nothing:
  // the channel has a fixed height, so the content below never moves.
  mm.add({ desk: PIN_MQ, phone: PHONE_MQ }, () => {
    const state = { w: 62 };
    last = ''; wdth(62);
    // The narrow passage holds the condensed words and the overlapped pouches with room to spare.
    const from = Math.min(1, Math.max(0.3, (Math.max(words.offsetWidth, 200) + 64) / (surface.offsetWidth || 1)));
    const tl = gsap.timeline({ defaults: { ease: 'lift' }, delay: 0.1 })
      .fromTo(surface, { scaleX: from }, { scaleX: 1, duration: 0.9 }, 0)
      .to(state, { w: 125, duration: 1.0, onUpdate: () => wdth(state.w) }, 0.05)
      .fromTo(words, { '--t': 1 }, { '--t': 0, duration: 1.0 }, 0.05);
    return () => { tl.kill(); gsap.set(surface, { clearProps: 'transform' }); words.style.removeProperty('--t'); };
  });
}
