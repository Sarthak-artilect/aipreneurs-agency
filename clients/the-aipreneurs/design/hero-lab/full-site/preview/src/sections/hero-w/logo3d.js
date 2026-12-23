// The mark as an object (v3, owner's brief 2026-12-23 §4): the three chevrons of the real logo, extruded with a soft
// bevel, in the brand's own greens (tokens.css: band-3 #004a30 at the foot, kit green #007049 through the body, the
// logo's green on black #05a862 toward the top edge), under a room light with a clear coat on top. No glow, no neon, no
// particles, no spinning: it rests, breathes very slightly, and turns a few degrees toward the pointer.
// Geometry from hero-d/mark.js (the SVG's own points, centred, y up). Lean on purpose: three.js core and the room
// environment only, no post-processing; the whole thing is one mesh.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { buildMark, VIEW } from '../hero-d/mark.js';

const DEEP = new THREE.Color('#004a30'), KIT = new THREE.Color('#007049'), LIVE = new THREE.Color('#05a862');
const DEPTH = 20, BEVEL = 3.2;
// the rest pose: turned a few degrees so the walls and the bevel read (a dead-front view hides the object's depth)
const RX0 = .10, RY0 = -.30;

const shapeOf = (pts) => { const s = new THREE.Shape(); s.moveTo(pts[0][0], pts[0][1]); for (let k = 1; k < pts.length; k++) s.lineTo(pts[k][0], pts[k][1]); s.closePath(); return s; };

function buildGeometry() {
  const parts = buildMark().map((c) => new THREE.ExtrudeGeometry(shapeOf(c.outline), {
    depth: DEPTH, bevelEnabled: true, bevelThickness: BEVEL, bevelSize: BEVEL * .8, bevelOffset: -.3, bevelSegments: 6, curveSegments: 2,
  }));
  // one geometry, centred on its depth; the colour of every vertex comes from its height (the brand gradient)
  const geo = mergeGeometries(parts);
  geo.translate(0, 0, -DEPTH / 2);
  geo.computeVertexNormals();
  const pos = geo.attributes.position, col = new Float32Array(pos.count * 3), c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const t = THREE.MathUtils.clamp((pos.getY(i) + VIEW.h / 2) / VIEW.h, 0, 1); // 0 foot, 1 head
    if (t < .5) c.copy(DEEP).lerp(KIT, t / .5); else c.copy(KIT).lerp(LIVE, (t - .5) / .5 * .55);
    col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return geo;
}

/** Merge non-indexed extrude geometries (position + normal + uv) without the addons' utils. */
function mergeGeometries(list) {
  const flat = list.map((g) => g.toNonIndexed());
  const n = flat.reduce((s, g) => s + g.attributes.position.count, 0);
  const out = new THREE.BufferGeometry();
  for (const name of ['position', 'normal', 'uv']) {
    const size = flat[0].attributes[name].itemSize, arr = new Float32Array(n * size); let o = 0;
    for (const g of flat) { arr.set(g.attributes[name].array, o); o += g.attributes[name].array.length; }
    out.setAttribute(name, new THREE.BufferAttribute(arr, size));
  }
  flat.forEach((g) => g.dispose()); list.forEach((g) => g.dispose());
  return out;
}

export function createLogo(canvas, { reduced = false, still = false } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance', preserveDrawingBuffer: still });
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = .98;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 10, 3000); camera.position.set(0, 0, 440); camera.lookAt(0, 0, 0);
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture; pmrem.dispose();
  scene.environmentIntensity = .38;

  const mat = new THREE.MeshPhysicalMaterial({
    vertexColors: true, color: 0xffffff, metalness: .06, roughness: .34, clearcoat: .7, clearcoatRoughness: .26, reflectivity: .5, envMapIntensity: .38, flatShading: false,
  });
  const mesh = new THREE.Mesh(buildGeometry(), mat);
  const group = new THREE.Group(); group.add(mesh); scene.add(group);
  // light: one key from the top left, a cool fill from the right, a little from below so the lower arms are not dead
  scene.add(new THREE.HemisphereLight(0xffffff, 0x062c1b, .55));
  const key = new THREE.DirectionalLight(0xffffff, 1.35); key.position.set(-160, 240, 260); scene.add(key);
  const fill = new THREE.DirectionalLight(0xe8fff2, .35); fill.position.set(260, -60, 180); scene.add(fill);
  const rim = new THREE.DirectionalLight(0xffffff, .4); rim.position.set(80, 140, -240); scene.add(rim);

  let W = 0, H = 0;
  function size() {
    const r = canvas.getBoundingClientRect(); const w = Math.max(1, Math.round(r.width)), h = Math.max(1, Math.round(r.height));
    if (w === W && h === H) return; W = w; H = h;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    // the mark fills about 80 % of the box's height, whatever the box is
    const vis = 2 * 440 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    group.scale.setScalar((vis * .78) / VIEW.h);
  }
  const ro = new ResizeObserver(() => { size(); if (!running) draw(0); }); ro.observe(canvas);

  // motion: a slow breath and a turn toward the pointer; everything eased, nothing spins
  let px = 0, py = 0, rx = RX0, ry = RY0, t = 0, running = false, rafId = 0, last = 0;
  const setPointer = (x, y) => { px = THREE.MathUtils.clamp(x, -.5, .5); py = THREE.MathUtils.clamp(y, -.5, .5); };
  function draw(dt) {
    t += dt;
    const tx = RX0 - py * .34 + Math.sin(t * .5) * .03, ty = RY0 + px * .62 + Math.sin(t * .37) * .06, k = 1 - Math.exp(-dt * 6);
    rx += (tx - rx) * k; ry += (ty - ry) * k;
    group.rotation.set(rx, ry, 0); group.position.y = Math.sin(t * .8) * 2.2;
    canvas.parentElement?.style.setProperty('--sh', (1 - Math.sin(t * .8) * .02).toFixed(3));
    renderer.render(scene, camera);
  }
  function frame(now) { if (!running) return; rafId = 0; const dt = Math.min(.05, Math.max(0, (now - last) / 1000)); last = now; draw(dt); rafId = requestAnimationFrame(frame); }
  function start() { if (running || reduced) return; running = true; last = performance.now(); if (rafId) cancelAnimationFrame(rafId); rafId = requestAnimationFrame(frame); }
  function stop() { running = false; if (rafId) cancelAnimationFrame(rafId); rafId = 0; }

  size();
  const ready = new Promise((res) => requestAnimationFrame(() => { size(); draw(0); res(); }));
  /** A still of the rest pose at the given pixel size (tools/logo-still.mjs). */
  function snapshot(pxSize = 880) {
    stop(); renderer.setPixelRatio(1); renderer.setSize(pxSize, pxSize, false); camera.aspect = 1; camera.updateProjectionMatrix();
    const vis = 2 * 440 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)); group.scale.setScalar((vis * .78) / VIEW.h);
    group.rotation.set(RX0, RY0, 0); group.position.y = 0; renderer.render(scene, camera);
    const url = canvas.toDataURL('image/png'); W = H = 0; size(); draw(0); return url;
  }
  function dispose() { stop(); ro.disconnect(); mesh.geometry.dispose(); mat.dispose(); renderer.dispose(); }
  return { ready, start, stop, setPointer, snapshot, dispose, renderer };
}
