// Size charts for the size sheet (DESIGN-DIRECTION R3 + R5, product §5 row 5).
// Each chart is copied verbatim from the size-chart modal text in source/content/products__<handle>.md (the 12 PDPs
// that were fetched). Only change: "2XL" is shown as "XXL" to match the size buttons (audit P-C7).
// Products without a chart in source/ get a visible needsInput() placeholder in the sheet, never a borrowed chart.
// Shopify port: snippets/size-sheet.liquid; charts become a product metafield (size_chart, JSON).

// [columns, inches rows, centimetre rows] — rows are the verbatim "Size a - b c - d …" text from the PDP.
const RAW = {
  'strapless-butt-lifting-bodysuit': [['Bust', 'Waist', 'Hip'],
    'S 32 - 34 25 - 27 36 - 38 M 34 - 36 27 - 29 38 - 40 L 36 - 38 29 - 31 40 - 42.5 XL 38 - 40 31 - 33 42.5 - 45 2XL 40 - 42 33 - 35 45 - 47.5 3XL 42 - 44 35 - 37 47.5 - 50',
    'S 81 - 86 63 - 68 91 - 96 M 86 - 91 68 - 73 96 - 101 L 91 - 97 73 - 78 101 - 107 XL 97 - 102 78 - 83 107 - 113 2XL 102 - 107 83 - 88 113 - 120 3XL 107 - 112 88 - 93 120 - 127'],
  'brief-bodysuit': [['Bust', 'Waist', 'Hip'],
    'XS/S 30 - 32 24 - 26 32 - 34 M/L 32 - 36 26 - 30 34 - 38 XL/2XL 36 - 40 30 - 34 38 - 42 3XL/4XL 40 - 44 34 - 38 42 - 46 5XL 44 - 48 38 - 42 46 - 50',
    'XS/S 76 - 81 61 - 66 81 - 86 M/L 81 - 91 66 - 76 86 - 97 XL/2XL 91 - 102 76 - 86 97 - 107 3XL/4XL 102 - 112 86 - 97 107 - 117 5XL 112 - 122 97 - 107 117 - 127'],
  'high-waist-brief': [['Waist', 'Hip'],
    'S 25 - 27 36 - 38 M 27 - 29 38 - 40 L 29 - 31 40 - 42.5 XL 31 - 33 42.5 - 45 2XL 33 - 35 45 - 47.5 3XL 35 - 37 47.5 - 50',
    'S 63 - 68 91 - 96 M 68 - 73 96 - 101 L 73 - 78 101 - 107 XL 78 - 83 107 - 113 2XL 83 - 88 113 - 120 3XL 88 - 93 120 - 127'],
  'cheeky-brief': [['Waist', 'Hip'],
    'S 25 - 27 36 - 38 M 27 - 29 38 - 40 L 29 - 31 40 - 42.5 XL 31 - 33 42.5 - 45 2XL 33 - 35 45 - 47.5 3XL 35 - 37 47.5 - 50',
    'S 63 - 68 91 - 96 M 68 - 73 96 - 101 L 73 - 78 101 - 107 XL 78 - 83 107 - 113 2XL 83 - 88 113 - 120 3XL 88 - 93 120 - 127'],
  'high-waist-tummy-tucker-shorts': [['Waist', 'Hip'],
    'XS/S 28 - 30 32 - 34 M/L 32 - 34 36 - 38 XL/2XL 36 - 38 40 - 42 3XL/4XL 40 - 42 44 - 46 5XL 44 - 46 48 - 50',
    'XS/S 71 - 76 81 - 86 M/L 81 - 86 91 - 97 XL/2XL 91 - 97 102 - 107 3XL/4XL 102 - 107 112 - 117 5XL 112 - 117 122 - 127'],
  'mid-waist-butt-lifting-shorts': [['Waist', 'Hip'],
    'XS/S 25 - 27 34 - 36 M/L 29.5 - 31.5 40 - 42 XL/XXL 36 - 38 45 - 47 3XL/4XL 41 - 43 51 - 53 5XL 46 - 48 55 - 57',
    'XS/S 64 - 69 86 - 91 M/L 75 - 80 102 - 107 XL/XXL 90 - 95 114 - 119 3XL/4XL 104 - 109 128 - 133 5XL 116 - 121 138 - 144'],
  'wireless-shaping-bra': [['Underbust', 'Overbust'],
    'S 26.5 - 28 32 - 35.5 M 28.5 - 30 35.5 - 38.5 L 30.5 - 32 38.5 - 41.5 XL 32.5 - 34 41.5 - 44.5 2XL 34.5 - 36 44.5 - 48',
    'S 68 - 72 82 - 90 M 73 - 77 90 - 98 L 78 - 82 98 - 106 XL 83 - 87 106 - 114 2XL 88 - 92 114 - 122'],
  'all-day-push-up-bra': [['Underbust', 'Overbust'],
    'S 26.5 - 28 32 - 34.5 M 28.5 - 30 34.5 - 37 L 30.5 - 32 37 - 39 XL 32.5 - 34 39 - 41 XXL 34.5 - 36 41 - 43',
    'S 68 - 72 82 - 88 M 73 - 77 88 - 93 L 78 - 82 93 - 98 XL 83 - 87 98 - 103 XXL 88 - 92 103 - 108'],
  'wireless-support-bra': [['Under bust', 'Over bust'],
    'S 26.5 - 28 32 - 35.5 M 28.5 - 30 35.5 - 38.5 L 30.5 - 32 38.5 - 41.5 XL 32.5 - 34 41.5 - 44.5 XXL 34.5 - 36 44.5 - 48 3XL 36.5 - 38 48 - 51',
    'S 68 - 72 82 - 90 M 73 - 77 90 - 98 L 78 - 82 98 - 106 XL 83 - 87 106 - 114 XXL 88 - 92 114 - 122 3XL 93 - 97 122 - 130'],
  'every-day-scoop-bralette': [['Under bust', 'Over bust'],
    'XS 24.5 - 26 29 - 32 S 26.5 - 28 32 - 35.5 M 28.5 - 30 35.5 - 38.5 L 30.5 - 32 38.5 - 41.5 XL 32.5 - 34 41.5 - 44.5 XXL 34.5 - 36 44.5 - 48 3XL 36.5 - 38 48 - 51',
    'XS 63 - 67 74 - 82 S 68 - 72 82 - 90 M 73 - 77 90 - 98 L 78 - 82 98 - 106 XL 83 - 87 106 - 114 XXL 88 - 92 114 - 122 3XL 93 - 97 122 - 130'],
};

/** Products whose PDP chart exists in source/ but can't be shown: the reason replaces the generic placeholder.
 *  mid-thigh-bodysuit: the PDP chart rows are XS/S, M/L, XL/2XL, 3XL/4XL, 5XL, but the Size option values in
 *  products.json are S, M/L, XL, XXL, 3XL, 4XL, 5XL (client question 14). */
export const CHART_CONFLICT = {
  'mid-thigh-bodysuit': 'Size chart labels don’t match the size options',
};

/** Verbatim tip from the PDP FAQ ("How do I choose the right size?"), source/content/products__strapless-butt-lifting-bodysuit.md
 *  and products__mid-thigh-bodysuit.md. */
export const SIZE_TIP = 'If your measurements fall between two sizes, we recommend choosing the bigger size for a more comfortable, natural fit.';

const label = (s) => s.replace(/\b2XL\b/g, 'XXL'); // audit P-C7

function parseRows(text, n) {
  const range = '[\\d.]+ - [\\d.]+';
  const re = new RegExp(`(\\S+) (${Array(n).fill(range).join(' ')})(?= |$)`, 'g');
  return [...text.matchAll(re)].map((m) => [label(m[1]), ...m[2].match(new RegExp(range, 'g'))]);
}

/** { cols, inches: [[size, ...ranges]], cm: [[...]] } or null when source/ has no chart for this product. */
export function sizeChart(handle) {
  const r = RAW[handle];
  if (!r) return null;
  const [cols, inches, cm] = r;
  return { cols, inches: parseRows(inches, cols.length), cm: parseRows(cm, cols.length) };
}
