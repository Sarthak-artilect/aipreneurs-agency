// Shopify port: sections/founder-band.liquid (settings: portrait image, name, text, two links; block: co-founder).
// Home §5 row 9 (owner decision 2: founder band yes, verbatim text + photo slot). All text verbatim from
// source/content/pages__our-founders.md ("OUR FOUNDERS": Kusha Kapila and Vimarsh Razdan). Written in the third
// person, so it is shown as the page's text, not as a quote. Portrait: source/assets/web/brand/home-image-8.webp,
// identified by live-site filename Kusha_JPG.jpg (source/assets/manifest.json), confirm with client. It is 330x440,
// so it is shown as a compact 4:5 byline portrait beside the name. >=900 px: intro (byline + lead) | body copy.
import { brand } from '../../lib/brand.js';
import { linkAttrs, escapeHtml, imgTag, lqipStyle } from '../../lib/data.js';

export function render() {
  const f = brand.founder;
  const v = brand.cofounder;
  return `
<section class="founder section" aria-labelledby="founder-title" data-scheme="evening">
  <div class="founder__inner container" data-reveal-group="100">
    <div class="founder__intro">
      <div class="founder__byline" data-reveal>
        <div class="founder__portrait"${lqipStyle(f.photo.file)}>
          ${imgTag(f.photo, { alt: f.photo.alt })}
        </div>
        <div class="founder__who">
          <p class="t-eyebrow">Our founders</p>
          <h2 class="t-h2" id="founder-title">${escapeHtml(f.name)}</h2>
        </div>
      </div>
      <p class="t-quote t-quote--md founder__lead" data-reveal>${escapeHtml(f.quote)}</p>
    </div>
    <div class="founder__copy">
      <p class="t-body" data-reveal>${escapeHtml(f.background)} ${escapeHtml(f.vision)}</p>
      <div class="founder__co" data-reveal>
        <h3 class="founder__co-name">${escapeHtml(v.name)}</h3>
        <p class="t-body">${escapeHtml(v.intro)}</p>
      </div>
      <p class="founder__links" data-reveal>
        <a class="btn btn--solid" ${linkAttrs(f.picks)}>Kusha’s Top Picks</a>
        <a class="btn btn--ghost" ${linkAttrs(f.live)}>Our founders</a>
      </p>
    </div>
  </div>
</section>`;
}
