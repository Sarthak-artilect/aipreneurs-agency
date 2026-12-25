// Next port: site/src/components/home/HomeProjects.tsx. Shopify port: n/a (Next.js site).
// Selected work, v6 (DIRECTION-v6 §5): stacking plates, scroll and stop. The behaviour of the AiPreneurs "cases" stack, not its
// look: each plate rides up over the last and sticks (CSS sticky); the one beneath scales back to .94 while its photo eases
// into a slow zoom. No shade, no veil: the photos stay untouched (owner gate). Five plates, the v5 projects, each a large bright
// photo with a sand caption band: the plate number in teal display figures, the client, place and sector, and a Built /
// Render label only where v5 had one. Each links where v5's item linked. Sectors and capabilities stay above; View all after.
// Desktop: scrub true. Phone (< 768, same pass): the same stack; a plate taller than the screen gets
// top = min(64 + 10i px, 100svh − h − 12 px) so it scrolls to its end before it sticks; scrub .25.
// Reduced motion / no JS: plates simply follow each other.
import './section.css';
import { projects as P } from '../../lib/brand.js';
import { img, lqip, escapeHtml } from '../../lib/data.js';
import { arrow } from '../../lib/ui.js';
import { gsap, mm, DESK_Q, PHONE_Q, ScrollTrigger, preloadNear } from '../../lib/motion.js';

const plate = (c, i) => `
    <li class="plate" style="--i:${i}">
      <a class="plate__in" href="${c.href}">
        <span class="plate__img lq" style="background-image:${lqip(`${c.file}-960.webp`)}"><img src="${img(`${c.file}-960.webp`)}" srcset="${img(`${c.file}-960.webp`)} 960w, ${img(`${c.file}-1600.webp`)} 1600w" sizes="(max-width: 767px) 92vw, 96vw" alt="${escapeHtml(c.alt)}" width="${c.w}" height="${c.h}" loading="lazy" decoding="async"></span>
        <span class="plate__band">
          <span class="plate__no" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
          <span class="plate__txt"><span class="plate__name">${escapeHtml(c.name)}</span><span class="plate__meta">${escapeHtml(c.place)} · ${escapeHtml(c.sector)}</span></span>
          ${c.tag ? `<span class="plate__tag">${escapeHtml(c.tag)}</span>` : ''}
          <span class="plate__go">${arrow()}</span>
        </span>
      </a>
    </li>`;

export function render() {
  return `
<section class="work" id="work" data-world="cream" data-section="work" aria-labelledby="work-h">
  <div class="wrap work__head">
    <h2 class="t-h2" id="work-h" data-reveal>${escapeHtml(P.title)}</h2>
    <div class="work__meta" data-reveal>
      <p class="work__sectors">${escapeHtml(P.sectors)}</p>
      <p class="t-cap work__caps">${escapeHtml(P.capabilities)}</p>
    </div>
  </div>
  <ol class="stack" role="list" aria-label="Selected projects">${P.plates.map(plate).join('')}
  </ol>
  <div class="wrap work__ctrl">
    <a class="link-line" href="${P.close.href}">${escapeHtml(P.close.label)}${arrow()}</a>
  </div>
</section>`;
}

export function mount(el) {
  preloadNear(el);
  const plates = [...el.querySelectorAll('.plate')];
  mm.add({ desk: DESK_Q, phone: PHONE_Q }, (c) => {
    const phone = c.conditions.phone;
    const fit = () => plates.forEach((p) => p.style.setProperty('--h', `${p.firstElementChild.offsetHeight}px`));
    fit();
    addEventListener('resize', fit, { passive: true });
    const sts = [];
    plates.forEach((p, i) => {
      if (i === plates.length - 1) return;
      const next = plates[i + 1];
      const stickTop = () => `top ${parseFloat(getComputedStyle(next).top) || 0}px`; // the incoming plate's sticky top
      const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: {
        trigger: next, start: 'top bottom', end: stickTop, scrub: phone ? 0.25 : true, invalidateOnRefresh: true } });
      tl.to(p.firstElementChild, { scale: 0.94 }, 0)
        .to(p.querySelector('.plate__img img'), { scale: 1.08 }, 0);
      sts.push(tl.scrollTrigger);
    });
    ScrollTrigger.refresh();
    return () => { removeEventListener('resize', fit); sts.forEach((s) => s.kill()); };
  });
}
