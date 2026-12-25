// Signboard (DESIGN-DIRECTION §4.3): a full-width board in a chapter tint, its word lettered in the tint's ink in the
// kinetic Anek cut. Home chapter heads (KITCHEN haldi, KARIGARS neel, ART FORMS mitti, GIFTS patta), the collection's
// "Spice Boxes" header board and its "Next lane" boards. The word is the section heading (h2 by default), uppercase in
// CSS so screen readers read normal case. Motion: lib/motion.js axisScrub(el.querySelector('.board__word'), …).
// The board's size is fixed (contain: layout paint) so a width step relayouts one line only. Shopify port: snippets/signboard.liquid.
import { escapeHtml } from '../data.js';

export const TINTS = ['haldi', 'mitti', 'neel', 'patta'];

/** @param {{ word: string, tint?: 'haldi'|'mitti'|'neel'|'patta', tag?: string, id?: string, cls?: string, after?: string }} o */
export function signboard({ word, tint = 'haldi', tag = 'h2', id = '', cls = '', after = '' }) {
  return `<div class="board board--${tint}${cls ? ` ${cls}` : ''}" data-board>
  <${tag} class="board__word t-board"${id ? ` id="${escapeHtml(id)}"` : ''}><span class="board__text">${escapeHtml(word)}</span></${tag}>${after}
</div>`;
}
