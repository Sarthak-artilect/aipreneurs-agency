// Product page content (DESIGN-DIRECTION §5 "Product", §7 "No dead ends"): ONE parser for every curated product, so
// every product page quotes its own page and nothing else. Pure functions, no imports: lib/pdp.js (the build-time
// loader) and scripts/product-pages.mjs (the HTML heads) both call it. Never imported by browser code.
//
// Sources, per product:
//   - products.json description_html: the store's own accordion ("1. What's Inside …", "2. Ingredients", … "5. How to
//     Use"), parsed by its markup (<summary>/<button> "N. Heading", then <p>/<li> items with a leading <strong> label).
//     The same text is in content/products__<handle>.md where that page was fetched (19 of 31).
//   - content/products__<handle>.md (where it exists): what the live page prints around the description: the four
//     highlight tiles (makeup) or the highlight bullets (body care), the age chip, the one review printed under the
//     button, and the product FAQ.
// Cuts (OWNER-BRIEF §2, DESIGN-DIRECTION §6 "The site must NOT say"): a whole item is dropped, never edited, when it
// carries a medical or unsourced claim: "hypoallergenic", "clinically", treat / cure / heal, "chemical free", "India's
// 1st / first", "no dyes" / "dyes", "fragrance-free", "first (real) makeup" (frames makeup as growing up), "100% natural",
// "non-irritating", "no reaction", sun / UV protection claims on anything that is not the sunscreen, "pigmentation",
// "fades scars", skin lightening, and doctor approvals the brand does not source ("Pediatrician … Approved",
// "Dermatologist Approved"). What stays is verbatim.

const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“', ndash: '–', mdash: '—', hellip: '…', rarr: '→', bull: '•' };
const decode = (s) => s.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (m, e) => (e[0] === '#'
  ? String.fromCodePoint(e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10))
  : (ENT[e.toLowerCase()] ?? m)));
/** HTML → plain text: <br> becomes a line break, tags go, whitespace collapses. */
const plain = (h) => decode(String(h).replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, ''))
  .replace(/[ \t ]+/g, ' ').replace(/ *\n */g, '\n').replace(/\n{2,}/g, '\n').trim();

/** The claims a product page never repeats (see the header). `uvOk`: the sunscreen's own page. */
const BANNED = /clears? pores|soothes? irritation|hypo[- ]?allerg|clinically|\btreat|\bcures?\b|eczema|\bheal(s|ing|ed)?\b|chemical[- ]free|india['’]?s (1st|first)|\bdyes?\b|fragrance[- ]free|first (real )?makeup|100\s?% (natural|pure)|non-irritating|no (skin )?reaction|pigmentation|fades scars|lighten|pediatrician|dermatologist approved/i;
const SUN = /\buv\b|sun damage|protects? .{0,20}sun/i;
/** Highlight bullets only (body care): "no irritation", "no stinging, tears" read as a no-reaction promise (OWNER-BRIEF
 *  §2); the Caution lines that mention irritation stay. */
const BULLET_CUT = /irritation|stinging|itchy|\btears?\b|tear-?free|100\s?%/i;
/** A no-reaction or absolute promise ("tear-free … without causing irritation", "100% Gentle. 100% Kid-Safe."): cut from
 *  bullets and from the About text (fix round 1, F9); the page's patch-test Caution stays in Safety. */
export const isPromise = (s) => BULLET_CUT.test(s);
export const isBanned = (s, { uvOk = false } = {}) => BANNED.test(s) || (!uvOk && SUN.test(s));

/** <p>/<li> items in order: { tag, label, text }. A leading <strong> ending in ":" or "→" is the item's label; any other
 *  <strong> is emphasis and stays in the text. A <p> holding <br> lines (the ✔️ lists) becomes one item per line. */
function items(html) {
  const out = [];
  const re = /<(p|li|button)\b[^>]*>([\s\S]*?)<\/\1>/gi;
  let m;
  while ((m = re.exec(html))) {
    const tag = m[1].toLowerCase();
    if (tag === 'button') continue;
    const inner = m[2].replace(/<meta[^>]*>/gi, '');
    const lab = inner.match(/^\s*<strong>([\s\S]*?)<\/strong>\s*([:→]?)/i);
    const raw = lab ? plain(lab[1]) : '';
    const isLabel = lab && (/[:→]\s*$/.test(raw) || lab[2]);
    const label = isLabel ? raw.replace(/\s*[:→]\s*$/, '').trim() : '';
    const rest = plain(isLabel ? inner.slice(lab.index + lab[0].length) : inner).replace(/^[:\s]+/, '');
    if (!label && !rest) continue;
    if (!label && rest.includes('\n')) rest.split('\n').forEach((t) => t.trim() && out.push({ tag, label: '', text: t.trim() }));
    else out.push({ tag, label, text: rest });
  }
  return out;
}

/** What a numbered section is, by its heading. */
export function kindOf(h) {
  if (/what.s inside/i.test(h)) return 'inside';
  if (/^ingredients/i.test(h)) return 'ingredients';
  if (/product (info|details|information)/i.test(h)) return 'info';
  if (/how to use|usage/i.test(h)) return 'how';
  if (/benefit|feature/i.test(h)) return 'benefits';
  if (/^why/i.test(h)) return 'why';
  return 'other';
}

/** products.json description_html → { intro: { heading, items }, sections: [{ n, h, kind, items }] }. */
export function parseDescription(html = '') {
  const h = String(html).replace(/<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>|<video[\s\S]*?<\/video>|<!--[\s\S]*?-->/gi, '');
  const marks = [...h.matchAll(/<(summary|button)\b[^>]*>([\s\S]*?)<\/\1>/gi)].filter((m) => /^\d\.\s/.test(plain(m[2])));
  const introHtml = h.slice(0, marks[0]?.index ?? h.length);
  const h2 = introHtml.match(/<h2[^>]*>([\s\S]*?)<\/h2>/i);
  const intro = { heading: h2 ? plain(h2[1]) : '', items: items(introHtml.replace(/<h2[\s\S]*?<\/h2>/i, '')) };
  const sections = marks.map((m, i) => {
    const t = plain(m[2]);
    const head = t.replace(/^\d\.\s*/, '');
    const body = h.slice(m.index + m[0].length, marks[i + 1]?.index ?? h.length);
    return { n: Number(t[0]), h: head, kind: kindOf(head), items: items(body) };
  });
  return { intro, sections };
}

/* ------------------------------------------------------------------ the live page around the description (.md) */

/** The four highlight tiles every makeup page prints, verbatim (e.g. products__natural-radiance-…-combo.md). */
export const TILES = [
  { h: 'Ayurvedic & Toxin-Free', p: 'AYUSH-approved formulas, made with plant-derived ingredients. No parabens, sulphates or talc.' },
  { h: 'Safe for Kids 3–12 Yrs', p: 'Derma-tested and reviewed by Ayurveda consultants (BAMS). We still recommend a patch test for first-time use.' },
  { h: 'Edible-Safe Ingredients', p: 'Made with food-grade colors and butters — safe even if a small amount is licked or swallowed.' },
  { h: 'Easily Washable', p: 'Comes off with mild soap and water — no makeup remover needed.' },
];
/** The questions the live product pages print (two templates: makeup and personal care). Q1 is quoted without the
 *  "Beauty-Temp" template leak 13 pages carry (A9, P-7). */
export const FAQ_Q = [
  'Are Mishmash Naturals products truly Ayurvedic?',
  'What gives the color in your products?',
  'My child has sensitive skin. Can they use this?',
  'What age group is this product suitable for? Can my 2 or 3-year-old use it?',
  'What if my child accidentally eats the product?',
  'Do Mishmash Naturals personal care products have a strong fragrance?',
  'Can these products be used by both boys and girls?',
  'Do Mishmash Naturals personal care products contain endocrine-disrupting ingredients?',
];
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** content/products__<handle>.md → { tiles, bullets, review, faq, ageChip, experts, reviewedLine }. */
export function parsePage(md = '') {
  const body = String(md).split(/\n---\n/)[1] || '';
  const [main, rest = ''] = body.split('Frequently Asked Questions');
  const out = { tiles: [], bullets: [], review: null, faq: [], ageChip: /Made for Kids 3–12 yrs/.test(main), experts: /Expert-Guided & Child-Safe/.test(body), reviewedLine: /Reviewed by Ayurveda consultants \(BAMS\), 40\+ yrs experience/.test(main) };
  if (TILES.every((t) => main.includes(`${t.h} ${t.p}`))) out.tiles = TILES;
  // Body-care pages: the highlight bullets sit between the gift line and "Reviewed by …", glued with no separator
  // ("…skin moisture10+ Ayurvedic botanicals…"): split before a capital or a digit that follows two lower-case letters.
  if (!out.tiles.length) {
    const b = main.match(/Free Gift worth ₹699 on purchase above ₹1499 ([\s\S]*?) (?:Reviewed by Ayurveda|- 1 \+)/);
    if (b && !/✔️/.test(b[1])) out.bullets = b[1].split(/(?<=[a-z]{2})(?=[A-Z0-9][a-z0-9+])/).map((s) => s.trim())
      .filter((s) => s && !/fallback content/i.test(s) && !BULLET_CUT.test(s));
  }
  // The one review the page prints under the button: "Taruni Singh Taruni Singh This is the ONLY kit …"
  const r = main.match(/Enjoy Free Shipping on your order ([A-Z][a-z]+ [A-Z][a-z]+) \1 ([\s\S]*?) No Sulfates/);
  if (r) out.review = { name: r[1], text: r[2].trim() };
  const faqText = rest.split('You may also like')[0].replace(/\s*Beauty-Temp/g, '').trim();
  const at = FAQ_Q.map((q) => ({ q, i: faqText.indexOf(q) })).filter((x) => x.i >= 0).sort((a, b) => a.i - b.i);
  out.faq = at.map((x, k) => ({ q: x.q, a: faqText.slice(x.i + x.q.length, at[k + 1]?.i ?? faqText.length).trim() })).filter((x) => x.a);
  return out;
}

/** The first sentence of the description's intro (page <meta name="description"> for pages the crawl has no meta for). */
export function firstSentence(d) {
  const t = d.intro.items.map((x) => x.text).find((x) => x.length > 30 && !/^✔/.test(x)) || '';
  return (t.match(/^[\s\S]*?[.!](?=\s|$)/)?.[0] || t).trim();
}
export { plain, esc };
