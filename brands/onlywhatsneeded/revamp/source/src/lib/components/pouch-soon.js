// Neutral pouch tile for a pack with no photo of its own (W2 fact fix): the 26g Whey Protein Concentrate 1 kg
// Unflavoured (without lecithin) has no pack shot in source/; the only unflavoured shot (brand/home-image-13) is the
// with-lecithin pack ("Contains up to 0.7% soy lecithin" on the pouch), so it is never shown for this product.
// A plain stand-up-pouch outline in the pack's pastel, no label print, no text that names a pack. The client is asked
// for the photo in the footer list (lib/brand.js clientNeeds). Shopify port: snippets/pouch-placeholder.liquid.

/** Width / height of the outline (the pouch-only cut-outs are 240 x 259). */
export const SOON_AR = 240 / 259;

/** The outline as inline SVG (decorative: the caller labels it). */
export function pouchOutline(cls = '') {
  return `<svg class="soon${cls ? ` ${cls}` : ''}" viewBox="0 0 240 259" width="240" height="259" aria-hidden="true" focusable="false"><path class="soon__body" d="M22 30h196l10 207q1 16-15 18H27q-16-2-15-18z"/><path class="soon__seal" d="M22 30h196v26H22z"/><rect class="soon__label" x="52" y="92" width="136" height="112"/></svg>`;
}
