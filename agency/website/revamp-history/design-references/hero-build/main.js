// The AiPreneurs hero build: the three chevron towers of the Monument, drawn as a plan, built floor by floor, then
// handed to the real film. One scene, render(t) pure. Built with the teardown kit; the geometry is fitted to frame 0
// of the real hero video (fit.json, screen coordinates of the 1920 x 1072 frame) so the cut lands on the real towers.
//
//   plan   0.0-4.0  dark blueprint plate; a scan line sweeps, drops a pin per tower, the outlines rise floor by floor
//   build  4.0-6.9  glass rises over the outlines while the plate turns into the real photograph
//   real   7.3-7.8  (ffmpeg) dissolve into the real video, which then plays
//
// Capture: node $SKILL/sims/capture.mjs hero-build --size 1920x1080 --dpr 1   (phone: --size 1080x1920 with ?config phone)
import * as THREE from 'three';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {runSim} from 'teardown-kit/runtime.js';
import {clamp01, easeInOutCubic, easeOutCubic, easeOutExpo, lerp, keyed} from 'teardown-kit/util.js';
import FIT from './fit.json';
import TL from './timeline.json';
import {PLATE_COLOR, PLATE_EDGE} from './plates/plates.js';

/* ---- frame and fit ------------------------------------------------------------------------------------------- */
const FW = 1920, FH = 1080;            // the film frame (the plate is the 1920 x 1072 video frame stretched to 1080)
const SY = FH / 1072;                  // fit.json y -> frame y
const FOV = 35;
const D = (FH / 2) / Math.tan(THREE.MathUtils.degToRad(FOV / 2)); // depth at which 1 world unit = 1 frame px
const DEPTH = 70;                      // how far the back (silhouette) polygon sits behind the front one
const FLOOR_PX = 12.7;                 // one floor, in frame px at the front plane (≈ 40 floors on the 505 px tower)
const MULLION_PX = 19;
const EMBER = new THREE.Color('#ff4a12');
const EMBER_SOFT = new THREE.Color('#ff9a4d');
const LABELS = ['Your store', 'Your ads', 'Your workflows'];

// Phone: a 9:16 window of the same frame (x 1000..1607.5), so the geometry is identical and the real video crops the same.
const VIEWS = {
  desk: {x0: 0, y0: 0, w: FW, h: FH},
  phone: {x0: 1000, y0: 0, w: FH * 9 / 16, h: FH},
};

const P = (p) => [p[0], p[1] * SY];
// world point for a frame-space point at a given depth (projects back to the same frame point)
const W = (sx, sy, depth) => new THREE.Vector3((sx - FW / 2) * depth / D, (FH / 2 - sy) * depth / D, -depth);

/** xs where the horizontal line y crosses the polygon (frame space), sorted; chords are consecutive pairs. */
function crossings(poly, y) {
  const xs = [];
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length];
    if ((a[1] <= y && b[1] > y) || (b[1] <= y && a[1] > y)) xs.push(a[0] + (y - a[1]) * (b[0] - a[0]) / (b[1] - a[1]));
  }
  return xs.sort((p, q) => p - q);
}
const chords = (poly, y) => { const xs = crossings(poly, y); const out = []; for (let i = 0; i + 1 < xs.length; i += 2) out.push([xs[i], xs[i + 1]]); return out; };
/** intervals of `outer` not covered by `inner` (both lists of [x0,x1]) */
function subtract(outer, inner) {
  let cur = outer.map((c) => c.slice());
  for (const [a, b] of inner) {
    const next = [];
    for (const [x0, x1] of cur) {
      if (b <= x0 || a >= x1) { next.push([x0, x1]); continue; }
      if (a > x0) next.push([x0, a]);
      if (b < x1) next.push([b, x1]);
    }
    cur = next;
  }
  return cur.filter(([a, b]) => b - a > 0.5);
}

/* ---- one tower ----------------------------------------------------------------------------------------------- */
function buildTower(fit, mats, clipPlane) {
  const back = ['TL', 'TRs', 'apexS', 'BRs', 'BL', 'knee'].map((k) => P(fit[k]));   // outer silhouette
  const front = ['TLf', 'TRs', 'apexS', 'BRs', 'BLf', 'kneeF'].map((k) => P(fit[k])); // the dark facade
  const frame = ['TRf', 'apexF', 'BRf'].map((k) => P(fit[k]));                       // the thin bright corner line
  const baseY = Math.max(...back.map((p) => p[1]));
  const topY = Math.min(...back.map((p) => p[1]));
  const height = baseY - topY;
  const floors = Math.round(height / FLOOR_PX);
  const g = new THREE.Group();

  // solid: front polygon on plane D, back polygon on plane D + DEPTH, six side quads
  const Dz = D + DEPTH;
  const F = front.map(([x, y]) => W(x, y, D));
  const B = back.map(([x, y]) => W(x, y, Dz));
  const pos = [], uv = [], groups = [];
  const tri = (a, b, c) => { for (const v of [a, b, c]) { pos.push(v.x, v.y, v.z); uv.push(v.x / MULLION_PX, v.y / FLOOR_PX); } };
  let start = 0;
  const group = (mat) => { groups.push([start, pos.length / 3 - start, mat]); start = pos.length / 3; };
  const faces = THREE.ShapeUtils.triangulateShape(F.map((v) => new THREE.Vector2(v.x, v.y)), []);
  for (const [a, b, c] of faces) tri(F[a], F[b], F[c]);
  group(0); // front glass
  const bfaces = THREE.ShapeUtils.triangulateShape(B.map((v) => new THREE.Vector2(v.x, v.y)), []);
  for (const [a, b, c] of bfaces) tri(B[c], B[b], B[a]);
  group(2); // back (hidden, dark)
  // sides: edge i runs front[i] -> front[i+1]; 0 top, 1-2 right (shadow), 3 base, 4-5 left (lit)
  const sideMat = [3, 2, 2, 2, 1, 1];
  for (let i = 0; i < 6; i++) {
    const j = (i + 1) % 6;
    tri(F[i], F[j], B[j]); tri(F[i], B[j], B[i]);
    group(sideMat[i]);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  for (const [s, c, m] of groups) geo.addGroup(s, c, m);
  geo.computeVertexNormals();
  {
    const n = geo.attributes.normal.array;
    const set = (s, c, v) => { for (let k = s; k < s + c; k++) { n[k * 3] = v[0]; n[k * 3 + 1] = v[1]; n[k * 3 + 2] = v[2]; } };
    const N = (x, y, z) => { const l = Math.hypot(x, y, z); return [x / l, y / l, z / l]; };
    const tilt = {0: N(0.05, 0.55, 1), 1: N(-0.9, 0.35, 0.6), 2: N(0.8, -0.3, 0.5), 3: N(0, 1, 0.3)};
    for (const [s, c, m] of groups) if (m in tilt) set(s, c, tilt[m]);
    geo.attributes.normal.needsUpdate = true;
  }
  const solid = new THREE.Mesh(geo, mats.solid);
  solid.frustumCulled = false;
  g.add(solid);

  // wireframe: outlines, connectors, floor chords (a hair behind their faces, so the glass occludes them as it rises)
  const line = (a, b, arr) => arr.push(a.x, a.y, a.z, b.x, b.y, b.z);
  const outline = [], floorsArr = [];
  const Fb = front.map(([x, y]) => W(x, y, D + 0.6));
  const Bb = back.map(([x, y]) => W(x, y, Dz + 0.6));
  for (let i = 0; i < 6; i++) { const j = (i + 1) % 6; line(Fb[i], Fb[j], outline); line(Bb[i], Bb[j], outline); line(Fb[i], Bb[i], outline); }
  // the corner frame line, drawn as outline too
  const Fr = frame.map(([x, y]) => W(x, y, D + 0.6));
  line(Fr[0], Fr[1], outline); line(Fr[1], Fr[2], outline);
  for (let k = 1; k < floors; k++) {
    const y = baseY - k * FLOOR_PX;
    const fc = chords(front, y), bc = chords(back, y);
    for (const [x0, x1] of fc) line(W(x0, y, D + 0.6), W(x1, y, D + 0.6), floorsArr);
    for (const [x0, x1] of subtract(bc, fc)) line(W(x0, y, Dz + 0.6), W(x1, y, Dz + 0.6), floorsArr);
  }
  const mk = (arr, mat) => { const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3)); const l = new THREE.LineSegments(lg, mat); l.frustumCulled = false; return l; };
  const railsArr = [];
  const Ff = front.map(([x, y]) => W(x, y, D - 0.6));
  const Bf = back.map(([x, y]) => W(x, y, Dz - 0.6));
  for (let i = 0; i < 6; i++) { const j = (i + 1) % 6; line(Ff[i], Ff[j], railsArr); line(Bf[i], Bf[j], railsArr); line(Ff[i], Bf[i], railsArr); }
  const Frf = frame.map(([x, y]) => W(x, y, D - 0.6));
  line(Frf[0], Frf[1], railsArr); line(Frf[1], Frf[2], railsArr);
  const wireOutline = mk(outline, mats.outline);
  const wireFloors = mk(floorsArr, mats.floors);
  const rails = mk(railsArr, mats.rails);
  g.add(wireOutline, wireFloors, rails);

  // the glass's leading edge: one chord of the silhouette, rebuilt every frame
  const edgeGeo = new THREE.BufferGeometry();
  edgeGeo.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(6 * 4), 3));
  const edge = new THREE.LineSegments(edgeGeo, mats.edge);
  edge.frustumCulled = false;
  g.add(edge);

  const base = [(back[3][0] + back[4][0]) / 2, baseY - 6]; // pin point: middle of the base
  return {
    group: g, solid, rails, wireOutline, wireFloors, edge, back, front, baseY, topY, height, floors, base, clipPlane,
    /** clip everything above frame y (a plane through the camera: points on it share a screen y) */
    clipAt(y) {
      const k = FH / 2 - y;
      clipPlane.normal.set(0, -D, -k).normalize();
      clipPlane.constant = 0;
    },
    setEdge(y, on) {
      const a = edgeGeo.attributes.position.array;
      a.fill(0);
      if (on) {
        const cs = chords(back, y).slice(0, 2);
        cs.forEach(([x0, x1], i) => { const p = W(x0, y, D - 1), q = W(x1, y, D - 1); a.set([p.x, p.y, p.z, q.x, q.y, q.z], i * 6); });
      }
      edgeGeo.attributes.position.needsUpdate = true;
      edge.visible = on;
    },
  };
}

/* ---- plate: the photograph behind everything, as blueprint or as itself ------------------------------------------ */
const PLATE_VERT = /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.9999, 1.0); }`;
const PLATE_FRAG = /* glsl */ `
  uniform sampler2D tColor, tEdge; uniform float uScan, uScanGlow, uReal, uEdgeBase; uniform vec2 uRes; uniform vec4 uCrop;
  varying vec2 vUv;
  const vec3 EMBER = vec3(1.0, 0.0684, 0.0060); // #ff4a12 in linear
  void main(){
    vec2 uv = uCrop.xy + vUv * uCrop.zw;
    vec3 col = texture2D(tColor, uv).rgb;
    float lum = dot(col, vec3(.2126, .7152, .0722));
    float edge = texture2D(tEdge, uv).r;
    // the plan: near-black, a cool ghost of the photo's shading, ember lines where the scan has passed
    vec3 base = vec3(.0025, .0032, .0045) + pow(lum, 1.4) * vec3(.012, .016, .022);
    float revealed = 1.0 - smoothstep(uScan - .004, uScan + .004, uv.x);
    float e = edge * mix(uEdgeBase, .42, revealed);
    vec3 plan = base + EMBER * e;
    vec2 px = uv * vec2(1920.0, 1080.0); vec2 gd = abs(fract(px / 96.0) - .5) * 96.0;
    float grid = 1.0 - smoothstep(0.4, 1.4, min(gd.x, gd.y));
    plan += vec3(.0035, .0042, .0055) * grid * (0.35 + 0.65 * revealed);
    float dxp = abs(uv.x - uScan) * 1920.0;
    plan += EMBER * (exp(-dxp * .5) * 0.8 + exp(-dxp * .06) * .05) * uScanGlow;
    gl_FragColor = vec4(mix(plan, col, uReal), 1.0);
  }`;

/* ---- the sim --------------------------------------------------------------------------------------------------- */
const DEFAULTS = {duration: TL.duration, fps: TL.fps, hud: {enabled: false}, director: {enabled: false}, view: 'desk'};

runSim(DEFAULTS, async ({cfg, canvas, capture}) => {
  const view = VIEWS[cfg.view] || VIEWS.desk;
  const renderer = new THREE.WebGLRenderer({canvas, antialias: true, preserveDrawingBuffer: true, powerPreference: 'high-performance'});
  renderer.toneMapping = THREE.NoToneMapping; // the plate must come out as the photograph, so the cut matches the video
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.localClippingEnabled = true;
  renderer.setClearColor(0x000000, 1);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(FOV, FW / FH, 1, 20000);
  camera.position.set(0, 0, 0);
  camera.lookAt(0, 0, -1);
  camera.setViewOffset(FW, FH, view.x0, view.y0, view.w, view.h);
  camera.updateProjectionMatrix();

  // plates are inlined as data URLs (tools/build.sh), so the page works from file:// in the capture
  const loader = new THREE.TextureLoader();
  const load = (f) => new Promise((res, rej) => loader.load(f, (t) => { t.colorSpace = THREE.SRGBColorSpace; t.minFilter = THREE.LinearFilter; t.generateMipmaps = false; res(t); }, undefined, rej));
  const [tColor, tEdge] = await Promise.all([load(PLATE_COLOR), load(PLATE_EDGE)]);
  tEdge.colorSpace = THREE.NoColorSpace;
  const plateMat = new THREE.ShaderMaterial({
    vertexShader: PLATE_VERT, fragmentShader: PLATE_FRAG, depthTest: false, depthWrite: false,
    uniforms: {tColor: {value: tColor}, tEdge: {value: tEdge}, uScan: {value: -0.1}, uScanGlow: {value: 0}, uReal: {value: 0}, uEdgeBase: {value: 0.05},
      uRes: {value: new THREE.Vector2(FW, FH)}, uCrop: {value: new THREE.Vector4(view.x0 / FW, 0, view.w / FW, view.h / FH)}},
  });
  const plate = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), plateMat);
  plate.frustumCulled = false;
  plate.renderOrder = -10;
  scene.add(plate);

  // environment for the glass: a sky with a bright horizon and a sun to the upper left
  const envData = new Uint8Array(256 * 128 * 4);
  for (let y = 0; y < 128; y++) for (let x = 0; x < 256; x++) {
    const v = y / 127, u = x / 255; // v 0 = zenith
    let r, g, b;
    if (v < 0.36) { const k = v / 0.36; r = lerp(0.08, 0.30, k); g = lerp(0.22, 0.50, k); b = lerp(0.58, 0.82, k); }
    else if (v < 0.52) { const k = (v - 0.36) / 0.16; r = lerp(0.30, 0.92, k); g = lerp(0.50, 0.94, k); b = lerp(0.82, 0.97, k); }
    else { const k = (v - 0.52) / 0.48; r = lerp(0.70, 0.12, k); g = lerp(0.72, 0.13, k); b = lerp(0.72, 0.12, k); }
    const cloud = Math.exp(-(((u - 0.35) * 2.2) ** 2 + ((v - 0.47) * 9) ** 2)) * 0.35;
    r += cloud; g += cloud; b += cloud;
    const sun = Math.exp(-(((u - 0.62) * 8) ** 2 + ((v - 0.2) * 10) ** 2)) * 0.5;
    r += sun; g += sun * 0.95; b += sun * 0.85;
    const i = (y * 256 + x) * 4;
    envData[i] = Math.min(255, r * 255); envData[i + 1] = Math.min(255, g * 255); envData[i + 2] = Math.min(255, b * 255); envData[i + 3] = 255;
  }
  const envTex = new THREE.DataTexture(envData, 256, 128, THREE.RGBAFormat);
  envTex.mapping = THREE.EquirectangularReflectionMapping; envTex.colorSpace = THREE.SRGBColorSpace; envTex.needsUpdate = true;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromEquirectangular(envTex).texture;
  scene.environment = env;
  scene.add(new THREE.HemisphereLight(0xdfe8f2, 0x1a1f22, 0.5));
  const sun = new THREE.DirectionalLight(0xfff2e0, 1.4);
  sun.position.set(-600, 900, 400);
  scene.add(sun);

  // glass: floor bands and mullions on a canvas, repeated by uv (uv = frame px / floor)
  const cv = document.createElement('canvas'); cv.width = 64; cv.height = 64;
  const cx = cv.getContext('2d');
  cx.fillStyle = '#f4f6f8'; cx.fillRect(0, 0, 64, 64);
  cx.fillStyle = '#2b3440'; cx.fillRect(0, 0, 64, 7);      // the floor slab line
  cx.fillStyle = '#9aa6b2'; cx.fillRect(0, 7, 64, 2);
  cx.fillStyle = '#6c7682'; cx.fillRect(0, 0, 2, 64);      // a mullion
  const glassTex = new THREE.CanvasTexture(cv); glassTex.wrapS = glassTex.wrapT = THREE.RepeatWrapping; glassTex.colorSpace = THREE.SRGBColorSpace; glassTex.anisotropy = 8;

  const towers = [];
  const mats = [];
  for (const name of ['t1', 't2', 't3']) {
    const plane = new THREE.Plane(new THREE.Vector3(0, -1, 0), 1e9);
    const clip = [plane];
    const m = {
      solid: [
        new THREE.MeshPhysicalMaterial({map: glassTex, color: 0x5d7389, metalness: 0.95, roughness: 0.12, envMapIntensity: 1.25, clearcoat: 1, clearcoatRoughness: 0.08, side: THREE.DoubleSide, clippingPlanes: clip}),
        new THREE.MeshStandardMaterial({map: glassTex, color: 0xdfe5ea, metalness: 0.5, roughness: 0.35, envMapIntensity: 1.1, side: THREE.DoubleSide, clippingPlanes: clip}),
        new THREE.MeshStandardMaterial({map: glassTex, color: 0x2a3745, metalness: 0.85, roughness: 0.2, envMapIntensity: 0.7, side: THREE.DoubleSide, clippingPlanes: clip}),
        new THREE.MeshStandardMaterial({color: 0xb9c1c8, roughness: 0.6, side: THREE.DoubleSide, clippingPlanes: clip}),
      ],
      rails: new THREE.LineBasicMaterial({color: 0xf3f5f7, transparent: true, opacity: 0, clippingPlanes: clip}),
      outline: new THREE.LineBasicMaterial({color: EMBER_SOFT, transparent: true, opacity: 1, clippingPlanes: clip}),
      floors: new THREE.LineBasicMaterial({color: EMBER, transparent: true, opacity: 0.5, clippingPlanes: clip}),
      edge: new THREE.LineBasicMaterial({color: 0xfff3e8, transparent: true, opacity: 1, depthTest: false}),
    };
    mats.push(m);
    const t = buildTower(FIT[name], m, plane);
    towers.push(t);
    scene.add(t.group);
  }

  // post: bloom for the ember lines in the plan, off once the photograph is back
  const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(4, 4, {type: THREE.HalfFloatType, samples: 4}));
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), 0.75, 0.45, 0.18);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  // pins
  const app = document.getElementById('app');
  const pinsEl = document.createElement('div');
  pinsEl.id = 'pins';
  app.appendChild(pinsEl);
  const pins = towers.map((t, i) => {
    const el = document.createElement('div');
    el.className = 'pin';
    el.innerHTML = `<i class="pin__dot"></i><i class="pin__ring"></i><span class="pin__lead"></span><span class="pin__label"><b>0${i + 1}</b><i>${LABELS[i]}</i></span>`;
    pinsEl.appendChild(el);
    return {el, dot: el.querySelector('.pin__dot'), ring: el.querySelector('.pin__ring'), lead: el.querySelector('.pin__lead'), label: el.querySelector('.pin__label'), text: el.querySelector('.pin__label i'), full: LABELS[i]};
  });
  const PHONE = cfg.view === 'phone';
  const LEADS = PHONE ? [-56, -130, -204] : [44, 92, 44]; // leader length (px of frame); negative = up. The label sits at its end.
  if (PHONE) pins[2].label.classList.add('pin__label--left');

  // canvas size follows the viewport; frame px -> canvas px
  let scale = 1;
  const resize = () => {
    const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight;
    renderer.setPixelRatio(capture ? 1 : Math.min(devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    composer.setPixelRatio(capture ? 1 : Math.min(devicePixelRatio || 1, 2));
    composer.setSize(w, h);
    scale = w / view.w;
    pinsEl.style.fontSize = `${scale}px`;
    pins.forEach((p, i) => {
      const [x, y] = towers[i].base;
      p.el.style.left = `${(x - view.x0) * scale}px`;
      p.el.style.top = `${(y - view.y0) * scale}px`;
      p.el.style.transform = `scale(${scale})`;
      p.el.style.transformOrigin = '0 0';
    });
  };

  // scan: frame x as a function of time; pins drop when it passes each base
  const scanX = (t) => lerp(-0.04, 1.04, easeInOutCubic((t - TL.scan.start) / (TL.scan.end - TL.scan.start)));
  const pinTimes = towers.map((tw) => {
    const fx = tw.base[0] / FW;
    let lo = TL.scan.start, hi = TL.scan.end;
    for (let i = 0; i < 40; i++) { const mid = (lo + hi) / 2; if (scanX(mid) < fx) lo = mid; else hi = mid; }
    return lo;
  });

  const render = (t) => {
    const u = plateMat.uniforms;
    // plate
    const scanning = t >= TL.scan.start && t <= TL.scan.end + 0.35;
    u.uScan.value = t < TL.scan.start ? -0.1 : t > TL.scan.end ? 1.1 : scanX(t);
    u.uScanGlow.value = scanning ? (t > TL.scan.end ? 1 - clamp01((t - TL.scan.end) / 0.35) : 1) : 0;
    u.uReal.value = easeInOutCubic((t - TL.real.start) / (TL.real.end - TL.real.start));
    bloom.strength = lerp(0.75, 0, clamp01((t - TL.bloomOff.start) / (TL.bloomOff.end - TL.bloomOff.start)));
    const wireFade = 1 - easeInOutCubic((t - TL.wireOut.start) / (TL.wireOut.end - TL.wireOut.start));

    towers.forEach((tw, i) => {
      // plan: outlines rise floor by floor
      const r = clamp01((t - TL.rise.starts[i]) / TL.rise.dur);
      const riseFloors = Math.floor(easeOutCubic(r) * tw.floors + 1e-6);
      // build: glass rises smoothly, slightly ahead at the end
      const gp = easeInOutCubic((t - TL.glass.starts[i]) / TL.glass.dur);
      const glassY = tw.baseY - gp * (tw.height + 2);
      const wireY = tw.baseY - riseFloors * FLOOR_PX;
      const on = r > 0;
      tw.wireOutline.visible = on; tw.wireFloors.visible = on;
      mats[i].outline.opacity = wireFade;
      mats[i].floors.opacity = 0.5 * wireFade;
      tw.solid.visible = gp > 0;
      tw.rails.visible = gp > 0;
      mats[i].rails.opacity = 0.85 * clamp01((gp - 0.05) / 0.2);
      // one clip plane per tower: the wire uses it while rising, then the glass takes it over
      tw.clipAt(gp > 0 ? Math.max(glassY, wireY - 1e9 * 0) : wireY);
      // the wire must stay whole once risen: the glass clip only applies to the solid, so split planes by material
      if (gp > 0) { tw.clipAt(glassY); mats[i].outline.clippingPlanes = null; mats[i].floors.clippingPlanes = null; }
      else { mats[i].outline.clippingPlanes = [tw.clipPlane]; mats[i].floors.clippingPlanes = [tw.clipPlane]; }
      const edgeOn = gp > 0 && gp < 1;
      tw.setEdge(glassY, edgeOn);
      mats[i].edge.opacity = edgeOn ? 0.9 * (1 - clamp01((gp - 0.9) / 0.1)) : 0;

      // pin
      const p = pins[i];
      const pt = t - pinTimes[i];
      const out = 1 - easeInOutCubic((t - TL.pinsOut.start) / (TL.pinsOut.end - TL.pinsOut.start));
      const vis = pt > 0 ? out : 0;
      p.el.style.opacity = vis.toFixed(3);
      p.dot.style.transform = `scale(${easeOutCubic(pt / 0.35).toFixed(3)})`;
      const ring = clamp01(pt / 0.9);
      p.ring.style.opacity = (0.7 * (1 - ring)).toFixed(3);
      p.ring.style.transform = `scale(${(0.4 + 2.2 * easeOutCubic(ring)).toFixed(3)})`;
      const lead = easeOutCubic((pt - 0.15) / 0.4);
      const L = Math.abs(LEADS[i]);
      p.lead.style.height = `${(lead * L).toFixed(1)}px`;
      p.lead.style.top = LEADS[i] < 0 ? `${-lead * L}px` : '6px';
      p.label.style.top = `${LEADS[i] < 0 ? LEADS[i] - 6 : LEADS[i] + 6}px`;
      const chars = Math.round(clamp01((pt - 0.4) / 0.45) * p.full.length);
      p.text.textContent = p.full.slice(0, chars);
      p.label.style.opacity = pt > 0.4 ? 1 : 0;
    });
    composer.render();
    return {};
  };

  resize();
  return {render, resize};
});
