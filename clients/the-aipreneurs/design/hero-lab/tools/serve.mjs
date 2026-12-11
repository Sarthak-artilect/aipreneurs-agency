// Static server for the hero lab.  node tools/serve.mjs [root=.] [port=4520]
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const [root = '.', port = '4520'] = process.argv.slice(2); const base = path.resolve(root);
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.webm': 'video/webm', '.md': 'text/plain; charset=utf-8' };
http.createServer((req, res) => {
  let p = path.join(base, decodeURIComponent(new URL(req.url, 'http://x').pathname)); if (!p.startsWith(base)) { res.writeHead(403); return res.end(); }
  if (fs.existsSync(p) && fs.statSync(p).isDirectory()) p = path.join(p, 'index.html');
  if (!fs.existsSync(p)) { res.writeHead(404); return res.end('not found'); }
  const stat = fs.statSync(p), type = TYPES[path.extname(p)] || 'application/octet-stream', range = req.headers.range;
  if (range) { const [s, e] = range.replace('bytes=', '').split('-'); const start = +s, end = e ? +e : stat.size - 1; res.writeHead(206, { 'Content-Type': type, 'Content-Range': `bytes ${start}-${end}/${stat.size}`, 'Accept-Ranges': 'bytes', 'Content-Length': end - start + 1 }); return fs.createReadStream(p, { start, end }).pipe(res); }
  res.writeHead(200, { 'Content-Type': type, 'Content-Length': stat.size, 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-store' }); fs.createReadStream(p).pipe(res);
}).listen(+port, '127.0.0.1', () => console.log(`hero lab on http://127.0.0.1:${port}/`));
