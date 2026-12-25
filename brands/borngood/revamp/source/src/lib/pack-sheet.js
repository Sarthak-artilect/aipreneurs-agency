// Pack sheet (DESIGN-DIRECTION §5 "Card data everywhere": the "+" opens a pack sheet when a product has more than
// one in-stock pack). Lazy chunk, fetched on the first tap of such a "+". Data: the header's JSON index (ui.readIndex),
// in-stock packs only, so no impossible option is ever offered. Each row is a [data-add] button (the global handler in
// lib/ui.js adds it and opens the bag) carrying the card's data-track name. Bottom sheet on phones, a centred panel
// from 768 px; focus trapped, Esc / scrim close; 240 ms slide (instant under reduced motion).
// Shopify port: snippets/quick-add.liquid (variant radios + the Ajax Cart API).
import { escapeHtml, formatPrice, img } from './data.js';
import { indexItem } from './ui.js';
import { addPayload } from './components/store-card.js';
import { stopScroll, startScroll, prefersReduced } from './motion.js';

let root, panel, body, opener = null;
const html = document.documentElement;

function build() {
  root = document.createElement('div');
  root.className = 'psheet';
  root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-labelledby', 'psheet-h');
  root.hidden = true;
  root.innerHTML = `<div class="psheet__scrim" data-psheet-close></div><div class="psheet__panel" tabindex="-1"><div data-psheet-body></div></div>`;
  document.body.append(root);
  panel = root.querySelector('.psheet__panel');
  body = root.querySelector('[data-psheet-body]');
  root.addEventListener('click', (e) => {
    if (e.target.closest('[data-psheet-close]')) return close();
    // The global handler (lib/ui.js) then adds and opens the bag; focus goes back to the card's "+" first, so closing
    // the bag later returns the visitor to the card, not to this hidden sheet.
    if (e.target.closest('[data-add]')) close();
  });
  root.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') return close();
    if (e.key !== 'Tab') return;
    const f = [...root.querySelectorAll('a[href], button:not([disabled])')];
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
}

function render(c, track) {
  const thumb = c.img ? `<span class="psheet__thumb${c.img.badge ? ' psheet__thumb--badge' : ''}" style="--ground:${c.img.ground || 'var(--bottle)'}"><img src="${img(c.img.file.replace(/\.webp$/, '-480.webp'))}" width="${c.img.w}" height="${c.img.h}" alt="" decoding="async"></span>` : '';
  const rows = c.packs.map((p) => `<li><button class="psheet__row" type="button" data-add="${addPayload(c, p)}"${track ? ` data-track="${escapeHtml(track)}"` : ''} aria-label="Add to bag: ${escapeHtml(`${c.title}, ${p.label}, ${formatPrice(p.price)}`)}">
    <span class="psheet__pack">${escapeHtml(p.label)}</span>
    <span class="psheet__unit">${p.perL ? `<span class="t-mono">${formatPrice(p.perL)}/L</span> <span class="computed">computed</span>` : ''}</span>
    <span class="psheet__price"><span class="t-price">${formatPrice(p.price)}</span>${p.mrp && p.mrp > p.price ? ` <span class="t-mrp">MRP <s>${formatPrice(p.mrp)}</s></span>` : ''}</span>
    <span class="psheet__plus" aria-hidden="true">+</span>
  </button></li>`).join('');
  body.innerHTML = `<div class="psheet__top">${thumb}<div><p class="psheet__kicker">Choose a pack</p><h2 class="psheet__h" id="psheet-h">${escapeHtml(c.title)}</h2></div>
    <button class="icon-btn psheet__x" type="button" data-psheet-close><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg><span class="visually-hidden">Close</span></button></div>
  <ul class="psheet__list" role="list">${rows}</ul>
  <p class="psheet__note">In-stock packs only, prices as listed. ₹ per litre is computed from the listed price.</p>`;
}

export function open(handle, { track = '', opener: from = null } = {}) {
  const c = indexItem(handle);
  if (!c?.packs?.length) return;
  if (!root) build();
  render(c, track);
  opener = from || document.activeElement;
  root.hidden = false;
  html.classList.add('dialog-open');
  dispatchEvent(new CustomEvent('dialog:change'));
  stopScroll();
  requestAnimationFrame(() => { root.classList.add('is-open'); (root.querySelector('.psheet__row') || panel).focus(); });
}

export function close() {
  if (!root || root.hidden) return;
  root.classList.remove('is-open');
  html.classList.remove('dialog-open');
  dispatchEvent(new CustomEvent('dialog:change'));
  startScroll();
  const done = () => { root.hidden = true; };
  prefersReduced() ? done() : setTimeout(done, 260);
  opener?.focus?.();
}
