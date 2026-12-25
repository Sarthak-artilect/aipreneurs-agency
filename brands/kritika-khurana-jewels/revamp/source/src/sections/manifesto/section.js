// Manifesto line: one sentence from the Founder's Note, verbatim. Shopify port: sections/manifesto.liquid (richtext + video picker).
// Pinned to Luna (the eclipse ends in night) and pulled up over the end of the hero runway.
// KK-001 (2026-12-25): the brand's own hero film plays behind the quote, muted and ambient, loaded only when near,
// paused off-screen, still (poster) under reduced motion. Portrait cut on phones, wide cut on desktop: both are the films
// the live store already serves in its hero, re-encoded for the web (public/video/).
import { brand, escapeHtml, vid } from '../../lib/data.js';
import { wordRise, prefersReduced } from '../../lib/motion.js';

const FILM = {
  portrait: { src: 'brand-reel-portrait.mp4', poster: 'brand-reel-portrait-poster.jpg' },
  wide: { src: 'brand-reel-wide.mp4', poster: 'brand-reel-wide-poster.jpg' },
};

export function render() {
  const f = brand.founder;
  return `
<section class="manifesto section" data-sky="luna" aria-label="From the Founder's Note">
  <div class="manifesto__film" aria-hidden="true">
    <video class="manifesto__video" muted loop playsinline preload="none" disablepictureinpicture tabindex="-1"
      data-portrait="${vid(FILM.portrait.src)}" data-portrait-poster="${vid(FILM.portrait.poster)}"
      data-wide="${vid(FILM.wide.src)}" data-wide-poster="${vid(FILM.wide.poster)}"></video>
    <span class="manifesto__scrim"></span>
  </div>
  <div class="container manifesto__inner">
    <span class="manifesto__mark" aria-hidden="true"></span>
    <blockquote class="manifesto__quote">
      <p class="manifesto__text" data-words>“${escapeHtml(f.manifesto)}”</p>
      <footer class="manifesto__by mono" data-reveal>— ${f.name}, ${escapeHtml(f.role)}</footer>
    </blockquote>
  </div>
</section>`;
}

/** Pick the cut for the viewport, show its poster at once, attach the file only when the section is near. */
function film(el) {
  const v = el.querySelector('.manifesto__video');
  if (!v) return;
  const portrait = matchMedia('(max-aspect-ratio: 4/5)');
  const cut = () => (portrait.matches ? 'portrait' : 'wide');
  let current = null;
  const apply = () => {
    const c = cut();
    if (c === current) return;
    current = c;
    v.poster = v.dataset[`${c}Poster`];
    if (v.dataset.loaded) { v.src = v.dataset[c]; v.load(); v.play().catch(() => {}); }
  };
  apply();
  portrait.addEventListener('change', apply);
  if (prefersReduced()) { el.classList.add('manifesto--still'); return; } // poster only: no file, no motion
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        if (!v.dataset.loaded) { v.dataset.loaded = '1'; v.src = v.dataset[current]; v.load(); }
        v.play().then(() => el.classList.add('manifesto--playing')).catch(() => el.classList.add('manifesto--still')); // autoplay refused (Low Power, Data Saver): poster
      } else if (v.dataset.loaded) v.pause();
    }
  }, { rootMargin: '0px 0px 200px 0px' }); // not before the hero has painted: the film must not compete with the LCP
  io.observe(el);
  document.addEventListener('visibilitychange', () => { if (document.hidden) v.pause(); });
}

export function mount(el) {
  film(el);
  wordRise(el.querySelector('[data-words]'), { stagger: 0.03, start: 'top 80%' });
}
