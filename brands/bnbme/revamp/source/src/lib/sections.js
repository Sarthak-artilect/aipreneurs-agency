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

/** Hold back the pictures that are not on the first screen (LCP, SELL-PLAN home hero): every `loading="lazy"` <img> (and the <source>s of its <picture>)
 *  keeps its URLs in data-src / data-srcset and carries data-defer; lib/defer.js puts them back when the section is within about one screen.
 *  Pictures marked loading="eager" are left alone. Without JS nothing here would load, so the page needs main.js anyway (the hero does too). */
export function deferLazy(html) {
  const swap = (tag) => tag.replace(/\s(src|srcset)=/g, ' data-$1=');
  const img = (tag) => (/\sloading="lazy"/.test(tag) ? swap(tag).replace(/\sloading="lazy"/, ' data-defer') : tag);
  return html
    .replace(/<picture\b[^>]*>[\s\S]*?<\/picture>/g, (pic) => (/<img\b[^>]*\sloading="lazy"/.test(pic)
      ? pic.replace(/<source\b[^>]*>/g, swap).replace(/<img\b[^>]*>/g, img) : pic))
    .replace(/<img\b[^>]*>/g, (t) => (/\sdata-defer/.test(t) || /\sdata-src=/.test(t) ? t : img(t)));
}

/** All of a page's pieces as strings: { head, header, main, footer }. */
export function renderPage({ page, pageModule, header, footer, data = {} }) {
  const ctx = { page, ...data }; // data: build-time page data (lib/page-data.js), given to every section's render()
  const list = pageModule?.sections || [];
  const head = typeof pageModule?.head === 'function' ? pageModule.head(ctx) : (pageModule?.head || '');
  return {
    head,
    header: header ? renderEntry(header, ctx, 'header') : '',
    main: list.map((e, i) => { const h = renderEntry(e, ctx, i); return pageModule?.deferFrom != null && i >= pageModule.deferFrom ? deferLazy(h) : h; }).join('\n'),
    footer: footer ? renderEntry(footer, ctx, 'footer') : '',
  };
}
