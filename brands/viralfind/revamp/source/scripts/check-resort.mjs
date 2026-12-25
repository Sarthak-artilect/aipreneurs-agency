import fs from 'node:fs';
const s = JSON.parse(fs.readFileSync(new URL('../../source/facts/samples.json', import.meta.url)));
const v = s.flatMap((n) => n.videos.map((x) => ({ ...x, niche: n.niche })));
const x = (a) => a.views / a.usual;
const f = (a) => `${a.handle} ${a.views}K ${x(a).toFixed(1)}x`;
console.log('views  :', [...v].sort((a, b) => b.views - a.views).slice(0, 6).map(f));
console.log('outlier:', [...v].sort((a, b) => x(b) - x(a)).slice(0, 6).map(f));
