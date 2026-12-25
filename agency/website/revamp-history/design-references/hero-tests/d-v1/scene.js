// Scroll 2 stage: the three chevrons of the mark as a dark mirror-metal object lit by orbiting ember lights.
// It arrives in pieces and assembles, breaks apart while the pointer is held (and stays apart until release),
// and drifts apart again as the section scrolls away.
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
const EMBER = new THREE.Color(0xff4a12);
const rand = (a, b) => a + Math.random() * (b - a);
const sm = (t) => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
const shoot = (t) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 2.6); // fast out, slow settle

const shapeOf = (pts) => { const s = new THREE.Shape(); s.moveTo(pts[0][0], pts[0][1]); for (let k = 1; k < pts.length; k++) s.lineTo(pts[k][0], pts[k][1]); s.closePath(); return s; };

function emberTexture() {
  const c = document.createElement('canvas'); c.width = 128; c.height = 8; const g = c.getContext('2d');
  const lin = g.createLinearGradient(0, 0, 128, 0);
  lin.addColorStop(0, '#6b1002'); lin.addColorStop(0.2, '#ff4a12'); lin.addColorStop(0.5, '#ffd9a0'); lin.addColorStop(0.8, '#ff4a12'); lin.addColorStop(1, '#6b1002');
  g.fillStyle = lin; g.fillRect(0, 0, 128, 8);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

// The inside of the mark: molten ember, deep at the foot, hot at the head, with a bright rim on the walls.
function moltenMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: { uK: { value: 1 } },
    vertexShader: 'varying vec3 vP; varying vec3 vN; void main(){ vP = position; vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'uniform float uK; varying vec3 vP; varying vec3 vN; void main(){ float h = smoothstep(-92.0, 92.0, vP.y); vec3 col = mix(vec3(0.62, 0.035, 0.0), vec3(1.0, 0.2, 0.03), smoothstep(0.0, 0.55, h)); col = mix(col, vec3(1.18, 0.44, 0.11), smoothstep(0.68, 1.0, h)); float rim = pow(1.0 - abs(normalize(vN).z), 2.0); col += vec3(1.0, 0.55, 0.25) * rim * 0.55; gl_FragColor = vec4(col * uK, 1.0); }',
  });
}

export function createScene(canvas, { phone = false, reduced = false } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance' });
  renderer.setClearColor(0x000000, 1);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, 1, 20, 8000);
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.3;

  // ---- lights: a cool key and rim, three ember lights that travel over the faces, one blue light for strikes
  scene.add(new THREE.HemisphereLight(0x8fa6c8, 0x140a06, 0.4));
  const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(-320, 420, 520); scene.add(key);
  const rim = new THREE.DirectionalLight(0x9fc4ff, 1.5); rim.position.set(460, 140, -420); scene.add(rim);
  const embers = [[0xff4a12, 1.2, 0.61, 0.47, 0], [0xff3d0a, 0.9, -0.43, 0.71, 2.1], [0xff7a2a, 0.7, 0.29, -0.37, 4.2]].map(([c, i, sa, sb, ph]) => {
    const l = new THREE.PointLight(c, i, 0, 0); scene.add(l); return { l, i, sa, sb, ph };
  });
  const zapLight = new THREE.PointLight(0xaaccff, 0, 0, 0); scene.add(zapLight);

  // ---- the mark
  const rig = new THREE.Group(); const spin = new THREE.Group(); rig.add(spin); scene.add(rig);
  const body = new THREE.MeshPhysicalMaterial({ color: 0x262930, metalness: 1, roughness: 0.19, clearcoat: 1, clearcoatRoughness: 0.1 });
  const edgeMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.12, blending: THREE.AdditiveBlending, depthWrite: false });
  const tex = emberTexture();
  const mark = buildMark();
  const pieces = []; const groups = []; const coreMats = []; const capMats = []; const boost = [0, 0, 0];
  mark.forEach((chev, k) => {
    const g = new THREE.Group(); g.position.z = (k - 1) * STAGGER; g.rotation.set((k - 1) * -0.05, (k - 1) * 0.13, 0); spin.add(g); groups.push(g); // the three fan out a little, so each face catches the light differently
    const coreMat = moltenMaterial(); coreMats.push(coreMat);
    const capMat = new THREE.MeshBasicMaterial({ map: tex, color: 0xffffff, toneMapped: false, side: THREE.DoubleSide }); capMats.push(capMat);
    const coreGeo = new THREE.ExtrudeGeometry(shapeOf(chev.core), { depth: DEPTH - 9, bevelEnabled: false }); coreGeo.translate(0, 0, -(DEPTH - 9) / 2);
    g.add(new THREE.Mesh(coreGeo, coreMat));
    chev.shards.forEach((s) => {
      const cx = s.pts.reduce((n, p) => n + p[0], 0) / s.pts.length, cy = s.pts.reduce((n, p) => n + p[1], 0) / s.pts.length;
      const geo = new THREE.ExtrudeGeometry(shapeOf(s.pts.map(([x, y]) => [x - cx, y - cy])), { depth: DEPTH, bevelEnabled: true, bevelThickness: BEVEL, bevelSize: BEVEL, bevelOffset: -BEVEL, bevelSegments: 1 });
      geo.translate(0, 0, -DEPTH / 2);
      const mesh = new THREE.Mesh(geo, body); mesh.position.set(cx, cy, 0); g.add(mesh);
      mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, 28), edgeMat));
      if (s.endEdge) { // the glowing end face of the chevron
        const [a, b] = s.endEdge; const off = s.end === 'top' ? 0.3 : -0.3; const z = DEPTH / 2 - 1.2;
        const q = new THREE.BufferGeometry();
        q.setAttribute('position', new THREE.Float32BufferAttribute([a[0] - cx, a[1] - cy + off, -z, b[0] - cx, b[1] - cy + off, -z, b[0] - cx, b[1] - cy + off, z, a[0] - cx, a[1] - cy + off, z], 3));
        q.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2)); q.setIndex([0, 1, 2, 0, 2, 3]);
        mesh.add(new THREE.Mesh(q, capMat));
      }
      const world = new THREE.Vector3(cx, cy, g.position.z);
      const dir = world.clone().normalize().add(new THREE.Vector3(rand(-0.5, 0.5), rand(-0.35, 0.55), rand(-0.3, 0.9))).normalize();
      pieces.push({ mesh, g, home: new THREE.Vector3(cx, cy, 0), chev: k, knee: !!s.knee, end: s.end || null, dir, dist: rand(280, 760), blastR: rand(120, 360), delay: rand(0, 0.24),
        axis: new THREE.Vector3(rand(-1, 1), rand(-1, 1), rand(-1, 1)).normalize(), turn: rand(-2.6, 2.6), spin: rand(-1.9, 1.9), ph: rand(0, 6.28), lift: rand(0.4, 1.3), kick: 0 });
    });
  });

  // ---- debris: thin plates and a few glowing ones hidden inside the mark until it breaks
  const ND = phone ? 54 : 110, NE = phone ? 14 : 26;
  const plate = new THREE.BoxGeometry(1, 1, 1);
  const debris = new THREE.InstancedMesh(plate, body, ND); const hot = new THREE.InstancedMesh(plate, new THREE.MeshBasicMaterial({ color: EMBER.clone().multiplyScalar(2.2), toneMapped: false }), NE);
  debris.frustumCulled = false; hot.frustumCulled = false; spin.add(debris, hot);
  const mk = (n, small) => Array.from({ length: n }, () => {
    const p = pieces[Math.floor(Math.random() * pieces.length)];
    const o = new THREE.Vector3(p.home.x + rand(-5, 5), p.home.y + rand(-5, 5), p.g.position.z + rand(-10, 10));
    return { o, dir: o.clone().normalize().add(new THREE.Vector3(rand(-0.8, 0.8), rand(-0.6, 0.8), rand(-0.6, 1))).normalize(), R: rand(120, 540), delay: rand(0, 0.3),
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
  const dusts = [dust(phone ? 90 : 180, 0xcfd6e4, 1.5, 0.42), dust(phone ? 40 : 90, 0xff5a1e, 1.8, 0.55)];

  // ---- post
  let composer = null, bloom = null, W = 1, H = 1, dist = 800;
  function resize(w, h) {
    W = w; H = h; const dpr = Math.min(devicePixelRatio || 1, phone ? 1.5 : 2);
    renderer.setPixelRatio(dpr); renderer.setSize(w, h, false);
    composer?.dispose();
    composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(Math.round(w * dpr), Math.round(h * dpr), { type: THREE.HalfFloatType, samples: phone ? 2 : 4 }));
    composer.addPass(new RenderPass(scene, camera));
    bloom = new UnrealBloomPass(new THREE.Vector2(w, h), 0.45, 0.5, 0.92); composer.addPass(bloom);
    composer.addPass(new OutputPass());
    camera.aspect = w / h; camera.updateProjectionMatrix();
    const k = 2 * Math.tan((camera.fov / 2) * Math.PI / 180);
    dist = Math.max(VIEW.h / ((phone ? 0.36 : 0.47) * k), VIEW.w / ((phone ? 0.7 : 0.5) * k * camera.aspect));
    camera.position.set(0, 0, dist);
    rig.userData.base = new THREE.Vector3(phone ? 0 : 0.105 * k * dist * camera.aspect, (phone ? 0.035 : -0.065) * k * dist, 0);
    for (const d of dusts) d.scale.setScalar(dist);
  }

  // ---- state
  const st = { explode: 1, out: 0, charge: 0, blast: 0, flash: 0, px: 0, py: 0, sx: 0, sy: 0, active: -1, lt: 0, zx: 0, zy: 0 };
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
  // where the five lines pass through the mark: the three knees, the foot of the first chevron, the head of the third
  const anchors = [find((p) => p.chev === 0 && p.knee), find((p) => p.chev === 1 && p.knee), find((p) => p.chev === 2 && p.knee), find((p) => p.chev === 0 && p.end === 'bottom'), find((p) => p.chev === 2 && p.end === 'top')];

  function update(dt, t) {
    const idle = reduced ? 0 : 1;
    spin.rotation.y = -0.2 + Math.sin(t * 0.3) * (phone ? 0.26 : 0.3) * idle; // a slow swing, never edge-on: the chevrons always read and always point forward
    spin.rotation.x = 0.15 + Math.sin(t * 0.23 + 1.3) * 0.14 * idle;
    spin.rotation.z = Math.sin(t * 0.17) * 0.05 * idle;
    for (let k = 0; k < 3; k++) groups[k].position.y = Math.sin(t * (0.5 + k * 0.13) + k * 2) * 1.6 * idle; // each chevron floats on its own
    st.sx += (st.px - st.sx) * Math.min(1, dt * 3.6); st.sy += (st.py - st.sy) * Math.min(1, dt * 3.6);
    st.flash = Math.max(0, st.flash - dt * 4.5);
    const base = rig.userData.base || v.set(0, 0, 0);
    const sh = st.blast > 0 && st.blast < 0.5 ? (0.5 - st.blast) * 14 : 0;
    rig.position.set(base.x + (Math.random() - 0.5) * sh, base.y + (Math.random() - 0.5) * sh, 0);
    rig.rotation.set(-st.sy * 0.12, st.sx * 0.16, 0);

    const e = st.explode, c = st.charge, b = st.blast; const vib = b < 0.04 ? c : 0;
    for (const p of pieces) {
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
      const g = 0.8 + boost[k] * 0.9 + c * 0.5 + st.flash * 0.35;
      coreMats[k].uniforms.uK.value = 0.95 + b * 0.15 + c * 0.3 + st.flash * 0.25 + boost[k] * 0.1; capMats[k].color.setScalar(g);
    }
    st.lt += dt;
    for (const E of embers) { E.l.position.set(Math.cos(st.lt * E.sa + E.ph) * 230, Math.sin(st.lt * E.sb + E.ph) * 150, 170 + Math.sin(st.lt * 0.5 + E.ph) * 90).add(rig.position); E.l.intensity = E.i * (1 + c * 0.9 + b * 0.2); }
    zapLight.position.set(rig.position.x + st.zx * 260, rig.position.y - st.zy * 180, 210); zapLight.intensity = 1.25 * st.flash;
    renderer.toneMappingExposure = 1.05 + st.flash * 0.12;
    if (bloom) bloom.strength = 0.45 + c * 0.2 + b * 0.12 + st.flash * 0.15;
    scene.updateMatrixWorld();
    composer.render(dt);
  }

  return {
    resize, update, pieceScreen, homeScreen, nearestPiece, anchors, count: pieces.length,
    centre() { w3.set(0, 0, 0); rig.localToWorld(w3); return project(w3, tmp) ? [tmp[0], tmp[1]] : [W / 2, H / 2]; },
    setExplode(e, out = 0) { st.explode = e; st.out = out; },
    setBlast(b) { st.blast = b; },
    setCharge(c) { st.charge = c; },
    setPointer(nx, ny) { st.px = nx; st.py = ny; },
    setActive(k) { st.active = k; },
    /** A flash of blue light on the mark; power 1 = one bolt. */
    zap(power = 1, nx = 0, ny = 0) { st.flash = Math.min(power > 1.5 ? 1.5 : 1, st.flash + 0.45 * power); st.zx = nx; st.zy = ny; },
    /** A strike lands on chevron k: it flares and its shards jump. */
    kick(k, power = 1) { boost[k] = Math.min(2.6, boost[k] + 1.3 * power); for (const p of pieces) if (p.chev === k) p.kick = Math.min(1.4, p.kick + rand(0.3, 1) * power); },
    chevronOf: (i) => pieces[i].chev,
    piecesOf: (k) => pieces.map((p, i) => (p.chev === k ? i : -1)).filter((i) => i >= 0),
  };
}
