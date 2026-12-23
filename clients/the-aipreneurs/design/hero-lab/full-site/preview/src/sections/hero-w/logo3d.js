// The mark as an object (v3, owner's brief 2026-12-23 §4): the three chevrons of the real logo, extruded with a soft
// bevel, in the brand's own greens (tokens.css: band-3 #004a30 at the foot, kit green #007049 through the body, the
// logo's green on black #05a862 toward the top edge), under a room light with a clear coat on top. No glow, no neon, no
// particles, no spinning: it rests, breathes very slightly, and turns a few degrees toward the pointer.
// Geometry from hero-d/mark.js (the SVG's own points, centred, y up). Lean on purpose: three.js core and the room
// environment only, no post-processing; three meshes, one per chevron, so each can switch on by itself.
// v4 (owner, 23 Dec evening): wake() switches the chevrons on in turn, the way the gates do in the section after this
// one: a short lift of light in the chevron's own green and a small step toward the viewer, Today, Next, Ahead, .16 s
// apart, each over .9 s (the gates' switch time), then back to rest. Nothing spins; the rest pose is untouched.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { buildMark, VIEW } from '../hero-d/mark.js';

const DEEP = new THREE.Color('#004a30'), KIT = new THREE.Color('#007049'), LIVE = new THREE.Color('#05a862');
const DEPTH = 20, BEVEL = 3.2;
// the rest pose: turned a few degrees so the walls and the bevel read (a dead-front view hides the object's depth)
const RX0 = .10, RY0 = -.30;

const shapeOf = (pts) => { const s = new THREE.Shape(); s.moveTo(pts[0][0], pts[0][1]); for (let k = 1; k < pts.length; k++) s.lineTo(pts[k][0], pts[k][1]); s.closePath(); return s; };

function buildGeometries() {
  return buildMark().map((c) => {
    const geo = new THREE.ExtrudeGeometry(shapeOf(c.outline), {
      depth: DEPTH, bevelEnabled: true, bevelThickness: BEVEL, bevelSize: BEVEL * .8, bevelOffset: -.3, bevelSegments: 6, curveSegments: 2,
    });
    geo.translate(0, 0, -DEPTH / 2); // centred on its depth
    geo.computeVertexNormals();
    // the colour of every vertex comes from its height (the brand gradient), the same scale for all three chevrons
    const pos = geo.attributes.position, col = new Float32Array(pos.count * 3), k = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const t = THREE.MathUtils.clamp((pos.getY(i) + VIEW.h / 2) / VIEW.h, 0, 1); // 0 foot, 1 head
      if (t < .5) k.copy(DEEP).lerp(KIT, t / .5); else k.copy(KIT).lerp(LIVE, (t - .5) / .5 * .55);
      col[i * 3] = k.r; col[i * 3 + 1] = k.g; col[i * 3 + 2] = k.b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    return geo;
  });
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

  const mats = [], meshes = buildGeometries().map((geo) => {
    const mat = new THREE.MeshPhysicalMaterial({
      vertexColors: true, color: 0xffffff, metalness: .06, roughness: .34, clearcoat: .7, clearcoatRoughness: .26, reflectivity: .5, envMapIntensity: .38, flatShading: false,
      emissive: LIVE, emissiveIntensity: 0, // the switch-on light (wake), off at rest
    });
    mats.push(mat); return new THREE.Mesh(geo, mat);
  });
  const group = new THREE.Group(); meshes.forEach((m) => group.add(m)); scene.add(group);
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
  let px = 0, py = 0, rx = RX0, ry = RY0, t = 0, running = false, rafId = 0, last = 0, wakeT = -9;
  const setPointer = (x, y) => { px = THREE.MathUtils.clamp(x, -.5, .5); py = THREE.MathUtils.clamp(y, -.5, .5); };
  // the switch-on, chevron by chevron; a wake while one is still playing is ignored, so it always lands as one clean move
  const WAKE_STEP = .16, WAKE_DUR = .9;
  const wake = () => { if (reduced) return; if (t - wakeT < WAKE_STEP * 2 + WAKE_DUR) return; wakeT = t; };
  function switchOn() {
    for (let k = 0; k < 3; k++) {
      const u = (t - wakeT - k * WAKE_STEP) / WAKE_DUR, on = u > 0 && u < 1 ? Math.sin(Math.PI * u) : 0, e = on * on * (3 - 2 * on);
      mats[k].emissiveIntensity = .42 * e; meshes[k].position.z = 11 * e; // a lift of its own green, a small step toward the viewer
    }
  }
  function draw(dt) {
    t += dt; switchOn();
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
    group.rotation.set(RX0, RY0, 0); group.position.y = 0; wakeT = -9; switchOn(); renderer.render(scene, camera);
    const url = canvas.toDataURL('image/png'); W = H = 0; size(); draw(0); return url;
  }
  function dispose() { stop(); ro.disconnect(); meshes.forEach((m) => m.geometry.dispose()); mats.forEach((m) => m.dispose()); renderer.dispose(); }
  return { ready, start, stop, setPointer, wake, snapshot, dispose, renderer };
}
