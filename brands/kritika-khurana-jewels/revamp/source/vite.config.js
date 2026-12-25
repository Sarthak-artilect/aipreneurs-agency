// Multi-page static preview. Each page is real HTML so routes work on any static host.
// Product pages: one products/<handle>/index.html per product in source/products.json, written here from
// one template (same shell as every page; <body data-page="product" data-handle>). The files are regenerated
// whenever their content would change, so adding a product to the source adds its page on the next build.
import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
const here = (p) => resolve(import.meta.dirname, p);

const products = JSON.parse(readFileSync(here('../source/products.json'), 'utf8'));
const manifest = JSON.parse(readFileSync(here('../source/assets/manifest.json'), 'utf8'));
const srcset = JSON.parse(readFileSync(here('src/lib/srcset.json'), 'utf8'));

const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const inr = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 });
const price = (p) => (p.price_min === p.price_max ? `₹${inr.format(p.price_min)}` : `₹${inr.format(p.price_min)} – ₹${inr.format(p.price_max)}`);

// Gallery lead photo per product (0-based), kept in sync with LEAD in src/sections/product-main/section.js.
const LEAD = { medusa: 3 };
/** <link rel=preload> for the PDP's first gallery photo (its LCP), so the request starts before the JS renders it. */
function leadPreload(handle) {
  const files = manifest.products.filter((m) => m.product === handle && m.web).sort((a, b) => a.index - b.index).map((m) => m.web.split('/').pop());
  const file = files[LEAD[handle] ?? 0];
  if (!file) return '';
  const m = srcset[file];
  const set = m ? [...m.sizes.map((w) => `../../img/w/${file.replace(/\.webp$/, '')}-${w}.webp ${w}w`), `../../img/${file} ${m.w}w`].join(', ') : '';
  return `<link rel="preload" as="image" href="../../img/${file}"${set ? ` imagesrcset="${set}" imagesizes="(min-width: 900px) 28vw, 82vw"` : ''} fetchpriority="high">\n`;
}

function productHtml(p) {
  return `<!doctype html>
<html lang="en-IN" data-sky="sol" data-root="../../">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex,nofollow">
<meta name="view-transition" content="same-origin">
<title>${esc(p.title)} — Kritika Khurana Jewels — concept preview</title>
<meta name="description" content="${esc(p.title)}, ${esc(price(p))}. Kritika Khurana Jewels. Free standard shipping within India. Concept preview.">
<meta name="theme-color" content="#f1ebe1" id="theme-color">
<link rel="icon" type="image/webp" href="../../img/favicon-1.webp">
${leadPreload(p.handle)}<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<!-- Fonts load without blocking first paint (display=swap; metrics close to the fallbacks). -->
<link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@300..700&family=Geist+Mono:wght@400..600&display=swap">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@300..700&family=Geist+Mono:wght@400..600&display=swap" media="print" onload="this.media='all'">
<noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@300..700&family=Geist+Mono:wght@400..600&display=swap"></noscript>
<script>/* Sky boot: apply the visitor's chosen sky before first paint (skipped on sky-locked pages). */
(function(){var h=document.documentElement;h.classList.add('js');if(h.hasAttribute('data-sky-lock'))return;try{var s=sessionStorage.getItem('kk-sky');if(s==='sol'||s==='luna')h.dataset.sky=s;}catch(e){}})();</script>
</head>
<body data-page="product" data-handle="${esc(p.handle)}">
<a class="skip-link" href="#app">Skip to content</a>
<div id="nav-root"></div>
<main id="app" tabindex="-1"></main>
<div id="footer-root"></div>
<script type="module" src="/src/main.js"></script>
</body>
</html>
`;
}

const productInputs = {};
for (const p of products) {
  const file = here(`products/${p.handle}/index.html`);
  const html = productHtml(p);
  if (!existsSync(file) || readFileSync(file, 'utf8') !== html) {
    mkdirSync(here(`products/${p.handle}`), { recursive: true });
    writeFileSync(file, html);
  }
  productInputs[`product-${p.handle}`] = file;
}

export default defineConfig({
  root: import.meta.dirname,
  base: './',
  publicDir: 'public',
  resolve: { alias: { '@source': here('../source'), '@': here('src') } },
  server: { fs: { allow: [here('..'), here('../../..')] } },
  build: {
    outDir: 'dist', emptyOutDir: true,
    rollupOptions: {
      input: {
        home: here('index.html'),
        luna: here('collections/luna/index.html'),
        solaris: here('collections/solaris/index.html'),
        ...productInputs,
      },
    },
  },
});
