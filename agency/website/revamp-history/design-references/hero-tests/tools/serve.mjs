// Static server with Range support (video scrubbing needs it). node tools/serve.mjs . 4414
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const [root = 'test', port = 4413] = process.argv.slice(2);
const types = {'.html': 'text/html', '.mp4': 'video/mp4', '.woff2': 'font/woff2', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp'};
http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(path.resolve(root), p);
  if (!f.startsWith(path.resolve(root)) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end('not found'); }
  const size = fs.statSync(f).size, type = types[path.extname(f)] || 'application/octet-stream';
  const r = /bytes=(\d*)-(\d*)/.exec(req.headers.range || '');
  if (r) {
    const s = r[1] ? +r[1] : 0, e = r[2] ? Math.min(+r[2], size - 1) : size - 1;
    res.writeHead(206, {'Content-Type': type, 'Content-Range': `bytes ${s}-${e}/${size}`, 'Content-Length': e - s + 1, 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-cache'});
    fs.createReadStream(f, {start: s, end: e}).pipe(res);
  } else {
    res.writeHead(200, {'Content-Type': type, 'Content-Length': size, 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-cache'});
    fs.createReadStream(f).pipe(res);
  }
}).listen(+port, '0.0.0.0', () => console.log(`http://localhost:${port}/`));
