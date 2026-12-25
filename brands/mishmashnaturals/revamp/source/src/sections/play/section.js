// Shopify port: sections/chapter-play.liquid (settings: chapter number, word, heading; blocks: category tiles, each a
// collection filter link + image + count).
// Home 3 · 01 Play: pick what they'll play with (DESIGN-DIRECTION §5 Home row 3) · CRO H3. Six tiles with curated counts
// (lib/data.js CATEGORIES: made from each product's own contents, curation rule) that deep-link to the collection's
// chips: Makeup kits · Lips · Eyes · Cheeks · Body care · Name pouch. Each tile stands on its own pastel ground with the
// brand's own cut-outs (the hero's files, so they are cached) or, for body care, its card photo.
// Motion: §4.3 Puff type on "Play"; tiles rise in view ([data-reveal]); on hover the tile's piece rises 6 px.
// Phones: 3 × 2 tiles; desktop: one row of six.
import { img, linkAttrs, categoryPath, escapeHtml, CATEGORIES } from '../../lib/data.js';
import { chapterHead, mountChapter } from '../../lib/chapter.js';
import { gsap, drawOn, prefersReduced, whenNear } from '../../lib/motion.js';

const cut = (file, w, h = 200, cls = '') => `<img class="tile__cut${cls ? ` ${cls}` : ''}" src="${img(`cutouts/${file}-200.webp`)}" width="${w}" height="${h}" alt="" loading="lazy" decoding="async">`;
/** Tile art: the brand's own photos only (alt is empty: the tile's label names the category). */
const ART = {
  kits: { ground: 'pink', html: `${cut('piece-blush', 270, 200, 'tile__cut--l')}${cut('piece-vanilla-gloss', 194)}${cut('piece-eyeshadow', 287, 200, 'tile__cut--r')}` },
  lips: { ground: 'peri', html: cut('piece-strawberry-gloss', 188) },
  eyes: { ground: 'mint', html: cut('piece-eyeshadow', 287) },
  cheeks: { ground: 'peach', html: cut('piece-blush', 270) },
  body: { ground: 'sky', html: `<img class="tile__photo" src="${img('cards/mishmash-2-in-1-body-lotion-for-kids-1-400.webp')}" width="400" height="300" alt="" loading="lazy" decoding="async">` },
  pouch: { ground: 'lilac', html: `<img class="tile__cut tile__cut--pouch" src="${img('cutouts/pouch-front-900.webp')}" width="900" height="589" alt="" loading="lazy" decoding="async">` },
};

export function render() {
  return `<section class="play section" data-section="play" data-chapter="play" aria-labelledby="play-h">
  <div class="container">
    ${chapterHead({ n: '01', word: 'Play', title: 'Pick what they’ll play with', id: 'play-h' })}
    <ul class="play__tiles" role="list" data-reveal-group="80">
      ${CATEGORIES.map((c) => `<li data-reveal>
        <a class="tile" ${linkAttrs(categoryPath(c.key))} data-track="home_chooser" data-track-value="${c.key}">
          <span class="tile__art" data-ground="${ART[c.key].ground}" aria-hidden="true">${ART[c.key].html}</span>
          <span class="tile__name">${escapeHtml(c.label)}</span>
          <span class="tile__n"><span class="num">${c.count}</span> ${c.count === 1 ? 'product' : 'products'}</span>
        </a>
      </li>`).join('\n      ')}
    </ul>
  </div>
</section>`;
}

export function mount(el) { whenNear(el, () => mountChapter(el, { gsap, drawOn, prefersReduced })); }
