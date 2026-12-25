// Your turn, in the owner's V13.5.1 words: kicker, heading, lead, the action, the hero's price line word for word, and
// the founder's byline. The FAQ states that virality is not guaranteed.
import './section.css';
import { fromLine, launch, CTA } from '../../lib/samples.js';
import { ROOT } from '../../lib/data.js';
const f = launch.founder;
export const name = 'closing';
export const render = () => `
<section class="cl" data-ground="stage" aria-labelledby="cl-title">
  <div class="glow" aria-hidden="true"></div>
  <div class="container cl__in">
    <p class="eyebrow cl__eyebrow">Discover. Understand. Adapt.</p>
    <h2 class="h2 cl__h" id="cl-title">Your next viral video <b>starts here.</b></h2>
    <p class="lead cl__lead">Find what works. Understand the patterns. Create something that’s yours.</p>
    <div class="cl__act">
      <button class="btn btn--solid cl__btn" type="button" data-signup data-solid data-track="cta_closing">${CTA}</button>
      <p class="cl__note">${fromLine}</p>
    </div>
    <p class="cl__by"><img src="${ROOT}img/founder/rohit-portrait-s.webp" width="32" height="32" alt="" loading="lazy">${f.name} · ${f.role} · ${f.handle}</p>
  </div>
</section>`;
