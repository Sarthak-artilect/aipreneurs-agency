// Shopify port: sections/in-our-words.liquid (richtext quote + source + founder block). Home 11 (CRO-SPEC H8).
// The brand's own sentence from its test article, verbatim, as the page's statement of how it works. No founder is named
// anywhere in source/: one visible placeholder line (open question 5). Motion: wordRise once on enter.
import { brand } from '../../lib/brand.js';
import { wordRise } from '../../lib/motion.js';
import { liveLink } from '../../lib/shell.js';

export function render() {
  return `
<section class="words section" data-section="in-our-words" aria-labelledby="words-h">
  <div class="container">
    <h2 class="t-eyebrow" id="words-h">In our words</h2>
    <blockquote class="words__q"><p data-rise>We are publishing the results because we believe customers should be able to see how we evaluate our products, including the methodology and limitations.</p></blockquote>
    <p class="words__src">${liveLink('/blogs/news/we-tested-our-nasal-strips-on-36-people-here-s-what-we-found', 'PureFlow, “We Tested Our Nasal Strips on 36 People”', 'link-underline words__a')}</p>
    <p class="words__founders">${brand.story}</p>
  </div>
</section>`;
}

export function mount(el) { wordRise(el.querySelector('[data-rise]')); }
