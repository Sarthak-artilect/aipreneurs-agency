// prerender({ page, sections, into }): a Vite plugin that runs the named sections' own render(data) at build time and writes
// the HTML into the page's mount points, so the LCP (the H1) and the demo's first screen are in the served HTML (design §4,
// "Performance budget"). main.js finds each section by data-sec and only attaches mount(): no second render, no flash, no CLS.
// Generic: it removes the starter's known cost of client-rendered sections. Usage: prerender({ sections: ['header','hero','demo'],
// into: { header: '#header-root', hero: '#app', demo: '#app' } }) in vite.config.js plugins.
import { resolve } from 'node:path';
import { createServer } from 'vite';

export function prerender({ sections, into, alias, root }) {
  let html = null;
  return {
    name: 'prerender',
    apply: 'build',
    async transformIndexHtml(page) {
      const server = await createServer({ configFile: false, root, logLevel: 'silent', appType: 'custom', server: { middlewareMode: true, hmr: false, fs: { allow: [resolve(root, '../../..')] } }, resolve: { alias }, optimizeDeps: { noDiscovery: true } });
      try {
        const out = {};
        for (const s of sections) {
          const mod = await server.ssrLoadModule(`/src/sections/${s}/section.js`);
          const markup = mod.render({ page: 'home' }).trim().replace(/^<(\w+)/, `<$1 data-sec="${mod.name}"`);
          (out[into[s]] ||= []).push(markup);
        }
        html = page;
        for (const [sel, parts] of Object.entries(out)) {
          const id = sel.slice(1);
          html = html.replace(new RegExp(`(<(\\w+)[^>]*id="${id}"[^>]*>)(\\s*)(</\\2>)`), (_m, open, _t, _w, close) => open + parts.join('\n') + close); // a function, so $19 in the markup is never read as a group
        }
        return html;
      } finally { await server.close(); }
    },
  };
}
