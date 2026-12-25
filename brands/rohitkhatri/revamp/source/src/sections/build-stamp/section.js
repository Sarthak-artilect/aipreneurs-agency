// Port: src/components/BuildStamp.astro + <script> importing mount().
// Home 01 BUILD · The Stamp (DESIGN-DIRECTION §4.2, §5 home row 5, STORYBOARD home 5). Drafting paper; each card
// draws its frame, its title inks, then Rohit's arm brings a stamp down on it.
// Honesty rule (§4.2): the red SHIPPED stamp lands only on the ✅ card ("three-time founder who has built AI-native
// products from scratch", FACTS.md row 4). The Microsoft card (✅ row 1) gets an ink "NOW" stamp, not a red claim
// (the AD/owner call on "SHIPPED for a role" is still open). Venture cards are placeholders (missing.md #1, #2) and
// get a dashed pencil "[pending]" stamp: same motion, no red, no claim.
// Desktop: one arm travels the row and stamps each card in turn (playInView on the row); its rubber swaps per card
// (red only over the ✅ founder card, ink for "Now", pencil for "[pending]": fact-check r0 M3). Phone / tablet:
// playInView per card, the arm enters from the right edge, presses, exits; the three venture cards collapse into one
// "3 ventures · names pending" card (no tall empty placeholders). Reduced motion: cards inked, stamps in place.
import { brand } from '../../lib/brand.js';
import { needsInput } from '../../lib/data.js';
import { gsap, mm, playInView } from '../../lib/motion.js';
import './section.css';

export const id = 'build-stamp';

const CARDS = [
  { kind: 'Founder', title: 'Three-time founder', line: `${brand.founderLine.replace(/^a /, 'A ')}.`, stamp: 'shipped', label: 'Shipped' },
  { kind: 'Day job', title: 'Senior Product Manager at Microsoft', line: needsInput('Team, years, what he ships there'), stamp: 'now', label: 'Now' },
  ...brand.ventures.map((v, i) => ({ kind: `Venture ${i + 1}`, title: null, line: v.name, stamp: 'pending', label: '[pending]' })),
];

/** Rohit's forearm (dark tee sleeve, true skin) holding a rubber stamp. Original drawing; colours from tokens. */
export const stampArm = (kind = 'shipped') => `<svg class="sarm sarm--${kind}" viewBox="0 0 160 200" width="160" height="200" aria-hidden="true" focusable="false">
  <path class="sarm__base" d="M38 150 L126 150 L126 172 L38 172 Z"/><path class="sarm__rubber" d="M42 172 L122 172 L122 180 L42 180 Z"/>
  <path class="sarm__neck" d="M73 124 L91 124 L94 150 L70 150 Z"/><path class="sarm__knob" d="M62 124 C62 112 102 112 102 124 C102 134 62 134 62 124 Z"/>
  <path class="sarm__skin" d="M128 22 L156 40 L106 112 L82 98 Z"/>
  <path class="sarm__skin" d="M62 100 C66 86 92 82 104 94 C112 104 108 120 96 126 C84 132 66 128 62 116 Z"/>
  <path class="sarm__tee" d="M112 -4 L170 -4 L170 46 L138 56 Z"/>
  <path class="sarm__ink" d="M38 150 L126 150 L126 180 L38 180 Z M73 124 L70 150 M91 124 L94 150 M62 124 C62 112 102 112 102 124 C102 134 62 134 62 124 Z M128 22 L106 112 M156 40 L106 112 M62 100 C66 86 92 82 104 94 C112 104 108 120 96 126 C84 132 66 128 62 116 Z M70 104 C76 100 86 100 92 104 M112 -4 L138 56 L170 46"/>
</svg>`;

const MERGED = { kind: 'Ventures', title: null, line: '<span class="needs-input" title="Venture names, years, one line each — needs client input">[3 ventures · names pending]</span>', stamp: 'pending', label: '[pending]', cls: ' bcard--merged' };

export function render() {
  const cards = [...CARDS.map((c, i) => (i > 1 ? { ...c, cls: ' bcard--venture' } : c)), MERGED].map((c) => `<li class="bcard bcard--${c.stamp}${c.cls || ''}">
    <div class="bcard__frame" aria-hidden="true"></div>
    <p class="spec bcard__k">${c.kind}</p>
    ${c.title ? `<h3 class="bcard__t inkable"><span class="inkable__pencil">${c.title}</span><span class="inkable__ink" aria-hidden="true">${c.title}</span></h3>` : ''}
    <p class="bcard__l">${c.line}</p>
    <p class="stamp stamp--${c.stamp}"><span class="visually-hidden">Status: </span>${c.label}</p>
    <div class="bcard__arm">${stampArm(c.stamp)}</div>
  </li>`).join('');
  return `<section class="build section" id="build" data-tint="--t-build" data-chapter="01" aria-labelledby="build-title">
  <div class="container">
    <p class="spec build__kicker"><span>01</span> Build</p>
    <h2 id="build-title" class="build__title">First the sketch, then the shipped thing.</h2>
    <p class="build__sub">Only what is on the record gets the red stamp. The rest stays in pencil until Rohit confirms it. ${brand.career}</p>
    <div class="build__table">
      <ol class="build__row" role="list">${cards}</ol>
      <div class="build__arm" aria-hidden="true">${stampArm('shipped')}</div>
    </div>
  </div>
</section>`;
}

/** One card's stamp beats, placed on `tl` at `t` (seconds). `arm` = the arm to animate on phones (null on desktop). */
function cardBeats(tl, card, t, arm) {
  const frame = card.querySelector('.bcard__frame');
  const ink = card.querySelector('.inkable');
  const stamp = card.querySelector('.stamp');
  tl.fromTo(frame, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.5, ease: 'power3.inOut' }, t);
  if (ink) tl.fromTo(ink.querySelector('.inkable__ink') || ink, { '--ink-p': 0 }, { '--ink-p': 1, duration: 0.45, ease: 'expo.out' }, t + 0.2);
  tl.fromTo(card.querySelectorAll('.bcard__l, .bcard__k'), { autoAlpha: 0.35 }, { autoAlpha: 1, duration: 0.45, ease: 'expo.out' }, t + 0.2);
  if (arm) {
    tl.fromTo(arm, { xPercent: 70, autoAlpha: 0 }, { xPercent: 0, autoAlpha: 1, duration: 0.35, ease: 'expo.out' }, t + 0.3)
      .to(arm, { y: 14, duration: 0.12, ease: 'power4.in' }, t + 0.63)
      .to(arm, { y: 0, duration: 0.3, ease: 'expo.out' }, t + 0.8)
      .to(arm, { xPercent: 70, autoAlpha: 0, duration: 0.35, ease: 'power4.in' }, t + 1.0);
  }
  tl.fromTo(stamp, { scale: 1.25, autoAlpha: 0, rotation: -8 }, { scale: 1, autoAlpha: 1, rotation: -4, duration: 0.22, ease: 'power4.in' }, t + 0.75)
    .fromTo(stamp, { '--bleed': 0.6 }, { '--bleed': 1, duration: 0.33, ease: 'expo.out' }, t + 0.97)
    .fromTo(card, { y: 2 }, { y: 0, duration: 0.33, ease: 'expo.out' }, t + 0.97);
}

export function mount(el) {
  const row = el.querySelector('.build__row');
  const cards = [...el.querySelectorAll('.bcard')];
  const arm = el.querySelector('.build__arm');

  // Desktop (>= 1024): the arm walks the row (0.55 s per card) and stamps each card in turn.
  mm.add('(min-width: 1024px)', () => playInView(row, () => {
    const tl = gsap.timeline();
    const desk = cards.filter((c) => !c.classList.contains('bcard--merged'));
    const armSvg = arm.querySelector('svg');
    const rubber = (c) => () => { armSvg.setAttribute('class', `sarm sarm--${[...c.classList].find((k) => /^bcard--(shipped|now|pending)$/.test(k)).slice(7)}`); };
    rubber(desk[0])();
    const pos = (c) => ({ x: c.offsetLeft + c.offsetWidth - arm.offsetWidth * 0.62, y: c.offsetTop + c.offsetHeight - arm.offsetHeight * 0.92 });
    gsap.set(arm, { x: pos(desk[0]).x, y: pos(desk[0]).y - 40, autoAlpha: 0 });
    tl.to(arm, { autoAlpha: 1, y: pos(desk[0]).y, duration: 0.35, ease: 'expo.out' }, 0.2);
    desk.forEach((c, i) => {
      const t = i * 0.55;
      if (i) tl.add(rubber(c), t + 0.3).to(arm, { x: pos(c).x, y: pos(c).y, duration: 0.5, ease: 'power3.inOut' }, t + 0.2);
      tl.to(arm, { y: `+=${14}`, duration: 0.12, ease: 'power4.in' }, t + 0.63).to(arm, { y: `-=${14}`, duration: 0.3, ease: 'expo.out' }, t + 0.8);
      cardBeats(tl, c, t, null);
    });
    tl.to(arm, { autoAlpha: 0, y: '-=40', duration: 0.4, ease: 'power4.in' }, desk.length * 0.55 + 0.6);
    return tl;
  }, { threshold: 0.35 }));

  // Phone / tablet: one scene per card, the arm enters from the right edge.
  mm.add('(max-width: 1023.98px)', () => {
    const offs = cards.filter((c) => !c.classList.contains('bcard--venture')).map((c) => playInView(c, () => { const tl = gsap.timeline(); cardBeats(tl, c, 0, c.querySelector('.bcard__arm')); return tl; }, { threshold: 0.5 }));
    return () => offs.forEach((f) => f());
  });
}
