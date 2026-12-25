// Shopify port: sections/hour-picks.liquid (two collection settings: nine_am, nine_pm; tabs toggle in place).
// Home §5 row 6, signature §4.4. Lists from lib/curation.js (NINE_AM / NINE_PM, each with its source sentence).
// Intro lines: short verbatim brand lines about the whole range, not about named products, so no card looks endorsed
// by a sentence that doesn't name it (fact-check L2). 9 AM: source/content/home.md. 9 PM: source/content/pages__about-us.md.
// The cards carry the product names. Motion: the toggle crossfades the rail in place (--t-base). Phone: snap rail.
import { NINE_AM, NINE_PM, NINE_PM_PHOTO } from '../../lib/curation.js';
import { productCard } from '../../lib/card.js';
import { crossfade, meterFill } from '../../lib/motion.js';
import { linkAttrs } from '../../lib/data.js';
import { railArrows, mountRailArrows } from '../../lib/rail.js';

const STATES = {
  am: {
    label: '9 AM', handles: NINE_AM,
    line: 'They hold up through a full day in Indian heat and humidity.',
  },
  pm: {
    label: '9 PM', handles: NINE_PM,
    line: 'Ready for a big day. Ready for a casual brunch. Ready to wear that dress.',
  },
};

const rail = (key) => `<div class="rail hour__rail" id="hour-rail" data-rail="${key}">${STATES[key].handles.map((h) => productCard(h, { reveal: false, photo: NINE_PM_PHOTO[h] || 1 })).join('')}</div>`;

export function render() {
  return `
<section class="hour section" aria-labelledby="hour-title">
  <div class="container">
    <header class="section-head section-head--row hour__head">
      <div class="hour__intro">
        <p class="t-eyebrow">Picks by the hour</p>
        <h2 class="t-h2" id="hour-title">What does your day need?</h2>
      </div>
      <div class="hour__toggle" role="group" aria-label="Show picks for">
        <button class="chip hour__btn" type="button" aria-pressed="true" data-hour="am"><span class="hour__dot" aria-hidden="true"></span>9 AM</button>
        <button class="chip hour__btn" type="button" aria-pressed="false" data-hour="pm"><span class="hour__dot hour__dot--pm" aria-hidden="true"></span>9 PM</button>
      </div>
    </header>
    <div class="hour__stage" data-reveal>
      <p class="hour__line t-small" id="hour-line" data-hour-line>${STATES.am.line}</p>
      <div class="hour__slot" aria-live="polite" data-hour-slot>${rail('am')}</div>
    </div>
    <div class="hour__all rail-foot">
      <a class="btn btn--ghost btn--sm" ${linkAttrs('/collections/all-products')}>Shop all</a>
      ${railArrows('picks by the hour', 'hour-rail')}
    </div>
  </div>
</section>`;
}

export function mount(el) {
  const btns = [...el.querySelectorAll('[data-hour]')];
  const stage = el.querySelector('.hour__stage');
  const slot = el.querySelector('[data-hour-slot]');
  const line = el.querySelector('[data-hour-line]');
  // Desktop arrows (>=768 px); re-bound after each toggle because the rail is re-rendered.
  const rebind = mountRailArrows(el, () => slot.querySelector('.rail'));
  let current = 'am';
  btns.forEach((b) => b.addEventListener('click', () => {
    const next = b.dataset.hour;
    if (next === current) return;
    current = next;
    btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    crossfade(stage, () => {
      slot.innerHTML = rail(next);
      line.textContent = STATES[next].line;
      stage.dataset.state = next;
      meterFill(slot);
      rebind();
    });
  }));
}
