// Shopify port: sections/silwer-lining.liquid (blocks: part name, image, Silwer Response richtext, statistic, source;
// a footnote and a page link setting). Home 5 · The Silwer Lining (CRO H5; DESIGN-DIRECTION §4.3, quiet).
// Five rows, each the PART first (positive), then the reason with the source the brand names (lib/curation.js LINING,
// verbatim from content/pages__bodyscience.md; ⑤ is Dr. Tiwari's line from content/home.md). The FAQ's medical line
// sits under them verbatim (no condition claims). Desktop: a paper tile sticks on the left (top 96 px, 56 vh, the part
// at 80 % of its width) and swaps to the part of the row crossing the middle of the screen (rows 38 vh; out: y −24,
// fade 300 ms; in: y 24 → 0, 600 ms power3.out), counter 1 / 5 → 5 / 5. Phone: the five cards in a snap rail (about
// 1.1 visible, page length); as a card comes half into view, scrolled to or swiped in, its part lifts 24 px into place
// and a 3 px slate rule under the part name draws (700 ms), once. Reduced motion: every part in place, every rule
// drawn, the sticky tile hidden (each row shows its own image).
import { escapeHtml, img, liveAttrs, liveMark } from '../../lib/data.js';
import { brand, livePages } from '../../lib/brand.js';
import { LINING } from '../../lib/curation.js';
import { GEOM } from '../../lib/parts.js';
import { gsap, ScrollTrigger, mm, PHONE_MQ, WIDE_MQ, prefersReduced, playInView } from '../../lib/motion.js';

// Cut-outs carry their s / m / l exports (scripts/parts.mjs); the heel tile is a 2.3× crop, so it asks for the large file.
const SETS = { 'active-midsole-m.webp': 'active-midsole', 'active-insole-m.webp': 'active-insole', 'active-upper-m.webp': 'active-upper' };
const SIZES = { part: '(min-width: 1024px) 440px, 310px' };
const art = (r, i, { lazy = true } = {}) => {
  const set = SETS[r.img.file];
  const ss = set ? ` srcset="${['s', 'm', 'l'].map((k) => `${img(`parts/${set}-${k}.webp`)} ${GEOM.active.parts[set.split('-')[1]].files[k].width}w`).join(', ')}" sizes="${SIZES[r.img.fit] || SIZES.part}"` : '';
  return `<span class="ln__art ln__art--${r.img.fit}" data-ln-art="${i}">
      <img src="${img(`parts/${r.img.file}`)}"${ss} width="${r.img.w}" height="${r.img.h}" alt="${escapeHtml(r.alt)}" ${lazy ? 'loading="lazy" ' : ''}decoding="async">
    </span>`;
};

export function render() {
  const rows = LINING.map((r, i) => `<li class="ln__row" data-ln-row="${i}">
      <div class="ln__tile">${art(r, i)}</div>
      <div class="ln__text">
        <p class="ln__count t-eyebrow"><span class="num">${i + 1} / ${LINING.length}</span> · ${escapeHtml(r.topic)}</p>
        <h3 class="ln__part t-part">${escapeHtml(r.part)}<span class="ln__rule" data-ln-rule aria-hidden="true"></span></h3>
        <p class="ln__resp">${escapeHtml(r.response)}</p>
        <figure class="ln__why">
          <blockquote class="ln__stat"><p>${r.quote ? '“' : ''}${escapeHtml(r.reason)}${r.quote ? '”' : ''}</p></blockquote>
          <figcaption class="ln__cite">${escapeHtml(r.cite)}</figcaption>
        </figure>
      </div>
    </li>`).join('\n    ');
  return `<section class="ln section" id="lining" aria-labelledby="ln-h">
  <div class="container">
    <header class="ln__head">
      <p class="t-eyebrow"><span class="num">02</span> · The Silwer Lining</p>
      <h2 class="t-h2 ln__h" id="ln-h">Every feature, designed to keep pace with you.</h2>
    </header>
    <div class="ln__grid">
      <div class="ln__stick" aria-hidden="true">
        <div class="ln__stile">
          ${LINING.map((r, i) => `<div class="ln__slide${i ? '' : ' is-on'}" data-ln-slide="${i}">${art({ ...r, alt: '' }, i)}</div>`).join('')}
          <p class="ln__scount"><span class="num" data-ln-n>1</span><span class="num"> / ${LINING.length}</span></p>
        </div>
      </div>
      <ol class="ln__rows" role="list" aria-label="Five parts, five reasons">
    ${rows}
      </ol>
    </div>
    <p class="ln__foot">${escapeHtml(brand.medical.charAt(0).toUpperCase() + brand.medical.slice(1))} <a class="link" ${liveAttrs(livePages.bodyScience.path)} data-track="home_lining_bodyscience">Read the Body Science${liveMark()}</a></p>
  </div>
</section>`;
}

export function mount(el) {
  if (prefersReduced()) { el.classList.add('is-still'); return; }
  const rows = [...el.querySelectorAll('[data-ln-row]')];

  // Phone: each card plays its own scene once, at half visibility
  mm.add(PHONE_MQ, () => {
    const offs = rows.map((row) => playInView(row, () => gsap.timeline()
      .fromTo(row.querySelector('.ln__art'), { y: 24, opacity: 0.001 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' }, 0)
      .fromTo(row.querySelector('[data-ln-rule]'), { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: 'power3.out' }, 0.1), { threshold: 0.5 }));
    return () => offs.forEach((off) => off());
  });

  // Desktop: the sticky tile follows the row crossing the middle of the screen
  mm.add(WIDE_MQ, () => {
    const slides = [...el.querySelectorAll('[data-ln-slide]')];
    const n = el.querySelector('[data-ln-n]');
    let cur = 0;
    gsap.set(slides, { autoAlpha: 0 }); gsap.set(slides[0], { autoAlpha: 1, y: 0 });
    gsap.set(el.querySelectorAll('[data-ln-rule]'), { scaleX: 1 });
    const show = (i) => {
      if (i === cur) return;
      const out = slides[cur], inn = slides[i];
      gsap.to(out, { y: -24, autoAlpha: 0, duration: 0.3, ease: 'power2.in', overwrite: true });
      gsap.fromTo(inn, { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, ease: 'power3.out', delay: 0.12, overwrite: true });
      cur = i; n.textContent = String(i + 1);
    };
    const sts = rows.map((row, i) => ScrollTrigger.create({ trigger: row, start: 'top 50%', end: 'bottom 50%', onToggle: (s) => { if (s.isActive) show(i); } }));
    return () => sts.forEach((s) => s.kill());
  });
}
