// Shopify port: n/a (Pique is not a store). Port: static HTML section / Next.js <Recipes/> / Framer section.
// #4 Use-case recipes (PAGE-PLAN §2b #4, New Leaf). "Start with one keyword" (ledger #13) + three recipe cards. Each
// card sells one job: a brand.json problem line (scenario) → a brand.json feature → the Example keyword → a SAMPLE mini
// DM → a result chip. "Try GUIDE in the demo ↑" scrolls to the hero and loads the keyword there (hero setKeyword:
// the payoff plays on arrival). No setup-time claim.
// Motion (MOBILE-PARITY §1 "horizontal travel → swipe rail"): each card plays comment → DM → result in place when it
// is >= 60 % in view (< 1 s); a tap anywhere on the card replays it. Desktop: 3 cards in a row (staggered 120 ms).
// Phone: a native swipe rail (scroll-snap), the next card peeking, 3 progress dots; a card plays as it snaps in.
// Markup = the finished cards (reduced motion, no JS).
import { escapeHtml } from '../../lib/data.js';
import { PAGE, KEYWORDS, avatar } from '../../lib/brand.js';
import { comment } from '../../lib/comment.js';
import { tickSm } from '../../lib/icons.js';
import { gsap, GROW, playInView, prefersReduced, scrollThen } from '../../lib/motion.js';
import { setKeyword } from '../hero-demo/section.js';

const R = PAGE.recipes;

function card(c, i) {
  const K = KEYWORDS[c.kw];
  const res = K.reply
    ? `<li class="rc__out">${escapeHtml(K.reply)}</li>`
    : `<li class="rc__link"><b>${escapeHtml(K.card.title)}</b><span>${escapeHtml(K.card.sub)}</span></li>`;
  return `
      <li class="rc card" data-kw="${c.kw}" data-track="recipe_replay" data-track-kw="${c.kw}">
        <p class="rc__feat">${escapeHtml(c.feature)}</p>
        <h3 class="rc__h">${escapeHtml(c.problem)}</h3>
        <p class="rc__kw"><span class="rc__chip">${K.word}</span><span class="tag-sample">Example</span></p>
        <div class="rc__demo">
          <span class="tag-sample rc__tag">Sample</span>
          <ul class="rc__thread" role="list">
            ${comment(c.comment, { tag: 'li', ok: false, mark: [K.word], cls: 'rc__cmt is-hit' })}
            <li class="rc__dm">${avatar(24, { alt: '' })}<span class="rc__bub">${escapeHtml(K.dm)}</span></li>
            ${res}
            <li class="rc__res"><span class="cmt__ok">${tickSm}${escapeHtml(c.result)}</span></li>
          </ul>
        </div>
        <button class="tlink rc__try" type="button" data-kw="${c.kw}" data-track="recipe_try" data-track-kw="${c.kw}">${R.try(K.word)}&nbsp;<span aria-hidden="true">↑</span></button>
      </li>`;
}

export function render() {
  return `
<section class="sec rcs" id="recipes" data-section="recipes" aria-labelledby="rc-title">
  <div class="sec__in">
    <h2 class="sec__h rcs__h" id="rc-title">${R.title}</h2>
    <ul class="rcs__rail" role="list">${R.cards.map(card).join('')}
    </ul>
    <div class="rcs__dots" aria-hidden="true">${R.cards.map((_, i) => `<i class="${i ? '' : 'is-on'}"></i>`).join('')}</div>
  </div>
</section>`;
}

export function mount(el) {
  const rail = el.querySelector('.rcs__rail');
  const cards = [...el.querySelectorAll('.rc')];
  const dots = [...el.querySelectorAll('.rcs__dots i')];

  // "Try … in the demo ↑": back to the hero, then the keyword plays there; focus lands on that keyword's chip.
  el.addEventListener('click', (e) => {
    const b = e.target.closest('.rc__try');
    if (!b) return;
    const kw = b.dataset.kw;
    scrollThen(0, () => {
      setKeyword(kw, { source: 'recipe' });
      document.querySelector(`.hd .chip[data-kw="${kw}"]`)?.focus({ preventScroll: true });
    });
  });

  // Phone rail: the dot follows the card nearest the rail's start (DOM written only when it changes).
  let on = 0, raf = 0;
  rail.addEventListener('scroll', () => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      const x = rail.scrollLeft + 1;
      let best = 0;
      cards.forEach((c, i) => { if (c.offsetLeft - rail.offsetLeft - parseFloat(getComputedStyle(rail).paddingLeft) <= x + c.offsetWidth / 2) best = i; });
      if (best === on) return;
      dots[on].classList.remove('is-on'); dots[best].classList.add('is-on'); on = best;
    });
  }, { passive: true });

  if (prefersReduced()) return;
  el.classList.add('is-armed');
  cards.forEach((c, i) => {
    const row = c.querySelector('.rc__cmt');
    const parts = [...c.querySelectorAll('.rc__dm, .rc__link, .rc__out')];
    const res = c.querySelector('.rc__res');
    row.classList.remove('is-hit');
    playInView(c, () => gsap.timeline()
      .set(parts, { opacity: 0, y: 8, scale: 0.97 }, 0).set(res, { opacity: 0, y: 4 }, 0)
      .call(() => row.classList.remove('is-hit'), null, 0.005)
      .call(() => row.classList.add('is-hit'), null, 0.04)
      .to(parts[0], { opacity: 1, y: 0, scale: 1, duration: 0.3, ease: GROW }, 0.24)
      .to(parts[1], { opacity: 1, y: 0, scale: 1, duration: 0.28, ease: GROW }, 0.48)
      .to(res, { opacity: 1, y: 0, duration: 0.2, ease: GROW }, 0.72),
    { threshold: 0.6, tapToReplay: true, tapSkip: '.rc__try', delay: matchMedia('(min-width: 1024px)').matches ? i * 0.12 : 0 });
  });
}
