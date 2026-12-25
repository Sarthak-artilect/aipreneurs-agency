// Port: components/product/Reviews.tsx. Plan row `reviews` (0.9 screen, motion: reveal; CRO P15). This home's own rating and
// count head the block ("4.71 · 69 reviews on Airbnb and Booking.com", as its page prints), then up to three of its own Airbnb reviews
// word for word (name, month and platform mark as the page prints them; a long review opens with its first sentences and
// "Read in full"; bnbme's reply shortened only with "…"), then the page's own "Show all N reviews" on bnbmehomes.com. No sign-off
// until bnbme confirms the name. Every word comes from source/content/properties__<handle>.md (lib/reviews.js): nothing is typed here.
// The home page has its own reviews section (sections/reviews); this file is the stay page's and is never shared.
import { escapeHtml } from '../../lib/data.js';

const MAX_Q = 160, MAX_R = 140; // 180/160 until 2026-11-30: Montserrat runs wider, and 54403 measured 774 px against the 760 cap
/** A verbatim opening of `t`: its first sentences within `max` characters (the rest is shown by "Read in full"). Null when it all fits. */
function opening(t, max) {
  if (t.length <= max) return null;
  const cut = t.slice(0, max);
  const m = cut.match(/^[\s\S]*[.!?](?=\s)/) || cut.match(/^[\s\S]*[,;:](?=\s)/) || cut.match(/^[\s\S]*\s/);
  return (m ? m[0] : cut).trim().replace(/[.,;:]$/, ''); // the "…" that follows marks the cut, as the accepted block did
}
/** Up to three of the home's Airbnb reviews, in the page's order. Booking.com entries are left out: the crawl prints their title
 *  and body as one run ("The dream apartmentI really…", and in scripts without capitals the join cannot be told apart), so they
 *  cannot be shown word for word as the page shows them (PM accept 2026-11-29, condition on the reviews row). */
export function pick(data) {
  return data.reviews.filter((r) => r.q.length >= 12 && /Airbnb/.test(r.m)).slice(0, 3);
}

export function render({ pdp: p }) {
  const d = p.reviewData || { reviews: [], showAll: null, line: null };
  const list = pick(d);
  const head = p.rating
    ? `${escapeHtml(p.rating)} · ${p.reviews} review${p.reviews === 1 ? '' : 's'}${d.line ? ` on ${escapeHtml(d.line.on)}` : ''}`
    : 'No guest reviews of this home yet';
  const card = (r) => {
    const ex = opening(r.q, MAX_Q);
    const reply = r.r ? (r.r.length <= MAX_R ? r.r : `${opening(r.r, MAX_R)}…`) : null;
    return `<article class="pdp-rv">
    <header class="pdp-rv__h"><span class="pdp-rv__av" aria-hidden="true">${escapeHtml(r.n[0])}</span><span class="pdp-rv__n">${escapeHtml(r.n)}</span><span class="pdp-rv__m">${escapeHtml(r.m)}</span></header>
    <blockquote class="pdp-rv__q"><p>${ex
      ? `<span class="pdp-rv__ex">${escapeHtml(ex)}</span><span class="pdp-rv__ell" aria-hidden="true"> …</span><span class="pdp-rv__more" hidden>${escapeHtml(r.q)}</span>`
      : escapeHtml(r.q)}</p>${ex ? '<button class="pdp-rv__btn" type="button" aria-expanded="false" data-rv-more>Read in full</button>' : ''}</blockquote>
    ${reply ? `<div class="pdp-rv__r"><p><strong>bnbme replied</strong> · ${escapeHtml(reply)}</p></div>` : ''}
  </article>`;
  };
  return `<section class="pdp-sec pdp-reviews" id="reviews" data-section="reviews" aria-labelledby="reviews-h">
  <h2 class="pdp-h2" id="reviews-h" data-reveal>What guests said about this home</h2>
  <p class="pdp-sub">${head}</p>
  ${list.length ? `<div class="pdp-reviews__l">${list.map(card).join('')}</div>` : ''}
  ${d.showAll ? `<a class="pdp-link" href="${escapeHtml(p.liveUrl)}#reviews" target="_blank" rel="noopener" data-track="pdp_reviews_all">Show all ${escapeHtml(d.showAll)} reviews<span class="ext" aria-label="on bnbmehomes.com">↗</span></a>` : ''}
</section>`;
}

export function mount(el) {
  el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-rv-more]');
    if (!b) return;
    const q = b.closest('.pdp-rv__q');
    const more = q.querySelector('.pdp-rv__more'), ex = q.querySelector('.pdp-rv__ex'), ell = q.querySelector('.pdp-rv__ell');
    const open = b.getAttribute('aria-expanded') !== 'true';
    more.hidden = !open; ex.hidden = open; ell.hidden = open;
    b.setAttribute('aria-expanded', String(open)); b.textContent = open ? 'Show less' : 'Read in full';
  });
}
