// Compression scale (DESIGN-DIRECTION §4.6). Three segments Low · Mid · High, filled to the tagged level.
// Levels come only from products.json tags ("Light compression" -> Low, "Medium compression" -> Mid).
// "High" is never filled: no product is tagged high. Fill motion: lib/motion.js meterFill() + styles/components.css.
// Legend lines are verbatim from the PDP compression modal (source/content/products__strapless-butt-lifting-bodysuit.md).
// Shopify port: snippets/compression-meter.liquid, level from product.tags.
import { compressionOf } from './curation.js';
import { needsInput } from './data.js';

export const LEVELS = [
  { key: 'low', label: 'Low',
    line: 'Light pressure for gentle shaping & all-day comfort.', best: 'Everyday wear, mild support & smoothing.' },
  { key: 'mid', label: 'Mid',
    line: 'Moderate pressure for balanced shaping with flexibility.', best: 'Daily use when you want natural contouring.' },
  { key: 'high', label: 'High',
    line: 'Firm pressure for strong shaping & targeted control.', best: 'Special occasions or strong support.' },
];
const IDX = { low: 1, mid: 2, high: 3 };

/**
 * Meter markup for a level key ('low' | 'mid') or a product. Returns '' for an untagged product unless
 * `missing: true` (PDP), which renders the needs-input tag instead.
 * size: 'sm' (cards) | 'lg' (PDP).
 */
export function compressionMeter(levelOrProduct, { size = 'sm', missing = false, labels = size === 'lg' } = {}) {
  const level = typeof levelOrProduct === 'string' ? levelOrProduct : compressionOf(levelOrProduct);
  if (!level) return missing ? needsInput('Compression level') : '';
  const n = IDX[level];
  const name = LEVELS[n - 1].label;
  return `<div class="cmeter cmeter--${size}" data-level="${level}" role="img" aria-label="Compression: ${name} (scale Low, Mid, High)">
    ${size === 'sm' ? `<span class="cmeter__name">${name} compression</span>` : ''}
    <span class="cmeter__track" aria-hidden="true">${LEVELS.map((l, i) =>
      `<span class="cmeter__seg${i < n ? ' is-on' : ''}" style="--i:${i}"></span>`).join('')}</span>
    ${labels ? `<span class="cmeter__labels" aria-hidden="true">${LEVELS.map((l) =>
      `<span${l.key === level ? ' class="is-current"' : ''}>${l.label.toUpperCase()}</span>`).join('')}</span>` : ''}
  </div>`;
}
