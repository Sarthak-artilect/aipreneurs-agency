// Collection header (Luna, Solaris). Shopify port: sections/main-collection-banner.liquid (collection.title,
// collection.products_count, per-type counts from the collection's products, a sky setting).
// Solaris: the same wordmark in gold chrome over a sun disc that a day-coloured shadow uncovers as you scroll.
// CRO: a compact founder + press proof row sits under the intro (proof near the top of the page).
// Hero moment: the LUNA wordmark rises letter by letter out of a dark horizon, a chrome highlight
// crosses it once, then its weight and optical size breathe with scroll while a moon disc waxes behind it.
import { getCollection, productsIn, escapeHtml, route, needsInput, materialLine, LIVE_ORIGIN, brand } from '../../lib/data.js';
import { render as proofLine } from '../proof-line/section.js';
import { gsap, prefersReduced } from '../../lib/motion.js';

const PLURAL = { Earring: 'Earrings', Necklace: 'Necklaces', Ring: 'Rings', Bangles: 'Bangles' };
export const typeLabel = (t) => PLURAL[t] || t || 'Other';

/**
 * Intro line built only from source facts: the collection has no description on the live store
 * (collections.json description_text is empty; audit C-1), so the line states what the products.json data
 * says (types, brass, how many are plated with 99.9% silver) plus "Handcrafted in India" (live PDP trust block).
 * The collection story itself is a visible placeholder until the client writes it.
 */
function introLine(col, items, breakdown, sky) {
  const types = breakdown.map(([t]) => typeLabel(t).toLowerCase());
  const list = types.length > 1 ? `${types.slice(0, -1).join(', ')} and ${types.at(-1)}` : types[0] || 'pieces';
  const lead = `${list[0].toUpperCase()}${list.slice(1)} in brass`;
  if (sky === 'luna') {
    const silver = items.filter((p) => /99\.9% silver/.test(materialLine(p))).length;
    return `${lead}, ${silver} of ${items.length} plated with 99.9% silver. Handcrafted in India.`;
  }
  // Solaris: counted from each piece's own plating words ("gold plating", "gold and silver plating").
  const dual = items.filter((p) => /gold and silver plating/.test(materialLine(p))).length;
  const gold = items.filter((p) => /gold plating/.test(materialLine(p)) && !/gold and silver/.test(materialLine(p))).length;
  return `${lead}, ${gold} of ${items.length} finished with gold plating${dual ? `, ${dual} with gold and silver plating` : ''}. Handcrafted in India.`;
}

/** CollectionPage + ItemList JSON-LD (audit C-10). Names, prices and URLs from source only. */
function jsonLd(col, items) {
  const data = {
    '@context': 'https://schema.org', '@type': 'CollectionPage', name: col.title, url: `${LIVE_ORIGIN}/collections/${col.handle}`,
    isPartOf: { '@type': 'WebSite', name: brand.name, url: LIVE_ORIGIN },
    mainEntity: { '@type': 'ItemList', numberOfItems: items.length, itemListElement: items.map((p, i) => ({
      '@type': 'ListItem', position: i + 1, url: `${LIVE_ORIGIN}/products/${p.handle}`, name: p.title })) },
  };
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
}

export function render({ handle = 'luna', sky = 'luna' } = {}) {
  const col = getCollection(handle);
  const items = productsIn(handle);
  const counts = {};
  for (const p of items) counts[p.category] = (counts[p.category] || 0) + 1;
  const breakdown = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const letters = [...col.title.toUpperCase()];
  return `
<section class="lhead lhead--${sky}" data-sky="${sky}" aria-labelledby="lhead-title" style="--letters:${letters.length}">
  <div class="lhead__sky" aria-hidden="true">
    <div class="lhead__stars"></div>
    <div class="lhead__moon"><div class="lhead__shadow"></div></div>
  </div>
  <div class="lhead__inner container">
    <nav class="lhead__crumbs mono" aria-label="Breadcrumb">
      <ol role="list"><li><a class="link-underline" href="${route('/')}">Home</a></li><li aria-current="page">${escapeHtml(col.title)}</li></ol>
    </nav>
    <div class="lhead__word-wrap" data-lhead-scrub>
      <h1 class="lhead__word" id="lhead-title" aria-label="${escapeHtml(col.title)}">${letters.map((l) => `<span class="lhead__mask" aria-hidden="true"><span class="lhead__letter">${escapeHtml(l)}</span></span>`).join('')}</h1>
    </div>
    <div class="lhead__meta">
      <p class="lhead__count"><span class="lhead__num mono">${col.products_count}</span><span class="eyebrow">pieces</span></p>
      <p class="lhead__intro">${escapeHtml(introLine(col, items, breakdown, sky))} <span class="lhead__story">${needsInput(`${col.title} collection story`)}</span></p>
      <ul class="lhead__types mono" role="list">${breakdown.map(([t, n]) => `<li>${escapeHtml(typeLabel(t))} <span class="metal">${n}</span></li>`).join('')}</ul>
    </div>
    ${proofLine({ variant: 'bar', tag: 'div' })}
  </div>
  ${jsonLd(col, items)}
</section>`;
}

export function mount(el) {
  paintStars(el.querySelector('.lhead__stars'));
  if (prefersReduced()) return;
  const word = el.querySelector('.lhead__word');
  const letters = el.querySelectorAll('.lhead__letter');
  // Entrance (inner letters): rise out of the horizon, then one chrome highlight crosses the word.
  gsap.timeline({ delay: 0.15 })
    .from(letters, { yPercent: 105, duration: 1.1, stagger: 0.09, ease: 'expo.out' })
    .fromTo(letters, { '--shine': '-60%' }, { '--shine': '160%', duration: 1.2, stagger: 0.12, ease: 'power2.inOut' }, 0.55)
    .from(el.querySelector('.lhead__moon'), { opacity: 0, scale: 0.85, duration: 1.6, ease: 'expo.out' }, 0.2)
    .from(el.querySelectorAll('.lhead__meta > *, .lhead__crumbs'), { opacity: 0, y: 16, duration: 0.9, stagger: 0.08 }, 0.6);
  // Scroll (outer wrapper + type axes): the wordmark breathes from hairline to black and sinks a little.
  const st = { w: 400, o: 96 };
  const apply = () => (word.style.fontVariationSettings = `"wght" ${st.w.toFixed(0)}, "opsz" ${st.o.toFixed(1)}`);
  apply();
  const trig = { trigger: el, start: 'top top', end: 'bottom top', scrub: 0.8 };
  gsap.to(st, { w: 900, o: 18, ease: 'none', onUpdate: apply, scrollTrigger: trig });
  gsap.to(el.querySelector('[data-lhead-scrub]'), { yPercent: 18, ease: 'none', scrollTrigger: trig });
  // The moon waxes: its shadow slides off the disc as you scroll into the collection.
  gsap.fromTo(el.querySelector('.lhead__shadow'), { xPercent: 22 }, { xPercent: 112, ease: 'none', scrollTrigger: { ...trig, end: 'bottom 20%' } });
  gsap.to(el.querySelector('.lhead__stars'), { yPercent: -12, ease: 'none', scrollTrigger: trig });
}

/** Deterministic star field (percent positions) so captures are stable. */
function paintStars(layer) {
  let seed = 11;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const out = [];
  for (let i = 0; i < 46; i++) {
    const r = rnd() > 0.85 ? 1.6 : 1;
    out.push(`radial-gradient(${r}px ${r}px at ${(rnd() * 100).toFixed(1)}% ${(rnd() * 100).toFixed(1)}%, var(${i % 3 ? '--luna-ink' : '--luna-silver'}) 50%, transparent 51%)`);
  }
  layer.style.backgroundImage = out.join(',');
}
