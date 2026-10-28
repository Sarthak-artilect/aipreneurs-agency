// Port: static HTML partial; on Shopify, sections/team.liquid (blocks: photo, name, exact credential line).
// Default target: static HTML on Vercel (BRIEF A8 still open).
// Team (DD §5 row 8, COPY.md Home row 8), Paper scheme. The people at the marigold node: each tile carries a small
// marigold ring that draws once. Photos are real-only (S2): monogram tiles + visible placeholders until supplied;
// faces are never generated. Credential lines exact (C10, C11); Sarthak's surname/role are
// placeholders (C29); who joins the call = Rohit Khatri (C25, BRIEF S2). CTA repeat after the proof (cta_primary_click, section team).
import { brand, primaryCta } from '../../lib/brand.js';
import { needsInput } from '../../lib/data.js';
import { ctaAttrs } from '../../lib/track.js';
import { planLine } from '../../lib/plan-line.js';

export function render() {
  const { rohit, team } = brand.credentials;
  const tile = (mono, name, line) => `<li class="person" data-reveal>
        <div class="person__photo">
          <span class="person__mono" aria-hidden="true">${mono}</span>
          <svg class="person__ring" viewBox="0 0 40 40" aria-hidden="true" focusable="false"><circle cx="20" cy="20" r="18" pathLength="1"/></svg>
          <span class="person__ph">${needsInput('photo')}</span>
        </div>
        <h3 class="person__name">${name}</h3>
        <p class="person__line">${line}</p>
      </li>`;
  return `<section class="team" id="team" data-scheme="paper" data-section="team" aria-labelledby="team-title">
  ${planLine()}
  <div class="container">
    <header class="team__head" data-reveal>
      <h2 class="t-h2" id="team-title">Who’s behind The AiPreneurs</h2>
      <p class="t-lead team__sub">${brand.story}</p>
    </header>
    <ul class="team__grid" role="list" data-reveal-group="90">
      ${tile('RK', rohit.person, rohit.line)}
      ${tile('S', `Sarthak ${needsInput('surname, role')}`, team.line)}
    </ul>
    <p class="team__call" data-reveal>On your call: ${rohit.person}</p>
    <div class="team__cta" data-reveal>
      <a class="btn btn--cta btn--lg btn--block" ${ctaAttrs('team', { primary: true })}>${primaryCta.label}</a>
      <p class="cta-micro" data-picks-micro>${primaryCta.micro}</p>
    </div>
  </div>
</section>`;
}
