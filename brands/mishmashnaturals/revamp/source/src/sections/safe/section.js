// Shopify port: sections/chapter-safe.liquid (settings: chapter number, word, heading, sub-line; blocks: three steps,
// promise lines, consultants with name, credentials, years).
// Home 6 · 03 Safe: why kids needed their own (DESIGN-DIRECTION §5 Home row 6) · CRO H5, H6 (experts).
// Verbatim: H2 "Why Kids Needed Their Own Care & Makeup", "Because growing skin isn't baby skin — and it's not adult
// skin either." and the three steps The Problem / The Real Need / The Mishmash Way (content/home.md); "Mishmash is
// designed for play, expression, and safety — not adult beauty standards." (pages__5-reasons-why.md); "No parabens,
// sulphates or talc" and "AYUSH-approved formulas, made with plant-derived ingredients." (the product page's tile; the
// FAQ's precise AYUSH answer is in home 10, the FAQ, so it is not repeated here);
// "Expert-Guided & Child-Safe" with its line and the three consultants as the home page credits them (Dr. Era Singh's
// two descriptions conflict, and nobody's photo is supplied: one placeholder line). No consultant is ever quoted.
// Motion: §4.3 Puff type on "Safe"; the three steps rise in order ([data-reveal-group], 120 ms). The argument is never
// hidden behind a tap (no Turn It Over here, §4.5).
import { escapeHtml, keep, needsInput } from '../../lib/data.js';
import { chapterHead, mountChapter } from '../../lib/chapter.js';
import { gsap, drawOn, prefersReduced, whenNear } from '../../lib/motion.js';
import { icon } from '../../lib/icons.js';

const STEPS = [
  { n: '1', k: 'The Problem', h: 'Baby Products Are Too Mild. Adult Products Are Too Harsh.', t: 'Most brands ignore the 3–14 age gap, where kids want to explore — but their skin still needs protection.' },
  { n: '2', k: 'The Real Need', h: 'Kids Want To Play. Parents Want Safety.', t: "Makeup shouldn't mean irritation, redness, or worry. And care products should actually work for growing skin." },
  { n: '3', k: 'The Mishmash Way', h: "That's Why Mishmash Exists.", t: 'Gentle Ayurveda + modern science, created specifically for kids aged 3–14 — so playtime stays safe, fun, and worry-free.' },
];
// content/home.md "Expert-Guided & Child-Safe" (the home page's own credit lines)
const EXPERTS = [
  { name: 'Dr. S.P. Singh', ini: 'SP', cred: 'Ayurveda Consultant (BAMS) · Previous Founder Nagarjuna Pharmaceutical (Ayurvedic medicine & Personal Care)', yrs: '40 yrs Experience' },
  { name: 'Dr. Era Singh', ini: 'ES', cred: 'Ayurveda Consultant (BAMS) · Director & Practising Consultant at Guru Kripa Clinic', yrs: '40 yrs Experience' },
  { name: 'Dr. Umesh Aggarwal', ini: 'UA', cred: 'MD-Ayurveda Consultant (BAMS) · Nagarjun Ayurvedic Centre · Ex- President NIMA', yrs: '37 yrs Experience' },
];

export function render() {
  return `<section class="safe section" data-section="safe" data-chapter="safe" aria-labelledby="safe-h">
  <div class="container">
    ${chapterHead({ n: '03', word: 'Safe', title: 'Why Kids Needed Their Own Care & Makeup', sub: "Because growing skin isn't baby skin — and it's not adult skin either.", id: 'safe-h' })}
    <ol class="safe__steps" role="list" data-reveal-group="120" data-reveal-rail>
      ${STEPS.map((s) => `<li class="step" data-reveal>
        <p class="step__k"><span class="num step__n">${s.n}.</span> ${escapeHtml(s.k)}</p>
        <h3 class="step__h">${escapeHtml(s.h)}</h3>
        <p class="step__t">${keep(s.t)}</p>
      </li>`).join('\n      ')}
    </ol>
    <div class="safe__promise" data-reveal>
      <p class="safe__line">${escapeHtml('Mishmash is designed for play, expression, and safety — not adult beauty standards.')}</p>
      <ul class="safe__tags" role="list">
        <li class="safe__tag"><span class="safe__ic">${icon.sparkle()}</span>No parabens, sulphates or talc</li>
        <li class="safe__tag"><span class="safe__ic">${icon.sparkle()}</span>AYUSH-approved formulas, made with plant-derived ingredients.</li>
      </ul>
    </div>
    <div class="safe__experts">
      <h3 class="t-h4 safe__eh">Expert-Guided &amp; Child-Safe</h3>
      <p class="safe__el">Our formulations are reviewed by experienced Ayurvedic and dermatology consultants to ensure safety for children.</p>
      <ul class="safe__team" role="list" data-reveal-rail>
        ${EXPERTS.map((x) => `<li class="ex" data-reveal>
          <span class="ex__ini" aria-hidden="true">${x.ini}</span>
          <div><p class="ex__name">${escapeHtml(x.name)}</p><p class="ex__cred">${escapeHtml(x.cred)}</p><p class="ex__yrs">${escapeHtml(x.yrs)}</p></div>
        </li>`).join('\n        ')}
      </ul>
      <p class="safe__ni">${needsInput('photos and Dr. Era Singh’s credential line')}</p>
    </div>
  </div>
</section>`;
}

export function mount(el) { whenNear(el, () => mountChapter(el, { gsap, drawOn, prefersReduced })); }
