// Shopify port: sections/main-collection-banner.liquid (collection.title, collection.description, products count).
// Collection §5 row 2. H1 is the collection title in source/collections.json ("Shapewear for Women"); the intro is
// verbatim from source/content/collections__shapewear.md. Count = curation.styleCount() (23 listings minus the two
// colour-split duplicates, audit C-C3; DESIGN-DIRECTION §6 count rule).
// Phones (< 768 px): the intro is clamped to two lines with a More / Less toggle (the full sentence stays in the
// DOM for screen readers and search).
// Motion: quiet [data-reveal] fade-up only.
import { getCollection, linkAttrs, escapeHtml } from '../../lib/data.js';
import { styleCount } from '../../lib/curation.js';

// source/content/collections__shapewear.md, "Shapewear That Works for You Every Day"
const INTRO = 'Our shapewear for women is designed to blend into real routines, giving you smooth lines without compromising comfort or making you feel restricted.';

export function render() {
  const c = getCollection('shapewear');
  const n = styleCount('shapewear');
  return `
<section class="ctitle" aria-labelledby="ctitle-h">
  <div class="container ctitle__inner">
    <nav class="ctitle__crumbs" aria-label="Breadcrumb">
      <ol role="list">
        <li><a class="link-underline" ${linkAttrs('/')}>Home</a></li>
        <li aria-current="page">Shapewear</li>
      </ol>
    </nav>
    <div class="ctitle__head" data-reveal>
      <h1 class="t-h1 ctitle__h" id="ctitle-h">${escapeHtml(c?.title || 'Shapewear for Women')}</h1>
      <p class="ctitle__count t-count">${n} pieces</p>
    </div>
    <div class="ctitle__introwrap" data-reveal>
      <p class="t-lead ctitle__intro" id="ctitle-intro">${escapeHtml(INTRO)}</p>
      <button class="ctitle__more" type="button" aria-expanded="false" aria-controls="ctitle-intro" hidden>More<span class="visually-hidden"> about this collection</span></button>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  const wrap = el.querySelector('.ctitle__introwrap');
  const intro = el.querySelector('.ctitle__intro');
  const btn = el.querySelector('.ctitle__more');
  if (!wrap || !btn) return;
  // Show the toggle only while the clamp actually hides text (phones; wide screens show the whole sentence).
  const check = () => {
    if (wrap.classList.contains('is-open')) return;
    btn.hidden = intro.scrollHeight <= intro.clientHeight + 1;
  };
  btn.addEventListener('click', () => {
    const open = !wrap.classList.contains('is-open');
    wrap.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.firstChild.textContent = open ? 'Less' : 'More';
    if (!open) check();
  });
  check();
  if ('ResizeObserver' in window) new ResizeObserver(check).observe(intro);
  document.fonts?.ready.then(check);
}
