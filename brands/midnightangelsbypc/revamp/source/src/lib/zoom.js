// Full-screen photo view for the product gallery (CRO P2 "gallery with zoom"). Lazy chunk: imported on the first tap of a
// gallery photo. A bright sheet (never dark: "premium means bright") with every photo at full size (928 w) in one
// vertical scroll, opened at the tapped photo; pinch zoom is the phone's own. Esc / close returns focus to the photo.
// Shopify port: assets/zoom.js + the media modal in sections/main-product.liquid.
import { escapeHtml } from './data.js';
import { GALLERY, zoomSrc, card } from './pdp.js';
import { makeDialog, closeIcon } from './dialog.js';

let root, dlg, list;
function build() {
  const c = card();
  root = document.createElement('div');
  root.className = 'zoom';
  root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-label', `${c.name} photos`);
  root.hidden = true;
  root.innerHTML = `
<div class="zoom__panel">
  <div class="zoom__top"><p class="zoom__h">${escapeHtml(c.name)} · <span class="t-num">${GALLERY.length}</span> photos</p>
    <button class="icon-btn zoom__x" type="button" data-dialog-close>${closeIcon}<span class="visually-hidden">Close photos</span></button></div>
  <ol class="zoom__list" role="list">${GALLERY.map((n, i) => `<li class="zoom__i" data-i="${i}"><img src="${zoomSrc(n)}" width="928" height="1152" alt="${escapeHtml(`${c.img.alt}, view ${i + 1} of ${GALLERY.length}`)}" loading="lazy" decoding="async"></li>`).join('')}</ol>
</div>`;
  document.body.append(root);
  list = root.querySelector('.zoom__list');
  dlg = makeDialog(root, { initialFocus: '[data-dialog-close]', closeMs: 240 });
}

export function open(i = 0, opener) {
  if (!root) build();
  dlg.open(opener);
  const target = list.children[i];
  target?.querySelector('img')?.setAttribute('loading', 'eager');
  requestAnimationFrame(() => { list.scrollTop = target ? target.offsetTop - 8 : 0; });
}
