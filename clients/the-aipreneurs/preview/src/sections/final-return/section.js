// Port: static HTML partial + a small theme script; on Shopify, sections/final-cta.liquid. Default target: static
// HTML on Vercel (BRIEF A8 still open).
// Final CTA band, The Return (DD §5 row 11, M7; COPY.md Home row 11). Gradient 02 full-bleed. Three short lanes rise
// from below into the three feet of the inline »» (logo-5.svg polygons, never edited), which lands solid above the
// CTA: the story closes on the mark where it began. Scrubbed, unpinned (≈ 1 viewport). CTA, what-happens-next,
// email link and privacy line are static HTML, always tappable. Primary CTA (section final) switches to prefill C
// when the visitor marked checks in the chapters (lib/plan-picks.js). [data-cta-zone]: the sticky ask hides here.
import { primaryCta, policies, brand } from '../../lib/brand.js';
import { ctaAttrs, emailAttrs } from '../../lib/track.js';
import { iconMarkup, ICON, footAt } from '../../lib/lanes-geom.js';
import { gsap, scrub, drawStroke, prefersReduced, dashTo, loopVideo } from '../../lib/motion.js';
import { bindPicksCta } from '../../lib/plan-picks.js';
import { CREDENTIALS } from '../../lib/offer.js';

const W = 240, H = 250, SIZE = 96;
const AT = { x: W / 2 - (SIZE * ICON.width / ICON.height) / 2, y: 8, size: SIZE };
const COLS = { store: 48, ads: 120, workflows: 192 };

function returnSvg() {
  const lanes = Object.keys(COLS).map((id) => {
    const f = footAt(id, AT);
    const k = (H - f.y) * 0.5;
    return `<path class="ret__lane" d="M${COLS[id]} ${H} C${COLS[id]} ${(H - k).toFixed(1)} ${f.x.toFixed(1)} ${(f.y + k).toFixed(1)} ${f.x.toFixed(1)} ${f.y.toFixed(1)}" pathLength="1"/>`;
  }).join('');
  return `<svg class="ret__svg" viewBox="0 0 ${W} ${H}" aria-hidden="true" focusable="false">${lanes}${iconMarkup({ ...AT, cls: 'ret__icon' })}</svg>`;
}

export function render() {
  return `<section class="ret" data-section="final-return" data-cta-zone aria-labelledby="ret-title">
  <img class="ret__field" src="./img/brand-gradient-bg-02.webp" width="2000" height="1333" alt="" loading="lazy" decoding="async">
  <div class="ret__glow" aria-hidden="true"><video class="ret__video" muted playsinline loop preload="none" data-src="./video/glow-breath.mp4" tabindex="-1"></video></div>
  <div class="container ret__inner">
    ${returnSvg()}
    <h2 class="t-h2 ret__title" id="ret-title">Bring your store. Leave with a plan.</h2>
    <p class="t-lead ret__sub">Free AI growth audit: 30 minutes on your store, ads and workflows, with us.</p>
    <div class="ret__cta">
      <a class="btn btn--cta btn--lg btn--block" ${ctaAttrs('final', { primary: true })}>${primaryCta.label}</a>
      <p class="cta-micro" data-picks-micro>${primaryCta.micro}</p>
      <p class="ret__cred"><span>${CREDENTIALS.rohit.person}, ${CREDENTIALS.rohit.line}</span><span class="ret__sep" aria-hidden="true"> · </span><span>${CREDENTIALS.team.line}</span></p>
    </div>
    <p class="ret__next">Tap the button and WhatsApp opens with the message ready. We reply within ${policies.replyTime} to fix a time.</p>
    ${policies.cancellation.summary ? `<p class="ret__next">${policies.cancellation.summary}</p>` : ''}
    <p class="ret__email"><a class="text-link" ${emailAttrs(brand.contact.email, 'final')}>Prefer email? ${brand.contact.email}</a></p>
    <p class="ret__privacy t-micro">${policies.privacyLine}</p>
  </div>
</section>`;
}

export function mount(el) {
  bindPicksCta(el.querySelector('[data-cta-primary]'), el.querySelector('[data-picks-micro]'));
  const lanes = [...el.querySelectorAll('.ret__lane')];
  const icon = el.querySelector('.ret__icon');
  loopVideo(el.querySelector('.ret__video')); // V1 (DD §4.11): desktop only, after load + idle, in view only
  if (prefersReduced()) { drawStroke(lanes); return; }
  // Lanes rise into the feet (Workflows leads, as in M1), then the mark lands solid in the last 20 %.
  lanes.forEach((p) => { p.style.strokeDasharray = '1 1'; p.style.strokeDashoffset = '1'; });
  gsap.set(icon, { fillOpacity: 0.3 });
  scrub(el, { start: 'top 85%', end: 'center 55%' }, (tl) => {
    tl.add(dashTo(lanes[2], 1, 0, { duration: 0.8, ease: 'none' }), 0)
      .add(dashTo(lanes[0], 1, 0, { duration: 0.72, ease: 'none' }), 0.08)
      .add(dashTo(lanes[1], 1, 0, { duration: 0.64, ease: 'none' }), 0.16)
      .to(icon, { fillOpacity: 0.85, duration: 0.2, ease: 'none' }, 0.8);
  });
}
