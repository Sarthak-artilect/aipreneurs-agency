// Shopify port: n/a (Pique is not a store). Port: static HTML section / Next.js <Faq/> / Framer section.
// #10 FAQ (PAGE-PLAN §2b #10, New Leaf). Heading "Questions" (ledger #25) + eight search-style questions. Answers are
// brand.json lines where they exist, else one visible [needs client input] line; the safety question links to #7.
// FAQPage JSON-LD carries only the questions answered entirely by brand.json (no gap in them).
// Motion (phone = desktop): accordion, one open at a time, 320 ms (grid rows 0fr → 1fr). Reduced motion: instant.
// Desktop: the title sticky on the left, the questions right. Phone: the title, then the questions (rows >= 56 px).
import { escapeHtml, needsInput } from '../../lib/data.js';
import { brand, PAGE } from '../../lib/brand.js';

const p = (t) => `<p>${escapeHtml(t)}.</p>`;
// [question, answer html, plain answer for FAQPage (only when fully answered by brand.json)]
const FAQ = [
  ['Is Pique free?', `${p(brand.businessModel[0])}<p>${needsInput('free-tier limits')}</p>`],
  ['Does Pique work with Reels?', `<p>${escapeHtml(brand.steps[0].body)}</p>`, brand.steps[0].body],
  ['How is Pique different from other DM tools?', p(brand.whyItWins[0]), `${brand.whyItWins[0]}.`],
  ['Is Pique safe for my Instagram account?', `<p>${needsInput('answer')}</p><p><a class="tlink" href="#safety" data-track="link_faq_safety">${PAGE.faq.safetyLink}&nbsp;<span aria-hidden="true">↑</span></a></p>`],
  ['How long does setup take?', `${p(brand.whyItWins[1])}<p>${needsInput('setup time')}</p>`],
  ['Where do my captured leads go?', `<p>${needsInput('answer')}</p>`],
  ['When does Pique launch?', `${p(brand.status)}<p>${needsInput('launch date')}</p>`],
  ['What do founding creators get?', `<p>${needsInput('answer')}</p>`],
];
const schema = () => JSON.stringify({
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: FAQ.filter((f) => f[2]).map(([q, , a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
}).replace(/</g, '\\u003c');

export function render() {
  return `
<section class="sec fq" id="faq" data-section="faq" aria-labelledby="fq-title">
  <div class="sec__in fq__grid">
    <h2 class="sec__h fq__h" id="fq-title">${PAGE.faq.title}</h2>
    <div class="fq__list">${FAQ.map(([q, a], i) => `
      <div class="fq__item">
        <h3 class="fq__qh"><button class="fq__q" type="button" id="fq-q-${i}" aria-expanded="false" aria-controls="fq-a-${i}" data-track="faq_toggle" data-track-q="${i + 1}"><span>${escapeHtml(q)}</span><span class="fq__ic" aria-hidden="true"></span></button></h3>
        <div class="fq__a" id="fq-a-${i}" role="region" aria-labelledby="fq-q-${i}"><div class="fq__ai">${a}</div></div>
      </div>`).join('')}
    </div>
  </div>
  <script type="application/ld+json">${schema()}</script>
</section>`;
}

export function mount(el) {
  const items = [...el.querySelectorAll('.fq__item')];
  const set = (item, open) => {
    item.classList.toggle('is-open', open);
    item.querySelector('.fq__q').setAttribute('aria-expanded', String(open));
  };
  el.querySelector('.fq__list').addEventListener('click', (e) => {
    const b = e.target.closest('.fq__q');
    if (!b) return;
    const item = b.closest('.fq__item');
    const open = !item.classList.contains('is-open');
    items.forEach((it) => { if (it !== item && it.classList.contains('is-open')) set(it, false); });
    set(item, open);
  });
}
