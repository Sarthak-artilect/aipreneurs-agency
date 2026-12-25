// Shared SAMPLE comment card (hero wall, chapters, audience, waitlist). `data-kw` holds the comment's lowercase words so
// a keystroke handler can match without touching text (V2 §3 INP rule: strings precomputed).
import { escapeHtml } from './data.js';
import { tickSm } from './icons.js';

/** Lowercase words of a comment, emoji and punctuation dropped. */
export const words = (text) => [...new Set(String(text).toLowerCase().replace(/[^a-z0-9\s']/g, ' ').replace(/'/g, '').split(/\s+/).filter(Boolean))];

/** Wraps every word of `text` that equals one of `marks` (case-insensitive) in a .mark span. */
export function markText(text, marks = []) {
  const set = new Set(marks.map((m) => m.toLowerCase()));
  return escapeHtml(text).replace(/[A-Za-z’']+/g, (w) => (set.has(w.toLowerCase().replace(/[’']/g, '')) ? `<span class="mark">${w}</span>` : w));
}

/** Every word of `text` in its own .mark span with `data-w` (its lowercase form), so only the matched word gets the band. */
export function markWords(text) {
  return escapeHtml(text).replace(/[A-Za-z0-9’']+/g, (w) => `<span class="mark" data-w="${w.toLowerCase().replace(/[’']/g, '')}">${w}</span>`);
}

/**
 * One comment row (New Leaf, base.css `.cmt`). `mark`: 'all' (the whole line carries the mark), 'words' (every word
 * markable, data-w) or a list of words that do. Returns an <li> unless `tag` says otherwise.
 * `ok`: the status pill shown when the row is matched (`.is-hit`), "✓ DM sent" by default (V3; was "replied" 11 px in V2).
 * `okHtml` replaces the pill (e.g. "No keyword · no DM" on a plain posted comment).
 */
export function comment([text, handle], { tag = 'li', mark = 'all', ok = true, okLabel = 'DM sent', okHtml = '', cls = '', hidden = false, extra = '' } = {}) {
  const kw = words(text);
  const initial = handle.replace(/^@/, '').charAt(0).toUpperCase();
  const pill = okHtml || (ok ? `<span class="cmt__ok">${tickSm}${escapeHtml(okLabel)}</span>` : '');
  return `<${tag} class="cmt ${cls}" data-kw="${kw.join(' ')}" data-handle="${escapeHtml(handle)}"${hidden ? ' aria-hidden="true"' : ''}${extra}><span class="cmt__av" aria-hidden="true">${initial}</span><span class="cmt__body"><span class="cmt__h">${escapeHtml(handle)}</span><span class="cmt__t">${mark === 'all' ? `<span class="mark">${escapeHtml(text)}</span>` : mark === 'words' ? markWords(text) : markText(text, mark)}</span></span>${pill}</${tag}>`;
}
