// --fit for area words: 1 ÷ the word's width in em at font-stretch 125 %, weight 720, "Archivo Word" (letter-spacing -.01em), measured once
// with Playwright (the word at 100 px, getBoundingClientRect().width / 100). A word is sized calc(100cqw * var(--fit)) so it spans its box
// without JS and never shifts. Add an area here when a page shows its word.
export const FIT = { 'Palm Jumeirah': 0.0942, 'Dubai Marina': 0.1052, 'Business Bay': 0.1061, Downtown: 0.1255, 'Umm Suqeim 3': 0.1033, 'The Greens': 0.1192, Dubai: 0.2484 }; // measured with Playwright 2026-11-29 for the extra home pages
export const fitOf = (area) => FIT[area] ?? 0.08;
// The collection H1's area word (DESIGN-DIRECTION §4.4 B): --st = the final font-stretch, --em = the word's width in em at that stretch (weight 720, letter-spacing -.01em, plus a small margin).
// The word is sized min(var(--cap), 100cqw / var(--em)), so the longest name shrinks and never wraps. Every name widens from 62 % and ends at 100 % or more.
export const WORD_H1 = {
  Dubai: [125, 3.43], Downtown: [125, 6.38], 'Palm Jumeirah': [125, 8.84], 'Dubai Marina': [125, 7.82], 'Business Bay': [125, 8.05], 'The Greens': [125, 6.96],
  'Al Badia Hillside': [118, 8.99], 'Al Barsha South': [118, 9.02], 'Dubai Sport City': [118, 9.08], 'Dubai Maritime City': [112, 10.36], 'Dubai Creek Harbour': [106, 10.45],
  'Dubai Production City': [100, 10.25], 'Jumeirah Lake Towers': [100, 10.6], 'Jumeirah Village Circle': [100, 10.85], 'Jumeirah Beach Residence': [100, 12.93],
};
export const wordOf = (name) => WORD_H1[name] || [100, 10.85];
/** The window's view per area (§4.4 B "Views"): the Dubai view serves Dubai and the 9 areas without their own. Files: <file>-v780 / -v1170 / -w1280 (.avif, .webp). --veil on phones. */
export const DUBAI_VIEW = '4-bedroom-apartment-downtown-dubai-b999b-1';
export const VIEWS = {
  Downtown: '3-bedroom-apartment-downtown-dubai-d95c1-2', 'Palm Jumeirah': 'studio-palm-jumeirah-dubai-e8b42-1', 'Dubai Marina': '2-bedroom-apartment-marina-dubai-6b2c8-5',
  'Business Bay': '2-bedroom-apartment-business-bay-dubai-0ea91-1', 'Jumeirah Village Circle': 'studio-jumeirah-village-circle-dubai-79890-2',
};
export const viewOf = (area) => VIEWS[area] || DUBAI_VIEW;
export const veilOf = (area) => (!area || !VIEWS[area] ? (area ? 0.4 : 0) : area === 'Jumeirah Village Circle' ? 0.72 : 0.4); // Dubai 0 · JVC .72 · every other area .4 (also where it shows the Dubai view)
export const viewFiles = () => [DUBAI_VIEW, ...Object.values(VIEWS)].flatMap((f) => ['avif', 'webp'].flatMap((e) => [`${f}-v780.${e}`, `${f}-v1170.${e}`, `${f}-w1280.${e}`]));
// The home hero's words (DESIGN-DIRECTION §4.1): --fit = 1 ÷ the word's width in em at font-stretch 125 %, weight 720, "Archivo Word", letter-spacing -.01em,
// measured with Playwright on 2026-11-28 (the word at 100 px, getBoundingClientRect().width / 100). The word is sized calc(100cqw * var(--fit)), so it spans the window when open.
export const FIT_WORD = { DUBAI: 0.2484, 'PALM JUMEIRAH': 0.0942, 'DUBAI MARINA': 0.1052, 'BUSINESS BAY': 0.1061 };
// Chapter heads (§4.2), keyed by the chapter id: the fit of the widest line (DUBAI MARINA · .0979, THE WHOLE GROUP .0787), so widening never reflows a line.
export const FIT_HEAD = { palm: 0.0942, downtown: 0.1255, 'marina-bay': 0.0979, groups: 0.0787 };
