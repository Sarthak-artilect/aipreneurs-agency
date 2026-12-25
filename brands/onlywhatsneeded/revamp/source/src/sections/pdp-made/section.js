// Shopify port: sections/factory-tour.liquid (poster image + video URL settings; three credential blocks; collage
// image). Platform port: MEDIA_SLIDER "Where we make our protein".
// DESIGN-DIRECTION §5 product row 8; V2-PLAN §5 Product: a quiet strip (≤ 400 px tall on desktop) that links to the
// home chapter instead of repeating it. Title verbatim (pages.json); the partner facility's heading verbatim; the
// three credentials as tags with the verbatim lines behind a details; the Factory Tour poster (brand/video-poster-1,
// forklift crop; the 77 MB video loads only on tap) and the facility photos (brand/home-image-23, 2 x 2 grid crop; the
// GMP badge is read from the image: footnote). Every certification is the PARTNER facility's, worded exactly as
// content/pages__manufacturing-details.md (lib/brand.js made). Never the brand's own.
import { escapeHtml, linkAttrs } from '../../lib/data.js';
import { made } from '../../lib/brand.js';
import { frame, srcMark } from '../../lib/chapter.js';
import { titles } from '../../lib/pdp.js';
import { pdpHead, titleLines } from '../../lib/pdp-ui.js';
import { mount as tourMount } from '../ch-made/section.js';

// Short tags for the three credentials named in the two verbatim lines (made.lines); the 21 CFR Part 11 line is made.cfr.
const FACTS = [['WHO GMP', made.lines[0]], ['U.S. FDA registered', made.lines[1]], ['21 CFR Part 11', made.cfr]];

export function render() {
  return `
<section class="psec psec--quiet pmade" id="made" aria-labelledby="made-h">
  <div class="container pmade__grid">
    <div class="pmade__text">
      ${pdpHead('made-h', 'Partner facility', titleLines(titles.where, 16), { sub: escapeHtml(made.heading) })}
      <ul class="pmade__tags t-mono" role="list" aria-label="The partner facility's credentials">
        ${FACTS.map(([tag]) => `<li>${escapeHtml(tag)}</li>`).join('')}
      </ul>
      <div class="pmade__links t-mono">
        <details class="pmade__more">
          <summary>What these mean</summary>
          <ul class="pmade__lines" role="list">${FACTS.map(([tag, line]) => `<li><b>${escapeHtml(tag)}.</b> ${escapeHtml(line)}</li>`).join('')}</ul>
        </details>
        <a class="pmade__link link-underline" ${linkAttrs('/pages/manufacturing-details')}>Manufacturing details <span aria-hidden="true">→</span></a>
      </div>
    </div>
    <div class="tour pmade__tour" data-tour>
      <button class="tour__play pmade__play" type="button" data-tour-play aria-label="Play ${escapeHtml(made.tour)} video (loads on tap)">
        ${frame('video-poster-1-fork', [480, 670], { w: 670, h: 486, alt: '', sizes: '(max-width: 767px) 46vw, 30vw', frameCls: 'pmade__poster' })}
        <span class="tour__btn t-mono"><span class="tour__tri" aria-hidden="true"></span>Play ${escapeHtml(made.tour)}</span>
      </button>
    </div>
    <figure class="pmade__fig">
      ${frame('home-image-23-grid', [480, 828, 1343], { w: 1343, h: 947, alt: 'Four photos from the partner manufacturing facility: the founder with facility staff, lab instruments, staff in lab coats and a dosing pump on process piping', sizes: '(max-width: 767px) 46vw, 30vw', frameCls: 'pmade__img' })}
      <figcaption class="t-mono">${escapeHtml(made.badge)}${srcMark('image: brand/home-image-23.webp')}</figcaption>
    </figure>
  </div>
</section>`;
}

export function mount(el) { tourMount(el); }
