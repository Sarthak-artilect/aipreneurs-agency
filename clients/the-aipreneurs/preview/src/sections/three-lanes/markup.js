// Port: static HTML block in index.html (default target: static HTML on Vercel, BRIEF A8 still open); on Shopify,
// sections/three-lanes.liquid with the SVG inline and lanes.js + section.js as theme assets.
//
// The Three Lanes (DD §5 row 4, §4.2 M1; COPY.md Home row 4 + "Three Lanes copy"). PURE module: no DOM, no GSAP, only
// relative imports, so vite.config.js prerenders it into index.html at build time (law 1: the hero text, the inline »»
// and the idle lane tops are in the HTML at first paint; law 13: LCP = H1).
// The markup is the POSTER: lanes fully drawn and straight, rings idle, the human node seated on the plan card.
// section.js turns it into the scroll moment (or into the reduced-motion end state: lanes bent into the node, checks
// found). Words only inside .lane, .check and .plan-card (law 5). "30-min call" lives on .human-node, a sibling.
import { lanesMarkup, ICON, footAt } from '../../lib/lanes-geom.js';
import { primaryCta, prefill, waHref } from '../../lib/offer.js';

/** Phone-first canvas, in stage units (DD §4.2 phone stage frame, tightened so the caption fits under it). */
export const CANVAS = { width: 390, height: 560 };
const ICON_SIZE = 64;
export const ICON_AT = { x: CANVAS.width / 2 - (ICON_SIZE * ICON.width / ICON.height) / 2, y: 8, size: ICON_SIZE };
/** Node centre = canvas bottom + half the 56-unit ring, so the lanes meet the ring that sits under the canvas. */
export const NODE = { x: 195, y: CANVAS.height + 28 };
const COLUMN = { store: 81, ads: 195, workflows: 309 };
const FAN = 124; // along-position where each lane reaches its column
const LABEL_Y = 132; // lane labels (STORE · ADS · WORKFLOWS)
const CHECK_Y = [236, 350]; // check rings (max 2 per lane in M1)
const BEND_FROM = 430;

/** COPY.md "Three Lanes copy" (C37: owner-confirmed at the gate 2026-10-28). */
export const LANES = [
  { id: 'store', label: 'Store', checks: ['product pages', 'checkout'] },
  { id: 'ads', label: 'Ads', checks: ['ad creative', 'tracking'] },
  { id: 'workflows', label: 'Workflows', sub: 'work your team does by hand', checks: ['order follow-up', 'support replies'] },
];
export const COPY = {
  h2: '“Will AI really work for our business?”', // verbatim, the audience's question (B3)
  sub: 'That’s what the call is for. We look at three things, with you.',
  caption: 'What we look at on the call. An illustration, not your results.',
  nodeLines: ['30-min call', 'with us'],
  planTitle: 'Your action plan',
  planLine: 'What to fix or automate first.',
  planState: 'in your plan',
  honest: 'Not sure AI fits? You still leave with a plan, even if the answer is “not yet”.',
  olLabel: 'What the call looks at',
};

const pct = (n, of) => `${Math.round((n / of) * 10000) / 100}%`;

export function laneGeometry() {
  return LANES.map((l) => ({
    id: l.id,
    geom: { layout: 'down', foot: footAt(l.id, ICON_AT), lane: COLUMN[l.id], fan: FAN, bendFrom: BEND_FROM, end: CANVAS.height, node: NODE },
    checks: CHECK_Y.map((at) => ({ at })),
  }));
}

function overlays() {
  const labels = LANES.map((l) => `<p class="lanes__label" data-lane="${l.id}" style="left:${pct(COLUMN[l.id], CANVAS.width)};top:${pct(LABEL_Y, CANVAS.height)}">
        <span class="t-lane">${l.label}</span>${l.sub ? `<span class="lanes__sub">${l.sub}</span>` : ''}
      </p>`).join('\n      ');
  const checks = LANES.map((l) => l.checks.map((c, i) => `<p class="lanes__check check" data-lane="${l.id}" data-check="${i}" data-state="idle" style="left:${pct(COLUMN[l.id], CANVAS.width)};top:${pct(CHECK_Y[i] + 12, CANVAS.height)}">
        <span class="check__name t-check">${c}</span><span class="check__word t-state"></span>
      </p>`).join('\n      ')).join('\n      ');
  return `${labels}\n      ${checks}`;
}

function planCard() {
  const rows = LANES.map((l) => `<li class="plan-row check is-found is-plan" data-lane="${l.id}" data-state="plan">
            <span class="check__glyph" aria-hidden="true"></span><span class="plan-row__name t-lane">${l.label}</span><span class="check__word t-state">${COPY.planState}</span>
          </li>`).join('\n          ');
  return `<div class="plan">
        <div class="plan__glow" aria-hidden="true"><video class="plan__video" muted playsinline loop preload="none" data-src="./video/glow-breath.mp4" tabindex="-1"></video></div>
        <div class="human-node">
          <span class="human-node__ring" aria-hidden="true">
            <svg viewBox="0 0 56 56" focusable="false"><circle class="human-node__fill" cx="28" cy="28" r="27"/><circle class="human-node__stroke" cx="28" cy="28" r="26.25" pathLength="1"/></svg>
            <span class="human-node__mono">RK</span>
          </span>
          <p class="human-node__label"><span>${COPY.nodeLines[0]}</span> <span>${COPY.nodeLines[1]}</span></p>
        </div>
        <article class="plan-card" aria-labelledby="plan-title">
          <span class="plan-card__sheen" aria-hidden="true"><span></span></span>
          <span class="plan-card__edge" aria-hidden="true"></span>
          <h3 class="plan-card__title" id="plan-title">${COPY.planTitle}</h3>
          <p class="plan-card__lede">${COPY.planLine}</p>
          <ul class="plan-card__rows" role="list">
          ${rows}
          </ul>
          <p class="plan-card__body"><span class="needs-input">[needs client input: sample action plan]</span></p>
        </article>
      </div>`;
}

/** Round 2 "make it futuristic": the generated hero field (H1, source/missing.md) behind the lanes only, so they read
 *  as light on the kit glow (never behind the hero text: law 7). Decorative. Never the LCP element (law 13): lazy,
 *  low priority, async decode, and a 0-byte CSS glow underneath until it arrives (section.css). */
function heroField() {
  return `<picture class="lanes__hfield" aria-hidden="true">
        <source media="(min-width: 1024px)" srcset="./img/hero-field.webp" width="1600" height="1000">
        <img src="./img/hero-field-m.webp" width="780" height="975" alt="" loading="lazy" decoding="async" fetchpriority="low">
      </picture>`;
}

/** The accessible source of truth (COPY.md): read instead of the animation, no live-region chatter. */
function accessibleList() {
  return `<ol class="visually-hidden" aria-label="${COPY.olLabel}">
        <li>Store: product pages, checkout.</li>
        <li>Ads: ad creative, tracking.</li>
        <li>Workflows: order follow-up, support replies.</li>
        <li>Then: a 30-minute call with us.</li>
        <li>You leave with: your action plan, what to fix or automate first.</li>
      </ol>`;
}

/** Full prerendered block. whatsapp = client.json "whatsapp". */
export function threeLanesMarkup({ whatsapp }) {
  const svg = lanesMarkup({ width: CANVAS.width, height: CANVAS.height, icon: { ...ICON_AT, cls: 'lanes__icon' }, lanes: laneGeometry() });
  const href = waHref(whatsapp, prefill.A);
  return `<section class="lanes" data-section="three-lanes" aria-labelledby="audit-title">
  <div class="lanes__track" id="audit">
    <div class="lanes__stage">
      <img class="lanes__field" src="./img/brand-gradient-bg-02.webp" width="2000" height="1333" alt="" loading="lazy" decoding="async" fetchpriority="low">
      <div class="lanes__col">
        <div class="lanes__canvas">
      ${heroField()}
      ${svg}
      ${overlays()}
        </div>
      ${planCard()}
      </div>
      <div class="lanes__cap">
        <h2 class="lanes__h2 t-h2" id="audit-title">${COPY.h2}</h2>
        <p class="lanes__sub-copy">${COPY.sub}</p>
        <p class="lanes__caption t-micro">${COPY.caption}</p>
      </div>
      ${accessibleList()}
    </div>
    <div class="lanes__hold" aria-hidden="true"></div>
  </div>
  <div class="lanes__after container">
    <p class="lanes__honest t-lead">${COPY.honest}</p>
    <div class="lanes__cta">
      <a class="btn btn--cta btn--lg btn--block" href="${href}" target="_blank" rel="noopener" data-track="${primaryCta.event}" data-track-section="audit" data-track-dest="${primaryCta.dest}" data-cta-primary>${primaryCta.label}</a>
      <p class="cta-micro">${primaryCta.micro}</p>
    </div>
  </div>
</section>`;
}
