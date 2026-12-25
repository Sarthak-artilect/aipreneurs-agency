// Build a client preview, serve it, and screenshot pages at 1440 and 390. Used by the critic agent.
// Usage: node engine/tools/snap.js <slug> <page...>   pages: keys of clients/<slug>/client.json "pages" (or a /path)
import { build, preview } from 'vite';
import { spawn } from 'node:child_process';
import { readFileSync } from 'node:fs';
import path from 'node:path';
const [slug, ...pages] = process.argv.slice(2);
const root = path.resolve(`clients/${slug}/preview`);
const client = JSON.parse(readFileSync(path.resolve(`clients/${slug}/client.json`), 'utf8'));
const routes = Object.fromEntries(Object.entries(client.pages).map(([k, p]) => [k, p.route]));
await build({ root, configFile: path.join(root, 'vite.config.js'), logLevel: 'warn' });
const server = await preview({ root, configFile: path.join(root, 'vite.config.js'), preview: { port: 4317, strictPort: false } });
const base = server.resolvedUrls.local[0].replace(/\/$/, '');
const out = path.resolve(`clients/${slug}/audit/preview-shots`);
const targets = (pages.length ? pages : Object.keys(routes)).map((p) => `${p}=${base}${routes[p] || p}`);
// Must be async: a synchronous child would block this process, and with it the preview server.
const code = await new Promise((resolve) => spawn('node', [path.resolve('engine/tools/shoot.js'), out, ...targets], { stdio: 'inherit' }).on('exit', resolve));
await server.close();
process.exit(code ?? 1);
