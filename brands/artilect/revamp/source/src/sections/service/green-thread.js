// Next port: site/src/components/home/GreenThread.tsx. The Green Thread (DIRECTION-v6 §4). A teal thread runs through the
// seven disciplines of content/sustainability.md; as it reaches each one, the frame wipes to the next bright room, one project
// per frame: the Saars Green walkthrough film first, then six projects shown nowhere else on the page, each captioned with its
// own name and city. No LEED, certification or sustainability claim about any shown project.
// Desktop: the frame with a horizontal thread under it, pinned for 1.4 screens beside the sticky copy, scrub .4.
// Phone (< 768): the same stage, sticky, the thread vertical down the left of the list, pinned 1.3 screens, scrub .3;
// frames wipe top → bottom (the thread's direction) instead of left → right. Portrait tablets (768–1023) use the vertical
// thread too (seven labels across a 460 px column collide), with the desktop runway.
// Reduced motion / no JS: no pin; the film with its controls, the seven disciplines listed with the thread drawn through.
import { img, lqip, escapeHtml } from '../../lib/data.js';
import { loopMedia } from '../../lib/ui.js';
import { gsap, mm, DESK_Q, PHONE_Q, loopSolo, prefersReduced } from '../../lib/motion.js';

export function threadMarkup(m) {
  const caps = [m.film.caption, ...m.frames.map((f) => f.caption)];
  const frames = [
    `<div class="gt__f gt__f--film loop" data-i="0">${loopMedia({ file: m.film.file, alt: m.film.alt, label: m.film.label, dims: { d: [864, 960], p: [720, 620] } })}</div>`,
    ...m.frames.map((f, i) => `<div class="gt__f lq" data-i="${i + 1}" style="background-image:${lqip(`${f.file}-960.webp`)}"><img src="${img(`${f.file}-960.webp`)}" srcset="${img(`${f.file}-960.webp`)} 960w, ${img(`${f.file}-1600.webp`)} 1600w" sizes="(max-width: 767px) 92vw, 58vw" alt="${escapeHtml(f.alt)}" width="${f.w}" height="${f.h}" loading="lazy" decoding="async"></div>`),
  ].join('');
  const items = m.disciplines.map((d, i) => `<li class="gt__item" data-i="${i}"><span class="gt__dot" aria-hidden="true"></span><span class="gt__no">${String(i + 1).padStart(2, '0')}</span><span class="gt__name">${escapeHtml(d)}</span></li>`).join('');
  return `
    <div class="svc__media gt" data-gt>
      <div class="gt__stage">
        <figure class="gt__media" data-caps="${escapeHtml(JSON.stringify(caps))}">
          <div class="gt__frame">${frames}</div>
          <figcaption class="t-cap gt__cap"><span class="gt__cap-t" aria-live="off">${escapeHtml(m.film.caption)}</span><span class="gt__count" aria-hidden="true"><b>01</b> / 07</span></figcaption>
        </figure>
        <div class="gt__thread">
          <p class="gt__title">${escapeHtml(m.title)}</p>
          <p class="gt__now" aria-hidden="true"><b>01</b> ${escapeHtml(m.disciplines[0])}</p>
          <div class="gt__track">
            <span class="gt__line" aria-hidden="true"><span class="gt__fill"></span></span>
            <ol class="gt__list" role="list">${items}</ol>
          </div>
        </div>
      </div>
    </div>`;
}

const clamp = (x) => Math.min(1, Math.max(0, x));

/** Wires the pin, the thread and the frame wipes. Returns a probe API. */
export function greenThread(root, { live }) {
  const run = root.querySelector('.gt');
  const frame = root.querySelector('.gt__frame');
  const frames = [...root.querySelectorAll('.gt__f')];
  const items = [...root.querySelectorAll('.gt__item')];
  const fill = root.querySelector('.gt__fill');
  const capT = root.querySelector('.gt__cap-t');
  const caps = JSON.parse(root.querySelector('.gt__media').dataset.caps);
  const countB = root.querySelector('.gt__count b');
  const nowEl = root.querySelector('.gt__now'); // 1024–1279: the stops carry numbers only; the active name reads here
  const v = frames[0].querySelector('video');
  const film = v ? loopSolo(v, { observe: false }) : null;
  const stageEl = root.querySelector('.gt__stage');
  const stageTop = () => Math.round(parseFloat(getComputedStyle(stageEl).top) || 0); // the pin sits in the middle of tall screens (CSS caps the stage at 960 px)
  const N = items.length;
  let idx = -1, t = 0, inView = false, vertical = false;

  const syncFilm = () => { if (!film) return; if (idx <= 0 && inView) film.play(); else if (film.wanted) film.pause(); };
  new IntersectionObserver(([e]) => { inView = e.intersectionRatio >= 0.6; syncFilm(); }, { threshold: [0, 0.6] }).observe(frame);

  const closed = () => (vertical ? 'inset(0% 0% 100% 0%)' : 'inset(0% 100% 0% 0%)');
  function show(next, instant = false) {
    if (next === idx) return;
    const prev = idx;
    idx = next;
    frames.forEach((f, i) => {
      if (i === 0) return;
      const want = i <= idx;
      const was = f.dataset.on === '1';
      if (want === was && !instant) return;
      f.dataset.on = want ? '1' : '';
      gsap.killTweensOf(f);
      if (instant || prev < 0) gsap.set(f, { clipPath: want ? 'inset(0% 0% 0% 0%)' : closed() });
      else gsap.fromTo(f, { clipPath: want ? closed() : 'inset(0% 0% 0% 0%)' }, { clipPath: want ? 'inset(0% 0% 0% 0%)' : closed(), duration: 0.75, ease: 'power3.inOut' });
    });
    items.forEach((it, i) => { it.classList.toggle('is-on', i === idx); it.classList.toggle('is-past', i < idx); });
    capT.textContent = caps[idx] || caps[0];
    countB.textContent = String(idx + 1).padStart(2, '0');
    if (nowEl) nowEl.innerHTML = `<b>${String(idx + 1).padStart(2, '0')}</b> ${items[idx].querySelector('.gt__name').innerHTML}`;
    syncFilm();
  }
  function paint(p) {
    t = clamp((p - 0.04) / 0.9) * (N - 1); // 0 → 6, a short hold at both ends
    fill.style.transform = vertical ? `scaleY(${(t / (N - 1)).toFixed(4)})` : `scaleX(${(t / (N - 1)).toFixed(4)})`;
    show(Math.min(N - 1, Math.floor(t + 0.2)));
  }

  if (!live || prefersReduced()) { // the finished frame: the whole thread, the film with its controls
    run.classList.add('is-still');
    items.forEach((it) => it.classList.add('is-past'));
    fill.style.transform = '';
    return { state: () => ({ idx: 0, t: N - 1, still: true }) };
  }
  let st = null;
  // the thread runs vertically wherever the list sits under the frame in one column: phones and portrait tablets (< 1024)
  mm.add({ desk: DESK_Q, phone: PHONE_Q, narrow: '(max-width: 1023px)' }, (c) => {
    if (!c.conditions.desk && !c.conditions.phone) return;
    vertical = !!(c.conditions.phone || c.conditions.narrow);
    idx = -1;
    frames.forEach((f, i) => { if (i) { f.dataset.on = ''; gsap.set(f, { clipPath: closed() }); } });
    const proxy = { p: 0 };
    const tw = gsap.to(proxy, { p: 1, ease: 'none', onUpdate: () => paint(proxy.p),
      scrollTrigger: { trigger: run, start: () => `top top+=${stageTop()}`, end: () => `bottom bottom-=${stageTop()}`, scrub: c.conditions.phone ? 0.3 : 0.4, invalidateOnRefresh: true } });
    st = tw.scrollTrigger;
    paint(0);
    return () => { tw.kill(); st = null; fill.style.transform = ''; };
  });
  return {
    seek(p) { st?.disable(false); paint(p); },
    release() { st?.enable(); },
    state: () => ({ idx, t, vertical, playing: !!(v && !v.paused) }),
  };
}
