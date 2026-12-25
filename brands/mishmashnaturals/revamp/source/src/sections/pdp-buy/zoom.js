// The product gallery's zoom sheet (Product 1, "tap to zoom", §4 Quiet beats: a 240 ms fade): a lazy chunk, fetched on
// the first tap of a photo, so the page's first JS stays inside the budget (fix round 1). The same photos, larger, opened
// at the tapped one; swipe, ← / → buttons and arrow keys; the counter follows. Shopify port: assets/product-zoom.js.
import { makeDialog } from '../../lib/dialog.js';
import { prefersReduced } from '../../lib/motion-core.js';

let api = null;
export function openZoom(sheet, from) {
  if (!api) {
    const track = sheet.querySelector('[data-zoom-track]');
    const out = sheet.querySelector('[data-zoom-n]');
    const items = [...track.children];
    const dlg = makeDialog(sheet, { initialFocus: '.zoom__x', closeMs: 240 });
    let at = 0, raf = 0;
    const go = (i, smooth = true) => {
      at = Math.max(0, Math.min(items.length - 1, i));
      track.scrollTo({ left: items[at].offsetLeft - track.offsetLeft, behavior: smooth && !prefersReduced() ? 'smooth' : 'auto' });
      if (out.textContent !== String(at + 1)) out.textContent = at + 1;
    };
    sheet.addEventListener('click', (e) => { const s = e.target.closest('[data-zoom-step]'); if (s) go(at + Number(s.dataset.zoomStep)); });
    track.addEventListener('scroll', () => {
      raf ||= requestAnimationFrame(() => {
        raf = 0;
        const i = Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
        if (i !== at && items[i]) { at = i; out.textContent = i + 1; }
      });
    }, { passive: true });
    sheet.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') go(at + 1); if (e.key === 'ArrowLeft') go(at - 1); });
    api = { dlg, go };
  }
  api.dlg.open(from);
  requestAnimationFrame(() => api.go(Number(from.dataset.zoom), false));
}
