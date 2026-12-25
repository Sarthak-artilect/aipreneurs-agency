// Vite plugin: every photo the built pages (and the emitted search index) name exists, without hand-copying.
// Sections only call lib/data.js img() / srcset() / picture() with a source file name; this plugin makes the files.
//   build: writeBundle scans the final HTML, JSON and .txt assets (src/prerender.js files() emits image-list.txt for the
//          photos the browser builds at runtime) for image names (scripts/img-lib.mjs parseName), writes the
//          missing ones into public/img from source/assets/web with sharp (kept in git, so dev and the next build have
//          them), and copies them into dist/img (Vite copied public/ before the pages were rendered).
//          New base photos get a placeholder + ground flag in src/lib/lqip.json / grounds.json; those are inlined at
//          render time, so they show from the NEXT build (the plugin says so).
//          Then it PRUNES public/img: a generated photo (one that maps to a source file) that no page or JSON names any
//          more is deleted, so the folder (and git) holds exactly what the preview uses. Brand files not from source stay.
//   dev:   a request for a missing /img/<name> is generated on the fly and served.
// Generic: no brand knowledge. ExclusiveLane foundation, 2026-11-23.
import fs from 'node:fs';
import path from 'node:path';
import { sourceIndex, parseName, namesIn, generate, updatePlaceholders } from './img-lib.mjs';

export default function pageImages({ sourceWeb, publicImg, libDir }) {
  let index;
  const getIndex = () => (index ??= sourceIndex(sourceWeb));
  return {
    name: 'page-images',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const m = (req.url || '').split('?')[0].match(/\/img\/([\w.-]+\.(?:webp|avif))$/);
        if (!m || fs.existsSync(path.join(publicImg, m[1])) || !parseName(m[1], getIndex())) return next();
        try {
          await generate(m[1], getIndex(), publicImg);
          res.setHeader('Content-Type', m[1].endsWith('.avif') ? 'image/avif' : 'image/webp');
          res.end(fs.readFileSync(path.join(publicImg, m[1])));
        } catch (err) { next(err); }
      });
    },
    async writeBundle(opts, bundle) {
      const names = new Set();
      for (const f of Object.values(bundle)) {
        if (f.type === 'asset' && /\.(html|json|txt)$/.test(f.fileName)) for (const n of namesIn(f.source)) names.add(n);
      }
      const outImg = path.join(opts.dir, 'img');
      fs.mkdirSync(outImg, { recursive: true });
      let made = 0, copied = 0;
      const todo = [...names].filter((n) => parseName(n, getIndex()));
      // Small batches: sharp is fast, but 900 thumbs at once would open too many files.
      for (let i = 0; i < todo.length; i += 16) {
        const res = await Promise.all(todo.slice(i, i + 16).map((n) => generate(n, getIndex(), publicImg)));
        made += res.filter(Boolean).length;
      }
      for (const n of todo) {
        const dest = path.join(outImg, n);
        if (!fs.existsSync(dest) && fs.existsSync(path.join(publicImg, n))) { fs.copyFileSync(path.join(publicImg, n), dest); copied++; }
      }
      const used = new Set(todo);
      let pruned = 0;
      for (const f of fs.readdirSync(publicImg)) {
        if (used.has(f) || !parseName(f, getIndex()) || /^(logo|favicon)/.test(f)) continue;
        fs.rmSync(path.join(publicImg, f)); pruned++;
      }
      if (pruned) console.log(`[page-images] pruned ${pruned} unused file(s) from public/img`);
      const added = await updatePlaceholders(publicImg, libDir, getIndex());
      if (made || added) {
        this.environment?.logger?.info?.(`[page-images] ${made} image file(s) generated into public/img, ${copied} copied to dist/img, ${added} new placeholder(s).${added ? ' Run the build again to inline the new placeholders.' : ''}`);
        console.log(`[page-images] ${made} generated, ${copied} copied, ${added} new placeholder(s)${added ? ' (build again to inline them)' : ''}`);
      }
    },
  };
}
