// Shopify port: n/a (Pique is not a store). Port: static HTML section / Next.js <Audience/> / Framer section.
// #6 Audience tabs (PAGE-PLAN §2b #6 + owner decision 4, New Leaf). Eyebrow "Who It's For" (brief heading); the four
// brand.json audiences, verbatim, as tabs. Each tab swaps ONE mini demo: a named SAMPLE creator with an AI-made portrait
// (Ananya, Vikram, Tobi, Meera; source/assets/persona/README.md), a SAMPLE caption, the Example keyword and six SAMPLE
// comments whose keyword rows light up with "✓ DM sent". Keywords from the approved set (GUIDE, FREE, LINK, LINK).
// Motion (phone = desktop): a tap crossfades the demo (420 ms), then the matches light in a top-down wave (< 1 s in
// all); the first tab's wave plays on entry. Phone: tabs in a horizontal snap rail (the tapped tab scrolls to centre),
// the demo below. Desktop: tabs as a vertical list left, the demo right. Reduced motion: tab 1 matched; swaps at once.
// Portraits: 4:5 AVIF/WebP (160 / 352 w), lazy; the other three are fetched when the section nears the screen.
import { escapeHtml } from '../../lib/data.js';
import { brand, HEADINGS, CREATORS, PAGE } from '../../lib/brand.js';
import { comment, words } from '../../lib/comment.js';
import { crossfade, markWave, playInView, prefersReduced, gsap } from '../../lib/motion.js';

const SIZES = '(min-width: 1024px) 176px, 96px';
const hit = (c, kw) => words(c[0]).includes(kw.toLowerCase());
const wall = (p, lit = true) => p.comments.map((c) => comment(c, { mark: [p.kw], ok: hit(c, p.kw), cls: hit(c, p.kw) ? `is-match${lit ? ' is-hit' : ''}` : '' })).join('');
const photo = (p) => `<picture><source type="image/avif" srcset="${p.photo.avif}" sizes="${SIZES}"><source type="image/webp" srcset="${p.photo.webp}" sizes="${SIZES}"><img src="${p.photo.src}" width="176" height="220" alt="${escapeHtml(p.alt)}" loading="lazy" decoding="async"></picture>`;

function demo(p) {
  return `<div class="au__who">
          <div class="au__ph">${photo(p)}</div>
          <div class="au__id">
            <p class="au__name"><b>${escapeHtml(p.name)}</b><span class="tag-sample">${PAGE.portraitTag}</span></p>
            <p class="au__handle">${escapeHtml(p.handle)}</p>
            <p class="au__cap">${escapeHtml(p.caption).replace(new RegExp(`\\b${p.kw}\\b`), `<span class="mark is-hit">${p.kw}</span>`)}</p>
          </div>
        </div>
        <p class="au__kw"><span class="au__kw-l">Example keyword</span><span class="au__kw-w">${p.kw}</span></p>
        <ul class="au__wall" role="list">${wall(p)}</ul>`;
}

export function render() {
  return `
<section class="sec band au" id="audience" data-section="audience" aria-labelledby="au-title">
  <div class="sec__in au__grid">
    <div class="au__side">
      <h2 class="sec__eyebrow" id="au-title">${HEADINGS.audience}</h2>
      <div class="au__tabs" role="tablist" aria-label="${HEADINGS.audience}">
        ${brand.audience.map((a, i) => `<button class="au__tab" role="tab" type="button" id="au-tab-${i}" aria-controls="au-panel" aria-selected="${i === 0}" tabindex="${i ? -1 : 0}" data-i="${i}" data-track="tab_audience" data-track-audience="${escapeHtml(a)}"><span class="au__dot" aria-hidden="true"></span>${escapeHtml(a)}</button>`).join('')}
      </div>
    </div>
    <div class="au__panel card" id="au-panel" role="tabpanel" aria-labelledby="au-tab-0">
      <div class="au__demo">${demo(CREATORS[0])}</div>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  const tabs = [...el.querySelectorAll('.au__tab')];
  const rail = el.querySelector('.au__tabs');
  const panel = el.querySelector('.au__panel');
  const box = el.querySelector('.au__demo');
  const rm = prefersReduced();
  let cur = 0;
  const hits = () => [...box.querySelectorAll('.cmt.is-match')];

  // Warm the other portraits once the section is near, so a tab swap never shows an empty frame.
  const warm = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    warm.disconnect();
    const dpr = devicePixelRatio || 1, wide = matchMedia('(min-width: 1024px)').matches;
    CREATORS.slice(1).forEach((p) => { const i = new Image(); i.src = (wide || dpr > 1.6 ? p.photo.webp.split(', ')[1] : p.photo.webp.split(', ')[0]).split(' ')[0]; });
  }, { rootMargin: '600px 0px' });
  warm.observe(el);

  function select(i, focus = false) {
    if (i === cur) return;
    cur = i;
    tabs.forEach((t, j) => { t.setAttribute('aria-selected', String(j === i)); t.tabIndex = j === i ? 0 : -1; });
    panel.setAttribute('aria-labelledby', `au-tab-${i}`);
    if (focus) tabs[i].focus({ preventScroll: true });
    if (rail.scrollWidth > rail.clientWidth + 2) {
      const t = tabs[i];
      rail.scrollTo({ left: t.offsetLeft - (rail.clientWidth - t.offsetWidth) / 2, behavior: rm ? 'auto' : 'smooth' });
    }
    const tl = crossfade(box, () => { box.innerHTML = demo(CREATORS[i]).replace(/ is-hit(?=[" ])/g, rm ? ' is-hit' : ''); });
    if (tl) tl.add(() => { box.querySelector('.au__cap .mark')?.classList.add('is-hit'); markWave(hits(), { root: box.querySelector('.au__wall'), wave: 0.24 }); });
  }
  tabs.forEach((t, i) => t.addEventListener('click', () => select(i)));
  rail.addEventListener('keydown', (e) => {
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    const n = e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : d ? (cur + d + tabs.length) % tabs.length : -1;
    if (n < 0) return;
    e.preventDefault();
    select(n, true);
  });

  if (rm) return;
  el.classList.add('is-armed');
  // Entry: the first creator's matches light in a wave, once (the caption's mark first).
  hits().forEach((r) => r.classList.remove('is-hit'));
  const capMark = box.querySelector('.au__cap .mark');
  capMark?.classList.remove('is-hit');
  playInView(el.querySelector('.au__panel'), () => gsap.timeline()
    .call(() => capMark?.classList.add('is-hit'), null, 0.02)
    .call(() => markWave(hits(), { root: box.querySelector('.au__wall'), wave: 0.24 }), null, 0.2)
    .to({}, { duration: 0.6 }), { threshold: 0.5 });
}
