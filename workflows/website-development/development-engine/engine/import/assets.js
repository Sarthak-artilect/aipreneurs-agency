// Download product images (original resolution from Shopify CDN) and brand media; write a manifest.
import fs from 'node:fs/promises';
import path from 'node:path';
import { parse } from 'node-html-parser';

const extOf = (u) => (new URL(u).pathname.match(/\.(jpe?g|png|webp|gif|avif|svg|mp4|webm)$/i)?.[1] || 'jpg').toLowerCase().replace('jpeg', 'jpg');
const abs = (u, base) => { try { return new URL(u.startsWith('//') ? 'https:' + u : u, base).href; } catch { return null; } };
const stripSize = (u) => { const x = new URL(u); x.searchParams.delete('width'); x.searchParams.delete('height'); x.searchParams.delete('crop'); return x.href.replace(/_(\d+x\d*|\d*x\d+)(?=\.\w+(\?|$))/, ''); };

export function brandMedia(homeHtml, homeUrl) {
  const root = parse(homeHtml);
  const site = (root.querySelector('meta[property="og:site_name"]')?.getAttribute('content') || '').toLowerCase();
  const imgs = root.querySelectorAll('img').filter((i) => !/flag|icon|payment/i.test((i.getAttribute('class') || '') + (i.getAttribute('src') || '')));
  const isLogo = (i) => /logo/i.test((i.getAttribute('class') || '') + (i.getAttribute('src') || '') + (i.parentNode?.getAttribute?.('class') || '')) || (site && (i.getAttribute('alt') || '').toLowerCase() === site);
  const logoImg = imgs.find(isLogo);
  const logo = logoImg ? (logoImg.getAttribute('srcset')?.split(',').pop().trim().split(' ')[0] || logoImg.getAttribute('src')) : null;
  const og = root.querySelector('meta[property="og:image"]')?.getAttribute('content');
  const icon = root.querySelector('link[rel*="icon"]')?.getAttribute('href');
  const main = root.querySelector('main') || root;
  const heroImgs = main.querySelectorAll('img').slice(0, 8).map((i) => { const ss = i.getAttribute('srcset'); return ss ? ss.split(',').pop().trim().split(' ')[0] : i.getAttribute('src'); }).filter(Boolean);
  const videos = main.querySelectorAll('video source, video').map((v) => v.getAttribute('src')).filter(Boolean);
  const posters = main.querySelectorAll('video').map((v) => v.getAttribute('poster')).filter(Boolean);
  const list = [];
  const add = (kind, u) => { const a = u && abs(u, homeUrl); if (a && !list.some((x) => x.src === a)) list.push({ kind, src: a }); };
  add('logo', logo); add('og-image', og); add('favicon', icon);
  heroImgs.forEach((u) => add('home-image', u)); videos.forEach((u) => add('home-video', u)); posters.forEach((u) => add('video-poster', u));
  return list;
}

export async function downloadAssets(http, { products, brand }, outDir, log) {
  const manifest = { products: [], brand: [], failed: [] };
  const pdir = path.join(outDir, 'originals', 'products'); const bdir = path.join(outDir, 'originals', 'brand');
  await fs.mkdir(pdir, { recursive: true }); await fs.mkdir(bdir, { recursive: true });
  const save = async (src, file, rec, bucket) => {
    try { await fs.access(file); manifest[bucket].push({ ...rec, file: path.relative(outDir, file), cached: true }); return; } catch {}
    const r = await http.get(src, { as: 'buffer' });
    if (!r.ok) { manifest.failed.push({ ...rec, src, status: r.status }); return; }
    await fs.writeFile(file, r.body);
    manifest[bucket].push({ ...rec, file: path.relative(outDir, file), bytes: r.body.length });
  };
  let n = 0;
  for (const p of products) {
    for (const [i, im] of p.images.entries()) {
      const src = stripSize(im.src);
      await save(src, path.join(pdir, `${p.handle}-${i + 1}.${extOf(src)}`), { product: p.handle, index: i + 1, src, width: im.width, height: im.height, alt: im.alt, source_url: p.source_url }, 'products');
      if (++n % 25 === 0) log(`  images: ${n}`);
    }
  }
  const kinds = {};
  for (const b of brand) {
    kinds[b.kind] = (kinds[b.kind] || 0) + 1;
    const src = /cdn\.shopify|\/cdn\/shop\//.test(b.src) ? stripSize(b.src) : b.src;
    await save(src, path.join(bdir, `${b.kind}-${kinds[b.kind]}.${extOf(src)}`), { kind: b.kind, src }, 'brand');
  }
  return manifest;
}
