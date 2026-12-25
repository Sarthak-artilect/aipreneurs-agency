// Port: components/product/HostHelp.tsx. Plan row `host-help` (0.35 screen, phone 184 px; motion: none): "A person on WhatsApp at any hour" in a gold
// pill, a WhatsApp button whose message names this home and the chosen dates (buy-block's mount rewrites the link as dates change), Share
// (navigator.share, copy-link fallback). Laya's sign-off is off the site until bnbme confirms it (open question in the footer; PM sign-off 2026-11-29).
import { escapeHtml, needsInput } from '../../lib/data.js';
import { toast } from '../../lib/ui.js';
import { waHref } from '../buy-block/section.js';

export function render({ pdp: p }) {
  return `<section class="pdp-help" data-section="host-help" aria-labelledby="help-h" data-title="${escapeHtml(p.title)}">
  <h2 class="pdp-help__pill" id="help-h">A person on WhatsApp at any hour</h2>
  <div class="pdp-help__b">
    <a class="btn btn--ghost pdp-help__wa" href="${waHref(p, p.dates ? p.dates.line.replace('→', 'to') : '')}" target="_blank" rel="noopener" data-track="pdp_whatsapp" data-wa-link>Message on WhatsApp</a>
    <button class="btn btn--ghost pdp-help__sh" type="button" data-share data-track="pdp_share">Share</button>
  </div>
  <p class="pdp-help__q">${needsInput('Confirm contact')}</p>
</section>`;
}

export function mount(el) {
  el.querySelector('[data-share]').addEventListener('click', async () => {
    const data = { title: el.dataset.title, url: location.href.replace(/#.*$/, '') };
    try {
      if (navigator.share) await navigator.share(data);
      else { await navigator.clipboard.writeText(data.url); toast('Link copied'); }
    } catch (e) { if (e?.name !== 'AbortError') toast('Copy the link from the address bar'); }
  });
}
