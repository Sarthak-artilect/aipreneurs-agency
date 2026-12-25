// Platform port: MEDIA_SLIDER "How Plant Protein was built with you" → custom component fed by vote data.
// Shopify-style: sections/vote-tally.liquid (number + poll blocks).
// Chapter 04 Voted: The Tally (DESIGN-DIRECTION §5 home row 8, §4.5). Plant-lavender world (data-pack="plant" on the
// section). A split-flap counter rolls to 255,036; two HTML poll bars fill to 58 % / 42 %; then 84 % and 70. Every number
// is the brand's own (portrait: brand/home-image-19 re-cropped 4:5 with the full head, scripts/cutouts-v2.mjs), in the HTML as final text, with a footnote mark (Sources block at the page foot); vote and poll dates
// are not in source/: W3 moved that open item to the footer's needs list (no placeholder above the footer). Voting is not live here: Vote now links out to /engage/.
import { brand, votes, voteHref } from '../../lib/brand.js';
import { escapeHtml, linkAttrs } from '../../lib/data.js';
import { chapterHead, srcNote, srcMark, frame, liveLink } from '../../lib/chapter.js';
import { meterFill, afterLCP, ScrollTrigger } from '../../lib/motion.js';
import { flapCount } from '../../lib/moments.js';

export function render() {
  const { total, poll, name, trials } = votes;
  return `
<section class="chap tally" id="ch-04" data-pack="plant" aria-labelledby="ch-04-h">
  <div class="container">
    ${chapterHead(3, ['Built by', 'Votes.'], { sub: 'You vote. We build.', source: brand.lines.builtByVotes.source })}
    ${srcNote(brand.lines.builtByVotes.source)}
    <div class="tally__grid">
      <div class="tally__main">
        <p class="tally__eyebrow t-eyebrow">${escapeHtml(votes.heading)}</p>
        <p class="tally__big"><span class="tally__fig-n"><span class="tally__num t-num" data-flap>${escapeHtml(total.value)}</span>${srcMark(total.source)}</span><span class="tally__txt">${escapeHtml(total.text)}</span></p>
        ${srcNote(total.source)}
        <figure class="poll">
          <figcaption class="poll__q t-mono">${escapeHtml(poll.q)}${srcMark(poll.source)}</figcaption>
          ${poll.options.map((o) => `<div class="poll__row cmeter" style="--v:${o.pct / 100}">
            <span class="poll__fill" aria-hidden="true"></span><span class="poll__label">${escapeHtml(o.label)}</span><span class="poll__pct t-num">${o.pct}%</span>
          </div>`).join('')}
          <p class="poll__note">${escapeHtml(poll.note)}</p>
          ${srcNote(poll.source)}
        </figure>
        <div class="tally__pair">
          <div class="tally__stat"><p><span class="tally__fig-n"><span class="tally__mid t-num" data-flap>${escapeHtml(name.value)}</span>${srcMark(name.source)}</span> ${escapeHtml(name.text)}</p>${srcNote(name.source)}</div>
          <div class="tally__stat"><p><span class="tally__fig-n"><span class="tally__mid t-num" data-flap>${escapeHtml(trials.value)}</span>${srcMark(trials.source)}</span> ${escapeHtml(trials.text)}</p>${srcNote(trials.source)}</div>
        </div>
        <div class="btn-row">
          <a class="btn btn--solid" ${linkAttrs('/product/plant-cocoa-1kg')} data-track="home_tally_plant">View Plant Protein Cocoa</a>
          ${liveLink(voteHref, 'Vote now', 'btn btn--ghost', 'data-track="home_vote"')}
        </div>
        <p class="tally__live t-mono">Votes are counted on the live site; nothing here is a live vote.</p>
      </div>
      <figure class="tally__fig">
        ${frame('home-image-19-head', [480, 960], { w: 960, h: 1200, alt: 'Revant Himatsingka (Food Pharmer), founder, in a Label Padhega India t-shirt', sizes: '(max-width: 767px) 60vw, 26vw', lqip: false })}
        <figcaption class="t-mono">${escapeHtml(votes.cocreated)}${srcMark('image: brand/home-image-19.webp')}</figcaption>
      </figure>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  afterLCP(() => {
    const [big, ...small] = el.querySelectorAll('[data-flap]');
    const tl = flapCount(big, { duration: 1.4, stagger: 0.06, start: 'top 60%' });
    small.forEach((s) => flapCount(s, { duration: 1.1, start: 'top 75%' }));
    // Poll bars fill once the counter has landed (or straight away without motion: meterFill fills them statically).
    // A once-only ScrollTrigger (not an IO threshold) so a fast scroll past the poll still fills it.
    if (!tl) { meterFill(el); return; }
    const rows = el.querySelectorAll('.poll .cmeter');
    const fill = () => rows.forEach((r) => r.classList.add('is-filled'));
    ScrollTrigger.create({
      trigger: el.querySelector('.poll'), start: 'top 85%', once: true,
      onEnter: () => { if (tl.progress() === 1) fill(); else { tl.eventCallback('onComplete', fill); setTimeout(fill, 1600); } },
    });
  });
}
