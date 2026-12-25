// Port: src/components/OpenTeaser.astro + <script> importing mount().
// Home 04 OPEN · Workshop teaser (DESIGN-DIRECTION §5 home row 8, STORYBOARD home 9). Mint pegboard with 3 tools,
// each hanging over its painted outline; as a tool comes into view it lifts off the board (small version of the
// Shadow Board). Desktop: a row of 3. Phone: a snap rail; each tool lifts as it snaps in (playInView per tool, which
// also sees horizontal visibility). Facts: syllabus + quiz URLs ✅ (pages__facts.md "Full syllabus: /pages/syllabus
// (open-source, ungated)", "Self-check quiz: /pages/quiz"); Claude Code setup link is missing.md #6. Manifesto line
// verbatim from pages__manifesto.md, credited to the school.
import { openTools, manifesto } from '../../lib/brand.js';
import { route } from '../../lib/data.js';
import { gsap, playInView } from '../../lib/motion.js';
import './section.css';

export const id = 'open-teaser';
const ICON = {
  syllabus: 'M24 16 L64 16 L76 28 L76 84 L24 84 Z M64 16 L64 28 L76 28 M34 44 L66 44 M34 56 L66 56 M34 68 L54 68',
  quiz: 'M50 84 C30 84 16 70 16 50 C16 30 30 16 50 16 C70 16 84 30 84 50 C84 70 70 84 50 84 Z M40 40 C40 30 60 30 60 40 C60 48 50 48 50 58 M50 68 L50 70',
  'claude-code': 'M18 22 L82 22 L82 78 L18 78 Z M18 34 L82 34 M30 48 L40 56 L30 64 M46 64 L62 64',
};
const ext = (url, label) => `<a class="tool__link" href="${url}" target="_blank" rel="noopener">${label}<span class="visually-hidden"> (opens in a new tab)</span> <span aria-hidden="true">↗</span></a>`;

export function render() {
  const pick = ['syllabus', 'quiz', 'claude-code'].map((k) => openTools.find((t) => t.key === k));
  const tools = pick.map((t) => `<li class="tool">
    <svg class="tool__outline" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><path d="${ICON[t.key]}"/></svg>
    <div class="tool__shadow" aria-hidden="true"></div>
    <div class="tool__card">
      <svg class="tool__icon" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><path d="${ICON[t.key]}"/></svg>
      <h3 class="tool__name">${t.name}</h3>
      ${t.note ? `<p class="tool__note">${t.note}</p>` : ''}
      ${t.url ? ext(t.url, 'Open') : `<p class="tool__todo">${t.link}</p>`}
    </div>
  </li>`).join('');
  return `<section class="open section" id="open" data-tint="--t-workshop" data-chapter="04" aria-labelledby="open-title">
  <div class="container">
    <p class="spec open__kicker"><span>04</span> Open</p>
    <h2 id="open-title" class="open__title inkable"><span class="inkable__pencil">Open Workshop</span><span class="inkable__ink" aria-hidden="true">Open Workshop</span></h2>
    <figure class="open__quote">
      <blockquote><p>${manifesto.line}</p></blockquote>
      <figcaption>${ext(manifesto.url, manifesto.credit)}</figcaption>
    </figure>
    <ul class="open__board" role="list" tabindex="0" aria-label="Three free resources from The AiPreneurs School">${tools}</ul>
    <p class="open__more"><a class="btn btn--solid" href="${route('/products/open-workshop') || '#'}">Open the workshop <span aria-hidden="true">→</span></a></p>
  </div>
</section>`;
}

export function mount(el) {
  // Heading: sketch → ink (title ink copy wipes from the left, the manifesto quote slides in). Both breakpoints.
  const head = el.querySelector('.open__title');
  playInView(head, () => gsap.timeline()
    .fromTo(head.querySelector('.inkable__ink') || head, { '--ink-p': 0 }, { '--ink-p': 1, duration: 0.9, ease: 'expo.out' })
    .fromTo(el.querySelector('.open__quote'), { x: -24, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.8, ease: 'expo.out' }, 0.2),
  { threshold: 0.3, replay: false, tapToReplay: false });
  el.querySelectorAll('.tool').forEach((t, i) => playInView(t, () => gsap.timeline()
    .fromTo(t.querySelector('.tool__card'), { y: 0, rotation: -2 }, { y: -14, rotation: 0, duration: 0.45, ease: 'expo.out', delay: (i % 3) * 0.12 })
    .fromTo(t.querySelector('.tool__shadow'), { opacity: 0 }, { opacity: 1, duration: 0.45, ease: 'expo.out' }, '<'),
  { threshold: 0.5, tapToReplay: false }));
}
