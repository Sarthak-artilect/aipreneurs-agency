// Shopify port: sections/closing-passage.liquid (heading lines, CTA, links), the same section as home's closing.
// Collection 7 "Next step" (DESIGN-DIRECTION §5 Collection row 7; CRO-SPEC C8): the page never ends in a dead end.
// A short passage that opens slightly (§4.2 band, small: surface .8 → 1, each word widening on wdth 62 → 125), then the
// one ask "Find yours in 5 questions" (the brand's quiz, "Fix your breathing in 5 questions",
// pages__fix-your-breathing-quiz.md; live site, marked) and two links: the Deep Sleep collection (4 products,
// source/collections.json) and The Holy Combo. The CTA never moves.
import { countOf } from '../../lib/data.js';
import { liveLink } from '../../lib/shell.js';
import { band, bandMotion } from '../chapter-band/section.js';

const tracked = (html, ev) => html.replace('<a ', `<a data-track="${ev}" `);

export function render() {
  return `
<section class="cnext" data-section="next-step" aria-labelledby="cnext-h">
  ${band({ id: 'cnext-h', words: ['Find', 'yours'], eyebrow: 'Not sure which one?', cls: 'band--next' })}
  <div class="cnext__cta container">
    ${tracked(liveLink('/pages/fix-your-breathing-quiz', 'Find yours in 5 questions', 'btn btn--solid cnext__btn'), 'collection_next_quiz')}
    <ul class="cnext__links" role="list">
      <li>${tracked(liveLink('/collections/deep-sleep-collection', `Deep Sleep · ${countOf('deep-sleep-collection')} products`, 'link-arrow'), 'collection_next_deepsleep')}</li>
      <li>${tracked(liveLink('/collections/the-holy-combo', 'The Holy Combo', 'link-arrow'), 'collection_next_combo')}</li>
    </ul>
  </div>
</section>`;
}

export function mount(el) { bandMotion(el, { from: 0.8 }); }
