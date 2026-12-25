// Shopify port: sections/brand-band.liquid (settings: two display lines, body richtext, link). Home §5 row 9.
// Verbatim from content/pages__about-us.md: "Affordable Luxury", "It's time to Recode your glam game with Recode
// Studios !" (set as its first clause), the decade sentence and the partnerships sentence (kept here only, never
// beside a specific product, §6 banned claims), "We are proudly Indian ❤️".
// Motion (§4.8): the two lines fill once in view like the Moods fill (data-reveal="fill", not scrubbed, so the hero
// stays the only scroll moment); one pink swipe draws under "Recode" (data-reveal="draw"). Reduced motion: filled, drawn.
import './section.css';
import { brand } from '../../lib/brand.js';
import { escapeHtml, linkAttrs } from '../../lib/data.js';
import { swipeSvg } from '../../lib/swipe.js';
import { chapter } from '../../lib/chapter.js';

const fill = (html, text) => `<span class="fill" data-reveal="fill"><span class="fill__base">${html}</span><span class="fill__ink" aria-hidden="true">${text}</span></span>`;

export function render() {
  return `<section class="band section" aria-labelledby="band-h">
  ${chapter('06', 'Affordable Luxury')}
  <div class="container band__in">
    <h2 class="band__big" id="band-h">
      <span class="band__l1">${fill('Affordable Luxury.', 'Affordable Luxury.')}</span>
      <span class="band__l2">${fill(`It's time to <span class="band__recode">Recode<span class="band__swipe" data-reveal="draw" data-draw-ms="700">${swipeSvg({ color: 'var(--pink)', width: 90, line: true })}</span></span> your glam game.`, "It's time to Recode your glam game.")}</span>
    </h2>
    <div class="band__copy">
      <p class="t-lead">With a decade of experience in designing, producing, and managing cosmetic products globally, we're dedicated to delivering Universal Studio Arte quality in every product.</p>
      <p class="t-lead">${escapeHtml(brand.voice.partners)}</p>
      <p class="band__indian">${escapeHtml(brand.voice.indian)}</p>
      <a class="link" ${linkAttrs('/pages/about-us')}>About Recode Studios</a>
    </div>
  </div>
</section>`;
}
