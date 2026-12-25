// Shopify port: sections/chapter-name.liquid (settings: chapter number, word, heading, copy; blocks: pouch products,
// the gift wrap add-on, the photo; the founder block from sections/founder-note.liquid).
// Home 8 + 9 · 04 Their name, then Mishka (DESIGN-DIRECTION §5 Home rows 8–9) · CRO H7, H8.
// Verbatim: H2 "Keep your little one's happiness inside." (the pouch photo's own caption), "A pouch as unique as your
// little one!" and "Whether it's for school, travel, or gifting, this pouch keeps their favourites safe while adding a
// magical, personal touch to every moment." (products__personalized-pouch.md); "Perfect for: Birthdays, return favors, or
// fun weekend play with mom!" (product pages); the name note "*Our team will call you for name confirmation".
// The offers that exist: the Kids Makeup Set with Personalised Pouch (₹2,499: computed ₹48 less than the 5-piece kit +
// the pouch bought separately, ₹1,998 + ₹549), the Personalized Pouch (₹549), Sunshine Glow Makeup with Pouch (₹1,999)
// as the one card component; "Add Gift Wrap" (₹50) as an add-on. ("Sparkle beauty trio with Pouch" is not in the
// curated catalogue, shop-all, so it is not offered here.) The real boy with his "GAURISH" pouch: a pride frame.
// The name field prints on this chapter's pouch as it is typed (§4.2: the new letter puffs; deleted letters vanish) and
// in every other pouch on the page and in the bag (lib/name.js); home_name_typed fires once, never with the name.
// Founder (row 9): "The “Mish” in Mishmash is Mishka." (pages__about-us.md, wordRise once), Kanika's story (content/home.md,
// stopped before its "aged 3+" line so the home page keeps one age range), "Mama & Kids approved, always.", the funding
// fact linked to the brand's own article (↗). Founder photo: client.
// Layout: phones — the pouch beside the field in one short panel, "Perfect for" + the photo, then the offers rail;
// desktop — the panel on the left; the offers, then "Perfect for" + the photo, on the right (round 2).
// Motion: §4.3 Puff type on "Their name"; reveals; §4.2 on input.
import { img, info, escapeHtml, keep, formatPrice, addPayload, liveAttrs, liveMark, needsInput, POUCH_SET, NR, POUCH } from '../../lib/data.js';
import { brand } from '../../lib/brand.js';
import { card } from '../../lib/card.js';
import { pouchHtml, printName } from '../../lib/pouch.js';
import { subscribe, bindNameField } from '../../lib/name.js';
import { chapterHead, mountChapter } from '../../lib/chapter.js';
import { gsap, drawOn, wordRise, puffLetters, prefersReduced, whenNear } from '../../lib/motion.js';

const ARTICLE = '/blogs/behind-the-brand/raipur-based-mishmash-naturals-raises-2-4-cr-pre-seed-from-inflection-point-ventures-iit-delhi-angel-investors-to-redefine-kids-beauty-and-self-care';
const STORY = 'Hi, I’m Kanika, founder of Mishmash Naturals. Like most kids, my daughter loved copying everything I did, including makeup. But after she had an allergic reaction to adult products, I knew kids needed something safer.';

export function render() {
  const set = info(POUCH_SET), kit = info(NR), pouch = info(POUCH), wrap = info('gift-wrap-option');
  const less = kit.price + pouch.price - set.price; // 1998 + 549 − 2499 = 48
  return `<section class="nm section" data-section="name" data-chapter="name" aria-labelledby="nm-h">
  <div class="container">
    ${chapterHead({ n: '04', word: 'Their name', title: 'Keep your little one\'s happiness inside.', sub: 'A pouch as unique as your little one!', id: 'nm-h', cls: 'ch--wrap' })}
    <div class="nm__grid">
      <div class="nm__left">
        <div class="nm__stage" data-reveal>
          ${pouchHtml({ sizes: '(min-width: 1024px) 440px, 150px', cls: 'nm__pouch', attrs: 'data-nm-pouch' })}
          <label class="nm__label" for="nm-name">Type their name to see it on the pouch</label>
          <input class="nm__in" id="nm-name" type="text" name="child-name-04" inputmode="text" enterkeyhint="done" placeholder="e.g. Gaurish" aria-describedby="nm-note" data-nm-name>
          <p class="nm__note" id="nm-note">Letters, spaces and hyphens, up to 12 letters in this preview. ${escapeHtml(brand.nameNote)}</p>
          <p class="nm__copy">${escapeHtml('Whether it\'s for school, travel, or gifting, this pouch keeps their favourites safe while adding a magical, personal touch to every moment.')}</p>
        </div>
        <div class="nm__pf">
          <p class="nm__for">Perfect for: Birthdays, return favors, or fun weekend play with mom!</p>
          <figure class="nm__photo" data-reveal>
            <img src="${img('home/gaurish-pouch-400.webp')}" srcset="${img('home/gaurish-pouch-400.webp')} 400w, ${img('home/gaurish-pouch-640.webp')} 640w" sizes="(min-width: 1024px) 220px, 128px" width="400" height="500" alt="A boy smiling as he holds up his Personalized Pouch printed with his name, GAURISH" loading="lazy" decoding="async">
            <figcaption><span class="nm__cap-l">A real pouch, printed “GAURISH” (brand photo)</span><span class="nm__cap-s">Brand photo</span></figcaption>
          </figure>
        </div>
      </div>
      <div class="nm__offers">
        <div class="nm__cards">
          ${card(POUCH_SET, { track: 'home_name', h: 'h3', sizes: '(min-width: 1024px) 260px, 74vw' })}
          ${card(POUCH, { track: 'home_name', h: 'h3', sizes: '(min-width: 1024px) 260px, 74vw' })}
          ${card('sunshine-glow-makeup-with-pouch', { track: 'home_name', h: 'h3', sizes: '(min-width: 1024px) 260px, 74vw' })}
        </div>
        <p class="nm__less"><strong>${escapeHtml(set.name)}</strong>: <span class="num">${formatPrice(less)}</span> less than the 5-piece kit and the pouch bought separately (<span class="num">${formatPrice(kit.price)}</span> + <span class="num">${formatPrice(pouch.price)}</span>).</p>
        <div class="nm__wrap">
          <img src="${img('cards/gift-wrap-option-1-400.webp')}" width="400" height="400" alt="" loading="lazy" decoding="async">
          <p><strong>${escapeHtml(wrap.name)}</strong> <span class="num">${formatPrice(wrap.price)}</span> <s class="t-strike"><span class="visually-hidden">was </span>${formatPrice(wrap.compare)}</s></p>
          <button class="btn btn--ghost btn--sm" type="button" data-add="${addPayload({ ...wrap, inside: 'Gift wrap', img: 'cards/gift-wrap-option-1' })}" data-track="home_giftwrap_add">Add · <span class="num">${formatPrice(wrap.price)}</span></button>
        </div>
      </div>
    </div>

    <div class="mishka">
      <div class="mishka__photo">
        <span class="mishka__ini" aria-hidden="true">K</span>
        ${needsInput('founder photo')}
      </div>
      <div class="mishka__txt">
        <h3 class="t-h2 mishka__h" id="mishka-h" data-mishka-h>The “Mish” in Mishmash is Mishka.</h3>
        <blockquote class="mishka__story"><p>${escapeHtml(STORY)}</p></blockquote>
        <p class="mishka__sig">Mama &amp; Kids approved, always.</p>
        <p class="mishka__fund">Backed by Inflection Point Ventures and IIT Delhi Angels Network (<span class="num">₹2.4</span> Cr pre-seed, 20 Sep 2025).</p>
        <a class="link link--block mishka__link" ${liveAttrs(ARTICLE)} data-track="home_founder_article">Read the article${liveMark()}</a>
      </div>
    </div>
  </div>
</section>`;
}

export function mount(el) {
  whenNear(el, () => { mountChapter(el, { gsap, drawOn, prefersReduced }); wordRise(el.querySelector('[data-mishka-h]')); });
  const nameEl = el.querySelector('[data-nm-pouch] [data-pouch-name]');
  const input = el.querySelector('[data-nm-name]');
  bindNameField(input, { event: 'home_name_typed' });
  subscribe((n) => printName(nameEl, n, { puff: prefersReduced() ? null : (e, o) => puffLetters(e, o) }));
}
