// Shopify port: n/a (Pique is not a store). Port: static HTML <footer> partial / Next.js <Footer/> / Framer footer.
// #12 Footer (PAGE-PLAN §2b #12, New Leaf). Close with honest gaps: leaf + "Pique", the brand.json tagline and domain,
// © / contact as visible [needs client input], Privacy and Terms each marked [needs client input] before the tap (a
// toast says Pique hasn't supplied the page), and the "Open questions for Pique" block: every gap on the page in one
// place. No build-clock year anywhere (fix round 1 F1). No mega footer pre-launch. Desktop: one row + the block.
// Phone: stacked; the bottom keeps room for the sticky bar, which may show over the footer.
import { escapeHtml, needsInput } from '../../lib/data.js';
import { brand, COPY, PAGE, OPEN_QUESTIONS } from '../../lib/brand.js';
import { logo } from '../../lib/logo.js';

export function render() {
  const F = PAGE.footer;
  return `
<footer class="foot" data-section="footer">
  <div class="foot__in">
    <div class="foot__top">
      <div class="foot__brand">
        ${logo({ size: 24 })}
        <p class="foot__tag">${escapeHtml(brand.tagline)}</p>
        <p class="foot__dom">${escapeHtml(brand.domain)} · ${escapeHtml(brand.status)}</p>
      </div>
      <ul class="foot__links" role="list" aria-label="Legal and contact">
        <li><a class="foot__a" href="#" data-unbuilt="${F.unbuiltToast}">Privacy ${needsInput()}</a></li>
        <li><a class="foot__a" href="#" data-unbuilt="${F.unbuiltToast}">Terms ${needsInput()}</a></li>
        <li class="foot__gap">Contact: ${needsInput()}</li>
        <li class="foot__gap">© ${needsInput('company and year')}</li>
      </ul>
    </div>
    <section class="foot__open" aria-labelledby="foot-open">
      <h2 class="foot__oh" id="foot-open">${F.open}</h2>
      <ol class="foot__ol">${OPEN_QUESTIONS.map(([q, where]) => `<li><span>${escapeHtml(q)}</span><span class="foot__where">${escapeHtml(where)}</span></li>`).join('')}</ol>
    </section>
    <p class="foot__note">Concept preview. Not the live site. Sample UI, people and example flows are illustrative (portraits are AI-made). ${COPY.notInstagram}.</p>
  </div>
</footer>`;
}
