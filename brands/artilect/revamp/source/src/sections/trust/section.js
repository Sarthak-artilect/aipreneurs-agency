// Next port: site/src/components/home/HomeTrust.tsx. Shopify port: n/a. Trust (v5 §5.10, Cream): who trusts the studio (logos), two stats, the
// delivered sentence, both client testimonials verbatim and the founder in a square frame. The long quote's first sentence
// shows and the rest sits in <details>.
import './section.css';
import { trust as T } from '../../lib/brand.js';
import { img, lqip, escapeHtml } from '../../lib/data.js';
import { arrow } from '../../lib/ui.js';

export function render() {
  const F = T.founder;
  const logos = T.clients.map((c) => (c.src
    ? `<li><img src="${img(c.src)}" alt="${escapeHtml(c.name)}" width="${c.width}" height="${c.height}" style="height:${Math.round(c.show * 0.8)}px;width:auto" loading="lazy" decoding="async"></li>`
    : `<li class="logos__mug">${escapeHtml(c.name)}</li>`)).join('');
  return `
<section class="trust" id="trust" data-world="cream" data-section="trust">
  <div class="wrap trust__in">
    <div class="trust__logos">
      <h2 class="t-h2" data-reveal>${escapeHtml(T.title)}</h2>
      <ul class="logos__row" role="list" data-reveal>${logos}</ul>
    </div>
    <div class="trust__stats" data-reveal-group>
      ${T.stats.map((s) => `<p class="stat" data-reveal><b>${escapeHtml(s.value)}</b><span>${escapeHtml(s.label)}</span></p>`).join('')}
      <p class="trust__sentence" data-reveal>${escapeHtml(T.sentence)}</p>
    </div>
    <div class="trust__quotes">
      <h2 class="visually-hidden">${escapeHtml(T.words)}</h2>
      <figure class="quote" data-reveal>
        <blockquote class="quote__short">“${escapeHtml(T.short.quote)}”</blockquote>
        <figcaption class="t-cap"><b>${escapeHtml(T.short.name)}</b>, ${escapeHtml(T.short.role)}</figcaption>
      </figure>
      <figure class="quote" data-reveal>
        <blockquote class="quote__long">
          <span class="quote__first">“${escapeHtml(T.long.first)}</span>
          <details class="quote__more"><summary>Read the full quote</summary><p>${escapeHtml(T.long.rest)}”</p></details>
        </blockquote>
        <figcaption class="t-cap"><b>${escapeHtml(T.long.name)}</b>, ${escapeHtml(T.long.role)}</figcaption>
      </figure>
    </div>
    <div class="founder">
      <div class="founder__img lq" style="background-image:${lqip(F.file)}" data-reveal><img src="${img(F.file)}" alt="${escapeHtml(F.alt)}" width="880" height="880" loading="lazy" decoding="async"></div>
      <div class="founder__text" data-reveal-group>
        <blockquote class="founder__quote" data-reveal>“${escapeHtml(F.quote)}”</blockquote>
        <p class="t-body" data-reveal>${escapeHtml(F.name)}, ${escapeHtml(F.role)}</p>
        <p data-reveal><a class="link-line" href="${F.link.href}">${escapeHtml(F.link.label)}${arrow()}</a></p>
      </div>
    </div>
  </div>
</section>`;
}
