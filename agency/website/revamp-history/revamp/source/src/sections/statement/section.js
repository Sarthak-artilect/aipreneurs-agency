// Shopify port: none (Port: static). Would be sections/statement-beats.liquid (blocks: beat text; setting: payoff).
// The sunset story (owner review 2026-10-31, replaces the separate Ember band and the black Beat by beat). One sticky
// stage: the hero's white melts into the Ember gradient, and the story arrives ON the gradient straight away, so there
// are no empty scrolls. Cream type (--band-0), one sentence per scroll. On the Rohit line a black dome rises (the sun
// goes down) and the Microsoft logo fills the background; the payoff lands on black with an ember glow.
// Sticky 100svh in 400svh. Progress: hue 0-16 · beat 1 10-16, out 25-29 · beat 2 29-35, out 43-47 · beat 3 47-53,
// out 59-63 · dome 58-70 · logo + beat 4 64-70, out 77-81 · payoff 80-90 · held to 100. Scrub true desktop, .25 phone
// (§3). Cursor: Scroll over the whole stage. Same timeline on phones (same pass, gsap.matchMedia), with the logo smaller.
// Reduced motion and no JS: every beat in normal flow on the gradient, the payoff below.
import './section.css';
import { statement } from '../../lib/content.js';
import { escapeHtml } from '../../lib/data.js';
import { chapterTag } from '../../lib/logo.js';
import { gsap, mm, DESK_Q, PHONE_Q } from '../../lib/motion.js';
import { setHeaderScheme } from '../../lib/scheme.js';

// Four-square Microsoft logo, drawn to its published proportions. Owner request; see missing.md P5 before launch.
const MS = ['#f25022', '#7fba00', '#00a4ef', '#ffb900'];

export function render() {
  return `
<section class="statement" id="today" data-section="statement" data-scheme="paper" data-scheme-manual data-chapter="1" data-cursor="Scroll" aria-labelledby="statement-payoff">
  <div class="statement__runway">
    <div class="statement__stage">
      <div class="statement__hue" aria-hidden="true"></div>
      <div class="statement__dome" aria-hidden="true"></div>
      <div class="statement__glow" aria-hidden="true"></div>
      <div class="statement__ms" aria-hidden="true">${MS.map((c) => `<i style="background:${c}"></i>`).join('')}</div>
      ${chapterTag(1, 'Today', 'statement__chapter')}
      <div class="statement__col">
        ${statement.beats.map((b, i) => `<p class="statement__beat" data-beat="${i}">${escapeHtml(b)}</p>`).join('')}
      </div>
      <h2 class="statement__payoff" id="statement-payoff">${escapeHtml(statement.payoff)}</h2>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  const runway = el.querySelector('.statement__runway');
  const beats = [...el.querySelectorAll('.statement__beat')];
  const stage = el.querySelector('.statement__stage');
  const hue = el.querySelector('.statement__hue');
  const dome = el.querySelector('.statement__dome');
  const glow = el.querySelector('.statement__glow');
  const tag = el.querySelector('.statement__chapter');
  const payoff = el.querySelector('.statement__payoff');
  const squares = [...el.querySelectorAll('.statement__ms i')];

  mm.add({ desk: DESK_Q, phone: PHONE_Q }, (c) => {
    const phone = c.conditions.phone;
    const night = (p) => setHeaderScheme(p < 0.64 ? 'paper' : 'night');
    const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: {
      trigger: runway, start: 'top top', end: 'bottom bottom', scrub: phone ? 0.25 : true,
      onUpdate: (self) => night(self.progress), onEnterBack: (self) => night(self.progress),
      onLeave: () => setHeaderScheme('night'), onLeaveBack: () => setHeaderScheme('paper'),
    } });
    tl.set({}, {}, 100);
    gsap.set(beats, { autoAlpha: 0, yPercent: 26 });
    gsap.set(payoff, { autoAlpha: 0, yPercent: 40 });
    gsap.set(squares, { autoAlpha: 0, scale: 0.86 });
    gsap.set(tag, { color: '#000', autoAlpha: 0 });

    tl.fromTo(hue, { scaleY: 0.6 }, { scaleY: 1, duration: 16, ease: 'sine.out' }, 0) // the hero now ends on the film, not on white: the sunset is already more than half up as the section arrives
      .to(tag, { autoAlpha: 1, duration: 4 }, 6); // not while the section is still sliding up over the hero
    const spans = [[10, 25], [29, 43], [47, 59], [64, 77]];
    beats.forEach((b, i) => {
      const [on, off] = spans[i];
      tl.to(b, { autoAlpha: 1, yPercent: 0, duration: 6, ease: 'power2.out' }, on)
        .to(b, { autoAlpha: 0, yPercent: -26, duration: 4, ease: 'power2.in' }, off);
    });
    tl.fromTo(dome, { scaleY: 0, scaleX: 1.15 }, { scaleY: 1, scaleX: 1, duration: 12, ease: 'sine.inOut' }, 58)
      .to(tag, { color: '#fff', duration: 4 }, 62)
      .to(stage, { backgroundColor: '#000', duration: 1 }, 64)
      .to(hue, { opacity: 0, duration: 5 }, 65) // the dome's soft top edge must end on true black
      .to(squares, { autoAlpha: 1, scale: 1, duration: 6, stagger: 0.8, ease: 'power2.out' }, 63)
      .to(squares, { autoAlpha: 0, scale: 1.05, duration: 4 }, 77)
      .to(payoff, { autoAlpha: 1, yPercent: 0, duration: 10, ease: 'power2.out' }, 80)
      .fromTo(glow, { opacity: 0, yPercent: 30 }, { opacity: 0.6, yPercent: 0, duration: 12 }, 80);
    return () => { tl.scrollTrigger?.kill(); tl.kill(); gsap.set([...beats, payoff, ...squares, stage, hue, dome, glow, tag], { clearProps: 'all' }); };
  });
}
