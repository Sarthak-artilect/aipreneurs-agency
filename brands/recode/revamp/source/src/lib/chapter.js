// Chapter mark for the home sections (R4 chaptered worlds): a 1 px rule and a small label "04 · BESTSELLERS",
// so the page reads as chapters, not gaps. Decorative (the section's h2 names it), aria-hidden.
// Shopify port: snippets/chapter.liquid (section settings: number, label).
import { escapeHtml } from './data.js';

export const chapter = (n, label) =>
  `<div class="container chapter" aria-hidden="true"><p class="chapter__l t-label"><span class="chapter__n">${escapeHtml(n)}</span> · ${escapeHtml(label)}</p></div>`;
