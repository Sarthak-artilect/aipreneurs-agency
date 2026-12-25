// Each home's own guest reviews, read at build from its crawled page text (source/content/properties__<handle>.md): the name,
// month and platform mark as the page prints them, the review word for word, and bnbme's reply word for word. Nothing is typed in.
// The page prints one run of text per review: <avatar letter><name>[, cc]<Month YYYY> · <Airbnb n/5 | Booking.com n/10><review>
// then, when there is one, "bnbme replied · <reply>". The avatar letter repeats the name's first letter (any script; a name typed
// in lowercase still gets an uppercase avatar), so the name starts at the doubled letter nearest the month.
const MONTHS = 'January|February|March|April|May|June|July|August|September|October|November|December';
const ANCHOR = new RegExp(`(?:, [a-z]{2})?(${MONTHS}) (20\\d\\d) · (Airbnb \\d(?:\\.\\d)?/5|Booking\\.com \\d+(?:\\.\\d)?/10)`, 'gu');
const NAME_CHAR = /[\p{L}' -]/u;
const STOP = /Where you’ll sleep|Where you'll sleep|What this place offers|Where it is|Things to know|### /;
const upperOrCaseless = (c) => c !== c.toLowerCase() || c.toLowerCase() === c.toUpperCase();

/** The avatar's position and the name in the run of name characters before an anchor. */
function nameBefore(seg, k) {
  let s = k;
  while (s > 0 && NAME_CHAR.test(seg[s - 1])) s--;
  const tail = seg.slice(s, k);
  for (let i = tail.length - 3; i >= 0; i--) {
    if (tail[i].toLowerCase() === tail[i + 1].toLowerCase() && upperOrCaseless(tail[i]) && NAME_CHAR.test(tail[i + 1]) && /\p{L}/u.test(tail[i + 1])) {
      return { at: s + i, name: tail.slice(i + 1).trim() };
    }
  }
  const last = tail.trim().split(' ').pop() || tail.trim();
  return { at: k - last.length, name: last };
}

/** @param {string} text the crawled page file → { reviews: [{ n, m, q, r }], showAll: "50" | null, line: { rating, n, on } | null } */
export function parseReviews(text) {
  const body = text.split('\n---\n')[1] || text;
  const start = body.indexOf('What guests said about this home');
  if (start < 0) return { reviews: [], showAll: null, line: null };
  let seg = body.slice(start);
  const stop = seg.search(STOP);
  if (stop > 0) seg = seg.slice(0, stop);
  const heads = [...seg.matchAll(ANCHOR)].map((m) => ({ ...nameBefore(seg, m.index), end: m.index + m[0].length, m: `${m[1]} ${m[2]} · ${m[3]}` }));
  const k = seg.search(/Show all \d+ reviews/);
  const listEnd = k > 0 ? k : seg.length;
  const reviews = heads.map((h, i) => {
    const to = Math.min(i + 1 < heads.length ? heads[i + 1].at : seg.length, listEnd > h.at ? listEnd : seg.length);
    let q = seg.slice(h.end, to), r = null;
    const j = q.indexOf('bnbme replied');
    if (j >= 0) { r = q.slice(j).replace(/^bnbme replied\s*·?\s*/, '').trim(); q = q.slice(0, j); }
    return { n: h.name, m: h.m, q: q.trim(), r };
  });
  const showAll = (seg.match(/Show all (\d+) reviews/) || [])[1] || null;
  const line = seg.match(/(\d(?:\.\d+)?) · (\d+) reviews? on ((?:Airbnb|Booking\.com)(?: and (?:Airbnb|Booking\.com))?)/);
  return { reviews, showAll, line: line ? { rating: line[1], n: line[2], on: line[3] } : null };
}
