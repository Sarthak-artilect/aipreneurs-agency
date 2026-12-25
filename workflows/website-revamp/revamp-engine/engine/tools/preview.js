// Run or build a client preview with Vite.
// Usage: node engine/tools/preview.js <dev|build> <slug>     (npm run dev -- <slug>, npm run build -- <slug>)
import { build, createServer } from 'vite';
import path from 'node:path';
const [mode, slug] = process.argv.slice(2);
if (!['dev', 'build'].includes(mode) || !slug) { console.error('Usage: preview.js <dev|build> <slug>'); process.exit(1); }
const root = path.resolve(`clients/${slug}/preview`);
const configFile = path.join(root, 'vite.config.js');
if (mode === 'build') {
  await build({ root, configFile });
} else {
  const server = await createServer({ root, configFile });
  await server.listen();
  server.printUrls();
}
