// Two Skies chapter. One section, two configs (Solaris / Luna). Shopify port: sections/sky-chapter.liquid
// with a "sky" select setting and a product list block. The chapter carries its own data-sky so it keeps
// its palette whatever the global sky is.
// One headline only: the kinetic wordmark IS the <h2>. It sticks while the cards scroll over it, its
// weight / optical size scrub across the chapter, and its lower edge dissolves behind the first card row.
import { getProduct, getCollection, linkAttrs, escapeHtml, img, priceLabel, lqipStyle, productImages } from '../../lib/data.js';
import { productCard, mountCards } from '../../lib/card.js';
import { gsap, mm, PIN_MQ, prefersReduced } from '../../lib/motion.js';

// Full-bleed shoppable portrait that breaks the grid after card 3. One hotspot, linked to the PDP.
function feature(f) {
  const p = f && getProduct(f.handle);
  if (!p) return '';
  return `<li class="chapter__feature" data-feature>
    <figure class="chapter__portrait"${lqipStyle(f.file)}>
      <div class="chapter__frame">
      <img src="${img(f.file)}" width="${f.w}" height="${f.h}" alt="Model wearing the ${escapeHtml(p.title)} ${escapeHtml((p.category || '').toLowerCase())}" loading="lazy" decoding="async" sizes="(min-width: 768px) 60svh, 72vw">
      <a class="chapter__spot" style="--x:${f.x}%;--y:${f.y}%" ${linkAttrs(`/products/${p.handle}`)} aria-label="${escapeHtml(p.title)}, ${priceLabel(p)}. View piece">
        <span class="chapter__spot-dot" aria-hidden="true"></span>
        <span class="chapter__spot-tag" aria-hidden="true"><span class="chapter__spot-name">${escapeHtml(p.title)}</span><span class="price mono">${priceLabel(p)}</span><span class="mono">View piece →</span></span>
      </a>
      </div>
    </figure>
  </li>`;
}

/** Art direction: { handle: [primaryIndex, hoverIndex] } (0-based gallery indices), e.g. on-body shots instead of
 *  white packshots that glare on the dark Luna sky. Falls back to the gallery order. */
function cardImages(p, pick) {
  if (!pick) return undefined;
  const all = productImages(p);
  const chosen = pick.map((i) => all[i]).filter(Boolean);
  return chosen.length ? chosen : undefined;
}

export function render({ sky = 'sol', handles = [], chapter = 'I', kicker = 'Collection', feature: feat = null, images = {} } = {}) {
  const handle = sky === 'luna' ? 'luna' : 'solaris';
  const col = getCollection(handle);
  const items = handles.map(getProduct).filter(Boolean);
  const id = `chapter-${handle}`;
  return `
<section class="chapter chapter--${sky}" data-sky="${sky}" aria-labelledby="${id}">
  <div class="chapter__pin" aria-hidden="true"><div class="chapter__stage">
    <div class="chapter__light"></div>
    ${sky === 'luna' ? '<div class="chapter__stars"></div>' : ''}
  </div></div>
  <div class="chapter__body container">
    <header class="chapter__head">
      <p class="eyebrow chapter__eyebrow">Chapter ${chapter} · ${escapeHtml(kicker)} · ${col.products_count} pieces</p>
      <div class="chapter__titlerow">
        <h2 class="chapter__word mega" id="${id}">${escapeHtml(col.title)}</h2>
        <a class="btn btn--ghost chapter__cta" ${linkAttrs(`/collections/${handle}`)}>Enter ${escapeHtml(col.title)} <span aria-hidden="true">→</span></a>
      </div>
    </header>
    <ul class="chapter__grid" role="list">
      ${items.map((p, i) => `${i === 3 ? feature(feat) : ''}<li class="chapter__item" data-depth="${[0.6, 1.4, 0.9][i % 3]}"><div class="chapter__dim">${productCard(p, { sizes: '(min-width: 768px) 28vw, 72vw', actions: true, images: cardImages(p, images[p.handle]) })}</div></li>`).join('')}
    </ul>
  </div>
</section>`;
}

export function mount(el) {
  mountCards(el);
  // Page sky (nav, chrome) follows the section in view; wired once for the whole page in pages/home.js.
  const word = el.querySelector('.chapter__word');
  const stars = el.querySelector('.chapter__stars');
  if (stars) {
    paintStars(stars, word);
    let t = 0;
    addEventListener('resize', () => { clearTimeout(t); t = setTimeout(() => paintStars(stars, word), 200); });
  }
  if (prefersReduced()) return;
  // Kinetic wordmark: weight 400 -> 900 and optical size 96 -> 12 across the chapter (Bodoni Moda's
  // variable range starts at 400), while the mask closes from the bottom as the first card row passes.
  const st = { w: 400, o: 96, m: 100 };
  const apply = () => {
    word.style.fontVariationSettings = `"wght" ${st.w.toFixed(0)}, "opsz" ${st.o.toFixed(1)}`;
    word.style.setProperty('--mask', `${st.m.toFixed(1)}%`);
  };
  apply();
  gsap.timeline({ defaults: { ease: 'none' }, onUpdate: apply,
    scrollTrigger: { trigger: el, start: 'top 75%', end: 'bottom bottom', scrub: 0.8 } })
    .to(st, { w: 900, o: 12, duration: 1 }, 0)
    .to(st, { m: 38, duration: 0.45 }, 0.12);
  // Light rises with the chapter (scrub on the light layer only).
  gsap.fromTo(el.querySelector('.chapter__light'), { opacity: 0.15, scale: 0.6 },
    { opacity: 1, scale: 1.25, ease: 'none', scrollTrigger: { trigger: el, start: 'top 80%', end: 'center center', scrub: 0.8 } });
  // Luna: each photo surfaces from darkness as it enters. The scrub runs on the card's media box only, so
  // names and prices stay fully legible (the card's own reveal runs on the outer [data-reveal] article).
  if (el.classList.contains('chapter--luna')) {
    el.querySelectorAll('.chapter__dim .card__media').forEach((d) => {
      // Once a piece has fully surfaced it stays lit (scrolling back up never re-darkens it).
      const tw = gsap.fromTo(d, { filter: 'brightness(0.2)' }, { filter: 'brightness(1)', ease: 'none',
        scrollTrigger: { trigger: d, start: 'top bottom', end: 'top 40%', scrub: 0.6,
          onLeave: (self) => { self.kill(); tw.progress(1); gsap.set(d, { clearProps: 'filter' }); } } });
    });
  }
  // Desktop: columns drift at different depths over the sticky wordmark (outer wrappers; cards reveal inside).
  mm.add(PIN_MQ, () => {
    el.querySelectorAll('.chapter__item').forEach((li) => {
      const d = Number(li.dataset.depth) || 1;
      gsap.fromTo(li, { y: 90 * d }, { y: -90 * d, ease: 'none', scrollTrigger: { trigger: li, start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
    });
  });
}

/**
 * Star field for the Luna stage, generated in viewport px so it can keep a 40 px no-star zone around the
 * sticky wordmark (the stage and the head stick together). Deterministic, so captures are stable.
 */
function paintStars(layer, word) {
  const head = word.closest('.chapter__head');
  const top = parseFloat(getComputedStyle(head).top) || 0;
  const hr = head.getBoundingClientRect();
  const wr = word.getBoundingClientRect();
  const pad = 40;
  const ex = { x0: wr.left - pad, x1: wr.right + pad, y0: top + (wr.top - hr.top) - pad, y1: top + (wr.bottom - hr.top) + pad };
  const W = innerWidth, H = innerHeight;
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const out = [];
  for (let i = 0; i < 140 && out.length < 34; i++) {
    const x = rnd() * W, y = rnd() * H;
    if (x > ex.x0 && x < ex.x1 && y > ex.y0 && y < ex.y1) continue;
    const r = rnd() > 0.8 ? 1.5 : 1;
    out.push(`radial-gradient(${r}px ${r}px at ${x.toFixed(0)}px ${y.toFixed(0)}px, var(${i % 2 ? '--luna-silver' : '--luna-ink'}) 50%, transparent 51%)`);
  }
  layer.style.backgroundImage = out.join(',');
}
