// Port: src/components/ShareWorlds.astro + <script> importing mount().
// Home 03 SHARE · Worlds today + Creator (DESIGN-DIRECTION §5 home row 7, STORYBOARD home 7–8). Four wide bands, one
// per world: what it is, who it is for, the action, its status, and the prop Rohit holds for it (book, wrench, mic,
// lamp; CHARACTER.md §6). Each band inks in from the left as it enters (tint wipe + prop stroke draw + words slide),
// the same scene on every breakpoint (playInView). Each band carries its own world tint (a page-level tint per
// band was tried and dropped: bands are shorter than the 40 svh tint edge, so adjacent tweens muddied the paper).
// Creator (r2): one compact row: Instagram · YouTube · the school's newsletter + one reels chip (missing.md #7).
// The newsletter is the school's, labelled so (fact-check r0 M4). NO follower / subscriber /
// reader numbers anywhere (#8, #14). Collaboration names are 📄 and stay hidden.
// Facts: School rows ✅ FACTS.md row 7 + pages__facts.md ("teaches working professionals, career switchers, students,
// and small-business owners to use AI inside the work they already do"; Rohit "teaches every live session").
import { worlds, newsletter } from '../../lib/brand.js';
import { formatPrice, needsInput, needsChip, route } from '../../lib/data.js';
import { gsap, playInView, drawStroke } from '../../lib/motion.js';
import './section.css';

export const id = 'share-worlds';

const PROPS = {
  school: 'M14 20 C26 14 40 14 50 22 C60 14 74 14 86 20 L86 74 C74 68 60 68 50 76 C40 68 26 68 14 74 Z M50 22 L50 76 M22 32 C30 29 38 29 44 32 M22 42 C30 39 38 39 44 42 M56 32 C62 29 70 29 78 32',
  agency: 'M30 18 C20 22 16 34 22 42 L32 38 L38 44 L34 54 C42 60 54 56 58 46 L82 72 C86 76 82 82 78 80 L52 54 C42 60 30 56 26 48 Z M78 76 L80 78',
  content: 'M40 14 C40 8 60 8 60 14 L60 46 C60 54 40 54 40 46 Z M30 40 C30 56 70 56 70 40 M50 56 L50 72 M38 74 L62 74 M44 22 L56 22 M44 30 L56 30',
  dharma: 'M30 80 L70 80 M50 80 L50 54 M34 54 L66 54 L58 26 L42 26 Z M50 26 L50 18 M40 40 C44 44 56 44 60 40',
};
const ext = (url, label, cls = 'band__act') => `<a class="${cls}" href="${url}" target="_blank" rel="noopener">${label}<span class="visually-hidden"> (opens in a new tab)</span> <span aria-hidden="true">↗</span></a>`;

const DETAIL = {
  school: {
    what: 'An Indian career-upskilling school that runs short, live, mentor-led cohorts.',
    who: 'Working professionals, career switchers, students, and small-business owners who want to use AI inside the work they already do.',
    status: `Rohit teaches every live session of AI Foundations. ${formatPrice(1999)} · 14-day refund.`,
  },
  agency: { what: needsInput('What the agency does'), who: needsInput('Who it is for'), status: needsInput('Status + 2–3 real results') },
  content: { what: needsInput('What he posts, where'), who: needsInput('Who it is for'), status: needsInput('Channels + cadence (no numbers)') },
  dharma: { what: needsInput('Tagline'), who: needsInput('Who it is for'), status: needsInput('Status') }, // URL + handle = the action slot
};

export function render() {
  const bands = worlds.map((w, i) => {
    const d = DETAIL[w.key];
    const act = w.url ? ext(w.url, w.action) : `<span class="band__act band__act--todo">${w.action}</span>`;
    return `<li class="band band--${w.key}" style="--band-tint:${w.tint}">
      <div class="band__fill" aria-hidden="true"></div>
      <svg class="band__prop" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><circle cx="50" cy="50" r="46"/><path pathLength="1" d="${PROPS[w.key]}"/></svg>
      <div class="band__body">
        <p class="spec band__n">0${i + 1}</p>
        <h3 class="band__name">${w.name}</h3>
        <dl class="band__dl${w.url ? '' : ' band__dl--todo'}">
          <div><dt class="spec">What it is</dt><dd>${d.what}</dd></div>
          <div><dt class="spec">Who it is for</dt><dd>${d.who}</dd></div>
          <div><dt class="spec">Status</dt><dd>${d.status}</dd></div>
        </dl>
        ${w.url ? '' : `<p class="band__collapsed">${needsChip('What · who · status')}</p>`}
        ${act}
      </div>
    </li>`;
  }).join('');
  return `<section class="share section" id="share" data-tint="--t-share" data-chapter="03" aria-labelledby="share-title">
  <div class="container">
    <p class="spec share__kicker"><span>03</span> Share</p>
    <h2 id="share-title" class="share__title">Four worlds, today.</h2>
    <ul class="share__bands" role="list">${bands}</ul>
    <p class="share__all"><a class="btn btn--solid" href="${route('/collections/worlds') || '#'}">All four worlds <span aria-hidden="true">→</span></a></p>
  </div>
  <div class="creator container" aria-labelledby="creator-title">
    <h3 id="creator-title" class="creator__title">Made in the open</h3>
    <ul class="creator__row" role="list">
      <li class="creator__item"><span class="creator__k">Instagram</span> ${needsChip('URL')}</li>
      <li class="creator__item"><span class="creator__k">YouTube</span> ${needsChip('URL')}</li>
      <li class="creator__item">${ext(newsletter.url, newsletter.label, 'creator__link')}</li>
      <li class="creator__item">${needsChip('reels')}</li>
    </ul>
  </div>
</section>`;
}

export function mount(el) {
  // Bands: tint wipes in from the left, the prop draws, the words slide in. Same scene on every breakpoint.
  el.querySelectorAll('.band').forEach((b) => playInView(b, () => {
    const tl = gsap.timeline();
    tl.fromTo(b.querySelector('.band__fill'), { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1, ease: 'expo.out' }, 0)
      .fromTo(b.querySelector('.band__body'), { x: -24, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.8, ease: 'expo.out' }, 0.32) // after the wipe edge has passed
      .fromTo(b.querySelector('.band__prop'), { rotation: -10, scale: 0.9 }, { rotation: 0, scale: 1, duration: 0.8, ease: 'expo.out' }, 0.2);
    const draw = drawStroke(b.querySelectorAll('.band__prop path'), { duration: 0.8, ease: 'power3.inOut' });
    if (draw) tl.add(draw, 0.25);
    return tl;
  }, { threshold: 0.35, replay: false, tapToReplay: false }));
  // Creator row: the links rise in one after another (same on every breakpoint).
  playInView(el.querySelector('.creator__row'), () => gsap.timeline()
    .fromTo(el.querySelectorAll('.creator__item'), { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, ease: 'expo.out', stagger: 0.08 }), { threshold: 0.5, replay: false, tapToReplay: false });
}
