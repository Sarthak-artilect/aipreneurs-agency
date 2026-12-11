// Shopify port: none (Port: static). Would be sections/statement-beats.liquid (blocks: beat text; setting: payoff).
// The sunset story (owner review 2026-10-31, replaces the separate Ember band and the black Beat by beat). One sticky
// stage: the hero's white melts into the Ember gradient, and the story arrives ON the gradient straight away, so there
// are no empty scrolls. Cream type (--band-0), one sentence per scroll. On the Rohit line a black dome rises (the sun
// goes down) and the Rohit moment comes in as one block (the Microsoft logo is gone: it is past work, owner 2026-11-23):
// the label "Who you work with", his photo, his name, who he is, three short credentials, the team, and a link down to the
// team block that follows; the payoff lands on black with a glow, with the School line under it.
// The "Today" chapter tag under the header is gone (owner 2026-11-23).
// Sticky 100svh in 400svh. Progress: hue 0-16 · beat 1 10-16, out 25-29 · beat 2 29-35, out 43-47 · beat 3 47-53,
// out 59-63 · dome 58-70 · photo + beat 4 64-70, out 77-81 · payoff 80-90 · held to 100. Scrub true desktop, .25 phone
// (§3). Cursor: Scroll over the whole stage. Same timeline on phones (same pass, gsap.matchMedia), with the photo smaller.
// Reduced motion and no JS: every beat in normal flow on the gradient, the payoff below.
import './section.css';
import { statement, founder } from '../../lib/content.js';
import { escapeHtml, media } from '../../lib/data.js';
import { gsap, mm, DESK_Q, PHONE_Q } from '../../lib/motion.js';
import { setHeaderScheme } from '../../lib/scheme.js';


export function render() {
  return `
<section class="statement" id="today" data-section="statement" data-scheme="paper" data-scheme-manual data-chapter="1" data-cursor="Scroll" aria-labelledby="statement-payoff">
  <div class="statement__runway">
    <div class="statement__stage">
      <div class="statement__hue" aria-hidden="true"></div>
      <div class="statement__dome" aria-hidden="true"></div>
      <div class="statement__glow" aria-hidden="true"></div>
      <div class="statement__col">
        ${statement.beats.map((b, i) => `<p class="statement__beat" data-beat="${i}">${escapeHtml(b)}</p>`).join('')}
        <div class="statement__beat statement__who" data-beat="${statement.beats.length}">
          <p class="statement__who-label t-label">${escapeHtml(statement.who.label)}</p>
          <span class="statement__face"><img src="${media(founder.imgSmall)}" width="420" height="391" alt="" loading="lazy" decoding="async"></span>
          <p class="statement__who-name">${escapeHtml(statement.who.name)}</p>
          <p class="statement__who-was">${escapeHtml(statement.who.line)}</p>
          <ul class="statement__who-creds" role="list">${statement.who.creds.map((c) => `<li>${escapeHtml(c)}</li>`).join('')}</ul>
          <p class="statement__who-team">${escapeHtml(statement.who.team)}</p>
          <a class="statement__meet" href="#team">${escapeHtml(statement.meet)} <span aria-hidden="true">↓</span></a>
        </div>
      </div>
      <div class="statement__end"><div class="statement__end-in">
        <h2 class="statement__payoff" id="statement-payoff">${escapeHtml(statement.payoff)}</h2>
        <p class="statement__school">${escapeHtml(statement.school.line)} <a class="statement__meet" href="${statement.school.href}" target="_blank" rel="noopener" data-track="school_click" data-section="statement">${escapeHtml(statement.school.label)}<span class="visually-hidden"> (opens in a new tab)</span> <span aria-hidden="true">↗</span></a></p>
      </div></div>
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
  const payoff = el.querySelector('.statement__end-in'); // the payoff line and the School line under it move as one (its parent does the centring: GSAP owns this one's transform)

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

    tl.fromTo(hue, { scaleY: 0.6 }, { scaleY: 1, duration: 16, ease: 'sine.out' }, 0); // the hero now ends on the film, not on white: the sunset is already more than half up as the section arrives
    const spans = [[10, 25], [29, 43], [47, 59], [64, 77]];
    beats.forEach((b, i) => {
      const [on, off] = spans[i];
      tl.to(b, { autoAlpha: 1, yPercent: 0, duration: 6, ease: 'power2.out' }, on)
        .to(b, { autoAlpha: 0, yPercent: -26, duration: 4, ease: 'power2.in' }, off);
    });
    tl.fromTo(dome, { scaleY: 0, scaleX: 1.15 }, { scaleY: 1, scaleX: 1, duration: 12, ease: 'sine.inOut' }, 58)
      .to(stage, { backgroundColor: '#000', duration: 1 }, 64)
      .to(hue, { opacity: 0, duration: 5 }, 65) // the dome's soft top edge must end on true black
      .to(payoff, { autoAlpha: 1, yPercent: 0, duration: 10, ease: 'power2.out' }, 80)
      .fromTo(glow, { opacity: 0, yPercent: 30 }, { opacity: 0.6, yPercent: 0, duration: 12 }, 80);
    return () => { tl.scrollTrigger?.kill(); tl.kill(); gsap.set([...beats, payoff, stage, hue, dome, glow], { clearProps: 'all' }); };
  });
}
