// Chapter headers for home 01–04 (DESIGN-DIRECTION §1.2 "Chapters are the four rainbow bands", §4.3 Puff type):
// a small counter ("01 Play"), the chapter word huge in Nunito with its band-colour offset shadow (decorative,
// aria-hidden), a rainbow-band arc above it, and the real heading beside it in Caprasimo.
// Motion (§4.3): the word inflates wght 300 → 1000 as it scrolls from top 90 % to top 50 % (breatheType, scrub .5) and
// the arc draws over the same range (drawOn). Same on phones. The box width is locked at weight 1000, so nothing
// reflows. Reduced motion: the word at 1000, the arc drawn. Nothing moves when the scroll stops.
// Shopify port: snippets/chapter-head.liquid (settings: number, word, heading, sub-line; colour from the section).
import { escapeHtml, keep } from './data.js';

/** `chapter`: play | colour | safe | name (sets --chapter). `id`: the heading's id (the section's aria-labelledby). */
export function chapterHead({ n, word, title, sub = '', id, cls = '' }) {
  return `<div class="ch${cls ? ` ${cls}` : ''}">
    <p class="ch__n"><span class="ch__dot" aria-hidden="true"></span><span class="num">${n}</span> ${escapeHtml(word)}</p>
    <div class="ch__puff" aria-hidden="true">
      <svg class="ch__arc" viewBox="0 0 200 30" focusable="false"><path data-arc d="M5 27 C 40 1, 160 1, 195 27"/></svg>
      <p class="ch__word t-puff" data-puff>${escapeHtml(word)}</p>
    </div>
    <h2 class="t-h2 ch__h" id="${id}">${keep(title)}</h2>
    ${sub ? `<p class="t-lede ch__sub">${keep(sub)}</p>` : ''}
  </div>`;
}

/** Wire every chapter word inside `root` (lib/motion.js is passed in, so this file stays out of the entry chunk).
 *  The scrub is breatheType's (wght 300 → 1000, top 90 % → top 50 %, scrub .5) plus the offset shadow, which grows with
 *  the weight (o = 5 · (w − 300) / 700 px), so a thin word never sits on a full-size shadow (fix round 1). Writes only
 *  when the rounded weight changes. Reduced motion: the word at 1000 with its full 5 px shadow, the arc drawn. */
export function mountChapter(root, { gsap, drawOn, prefersReduced }) {
  const word = root.querySelector('[data-puff]');
  const arc = root.querySelector('[data-arc]');
  if (!word) return;
  const go = () => {
    word.style.width = '';
    word.style.width = `${Math.ceil(word.getBoundingClientRect().width)}px`; // measured at 1000 (CSS), then locked
    const range = { trigger: word, start: 'top 90%', end: 'top 50%', scrub: 0.5 };
    if (!prefersReduced()) {
      const s = { w: 300 };
      let last = -1;
      const apply = () => {
        const w = Math.round(s.w);
        if (w === last) return;
        last = w;
        word.style.fontVariationSettings = `"wght" ${w}`;
        word.style.setProperty('--o', ((5 * (w - 300)) / 700).toFixed(2));
      };
      apply();
      gsap.to(s, { w: 1000, ease: 'none', onUpdate: apply, scrollTrigger: range });
    }
    drawOn(arc, { ease: 'none', duration: 1, scrollTrigger: range });
  };
  (document.fonts?.ready || Promise.resolve()).then(go);
}
