// Into the Pouch, the scene itself (§4.7): a lazy chunk, fetched when the section comes within a screen of the viewport
// (whenNear), so the page's first JS stays inside its budget (fix round 1). See ./section.js for the choreography.
// Shopify port: assets/into-the-pouch.js.
import { gsap, mm, PHONE_MQ, WIDE_MQ, scrub, playInView, LAND } from '../../lib/motion.js';
import { ZIP_TRAVEL, TRACE, SEAM } from '../../lib/pouch.js';

const ZW = TRACE.zipPull.x1 - TRACE.zipPull.x0, ZH = TRACE.zipPull.y1 - TRACE.zipPull.y0;
/** The open zip, as a percentage of the pull's own box (so it scales with the pouch, no measuring). */
const ZIP_OPEN = { xPercent: (ZIP_TRAVEL.dx / ZW) * 100, yPercent: (ZIP_TRAVEL.dy / ZH) * 100 };
/** The slit's centre and the seam, as fractions of the pouch box (pouch-print-trace.json). */
const SLIT_CX = ((SEAM.x0 + 0.22 * (SEAM.x1 - SEAM.x0)) + TRACE.zipPull.slider[0]) / 2 / TRACE.frame[0];
const SEAM_Y = TRACE.seam.y / TRACE.frame[1];

/** state: { printed(), setPrinted(v), printOnce(animate), hide() } from the section's mount. */
export function buildScene(el, stage, pouchEl, nameEl, state) {
  const { printOnce, hide } = state;
  const zip = pouchEl.querySelector('[data-zip]');
  const slit = pouchEl.querySelector('[data-slit]');
  // the front row (compacts) falls first, then the back row
  const pcs = [...el.querySelectorAll('.ip__row--front [data-ip-pc]'), ...el.querySelectorAll('.ip__row--back [data-ip-pc]')];
  const n = pcs.length;
  // Each piece's fall, from its REST box (offsets up to the stage: GSAP transforms ignored) to the slit, its top just
  // under the seam. The pouch's box comes from its rect, relative to the stage's, so its CSS translate(-50%) counts.
  const G = [];
  const offs = (node) => { let x = 0, y = 0; for (let k = node; k && k !== stage; k = k.offsetParent) { x += k.offsetLeft; y += k.offsetTop; } return { x, y }; };
  const measure = () => {
    const sr = stage.getBoundingClientRect(), pr = pouchEl.getBoundingClientRect();
    const px = pr.left - sr.left, py = pr.top - sr.top - (Number(gsap.getProperty(pouchEl, 'y')) || 0);
    const sx = px + SLIT_CX * pr.width, sy = py + SEAM_Y * pr.height;
    pcs.forEach((p, i) => {
      const o = offs(p);
      G[i] = { x: sx - (o.x + p.offsetWidth / 2), y: sy + 4 - o.y };
    });
  };
  measure();
  if (!state.printed()) nameEl.classList.add('is-waiting');
  const build = (tl, phone) => {
    const d = phone ? 0.5 : 0.14;
    const step = phone ? 0.22 : (n > 1 ? Math.min(0.1, 0.4 / (n - 1)) : 0);
    const t0 = phone ? 0.1 : 0.12;
    const zipAt = phone ? t0 + step * (n - 1) + d + 0.02 : 0.66;
    const zipD = phone ? 0.5 : 0.16;
    tl.fromTo(zip, ZIP_OPEN, { xPercent: 0, yPercent: 0, duration: zipD, ease: 'power2.inOut', immediateRender: true }, zipAt);
    tl.fromTo(slit, { scaleX: 1 }, { scaleX: 0, duration: zipD, ease: 'power2.inOut', immediateRender: true }, zipAt);
    pcs.forEach((p, i) => {
      const at = t0 + i * step;
      tl.fromTo(p, { x: 0, y: 0, scale: 1 }, { x: () => G[i].x, y: () => G[i].y, scale: 0.85, duration: d, ease: 'power2.in', immediateRender: true }, at);
      tl.fromTo(p, { opacity: 1 }, { opacity: 0, duration: d * 0.05, ease: 'none', immediateRender: true }, at + d * 0.95); // gone only once it is behind the pouch's front
      // one 3 px dip of the pouch as the piece lands (never looped)
      tl.fromTo(pouchEl, { y: 0 }, { y: 3, duration: d * 0.18, ease: 'power1.out', immediateRender: false }, at + d * 0.82);
      tl.fromTo(pouchEl, { y: 3 }, { y: 0, duration: d * 0.3, ease: LAND, immediateRender: false }, at + d);
    });
    return { tl, zipAt, zipD };
  };
  mm.add(WIDE_MQ, () => {
    const tl = scrub(stage, { start: 'top 50%', end: 'bottom 75%', scrub: 0.6, onRefresh: (st) => { measure(); if (st.progress >= 0.84) printOnce(false); } }, (t) => {
      build(t, false);
      t.call(() => printOnce(true), null, 0.84);
      t.to({}, { duration: 0.01 }, 0.99); // the timeline runs 0 → 1, so the labels above are its progress
    });
    return () => tl?.scrollTrigger?.kill();
  });
  mm.add(PHONE_MQ, () => {
    const off = playInView(stage, () => {
      const t = gsap.timeline({ onStart: measure, onComplete: () => stage.classList.add('is-played') });
      t.call(hide, null, 0);
      const { zipAt, zipD } = build(t, true);
      t.call(() => { state.setPrinted(false); printOnce(true); }, null, zipAt + zipD);
      t.to({}, { duration: 0.9 }, zipAt + zipD);
      return t;
    }, { threshold: 0.5 });
    return off;
  });
}
