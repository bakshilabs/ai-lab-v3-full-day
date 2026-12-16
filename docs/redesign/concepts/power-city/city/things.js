// The things of Power City that move or light up on their own. Each maker gives back an object with root, tick(t, dt), hit (an unseen box for the
// pointer, where it can be clicked) and poke() (its answer to a click, DIRECTION.md section 10).
//   jar(parent, { h, r })       a great glass jar of light. set(fill) fills it from 0 to 1; it glows in the child's colour
//   forecaster(parent)          the Forecaster on its cart. eyeOn(k), lookAt([x, y, z] | null), print(length, seconds), sheet(on)
//   tram(parent)                a tram, 9 long and 3 high. lit(k), ring()
//   bigWheel(parent)            the Big Wheel, 16 high, with its ring of lights. lit(k), spin(k)
//   turbine(parent)             one wind turbine, 22 high. speed(k) from 0 to 1, glow(k) lights it in the child's colour, hubLight(on)
//   engine(parent)              the Old Engine's chimney and its pollution. set(k) from 0 (cold) to 1 (working hard), cough()
//   beads(parent, lines)        the beads of light on the light lines. flow(name, amount 0 to 10, 'bright' | 'engine'), spark(point)
//   puffCloud(parent, size)     a soft white cloud that can drift and puff up
import { THREE } from '../../level-kit/stage.js';
import { U, M, G, childGlow, AMBER, dotTexture } from './mats.js';

const box = (g, x, y, z, w, h, d, mat, shadow = true) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.castShadow = shadow; m.receiveShadow = true; g.add(m); return m; };
const cyl = (g, x, y, z, r, h, mat, seg = 24, shadow = true) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg), mat); m.position.set(x, y, z); m.castShadow = shadow; m.receiveShadow = true; g.add(m); return m; };
const hitBox = (g, w, h, d, y = h / 2) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({ visible: false })); m.position.y = y; g.add(m); return m; };
const COPPER = '#c8743f', VERDI = '#5fa79a', DARKCOPPER = '#7a4428', IRON = '#1d2230', BRASS = '#c9a052';

// ---- a jar of light ---------------------------------------------------------------------------------------------------------------------
const LIGHT_V = `varying vec3 vP; varying vec3 vN; void main() { vP = position; vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const LIGHT_F = `uniform vec3 uCol; uniform float uTime; uniform float uFill; uniform float uH; uniform float uSeed; uniform float uK; varying vec3 vP; varying vec3 vN;
void main() { float y = vP.y / uH + 0.5; if (y > uFill) discard;
  float sw = sin(vP.y * 3.0 - uTime * 1.6 + uSeed) * 0.5 + 0.5, rim = 1.0 - abs(vN.z);
  float top = smoothstep(uFill - 0.04, uFill, y);
  vec3 c = uCol * uK * (1.6 + 0.6 * sw + 1.4 * rim + 2.4 * top) * (0.85 + 0.15 * sin(uTime * 2.3 + uSeed + vP.y));
  gl_FragColor = vec4(c, 1.0); }`;
export function jar(parent, { h = 9, r = 0.78 } = {}) {
  const root = new THREE.Group(); parent.add(root); const foot = 0.55, body = h - foot - 0.55;
  // copper feet and a copper lid with a ring
  cyl(root, 0, foot / 2, 0, r * 1.12, foot, M(DARKCOPPER), 8); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4; box(root, Math.cos(a) * r * 0.95, 0.12, Math.sin(a) * r * 0.95, 0.22, 0.24, 0.22, M(COPPER)); }
  cyl(root, 0, foot + body + 0.18, 0, r * 1.08, 0.36, M(COPPER), 24); cyl(root, 0, foot + body + 0.45, 0, r * 0.4, 0.2, M(VERDI), 12);
  for (const y of [foot + 0.05, foot + body * 0.5, foot + body - 0.05]) { const ring = new THREE.Mesh(new THREE.TorusGeometry(r * 1.03, 0.05, 6, 28), M(COPPER)); ring.rotation.x = Math.PI / 2; ring.position.y = y; root.add(ring); }
  // the light inside
  const u = { uCol: { value: U.uChild.value }, uTime: U.uTime, uFill: { value: 0 }, uH: { value: body }, uSeed: { value: Math.random() * 6 }, uK: { value: 1 } };
  const light = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.9, r * 0.9, body, 28, 1), new THREE.ShaderMaterial({ uniforms: u, vertexShader: LIGHT_V, fragmentShader: LIGHT_F }));
  light.position.y = foot + body / 2; root.add(light);
  // the glass: faint, with bright edges
  const glass = new THREE.Mesh(new THREE.CylinderGeometry(r, r, body, 28, 1, true), new THREE.MeshLambertMaterial({ color: '#bfe8ee', transparent: true, opacity: 0.2, depthWrite: false, side: THREE.DoubleSide, emissive: new THREE.Color('#3a6a70'), emissiveIntensity: 0.25 }));
  glass.position.y = foot + body / 2; root.add(glass);
  for (const s of [-1, 1]) { const e = box(root, s * r * 0.72, foot + body / 2, r * 0.6, 0.05, body * 0.92, 0.05, G('#e8fbff', 0.9, { op: 0.35 }), false); e.rotation.y = s * 0.5; }
  // a soft glow round the jar when it is full
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTexture(), color: U.uChild.value.clone(), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
  halo.scale.set(r * 6, body * 1.4, 1); halo.position.y = foot + body / 2; root.add(halo);
  const hit = hitBox(root, r * 2.3, h, r * 2.3);
  let fill = 0, want = 0, pulse = 0;
  return { root, hit, light, glass, height: h,
    set(f, now = false) { want = Math.max(0, Math.min(1, f)); if (now) fill = want; },
    get fill() { return fill; },
    poke() { pulse = 1; },
    // how bright the light inside is (1 as built); a level may lower it (proud plan item 8: Blackout Challenge, so the jars can be counted)
    setBright(k) { u.uK.value = k; },
    tick(t, dt) { fill += (want - fill) * Math.min(1, dt * 3); u.uFill.value = fill; light.visible = fill > 0.002; u.uCol.value = U.uChild.value; pulse = Math.max(0, pulse - dt * 1.5);
      halo.material.color.copy(U.uChild.value); halo.material.opacity = (0.18 * fill + 0.4 * pulse) * u.uK.value; root.scale.setScalar(1 + pulse * 0.03); } };
}

// ---- the Forecaster ----------------------------------------------------------------------------------------------------------------------
// A tall brass cabinet on a small cart, with one round glass eye that glows, a horn, a tray on its front and a slot that prints a pale paper
// ribbon. It has no face and no voice. Its front looks along +z.
export function forecaster(parent) {
  const root = new THREE.Group(); parent.add(root); const brass = M(BRASS), dark = M('#6a4a24');
  // the cart: a low platform, four wheels and a handle
  box(root, 0, 0.42, 0, 1.5, 0.16, 1.1, M('#5a3a22')); for (const [x, z] of [[-0.6, 0.42], [0.6, 0.42], [-0.6, -0.42], [0.6, -0.42]]) { const w = cyl(root, x, 0.26, z, 0.26, 0.12, M(IRON), 12); w.rotation.z = Math.PI / 2; }
  box(root, 0, 1.25, -0.72, 1.1, 0.06, 0.06, M(DARKCOPPER)); for (const s of [-1, 1]) box(root, s * 0.55, 0.85, -0.64, 0.06, 0.85, 0.06, M(DARKCOPPER));
  // the cabinet, with panels and rivets
  box(root, 0, 1.75, 0, 1.15, 2.5, 0.85, brass); box(root, 0, 3.05, 0, 1.3, 0.12, 0.98, dark); box(root, 0, 0.55, 0, 1.25, 0.12, 0.95, dark);
  for (const y of [1.2, 2.3]) box(root, 0, y, 0.43, 0.95, 0.04, 0.02, dark);
  for (const [x, y] of [[-0.48, 0.7], [0.48, 0.7], [-0.48, 2.9], [0.48, 2.9]]) box(root, x, y, 0.44, 0.06, 0.06, 0.02, M('#e8c878'));
  // the round eye, which turns and glows a pale warm white
  const eye = new THREE.Group(); eye.position.set(0, 2.45, 0.44); root.add(eye);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.07, 8, 24), dark); eye.add(rim);
  const eyeMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#f6efe0').multiplyScalar(0.25) }); const lens = new THREE.Mesh(new THREE.SphereGeometry(0.3, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), eyeMat); lens.rotation.x = Math.PI / 2; eye.add(lens);
  const pupil = new THREE.Mesh(new THREE.CircleGeometry(0.11, 16), new THREE.MeshBasicMaterial({ color: '#2a2418' })); pupil.position.z = 0.29; eye.add(pupil);
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTexture(), color: '#fff2d6', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); glow.scale.set(1.15, 1.15, 1); glow.position.z = 0.3; eye.add(glow);
  // the horn on top
  const horn = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.07, 0.8, 16, 1, true), M(BRASS, { side: 1 })); horn.position.set(0.25, 3.45, 0.1); horn.rotation.z = -0.5; horn.rotation.x = 0.3; root.add(horn); cyl(root, 0.08, 3.18, 0.05, 0.08, 0.3, dark, 8);
  // the tray on the front and the slot that prints
  box(root, 0, 1.45, 0.62, 1.0, 0.08, 0.42, dark); for (const s of [-1, 1]) box(root, s * 0.5, 1.53, 0.62, 0.05, 0.12, 0.42, dark);
  box(root, 0, 1.92, 0.435, 0.7, 0.08, 0.03, M('#2a2418'));
  const ribbon = new THREE.Group(); ribbon.position.set(0, 1.92, 0.45); root.add(ribbon); const paper = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 1), new THREE.MeshLambertMaterial({ color: '#f6f2e6', side: THREE.DoubleSide })); paper.geometry.translate(0, -0.5, 0); paper.scale.y = 0.001; paper.castShadow = true; ribbon.add(paper);
  // the dust sheet that hides it in the opening
  // (a draped cloth: a bell-shaped shape that hangs over the cabinet and the horn and falls in soft folds to the cart)
  // (a canvas cloth of a warm linen colour: square-shouldered over the cabinet, with the horn pushing up a peak, deep folds that hang
  //  from the corners, and an uneven hem that stops above the cart, so that the wheels and the cart's deck show below it)
  const cloth = new THREE.Group(); root.add(cloth); const clothMat = M('#d8ccb2', { side: THREE.DoubleSide });
  { const prof = [[0.001, 3.85], [0.18, 3.8], [0.42, 3.36], [0.7, 3.12], [0.8, 2.7], [0.78, 2.0], [0.8, 1.3], [0.86, 0.78]].map(([r, y]) => new THREE.Vector2(r, y));
    const g = new THREE.LatheGeometry(prof, 48); const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(z, x), down = Math.max(0, 1 - y / 3.2);
      // squarer at the shoulders, like cloth over a box; folds that deepen towards the hem; a hem that rises and falls
      const sq = 1 + 0.16 * Math.pow(Math.abs(Math.cos(2 * a)), 2) * (1 - down * 0.5), fold = 1 + down * (0.09 * Math.sin(a * 9) + 0.05 * Math.sin(a * 4 + 1.3));
      p.setX(i, x * sq * fold * 0.98); p.setZ(i, z * sq * fold * 0.74); if (y < 0.8) p.setY(i, y + 0.12 * Math.sin(a * 3 + 0.5) + 0.06 * Math.sin(a * 7)); }
    g.computeVertexNormals(); const m = new THREE.Mesh(g, clothMat); m.castShadow = m.receiveShadow = true; cloth.add(m);
    // a cord tied round the middle
    const cord = new THREE.Mesh(new THREE.TorusGeometry(0.8, 0.035, 6, 40), M('#8a5a34')); cord.rotation.x = Math.PI / 2; cord.scale.set(1.02, 0.78, 1); cord.position.y = 2.1; cloth.add(cord); }
  cloth.visible = false;
  const hit = hitBox(root, 1.6, 3.8, 1.4);
  let eyeK = 1, eyeWant = 1, look = null, printLen = 0, printWant = 0, printSpeed = 1, tickT = 0, curl = 0;
  const api = { root, eye, hit, ribbon, paper, cloth,
    eyeOn(k = 1) { eyeWant = k; return api; }, lookAt(p) { look = p ? new THREE.Vector3(...p) : null; return api; }, sheet(on = true) { cloth.visible = on; eye.visible = !on; horn.visible = !on; return api; },
    // prints a pale strip of the length given (in units) over the seconds given; the strip hangs from the slot and curls a little at its end
    print(len = 0.6, sec = 1.2) { printWant = len; printSpeed = Math.max(0.05, len / sec); tickT = 0.4; return api; }, tear() { printWant = 0; printLen = 0; return api; },
    poke() { tickT = 0.5; if (!cloth.visible) { printWant = Math.max(printWant, printLen + 0.35); printSpeed = 0.6; curl = 1; } else cloth.rotation.z = 0.05; },
    tick(t, dt) { eyeK += (eyeWant - eyeK) * Math.min(1, dt * 4); const flick = 0.92 + 0.08 * Math.sin(t * 7.3) * Math.sin(t * 2.1);
      eyeMat.color.set('#f6efe0').multiplyScalar(0.25 + eyeK * 1.25 * flick); glow.material.opacity = eyeK * 0.28 * flick;
      let yaw = Math.sin(t * 0.5) * 0.15, pitch = 0; if (look) { const wp = new THREE.Vector3(); eye.getWorldPosition(wp); const a = Math.atan2(look.x - wp.x, look.z - wp.z) - root.rotation.y; yaw = Math.max(-0.7, Math.min(0.7, Math.atan2(Math.sin(a), Math.cos(a)))); pitch = Math.max(-0.4, Math.min(0.4, -Math.atan2(look.y - wp.y, Math.hypot(look.x - wp.x, look.z - wp.z)))); }
      eye.rotation.y += (yaw - eye.rotation.y) * Math.min(1, dt * 5); eye.rotation.x += (pitch - eye.rotation.x) * Math.min(1, dt * 5);
      if (printLen < printWant) printLen = Math.min(printWant, printLen + printSpeed * dt); paper.scale.y = Math.max(0.001, printLen); ribbon.rotation.x = -0.15 - Math.min(0.5, printLen * 0.15) * (1 + curl * 0.3);
      curl = Math.max(0, curl - dt); tickT = Math.max(0, tickT - dt); root.children[0].position.y = 0.42; cloth.rotation.z *= 0.9; root.rotation.z = tickT > 0 ? Math.sin(t * 60) * 0.006 : 0; } };
  return api;
}

// ---- a tram ------------------------------------------------------------------------------------------------------------------------------
// 9 long along x, 3 high: cream and teal with a copper roof, wide windows that light warm inside at night, and a lamp at each end.
export function tram(parent, { driver } = {}) {
  const root = new THREE.Group(); parent.add(root); const g = new THREE.Group(); root.add(g);
  box(g, 0, 0.5, 0, 9, 0.5, 2.5, M('#24365e')); box(g, 0, 1.15, 0, 9, 0.8, 2.6, M('#2a7f86')); box(g, 0, 2.2, 0, 8.6, 1.3, 2.6, M('#efe4cc'));
  box(g, 0, 2.95, 0, 8.7, 0.22, 2.7, M(COPPER)); box(g, 0, 3.12, 0, 6.5, 0.2, 1.6, M(VERDI));
  for (const e of [-1, 1]) { box(g, e * 4.4, 2.0, 0, 0.5, 1.9, 2.4, M('#efe4cc')); box(g, e * 4.64, 2.25, 0, 0.06, 0.9, 1.9, M('#14303a')); }   // (backlog plan 4.5) the end window stands 0.02 proud of the cream end; at 4.62 their faces lay in one place and flickered
  const winMat = new THREE.MeshBasicMaterial({ color: '#1d3b44' }); for (const s of [-1, 1]) for (let i = 0; i < 6; i++) box(g, -3.3 + i * 1.32, 2.25, s * 1.31, 1.1, 0.9, 0.04, winMat, false);
  for (const e of [-1, 1]) { box(g, e * 4.63, 1.15, 0.8, 0.05, 0.25, 0.4, G('#fff3dc', 2.2), false); box(g, e * 4.63, 1.15, -0.8, 0.05, 0.25, 0.4, G('#fff3dc', 2.2), false); }
  for (const x of [-3, 3]) for (const s of [-1, 1]) { const w = cyl(g, x, 0.38, s * 1.0, 0.36, 0.2, M(IRON), 12); w.rotation.x = Math.PI / 2; }
  const bell = box(g, 3.5, 3.35, 0, 0.28, 0.28, 0.28, M(BRASS));
  if (driver) { driver.root.position.set(3.7, 0.45, 0); driver.root.rotation.y = Math.PI / 2; g.add(driver.root); }
  const hit = hitBox(root, 9.4, 3.4, 2.8);
  let litK = 0, ringT = 0; const off = new THREE.Color('#1d3b44'), on = new THREE.Color(AMBER).multiplyScalar(1.7);
  return { root, hit, bell, lit(k) { litK = k; }, ring() { ringT = 0.8; }, poke() { ringT = 0.8; },
    tick(t, dt) { ringT = Math.max(0, ringT - dt); bell.rotation.z = ringT > 0 ? Math.sin(t * 40) * 0.5 : 0; winMat.color.copy(off).lerp(on, litK * U.uWinK.value * 0.9 + litK * 0.08); } };
}

// ---- the Big Wheel -----------------------------------------------------------------------------------------------------------------------
// 16 high: a ring 13 across on two copper legs, twelve glass cabins that stay level, and a ring of lights. Its face looks along +z.
export function bigWheel(parent) {
  const root = new THREE.Group(); parent.add(root); const R = 6.5, hub = 8.8;
  for (const s of [-1, 1]) for (const zz of [-1.1, 1.1]) { const leg = box(root, s * 2.4, hub / 2, zz, 0.36, hub + 0.6, 0.36, M(DARKCOPPER)); leg.rotation.z = s * 0.27; }
  box(root, 0, 0.3, 0, 7.2, 0.6, 3.4, M('#d9c09a')); box(root, 0, hub, 0, 0.6, 0.6, 2.6, M(COPPER));
  const wheel = new THREE.Group(); wheel.position.y = hub; root.add(wheel);
  const bulbs = [], cabins = [];
  for (const zz of [-0.7, 0.7]) { const ring = new THREE.Mesh(new THREE.TorusGeometry(R, 0.14, 6, 64), M(COPPER)); ring.position.z = zz; ring.castShadow = true; wheel.add(ring);
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; const sp = box(wheel, Math.cos(a) * R / 2, Math.sin(a) * R / 2, zz, R, 0.09, 0.09, M('#e8dcc4')); sp.rotation.z = a; } }
  const bulbMat = new THREE.MeshBasicMaterial({ color: '#3a3020' });
  for (let i = 0; i < 48; i++) { const a = i / 48 * Math.PI * 2; for (const zz of [-0.78, 0.78]) { const b = box(wheel, Math.cos(a) * R, Math.sin(a) * R, zz, 0.2, 0.2, 0.2, bulbMat, false); bulbs.push(b); } }
  const cabMats = [M('#2a7f86'), M('#c8743f'), M('#efe4cc')];
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, c = new THREE.Group(); c.position.set(Math.cos(a) * R, Math.sin(a) * R, 0); wheel.add(c); const k = new THREE.Group(); c.add(k);
    box(k, 0, -0.95, 0, 1.2, 1.1, 1.2, cabMats[i % 3]); box(k, 0, -0.3, 0, 1.3, 0.12, 1.3, M(DARKCOPPER)); box(k, 0, -0.85, 0, 1.24, 0.5, 1.24, M('#24404a', { op: 0.7 }), false); cabins.push(k); }
  const hit = hitBox(root, 14, 16, 3);
  let speed = 0.06, boost = 0, litK = 0; const off = new THREE.Color('#3a3020'), on = new THREE.Color('#ffd9a8').multiplyScalar(3.2);
  return { root, wheel, hit, lit(k) { litK = k; }, spin(k) { speed = k; }, poke() { boost = 1.2; },
    tick(t, dt) { boost = Math.max(0, boost - dt * 0.5); wheel.rotation.z += (speed + boost * 0.5) * dt; for (const c of cabins) c.rotation.z = -wheel.rotation.z;
      bulbMat.color.copy(off).lerp(on, litK * (0.92 + 0.08 * Math.sin(t * 3))); } };
}

// ---- a wind turbine ----------------------------------------------------------------------------------------------------------------------
// 22 high: a tapering tower, a copper housing and three long blades facing +z. Lit in the child's colour, a band of light runs round the tower.
export function turbine(parent) {
  const root = new THREE.Group(); parent.add(root); const H = 22;
  const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.85, H, 10), M('#f1ece0')); tower.position.y = H / 2; tower.castShadow = true; root.add(tower);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.7, 0.7, 10), childGlow(2.6)); band.position.y = 6; band.visible = false; root.add(band);
  const band2 = band.clone(); band2.position.y = 14.5; band2.scale.setScalar(0.85); root.add(band2);
  const nac = new THREE.Group(); nac.position.y = H; root.add(nac); box(nac, 0, 0, -0.3, 1.1, 1.1, 2.8, M(COPPER)); box(nac, 0, 0.58, -0.3, 0.9, 0.1, 2.4, M(VERDI));
  const rotor = new THREE.Group(); rotor.position.z = 1.2; nac.add(rotor); const hubMesh = new THREE.Mesh(new THREE.ConeGeometry(0.5, 1.0, 10), M('#f1ece0')); hubMesh.rotation.x = Math.PI / 2; hubMesh.position.z = 0.4; rotor.add(hubMesh);
  for (let i = 0; i < 3; i++) { const bl = new THREE.Group(); bl.rotation.z = i * Math.PI * 2 / 3; rotor.add(bl); const b = box(bl, 0, 4.6, 0, 0.62, 9.2, 0.14, M('#f6f2ea')); b.geometry = new THREE.BoxGeometry(0.62, 9.2, 0.14); const tip = box(bl, 0, 8.9, 0, 0.4, 0.8, 0.15, M('#e0503a')); tip.castShadow = false; }
  const lamp = box(nac, 0, 0.72, -1.2, 0.26, 0.26, 0.26, G('#ff5a4a', 3), false); lamp.visible = false;
  const hit = hitBox(root, 4, H + 10, 4);
  let sp = 0.35, boost = 0, glowK = 0;
  return { root, rotor, hit, speed(k) { sp = k; }, glow(k) { glowK = k; band.visible = band2.visible = k > 0.01; band.scale.y = band2.scale.y = 0.2 + 0.8 * k; }, hubLight(on) { lamp.visible = on; }, poke() { boost = 2.2; },
    tick(t, dt) { boost = Math.max(0, boost - dt * 0.8); rotor.rotation.z -= (sp * 2.6 + boost) * dt; if (lamp.visible) lamp.material.color.set('#ff5a4a').multiplyScalar(Math.sin(t * 2.4) > 0 ? 3 : 0.4); } };
}

// ---- the Old Engine's pollution ------------------------------------------------------------------------------------------------------------
// A flat grey-brown cloud from the chimney that rises, flattens and drifts. It is dull on purpose: no glow, no light, and it dims what is behind it.
export function engine(parent, { top = [0, 16, 0], drift = [-0.72, 0.05, -0.7] } = {}) {
  const root = new THREE.Group(); parent.add(root); const N = 80, puffs = [], geo = new THREE.IcosahedronGeometry(1, 1), mat = new THREE.MeshLambertMaterial({ color: '#6e6253', transparent: true, opacity: 0.9, depthWrite: false, flatShading: true });
  for (let i = 0; i < N; i++) { const m = new THREE.Mesh(geo, mat.clone()); m.visible = false; root.add(m); puffs.push({ m, age: 99, life: 16 + Math.random() * 8, seed: Math.random() }); }
  const hit = hitBox(root, 4, 6, 4, 0); hit.position.set(top[0], top[1] + 2, top[2]);
  let rate = 0, acc = 0, shake = 0; const dir = new THREE.Vector3(...drift).normalize();
  const emit = (k = 1) => { const p = puffs.find((q) => q.age >= q.life); if (!p) return; p.age = 0; p.k = k; p.m.visible = true; p.m.position.set(top[0] + (Math.random() - 0.5) * 0.6, top[1], top[2] + (Math.random() - 0.5) * 0.6); };
  return { root, hit, get on() { return rate > 0.01; }, set(k) { rate = k; }, cough() { shake = 0.6; for (let i = 0; i < 5; i++) emit(1.4); }, poke() { shake = 0.6; for (let i = 0; i < 4; i++) emit(1.3); },
    tick(t, dt) { shake = Math.max(0, shake - dt); acc += rate * dt * 3.2; while (acc > 1) { acc -= 1; emit(1); }
      for (const p of puffs) { if (p.age >= p.life) { p.m.visible = false; continue; } p.age += dt; const f = p.age / p.life, s = (0.8 + f * 5.5) * (p.k || 1);
        p.m.position.addScaledVector(dir, dt * (1.2 + f * 2.2)); p.m.position.y += dt * (1.6 * (1 - f) + 0.1); p.m.position.x += Math.sin(t * 0.7 + p.seed * 9) * dt * 0.2;
        p.m.scale.set(s, s * (0.55 - f * 0.25), s * 0.8); p.m.material.opacity = 0.88 * Math.min(1, p.age * 2) * (1 - f * f); p.m.rotation.y = p.seed * 6 + f; } } };
}

// ---- the beads of light ------------------------------------------------------------------------------------------------------------------
// Each line is a list of points [x, z, y]. More power is more beads, closer together and a little faster; a line with no beads is plainly empty.
// Beads from the sun, the wind and the jars are in the child's colour; beads from the Old Engine are dull grey-brown.
export function beads(parent, lines) {
  const MAX = 2600, geo = new THREE.IcosahedronGeometry(0.2, 1), mat = new THREE.MeshBasicMaterial({ color: '#ffffff' });
  const mesh = new THREE.InstancedMesh(geo, mat, MAX); mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage); mesh.count = 0; mesh.frustumCulled = false; parent.add(mesh);
  mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 3), 3);
  const state = {}; for (const [name, pts] of Object.entries(lines)) { const P = pts.map((p) => new THREE.Vector3(p[0], p[2], p[1])), segs = []; let L = 0; for (let i = 0; i + 1 < P.length; i++) { const l = P[i].distanceTo(P[i + 1]); segs.push({ a: P[i], b: P[i + 1], l, s: L }); L += l; } state[name] = { segs, L, amount: 0, shown: 0, kind: 'bright', off: Math.random() }; }
  const at = (st, d, out) => { for (const s of st.segs) if (d <= s.s + s.l) return out.copy(s.a).lerp(s.b, (d - s.s) / s.l); return out.copy(st.segs[st.segs.length - 1].b); };
  const m4 = new THREE.Matrix4(), v = new THREE.Vector3(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), col = new THREE.Color(), dull = new THREE.Color('#5e5246').multiplyScalar(0.55);
  // sparks: a burst where a bead was clicked
  const sparkGeo = new THREE.BufferGeometry(), SN = 40, sp = new Float32Array(SN * 3), sv = []; sparkGeo.setAttribute('position', new THREE.BufferAttribute(sp, 3));
  const sparks = new THREE.Points(sparkGeo, new THREE.PointsMaterial({ size: 0.35, color: U.uChild.value.clone().multiplyScalar(3), transparent: true, opacity: 0, depthWrite: false })); sparks.frustumCulled = false; parent.add(sparks); let sparkT = -9, now = 0;
  const api = { mesh, lines: state,
    flow(name, amount, kind = 'bright') { const st = state[name]; if (!st) return api; st.amount = Math.max(0, Math.min(10, amount)); st.kind = kind; return api; },
    clear() { for (const st of Object.values(state)) st.amount = 0; return api; },
    spark(p) { sparkT = now; for (let i = 0; i < SN; i++) { sp[i * 3] = p.x; sp[i * 3 + 1] = p.y; sp[i * 3 + 2] = p.z; sv[i] = new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.3, Math.random() - 0.5).multiplyScalar(5); } sparkGeo.attributes.position.needsUpdate = true; },
    tick(t, dt) { now = t; let n = 0;
      for (const st of Object.values(state)) { st.shown += (st.amount - st.shown) * Math.min(1, dt * 2.5); if (st.shown < 0.05) continue;
        const gap = 3.6 / (0.6 + st.shown * 0.55), count = Math.floor(st.L / gap), speed = 4 + st.shown * 0.45, off = (t * speed + st.off * gap) % gap;
        if (st.kind === 'engine') col.copy(dull); else col.copy(U.uChild.value).multiplyScalar(3.4);
        for (let i = 0; i <= count && n < MAX; i++) { const d = off + i * gap; if (d > st.L) break; at(st, d, v); const s = 0.75 + 0.35 * Math.min(1, st.shown / 6) + 0.18 * Math.sin(t * 6 + i); sc.set(s, s, s);
          const edge = Math.min(1, d / 1.2, (st.L - d) / 1.2); sc.multiplyScalar(Math.max(0.15, edge) * Math.min(1, st.shown * 1.5)); m4.compose(v, q, sc); mesh.setMatrixAt(n, m4); mesh.setColorAt(n, col); n++; } }
      mesh.count = n; mesh.instanceMatrix.needsUpdate = true; mesh.instanceColor.needsUpdate = true;
      const s = t - sparkT; if (s < 0.8) { for (let i = 0; i < SN; i++) { sp[i * 3] += sv[i].x * dt; sp[i * 3 + 1] += sv[i].y * dt; sp[i * 3 + 2] += sv[i].z * dt; sv[i].y -= dt * 4; } sparkGeo.attributes.position.needsUpdate = true; sparks.material.opacity = 1 - s / 0.8; sparks.material.color.copy(U.uChild.value).multiplyScalar(3); } else sparks.material.opacity = 0; } };
  return api;
}

// ---- a soft cloud ------------------------------------------------------------------------------------------------------------------------
// A cluster of soft round shapes, lit from above and darker underneath, which a level can drag and which puffs up when clicked.
const CLOUD_V = `varying vec3 vN; varying vec3 vW; void main() { vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;
const CLOUD_F = `uniform vec3 uTopC; uniform vec3 uBelly; uniform vec3 uRim; uniform float uFlash; varying vec3 vN; varying vec3 vW; void main() { float up = vN.y * 0.5 + 0.5; vec3 c = mix(uBelly, uTopC, smoothstep(0.15, 0.85, up)); float rim = pow(1.0 - abs(dot(normalize(vN), normalize(cameraPosition - vW))), 2.0); c += uRim * rim * 0.5; c = mix(c, vec3(1.3, 1.35, 1.5), uFlash * 0.6); gl_FragColor = vec4(c, 1.0); }`;
export const cloudUniforms = { uTopC: { value: new THREE.Color('#ffffff') }, uBelly: { value: new THREE.Color('#c8d2e4') }, uRim: { value: new THREE.Color('#ffe8c8') }, uFlash: U.uFlash };
const cloudMat = new THREE.ShaderMaterial({ uniforms: cloudUniforms, vertexShader: CLOUD_V, fragmentShader: CLOUD_F, fog: false });
export function puffCloud(parent, size = 1, seed = 1) {
  const root = new THREE.Group(); parent.add(root); const g = new THREE.Group(); root.add(g); const geo = new THREE.IcosahedronGeometry(1, 3);
  const r = (i) => Math.abs(Math.sin(seed * 91.7 + i * 12.9) * 43758.5) % 1;
  for (let i = 0; i < 9; i++) { const m = new THREE.Mesh(geo, cloudMat); const a = (i - 4) / 4; const s = (1.6 + r(i) * 1.6) * (1 - Math.abs(a) * 0.45) * size; m.position.set(a * 4.2 * size, (r(i + 20) * 0.9 + (1 - Math.abs(a)) * 0.8) * size, (r(i + 40) - 0.5) * 2.4 * size); m.scale.set(s * 1.1, s * 0.82, s); g.add(m); }
  const base = new THREE.Mesh(geo, cloudMat); base.scale.set(5.2 * size, 1.1 * size, 2.4 * size); base.position.y = -0.2 * size; g.add(base);
  const hit = hitBox(root, 10 * size, 4 * size, 5 * size, 0.6 * size);
  let puff = 0;
  return { root, hit, poke() { puff = 1; }, tick(t, dt) { puff = Math.max(0, puff - dt * 1.4); const s = 1 + Math.sin((1 - puff) * Math.PI) * 0.18 * (puff > 0 ? 1 : 0); g.scale.set(s, s, s); g.position.y = Math.sin(t * 0.3 + seed) * 0.15; } };
}
