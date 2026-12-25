// Vite plugin (build only): <link rel="modulepreload" fetchpriority="low"> in each page's head for the lazy chunks that
// page will import after first paint (ExclusiveLane fix round 3, critic HIGH 1 / CRO item 15). main.js loads the motion
// chunk and the page's own sections with import() once the first screen has painted; on a slow network that import()
// used to START the download, so an early scroll met a frozen scene and an early tap met no feedback for ~0.3–0.5 s.
// With these links the browser fetches the files at low priority while the page loads (after the CSS, the fonts and the
// LCP photo), and the import() later only evaluates them.
// Measured trade-off (2026-11-24, both with phase 2 at the LCP photo + 2 frames):
//   phone, 150 ms RTT / 1.6 Mbps: page interactive at 1.35 s (home) / 1.56 s (collection) with these links,
//     1.40 s / 2.32 s without; the photo's own LCP entry is unchanged (home 796 ms both; collection 740 vs 724 ms).
//   Lighthouse 12.8.2 mobile, simulated (Lantern): LCP home 2.57 s ×3 / collection 2.57–2.75 s with these links,
//     2.27 s ×3 / 2.27–2.42 s without: Lantern counts every byte that finished before the observed paint, whatever its
//     priority (+52 KB home, +65 KB collection). Devtools-throttled LCP with them: home 1.96 s, collection 1.67 s.
//   To trade back: drop the warmChunks() line in vite.config.js (nothing else depends on it).
// Generic: it knows nothing about the brand. Options name modules by the end of their path (a chunk's facadeModuleId):
//   always: chunks every page imports later (the motion chunk) · page(key): the page's own module · extra[key]: more
//   (Flip on the collection). Each chunk's static imports come too, minus what the entry already loads.
// Runs as a post transformIndexHtml hook, where Vite passes the finished bundle (ctx.bundle) and the page's entry
// chunk (ctx.chunk). Paths are relative to the page, from <html data-root> (as the prerender plugin writes them).

/**
 * @param {object} o
 * @param {string[]} [o.always]  module path endings every page warms (e.g. '/src/lib/motion.js')
 * @param {(key: string) => string[]} [o.page]  module path endings for a page key
 * @param {Record<string, string[]>} [o.extra]  more per page key (e.g. { collection: ['/gsap/Flip.js'] })
 */
export default function warmChunks({ always = [], page = (key) => [`/src/pages/${key}.js`], extra = {} } = {}) {
  return {
    name: 'warm-chunks',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        const bundle = ctx?.bundle;
        const key = html.match(/<body\b[^>]*\bdata-page="([^"]+)"/)?.[1];
        if (!bundle || !key) return html;
        const root = html.match(/<html\b[^>]*\bdata-root="([^"]*)"/)?.[1] || './';
        const chunks = Object.values(bundle).filter((c) => c.type === 'chunk');
        const byEnd = (end) => chunks.find((c) => c.facadeModuleId && c.facadeModuleId.replace(/\\/g, '/').endsWith(end));
        // Everything the entry already loads (Vite preloads its static imports itself).
        const have = new Set();
        const walk = (c, into) => {
          if (!c || into.has(c.fileName)) return;
          into.add(c.fileName);
          for (const f of c.imports || []) walk(bundle[f], into);
        };
        if (ctx.chunk) walk(ctx.chunk, have);
        const want = new Set();
        for (const end of [...always, ...page(key), ...(extra[key] || [])]) {
          const c = byEnd(end);
          if (!c) { this?.warn?.(`[warm-chunks] ${key}: no chunk for ${end}`); continue; }
          walk(c, want);
        }
        const files = [...want].filter((f) => !have.has(f) && f.endsWith('.js'));
        if (!files.length) return html;
        const links = files.map((f) => `<link rel="modulepreload" fetchpriority="low" crossorigin href="${root}${f}">`).join('\n');
        return html.replace(/<\/head>/, `${links}\n</head>`);
      },
    },
  };
}
