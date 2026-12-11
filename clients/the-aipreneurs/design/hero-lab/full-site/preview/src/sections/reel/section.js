// Shopify port: none (Port: static). Would be sections/reel.liquid (video settings: desktop, phone, dialog, posters).
// Made with AI (DESIGN-DIRECTION §4.8). A small chevron window of video opens to full bleed while "Made" and "with AI"
// close in; the words then lift away and the film runs at full brightness;
// Desktop: sticky 100svh in 200svh (fix r2: 240svh left a screen of black before the cases), scrub. 0-70: video
// scale .25 -> 1, clip chevron -> full rect, film dimmed to 55 % by a black overlay (not video opacity, which the
// videoInView seam fade overwrites); words
// x -+20vw -> 0. 70-85: words exit yPercent -105, rotate -6; video opacity -> 1.
// Phone (same pass, gsap.matchMedia; fix r3): sticky in 200svh, the scrub starts while the section enters ('top 85%'),
// video scale .6 -> 1 with the same clip, the vertical encode (reel-720x1280, object-fit cover; not a crop), words stacked
// in two rows at 20vw splitting outward x -+10vw -> -+50vw over 0-55 and gone by 70, a visible Play pill.
// Scrub: true on desktop, .25 on phones (§3).
// videoInView gets a 150 % margin and preloads, so the film is buffered before the stage sticks and runs on arrival.
// Click / Play: <dialog> with the 1080p film (loaded on click only), Esc closes, the page is inert behind it.
// videoInView: loads near view, plays in view, pauses off-screen; reduced motion or Save-Data keep the poster.
// No on-screen label (owner review 2026-10-31): the section's words say Made with AI.
// Owner review 2026-10-31: new film of AI ad shots; nothing from the service art or the Monument. Poster: its first shot.
import './section.css';
import { reel } from '../../lib/content.js';
import { media, escapeHtml } from '../../lib/data.js';
import { gsap, mm, DESK_Q, PHONE_Q, videoInView, prefersReduced, saveData } from '../../lib/motion.js';
import { TOP, BOTTOM, APEX } from '../../lib/chevron.js';

export function render() {
  return `
<section class="reel" id="reel" data-section="reel" data-scheme="night" data-chapter="2" data-cursor="Play" aria-labelledby="reel-title">
  <h2 class="visually-hidden" id="reel-title">${escapeHtml(reel.words.join(' '))}</h2>
  <div class="reel__runway">
    <div class="reel__stage">
      <button class="reel__frame" type="button" aria-haspopup="dialog" aria-label="Play the film: ${escapeHtml(reel.label)}">
        <video class="reel__video" muted playsinline loop preload="none" aria-hidden="true" tabindex="-1"
          poster="${media('reel-poster-1280.webp')}" data-poster-phone="${media('reel-poster-720.webp')}"
          data-src="${media('reel-1280x720.mp4')}" data-src-phone="${media('reel-720x1280.mp4')}"></video>
        <span class="reel__dim" aria-hidden="true"></span>
      </button>
      <p class="reel__word reel__word--a" aria-hidden="true"><span>${escapeHtml(reel.words[0])}</span></p>
      <p class="reel__word reel__word--b" aria-hidden="true"><span>${escapeHtml(reel.words[1])}</span></p>
      <div class="reel__foot">
        <span class="reel__play pill" aria-hidden="true">Play</span>
      </div>
    </div>
  </div>
  <dialog class="reel__dialog" aria-label="Film: ${escapeHtml(reel.label)}">
    <form method="dialog" class="reel__close-row"><button class="reel__close btn btn--ghost" type="submit">Close</button></form>
    <video class="reel__full" controls playsinline preload="none" data-src="${media('reel-1920x1080.mp4')}" data-src-phone="${media('reel-720x1280.mp4')}" poster="${media('reel-poster-1280.webp')}"></video>
  </dialog>
</section>`;
}

/** Chevron window -> full rect: 6 points, the window's shape is the mark's chevron (§3), q = 0..1 opens it. */
function frameClip(q, w, h) {
  const k = 1 - q;
  const pts = [
    [0, 0], [w - TOP * h * k, 0], [w, APEX * h], [w - BOTTOM * h * k, h], [0, h], [TOP * h * k, APEX * h],
  ];
  return `polygon(${pts.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(',')})`;
}

export function mount(el) {
  const video = el.querySelector('.reel__video');
  const dim = el.querySelector('.reel__dim');
  const frame = el.querySelector('.reel__frame');
  const runway = el.querySelector('.reel__runway');
  const [wa, wb] = el.querySelectorAll('.reel__word');
  const [sa, sb] = el.querySelectorAll('.reel__word span');
  const foot = el.querySelector('.reel__foot');
  const dialog = el.querySelector('.reel__dialog');
  const full = el.querySelector('.reel__full');

  // Phone poster is the vertical one.
  if (matchMedia('(max-width: 767px)').matches) video.poster = video.dataset.posterPhone;
  videoInView(video, { threshold: 0.25, seam: 0.5, margin: '150% 0px', preload: true });
  // Open on the P5 corridor (9.75 s into the 12 s loop), not the Monument day frame the hero already showed.

  // Dialog: the 1080p film on click only.
  frame.addEventListener('click', () => {
    const phone = matchMedia('(max-width: 767px)').matches;
    if (!full.src) full.src = phone ? full.dataset.srcPhone : full.dataset.src;
    dialog.showModal();
    if (!prefersReduced()) gsap.fromTo(dialog, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.75, ease: 'power3.inOut' });
    full.play?.().catch(() => {});
  });
  dialog.addEventListener('close', () => full.pause());
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });

  if (prefersReduced()) return;
  void saveData; // Save-Data: videoInView keeps the poster; the scrub still runs on it.

  mm.add({ desk: DESK_Q, phone: PHONE_Q }, (c) => {
    const phone = c.conditions.phone;
    const s = { q: 0 };
    const setClip = () => { frame.style.clipPath = frameClip(s.q, frame.offsetWidth, frame.offsetHeight); };
    const tl = gsap.timeline({ defaults: { ease: 'none' },
      scrollTrigger: { trigger: runway, start: phone ? 'top 85%' : 'top top', end: 'bottom bottom', scrub: phone ? 0.25 : true, onRefresh: setClip } });
    tl.set({}, {}, 100);
    tl.fromTo(frame, { scale: phone ? 0.6 : 0.25 }, { scale: 1, duration: 70, ease: 'power1.inOut' }, 0)
      .fromTo(s, { q: 0 }, { q: 1, duration: 70, ease: 'power1.inOut', onUpdate: setClip }, 0)
      .fromTo(dim, { opacity: 0.45 }, { opacity: 0.45, duration: 70 }, 0);
    if (phone) {
      // Two stacked rows hold, split outward (45-60), then lift away (55-70): the open window is clear by 70.
      // Audit: the words hold, readable in full, for the first 45 before they split.
      tl.fromTo(wa, { x: 0 }, { x: () => -0.5 * innerWidth, duration: 15 }, 45)
        .fromTo(wb, { x: 0 }, { x: () => 0.5 * innerWidth, duration: 15 }, 45)
        .to([sa, sb], { yPercent: -105, rotate: -6, duration: 10, ease: 'power2.in' }, 60);
    } else {
      const gap = () => (innerWidth < 1100 ? 0.05 : 0.2) * innerWidth; // tablets: smaller, or the words start off screen
      tl.fromTo(wa, { x: () => -gap() }, { x: 0, duration: 70, ease: 'power1.out' }, 0)
        .fromTo(wb, { x: () => gap() }, { x: 0, duration: 70, ease: 'power1.out' }, 0)
        .to([sa, sb], { yPercent: -105, rotate: -6, duration: 15, ease: 'power2.in' }, 70);
    }
    // Both: the film comes up to full brightness 70-85 (overlay .45 -> 0).
    tl.to(dim, { opacity: 0, duration: 15 }, 70)
      .fromTo(foot, { yPercent: 100, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 15, ease: 'power2.out' }, 85);
    setClip();
    return () => { frame.style.clipPath = ''; gsap.set([frame, dim, wa, wb, sa, sb, foot], { clearProps: 'all' }); };
  });
}
