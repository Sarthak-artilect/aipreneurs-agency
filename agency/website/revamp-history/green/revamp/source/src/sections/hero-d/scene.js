// Scroll 2 stage: the three chevrons of the mark as a dark mirror-metal shell around the logo itself, in ember.
// At rest the shell is the clean logo, uncut: each chevron is one solid piece. The cuts exist only while it is breaking
// (a strike, the charge before a blast, the blast, arriving, leaving), when the shards take the solid piece's place.
// Shell and ember logo are extruded from the same outline with the same bevel and edge lines, so they read as one logo.
// The shell arrives in pieces and closes over the logo, breaks apart while the pointer is held (and stays apart until
// release), and drifts off again as the section scrolls away. Whenever the shell is open the object turns to face the
// visitor, so what is left standing is the flat logo, at its real proportions.
// Technique studied on trionn.com (research/reverse/trionn/TEARDOWN-hero.md): procedural extrusions cut into fragments,
// fragments driven by one "explode" amount with a per-fragment delay, screen-space lines anchored on the object.
// Geometry, lighting, numbers and code are our own.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { buildMark, VIEW } from './mark.js';

const DEPTH = 30, BEVEL = 0.55, STAGGER = 46;
// How much is drawn. The 3D target never holds more than PIXELS (a 4K screen would otherwise cost four times a laptop),
// and if frames still run late the scene steps down a level instead of dropping frames.
const PIXELS = { desk: 3.0e6, phone: 1.4e6 };
const LEVELS = { desk: [{ scale: 1, samples: 4 }, { scale: 0.82, samples: 2 }, { scale: 0.66, samples: 0 }, { scale: 0.5, samples: 0, plain: true }], phone: [{ scale: 1, samples: 2 }, { scale: 0.85, samples: 0 }, { scale: 0.7, samples: 0 }, { scale: 0.55, samples: 0, plain: true }] }; // plain: no bloom pass
const EMBER = new THREE.Color(0x2bd57e); // green variant: School glow green in place of ember
const rand = (a, b) => a + Math.random() * (b - a);
const sm = (t) => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
const shoot = (t) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 2.6); // fast out, slow settle

// Which way a piece leaves: away from the middle of the mark, mostly sideways, so nothing is left hanging in front of the logo.
const outward = (o) => { const d = new THREE.Vector3(o.x, o.y, 0); if (d.lengthSq() < 4) d.set(rand(-1, 1), rand(-1, 1), 0); d.normalize(); d.x += rand(-0.45, 0.45); d.y += rand(-0.3, 0.5); d.z = rand(-0.25, 0.75); return d.normalize(); };

const shapeOf = (pts) => { const s = new THREE.Shape(); s.moveTo(pts[0][0], pts[0][1]); for (let k = 1; k < pts.length; k++) s.lineTo(pts[k][0], pts[k][1]); s.closePath(); return s; };

function emberTexture() {
  const c = document.createElement('canvas'); c.width = 128; c.height = 8; const g = c.getContext('2d');
  const lin = g.createLinearGradient(0, 0, 128, 0);
  lin.addColorStop(0, '#2a2f37'); lin.addColorStop(0.2, '#aab4c2'); lin.addColorStop(0.5, '#ffffff'); lin.addColorStop(0.8, '#aab4c2'); lin.addColorStop(1, '#2a2f37'); // silver (owner 2026-11-23): the lit strips at the shell's ends shine silver, like the lights that pass over it
  g.fillStyle = lin; g.fillRect(0, 0, 128, 8);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

// The logo inside the shell: solid brand ember on the face, darker on the walls, a touch more light at the head.
// The face value is chosen so it lands near the School glow green (#2bd57e) after the film tone curve.
function logoMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: { uK: { value: 1 } },
    vertexShader: 'varying vec3 vP; varying vec3 vN; void main(){ vP = position; vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform float uK; varying vec3 vP; varying vec3 vN;
      void main(){
        vec3 n = normalize(vN); float face = smoothstep(0.5, 0.96, abs(n.z)); float h = smoothstep(-92.0, 92.0, vP.y);
        vec3 col = mix(vec3(0.0, 0.11, 0.05), vec3(FACE), face) * mix(0.93, 1.05, h);
        float lit = clamp(dot(n, normalize(vec3(-0.45, 0.75, 0.5))), 0.0, 1.0);
        col += vec3(0.16, 1.0, 0.45) * (1.0 - face) * lit * 0.55;
        gl_FragColor = vec4(col * uK, 1.0);
      }`.replace('FACE', '0.0, 0.3, 0.095'),
  });
}

// A soft ember glow in the shape of the logo, drawn once: it sits behind the logo and comes up as the shell opens.
function haloTexture(mark) {
  const S = 512, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d');
  const k = S / (VIEW.h * HALO), far = S * 4; // the shapes are drawn off the canvas, only their blurred shadows land on it
  g.setTransform(k, 0, 0, -k, S / 2 - far, S / 2); g.shadowColor = '#2bd57e'; g.shadowOffsetX = far;
  for (const blur of [54, 22]) { g.shadowBlur = blur; for (const chev of mark) { g.beginPath(); chev.outline.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); } }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const HALO = 2.3; // the glow plane is this many mark-heights wide

export function createScene(canvas, { phone = false, reduced = false, stress = 1, level = 0 } = {}) {
  level = Math.min(3, Math.max(0, level));
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance' });
  renderer.setClearColor(0x000000, 1);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, 1, 20, 8000);
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.3;

  // ---- lights: a cool key and rim, three lights that travel over the faces, one blue light for strikes. The travelling
  // lights are SILVER (owner 2026-11-23: the logo stays exactly as it was; only the shine that passes over its corners
  // from time to time changes, from green to silver). Same paths as before, about a twentieth of the strength: white
  // light on the dark mirror burns out where a coloured light did not, and read as "too much" (owner, same day).
  scene.add(new THREE.HemisphereLight(0x8fa6c8, 0x06140c, 0.4));
  const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(-320, 420, 520); scene.add(key);
  const rim = new THREE.DirectionalLight(0x9fc4ff, 1.5); rim.position.set(460, 140, -420); scene.add(rim);
  const embers = [[0xc3ccd8, 0.06, 0.61, 0.47, 0], [0xb4bfcd, 0.045, -0.43, 0.71, 2.1], [0xcdd5e0, 0.035, 0.29, -0.37, 4.2]].map(([c, i, sa, sb, ph]) => {
    const l = new THREE.PointLight(c, i, 0, 0); scene.add(l); return { l, i, sa, sb, ph };
  });
  const zapLight = new THREE.PointLight(0xaaccff, 0, 0, 0); scene.add(zapLight);

  // ---- the mark
  const rig = new THREE.Group(); const spin = new THREE.Group(); rig.add(spin); scene.add(rig);
  const body = new THREE.MeshPhysicalMaterial({ color: 0x262930, metalness: 1, roughness: 0.19, clearcoat: 1, clearcoatRoughness: 0.1 });
  const edgeMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.12, blending: THREE.AdditiveBlending, depthWrite: false });
  const tex = emberTexture();
  const mark = buildMark();
  const pieces = []; const groups = []; const wholes = []; const coreMats = []; const capMats = []; const boost = [0, 0, 0];
  const coreEdge = new THREE.LineBasicMaterial({ color: 0xc8ffe0, transparent: true, opacity: 0.42, blending: THREE.AdditiveBlending, depthWrite: false });
  const bevel = { bevelEnabled: true, bevelThickness: BEVEL, bevelSize: BEVEL, bevelOffset: -BEVEL, bevelSegments: 1 };
  const capQuad = ([a, b], end, ox = 0, oy = 0) => { // the glowing end face of a chevron
    const off = end === 'top' ? 0.3 : -0.3, z = DEPTH / 2 - 1.2; const q = new THREE.BufferGeometry();
    q.setAttribute('position', new THREE.Float32BufferAttribute([a[0] - ox, a[1] - oy + off, -z, b[0] - ox, b[1] - oy + off, -z, b[0] - ox, b[1] - oy + off, z, a[0] - ox, a[1] - oy + off, z], 3));
    q.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2)); q.setIndex([0, 1, 2, 0, 2, 3]); return q;
  };
  mark.forEach((chev, k) => {
    const g = new THREE.Group(); g.position.z = (k - 1) * STAGGER; g.rotation.set((k - 1) * -0.05, (k - 1) * 0.13, 0); spin.add(g); groups.push(g); // the three fan out a little, so each face catches the light differently
    const coreMat = logoMaterial(); coreMats.push(coreMat);
    const capMat = new THREE.MeshBasicMaterial({ map: tex, color: 0xffffff, toneMapped: false, side: THREE.DoubleSide }); capMats.push(capMat);
    const coreGeo = new THREE.ExtrudeGeometry(shapeOf(chev.core), { depth: DEPTH - 6, ...bevel }); coreGeo.translate(0, 0, -(DEPTH - 6) / 2);
    const core = new THREE.Mesh(coreGeo, coreMat); core.add(new THREE.LineSegments(new THREE.EdgesGeometry(coreGeo, 28), coreEdge)); g.add(core);
    const wholeGeo = new THREE.ExtrudeGeometry(shapeOf(chev.outline), { depth: DEPTH, ...bevel }); wholeGeo.translate(0, 0, -DEPTH / 2);
    const whole = new THREE.Mesh(wholeGeo, body); whole.add(new THREE.LineSegments(new THREE.EdgesGeometry(wholeGeo, 28), edgeMat)); g.add(whole); wholes.push(whole);
    chev.shards.forEach((s) => {
      const cx = s.pts.reduce((n, p) => n + p[0], 0) / s.pts.length, cy = s.pts.reduce((n, p) => n + p[1], 0) / s.pts.length;
      const geo = new THREE.ExtrudeGeometry(shapeOf(s.pts.map(([x, y]) => [x - cx, y - cy])), { depth: DEPTH, ...bevel });
      geo.translate(0, 0, -DEPTH / 2);
      const mesh = new THREE.Mesh(geo, body); mesh.position.set(cx, cy, 0); g.add(mesh);
      mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, 28), edgeMat));
      if (s.endEdge) { mesh.add(new THREE.Mesh(capQuad(s.endEdge, s.end, cx, cy), capMat)); whole.add(new THREE.Mesh(capQuad(s.endEdge, s.end), capMat)); }
      const world = new THREE.Vector3(cx, cy, g.position.z);
      pieces.push({ mesh, g, home: new THREE.Vector3(cx, cy, 0), chev: k, knee: !!s.knee, end: s.end || null, dir: outward(world), dist: rand(300, 760), blastR: rand(150, 360), delay: rand(0, 0.24),
        axis: new THREE.Vector3(rand(-1, 1), rand(-1, 1), rand(-1, 1)).normalize(), turn: rand(-2.6, 2.6), spin: rand(-1.9, 1.9), ph: rand(0, 6.28), lift: rand(0.4, 1.3), kick: 0 });
    });
  });

  const halo = new THREE.Mesh(new THREE.PlaneGeometry(VIEW.h * HALO, VIEW.h * HALO), new THREE.MeshBasicMaterial({ map: haloTexture(mark), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
  spin.add(halo);

  // ---- debris: thin plates and a few glowing ones hidden inside the mark until it breaks
  const ND = phone ? 54 : 110, NE = phone ? 14 : 26;
  const plate = new THREE.BoxGeometry(1, 1, 1);
  const debris = new THREE.InstancedMesh(plate, body, ND); const hot = new THREE.InstancedMesh(plate, new THREE.MeshBasicMaterial({ color: 0xcfd6e4, toneMapped: false }), NE); // small bright plates in silver, not green
  debris.frustumCulled = false; hot.frustumCulled = false; spin.add(debris, hot);
  const mk = (n, small) => Array.from({ length: n }, () => {
    const p = pieces[Math.floor(Math.random() * pieces.length)];
    const o = new THREE.Vector3(p.home.x + rand(-5, 5), p.home.y + rand(-5, 5), p.g.position.z + rand(-10, 10));
    return { o, dir: outward(o), R: rand(230, 620), delay: rand(0, 0.3),
      s: small ? [rand(1.2, 5), rand(0.5, 1.4), 0.5] : [rand(6, 26), rand(2, 10), 0.7], axis: new THREE.Vector3(rand(-1, 1), rand(-1, 1), rand(-1, 1)).normalize(), spin: rand(-4.5, 4.5) };
  });
  const dA = mk(ND, false), dB = mk(NE, true); const dummy = new THREE.Object3D(); let lastDebris = -1;
  function placeDebris(e, b) {
    const key = e * 1000 + b; if (key === lastDebris) return; lastDebris = key;
    for (const [inst, arr] of [[debris, dA], [hot, dB]]) {
      for (let i = 0; i < arr.length; i++) {
        const d = arr[i]; const a = Math.max(e, b <= d.delay ? 0 : (b - d.delay) / (1 - d.delay));
        if (a <= 0.002) { dummy.position.copy(d.o); dummy.scale.setScalar(0.0001); dummy.quaternion.identity(); }
        else { const k = shoot(a); dummy.position.copy(d.o).addScaledVector(d.dir, d.R * k); dummy.quaternion.setFromAxisAngle(d.axis, d.spin * a); const s = sm(a / 0.1); dummy.scale.set(d.s[0] * s, d.s[1] * s, d.s[2] * s); }
        dummy.updateMatrix(); inst.setMatrixAt(i, dummy.matrix);
      }
      inst.instanceMatrix.needsUpdate = true;
    }
  }

  // ---- dust
  const dust = (n, color, size, op) => { const g = new THREE.BufferGeometry(); const a = new Float32Array(n * 3); for (let s = 0; s < n; s++) { a[s * 3] = rand(-1.7, 1.7); a[s * 3 + 1] = rand(-1, 1); a[s * 3 + 2] = rand(-1.4, 0.3); } g.setAttribute('position', new THREE.BufferAttribute(a, 3)); const p = new THREE.Points(g, new THREE.PointsMaterial({ color, size, sizeAttenuation: false, transparent: true, opacity: op, depthWrite: false })); scene.add(p); return p; };
  const dusts = [dust(phone ? 90 : 180, 0xcfd6e4, 1.5, 0.42), dust(phone ? 40 : 90, 0xdfe6f0, 1.6, 0.32)];

  // ---- post
  const levels = LEVELS[phone ? 'phone' : 'desk'];
  let composer = null, bloom = null, W = 0, H = 0, dist = 800, ema = 0, slow = 0, grace = 1.5, budget = null, floor = 1, box = null, flatK = 1.1;
  function resize(w, h) { if (w === W && h === H) return false; W = w; H = h; build(); return true; }
  function build() {
    const q = levels[level];
    const dpr = Math.min(devicePixelRatio || 1, phone ? 1.5 : 2, Math.sqrt(PIXELS[phone ? 'phone' : 'desk'] / (W * H))) * q.scale;
    renderer.setPixelRatio(dpr); renderer.setSize(W, H, false);
    bloom?.dispose(); composer?.dispose();
    composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: q.samples }));
    composer.addPass(new RenderPass(scene, camera));
    bloom = q.plain ? null : new UnrealBloomPass(new THREE.Vector2(1, 1), 0.45, 0.5, 0.92); if (bloom) composer.addPass(bloom);
    composer.addPass(new OutputPass());
    composer.setSize(W, H); // sizes both buffers and every pass at W x H x dpr (adding a pass sizes it by dpr twice)
    fit();
  }
  /** Frames the mark inside `box` (stage px: the room the words leave free) and returns the size it takes there. */
  function fit() {
    camera.aspect = W / H; camera.updateProjectionMatrix();
    const k = 2 * Math.tan((camera.fov / 2) * Math.PI / 180);
    const b = box || (phone ? { cx: W / 2, cy: H * 0.48, w: W * 0.72, h: H * 0.38 } : { cx: W * 0.7, cy: H * 0.52, w: W * 0.52, h: H * 0.5 });
    const px = Math.max(60, Math.min(b.h / 1.06, (b.w / 1.1) * (VIEW.h / VIEW.w))); // height of the logo on screen; posed, the mark is a little wider and taller than that
    dist = (VIEW.h * H) / (k * px); const unit = (k * dist) / H; // world units per px
    camera.position.set(0, 0, dist); camera.updateMatrixWorld();
    rig.userData.base = new THREE.Vector3((b.cx - W / 2) * unit, -(b.cy - H / 2) * unit, 0);
    flatK = Math.min(H * (phone ? 0.42 : 0.52), W * (phone ? 0.78 : 0.5) * (VIEW.h / VIEW.w)) / px; // standing alone, the logo takes this much of the stage whatever room it had at rest
    for (const d of dusts) d.scale.setScalar(dist);
    return { x: b.cx - (px * (VIEW.w / VIEW.h) * 1.1) / 2, y: b.cy - (px * 1.06) / 2, w: px * (VIEW.w / VIEW.h) * 1.1, h: px * 1.06 };
  }
  /** Frames running late for over half a second: draw fewer pixels rather than drop frames. */
  function pace(dt) {
    if (dt > 0.004) floor = Math.min(floor, dt);
    if (grace > 0) { grace -= dt; ema = dt; return; }
    ema += (dt - ema) * 0.12;
    const limit = budget ?? Math.max(1 / 48, floor * 1.45); // without a measured display beat, the fastest frame seen stands in for it
    if (ema <= limit) { slow = Math.max(0, slow - dt * 0.5); return; }
    slow += dt; if (slow > 0.55 && level < levels.length - 1) { level++; build(); slow = 0; grace = 1.2; }
  }

  // ---- state
  const st = { explode: 1, out: 0, flat: 1, push: 0, charge: 0, blast: 0, flash: 0, px: 0, py: 0, sx: 0, sy: 0, active: -1, lt: 0, zx: 0, zy: 0 };
  const v = new THREE.Vector3(), w3 = new THREE.Vector3(), q = new THREE.Quaternion();
  const tmp = [0, 0];
  function project(world, out) { // world -> stage px; false when behind the camera
    v.copy(world).applyMatrix4(camera.matrixWorldInverse); if (v.z > -30) return false;
    v.applyMatrix4(camera.projectionMatrix); out[0] = (v.x * 0.5 + 0.5) * W; out[1] = (-v.y * 0.5 + 0.5) * H; return true;
  }
  const pieceScreen = (i) => { pieces[i].mesh.getWorldPosition(w3); return project(w3, tmp) ? [tmp[0], tmp[1]] : null; };
  const homeScreen = (i) => { const p = pieces[i]; w3.copy(p.home); p.g.localToWorld(w3); return project(w3, tmp) ? [tmp[0], tmp[1]] : null; };
  function nearestPiece(x, y) { let bi = -1, bd = 1e9; for (let i = 0; i < pieces.length; i++) { const p = pieceScreen(i); if (!p) continue; const d = Math.hypot(p[0] - x, p[1] - y); if (d < bd) { bd = d; bi = i; } } return { i: bi, d: bd, chev: bi < 0 ? -1 : pieces[bi].chev }; }
  const find = (f) => pieces.findIndex(f);
  // where the three lines pass through the mark: the knee of each chevron
  const anchors = [0, 1, 2].map((k) => find((p) => p.chev === k && p.knee));
  /** Places the mark: F = 0 is the resting pose (fanned, turned, off to the side), F = 1 faces the visitor, flat, in the middle. */
  function pose(F, flat, t, idle, push = 0) {
    const sw = 1 - F * 0.86, keep = 1 - F;
    // Owner 2026-11-23: the logo keeps one shape. The slow swing used to turn it up to 17 degrees each way, which squeezed
    // the mark narrow and then opened it wide. It now rests at the swing's old middle angle and barely breathes (under 1 degree).
    spin.rotation.set((0.15 + Math.sin(t * 0.23 + 1.3) * 0.01 * idle) * sw, (-0.2 + Math.sin(t * 0.3) * 0.014 * idle) * sw, Math.sin(t * 0.17) * 0.004 * idle * sw);
    spin.scale.setScalar((1 + (flatK - 1) * flat) * (1 + (phone ? 0.07 : 0.18) * push));
    for (let k = 0; k < 3; k++) { const g = groups[k]; g.position.z = (k - 1) * STAGGER * keep; g.rotation.set((k - 1) * -0.05 * keep, (k - 1) * 0.13 * keep, 0); g.position.y = Math.sin(t * (0.5 + k * 0.13) + k * 2) * 1.6 * idle * keep; }
    halo.position.z = -DEPTH * 0.8 - STAGGER * 1.2 * keep; // always behind the furthest chevron
    const base = rig.userData.base; rig.position.set(base.x * (1 - flat), base.y * (1 - flat), 0);
  }
  /** Screen position of chevron k's knee in the resting pose: the lines are laid through these once and do not follow the swing. */
  function restAnchor(k) { pose(0, 0, 0, 0); rig.rotation.set(0, 0, 0); scene.updateMatrixWorld(); return homeScreen(anchors[k]); }
  /** Screen position of chevron k's foot in the resting pose: knee and foot give the slant of the logo's lower arm. */
  const feet = [0, 1, 2].map((k) => find((p) => p.chev === k && p.end === 'bottom'));
  function restFoot(k) { pose(0, 0, 0, 0); rig.rotation.set(0, 0, 0); scene.updateMatrixWorld(); return homeScreen(feet[k]); }

  function update(dt, t) {
    const idle = reduced ? 0 : 1;
    const F = Math.max(st.flat, st.blast * 0.72);
    pose(F, st.flat, t, idle, st.push);
    st.sx += (st.px - st.sx) * Math.min(1, dt * 3.6); st.sy += (st.py - st.sy) * Math.min(1, dt * 3.6);
    st.flash = Math.max(0, st.flash - dt * 4.5);
    const sh = st.blast > 0 && st.blast < 0.5 ? (0.5 - st.blast) * 14 : 0;
    rig.position.x += (Math.random() - 0.5) * sh; rig.position.y += (Math.random() - 0.5) * sh;
    rig.rotation.set(-st.sy * 0.025 * (1 - F * 0.5), st.sx * 0.035 * (1 - F * 0.5), 0); // the pointer leans it a hair, never enough to change its shape

    const e = st.explode, c = st.charge, b = st.blast; const vib = b < 0.04 ? c : 0;
    // whole or in pieces: a chevron is cut only while something is moving its shards
    const open = e > 0.0005 || b > 0.0005 || c > 0.02; const hit = [0, 0, 0];
    for (const p of pieces) if (p.kick > hit[p.chev]) hit[p.chev] = p.kick;
    for (let k = 0; k < 3; k++) wholes[k].visible = !(open || hit[k] > 0.02);
    for (const p of pieces) {
      p.mesh.visible = !wholes[p.chev].visible;
      const lb = b <= p.delay ? 0 : (b - p.delay) / (1 - p.delay); const k = shoot(lb);
      p.kick *= Math.exp(-7 * dt);
      const d = e * p.dist + k * p.blastR + p.kick * 13;
      const jx = vib > 0.02 ? Math.sin(t * 66 + p.ph) * vib * 1.7 : 0, jy = vib > 0.02 ? Math.cos(t * 59 + p.ph * 1.7) * vib * 1.7 : 0;
      p.mesh.position.set(p.home.x + p.dir.x * d + jx, p.home.y + p.dir.y * d + jy + st.out * p.lift * 130, p.home.z + p.dir.z * d);
      q.setFromAxisAngle(p.axis, p.turn * e + p.spin * lb + p.kick * 0.25); p.mesh.quaternion.copy(q);
    }
    placeDebris(e, b);

    for (let k = 0; k < 3; k++) { // ember: the active chevron glows harder; charge, strikes and blasts push all of it
      const to = st.active === k ? 1 : 0.2; boost[k] += (to - boost[k]) * Math.min(1, dt * 2.4);
      const g = 0.5 + boost[k] * 0.9 + c * 0.5 + st.flash * 0.35; // the lit strips rest dimmer; hover and charge lift them as before
      coreMats[k].uniforms.uK.value = 1 + c * 0.22 + st.flash * 0.2 + boost[k] * 0.08; capMats[k].color.setScalar(g);
    }
    halo.material.opacity = 0; // owner 2026-11-23: no green glow behind the logo at any point; the green is on the logo only
    st.lt += dt;
    for (const E of embers) { E.l.position.set(Math.cos(st.lt * E.sa + E.ph) * 230, Math.sin(st.lt * E.sb + E.ph) * 150, 170 + Math.sin(st.lt * 0.5 + E.ph) * 90).add(rig.position); E.l.intensity = E.i * (1 + c * 0.9 + b * 0.2); }
    zapLight.position.set(rig.position.x + st.zx * 260, rig.position.y - st.zy * 180, 210); zapLight.intensity = 1.25 * st.flash;
    renderer.toneMappingExposure = 1.05 + st.flash * 0.12;
    // The shine blooms as it always did while the shell is closed; once the green logo inside is showing (the opening, the
    // scroll, a blast) the bloom drops, so no green haze spreads behind it (owner 2026-11-23).
    if (bloom) bloom.strength = (0.08 + c * 0.2 + b * 0.12 + st.flash * 0.15) * (1 - 0.85 * Math.max(Math.min(1, e * 1.6), b));
    scene.updateMatrixWorld();
    for (let n = 0; n < stress; n++) composer.render(dt);
    pace(dt);
  }

  return {
    resize, update, pieceScreen, nearestPiece, restAnchor, restFoot, count: pieces.length,
    /** Resolves once every material is compiled, so the first frame the visitor sees does not hitch. */
    ready: () => renderer.compileAsync(scene, camera),
    /** Longest a frame may take on average (seconds) before the scene draws fewer pixels; null = judge from the fastest frame seen. */
    setBudget(s) { budget = s; },
    quality: () => ({ level, pixels: [canvas.width, canvas.height], samples: levels[level].samples }),
    setFrame(b) { box = b; return fit(); },
    centre() { w3.set(0, 0, 0); rig.localToWorld(w3); return project(w3, tmp) ? [tmp[0], tmp[1]] : [W / 2, H / 2]; },
    setExplode(e, out = 0) { st.explode = e; st.out = out; },
    /** flat: 0 = resting pose, 1 = the logo faces the visitor, flat, in the middle of the stage. push: a slow move in on it, 0..1. */
    setFlat(f, push = 0) { st.flat = f; st.push = push; },
    setBlast(b) { st.blast = b; },
    setCharge(c) { st.charge = c; },
    setPointer(nx, ny) { st.px = nx; st.py = ny; },
    setActive(k) { st.active = k; },
    /** A flash of blue light on the mark; power 1 = one bolt. */
    zap(power = 1, nx = 0, ny = 0) { st.flash = Math.min(power > 1.5 ? 1.5 : 1, st.flash + 0.45 * power); st.zx = nx; st.zy = ny; },
    /** A strike lands on chevron k: it flares and its shards jump. */
    kick(k, power = 1) { boost[k] = Math.min(2.6, boost[k] + 1.3 * power); for (const p of pieces) if (p.chev === k) p.kick = Math.min(1.4, p.kick + rand(0.3, 1) * power); },
  };
}
