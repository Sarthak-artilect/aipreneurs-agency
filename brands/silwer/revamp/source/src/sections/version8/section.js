// Shopify port: sections/version-eight.liquid (settings: heading, two richtext lines, side-profile image, founder blocks
// with a photo picker; tester-note blocks: quote, name, city, tag, pin = toe | heel | none with x/y anchor settings).
// Home 6 · Version 8 (CRO H8, H6 testers; DESIGN-DIRECTION §4.4, quiet). The brand's own story lines
// (content/pages__our-story.md), the three founders by name and role on one line (one placeholder for their photos),
// and the tester notes from content/home.md, each tagged as the text allows: "Tester · prototype pair" only where the
// tester says so (Manoj: "an early pair"; Ashok: "the test pairs"), plain "Tester" otherwise (lib/curation.js).
// Only Manoj (toe box) and Rohit (heel) name a part, so only they are pinned to the shoe; Vimal and Ashok sit in a
// two-card rail under it, unpinned (pinning them would invent a fix). The shoe is the series' side profile, not "the
// fixed pair": the alt names the parts, never a colourway.
// Desktop: the profile in the middle (≤ 440 px), Manoj's note in the left column at the toe and Rohit's in the right
// column at the heel, each with a short horizontal slate leader (≤ 160 px) to a ring on its part, drawn once (600 ms)
// as the figure comes half into view; Vimal and Ashok in a row below. Phone: the profile sticks at the top (≤ 30 % of
// the screen) while Manoj's and Rohit's notes scroll under it; each note crossing 55 % of the screen rings its part
// (reversible); then the two-card rail. Reduced motion: rings and leaders drawn.
import { escapeHtml, img, needsInput, liveAttrs, liveMark } from '../../lib/data.js';
import { livePages } from '../../lib/brand.js';
import { VERSION8, TESTERS } from '../../lib/curation.js';
import { ScrollTrigger, mm, PHONE_MQ, WIDE_MQ, prefersReduced } from '../../lib/motion.js';

// Anchors on the 1200 × 760 crop (active-side-1200 / -780 share it): toe box and heel counter (checked by eye)
const PINS = { toe: [255, 470], heel: [1045, 385] };
const VB = '0 0 1200 760';
const R = 30; // ring radius in crop px

const note = (t) => `<li class="v8__note${t.pin ? ` v8__note--${t.pin}` : ''}"${t.pin ? ` data-v8-note="${t.pin}"` : ''} data-reveal>
      <p class="v8__tag">${escapeHtml(t.tag)}${t.pin ? ` · <span class="v8__part">${escapeHtml(t.label)}</span>` : ''}</p>
      <blockquote class="v8__q"><p>“${escapeHtml(t.text)}”</p></blockquote>
      <p class="v8__who">${escapeHtml(t.name)}, ${escapeHtml(t.city)}</p>
    </li>`;

const rings = () => Object.entries(PINS).map(([k, [x, y]]) => `<g class="v8__pin v8__pin--${k}" data-pin="${k}">
        <path class="v8__lead" pathLength="1" d="M${x} 760 L${x} ${y + R + 4}"/>
        <circle class="v8__ring" pathLength="1" cx="${x}" cy="${y}" r="${R}"/>
        <circle class="v8__dot" cx="${x}" cy="${y}" r="7"/>
      </g>`).join('');

export function render() {
  const pinned = TESTERS.filter((t) => t.pin), loose = TESTERS.filter((t) => !t.pin);
  const founders = VERSION8.founders.map((f) => `<span class="v8__f"><span class="v8__fname">${escapeHtml(f.name)}</span> <span class="v8__frole">${escapeHtml(f.role)}</span></span>`).join('<span class="v8__fsep" aria-hidden="true"> · </span>');
  return `<section class="v8 section" id="version-8" aria-labelledby="v8-h">
  <div class="container">
    <header class="v8__head">
      <p class="t-eyebrow"><span class="num">03</span> · Version 8</p>
      <h2 class="t-h2 v8__h" id="v8-h">${escapeHtml(VERSION8.h2)}</h2>
      <p class="v8__lede">${escapeHtml(VERSION8.complaints)} ${escapeHtml(VERSION8.eighth)}</p>
    </header>
    <p class="v8__founders"><span class="v8__flabel">Founders</span> ${founders}</p>
    <p class="v8__ph">${needsInput('Founder photos')} <a class="link" ${liveAttrs(livePages.ourStory.path)} data-track="home_v8_story">Our Story${liveMark()}</a></p>

    <div class="v8__fig" data-v8-fig>
      <div class="v8__panel" data-v8-panel>
        <img class="v8__img" src="${img('parts/active-side-780.webp')}" srcset="${img('parts/active-side-780.webp')} 780w, ${img('parts/active-side-1200.webp')} 1200w" sizes="(min-width: 1024px) 440px, 100vw" width="1200" height="760" alt="A Silwer Active shoe in side view, its toe box and its heel marked" loading="lazy" decoding="async">
        <svg class="v8__svg" viewBox="${VB}" preserveAspectRatio="none" aria-hidden="true" focusable="false">${rings()}</svg>
      </div>
      <ul class="v8__notes" role="list" aria-label="Tester notes on the toe box and the heel" data-reveal-group="120">
    ${pinned.map(note).join('\n    ')}
      </ul>
      <svg class="v8__leaders" data-v8-leaders aria-hidden="true" focusable="false"><path data-v8-lead="toe" pathLength="1" d="M0 0"/><path data-v8-lead="heel" pathLength="1" d="M0 0"/></svg>
    </div>
    <ul class="v8__more" role="list" aria-label="More tester notes" data-reveal-group="120" data-reveal-rail>
    ${loose.map(note).join('\n    ')}
    </ul>
  </div>
</section>`;
}

const rel = (el, root) => { const a = el.getBoundingClientRect(), b = root.getBoundingClientRect(); return { x: a.left - b.left, y: a.top - b.top, w: a.width, h: a.height }; };

export function mount(el) {
  const fig = el.querySelector('[data-v8-fig]');
  const panel = el.querySelector('[data-v8-panel]');
  if (prefersReduced()) { el.classList.add('is-still'); panel.classList.add('is-toe', 'is-heel'); return; }

  // Phone: the two pinned notes under the sticky profile ring their part as they cross 55 % of the screen
  mm.add(PHONE_MQ, () => {
    const set = (pin) => { panel.classList.toggle('is-toe', pin === 'toe'); panel.classList.toggle('is-heel', pin === 'heel'); };
    const sts = [...el.querySelectorAll('[data-v8-note]')].map((n) => ScrollTrigger.create({
      trigger: n, start: 'top 55%', end: 'bottom 55%',
      onToggle: (s) => { if (s.isActive) set(n.dataset.v8Note); },
    }));
    const clear = ScrollTrigger.create({ trigger: fig, start: 'top 55%', end: 'bottom 55%', onLeaveBack: () => set(null) });
    return () => { sts.forEach((s) => s.kill()); clear.kill(); set(null); };
  });

  // Desktop: a short horizontal leader from each side note to the ring on its part, drawn once at half visibility
  mm.add(WIDE_MQ, () => {
    const svg = el.querySelector('[data-v8-leaders]');
    const draw = () => {
      const P = rel(panel, fig);
      svg.setAttribute('viewBox', `0 0 ${Math.round(fig.offsetWidth)} ${Math.round(fig.offsetHeight)}`);
      const r = (R / 1200) * P.w;
      Object.entries(PINS).forEach(([k, [x, y]]) => {
        const n = el.querySelector(`.v8__note--${k}`); if (!n) return;
        const N = rel(n, fig);
        const ax = P.x + (x / 1200) * P.w, ay = P.y + (y / 760) * P.h;
        const toe = k === 'toe';
        const sx = toe ? N.x + N.w + 8 : N.x - 8;
        const ex = toe ? ax - r - 2 : ax + r + 2;
        el.querySelector(`[data-v8-lead="${k}"]`).setAttribute('d', `M${sx.toFixed(1)} ${ay.toFixed(1)} L${ex.toFixed(1)} ${ay.toFixed(1)}`);
      });
    };
    draw();
    const ro = new ResizeObserver(draw); ro.observe(fig);
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { fig.classList.add('is-drawn'); panel.classList.add('is-toe', 'is-heel'); io.disconnect(); } }, { threshold: 0.5 });
    io.observe(panel);
    return () => { ro.disconnect(); io.disconnect(); fig.classList.remove('is-drawn'); panel.classList.remove('is-toe', 'is-heel'); };
  });
}
