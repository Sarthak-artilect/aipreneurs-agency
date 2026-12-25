// Shopify port: none (Port: static). Would be snippets/sticky-cta.liquid in layout/theme.liquid.
// Sticky CTA + chapter meter (DESIGN-DIRECTION §5 home row 15, "Fixed extras", §4.16 supporting motion).
// Chapter meter: the real mark (lib/logo.js), one chevron fills per chapter (» Today = statement, »» Next = pillars,
// process, reel, »»» Ahead = cases onwards), clip-path .6 s. Desktop: bottom left, meter only (the header carries the
// CTA). Phone (< 768 px): a bottom bar with "Book a free audit" + the meter, slides in once the hero runway ends (240 ms)
// and steps aside while another primary CTA is on screen or the footer is open. Reduced motion: no slide.
import './section.css';
import { markSvg } from '../../lib/logo.js';
import { cta, bookAttrs } from '../../lib/brand.js';
import { ScrollTrigger } from '../../lib/motion.js';

const NAMES = ['Today', 'Next', 'Ahead'];

export function render() {
  return `
<aside class="sticky" data-section="sticky-cta" data-chapter="0" aria-label="Book a free audit">
  <div class="sticky__meter" aria-hidden="true">
    <span class="sticky__mark">${markSvg({ cls: 'sticky__svg sticky__svg--ghost' })}${markSvg({ cls: 'sticky__svg sticky__svg--fill' })}</span>
    <span class="sticky__name"></span>
  </div>
  <a class="btn btn--ember sticky__cta" ${bookAttrs('sticky')}>${cta.label}</a>
</aside>`;
}

export function mount(el) {
  const name = el.querySelector('.sticky__name');
  const app = document.getElementById('app');
  const set = (n) => { el.dataset.chapter = String(n); name.textContent = n ? NAMES[n - 1] : ''; };
  // Chapters: the first section of each chapter starts it; everything after it stays in it.
  const starts = [1, 2, 3].map((n) => app.querySelector(`[data-chapter="${n}"]`));
  starts.forEach((s, i) => s && ScrollTrigger.create({
    trigger: s, start: 'top 60%', end: () => `+=${document.documentElement.scrollHeight}`,
    onToggle: (self) => set(self.isActive ? i + 1 : i),
  }));

  // Phone bar: in once the hero runway has ended (one ember CTA per view: the hero carries its own until then);
  // aside while another primary CTA or the footer is on screen. Pages without a hero runway: from the first scroll.
  const seen = new Set();
  const runway = document.querySelector('.hero__runway');
  let past = !runway;
  const update = () => el.classList.toggle('is-on', past && scrollY > 24 && seen.size === 0);
  if (runway) ScrollTrigger.create({ trigger: runway, start: 'bottom bottom', end: 'max', onToggle: (self) => { past = self.isActive; update(); } });
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      update();
    }, { threshold: 0.01 });
    document.querySelectorAll('[data-cta-primary], .site-footer__body').forEach((n) => io.observe(n));
  }
  addEventListener('scroll', update, { passive: true });
  update();
}
