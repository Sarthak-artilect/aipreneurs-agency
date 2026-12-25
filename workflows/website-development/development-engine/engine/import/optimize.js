// Web derivatives: originals stay local (git-ignored); committed copies are WebP, long edge <= 2000px.
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

export async function optimize(manifest, assetsDir, log) {
  let saved = 0, n = 0;
  for (const rec of [...manifest.products, ...manifest.brand]) {
    const src = path.join(assetsDir, rec.file);
    if (!/\.(jpe?g|png|webp|avif|gif)$/i.test(src)) { rec.web = null; rec.web_note = 'video/svg kept as original only'; continue; }
    const rel = rec.file.replace(/^originals\//, 'web/').replace(/\.\w+$/, '.webp');
    const dst = path.join(assetsDir, rel);
    await fs.mkdir(path.dirname(dst), { recursive: true });
    try {
      const img = sharp(src, { limitInputPixels: false });
      const meta = await img.metadata();
      const info = await img.rotate().resize({ width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true }).webp({ quality: 82 }).toFile(dst);
      rec.web = rel; rec.web_width = info.width; rec.web_height = info.height; rec.original_width = meta.width; rec.original_height = meta.height;
      saved += (rec.bytes || 0) - info.size;
    } catch (e) { rec.web = null; rec.web_error = String(e.message); }
    if (++n % 25 === 0) log(`  optimized ${n}`);
  }
  log(`  web copies done, ~${Math.round(saved / 1e6)} MB smaller than originals`);
}
