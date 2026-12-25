// Puts back the pictures that sections.js deferLazy() held (data-defer): after the page has loaded and the browser is idle, each section's pictures
// are released when it comes within about one screen (rootMargin 100% above and below), so the first paint asks only for the hero view,
// the first favourites and the H1 font, and a rail's pictures are ready before the swipe. Also loads the hand font (Kalam) at that point.
export function releaseDeferred(root = document) {
  const imgs = [...root.querySelectorAll('img[data-defer]')];
  const put = (i) => {
    const pic = i.closest('picture');
    pic?.querySelectorAll('source[data-srcset]').forEach((s) => { s.srcset = s.dataset.srcset; s.removeAttribute('data-srcset'); });
    if (i.dataset.srcset) { i.srcset = i.dataset.srcset; i.removeAttribute('data-srcset'); }
    if (i.dataset.src) { i.src = i.dataset.src; i.removeAttribute('data-src'); }
    i.removeAttribute('data-defer');
  };
  if (!imgs.length) return;
  const go = () => {
    if (!('IntersectionObserver' in window)) { imgs.forEach(put); return; }
    const hosts = new Map();
    for (const i of imgs) { const h = i.closest('[data-s]') || i.parentElement; hosts.set(h, [...(hosts.get(h) || []), i]); }
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { (hosts.get(e.target) || []).forEach(put); io.unobserve(e.target); }
    }, { rootMargin: '100% 0px' });
    hosts.forEach((_, h) => io.observe(h));
  };
  const idle = () => (window.requestIdleCallback || ((f) => setTimeout(f, 200)))(go, { timeout: 600 });
  if (document.readyState === 'complete') idle(); else addEventListener('load', idle, { once: true });
}

/** Kalam 300 (--hand): added after load and idle, never before the first paint; the notes show in the fallback until then (font-display swap). */
export function loadHandFont() {
  if (!('FontFace' in window)) return;
  const root = document.documentElement.dataset.root || './';
  const run = () => {
    const f = new FontFace('Kalam', `url(${root}fonts/kalam-300-latin.woff2) format("woff2")`, { weight: '300', style: 'normal', display: 'swap' });
    f.load().then(() => document.fonts.add(f)).catch(() => {});
  };
  const idle = () => (window.requestIdleCallback || ((f) => setTimeout(f, 300)))(run, { timeout: 1500 });
  if (document.readyState === 'complete') idle(); else addEventListener('load', idle, { once: true });
}
