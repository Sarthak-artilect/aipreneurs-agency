#!/usr/bin/env node
// render-galaxy.mjs: The AiPreneurs three-armed galaxy, rendered from code (DESIGN-DIRECTION §4.11, §4.14).
//
//   node engine/tools/render-galaxy.mjs                  render master, encode 1000 + 720 + poster, verify
//   node engine/tools/render-galaxy.mjs --sheet out.png  quick look: 12 frames across the loop, no encode (--big: one 1000² frame)
//   node engine/tools/render-galaxy.mjs --verify         re-verify the existing mp4 files only
//   --out <dir>  output folder (default clients/the-aipreneurs/preview/public/media)
//
// Why the loop is exact: every particle has twins at ±120°, so the disc maps onto itself after a 120° turn.
// Disc layer turns 120° in 15 s, core sparks 240°. Both are whole periods, so frame 360 = frame 0.
import {spawn, spawnSync} from 'node:child_process';
import {mkdtempSync, rmSync, statSync, mkdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const flag = n => process.argv.includes(n);
const arg = (n, d) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : d; };
const OUT = arg('--out', join(ROOT, 'clients/the-aipreneurs/preview/public/media'));

// ---- spec ------------------------------------------------------------------------------------
const FPS = 24, N = 360;                 // 15 s
const M = 1400;                          // master size, supersamples both deliveries
const TARGETS = [
  {name: 'galaxy-1000.mp4', size: 1000, max: 1.2e6},
  {name: 'galaxy-720.mp4', size: 720, max: 5e5},
];
const POSTER = {name: 'galaxy-poster.webp', size: 1000, max: 40e3};
const CRFS = [26, 27, 28, 29, 30];       // recipe range: the lowest that fits wins

// ---- look ------------------------------------------------------------------------------------
const TAU = Math.PI * 2, THIRD = TAU / 3;
const TILT = 50 * Math.PI / 180;         // recipe
const ROLL = -24 * Math.PI / 180;        // long axis on a diagonal: the disc fills more of the square
const PER_ARM = 9000;                    // recipe
const SPARKS_PER_ARM = 420;              // separate layer, bright, turns 240°
const WIND = 3.5;                        // total sweep of an arm, radians
const SCALE = M * .475;                  // r = 1 in pixels
const SHUTTER = 5;                       // motion-blur samples across a 288° shutter
const EXPOSURE = 1.0;
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
const EMBER = hex('#FF4A12'), AMBER = hex('#FF9A4D'), PALE = hex('#FFF3E8'), MINT = hex('#B7E2C7');
const STOPS = [[.06, EMBER], [.18, AMBER], [.36, PALE], [.58, MINT], [1.1, MINT]];

// Mulberry32: same seed, same galaxy, every run.
let seed = 0x7A1B;
const rnd = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-9)) * Math.cos(TAU * rnd());
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const colorAt = r => {
  for (let i = 1; i < STOPS.length; i++) if (r <= STOPS[i][0]) {
    const [r0, c0] = STOPS[i - 1], [r1, c1] = STOPS[i], t = smooth(r0, r1, r);
    return c0.map((v, k) => v + (c1[k] - v) * t);
  }
  return MINT;
};
const armAngle = r => -WIND * Math.log(1 + 3.2 * r) / Math.log(1 + 3.2 * .96);  // log spiral; outer lags, so the arms trail

// ---- particles -------------------------------------------------------------------------------
// [r, angle, z, brightness, red, green, blue, kernel radius (0 = bilinear point), layer]
const P = [];
const push = (r, a, z, b, c, k, layer) => { for (let t = 0; t < 3; t++) P.push(r, a + t * THIRD, z, b, c[0], c[1], c[2], k, layer); };
// Knots: small star clusters along the arm, so the arm has rhythm instead of even grain.
const KNOTS = Array.from({length: 22}, () => { const r = .16 + .78 * rnd(); return [r, -(rnd() * .9) * (.10 + .34 * r)]; });
for (let i = 0; i < PER_ARM; i++) {
  const u = rnd(); let r = .06 + .9 * Math.pow(u, .75);
  const taper = 1 - .5 * smooth(.6, .96, r);                    // blade: wide in the middle, sharp at the tip
  const w = (.10 + .34 * r) * taper;
  // Chevron section: crisp leading edge, long feathered trailing edge.
  let off = rnd() < .42 ? Math.abs(gauss()) * w * .17 : Math.log(1 - rnd() * .97) * w * .9;
  const kind = rnd();
  const haze = kind < .08, knot = kind > .86;                   // a little dust between arms for depth; 14 % in knots
  if (knot) { const K = KNOTS[(rnd() * KNOTS.length) | 0]; r = Math.min(.96, K[0] + gauss() * .014); off = K[1] + gauss() * .022; }
  const a = armAngle(r) + (haze ? (rnd() - .5) * THIRD : off);
  const z = gauss() * (.012 + .10 * Math.exp(-r * r * 26));     // thin disc, rounder bulge
  const fall = (1 - r * .28) * smooth(.97, .74, r) * .8 + .2 * smooth(.97, .9, r);
  const edge = 1 - .78 * smooth(0, 1, -off / (w * 1.7 + 1e-6));  // light gathers on the leading edge
  const b = (.2 + .8 * Math.pow(rnd(), 3)) * fall * (haze ? .35 : 1) * edge * (knot ? 1.5 : 1);
  const c = colorAt(r + gauss() * .05);
  const big = rnd() < (haze ? .01 : .035);
  push(r, a, z, big ? b * 1.7 : b, c, big ? .85 + .55 * rnd() : 0, 0);
}
for (let i = 0; i < SPARKS_PER_ARM; i++) {
  const r = .03 + .3 * Math.pow(rnd(), 1.5);
  const a = armAngle(r) + gauss() * .34;
  const c = rnd() < .5 ? PALE : AMBER;
  push(r, a, gauss() * .012, .5 + 2.2 * Math.pow(rnd(), 4), c, .8 + .7 * rnd(), 1);
}
const COUNT = P.length / 9, D = Float64Array.from(P);

// ---- frame -----------------------------------------------------------------------------------
const cT = Math.cos(TILT), sT = Math.sin(TILT), cR = Math.cos(ROLL), sR = Math.sin(ROLL);
const STAR_GAIN = 2.7, cx = M / 2;
const glowDown = 4, G = M >> 2;
const buf = new Float32Array(M * M * 3), small = new Float32Array(G * G * 3), wide = new Float32Array(G * G * 3), tmp = new Float32Array(G * G * 3);
const bytes = Buffer.alloc(M * M * 3);

// Soft ember core in the plane of the disc. Static, so computed once.
const core = new Float32Array(M * M * 3);
for (let y = 0; y < M; y++) for (let x = 0; x < M; x++) {
  const dx = (x - cx) / SCALE, dy = (y - cx) / SCALE;
  const u = dx * cR + dy * sR, v = (-dx * sR + dy * cR) / Math.max(cT, .78);
  const d = u * u + v * v, i = (y * M + x) * 3;
  const pin = Math.exp(-d * 260), bulge = Math.exp(-d * 34), halo = Math.exp(-d * 6) * smooth(.8, .2, Math.sqrt(d));
  core[i] = 1.25 * pin + .7 * bulge + .07 * halo;
  core[i + 1] = 1.0 * pin + .2 * bulge + .018 * halo;
  core[i + 2] = .78 * pin + .05 * bulge + .004 * halo;
}

function splatPoint(px, py, r, g, b) {
  const ix = px | 0, iy = py | 0;
  if (ix < 1 || iy < 1 || ix >= M - 2 || iy >= M - 2) return;
  const fx = px - ix, fy = py - iy, o = (iy * M + ix) * 3;
  const w0 = (1 - fx) * (1 - fy), w1 = fx * (1 - fy), w2 = (1 - fx) * fy, w3 = fx * fy;
  buf[o] += r * w0; buf[o + 1] += g * w0; buf[o + 2] += b * w0;
  buf[o + 3] += r * w1; buf[o + 4] += g * w1; buf[o + 5] += b * w1;
  const o2 = o + M * 3;
  buf[o2] += r * w2; buf[o2 + 1] += g * w2; buf[o2 + 2] += b * w2;
  buf[o2 + 3] += r * w3; buf[o2 + 4] += g * w3; buf[o2 + 5] += b * w3;
}
function splatSoft(px, py, rad, r, g, b) {
  const R = Math.ceil(rad * 2), ix = Math.round(px), iy = Math.round(py), k = 1 / (Math.PI * 2 * rad * rad) * 3;
  if (ix < R || iy < R || ix >= M - R || iy >= M - R) return;
  for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) {
    const dx = ix + x - px, dy = iy + y - py, w = Math.exp(-(dx * dx + dy * dy) / (rad * rad)) * k, o = ((iy + y) * M + ix + x) * 3;
    buf[o] += r * w; buf[o + 1] += g * w; buf[o + 2] += b * w;
  }
}
function boxBlur(a, rad) {                 // 3-pass box per axis, a cheap Gaussian
  for (let pass = 0; pass < 3; pass++) {
    for (let c = 0; c < 3; c++) {
      for (let y = 0; y < G; y++) {        // horizontal, a -> tmp
        let s = 0, row = y * G;
        for (let x = -rad; x <= rad; x++) s += a[(row + Math.min(G - 1, Math.max(0, x))) * 3 + c];
        for (let x = 0; x < G; x++) { tmp[(row + x) * 3 + c] = s / (2 * rad + 1); s += a[(row + Math.min(G - 1, x + rad + 1)) * 3 + c] - a[(row + Math.max(0, x - rad)) * 3 + c]; }
      }
      for (let x = 0; x < G; x++) {        // vertical, tmp -> a
        let s = 0;
        for (let y = -rad; y <= rad; y++) s += tmp[(Math.min(G - 1, Math.max(0, y)) * G + x) * 3 + c];
        for (let y = 0; y < G; y++) { a[(y * G + x) * 3 + c] = s / (2 * rad + 1); s += tmp[(Math.min(G - 1, y + rad + 1) * G + x) * 3 + c] - tmp[(Math.max(0, y - rad) * G + x) * 3 + c]; }
      }
    }
  }
}
function renderFrame(f) {
  buf.fill(0);
  for (let s = 0; s < SHUTTER; s++) {
    const th = (f + (s / SHUTTER) * .8) / N * THIRD;
    for (let i = 0; i < D.length; i += 9) {
      const r = D[i], a = D[i + 1] + th * (D[i + 8] ? 2 : 1), z = D[i + 2], e = D[i + 3] * STAR_GAIN / SHUTTER;
      const X = r * Math.cos(a), Y = r * Math.sin(a) * cT + z * sT;
      const px = cx + SCALE * (X * cR - Y * sR), py = cx + SCALE * (X * sR + Y * cR);
      const k = D[i + 7];
      if (k) splatSoft(px, py, k, D[i + 4] * e, D[i + 5] * e, D[i + 6] * e);
      else splatPoint(px, py, D[i + 4] * e, D[i + 5] * e, D[i + 6] * e);
    }
  }
  // Gas: the arms' own light, blurred twice.
  small.fill(0);
  for (let y = 0; y < M; y++) { const gy = Math.min(G - 1, (y / glowDown) | 0); for (let x = 0; x < M; x++) {
    const gx = Math.min(G - 1, (x / glowDown) | 0), q = (y * M + x) * 3, o = (gy * G + gx) * 3;
    small[o] += buf[q]; small[o + 1] += buf[q + 1]; small[o + 2] += buf[q + 2]; } }
  wide.set(small);
  boxBlur(small, 2); boxBlur(wide, 8);
  for (let y = 0; y < M; y++) {
    const fy = Math.min(G - 1.001, Math.max(0, y / glowDown - .5)), gy = fy | 0, ty = fy - gy;
    for (let x = 0; x < M; x++) {
      const fx = Math.min(G - 1.001, Math.max(0, x / glowDown - .5)), gx = fx | 0, tx = fx - gx, q = (y * M + x) * 3;
      const o = (gy * G + gx) * 3, o1 = o + 3, o2 = o + G * 3, o3 = o2 + 3;
      const w0 = (1 - tx) * (1 - ty), w1 = tx * (1 - ty), w2 = (1 - tx) * ty, w3 = tx * ty;
      let m = 0, R = 0, Gr = 0, B = 0;
      for (let c = 0; c < 3; c++) {
        const near = small[o + c] * w0 + small[o1 + c] * w1 + small[o2 + c] * w2 + small[o3 + c] * w3;
        const far = wide[o + c] * w0 + wide[o1 + c] * w1 + wide[o2 + c] * w2 + wide[o3 + c] * w3;
        const v = (buf[q + c] + near * GAS_NEAR + far * GAS_FAR + core[q + c]) * EXPOSURE;
        if (c === 0) R = v; else if (c === 1) Gr = v; else B = v;
        if (v > m) m = v;
      }
      // Hue-keeping tone curve, so ember stays ember instead of clipping to yellow.
      const t = m > 0 ? (1 - Math.exp(-m)) / m : 0;
      const put = (ch, v) => { const out = .75 * v * t + .25 * (1 - Math.exp(-v)); const toe = Math.max(0, out - .012) / .988; bytes[q + ch] = Math.min(255, Math.round(Math.pow(toe, .92) * 255)); };
      put(0, R); put(1, Gr); put(2, B);
    }
  }
  return bytes;
}
const GAS_NEAR = .16, GAS_FAR = .22;

// ---- helpers ---------------------------------------------------------------------------------
const write = (s, b) => s.write(b) ? null : new Promise(r => s.once('drain', r));
const close = (p, s) => { s.end(); return new Promise(r => p.on('close', r)); };
const pipeRaw = args => spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', `${M}x${M}`, '-r', String(FPS), '-i', '-', ...args], {stdio: ['pipe', 'inherit', 'inherit']});

async function sheet(path) {
  const big = flag("--big"); const ff = pipeRaw(["-vf", big ? "scale=1000:1000:flags=lanczos" : "scale=480:480:flags=lanczos,tile=4x3:padding=4:color=0x222222", '-frames:v', '1', path]);
  for (let i = 0; i < (big ? 1 : 12); i++) await write(ff.stdin, renderFrame(i * 10));  // 120 frames ÷ 12: a third of the loop's motion
  await close(ff, ff.stdin);
  console.log('sheet', path);
}
function encode(master, t, crf, path) {
  const vf = `scale=${t.size}:${t.size}:flags=lanczos:out_color_matrix=bt709:out_range=tv,format=yuv420p,setsar=1`;
  const r = spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', master, '-vf', vf, '-c:v', 'libx264', '-preset', 'veryslow', '-crf', String(crf), '-tune', 'film',
    '-x264-params', `keyint=${N}:min-keyint=${N}:scenecut=0:aq-mode=3:zones=0,0,b=0.6/344,359,b=1.3`,
    '-pix_fmt', 'yuv420p', '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
    '-movflags', '+faststart', '-an', path], {stdio: 'inherit'});
  if (r.status) throw new Error('ffmpeg failed');
  return statSync(path).size;
}
// Decoded luma, step by step, wrap included: the seam must look like any other neighbouring pair.
async function verify(path, size) {
  const frame = size * size * 3 / 2, ff = spawn('ffmpeg', ['-v', 'error', '-i', path, '-f', 'rawvideo', '-pix_fmt', 'yuv420p', '-'], {stdio: ['ignore', 'pipe', 'inherit']});
  let pend = Buffer.alloc(0), prev = null, first = null, n = 0, cornerMax = 0; const steps = [];
  const psnr = (a, b) => { let e = 0; for (let i = 0; i < size * size; i++) { const d = a[i] - b[i]; e += d * d; } return e ? 10 * Math.log10(255 * 255 / (e / (size * size))) : 99; };
  for await (const chunk of ff.stdout) {
    pend = pend.length ? Buffer.concat([pend, chunk]) : chunk;
    while (pend.length >= frame) {
      const cur = Buffer.from(pend.subarray(0, frame)); pend = pend.subarray(frame);
      if (!first) first = cur;
      if (prev) steps.push(psnr(prev, cur));
      for (let y = 0; y < size * .06; y++) for (let x = 0; x < size * .06; x++) cornerMax = Math.max(cornerMax, cur[y * size + x], cur[y * size + size - 1 - x], cur[(size - 1 - y) * size + x], cur[(size - 1 - y) * size + size - 1 - x]);
      prev = cur; n++;
    }
  }
  const seam = psnr(prev, first), sorted = [...steps].sort((a, b) => a - b);
  return {path, frames: n, seam: +seam.toFixed(2), median: +sorted[sorted.length >> 1].toFixed(2), min: +sorted[0].toFixed(2), cornerLumaMax: cornerMax};
}
const probe = p => spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'stream=codec_name,pix_fmt,width,height,nb_frames,r_frame_rate,color_space,codec_type:format=duration', '-of', 'compact', p], {encoding: 'utf8'}).stdout.trim();

// ---- main ------------------------------------------------------------------------------------
async function main() {
  if (flag('--sheet')) return sheet(arg('--sheet'));
  mkdirSync(OUT, {recursive: true});
  if (!flag('--verify')) {
    console.log(`${COUNT} particles, ${N} frames at ${M}² master`);
    const tmpd = mkdtempSync(join(tmpdir(), 'galaxy-')), master = join(tmpd, 'master.mkv');
    const ff = pipeRaw(['-c:v', 'ffv1', '-level', '3', '-pix_fmt', 'gbrp', '-g', '1', master]);
    let first = null, step = 0, t0 = Date.now();
    for (let f = 0; f < N; f++) {
      const b = renderFrame(f);
      if (!f) first = Buffer.from(b);
      await write(ff.stdin, b);
      if (f % 60 === 0) console.log(`frame ${f} ${((Date.now() - t0) / 1000) | 0}s`);
    }
    // Frame 360 is the next one after the last: it has to be frame 0.
    const wrap = renderFrame(N); let maxd = 0, diff = 0;
    for (let i = 0; i < wrap.length; i++) { const d = Math.abs(wrap[i] - first[i]); if (d) diff++; if (d > maxd) maxd = d; }
    await close(ff, ff.stdin);
    console.log(`master: frame 360 vs frame 0: max channel difference ${maxd}, ${diff} of ${wrap.length} channel values differ`);
    for (const t of TARGETS) {
      const path = join(OUT, t.name); let done = false;
      for (const crf of CRFS) { const s = encode(master, t, crf, path); console.log(`${t.name} crf ${crf}: ${s} bytes`); if (s <= t.max) { done = true; break; } }
      if (!done) throw new Error(`${t.name} over budget at the top of the CRF range`);
    }
    const posterPath = join(OUT, POSTER.name);
    for (const q of [82, 76, 70, 64, 58, 52, 46, 40]) {
      spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', master, '-frames:v', '1', '-vf', `scale=${POSTER.size}:${POSTER.size}:flags=lanczos`, '-c:v', 'libwebp', '-quality', String(q), '-compression_level', '6', posterPath], {stdio: 'inherit'});
      const s = statSync(posterPath).size; console.log(`${POSTER.name} q ${q}: ${s} bytes`);
      if (s <= POSTER.max) break;
    }
    rmSync(tmpd, {recursive: true, force: true});
  }
  for (const t of TARGETS) { const path = join(OUT, t.name); console.log(JSON.stringify(await verify(path, t.size))); console.log(probe(path)); }
}
await main();
