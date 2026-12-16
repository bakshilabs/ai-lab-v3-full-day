// The people of the valley and Maple the dog (DIRECTION.md section 4, "The people, by name and role"). Block people with faces, arms and legs,
// dressed for deep snow, who breathe, blink, look at things and answer a click. Nobody here panics, shouts or cries. A grown-up is 2 units tall.
//   person(parent, look)  one person. look: k (height, 1 is a grown-up), skin, hair, style ('short', 'long', 'bun', 'curly', 'braids', 'bald'),
//                         shirt, coat (a long coat), jacket, legs, boots, hat (a woolly hat), bobble, scarf, beard, headset, glasses, mug, bag,
//                         tablet, lantern, blanket, apron, chair (sits in a wheelchair)
//   It gives back { root, head, hit, at(x, y, z), face(a), look([x, y, z] | null), pose(name), wave(s), cheer(s), smile(s), nod(), poke(towards),
//   walk(points, speed, loop), stop(), setScarf(hex), lanternOn(k), tick(t, dt) }. pose: 'stand', 'hold', 'point', 'sit', 'arms', 'mug', 'write'
//   NAMED holds the looks of everyone in section 4; folk(parent, names) builds them; dog(parent) is Maple
import { THREE } from '../../level-kit/stage.js';

const INK = '#1d2233';
import { SKINS, HAIRS, NAMED } from './names.js';
export { SKINS, HAIRS, NAMED };
const MATS = new Map();
export const mat = (hex, o = {}) => { const k = hex + JSON.stringify(o); if (!MATS.has(k)) { const m = o.glow ? new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(o.glow) }) : new THREE.MeshLambertMaterial({ color: hex }); if (o.op) { m.transparent = true; m.opacity = o.op; m.depthWrite = false; } MATS.set(k, m); } return MATS.get(k); };
const box = (g, x, y, z, w, h, d, hex, m) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m || mat(hex)); b.position.set(x, y, z); b.castShadow = true; b.receiveShadow = true; g.add(b); return b; };


export function person(parent, o = {}) {
  const k = o.k || 1, root = new THREE.Group(); parent.add(root); const body = new THREE.Group(); body.scale.setScalar(k * 0.9); root.add(body);
  const skin = o.skin || SKINS[0], hair = o.hair || HAIRS[0], top = o.coat || o.jacket || o.shirt || '#3f78b5', legs = o.legs || '#2b3a55', boots = o.boots || '#2a2a33';
  const wide = o.broad ? 1.16 : 1;
  const leg = (s) => { const g = new THREE.Group(); g.position.set(s * 0.15 * wide, 0.86, 0); body.add(g); box(g, 0, -0.4, 0, 0.25, 0.8, 0.27, legs); box(g, 0, -0.76, 0.05, 0.3, 0.2, 0.4, boots); box(g, 0, -0.62, 0, 0.32, 0.08, 0.32, boots); return g; };
  const L = leg(-1), R = leg(1);
  const torso = new THREE.Group(); torso.position.set(0, 0.86, 0); body.add(torso);
  box(torso, 0, 0.36, 0, 0.62 * wide, 0.76, 0.38, top);
  if (o.coat) { box(torso, 0, -0.22, 0, 0.68 * wide, 0.46, 0.44, o.coat); box(torso, 0, 0.36, 0.2, 0.12, 0.7, 0.02, o.shirt || '#e9dcc4'); for (const y of [0.55, 0.3, 0.05, -0.2]) box(torso, 0.1, y, 0.225, 0.06, 0.06, 0.02, '#e8c890'); }
  if (o.jacket) { box(torso, 0, 0.0, 0, 0.66 * wide, 0.14, 0.42, o.jacket); box(torso, 0, 0.36, 0.195, 0.05, 0.66, 0.02, '#d8d8de'); box(torso, 0, 0.7, 0, 0.5, 0.1, 0.42, o.jacket); }
  if (o.apron) box(torso, 0, 0.12, 0.2, 0.52, 0.72, 0.03, o.apron);
  if (o.pack) box(torso, 0, 0.4, -0.27, 0.48, 0.52, 0.2, o.pack);
  box(torso, 0, 0.77, 0, 0.2, 0.08, 0.2, skin);
  // a scarf in the crew's colour (Captain Ife; every crew member may take one)
  let scarfMat = null; if (o.scarf) { scarfMat = new THREE.MeshLambertMaterial({ color: typeof o.scarf === 'string' ? o.scarf : '#1fa39a' }); box(torso, 0, 0.76, 0, 0.42, 0.14, 0.34, null, scarfMat); box(torso, 0.12, 0.5, 0.2, 0.12, 0.42, 0.05, null, scarfMat); }
  const arm = (s) => { const g = new THREE.Group(); g.position.set(s * 0.4 * wide, 0.68, 0); torso.add(g); box(g, 0, -0.3, 0, 0.18, 0.62, 0.21, top); box(g, 0, -0.66, 0, 0.2, 0.12, 0.22, o.gloves || top); box(g, 0, -0.76, 0, 0.17, 0.12, 0.19, skin); return g; };
  const LA = arm(-1), RA = arm(1);
  // things carried: a mug (right hand), a notepad, a tablet (both hands in front), a big bag (left), a lantern (left hand)
  let mugM = null; if (o.mug) { mugM = new THREE.Group(); mugM.position.set(0, -0.82, 0.1); RA.add(mugM); box(mugM, 0, -0.06, 0, 0.17, 0.2, 0.17, '#f2ece0'); box(mugM, 0.11, -0.05, 0, 0.04, 0.1, 0.05, '#f2ece0'); box(mugM, 0, 0.04, 0, 0.13, 0.02, 0.13, '#6a3a1a'); }
  if (o.pad) { const p = box(RA, 0, -0.84, 0.1, 0.22, 0.03, 0.3, '#f6f2e4'); p.rotation.x = 0.4; }
  if (o.tablet) { const t = box(LA, 0.05, -0.82, 0.14, 0.42, 0.3, 0.04, '#2a2e38'); t.rotation.x = -0.4; const sc = box(LA, 0.05, -0.82, 0.165, 0.36, 0.24, 0.01, null, mat('#7ab8e8', { glow: 1.4 })); sc.rotation.x = -0.4; sc.castShadow = false; }
  if (o.bag) { box(LA, 0, -0.95, 0.0, 0.2, 0.36, 0.48, o.bag); box(LA, 0, -0.72, 0, 0.04, 0.12, 0.18, '#5a2a1a'); }
  let lantern = null, lanternLight = null; if (o.lantern) { lantern = new THREE.Group(); lantern.position.set(0, -0.78, 0.08); lantern.scale.setScalar(1.3); LA.add(lantern); box(lantern, 0, -0.04, 0, 0.03, 0.1, 0.03, '#3a2a20');
    box(lantern, 0, -0.14, 0, 0.24, 0.05, 0.24, '#3a3a40'); box(lantern, 0, -0.44, 0, 0.26, 0.05, 0.26, '#3a3a40'); lanternLight = box(lantern, 0, -0.29, 0, 0.18, 0.24, 0.18, null, new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffb24a').multiplyScalar(2.6) })); lanternLight.castShadow = false; }
  // the head, with a face that looks along +z
  const head = new THREE.Group(); head.position.set(0, 0.8, 0); torso.add(head);
  box(head, 0, 0.23, 0, 0.5, 0.48, 0.46, skin);
  const eyes = [], glints = [];
  for (const s of [-1, 1]) { const e = box(head, s * 0.11, 0.27, 0.235, 0.08, 0.1, 0.02, INK); e.castShadow = false; eyes.push(e); const gl = box(head, s * 0.11 + 0.018, 0.3, 0.246, 0.025, 0.025, 0.01, null, mat('#ffffff', { glow: 1.1 })); gl.castShadow = false; glints.push(gl);
    box(head, s * 0.11, 0.36, 0.235, 0.12, 0.03, 0.02, o.style === 'bald' ? HAIRS[7] : hair).castShadow = false; box(head, s * 0.19, 0.17, 0.234, 0.08, 0.05, 0.02, null, mat('#f09a88')).castShadow = false; }
  box(head, 0, 0.21, 0.25, 0.07, 0.08, 0.05, skin).castShadow = false;
  const mouth = box(head, 0, 0.11, 0.236, 0.15, 0.035, 0.02, null, mat('#a8343e')); mouth.castShadow = false;
  if (o.glasses) for (const s of [-1, 1]) box(head, s * 0.11, 0.27, 0.25, 0.15, 0.13, 0.012, null, mat('#2a2a33', { op: 0.55 })).castShadow = false;
  if (o.beard) { box(head, 0, 0.06, 0.16, 0.5, 0.2, 0.18, hair); box(head, 0, 0.0, 0.1, 0.4, 0.14, 0.2, hair); for (const s of [-1, 1]) box(head, s * 0.24, 0.18, 0.08, 0.04, 0.2, 0.3, hair); box(head, 0, 0.11, 0.252, 0.13, 0.03, 0.01, null, mat('#a8343e')).castShadow = false; }
  const st = o.style || 'short';
  if (st !== 'bald') { box(head, 0, 0.47, -0.02, 0.54, 0.12, 0.52, hair); box(head, 0, 0.3, -0.22, 0.54, 0.36, 0.08, hair); for (const s of [-1, 1]) box(head, s * 0.26, 0.36, -0.03, 0.04, 0.2, 0.42, hair); }
  else { box(head, 0, 0.26, -0.22, 0.52, 0.18, 0.06, hair); for (const s of [-1, 1]) box(head, s * 0.26, 0.26, -0.06, 0.04, 0.16, 0.3, hair); }
  if (st === 'long') { box(head, 0, 0.08, -0.22, 0.54, 0.5, 0.1, hair); for (const s of [-1, 1]) box(head, s * 0.27, 0.12, -0.05, 0.06, 0.42, 0.34, hair); }
  if (st === 'bun') box(head, 0, 0.56, -0.18, 0.22, 0.2, 0.2, hair);
  if (st === 'curly') for (const [x, z] of [[-0.2, 0.1], [0.2, 0.1], [0, -0.1], [-0.22, -0.15], [0.22, -0.15]]) box(head, x, 0.52, z, 0.18, 0.14, 0.18, hair);
  // braids: Captain Ife's grey braids hang behind her shoulders
  if (st === 'braids') for (const s of [-1, 0, 1]) { for (let i = 0; i < 5; i++) box(head, s * 0.16, 0.18 - i * 0.16, -0.25 - (i > 1 ? 0.03 : 0), 0.1, 0.13, 0.1, i % 2 ? hair : '#b4aea6'); }
  if (o.hat) { box(head, 0, 0.5, -0.015, 0.58, 0.22, 0.54, o.hat); box(head, 0, 0.4, 0.0, 0.6, 0.09, 0.58, o.hat === '#e6e0d6' ? '#d65a48' : '#f2ece0'); if (o.bobble) box(head, 0, 0.68, -0.01, 0.2, 0.16, 0.2, o.bobble); }
  if (o.cap) { box(head, 0, 0.52, -0.02, 0.58, 0.16, 0.55, o.cap); box(head, 0, 0.465, 0.3, 0.42, 0.04, 0.2, o.cap); }
  if (o.bakerHat) { box(head, 0, 0.6, -0.02, 0.52, 0.3, 0.46, '#fbf8f0'); box(head, 0, 0.82, -0.02, 0.6, 0.16, 0.56, '#fbf8f0'); }
  if (o.headset) { box(head, 0, 0.53, -0.02, 0.1, 0.05, 0.56, '#2a2a33'); for (const s of [-1, 1]) box(head, s * 0.28, 0.26, 0, 0.06, 0.16, 0.16, '#2a2a33'); const mic = box(head, 0.2, 0.12, 0.18, 0.03, 0.03, 0.22, '#2a2a33'); mic.rotation.y = -0.6; box(head, 0.13, 0.11, 0.28, 0.06, 0.05, 0.05, '#3a3a44'); }
  // a blanket round the shoulders (Brook House in the evening, the family on the sled)
  if (o.blanket) { box(torso, 0, 0.42, -0.02, 0.74 * wide, 0.62, 0.48, o.blanket); box(torso, 0, 0.0, 0.0, 0.7, 0.4, 0.46, o.blanket); }
  // the wheelchair (Sam)
  let chair = null; if (o.chair) { chair = new THREE.Group(); root.add(chair); const m = '#3a4252'; box(chair, 0, 0.5, -0.04, 0.62, 0.08, 0.56, m); box(chair, 0, 0.84, -0.3, 0.62, 0.62, 0.06, m); for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.06, 20), mat('#2a2a33')); w.rotation.z = Math.PI / 2; w.position.set(s * 0.36, 0.36, -0.08); w.castShadow = true; chair.add(w); const rim = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.02, 6, 24), mat('#c8ccd4')); rim.rotation.y = Math.PI / 2; rim.position.set(s * 0.4, 0.36, -0.08); chair.add(rim); box(chair, s * 0.3, 0.1, 0.24, 0.06, 0.14, 0.06, '#2a2a33'); box(chair, s * 0.32, 0.7, -0.04, 0.05, 0.04, 0.5, m); } }
  const hit = new THREE.Mesh(new THREE.BoxGeometry(0.95, 2.15 * k, 0.95), new THREE.MeshBasicMaterial({ visible: false })); hit.position.y = 1.05 * k; root.add(hit);
  // ---- what the person does ----
  const S = { wave: 0, cheer: 0, smile: 0, sm: 0, nod: 0, ease: 1, look: null, yaw: 0, path: null, speed: 1.2, loop: true, seg: 0, along: 0, walking: false, pose: o.chair ? 'sit' : (o.pose || (o.mug ? 'mug' : 'stand')), phase: Math.random() * 10, blinkAt: 1 + Math.random() * 4 };
  const v3 = new THREE.Vector3();
  const P = { name: o.name, root, body, head, torso, arms: [LA, RA], legs: [L, R], hit, lantern, look: o, k, kind: 'person',
    wave(sec = 2.4) { S.wave = sec; return P; }, cheer(sec = 2.4) { S.cheer = sec; return P; }, smile(sec = 3) { S.smile = sec; return P; }, nod() { S.nod = 0.7; return P; },
    look(pt) { S.look = pt ? new THREE.Vector3(...pt) : null; return P; }, face(a) { root.rotation.y = a; return P; }, pose(n) { S.pose = n; return P; },
    walk(points, speed = 1.2, loop = true, along = 0) { S.path = points; S.speed = speed; S.loop = loop; S.seg = 0; S.along = along; S.walking = true; return P; }, stop() { S.walking = false; return P; },
    poke(towards) { S.smile = 3; S.wave = 2.0; if (towards) { S.look = new THREE.Vector3(...towards); setTimeout(() => { S.look = null; }, 2600); } return P; },
    at(x, y, z) { root.position.set(x, y, z); return P; }, setScarf(hex) { if (scarfMat) scarfMat.color.set(hex); return P; },
    lanternOn(kk) { if (lanternLight) lanternLight.material.color.set('#ffb24a').multiplyScalar(0.4 + kk * 2.4); return P; },
    tick(t, dt) {
      const ph = t + S.phase; torso.scale.y = 1 + Math.sin(ph * 1.7) * 0.012;
      S.blinkAt -= dt; const bl = S.blinkAt < 0 && S.blinkAt > -0.12; if (S.blinkAt < -0.12) S.blinkAt = 2 + Math.random() * 4; for (const e of eyes) e.scale.y = bl ? 0.15 : 1; for (const g of glints) g.visible = !bl;
      const smTo = S.smile > 0 ? 1 : 0.35, step = dt / 0.15; S.sm = S.sm < smTo ? Math.min(smTo, S.sm + step) : Math.max(smTo, S.sm - step); mouth.scale.set(1 + 0.5 * S.sm, 1 + 0.9 * S.sm, 1); if (S.smile > 0) S.smile -= dt;
      let yaw = Math.sin(ph * 0.31) * 0.12, pitch = 0;
      if (S.look) { v3.copy(S.look); if (root.parent) root.parent.worldToLocal(v3); const p0 = root.position, a = Math.atan2(v3.x - p0.x, v3.z - p0.z) - root.rotation.y; yaw = Math.max(-1.2, Math.min(1.2, Math.atan2(Math.sin(a), Math.cos(a)))); pitch = -Math.atan2(v3.y - (p0.y + 1.8 * k), Math.hypot(v3.x - p0.x, v3.z - p0.z)) * 0.6; }
      S.yaw += (yaw - S.yaw) * Math.min(1, dt * 5); head.rotation.y = S.yaw * 0.7; torso.rotation.y = S.yaw * 0.3; head.rotation.x = Math.max(-0.4, Math.min(0.3, pitch)) + (S.nod > 0 ? Math.sin((0.7 - S.nod) * 18) * 0.18 : 0); if (S.nod > 0) S.nod -= dt;
      const easeTo = S.walking ? 0 : 1; S.ease += Math.max(-dt / 0.3, Math.min(dt / 0.3, easeTo - S.ease)); const sd = S.phase, ease = S.ease;
      let la = (-0.1 - 0.12 * Math.abs(Math.sin(sd * 3.1))) * ease, ra = (-0.18 - 0.2 * Math.abs(Math.sin(sd * 1.7)) + Math.sin(ph * 0.9) * 0.04) * ease, laz = 0.12 * ease, raz = -0.14 * ease;
      body.rotation.z = ease * (0.03 * Math.sign(Math.sin(sd * 2.3)) + Math.sin(ph * 0.4) * 0.012); head.rotation.z = ease * (0.06 * Math.sin(sd * 5.3) + Math.sin(ph * 0.5) * 0.03);
      if (S.pose === 'hold' || o.tablet) { la = -0.95; laz = 0.25; } if (S.pose === 'hold') ra = -0.9;
      if (S.pose === 'mug') { ra = -1.25 + Math.sin(ph * 0.5) * 0.06; raz = 0.2; }
      if (S.pose === 'write') { ra = -1.1 + Math.sin(ph * 6) * 0.05; raz = 0.25; la = -0.8; laz = 0.2; }
      if (S.pose === 'point') { ra = -1.45; raz = 0.15; } if (S.pose === 'arms') { la = -0.7; ra = -0.7; laz = 0.6; raz = -0.6; }
      if (lantern) { la = -0.3 + Math.sin(ph * 1.1) * 0.04; lantern.rotation.z = Math.sin(ph * 1.9) * 0.08; }
      if (S.walking && S.path) { const sw = Math.sin(ph * S.speed * 5.2) * 0.5; L.rotation.x = sw; R.rotation.x = -sw; if (!lantern) la = -sw * 0.8; ra = sw * 0.8; body.position.y = Math.abs(Math.cos(ph * S.speed * 5.2)) * 0.05;
        let [ax, az] = S.path[S.seg], [bx, bz] = S.path[(S.seg + 1) % S.path.length]; const len = Math.hypot(bx - ax, bz - az) || 1; S.along += S.speed * dt;
        if (S.along >= len) { S.along -= len; S.seg++; if (S.seg >= S.path.length - (S.loop ? 0 : 1)) { if (S.loop) S.seg = 0; else { S.walking = false; S.seg = S.path.length - 1; } } [ax, az] = S.path[S.seg]; [bx, bz] = S.path[(S.seg + 1) % S.path.length]; }
        const f = Math.min(1, S.along / (Math.hypot(bx - ax, bz - az) || 1)); root.position.x = ax + (bx - ax) * f; root.position.z = az + (bz - az) * f; const want = Math.atan2(bx - ax, bz - az); const dA = Math.atan2(Math.sin(want - root.rotation.y), Math.cos(want - root.rotation.y)); root.rotation.y += dA * Math.min(1, dt * 6);
      } else { L.rotation.x *= 0.8; R.rotation.x *= 0.8; body.position.y *= 0.8; }
      if (S.pose === 'sit') { L.rotation.x = -1.45; R.rotation.x = -1.45; body.position.y = -0.36 * k * 0.9 + (o.chair ? 0.12 : 0); body.position.z = o.chair ? -0.02 : 0; }
      if (S.wave > 0) { S.wave -= dt; ra = -2.7; raz = Math.sin(ph * 9) * 0.35 + 0.2; }
      if (S.cheer > 0) { S.cheer -= dt; ra = -2.8; la = -2.8; raz = 0.25; laz = -0.25; body.position.y = Math.abs(Math.sin(ph * 6)) * 0.18; }
      const f = Math.min(1, dt * 10); LA.rotation.x += (la - LA.rotation.x) * f; RA.rotation.x += (ra - RA.rotation.x) * f; LA.rotation.z += (laz - LA.rotation.z) * f; RA.rotation.z += (raz - RA.rotation.z) * f;
    } };
  return P;
}

// everyone named, built into parent and kept by name. names: true for all, or a list
export function folk(parent, names = true, colour = '#1fa39a') { const out = {}; for (const n of (names === true ? Object.keys(NAMED) : names)) { const look = { ...NAMED[n], name: n }; if (look.scarf) look.scarf = colour; out[n] = person(parent, look); } return out; }

// Maple: a large fluffy cream dog with a scarf in the crew's colour. She wags, gives one deep woof and shakes off snow
export function dog(parent, colour = '#1fa39a') { const root = new THREE.Group(); parent.add(root); const g = new THREE.Group(); root.add(g); const fur = '#ecd6b0', deep = '#d8b888', nose = INK;
  box(g, 0, 0.62, 0, 0.62, 0.56, 1.1, fur); box(g, 0, 0.66, 0, 0.7, 0.4, 0.9, fur); box(g, 0, 0.42, 0.02, 0.5, 0.16, 0.9, deep);
  const legs = []; for (const [x, z] of [[-0.2, 0.38], [0.2, 0.38], [-0.2, -0.38], [0.2, -0.38]]) legs.push(box(g, x, 0.22, z, 0.18, 0.44, 0.18, fur));
  const head = new THREE.Group(); head.position.set(0, 0.98, 0.58); g.add(head); box(head, 0, 0.06, 0, 0.5, 0.44, 0.44, fur); box(head, 0, -0.04, 0.28, 0.26, 0.2, 0.22, '#f6e8cc'); box(head, 0, 0.02, 0.4, 0.1, 0.08, 0.04, nose);
  for (const s of [-1, 1]) { const ear = box(head, s * 0.24, 0.24, -0.04, 0.12, 0.26, 0.2, deep); ear.rotation.z = s * 0.4; box(head, s * 0.11, 0.12, 0.225, 0.07, 0.07, 0.02, nose); }
  const tongue = box(head, 0, -0.14, 0.34, 0.1, 0.03, 0.08, '#e07a8a'); tongue.visible = false;
  const scarfMat = new THREE.MeshLambertMaterial({ color: colour }); box(g, 0, 0.92, 0.48, 0.62, 0.14, 0.24, null, scarfMat); box(g, 0.18, 0.72, 0.6, 0.12, 0.34, 0.06, null, scarfMat);
  const tail = new THREE.Group(); tail.position.set(0, 0.86, -0.55); g.add(tail); const tb = box(tail, 0, 0.16, -0.08, 0.2, 0.42, 0.2, fur); tb.rotation.x = -0.7;
  const hit = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.3, 1.6), new THREE.MeshBasicMaterial({ visible: false })); hit.position.y = 0.6; root.add(hit);
  let wag = 0, woof = 0, shake = 0, lying = false; const phase = Math.random() * 5;
  const D = { root, head, hit, kind: 'dog', name: 'maple', setScarf(hex) { scarfMat.color.set(hex); }, poke() { wag = 2.5; woof = 0.35; shake = 0.8; }, wagNow() { wag = 2; },
    lie(on = true) { lying = on; for (const l of legs) l.visible = !on; g.position.y = on ? -0.34 : 0; },
    at(x, y, z) { root.position.set(x, y, z); return D; }, face(a) { root.rotation.y = a; return D; },
    tick(t, dt) { wag = Math.max(0, wag - dt); woof = Math.max(0, woof - dt); shake = Math.max(0, shake - dt); tail.rotation.z = Math.sin(t * (wag > 0 ? 20 : 4)) * (wag > 0 ? 0.7 : 0.2);
      head.rotation.x = woof > 0 ? -0.3 : (lying ? 0.25 : 0) + Math.sin(t * 0.7 + phase) * 0.05; head.rotation.y = Math.sin(t * 0.4 + phase) * 0.3; tongue.visible = wag > 0 || woof > 0;
      g.rotation.z = shake > 0 ? Math.sin(t * 40) * 0.12 * shake : 0; g.position.y = (lying ? -0.34 : 0) + (woof > 0 ? 0.06 : 0) + Math.sin(t * 1.6 + phase) * 0.008; } };
  return D;
}
