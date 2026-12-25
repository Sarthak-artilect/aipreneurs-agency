// Who it is from, for whom, how fresh. `identity` is the owner's to supply (OD-12): unset, it renders nothing and the
// wordmark stands alone. These values must never be invented or lifted from project data.
import { esc, stamp, istDay } from './shared.js';

// site.json may add: "identity": { "name", "title", "photo": "data:image/...", "contact": { "label", "href" } }
function renderIdentity(identity) {
  if (!identity) return '';
  const { name, title, photo } = identity;
  // A photo file would fail the expected-files check and a remote one would be a third-party request.
  if (photo && !/^data:image\/(jpeg|png|webp|svg\+xml)[;,]/.test(photo)) throw new Error('identity.photo must be an inlined data:image URI');
  const parts = [
    photo ? `<img class="id-photo" src="${esc(photo)}" alt="${esc(name || '')}" width="44" height="44">` : '',
    name || title ? `<p class="id-who">${name ? `<b>${esc(name)}</b>` : ''}${title ? `<span>${esc(title)}</span>` : ''}</p>` : '',
  ].join('');
  return parts ? `<div class="identity">${parts}</div>` : '';
}

export function renderMasthead(site, viewer, activity, identity) {
  const { updatedAt } = activity;
  return `<header class="mast" data-updated="${esc(updatedAt)}" data-built="${esc(istDay(updatedAt))}">
<p class="mast-top"><span class="mark">${esc(site.name).replace('.', '<span class="dot">.</span>')}</span><time class="stamp" datetime="${esc(updatedAt)}">Updated ${esc(stamp(updatedAt))} IST</time></p>
<div class="mast-for"><h1>Sarthak's work update for ${esc(viewer.name)}</h1><span class="age"></span></div>
${renderIdentity(identity)}</header>`;
}

export const MASTHEAD_CSS = `.mast{padding:12px 0 8px}
.mast-top{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:0 12px}
.mark{font:700 17px/1.3 var(--display);letter-spacing:-.03em}
.dot{margin:0 -.2em 0 -.1em}
.stamp,.age{font:12px/1.3 var(--mono);color:var(--ink-2);white-space:nowrap}
.mast-for{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px;align-items:baseline;margin-top:2px}
.mast-for h1{font:400 15px/1.35 var(--body);color:var(--ink-2)}
.age{min-width:12ch;text-align:right}
.identity{display:flex;align-items:center;gap:10px;margin-top:6px}
.id-photo{display:block;width:44px;height:44px;object-fit:cover}
.id-who{display:grid;font-size:15px;line-height:1.25}.id-who b{font-weight:600}.id-who span{color:var(--ink-2)}`;
