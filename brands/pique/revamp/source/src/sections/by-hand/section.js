// Shopify port: n/a (Pique is not a store). Port: static HTML section / Next.js <ByHand/> / Framer section.
// #3 Before / after (PAGE-PLAN §2b #3, New Leaf). The pain and the fix on ONE list: heading = brand.json problem[1];
// one card with a "By hand ↔ With Pique" toggle (ledger #11) over the same six SAMPLE comments.
// By hand: every row "no reply yet" (ledger #12), caption problem[2]. With Pique: each keyword row (GUIDE / LINK /
// FREE) grows the sprout bar and "✓ DM sent", the others read "No keyword"; caption how_it_works[1].body.
// Motion (phone = desktop): a tap flips the statuses in a top-to-bottom wave (markWave, < 1 s); untouched for 1.2 s
// while >= 50 % in view (6b fix L8), it flips once by itself, then waits. Markup = With Pique (reduced motion, no JS); with motion
// the card starts on By hand. Desktop: heading left, the card right. Phone: heading, the card (toggle on top, 48 px).
import { escapeHtml } from '../../lib/data.js';
import { brand, PAGE, KEYWORDS, COPY, STORY } from '../../lib/brand.js';
import { comment, words } from '../../lib/comment.js';
import { tickSm } from '../../lib/icons.js';
import { markWave, prefersReduced } from '../../lib/motion.js';

const B = PAGE.byHand;
const kwOf = (t) => words(t).find((w) => KEYWORDS[w]);

function row(c) {
  const kw = kwOf(c[0]);
  const st = `<span class="bh__st"><span class="bh__wait">${B.waiting}</span>${kw ? `<span class="cmt__ok">${tickSm}DM sent</span>` : `<span class="bh__none">${STORY.noKeyword}</span>`}</span>`;
  return comment(c, { okHtml: st, mark: kw ? [KEYWORDS[kw].word] : [], cls: kw ? 'is-hit' : 'is-none' });
}

export function render() {
  return `
<section class="sec band bh" id="by-hand" data-section="by-hand" aria-labelledby="bh-title">
  <div class="sec__in bh__grid">
    <h2 class="sec__h bh__h" id="bh-title">${escapeHtml(brand.problem[1])}</h2>
    <div class="bh__card card is-pique" data-v="1">
      <div class="bh__tog" role="group" aria-label="Compare replies">
        <span class="bh__thumb" aria-hidden="true"></span>
        ${B.toggle.map((t, i) => `<button class="bh__opt" type="button" data-v="${i}" aria-pressed="${i === 1}" data-track="toggle_byhand" data-track-to="${i ? 'with_pique' : 'by_hand'}">${t}</button>`).join('')}
      </div>
      <p class="bh__meta"><span>${COPY.windowTitle}</span><span class="tag-sample">Sample</span></p>
      <ul class="bh__list" role="list">${B.comments.map(row).join('')}</ul>
      <div class="bh__cap" aria-live="polite">
        <p class="bh__c bh__c--0">${escapeHtml(brand.problem[2])}</p>
        <p class="bh__c bh__c--1">${escapeHtml(brand.steps[1].body)}</p>
      </div>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  const card = el.querySelector('.bh__card');
  const list = el.querySelector('.bh__list');
  const opts = [...el.querySelectorAll('.bh__opt')];
  const hits = [...list.querySelectorAll('.cmt.is-hit')];
  const nones = [...list.querySelectorAll('.cmt.is-none')];
  const rm = prefersReduced();
  let v = 1, touched = false, timer = 0, auto = false;

  function set(n, { instant = false } = {}) {
    if (n === v && !instant) return;
    v = n;
    card.dataset.v = String(n);
    card.classList.toggle('is-pique', n === 1);
    opts.forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.v) === n)));
    if (instant) {
      card.classList.add('is-instant');
      hits.forEach((r) => { r.style.setProperty('--d', '0ms'); r.classList.toggle('is-hit', n === 1); });
      nones.forEach((r) => { r.style.setProperty('--d', '0ms'); r.classList.toggle('is-none', n === 1); });
      card.offsetWidth;
      requestAnimationFrame(() => requestAnimationFrame(() => card.classList.remove('is-instant')));
      return;
    }
    markWave(hits, { on: n === 1, root: list, wave: 0.28 });
    markWave(nones, { on: n === 1, root: list, wave: 0.28, cls: 'is-none' });
  }
  opts.forEach((b) => b.addEventListener('click', () => { touched = true; clearTimeout(timer); set(Number(b.dataset.v)); }));
  // Arrow keys move between the two options (a segmented control).
  el.querySelector('.bh__tog').addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    const n = e.key === 'ArrowRight' ? 1 : 0;
    touched = true; clearTimeout(timer); set(n); opts[n].focus();
  });
  if (rm) return;

  // Motion: start on "By hand", flip once by itself after 1.2 s untouched at >= 50 % in view.
  set(0, { instant: true });
  const io = new IntersectionObserver(([e]) => {
    clearTimeout(timer);
    if (touched || auto) return;
    if (e.intersectionRatio >= 0.5) timer = setTimeout(() => { if (!touched) { auto = true; set(1); io.disconnect(); } }, 1200);
  }, { threshold: [0, 0.5] });
  io.observe(card);
}
