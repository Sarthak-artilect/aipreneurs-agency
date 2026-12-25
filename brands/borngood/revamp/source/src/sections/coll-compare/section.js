// Shopify port: sections/compare-table.liquid (blocks: product picker + "for" richtext + dose text; price columns from
// the product's variants; ₹ per load / ₹ per litre as Liquid filters on the variant title and the dose metafield).
// Collection §5 row 5 (CRO-SPEC C6, ★5): "which detergent is mine?". One row per detergent with the brand's own reason,
// verbatim: Fragrance / Colour Protect / Anti Microbial from the FAQ answer "There are multiple detergents offered by
// Born Good. What is the difference?" (pages__faqs.md); Concentrated and Fragrance Free from their descriptions
// (products.json). Under each name its verbatim review count from the live cards (438* pooled, 87, 99, 120; Fragrance
// Free shows "No reviews" on the live card, so nothing). The lede is the brand's tested-at line, verbatim
// (products__fragrance-detergents.md "Cleaning Efficacy"). Value column: ₹ per load (COMPUTED) from the loads or dose
// the source states (concentrate "(100 Loads)" in the pack name; fragrance and fragrance free "40ml (1 capful) for a
// normal load"; Colour Protect and Anti Microbial the same 40 ml on their own pages), for the pack the row adds;
// ₹ per litre the second line. Each row adds the pack its card shows, named ("Add Brazilian Rosewood 1 L Bottle ·
// ₹199"); tonal, so the page keeps one solid button per phone screen. Phones: name, review count, for-quote, per load
// and Add; the dose folds into a <details>. The trust line repeats under the table. Rows reveal on entry.
import { escapeHtml, formatPrice, linkAttrs } from '../../lib/data.js';
import { cardItem } from '../../lib/curation.js';
import { addPayload, cardLabel, reviewLine } from '../../lib/components/store-card.js';
import { trustLine } from '../../lib/components/trust.js';

const ROWS = [
  { h: 'fragrance-detergents', name: 'Fragrance', for: 'everyday clothes, inner wear, bedroom linen and towels', src: 'pages__faqs.md',
    dose: '40ml (1 capful) for a normal load of 6-8 Kg\'s' }, // products__fragrance-detergents.md
  { h: 'colour-protect-detergent', name: 'Colour Protect', for: 'dark and solid colours as its unique formula protects dark colored garments from fading', src: 'pages__faqs.md',
    dose: 'For machine wash, use 40ml (1 capful) for a normal load of 6-8 Kg\'s or 60ml (1.5 capfuls) for a heavily soiled load' }, // products__colour-protect-detergent.md
  { h: 'anti-microbial-detergent', name: 'Anti Microbial', for: 'primarily meant for activewear (e.g., jerseys, yoga pants, sports bras, running shorts etc.)', src: 'pages__faqs.md',
    dose: 'For machine wash, use 40ml (1 capful) for a normal load of 6-8 Kg\'s or 60ml (1.5 capfuls) for a heavily soiled load' }, // products__anti-microbial-detergent.md
  { h: 'plant-based-concentrated-liquid-laundry-detergent', name: 'Concentrated', for: 'less detergent per load', src: 'products.json description',
    dose: '10ml per load of 6-8kg\'s' }, // products.json description
  { h: 'born-good-fragrance-free-laundry-detergent', name: 'Fragrance Free', for: 'baby clothes, sensitive skin and anyone who prefers unscented laundry', src: 'products.json description',
    dose: '40ml (1 capful) for a normal load of 6-8 kg' }, // products.json description
];

// The Bureau Veritas line, verbatim (products__fragrance-detergents.md, "Cleaning Efficacy"; the same line is on the
// Colour Protect, Anti Microbial and Concentrated pages).
const LEDE = 'Our products are tested at Bureau Veritas and are proven to clean at par or better than traditional detergents.';

function row(r) {
  const c = cardItem(r.h);
  // "Brazilian Rosewood · 1 L Bottle" → "Brazilian Rosewood 1 L Bottle"; a pack with no fragrance → "Colour Protect 1 L Bottle"
  const parts = c.pack.split(' · ');
  const size = parts[parts.length - 1];
  // the button names product and pack, short: "Brazilian Rosewood 1 L", "Colour Protect 1 L", "Concentrated 1 L Refill"
  const short = size.replace(/\s*\(.*\)$/, '').replace(/\s*Bottle$/i, '');
  const named = parts.length > 1 ? `${parts.slice(0, -1).join(' ')} ${short}` : `${r.name} ${short}`;
  const perL = c.perL ? `<span class="t-mono">${formatPrice(c.perL)}/L</span>` : '';
  const value = c.perLoad
    ? `<span class="cmp__v"><b class="t-mono">${formatPrice(c.perLoad)}</b> a load</span><span class="cmp__s">${c.loads} loads${c.doseMl ? ` at ${c.doseMl} ml` : ''} in the ${escapeHtml(size)}${perL ? ` · ${perL}` : ''} <span class="computed">computed</span></span>`
    : perL ? `<span class="cmp__s">${perL} <span class="computed">computed</span></span>` : '';
  const dose = r.dose ? escapeHtml(r.dose) : '<span class="cmp__na">not stated</span>';
  return `<tr class="cmp__row" data-reveal>
    <th scope="row" class="cmp__name"><a class="cmp__link" ${linkAttrs(c.live)}><span class="cmp__nm">${escapeHtml(r.name)}</span></a><span class="cmp__full">${escapeHtml(c.title)}</span>${reviewLine(c.reviews)}</th>
    <td class="cmp__for" data-l="for">“${escapeHtml(r.for)}”</td>
    <td class="cmp__dose" data-l="dose"><span class="cmp__dose-d">${dose}</span><details class="cmp__det"><summary>dose</summary><p>${dose}</p></details></td>
    <td class="cmp__load" data-l="per load">${value}</td>
    <td class="cmp__add"><button class="btn btn--tonal" type="button" data-add="${addPayload(c)}" data-track="collection_compare_add" aria-label="Add to bag: ${escapeHtml(cardLabel(c))}">Add ${escapeHtml(named)} · ${formatPrice(c.price)}</button></td>
  </tr>`;
}

export function render() {
  return `<section class="cmp section" id="compare" aria-labelledby="cmp-h">
  <div class="container">
    <header class="cmp__head" data-reveal>
      <h2 class="t-h2" id="cmp-h">which detergent is mine?</h2>
      <p class="cmp__lede">“${escapeHtml(LEDE)}”</p>
    </header>
    <table class="cmp__t" data-reveal-group="80">
      <thead><tr><th scope="col">detergent</th><th scope="col">for</th><th scope="col">dose</th><th scope="col">per load (computed)</th><th scope="col"><span class="visually-hidden">Add to bag</span></th></tr></thead>
      <tbody>${ROWS.map(row).join('')}</tbody>
    </table>
    <div class="cmp__foot">
      ${trustLine({ cls: 'cmp__trust' })}
      <p class="cmp__note"><span>Reasons quoted from the brand's FAQ and product pages. Per load and ₹/L computed from listed prices and the stated loads or dose.</span></p>
    </div>
  </div>
</section>`;
}
