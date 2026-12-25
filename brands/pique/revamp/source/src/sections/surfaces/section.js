// Shopify port: n/a (Pique is not a store). Port: static HTML section / Next.js <Surfaces/> / Framer section.
// #2 Where it works (PAGE-PLAN §2b #2, New Leaf). A short band under the hero: the heading (ledger #8), the brand's own
// line "A viewer comments on a post or Reel." (brand.json how_it_works[0].body) and two SAMPLE cards, Post and Reel:
// the post (square) / the Reel (9:16 frame), both crops of the SAMPLE Ananya portrait → a viewer's comment row → the
// creator's DM (the Post's DM carries its "Free guide · Tap to open" card). Only the two surfaces brand.json names; others are a visible gap.
// Motion (same on phone and desktop, MOBILE-PARITY §1 "multi-step scene"): when a card is >= 50 % in view, its comment
// lights (sprout bar + mark), a wire draws down and the DM grows in under it, then "✓ DM sent" (~700 ms; the second
// card 150 ms later). Tap a card to replay. Markup = the finished frame (reduced motion, no JS).
// Desktop: heading left, the 2 cards right, the gap line + safety link under them. Phone: heading, the 2 cards side by
// side (no rail), the line and the link.
import { escapeHtml, needsInput, img } from '../../lib/data.js';
import { brand, PAGE, KEYWORDS, avatar } from '../../lib/brand.js';
import { comment, words } from '../../lib/comment.js';
import { tickSm } from '../../lib/icons.js';
import { gsap, GROW, playInView, prefersReduced } from '../../lib/motion.js';

const P = PAGE.surfaces;
const ICON = {
  Post: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><circle cx="9" cy="9.5" r="1.8"/><path d="m4 17 4.5-4.5 3.5 3.5 2.5-2.5L20 19"/></svg>',
  Reel: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M3.5 8.5h17M8 3.5l3 5M13.5 3.5l3 5"/><path d="m10.5 12 4 2.5-4 2.5v-5Z" fill="currentColor"/></svg>',
};
const kwOf = (t) => words(t).find((w) => KEYWORDS[w]);
// What the viewer commented ON (6b fix M4; round 2 L1): the Post is a typographic carousel cover ("My free guide",
// mist square, Sample tag); the Reel is a 9:16 crop of the SAMPLE Ananya portrait (AI-made), lazy, fixed box.
const MEDIA = {
  Reel: { w: 96, h: 170, srcs: [[96, 170], [192, 340]], name: 'reel', alt: 'Ananya’s sample Reel: a tall frame of her in her home studio (AI-generated, not a real person)' },
};
const PLAY = '<svg class="sf__play" viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M6.5 4.6v10.8a.6.6 0 0 0 .9.5l8.6-5.4a.6.6 0 0 0 0-1L7.4 4.1a.6.6 0 0 0-.9.5Z" fill="currentColor"/></svg>';
function media(kind) {
  if (kind === 'Post') return `<span class="sf__media sf__media--post"><span class="sf__cover">${P.cover}</span><span class="tag-sample sf__ctag">Sample</span><span class="sf__dots" aria-hidden="true"><i></i><i></i><i></i></span></span>`;
  const m = MEDIA[kind];
  const set = (ext) => m.srcs.map(([w, h]) => `${img(`ananya-${m.name}-${w}x${h}.${ext}`)} ${w}w`).join(', ');
  return `<span class="sf__media sf__media--${m.name}"><picture><source type="image/avif" srcset="${set('avif')}" sizes="${m.w}px"><img src="${img(`ananya-${m.name}-${m.srcs[1][0]}x${m.srcs[1][1]}.webp`)}" srcset="${set('webp')}" sizes="${m.w}px" width="${m.w}" height="${m.h}" alt="${m.alt}" loading="lazy" decoding="async"></picture>${kind === 'Reel' ? PLAY : ''}</span>`;
}

function card({ kind, comment: c, dm }, i) {
  const kw = kwOf(c[0]);
  return `
      <li class="sf__card card" data-i="${i}">
        <p class="sf__kind"><span class="sf__ic">${ICON[kind]}</span><span class="sf__name">${kind}</span><span class="tag-sample">Sample</span></p>
        <div class="sf__stage">${media(kind)}</div>
        <ul class="sf__c" role="list">${comment(c, { ok: false, mark: kw ? [KEYWORDS[kw].word] : [], cls: 'sf__cmt is-hit' })}</ul>
        <span class="sf__wire" aria-hidden="true"><i></i></span>
        <p class="sf__dm">${avatar(24, { alt: '' })}<span class="sf__bub">${escapeHtml(dm)}</span></p>
        <p class="sf__link"><b>${escapeHtml(KEYWORDS[kw].card.title)}</b><span>${escapeHtml(KEYWORDS[kw].card.sub)}</span></p>
        <p class="sf__sent"><span class="cmt__ok">${tickSm}DM sent</span></p>
      </li>`;
}

export function render() {
  return `
<section class="sec sf" id="surfaces" data-section="surfaces" aria-labelledby="sf-title">
  <div class="sec__in sf__grid">
    <div class="sf__head">
      <h2 class="sec__h" id="sf-title">${P.title}</h2>
      <p class="sec__lead">${escapeHtml(brand.steps[0].body)}</p>
    </div>
    <ul class="sf__cards" role="list" aria-label="Sample: a comment becomes a DM">${P.cards.map(card).join('')}
    </ul>
    <div class="sf__foot">
      <p class="sf__gap">${P.gap} ${needsInput()}</p>
      <a class="tlink" href="#safety" data-track="link_safety">${P.safety}&nbsp;<span aria-hidden="true">→</span></a>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  if (prefersReduced()) return;
  el.classList.add('is-armed');
  el.querySelectorAll('.sf__card').forEach((c, i) => {
    const row = c.querySelector('.sf__cmt');
    const wire = c.querySelector('.sf__wire i');
    const dm = c.querySelectorAll('.sf__dm, .sf__link');
    const sent = c.querySelector('.sf__sent');
    row.classList.remove('is-hit');
    playInView(c, () => gsap.timeline()
      .set(wire, { scaleY: 0 }, 0).set(dm, { opacity: 0, y: 10, scale: 0.94 }, 0).set(sent, { opacity: 0, y: 4 }, 0)
      .call(() => row.classList.remove('is-hit'), null, 0.005)
      .call(() => row.classList.add('is-hit'), null, 0.04)
      .to(wire, { scaleY: 1, duration: 0.22, ease: GROW }, 0.2)
      .to(dm, { opacity: 1, y: 0, scale: 1, duration: 0.32, ease: GROW, stagger: 0.12 }, 0.34)
      .to(sent, { opacity: 1, y: 0, duration: 0.18, ease: GROW }, 0.6),
    { threshold: 0.5, tapToReplay: true, delay: i * 0.15 });
  });
}
