// Port: static HTML block (prerendered from ./markup.js) + this file as a theme script (vanilla JS + GSAP
// ScrollTrigger); on Shopify, sections/three-lanes.liquid + assets/three-lanes.js. Default target: static HTML on
// Vercel (BRIEF A8 still open).
//
// M1, The Three Lanes (DD §4.2), the one hero moment. The markup is already in index.html (vite.config.js); this file
// only mounts motion on it:
//   intro (r2)        on boot at the top, no input: one mint light walks the Store lane at reading pace to its first
//                     check ("product pages", reviewing) and rests there; the ring breathes (6 s, CSS). The Store
//                     review continues from that point, so the walk is never repeated (law 4)
//   phase 1 Drop      scrubbed: lanes draw from the »» feet (offset .8 → 0, Workflows leads), rings/checks appear;
//                     desktop: the lanes are already drawn to the stage bottom at first paint (CSS), only the
//                     rings/checks appear
//   phase 2–4 Review  stepScenes (time-based, never scrubbed: law 4): the attention light walks Store, Ads, Workflows
//                     at reading pace, each check reviewing → found; unfinished lanes resolve in place
//   phase 5 Converge  scrubbed: bendLanes 0 → 1 on --ease-converge, the column lifts, the marigold node draws, the
//                     plan card rises with the node seated on it (law 6), gradient 02 fades up
//   phase 6 Plan      one-shot: the glow line runs from the node down the card edge, rows write "in your plan", one
//                     soft light sweeps once across the card glass (r2)
// Phones and desktop share one code path (CSS sticky stage, no GSAP pin: law 9); only ranges and the caption differ.
// Reduced motion / Motion off: the end state in normal flow (lanes bent into the node, checks found, card written).
import { gsap, prefersReduced, stepScenes, wordRise, mm, dashTo, loopVideo, tokenSeconds } from '../../lib/motion.js';
import { mountLanes, lightAlong, resolveLight, bendLanes, easeConverge, setCheckState, LANE_IDS } from '../../lib/lanes.js';

export const prerendered = '[data-section="three-lanes"]';
/** Markup is prerendered from ./markup.js (vite.config.js), never client-rendered. */
export const render = () => '';

const DESK = '(min-width: 1024px)';
const PHONE = '(max-width: 1023.98px)';
const DROP_LEAD = { workflows: 0, store: 0.08, ads: 0.16 }; // Workflows leads from the shorter foot (DD §1.4)
const PRE_STORE = 0.56; // Store lane pre-drawn to its first check at first paint (section.css)
const BANDS = { store: [0.001, 0.22], ads: [0.22, 0.44], workflows: [0.44, 0.62] };

export function mount(root) {
  const $ = (s) => root.querySelector(s);
  const $$ = (s) => [...root.querySelectorAll(s)];
  const track = $('.lanes__track');
  const stage = $('.lanes__stage');
  const svg = $('.lanes__svg');
  const col = $('.lanes__col');
  const canvas = $('.lanes__canvas');
  const plan = $('.plan');
  const card = $('.plan-card');
  const cap = $('.lanes__cap');
  const field = $('.lanes__field');
  const glow = $('.plan__glow');
  const glowVideo = $('.plan__video');
  let stopV1 = null;
  const edge = $('.plan-card__edge');
  const sheen = $('.plan-card__sheen > span');
  const rows = $$('.plan-row');
  const nodeStroke = $('.human-node__stroke');
  const nodeFill = $('.human-node__fill');
  const nodeText = $$('.human-node__mono, .human-node__label');
  const labels = $$('.lanes__label');
  const checks = $$('.lanes__check');
  const hero = document.querySelector('[data-section="hero"]');

  const L = mountLanes(svg);
  const lanes = LANE_IDS.map((id) => L.lanes[id]);
  const checksOf = (id) => checks.filter((c) => c.dataset.lane === id);
  const ringAt = (ring) => Number(ring.getAttribute('cy'));

  wordRise($('.lanes__honest'), { start: 'top 88%' });

  if (prefersReduced()) {
    bendLanes(lanes, 1);
    lanes.forEach((lane, li) => {
      lane.trail.style.strokeDashoffset = '0';
      checksOf(LANE_IDS[li]).forEach((el, i) => setCheckState([lane.rings[i], el], 'found'));
    });
    svg.classList.add('lanes--glow');
    return;
  }
  root.classList.add('is-live');

  mm.add({ isDesk: DESK, isPhone: PHONE }, (ctx) => {
    const { isDesk } = ctx.conditions;
    const scrub = isDesk ? 0.8 : 0.6;
    const store = L.lanes.store;
    const storeRing0 = store.rings[0];

    /* Intro (r2 "make it futuristic"): the hero is alive with no input. Only at the top of the page; if the visitor
       has already scrolled, the review scenes take over as before (law 13, no catch-up animation). */
    let intro = null;
    if (scrollY < 8) {
      intro = lightAlong(store, L.dot, { stops: [{ at: ringAt(storeRing0), els: [checksOf('store')[0]] }], rest: true });
      intro?.eventCallback('onComplete', () => storeRing0.classList.add('is-breathing'));
      gsap.delayedCall(tokenSeconds('--t-base', 0.6), () => intro?.play());
    }
    const endIntro = () => {
      if (!intro) return 0;
      const t = intro.progress() > 0 ? intro.data.st.t : 0;
      intro.kill(); intro = null;
      storeRing0.classList.remove('is-breathing');
      return t;
    };
    const top = () => track.getBoundingClientRect().top + scrollY;
    /** Absolute scroll ranges, re-measured on every refresh. Phones: the drop is the stage rising into place;
     *  desktop: the stage is stuck from the top, so the drop is the hero text scrolling away beside it. */
    const ranges = () => {
      const t = top();
      const holdEnd = t + track.offsetHeight - stage.offsetHeight;
      if (isDesk) {
        const dropEnd = t + Math.min(hero?.offsetHeight || innerHeight, innerHeight) * 0.85;
        return { dropStart: Math.max(0, t), dropEnd, holdStart: dropEnd, holdEnd };
      }
      return { dropStart: Math.max(0, t - innerHeight), dropEnd: t, holdStart: t, holdEnd };
    };
    /** How far the column rises so the node lands about a third down the stage, with the card below it and
     *  the bottom 64 px kept free for the sticky ask on phones. */
    const lift = () => {
      const stageH = stage.clientHeight;
      const reserve = isDesk ? 32 : 64 + 20;
      const target = Math.max(64, Math.min(stageH * 0.34, stageH - plan.offsetHeight - reserve));
      return Math.max(0, col.offsetTop + canvas.offsetHeight - target);
    };

    /* Phase 1: Drop (scrubbed, no hold) */
    const drop = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: {
      trigger: track, start: () => ranges().dropStart, end: () => ranges().dropEnd, scrub, invalidateOnRefresh: true } });
    lanes.forEach((lane, li) => {
      const id = LANE_IDS[li], lead = DROP_LEAD[id], span = 1 - lead;
      // desktop: the lanes are drawn to the stage bottom from first paint (section.css), so only phones draw them
      if (!isDesk) drop.add(dashTo(lane.base, id === 'store' ? PRE_STORE : 0.8, 0, { duration: span, ease: 'none' }), lead);
      lane.rings.forEach((ring, i) => {
        if (id === 'store' && i === 0) return; // pre-shown idle at first paint
        const at = lead + Math.max(0, (lane.tAt(ringAt(ring)) - 0.2) / 0.8) * span;
        drop.fromTo([ring, checksOf(id)[i]], { opacity: 0 }, { opacity: 1, duration: 0.06 }, Math.min(at, 0.94));
      });
    });
    if (isDesk) drop.fromTo(cap, { opacity: 0 }, { opacity: 1, duration: 0.15 }, 0.55); // caption fills the left column as the hero text leaves
    // Phones: the caption sits at the stage bottom, so it shows only once the stage has stuck; while the stage is
    // still rising it would sit under the sticky ask bar (r1 review, MED).
    else drop.fromTo(cap, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.04 }, 0.96);
    drop.set({}, {}, 1);

    /* Phase 5: Converge + lift (scrubbed over the hold, .62 → .86) */
    const bend = { t: 0 };
    const hold = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: {
      trigger: track, start: () => ranges().holdStart, end: () => ranges().holdEnd, scrub, invalidateOnRefresh: true } });
    hold.to(bend, { t: 1, duration: 0.24, ease: easeConverge, onUpdate: () => bendLanes(lanes, bend.t) }, 0.62)
      .to([...labels, ...checks], { opacity: 0, duration: 0.16 }, 0.62)
      .to(lanes.map((l) => l.glow), { opacity: 0.18, duration: 0.24 }, 0.62)
      .to(col, { y: () => -lift(), duration: 0.24, ease: 'power2.inOut' }, 0.62)
      .to(field, { opacity: 0.72, duration: 0.2 }, 0.66)
      .to(plan, { opacity: 1, duration: 0.03 }, 0.7)
      // Law 6: the node is drawn, filled and labelled before the card can show.
      .add(dashTo(nodeStroke, 1, 0, { duration: 0.06, ease: 'none' }), 0.66)
      .to(nodeText, { opacity: 1, duration: 0.03 }, 0.72)
      .to(nodeFill, { opacity: 1, duration: 0.03 }, 0.72)
      .fromTo(card, { y: () => stage.clientHeight * 0.4, opacity: 0 }, { y: 0, opacity: 1, duration: 0.12, ease: 'expo.out' }, 0.75);
    // The drop owns the caption wrapper's opacity; the hold fades its children, so rewinding one timeline never
    // overrides the other (a shared target showed the caption over the hero text after scrolling back to the top).
    if (!isDesk) hold.fromTo(cap.children, { opacity: 1, y: 0 }, { opacity: 0, y: -12, duration: 0.08, immediateRender: false }, 0.62);
    // Desktop: the caption leaves before the stage unsticks, so it never scrolls under the header pill (r1, MED).
    else hold.fromTo(cap.children, { opacity: 1, y: 0 }, { opacity: 0, y: -16, duration: 0.06, immediateRender: false }, 0.93);
    hold.set({}, {}, 1);

    /* Phases 2–4 (review) and 6 (plan): stepped, time-based scenes on the same hold range */
    const review = (lane, id) => ({
      from: BANDS[id][0], to: BANDS[id][1],
      build: () => {
        // the Store review continues from where the intro light rests (never walks the same stretch twice)
        const from = id === 'store' ? endIntro() : 0;
        const inner = lightAlong(lane, L.dot, { from, stops: lane.rings.map((ring, i) => ({ at: ringAt(ring), els: [checksOf(id)[i]] })) });
        if (!inner) return null;
        const tl = gsap.timeline({ paused: true });
        tl.call(() => { svg.classList.add('is-reviewing'); lane.g.classList.add('is-active'); })
          .add(inner.paused(false))
          .call(() => { lane.g.classList.remove('is-active'); svg.classList.remove('is-reviewing'); });
        tl.data = { inner };
        return tl;
      },
      onResolve() {
        if (id === 'store') endIntro();
        resolveLight(this.tl?.data?.inner);
        lane.g.classList.remove('is-active');
        svg.classList.remove('is-reviewing');
      },
    });
    const planScene = {
      from: 0.86, to: 1,
      // V1 glow breath behind the plan card (DD §4.11) is armed only once the card is up: desktop only, after
      // load + idle, in view only (loopVideo gates itself).
      build: () => (stopV1 ??= loopVideo(glowVideo), gsap.timeline({ paused: true }))
        .to(edge, { clipPath: 'inset(0% 0% 96% 0%)', duration: 0.35, ease: 'power3.inOut' })
        .to(edge, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.5, ease: 'power3.inOut' })
        .to(rows, { opacity: 1, y: 0, duration: 0.6, stagger: 0.09, ease: 'expo.out' }, 0.3)
        // one soft light across the card glass as the rows write in (transform only; never repeats)
        .fromTo(sheen, { xPercent: -110, opacity: 1 }, { xPercent: 330, duration: 1.3, ease: 'power2.inOut' }, 0.25)
        .set(sheen, { opacity: 0 })
        .to(glow, { opacity: 1, duration: 1.1, ease: 'power2.out' }, 0),
    };
    const stop = stepScenes(track, [...lanes.map((l, i) => review(l, LANE_IDS[i])), planScene], {
      start: () => ranges().holdStart, end: () => ranges().holdEnd });
    return () => { stop(); endIntro(); };
  });
}
