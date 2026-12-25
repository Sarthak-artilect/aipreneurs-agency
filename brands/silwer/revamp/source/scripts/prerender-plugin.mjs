// Vite plugin: build-time (and dev-time) prerender of every page's sections (LEARNINGS open item 1; Born Good
// DESIGN-DIRECTION §4 "LCP element ... must be in server-rendered HTML"). Ported unchanged from the Only What's Needed / Born Good
// preview, where it was proven. Generic: it knows nothing about the brand, so it can move into engine/starter as is.
// Page builders: a page module may export `head(ctx)` → a string for <head> (e.g. the hero photo's
// <link rel="preload" as="image" fetchpriority="high" imagesrcset=…>); it is written in at build.
//
// How it works
//   1. For each page HTML Vite processes, read <body data-page="key"> and <html data-root="./|../../">.
//   2. Load src/prerender.js through a Vite SSR module graph (build: a private middleware-mode server; dev: the dev
//      server itself), so aliases (@source, @client), JSON imports and import.meta.glob behave exactly as in the browser.
//   3. Call prerender(page, root) → { head, header, main, footer, headScript }: the strings each section's DOM-free
//      render() returns, with data-s="<key>" on every section root.
//   4. Write them into #header-root, main#app and #footer-root, add the head extras (font preloads, page head(),
//      the pre-paint world script) and mark <html data-prerendered>. main.js then only mount()s behaviour.
// The hook runs with order: 'post', after Vite has rewritten the page's own asset URLs, so the image and font paths
// the sections emit (relative, via data-root) are left exactly as written.
import { createServer } from 'vite';

/**
 * @param {object} o
 * @param {string}   [o.entry]   module exporting prerender(page, root)
 * @param {string[]} [o.preload] font files in public/fonts to preload (woff2)
 */
export default function prerenderSections({ entry = '/src/prerender.js', preload = [] } = {}) {
  let config, ssrServer = null;
  const getServer = async (ctx) => {
    if (ctx?.server) return ctx.server; // dev
    if (!ssrServer) {
      ssrServer = await createServer({
        configFile: config.configFile, root: config.root, logLevel: 'error', appType: 'custom',
        server: { middlewareMode: true, hmr: false, ws: false }, optimizeDeps: { noDiscovery: true, include: [] },
      });
    }
    return ssrServer;
  };
  const fill = (html, id, inner) => {
    const re = new RegExp(`(<(div|main)\\b[^>]*\\bid="${id}"[^>]*>)\\s*(</\\2>)`);
    if (!re.test(html)) throw new Error(`[prerender] no empty #${id} slot in page HTML`);
    return html.replace(re, (_, open, _tag, close) => `${open}\n${inner}\n${close}`);
  };

  return {
    name: 'prerender-sections',
    // Section modules import lib/motion.js; Node would load gsap's UMD build (no default export), so let Vite
    // serve the ESM builds of the motion libraries to the SSR graph too. They are never executed in render().
    config: () => ({ ssr: { noExternal: ['gsap', 'lenis'] } }),
    configResolved(c) { config = c; },
    transformIndexHtml: {
      order: 'post',
      async handler(html, ctx) {
        const page = html.match(/<body\b[^>]*\bdata-page="([^"]+)"/)?.[1];
        if (!page) return html;
        const root = html.match(/<html\b[^>]*\bdata-root="([^"]*)"/)?.[1] || './';
        try {
          const server = await getServer(ctx);
          const mod = await server.ssrLoadModule(entry);
          const out = mod.prerender(page, root);
          let res = html;
          res = fill(res, 'header-root', out.header);
          res = fill(res, 'app', out.main);
          res = fill(res, 'footer-root', out.footer);
          const fonts = preload.map((f) => `<link rel="preload" href="${root}fonts/${f}" as="font" type="font/woff2" crossorigin>`).join('\n');
          const head = [fonts, out.head, out.headScript ? `<script>${out.headScript}</script>` : ''].filter(Boolean).join('\n');
          res = res.replace(/<\/head>/, `${head}\n</head>`).replace(/<html\b/, '<html data-prerendered');
          return res;
        } catch (err) {
          if (config.command === 'build') throw err; // a broken render() must fail the build, not ship an empty page
          console.error(`[prerender] ${page}: ${err.stack || err}`);
          return html; // dev: main.js renders client-side instead
        }
      },
    },
    async closeBundle() { await ssrServer?.close(); ssrServer = null; },
  };
}
