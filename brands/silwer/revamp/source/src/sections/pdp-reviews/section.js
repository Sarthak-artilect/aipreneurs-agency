// Shopify port: sections/product-reviews.liquid (the reviews app's widget, restyled; this markup is its template).
// Product 8 · REVIEWS (CRO P15, the target of the price row's rating link #reviews). The live page's own heading
// ("Real walks · Real words", "In their own words."), the product's score and count verbatim, the star bars as the
// page states them, and EVERY review verbatim with its name, in the page's own order (no reordering, no curation;
// Castle Grey's repeats included: removing them is client question 7). "Show more" after three; each review clamps to
// 5 lines on phones (to 439 px) and 8 above (from 768 px in 2 columns, a multi-column flow) with "Read more" where the
// text is longer (html.js, from the first
// paint; without JS every review is shown in full). "Write a review" is a toast (it fixes the live CTA's typo "Share you Experience!", P-13);
// customer photos are a client question (one quiet line; the footer lists the question).
// Stars are SVG (no font has ★). A review shows five stars only where the page's bars prove every review is a five;
// Castle Grey's 9 / 1 / 1 do not say which is which in our crawl (the live store shows per-review stars), so its
// reviews show none, and one quiet line says so. No dates
// (none in source). Motion: none (reveals only).
import { escapeHtml } from '../../lib/data.js';
import { info, STAR } from '../../lib/catalogue.js';
import { content } from '../../lib/product-content.js';

const stars = (score) => `<span class="rv__stars" style="--fill:${(Number(score) / 5) * 100}%" aria-hidden="true"><span class="rv__row">${STAR.repeat(5)}</span><span class="rv__row rv__row--on">${STAR.repeat(5)}</span></span>`;

export function render({ handle }) {
  const x = info(handle);
  const r = content(handle).reviews;
  const total = x.rating.count;
  const word = total === 1 ? 'review' : 'reviews';
  const allFive = r.bars[0] === total;
  const SHOW = 3;
  // "Read more" is decided by length, per breakpoint, so the clamp is CSS from the first paint and mounting moves
  // nothing (fix round 2: three widths, each checked with every review on the five pages): to 439 px, 5 lines, over 210
  // characters (38 a line at 390 px; a 204-character review fits in 5); 440–767 px, one wide column, 8 lines, over 640
  // (up to 79 a line at 767 px); from 768 px, two columns, 8 lines, over 440 (up to 52 a line at 1023 px). Shorter
  // reviews are never clamped, so nothing is ever hidden without a button, and a "Read more" always has lines to show.
  const flags = (text) => `${text.length > 210 ? ' data-long-phone' : ''}${text.length > 640 ? ' data-long-mid' : ''}${text.length > 440 ? ' data-long-desk' : ''}`;
  const LONG = 210;
  const card = ([name, text], i) => `<li class="rv__i"${i >= SHOW ? ' data-more hidden' : ''}>
        <p class="rv__who"><span class="rv__init" aria-hidden="true">${escapeHtml(name.trim()[0].toUpperCase())}</span><span class="rv__name">${escapeHtml(name)}</span>${allFive ? `<span class="rv__five">${stars(5)}<span class="visually-hidden">5 out of 5</span></span>` : ''}</p>
        <blockquote class="rv__q"><p id="rv-t-${i}"${flags(text)}>${escapeHtml(text)}</p></blockquote>
        ${text.length > LONG ? `<button class="rv__read" type="button" aria-expanded="false" aria-controls="rv-t-${i}"${flags(text)} data-rv-read data-track="product_review_read">Read more</button>` : ''}
        <p class="rv__on">On ${escapeHtml(x.name)}</p>
      </li>`;
  return `<section class="rv section" id="reviews" aria-labelledby="rv-h">
  <div class="container rv__in">
    <div class="rv__sum">
      <p class="t-eyebrow">Real walks · Real words</p>
      <h2 class="t-h2 rv__h" id="rv-h">In their own words.</h2>
      <div class="rv__card">
        <p class="rv__score"><span class="rv__big num">${x.rating.score}</span>${stars(x.rating.score)}<span class="rv__count">${total} ${word}</span><span class="visually-hidden"> · ${x.rating.score} out of 5</span></p>
        <ul class="rv__bars" role="list" aria-label="Reviews by star rating">
          ${r.bars.map((n, i) => `<li class="rv__bar"><span class="rv__bl num">${5 - i}</span><span class="rv__star">${STAR}</span><span class="rv__track"><span class="rv__fillbar" style="--w:${total ? (n / total) * 100 : 0}%"></span></span><span class="rv__bn num">${n}</span><span class="visually-hidden"> ${n === 1 ? 'review' : 'reviews'} with ${5 - i} stars</span></li>`).join('')}
        </ul>
        <button class="btn btn--ghost btn--block" type="button" data-toast="Writing a review is not part of this concept preview" data-track="product_review_write">Write a review</button>
      </div>
    </div>
    <div class="rv__list">
      ${r.noStars ? '<p class="rv__held">Star ratings per review are not shown in this preview.</p>' : ''}
      <ul class="rv__ul" role="list">
      ${r.list.map(card).join('\n      ')}
      </ul>
      ${r.list.length > SHOW ? `<button class="btn btn--ghost rv__more" type="button" aria-expanded="false" data-rv-more data-track="product_reviews_more">Show ${r.list.length - SHOW} more</button>` : ''}
      <p class="rv__photos">Customer photos are not shown in this preview: Silwer's reviews export is one of the open questions in the footer.</p>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  // Read more: the clamp and the buttons are CSS from the first paint (html.js + the length flags above)
  el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-rv-read]');
    if (!b) return;
    const p = el.querySelector(`#${b.getAttribute('aria-controls')}`);
    const open = !p.classList.contains('is-open');
    p.classList.toggle('is-open', open);
    b.setAttribute('aria-expanded', String(open));
    b.textContent = open ? 'Read less' : 'Read more';
  });
  const more = el.querySelector('[data-rv-more]');
  if (!more) return;
  more.addEventListener('click', () => {
    const hidden = [...el.querySelectorAll('[data-more]')];
    hidden.forEach((li) => { li.hidden = false; });
    more.setAttribute('aria-expanded', 'true');
    more.hidden = true;
    hidden[0]?.querySelector('.rv__name')?.setAttribute('tabindex', '-1');
    hidden[0]?.querySelector('.rv__name')?.focus();
  });
}
