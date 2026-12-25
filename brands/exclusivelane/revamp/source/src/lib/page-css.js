// Page-scoped section CSS, inlined into that page's HTML at build (render-time only: a page module's head() calls it,
// and the trim plugin makes head() SSR-only, so the strings never reach the browser bundle).
// Why: styles/sections.js puts every section.css into the ONE entry stylesheet that every page blocks on. Sections that
// only one page uses (the collection's chooser, grid, compare…) would make home pay for them on its render-blocking
// path. Their CSS is left out of that glob (styles/sections.js PAGE_ONLY) and inlined here instead: no extra request,
// and the <style> lands after the entry stylesheet's <link> (the prerender writes head() before </head>), so section
// rules still win over base rules of equal specificity, as they do in the bundle.
// Minify: comments out, whitespace collapsed around { } ; , > only (never around ":" or "+", which can change meaning).
export const inlineCss = (...css) =>
  `<style data-page-css>${css.join('\n').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{};,>])\s*/g, '$1').replace(/;}/g, '}').trim()}</style>`;
