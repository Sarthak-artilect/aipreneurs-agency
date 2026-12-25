// Port: static (no Shopify theme; platform is open, missing.md M7). Would map to sections/footer.liquid.
// Matrix footer (DESIGN-DIRECTION §4.12, §5 home row 14, contact row 5). The page lifts like a curtain (CSS sticky,
// ember hairline) and the real »» AiPreneurs logo sits underneath as a field of glyphs (lib/matrix.js).
// The matrix is a real <a>: to /contact/ on home, to WhatsApp on the contact page.
// Desktop: hover flicks, click bursts then routes, cursor shows "Contact us".
// Phone: stacked source (mark 62vw over the wordmark 92vw), auto-sweep on entry, a ripple every 4 s, drag ripples,
// tap bursts then routes, and a visible "Contact us" button below. Reduced motion: one static frame.
// Facts: brand.json contact (phone/WhatsApp, email, city); legal name THEAIPRENEURS (§0); privacy and terms links are
// left out until the owner supplies real pages (missing.md S3, M5; never pointed at /contact/); GSTIN and agency socials are left out (not supplied).
import { wordmarkSvg, markSvg, wordmarkDoc, markDoc } from '../../lib/logo.js';
import { brand, cta, whatsappLink, bookAttrs, legalLine } from '../../lib/brand.js';
import { route, homeAnchor, PAGE, escapeHtml } from '../../lib/data.js';
import { prefersReduced } from '../../lib/motion.js';

const WM = 558.67 / 71.66; // wordmark aspect
const MK = 183.23 / 179.18; // mark aspect

export function render() {
  const onContact = PAGE === 'contact';
  const matrixHref = onContact ? whatsappLink(cta.prefillAudit) : route('/contact/');
  const matrixAttrs = onContact ? ' target="_blank" rel="noopener"' : '';
  const matrixLabel = onContact ? 'WhatsApp us (opens in a new tab)' : 'Contact us';
  // On /contact/ the button opens WhatsApp, so it says so (and matches the primary CTA), never a circular "Contact us".
  const btnLabel = onContact ? 'WhatsApp us' : 'Contact us';
  const waIcon = '<svg class="site-footer__wa" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5a9.5 9.5 0 0 0-8.2 14.3L2.5 21.5l4.8-1.3A9.5 9.5 0 1 0 12 2.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M8.6 7.6c.3-.6.6-.6.9-.6h.6c.2 0 .4.1.5.4l.8 1.9c.1.3 0 .5-.1.7l-.6.7c.6 1.2 1.6 2.2 2.8 2.8l.7-.6c.2-.2.4-.2.7-.1l1.9.8c.3.1.4.3.4.5v.6c0 .3 0 .6-.6.9-.6.3-1.6.6-3.6-.3-1.9-.9-3.6-2.6-4.5-4.5-.9-2-.6-3-.3-3.6z" fill="currentColor"/></svg>';
  const q = escapeHtml(whatsappLink(cta.prefillQuestion));
  return `
<footer class="site-footer" data-scheme="night">
  <a class="matrix" href="${escapeHtml(matrixHref)}"${matrixAttrs} data-cursor="${btnLabel}" aria-label="${matrixLabel}">
    <canvas class="matrix__canvas" aria-hidden="true"></canvas>
    <svg class="matrix__defs" width="0" height="0" aria-hidden="true" focusable="false"><defs>
      <pattern id="mx-glyph" width="4.6" height="5.4" patternUnits="userSpaceOnUse"><text x=".4" y="4.6" font-size="5" font-family="ui-monospace, monospace" fill="#fff">0</text></pattern>
      <pattern id="mx-glyph-2" width="9.2" height="10.8" patternUnits="userSpaceOnUse"><text x=".8" y="9.2" font-size="10" font-family="ui-monospace, monospace" fill="#fff">1</text></pattern>
    </defs></svg>
    <span class="matrix__still" aria-hidden="true">${markSvg({ cls: 'matrix__still-mark' })}${wordmarkSvg({ cls: 'matrix__still-word' })}</span>
  </a>
  <div class="site-footer__body">
    <a class="btn ${onContact ? 'btn--ember' : 'btn--ink'} site-footer__contact" href="${escapeHtml(matrixHref)}"${matrixAttrs}${onContact ? ' data-track="whatsapp_click" data-section="footer"' : ''}>${onContact ? waIcon : ''}${btnLabel}</a>
    <div class="site-footer__col">
      <h2 class="t-label">Talk to us</h2>
      <ul role="list" class="site-footer__list">
        <li><a class="link-underline" href="${q}" target="_blank" rel="noopener" data-track="whatsapp_click" data-section="footer">WhatsApp / phone: ${brand.contact.whatsapp}</a></li>
        <li><a class="link-underline" href="mailto:${brand.contact.email}" data-track="email_click" data-section="footer">${brand.contact.email}</a></li>
        <li><span>${brand.contact.city}</span></li>
      </ul>
    </div>
    <nav class="site-footer__col" aria-label="Footer">
      <h2 class="t-label">On this site</h2>
      <ul role="list" class="site-footer__list site-footer__list--nav">
        <li><a class="link-underline" href="${homeAnchor('services')}">Services</a></li>
        <li><a class="link-underline" href="${homeAnchor('process')}">Process</a></li>
        <li><a class="link-underline" href="${homeAnchor('work')}">Work</a></li>
        <li><a class="link-underline" href="${homeAnchor('faq')}">FAQ</a></li>
        <li><a class="link-underline" href="${route('/contact/')}">Contact</a></li>
      </ul>
    </nav>
    <div class="site-footer__col site-footer__col--cta">
      <a class="btn btn--ember" ${bookAttrs('footer')}>${cta.label}</a>
    </div>
  </div>
  <p class="site-footer__legal t-small">${legalLine()} · <span class="dim">Concept preview</span></p>
</footer>`;
}

/** Where the logo sources sit on the canvas (CSS px). Desktop: one wordmark. Phone: mark over wordmark. */
function layout(w, h, phone) {
  if (!phone) {
    const ww = w * 0.92, wh = ww / WM;
    return [{ doc: wordmarkDoc(), x: (w - ww) / 2, y: (h - wh) / 2, w: ww, h: wh }];
  }
  const mw = w * 0.62, mh = mw / MK; // canvas spans the full 100vw strip: mark 62vw, word 92vw
  const ww = w * 0.92, wh = ww / WM, gap = w * 0.06;
  const top = (h - (mh + gap + wh)) / 2;
  return [
    { doc: markDoc(), x: (w - mw) / 2, y: top, w: mw, h: mh },
    { doc: wordmarkDoc(), x: (w - ww) / 2, y: top + mh + gap, w: ww, h: wh },
  ];
}

export function mount(el) {
  const link = el.querySelector('.matrix');
  const app = document.getElementById('app');
  // Sentinel at the end of <main>: the footer is "revealed" once this enters the viewport.
  const sentinel = document.createElement('div');
  sentinel.className = 'curtain-sentinel';
  sentinel.setAttribute('aria-hidden', 'true');
  app?.after(sentinel);

  // Curtain: sticky only when the page is long and the footer is within two screens (switches while <main>
  // still covers the viewport bottom, so it never jumps).
  // Fallback: no curtain in reduced motion, and none at scroll 0 (a full-page capture, print or static view then shows
  // the footer in its own place, matrix frame drawn). It engages on the first scroll, while <main> still covers it.
  const root = document.getElementById('footer-root');
  if ('IntersectionObserver' in window && root && !prefersReduced()) {
    let isNear = false;
    const apply = () => {
      const long = (app?.offsetHeight || 0) > innerHeight * 1.5;
      root.classList.toggle('is-curtain', long && isNear && scrollY > 0);
    };
    const near = new IntersectionObserver(([e]) => {
      isNear = e.isIntersecting || e.boundingClientRect.top < 0;
      apply();
    }, { rootMargin: '0px 0px 200% 0px' });
    near.observe(sentinel);
    addEventListener('scroll', apply, { passive: true });
  }

  // The lazy chunk: fetched once (warm) a little earlier than it runs, retried once after 500 ms (cache-busted, the
  // failed URL is read from the error or the resource timings), then the static glyph frame (CSS pattern) stays.
  let chunk = null;
  const load = () => (chunk ||= import('../../lib/matrix.js').catch((err) => new Promise((res, rej) => setTimeout(() => {
    const m = String(err?.message || '').match(/(https?:\/\/\S+|\/\S+\.js)/);
    const url = m?.[1] || performance.getEntriesByType('resource').map((e) => e.name).find((n) => /\/matrix[-.][\w-]*\.?js/.test(n));
    const retry = url ? import(/* @vite-ignore */ `${url}${url.includes('?') ? '&' : '?'}r=1`) : import('../../lib/matrix.js');
    retry.then(res, rej);
  }, 500))));
  let started = false;
  const start = async () => {
    if (started) return; started = true;
    let mod;
    try { mod = await load(); } catch { link.classList.add('is-fallback'); return; }
    const { glyphMatrix } = mod;
    const phone = matchMedia('(max-width: 767px)').matches;
    await glyphMatrix(link, phone
      ? { layout, phone: true, cols: 64, cap: 2500, dpr: 1.5, sample: 2, observe: sentinel }
      : { layout, phone: false, cols: 160, cap: 6000, dpr: 2, sample: 3, observe: sentinel }); // 160 cols, not 120: the wordmark strokes break up at 120
    link.classList.add('is-live');
  };
  // Lazy chunk ~800 px before the curtain opens (§4.12). Reduced motion still gets the static matrix frame.
  if (!('IntersectionObserver' in window)) { start(); return; }
  // Warm the chunk 1600 px out (the module fetch is the preload), so it never races a fast scroll or a capture.
  const warm = new IntersectionObserver(([e]) => { if (e.isIntersecting) { warm.disconnect(); load().catch(() => {}); } }, { rootMargin: '0px 0px 1600px 0px' });
  warm.observe(sentinel);
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); start(); } }, { rootMargin: '0px 0px 800px 0px' });
  io.observe(sentinel);
  if (prefersReduced()) link.dataset.static = '1';
}
