// Gallery zoom (CRO-SPEC P2 "Gallery with zoom"). Lazy chunk: imported on the first tap of a gallery tile.
// Shopify port: snippets/product-media-modal.liquid. A full-screen sheet on the tile's own backdrop with the full-size
// file, previous / next (44 px) and close; pinch-zoom is the browser's own. Focus trap, Esc and scroll lock come from
// lib/dialog.js. Opens with the shell's sheet transition (CSS); reduced motion: instant.
import { escapeHtml, img } from '../../lib/data.js';
import { makeDialog, closeIcon } from '../../lib/dialog.js';

let root, dlg, fig, count, list = [], at = 0;

function build() {
  root = document.createElement('div');
  root.className = 'zoom';
  root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-label', 'Product photos');
  root.hidden = true;
  root.innerHTML = `
<div class="zoom__panel">
  <span class="seam" aria-hidden="true"></span>
  <div class="zoom__top">
    <p class="zoom__n t-readout" data-zoom-n aria-live="polite"></p>
    <button class="icon-btn" type="button" data-dialog-close>${closeIcon}<span class="visually-hidden">Close photos</span></button>
  </div>
  <figure class="zoom__fig" data-zoom-fig></figure>
  <div class="zoom__nav">
    <button class="rail-nav__btn" type="button" data-zoom-step="-1" aria-label="Previous photo"><span aria-hidden="true">←</span></button>
    <button class="rail-nav__btn" type="button" data-zoom-step="1" aria-label="Next photo"><span aria-hidden="true">→</span></button>
  </div>
</div>`;
  document.body.append(root);
  fig = root.querySelector('[data-zoom-fig]');
  count = root.querySelector('[data-zoom-n]');
  dlg = makeDialog(root, { initialFocus: '[data-dialog-close]' });
  root.addEventListener('click', (e) => { const b = e.target.closest('[data-zoom-step]'); if (b) show(at + Number(b.dataset.zoomStep)); });
  root.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') show(at + 1); if (e.key === 'ArrowLeft') show(at - 1); });
}

function show(i) {
  at = (i + list.length) % list.length;
  const t = list[at];
  root.dataset.surface = t.surface;
  fig.innerHTML = `<img src="${img(`${t.stem}.webp`)}" width="${t.w}" height="${t.h}" alt="${escapeHtml(t.alt)}" decoding="async"><figcaption class="zoom__cap">${escapeHtml(t.alt)}</figcaption>`;
  count.textContent = `${at + 1} / ${list.length}`;
  root.querySelector('.zoom__nav').hidden = list.length < 2;
}

export function open(tiles, i = 0, opener) {
  if (!root) build();
  list = tiles;
  show(i);
  dlg.open(opener);
}
