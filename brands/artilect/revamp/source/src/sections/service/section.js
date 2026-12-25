// Next port: site/src/components/home/ServiceBlock.tsx, ×3 by config. Shopify port: n/a (Next.js site).
// §5 4–6: one block per service: counter, the name fit to the page width (Inter caps at the display weight, logo teal, one line
// on desktop, two on the phone), the meaning in Inter ExtraLight, the text, the value line and a labelled Kiln CTA,
// beside large untouched media. Interior Design: Line to Room (v5 §4.3, scroll-driven louvre from the drawing to the render).
// Project Management: Site walk (v6 §3, markup → handover on a built photo). Sustainability: the Green Thread (v6 §4, the
// Saars Green film and six renders along the seven disciplines). The name presses up once (§4.5), the text reveals.
import './section.css';
import { services, worlds } from '../../lib/brand.js';
import { img, lqip, escapeHtml } from '../../lib/data.js';
import { arrow, loopMedia } from '../../lib/ui.js';
import { gsap, isLive, preloadNear } from '../../lib/motion.js';
import { lineToRoom } from './line-to-room.js';
import { walkLayer, siteWalk } from './site-walk.js';
import { threadMarkup, greenThread } from './green-thread.js';

/* Name widths in em (Bricolage 75/800 caps, −.01em), measured in Chrome: desktop one line, phone the longest line (v6.1 values, restored v6.3) */
const FIT = { id: { d: 5.143, p: 2.792 }, pm: { d: 7.13, p: 4.432 }, sus: { d: 4.946, p: 4.946 } };

function media(s) {
  const m = worlds[s.key].media;
  let body;
  if (m.kind === 'line') {
    const d = m.drawing;
    body = `<div class="svc__frame"><img class="svc__room" src="${img(`${m.file}-1920.webp`)}" srcset="${img(`${m.file}-960.webp`)} 960w, ${img(`${m.file}-1920.webp`)} 1920w" sizes="(max-width: 767px) 92vw, 60vw" alt="${escapeHtml(m.alt)}" width="${m.w}" height="${m.h}" loading="lazy" decoding="async">`
      + `<img class="svc__drawing" src="${img(`${d.file}-1920.webp`)}" srcset="${img(`${d.file}-960.webp`)} 960w, ${img(`${d.file}-1920.webp`)} 1920w" sizes="(max-width: 767px) 100vw, 97vw" alt="${escapeHtml(d.alt)}" width="${d.w}" height="${d.h}" loading="lazy" decoding="async"></div>`;
  } else if (m.kind === 'walk') {
    body = `<div class="svc__frame walk lq" style="background-image:${lqip(`${m.file}-960.webp`)}"><img class="walk__photo" src="${img(`${m.file}-960.webp`)}" srcset="${img(`${m.file}-960.webp`)} 960w, ${img(`${m.file}-1600.webp`)} 1600w" sizes="(max-width: 767px) 92vw, 60vw" alt="${escapeHtml(m.alt)}" width="${m.w}" height="${m.h}" loading="lazy" decoding="async">${walkLayer(m.pins)}</div>`
      + `<ol class="visually-hidden">${m.pins.map((p) => `<li>${escapeHtml(p.label)}</li>`).join('')}</ol>`;
    return `<figure class="svc__media svc__media--walk">${body}<figcaption class="t-cap svc__cap walk__cap"><span class="walk__stage" data-state="done"><span class="walk__stage-t">${escapeHtml(m.stage.done)}</span></span><span>${escapeHtml(m.caption)}</span></figcaption></figure>`;
  } else if (m.kind === 'thread') {
    return threadMarkup(m);
  } else {
    body = `<div class="svc__frame loop">${loopMedia({ file: m.file, alt: m.alt, label: m.label, dims: { d: [864, 960], p: [720, 620] } })}</div>`;
  }
  return `<figure class="svc__media svc__media--${m.kind}">${body}<figcaption class="t-cap svc__cap">${escapeHtml(m.caption)}</figcaption></figure>`;
}

export function render({ i = 0 } = {}) {
  const s = services[i], w = worlds[s.key], f = FIT[s.key];
  const name = s.lines.map((l) => `<span class="nl">${escapeHtml(l)}</span>`).join(' ');
  return `
<section class="svc svc--${s.key}" id="${s.id}" data-section="${s.id}" data-world="${s.ground}" aria-labelledby="${s.id}-h">
  <div class="svc__head">
    <p class="svc__count">${String(i + 1).padStart(2, '0')} / 03 · ${escapeHtml(s.name)}</p>
    <h2 class="svc__name" id="${s.id}-h" style="--fd:${f.d};--fp:${f.p};--n:${s.lines.length}"><a href="${s.href}"><span class="svc__nm">${name}</span></a></h2>
  </div>
  <div class="svc__grid">
    <div class="svc__copy">
      <p class="t-line svc__line" data-reveal>${escapeHtml(s.line)}</p>
      <div class="svc__rest" data-reveal-group="90">
        <p class="t-body svc__text" data-reveal>${escapeHtml(w.text)}</p>
        <p class="t-value svc__value" data-reveal>${escapeHtml(w.value)}</p>
        <p class="svc__cta"><a class="btn btn--solid" href="${s.href}">${escapeHtml(w.cta)}${arrow()}</a></p>
      </div>
    </div>
    ${media(s)}
  </div>
</section>`;
}

export function mount(el) {
  const key = el.classList.contains('svc--id') ? 'id' : el.classList.contains('svc--pm') ? 'pm' : 'sus';
  preloadNear(el);
  const live = isLive();
  /* 4.5: the name presses up once, from its baseline */
  if (live) {
    const nm = el.querySelector('.svc__name');
    gsap.fromTo(nm, { '--k': 0.55 }, { '--k': 1, duration: 0.6, ease: 'expo.out', scrollTrigger: { trigger: nm, start: 'top 80%', once: true } });
  }
  if (key === 'sus') {
    const api = greenThread(el, { live });
    if (/[?&]probe=1/.test(location.search)) window.__thread = api;
  }
  if (key === 'pm') {
    /* v6 §3 Site walk: scroll-driven, about the ID drawing's runway (top 65% → center 35%). Both widths scrub; the phone
       keeps 3 pins. Reduced motion / no JS: the clean photo, "Snag & Handover". */
    const frame = el.querySelector('.walk'), stageEl = el.querySelector('.walk__stage');
    if (live && frame) {
      const sw = siteWalk(frame, stageEl, worlds.pm.media.stage);
      const PHONE_W = matchMedia('(max-width: 1100px)'); // 3 pins wherever the photo is narrower than ~600 px (phones and tablets); 5 pins beyond
      const proxy = { p: 0 };
      const repick = () => { sw.pick(PHONE_W.matches); frame.classList.toggle('is-phone', PHONE_W.matches); sw.set(proxy.p); };
      frame.classList.add('is-live');
      repick();
      PHONE_W.addEventListener('change', repick);
      const tw = gsap.to(proxy, { p: 1, ease: 'none', onUpdate: () => sw.set(proxy.p),
        scrollTrigger: { trigger: frame, start: 'top 65%', end: 'center 35%', scrub: 0.4, invalidateOnRefresh: true } });
      sw.set(0);
      if (/[?&]probe=1/.test(location.search)) window.__walk = { seek: (p) => { tw.scrollTrigger.disable(false); proxy.p = p; sw.set(p); }, release: () => tw.scrollTrigger.enable(), state: sw.state };
    }
  }
  if (key === 'id' && live) { // reduced motion and no JS: the render <img> only (§4.3)
    /* Fix round 2: the drawing holds whole at full measure until the frame is fully on screen, then the frame narrows into its
       60 % column while the louvres open onto the render. Scroll-driven: top 60% → center 40%. */
    const fig = el.querySelector('.svc__media'), frame = fig.querySelector('.svc__frame');
    const copyEl = el.querySelector('.svc__copy');
    const PHONE_W = matchMedia('(max-width: 767px)'); // the CSS breakpoint, not the frame's width (a 492 px tablet column is not a phone)
    const ltr = lineToRoom(frame.querySelector('.svc__drawing'), { cols: PHONE_W.matches ? 14 : 28 });
    const inOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
    const cl = (x) => Math.min(1, Math.max(0, x));
    let grow = 0, phone = false;
    const measure = () => {
      frame.style.marginLeft = frame.style.marginRight = frame.style.width = frame.style.height = '';
      frame.style.height = `${frame.getBoundingClientRect().height}px`; // the height holds while the width travels
      const r = fig.getBoundingClientRect();
      phone = PHONE_W.matches;
      grow = Math.max(0, r.left); // fix round 3: out to the screen edge (phone: both sides; desktop/tablet: the left side, right stays flush)
    };
    const proxy = { p: 0 };
    const paint = () => {
      const p = proxy.p, s = inOut(cl((p - 0.5) / 0.42)), open = cl((p - 0.6) / 0.4);
      const g2 = grow * (1 - s);
      if (phone) { frame.style.marginLeft = frame.style.marginRight = `${-g2}px`; frame.style.width = `calc(100% + ${2 * g2}px)`; }
      else { frame.style.marginLeft = `${-g2}px`; frame.style.width = `calc(100% + ${g2}px)`; }
      ltr.set(open);
      if (!phone) { // the copy waits under the full-measure drawing and arrives as the frame narrows: no sliced lines or half pills
        const o = Math.min(1, Math.max(0, (s - 0.92) / 0.08)); // only once the frame edge has cleared the copy column
        copyEl.style.opacity = o.toFixed(3);
        copyEl.style.visibility = o > 0 ? '' : 'hidden';
      } else { copyEl.style.opacity = ''; copyEl.style.visibility = ''; }
    };
    measure();
    const tw = gsap.to(proxy, { p: 1, ease: 'none', onUpdate: paint,
      scrollTrigger: { trigger: fig, start: 'top 60%', end: 'center 40%', scrub: 0.4, invalidateOnRefresh: true, onRefreshInit: measure, onRefresh: paint } });
    paint();
    if (/[?&]probe=1/.test(location.search)) window.__line = { seek: (p) => { tw.scrollTrigger.disable(false); proxy.p = p; paint(); }, release: () => tw.scrollTrigger.enable(), state: () => ({ ...ltr.state(), frameW: frame.getBoundingClientRect().width, grow }) };
  }
}
