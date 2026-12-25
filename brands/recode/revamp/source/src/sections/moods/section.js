// Shopify port: sections/the-moods.liquid (product = Velvet Vibes; variants 01–08 as blocks, each with a colour
// setting). Home §5 row 5, moment 2 (§4.2). The eight mood shades, verbatim variant names, set as kinetic type:
// an ink outline that fills left to right in its shade when ≥ 50 % in view (data-reveal="fill", initReveals), with
// "Add · ₹299" always visible beside it (motion never delays the price or the button).
// Desktop: two columns; hovering a line widens the name (wdth 75 → 100) and redraws its swipe glyph (drawStroke).
// Phone: one name per line; tapping the name replays its fill (press scale .97), same timings.
// Reduced motion: names solid in their shade, no outline stage (initReveals adds .is-in at once).
import './section.css';
import { getProduct, formatPrice, escapeHtml, route } from '../../lib/data.js';
import { swipeSvg, shadeVar } from '../../lib/swipe.js';
import { drawStroke, prefersReduced } from '../../lib/motion-lite.js';
import { addAttr } from '../../lib/card.js';
import { chapter } from '../../lib/chapter.js';

const HANDLE = 'recode-velvet-vibes-lip-crayon-1-5-g';

export function render() {
  const p = getProduct(HANDLE);
  const moods = p.variants.filter((v) => /^0[1-8] /.test(v.title));
  const price = formatPrice(p.price_min);
  const line = (v) => {
    const n = v.title.slice(0, 2);
    const name = v.title.slice(3).replace(/ 1\.5 G$/, '');
    const color = shadeVar(v.title);
    const add = { handle: HANDLE, title: 'Velvet Vibes Lip Crayon', price: v.price, size: v.title, img: `${HANDLE}-1.webp`, shade: color };
    return `<li class="mood" style="--fill:${color}">
      <span class="mood__glyph" data-glyph>${swipeSvg({ color, width: 120 })}</span>
      <span class="mood__n t-label">${n}</span>
      <span class="mood__name fill" data-reveal="fill"><span class="fill__base">${escapeHtml(name)}</span><span class="fill__ink" aria-hidden="true">${escapeHtml(name)}</span></span>
      <button class="mood__add" type="button" ${addAttr(add)} data-track="home_moods_add"${v.available ? '' : ' disabled'}>${v.available ? `Add · ${formatPrice(v.price)}` : 'Sold out'}<span class="visually-hidden"> Velvet Vibes ${escapeHtml(v.title)}</span></button>
    </li>`;
  };
  return `<section class="moods section" aria-labelledby="moods-h">
  ${chapter('03', 'The Moods')}
  <div class="container">
    <header class="moods__head">
      <h2 class="t-h2" id="moods-h">Velvet Vibes 01–08</h2>
      <p class="t-lead">Velvet Vibes Lip Crayon, eight shades at ${price} each <s class="price__mrp">${formatPrice(p.compare_at_max)}</s>.</p>
    </header>
    <ol class="moods__list" role="list">${moods.map(line).join('')}</ol>
    <p class="moods__more"><a class="btn btn--ghost" href="${route(`/products/${HANDLE}`)}" data-track="home_moods_all">See all 15 shades</a></p>
  </div>
</section>`;
}

export function mount(el) {
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  el.querySelectorAll('.mood').forEach((li) => {
    const glyph = li.querySelector('[data-glyph]');
    const name = li.querySelector('.mood__name');
    if (fine) li.addEventListener('mouseenter', () => drawStroke(glyph, { duration: 500, restart: true }));
    // Tap the name: replay the fill (phone and desktop), with press feedback.
    name.addEventListener('click', () => {
      if (prefersReduced()) return;
      name.classList.remove('is-in');
      void name.offsetWidth;
      name.classList.add('is-in');
      drawStroke(glyph, { duration: 500, restart: true });
    });
  });
}
