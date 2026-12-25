// Platform port: MEDIA_SLIDER + BANNER (same widgets, poster-first video). Shopify-style: sections/factory-tour.liquid.
// Chapter 05 Made (DESIGN-DIRECTION §5 home row 9). H2 = content/home.md "Others hide the process. We build trust by
// showing everything." The Factory Tour is the brand's own video: poster only (brand/video-poster-1.webp; V2: the forklift crop, left 62 %, without the baked "Factory Tour" lettering, which is live text on the play button), and the
// file loads only when tapped (preload="none"). The certifications belong to the PARTNER facility and are worded exactly
// as content/pages__manufacturing-details.md; the collage is brand/home-image-23.webp cropped to its 2 x 2 photo grid (V2, scripts/cutouts-v2.mjs); the GMP badge line is live text.
import { made } from '../../lib/brand.js';
import { escapeHtml, linkAttrs } from '../../lib/data.js';
import { chapterHead, frame, srcNote, srcMark } from '../../lib/chapter.js';

export function render() {
  return `
<section class="chap chmade" id="ch-05" aria-labelledby="ch-05-h">
  <div class="container">
    ${chapterHead(4, ['Others hide', 'the process.'], { sub: 'We build trust by showing everything.' })}
    <p class="chmade__hide t-mono">${escapeHtml(made.nothingToHide.text)}${srcMark(`${made.nothingToHide.source}, the line about where it is made`)}</p>
    ${srcNote(`${made.nothingToHide.source}, the line about where it is made`)}
    <div class="chmade__grid">
      <div class="chmade__media">
        <div class="tour" data-tour>
          <button class="tour__play" type="button" data-tour-play data-track="home_tour_play">
            ${frame('video-poster-1-fork', [480, 670], { w: 670, h: 486, alt: '', sizes: '(max-width: 767px) 92vw, 46vw', frameCls: 'tour__poster' })}
            <span class="tour__btn t-mono"><span class="tour__tri" aria-hidden="true"></span>Watch Full Video<span class="visually-hidden"> (${escapeHtml(made.tour)})</span></span>
          </button>
          <p class="tour__note t-mono">Video loads only when you tap play.</p>
        </div>
        ${frame('home-image-23-grid', [480, 828, 1343], { w: 1343, h: 947, alt: 'Four photos from the partner manufacturing facility: the founder with facility staff, lab instruments, staff in lab coats and a dosing pump on process piping', sizes: '(max-width: 767px) 92vw, 46vw', frameCls: 'chmade__img' })}
      </div>
      <div class="chmade__facts">
        <p class="chmade__badge t-mono">${escapeHtml(made.badge)}${srcMark('image: brand/home-image-23.webp')}</p>
        ${srcNote('image: brand/home-image-23.webp')}
        <h3 class="chmade__h t-display">${escapeHtml(made.heading)}</h3>
        ${made.lines.map((l) => `<p class="chmade__line">${escapeHtml(l)}</p>`).join('')}
        <ul class="chmade__list t-mono" role="list">${made.facts.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}</ul>
        <div class="btn-row"><a class="btn btn--ghost" ${linkAttrs('/pages/manufacturing-details')}>Manufacturing details</a></div>
      </div>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  const btn = el.querySelector('[data-tour-play]');
  btn?.addEventListener('click', () => {
    const v = document.createElement('video');
    Object.assign(v, { src: made.video, controls: true, playsInline: true, preload: 'auto', poster: btn.querySelector('img')?.currentSrc || '' });
    v.className = 'tour__video';
    v.setAttribute('aria-label', made.tour);
    btn.replaceWith(v);
    v.play().catch(() => {});
    v.focus();
  });
}
