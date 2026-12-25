// Shopify port: sections/print-studio.liquid (settings: image; blocks: tag text + source note). Home §6 "What makes it
// different" (CRO H5). A tee close-up with four woven tags, each verbatim: product highlights ("Exclusive Hand Drawn
// Designs", "No Shrinkage / No Colour Bleed"), pages__about-us.md ("entirely handmade"), the Tshirt PJs "Material:" line
// in products.json, plus the size range from the Tshirt PJs options (S to 3XL).
// Fix round 3: the source of each tag is kept in data-source, not shown to shoppers; "Entirely handmade" in sentence case.
// Layout: phone = photo, then the tags two by two. Desktop (≥ 900 px) = the tee close-up centred at 45 % width in a
// fixed-height stage, two tags pinned left and two right, each tied to the photo by a stitched hairline.
// Motion (§4.6 short swing): each tag swings once from a top-centre origin (rest − 8° → rest, 600 ms) as it comes into
// view, the same on phones; tap a tag to nudge it. Reduced motion: tags rest at their angle.
import { escapeHtml, img, lqipStyle, getProduct } from '../../lib/data.js';
import { sizeRange } from '../../lib/catalogue.js';
import { gsap, prefersReduced } from '../../lib/motion.js';

const PHOTO = 'pretty-gangsta-tshirt-pjs-by-pc-5.webp';

export function render() {
  const range = sizeRange(getProduct('pretty-gangsta-tshirt-pjs-by-pc')).replace('–', ' to ');
  const tags = [
    { t: 'Exclusive Hand Drawn Designs', s: 'products.json product highlights' },
    { t: 'Entirely handmade', s: 'pages__about-us.md "entirely handmade"' },
    { t: 'Pure Cotton lycra (top) | Cotton Rayon (bottom)', s: 'products.json Tshirt PJs by PC "Material:"' },
    { t: 'No Shrinkage / No Colour Bleed', s: 'products.json product highlights' },
  ];
  return `
<section class="studio section" data-section="studio" aria-labelledby="studio-h">
  <div class="container studio__in">
    <div class="studio__head">
      <p class="t-eyebrow">The print studio</p>
      <h2 class="t-h2" id="studio-h">What makes it different</h2>
    </div>
    <div class="studio__stage">
      <figure class="studio__fig">
        <span class="studio__media"${lqipStyle(PHOTO)}><img src="${img(`w720/${PHOTO}`)}" srcset="${img(PHOTO)} 480w, ${img(`w720/${PHOTO}`)} 720w" sizes="(max-width: 899px) 92vw, 45vw" width="896" height="1200" alt="Pretty Gangsta Tshirt PJs, Light Cream (Top) Red (Bottom)" loading="lazy" decoding="async"></span>
      </figure>
      <ul class="studio__tags" role="list" data-tags>
        ${tags.map((x, i) => `<li class="studio__tag studio__tag--${i % 2 ? 'r' : 'l'}" style="--rest:${i % 2 ? 2 : -3}deg"><span class="studio__label" data-tag data-source="${escapeHtml(x.s)}"><span class="studio__t">${escapeHtml(x.t)}</span></span></li>`).join('')}
      </ul>
    </div>
    <p class="studio__size">T-shirt PJs in <strong>${escapeHtml(range)}</strong></p>
  </div>
</section>`;
}

export function mount(el) {
  const list = el.querySelector('[data-tags]');
  const tags = [...list.querySelectorAll('.studio__label')];
  const rest = (t) => parseFloat(getComputedStyle(t.parentElement).getPropertyValue('--rest')) || -3;
  tags.forEach((t) => gsap.set(t, { rotation: rest(t), transformOrigin: '50% 0%' }));
  if (prefersReduced()) return;
  // Each tag swings once as it comes into view (rotation and y only: at rest every tag is visible, so a still frame
  // or a slow load never shows an empty stage). Same on phones.
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    if (e.boundingClientRect.top < 0) return;
    const t = e.target;
    gsap.fromTo(t, { rotation: rest(t) - 8, y: -12 }, { rotation: rest(t), y: 0, duration: 0.6, ease: 'expo.out' });
  }), { rootMargin: '0px 0px -12% 0px' });
  tags.forEach((t) => io.observe(t));
  // Touch / hover nudge (once per touch): −3° → 0° → rest
  tags.forEach((t) => {
    const nudge = () => { if (!gsap.isTweening(t)) gsap.timeline().to(t, { rotation: 0, duration: 0.3, ease: 'power2.out' }).to(t, { rotation: rest(t), duration: 0.3, ease: 'power2.inOut' }); };
    t.addEventListener('click', nudge);
    if (matchMedia('(hover: hover)').matches) t.addEventListener('pointerenter', nudge);
  });
}
