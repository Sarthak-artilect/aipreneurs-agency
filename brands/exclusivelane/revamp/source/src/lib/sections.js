// One section-rendering path for the build-time prerender (Node) and the browser fallback, so both produce the
// same markup. Each section's root element gets data-s="<key>", which is how main.js finds it again to mount().
// Section entries (from src/pages/<page>.js): a module ({ render, mount }) or { section, data }.
// render() must be DOM-free (string templates only): it runs in Node at build.
// Every section root ALSO carries data-section="<name>" in its own markup (motion-parity.js keys sections by it).

export const sectionModule = (entry) => entry.section || entry;
export const sectionData = (entry, ctx) => ({ ...ctx, ...(entry.data || {}) });

/** Add data-s="key" to the first element of an HTML string (leading whitespace and comments are skipped). */
export function markRoot(html, key) {
  return html.trim().replace(/^((?:\s*<!--[\s\S]*?-->)*\s*)<([a-zA-Z][\w-]*)/, `$1<$2 data-s="${key}"`);
}

/** render() one entry to a marked HTML string. */
export function renderEntry(entry, ctx, key) {
  const render = sectionModule(entry).render;
  return render ? markRoot(render(sectionData(entry, ctx)) || '', key) : '';
}

/** All of a page's pieces as strings: { head, header, main, footer }. */
export function renderPage({ page, pageModule, header, footer }) {
  const ctx = { page };
  const list = pageModule?.sections || [];
  const head = typeof pageModule?.head === 'function' ? pageModule.head(ctx) : (pageModule?.head || '');
  return {
    head,
    header: header ? renderEntry(header, ctx, 'header') : '',
    main: list.map((e, i) => renderEntry(e, ctx, i)).join('\n'),
    footer: footer ? renderEntry(footer, ctx, 'footer') : '',
  };
}
