// Shopify port: sections/our-story.liquid (two text settings, a founders line, two links).
// Home #11 (DESIGN-DIRECTION §5; CRO-SPEC H8): Our story, in the brand's own words only (home.md):
//   "Founded in 2012, with a vision to promote crafts globally & help small artisans earn a living."
//   "Our vision is to create a global brand from India which is synonymous with craft."
//   The vision is the company's (the About page gives it under "Our Vision", unsigned), so it carries no names. The
//   co-founders sit in their own "Our team" line, as the About page lists them ("ExclusiveLane- OUR TEAM … KAUSHAL
//   Co-Founder … DHRUV Co-Founder", pages__about-us.md); no "started by" claim (the source does not make one), no
//   photos (none in source). No artisan count and no years figure (the site contradicts itself on both).
//   Links: Artisan Stories, About us. The ask beside it: "Shop the Best-Sellers".
// Motion: the first line rises word by word, once (lib/motion.js wordRise); the rest fades up.
import { escapeHtml, linkAttrs, collectionPath } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';
import { moreLink } from '../../lib/components/more-link.js';
import { wordRise } from '../../lib/motion.js';

export function render() {
  return `<section class="st section" data-section="story" aria-labelledby="st-h">
  <div class="container st__in">
    <div class="st__main">
      <h2 class="t-eyebrow st__eyebrow" id="st-h">Our story</h2>
      <p class="st__line" data-story-line>${escapeHtml(brand.founded)}</p>
    </div>
    <div class="st__side" data-reveal>
      <span class="lane-line st__rule" aria-hidden="true"></span>
      <p class="t-eyebrow">Our vision</p>
      <p class="t-lead">${escapeHtml(brand.vision)}</p>
      <div class="st__acts">
        <a class="btn btn--ghost" ${linkAttrs(collectionPath('best-sellers'))} data-track="home_story_shop">Shop the Best-Sellers</a>
        ${moreLink({ live: '/pages/artisan-stories', label: 'Artisan Stories' })}
      </div>
      <div class="st__team">
        <p class="t-eyebrow">Our team</p>
        <p class="st__who">${brand.founders.map((n) => `${escapeHtml(n)}, Co-Founder`).join(' · ')}</p>
        ${moreLink({ live: '/pages/about-us', label: 'About us' })}
      </div>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  const line = el.querySelector('[data-story-line]');
  if (line) wordRise(line, { stagger: 0.04, duration: 0.9 });
}
