// Multi-page static preview. Pages come from ../client.json, and each is real HTML so routes work on any static host.
import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { readFileSync } from 'node:fs';
const here = (p) => resolve(import.meta.dirname, p);
const client = JSON.parse(readFileSync(here('../client.json'), 'utf8'));

// Ship only the source fields the preview reads (no values are changed, unused fields are dropped).
// products.json: CDN image lists (local copies come from the manifest), description_html, timestamps;
// variants keep title/price/available. manifest.json: only entries with a local web copy.
const slimSource = {
  name: 'slim-source-json',
  enforce: 'pre',
  load(id) {
    const file = id.split('?')[0].replace(/\\/g, '/');
    if (file.endsWith('/source/products.json')) {
      const list = JSON.parse(readFileSync(file, 'utf8')).map(({ images, description_html, source_url, published_at, updated_at, vendor, variants, ...p }) => ({
        ...p, variants: (variants || []).map(({ title, price, available }) => ({ title, price, available })),
      }));
      return JSON.stringify(list);
    }
    if (file.endsWith('/source/assets/manifest.json')) {
      const m = JSON.parse(readFileSync(file, 'utf8'));
      return JSON.stringify({
        products: (m.products || []).filter((x) => x.web).map(({ product, index, web, web_width, web_height }) => ({ product, index, web, web_width, web_height })),
        brand: (m.brand || []).filter?.((x) => x.web).map(({ web, web_width, web_height }) => ({ web, web_width, web_height })) ?? [],
      });
    }
    return null;
  },
};

export default defineConfig({
  plugins: [slimSource],
  root: import.meta.dirname,
  base: './',
  publicDir: 'public',
  resolve: { alias: { '@source': here('../source'), '@client': here('../client.json'), '@': here('src') } },
  server: { fs: { allow: [here('..'), here('../../..')] } },
  build: {
    outDir: 'dist', emptyOutDir: true,
    rollupOptions: { input: Object.fromEntries(Object.entries(client.pages).map(([key, p]) => [key, here(p.html)])) },
  },
});
