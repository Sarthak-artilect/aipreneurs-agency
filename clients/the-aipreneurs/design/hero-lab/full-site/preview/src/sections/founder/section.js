// Shopify port: none (Port: static). Would be sections/founder.liquid (image, name, role, quote, path, beliefs, team roles, links).
// "Who you work with" (owner 2026-11-23): the block now sits right after the Today story, before the services. Next to
// the portrait: who Rohit is, one line in his voice and his path in steps. Under it (owner review 2026-11-23, in place
// of the belief lines and role chips): three proofs in large type, his Instagram audience, his weekly newsletter and
// the team. The reveal below is unchanged; the proofs come in with the site's own data-reveal, the same on phones.
// Rohit rises (DESIGN-DIRECTION §4.10, §0 Team row). A paper dome rises out of black (scrub, section top bottom ->
// top 40 %), the header logo turns green (data-scheme paper), a full-section-height ember chevron blade passes (once,
// 1.1 s, 9vw) and Rohit is standing behind it: the portrait clip follows the blade's own edge, scale 1.08 -> 1; the
// name rises (lineRise) from +.3 s. Type and layout scale from LeftClick, motion ours. One founder, no team photos or names.
// The lid sits in the section's top padding, under the grid, so no dome state can overlap the portrait or the name.
// Fix r3 (desktop): the lid is shorter (section-y x .5 + 6svh), so the portrait is already on screen when the blade
// fires at the section's 'top 70%' (it used to fire off the portrait at 70 %, below the fold, and the portrait sat
// clipped to nothing while the dome ran); if the
// page opens below the trigger the scene is shown finished, never clipped.
// Phone (same pass, gsap.matchMedia): full-width portrait (max 560 px, the source limit), the same scene once the
// portrait is half in view (r3: once started it always finishes); name 15vw; the dome scrub runs on both.
// Desktop: portrait and text sit level, the name stays clear of the portrait (owner review 2026-10-31).
// Facts: owner-brief-2026-10-31 row 8, missing.md R1/R2 (Instagram link only, no follower count), §0 team line.
// The portrait is the cut-out Rohit still has to approve (file name says so). Reduced motion: everything in place.
import './section.css';
import { founder } from '../../lib/content.js';
import { media, escapeHtml } from '../../lib/data.js';
import { gsap, mm, DESK_Q, PHONE_Q, ScrollTrigger, prefersReduced, lineRise } from '../../lib/motion.js';
import { blade as bladeShape, bladeX, TOP, BOTTOM, APEX } from '../../lib/chevron.js';

export function render() {
  return `
<section class="founder" id="team" data-section="founder" data-scheme="paper" data-chapter="1" aria-labelledby="founder-name">
  <div class="founder__cover" aria-hidden="true"></div>
  <span class="founder__blade" aria-hidden="true"></span>
  <div class="founder__grid">
    <div class="founder__portrait">
      <div class="founder__img">
        <img src="${media(founder.img)}" srcset="${media(founder.imgSmall)} 420w, ${media(founder.img)} 560w" sizes="(max-width: 767px) calc(100vw - 32px), 560px"
          width="560" height="522" alt="${escapeHtml(founder.name)}" loading="lazy" decoding="async">
      </div>
    </div>
    <div class="founder__text">
      <p class="eyebrow">${escapeHtml(founder.eyebrow)}</p>
      <h2 class="founder__name" id="founder-name">${escapeHtml(founder.name)}</h2>
      <p class="founder__role">${escapeHtml(founder.role)}</p>
      <p class="founder__say">“${escapeHtml(founder.say)}”</p>
      <ol class="founder__path" role="list" aria-label="Rohit's path so far">${founder.path.map((p) => `<li>${escapeHtml(p)}</li>`).join('')}<li class="is-now">${escapeHtml(founder.now)}</li></ol>
      <p class="founder__links">
        <a class="link-underline" href="${founder.linkedin}" target="_blank" rel="noopener" data-track="linkedin_click" data-section="founder">LinkedIn<span class="visually-hidden"> (opens in a new tab)</span> <span aria-hidden="true">↗</span></a>
        <a class="link-underline" href="${founder.instagram}" target="_blank" rel="noopener" data-track="instagram_click" data-section="founder">Instagram<span class="visually-hidden"> (opens in a new tab)</span> <span aria-hidden="true">↗</span></a>
      </p>
    </div>
  </div>
  <ul class="founder__proofs" role="list" data-reveal-group="110">${founder.proofs.map((p) => `
    <li data-reveal><p class="founder__big">${escapeHtml(p.big)}</p><p class="founder__proof">${escapeHtml(p.line)}</p></li>`).join('')}
  </ul>
</section>`;
}

export function mount(el) {
  const cover = el.querySelector('.founder__cover');
  const img = el.querySelector('.founder__img');
  const pic = img.querySelector('img');
  const blade = el.querySelector('.founder__blade');
  const name = el.querySelector('.founder__name');
  if (prefersReduced()) return;

  const rise = lineRise(name, { trigger: false });

  /* One chevron edge across the whole section: the blade rides it, the portrait shows only what lies left of it. */
  let geo = null;
  addEventListener('resize', () => { geo = null; }, { passive: true });
  const measure = () => {
    const sr = el.getBoundingClientRect();
    const pr = img.getBoundingClientRect();
    const H = sr.height;
    const b = bladeShape(innerWidth * 0.09, H);
    blade.style.width = `${b.width}px`;
    blade.style.clipPath = b.clip;
    geo = { W: sr.width, H, b, thick: b.width - BOTTOM * H, px: pr.left - sr.left, py: pr.top - sr.top };
  };
  const set = (p) => {
    if (!geo) measure();
    const { W, H, b, thick, px, py } = geo;
    const apex = p * (W + BOTTOM * H + thick);
    blade.style.transform = `translate3d(${bladeX(apex, b.width).toFixed(1)}px,0,0)`;
    blade.style.visibility = p <= 0 || p >= 1 ? 'hidden' : 'visible';
    if (p >= 1) { img.style.clipPath = 'none'; return; }
    const x0 = apex - TOP * H - px, x1 = apex - px, x2 = apex - BOTTOM * H - px;
    const y0 = -py, y1 = APEX * H - py, y2 = H - py;
    const left = Math.min(0, x0, x2) - 1;
    img.style.clipPath = `polygon(${left.toFixed(1)}px ${y0.toFixed(1)}px, ${x0.toFixed(1)}px ${y0.toFixed(1)}px, ${x1.toFixed(1)}px ${y1.toFixed(1)}px, ${x2.toFixed(1)}px ${y2.toFixed(1)}px, ${left.toFixed(1)}px ${y2.toFixed(1)}px)`;
  };
  const scene = () => {
    geo = null;
    const s = { p: 0 };
    set(0);
    const tl = gsap.timeline({ paused: true })
      .to(s, { p: 1, duration: 1.1, ease: 'power3.inOut', onUpdate: () => set(s.p) }, 0)
      .fromTo(pic, { scale: 1.08 }, { scale: 1, duration: 1.1, ease: 'power3.inOut' }, 0)
      .add(() => rise?.tween?.play(), 0.3);
    return tl;
  };

  mm.add({ desk: DESK_Q, phone: PHONE_Q }, (c) => {
    // Dome: scrubbed on both. The black lid lifts with a curved edge, so the paper reads as rising out of black.
    const dome = gsap.fromTo(cover, { scaleY: 1 }, { scaleY: 0, ease: 'sine.out',
      scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 40%', scrub: c.conditions.phone ? 0.25 : true } });
    const reset = () => { img.style.clipPath = ''; blade.style.visibility = 'hidden'; };
    if (c.conditions.phone) {
      // Phone: the same pass once the portrait is half in view. Once started it always finishes (playInView would pause
      // it off-screen, and a fast flick past Rohit left him half clipped).
      const tl = scene();
      const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { tl.play(); io.disconnect(); } }, { threshold: 0.5 });
      io.observe(el.querySelector('.founder__portrait'));
      return () => { io.disconnect(); tl.progress(1).kill(); dome.scrollTrigger?.kill(); reset(); };
    }
    const tl = scene();
    const st = ScrollTrigger.create({ trigger: el, start: 'top 70%', once: true, onEnter: () => tl.play() });
    if (st.progress > 0 || scrollY > st.start) tl.progress(1); // opened below the trigger: the finished frame
    return () => { st.kill(); tl.progress(1).kill(); dome.scrollTrigger?.kill(); reset(); };
  });
}
