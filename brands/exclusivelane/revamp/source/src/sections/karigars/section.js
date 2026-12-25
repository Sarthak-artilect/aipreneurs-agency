// Shopify port: sections/lane-karigars.liquid (signboard block + a collection list of the six karigar collections;
// each tile shows collection.image, collection.title and the in-stock count).
// Home #7 (DESIGN-DIRECTION §5, §4.4, §4.3; CRO-SPEC H5): the KARIGARS lane.
//   Six equal shopfronts in the home page's own order (home.md "Shop By Karigars"): Suman Ji, Pragati Ji, Geeta Ji,
//   Azaad Ji, Abdul Ji, Anwar Ji. Names, photos (each collection's own image) and in-stock counts ONLY: the site has no
//   biography, village or quote for any of them (source/missing.md), so none is written. No maker is featured.
//   Line, verbatim (home.md "Our Mission"): "Design & Co-create functional products with craftsmen by fusing multiple
//   art forms & materials for the urban market & consumers."
// Motion "Shutters up" (§4.4): each shopfront starts behind a painted, ribbed shutter with the maker's name on it; when
//   the row is in view the shutters roll up one after another (750 ms, 110 ms apart) into a 12 px drum, each photo
//   settles from 1.06 to 1 and each kraft tag ("SUMAN JI · 41") rises in. Phone: 2 × 3, the same roll, at 35 % in view.
//   From 768 px: 3 × 2 (round 2: the six in one row were ≈ 210 px wide, the smallest photos on the page).
//   It resets only when the row is fully off screen. Reduced motion / no JS: shutters rolled up, photos and tags shown.
import { escapeHtml, linkAttrs, collectionPath, collectionTitle, inStockCount, img, fmtCount } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';
import { KARIGARS, KARIGAR_PHOTO } from '../../lib/curation.js';
import { signboard } from '../../lib/components/signboard.js';
import { moreLink } from '../../lib/components/more-link.js';
import { gsap, axisScrub, playInView, PHONE_MQ, WIDE_MQ, mm, prefersReduced } from '../../lib/motion.js';

const TINTS = ['haldi', 'mitti', 'neel', 'patta', 'haldi', 'mitti']; // painted shutters down the lane, in the four chapter tints

export function render() {
  const shops = KARIGARS.map((handle, i) => {
    const name = collectionTitle(handle);
    const ph = KARIGAR_PHOTO[handle];
    const file = `karigar-${handle}.webp`;
    const photo = `<img src="${img(file, 480)}" srcset="${img(file, 360)} 360w, ${img(file, 480)} 480w, ${img(file, 720)} 720w, ${img(file, 960)} 960w" sizes="(min-width: 768px) 30vw, 45vw" width="${ph.w}" height="${ph.h}" alt="${escapeHtml(ph.alt)}" style="object-position:${ph.pos}" loading="lazy" decoding="async">`;
    return `<li class="kg__li">
      <a class="kg__shop" ${linkAttrs(collectionPath(handle))} data-track="home_karigar_open" data-track-value="${escapeHtml(handle)}">
        <span class="kg__pic"><span class="kg__ph">${photo}</span><span class="kg__shutter kg__shutter--${TINTS[i]}" aria-hidden="true"><span class="kg__sname">${escapeHtml(name)}</span></span></span>
        <span class="kg__tag live-mark">${escapeHtml(name)} · <span class="t-num">${fmtCount(inStockCount(handle))}</span></span>
      </a>
    </li>`;
  }).join('');
  return `<section class="chapter kg" data-section="karigars" aria-labelledby="lanes">
  <div class="container">
    ${signboard({ word: 'Karigars', tint: 'neel', id: 'lanes' })}
    <div class="chapter__intro" data-reveal>
      <p class="t-lead chapter__line">${escapeHtml(brand.mission)}</p>
      <div class="chapter__tools">${moreLink({ live: collectionPath('artisan'), label: 'Shop by karigar', track: 'home_karigar_open', value: 'artisan' })}</div>
    </div>
    <ul class="kg__grid" role="list">${shops}</ul>
    <p class="kg__note t-small t-soft">Each shopfront opens that karigar's collection; the number on its tag is the pieces in stock.</p>
  </div>
</section>`;
}

export function mount(el) {
  const head = el.querySelector('.board__word');
  if (head) head.tabIndex = -1; // "Shop by karigar or art form" lands here
  axisScrub(head, { axes: { wdth: [75, 125] }, peak: true });
  const grid = el.querySelector('.kg__grid');
  if (!grid) return;
  const shutters = [...grid.querySelectorAll('.kg__shutter')];
  const photos = [...grid.querySelectorAll('.kg__ph')];
  const tags = [...grid.querySelectorAll('.kg__tag')];
  // One timeline, both branches (reading order is the DOM order in 6 × 1 and in 2 × 3). Transform and opacity only.
  const build = () => {
    const tl = gsap.timeline({ defaults: { overwrite: 'auto' } });
    shutters.forEach((s, i) => {
      const at = i * 0.11;
      tl.fromTo(s, { yPercent: 0, y: 0 }, { yPercent: -100, y: 12, duration: 0.75, ease: 'power2.inOut' }, at)
        .fromTo(photos[i], { scale: 1.06 }, { scale: 1, duration: 0.9, ease: 'expo.out' }, at)
        .fromTo(tags[i], { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.24, ease: 'power2.out' }, at + 0.45); // once the shutter has passed 60 %
    });
    return tl;
  };
  if (prefersReduced()) return; // CSS already shows the finished frame
  mm.add({ phone: PHONE_MQ, wide: WIDE_MQ }, (ctx) => {
    grid.classList.add('is-armed');
    const stop = playInView(grid, build, { threshold: ctx.conditions.phone ? 0.35 : 0.5, resetWhenOut: true, tapToReplay: false });
    return () => { stop(); grid.classList.remove('is-armed'); gsap.set([...shutters, ...photos, ...tags], { clearProps: 'all' }); };
  });
}
