// Port: static HTML partial; on Shopify, sections/pillar-chapters.liquid (5 chapter blocks: lane tag, verb, line,
// checks, job tags, also, image) + assets/plan-picks.js. Default target: static HTML on Vercel (BRIEF A8 still open).
//
// Services: chapters 01–05 (DD §5 row 6, COPY.md Home row 6 + "Services chapters"). Order = offer.md rank.
// Each chapter: sticky "01 / 05" counter, lane tag (C43: a design grouping, never a promise), the kinetic verb (M4,
// settleLetters: mint outline → solid), one line, a short lane segment whose light walks once at M1's pace (M3,
// playInView + lightAlong), named checks as "add to your plan" taps (owner decision 2 = yes, COPY C44:
// plan_check_add), job tags, "Also", "Price on request" and a text link back to the audit (cta_primary_click,
// section services, label = verb). The chapter head (verb + line) links to the same audit. The 4:5 still per chapter
// (G2–G6) is drawn in code by scripts/stills.mjs (DD §6 shot list); phones show it as a short band.
import { primaryCta } from '../../lib/brand.js';
import { ctaAttrs } from '../../lib/track.js';
import { escapeHtml, img, lqipStyle } from '../../lib/data.js';
import { gsap } from '../../lib/motion.js';
import { planLine } from '../../lib/plan-line.js';
import { lanesMarkup } from '../../lib/lanes-geom.js';
import { mountLanes, lightAlong, setCheckState } from '../../lib/lanes.js';
import { playInView, settleLetters, prefersReduced, isDesktop } from '../../lib/motion.js';
import { togglePick, hasPick } from '../../lib/plan-picks.js';
import { toast } from '../../lib/ui.js';

const CHAPTERS = [
  { id: 'automate', lane: 'Workflows', verb: 'Automate', line: 'Take the manual work out of orders, support and reporting.',
    checks: ['order follow-up', 'support tickets', 'reporting'],
    tags: ['Workflow automation', 'Custom workflow builds', 'Support ops and helpdesk flows'], also: 'Also: AI tools for teams', shot: 'G2',
    still: 'chapter-g2-automate.webp', alt: 'Blank tiles moving in an orderly line along one glass lane, ending at an empty marigold ring where a person checks' },
  { id: 'converse', lane: 'Workflows', verb: 'Converse', line: 'Answer shoppers on WhatsApp, chat and phone, with a person to hand over to.',
    checks: ['WhatsApp replies', 'website chat', 'phone calls'],
    tags: ['WhatsApp automation', 'Chatbot / shopping assistant', 'AI calling agents'], also: null, shot: 'G3',
    still: 'chapter-g3-converse.webp', alt: 'Blank message bubbles aligned along one calm thread of light, with a marigold ring where a person takes over' },
  { id: 'build', lane: 'Store', verb: 'Build', line: 'Stores and sites built around how people buy.',
    checks: ['product pages', 'checkout', 'Shopify setup'],
    tags: ['Shopify and website development'], also: 'Also: app development, on request', shot: 'G4',
    still: 'chapter-g4-build.webp', alt: 'A clean glass storefront frame of blank panels assembled along a straight lane of light' },
  { id: 'grow', lane: 'Ads', verb: 'Grow', line: 'Paid, owned and AI-search growth, checked against real orders.',
    checks: ['tracking', 'email and SMS flows', 'search visibility'],
    tags: ['Analytics and attribution', 'Email/SMS flows (Klaviyo)', 'SEO and AI-search visibility', 'Performance marketing'], also: 'Also: Amazon ads', shot: 'G5',
    still: 'chapter-g5-grow.webp', alt: 'Three thin green lines braiding into one rising line in the dark' },
  { id: 'create', lane: 'Ads', verb: 'Create', line: 'AI content and video ads, made for how often ads need new creative.',
    checks: ['ad creative', 'video ads'],
    tags: ['AI content production', 'AI video ads'], also: null, shot: 'G6',
    still: 'chapter-g6-create.webp', alt: 'A precise row of blank glass frames multiplying along a lane of light' },
];

const ROW = 52; // one check row (≥ 48 px tap target)
const sentence = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/** Short vertical lane beside the checks: one ring per check, centred on each row. Decorative (aria-hidden). */
function segment(ch) {
  const h = ch.checks.length * ROW;
  return lanesMarkup({ width: 24, height: h, cls: 'lanes__svg chapter__seg', lanes: [{
    id: ch.id,
    geom: { layout: 'down', foot: { x: 12, y: 0 }, lane: 12, fan: 1, bendFrom: h - 1, end: h, node: null },
    checks: ch.checks.map((_, i) => ({ at: ROW * i + ROW / 2 })),
  }] });
}

function chapter(ch, i) {
  const n = String(i + 1).padStart(2, '0');
  const checks = ch.checks.map((c) => `<li><button type="button" class="chapter__check check" aria-pressed="false" data-lane="${ch.lane.toLowerCase()}" data-check="${escapeHtml(c)}" aria-label="Add ${escapeHtml(c)} to your plan">
              <span class="check__glyph" aria-hidden="true"></span><span class="check__name t-check">${c}</span><span class="check__word t-state" aria-hidden="true"></span><span class="chapter__add t-state" aria-hidden="true">Add</span>
            </button></li>`).join('\n            ');
  return `<article class="chapter" id="pillar-${ch.id}" aria-labelledby="verb-${ch.id}">
      <div class="chapter__text">
        <p class="chapter__count t-chapter"><span>${n} / 05</span></p>
        <p class="chapter__lane t-lane"><span class="chapter__chev" aria-hidden="true"></span>${ch.lane}</p>
        <a class="chapter__head" ${ctaAttrs('services', { label: ch.verb })}>
          <h3 class="chapter__verb t-verb" id="verb-${ch.id}">${ch.verb}</h3>
          <p class="chapter__line t-lead">${ch.line}</p>
        </a>
        <div class="chapter__checks">
          <p class="chapter__hint t-micro">Tap what you want on the call.</p>
          <div class="chapter__lane-row">
            ${segment(ch)}
            <ul class="chapter__check-list" role="list">
            ${checks}
            </ul>
          </div>
        </div>
        <ul class="chapter__tags" role="list" aria-label="${ch.verb} services">
          ${ch.tags.map((t) => `<li class="chapter__tag">${t}</li>`).join('')}
        </ul>
        ${ch.also ? `<p class="chapter__also t-small">${ch.also}</p>` : ''}
        <p class="chapter__foot"><span class="chapter__price">Price on request</span>
          <a class="chapter__link text-link" ${ctaAttrs('services', { label: ch.verb })}>Start with the audit →</a></p>
      </div>
      <figure class="chapter__visual"${lqipStyle(ch.still)}>
        <img class="chapter__img" src="${img(ch.still)}" width="780" height="975" alt="${escapeHtml(ch.alt)}" loading="lazy" decoding="async">
      </figure>
    </article>`;
}

export function render() {
  return `<section class="pillars" id="services" data-section="pillar-chapters" aria-labelledby="pillars-title">
  ${planLine()}
  <div class="container">
    <header class="pillars__head" data-reveal>
      <h2 class="t-h2" id="pillars-title">Five ways in. One place to start.</h2>
      <p class="t-lead pillars__sub">We do a lot. The audit picks the one thing to fix first.</p>
    </header>
    ${CHAPTERS.map(chapter).join('\n    ')}
    <p class="pillars__footer t-lead" data-reveal>Price on request. Not sure which one you need? Start with the free audit.</p>
  </div>
  <p class="visually-hidden" aria-live="polite" data-picks-live></p>
</section>`;
}

export function mount(el) {
  const live = el.querySelector('[data-picks-live]');
  el.querySelectorAll('.chapter').forEach((art) => {
    const buttons = [...art.querySelectorAll('.chapter__check')];
    const L = mountLanes(art.querySelector('.chapter__seg'));
    const lane = Object.values(L.lanes)[0];

    // Restore picks from this session, then wire the taps (aria-pressed, polite announcement, plan_check_add on add).
    const show = (btn, on) => {
      const name = btn.dataset.check;
      btn.setAttribute('aria-pressed', String(on));
      btn.setAttribute('aria-label', on ? `Remove ${name} from your plan` : `Add ${name} to your plan`);
      // filled glyph + "in your plan" only when picked; otherwise a neutral hollow ring (decision 2)
      setCheckState(btn, on ? 'plan' : 'idle');
      const ring = lane.rings[buttons.indexOf(btn)];
      if (ring) setCheckState(ring, on ? 'found' : 'idle');
    };
    buttons.forEach((btn) => {
      if (hasPick(btn.dataset.check)) show(btn, true);
      btn.addEventListener('click', () => {
        const on = togglePick(btn.dataset.check, btn.dataset.lane);
        show(btn, on);
        const msg = on ? `${sentence(btn.dataset.check)} added to your plan.` : `${sentence(btn.dataset.check)} removed.`;
        live.textContent = msg;
        if (on && !prefersReduced()) toast(msg);
      });
    });

    // M3: the light walks the short lane once, at M1's pace, when half in view. Each check shows "reviewing" while
    // the light rests on it, then returns to the neutral hollow ring, so only the visitor's own picks look chosen.
    const settle = (i) => { const btn = buttons[i]; if (btn) show(btn, hasPick(btn.dataset.check)); };
    playInView(art.querySelector('.chapter__lane-row'), () => lightAlong(lane, L.dot, {
      stops: lane.rings.map((ring) => ({ at: Number(ring.getAttribute('cy')) })),
      onState: (i, s) => {
        const btn = buttons[i];
        if (!btn) return;
        if (s === 'found') { if (prefersReduced()) settle(i); else gsap.delayedCall(0.35, () => settle(i)); return; }
        if (!hasPick(btn.dataset.check)) setCheckState(btn, s);
      },
    }), { threshold: 0.5 });

    // M4: the verb settles along the lane direction (from above on phones, from the left on desktop).
    settleLetters(art.querySelector('.chapter__verb'), isDesktop() ? { from: 'x', jitter: 6 } : { from: 'y' });
  });
}
