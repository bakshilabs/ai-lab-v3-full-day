// Mars Landing: Zara, Tomas and Noor (DIRECTION.md section 4, "The people"; the looks of Zara and Tomas are those of Rocket Base, now in white suits).
// Block people with faces, arms and legs who look at what is happening and react. A grown-up is about 2 units tall and faces +z.
//   crew(parent, 'zara' | 'tomas' | 'noor', { colour, helmet })   colour is the child's mission colour, on the shoulder patches; helmet: a large clear visor
//   It gives back { root, head, torso, LA, RA, L, R, holds, hit, tick(t, dt), at(x, y, z), face(angle), look([x, y, z] | null), pose(name), wave(s), cheer(s), salute(s), wince(s), nod(s), lean(k), poke() }
//     pose: 'stand' | 'hold' | 'point' | 'arms' | 'sit' | 'mug' | 'clip' | 'stick' | 'pocket' | 'glass' (Noor at rest: her magnifying glass held at chest height, clear of her face) | 'bars' (both hands on the glide bars) | 'kneel' | 'flag' | 'elbows' (both elbows resting on a table)
//   reach([x, y, z], side)   one straight arm points at a place of the scene (side -1 or 1 is the arm at its own left or right); Noor's glass is then at arm's length, in line with the arm
//   settle(P)   for a still picture: the head turns to where the person looks at once
import { mat, glow, COL, THREE } from './mats.js';
const INK = '#1d2233', VISOR = new THREE.MeshBasicMaterial({ color: '#e9f4fb', transparent: true, opacity: 0.03, depthWrite: false }), LENS = new THREE.MeshBasicMaterial({ color: '#cfeaf4', transparent: true, opacity: 0.45, side: THREE.DoubleSide, depthWrite: false });   // the glass: with the lighting effects on, colours are mixed before the picture is brightened, so 3 per cent there looks like the 10 per cent of a plain drawing and the faces stay clear
export const SKINS = ['#f2cba4', '#d9a679', '#b07a52', '#7d5238', '#f6dcc0', '#c48a5c'], HAIRS = ['#2a1d14', '#5a3720', '#8a5a2e'];
const box = (g, x, y, z, w, h, d, hex, m) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m || mat(hex)); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; g.add(o); return o; };
const SUIT = { suit: COL.suit, trim: COL.teal, shoes: '#dfe3e8', gloves: '#e4e7ec' };
export const NAMED = { zara: { k: 0.98, skin: SKINS[1], hair: HAIRS[0], style: 'curly', ...SUIT }, tomas: { k: 1.02, skin: SKINS[5], hair: HAIRS[2], style: 'short', ...SUIT }, noor: { k: 1.08, skin: SKINS[2], hair: '#1f1a20', style: 'plaits', fill: 0.24, jumper: '#a94e34', cord: true, glass: true, ...SUIT } };
export function crew(parent, name, o = {}) { const P = person(parent, { ...NAMED[name], ...o, patch: o.colour || COL.teal }); P.name = name; return P; }
export const settle = (P) => { P.tick(0.5, 1); return P; };

// how far the farthest corner of the hair is from the middle of a helmet, so that no hair can come through the glass
const hairReach = (head) => { let far = 0; const v = new THREE.Vector3(); for (const e of head.children) if (e.geometry && e.geometry.parameters.width) { const q = e.geometry.parameters; for (const a of [-1, 1]) for (const b of [-1, 1]) for (const c of [-1, 1]) far = Math.max(far, v.set(e.position.x + a * q.width / 2, e.position.y + b * q.height / 2 - 0.27, e.position.z + c * q.depth / 2).length()); } return far; };

function person(parent, o = {}) {
  const k = o.k || 1, root = new THREE.Group(); parent.add(root); const body = new THREE.Group(); body.scale.setScalar(k * 0.92); root.add(body);
  const skin = o.skin || SKINS[0], face = o.fill ? new THREE.MeshLambertMaterial({ color: skin, emissive: skin, emissiveIntensity: o.fill }) : mat(skin), hair = o.hair || HAIRS[0], top = o.suit || o.shirt || '#3f78b5', legC = o.suit || o.legs || '#2b3a55', shoes = o.shoes || '#2a2a33';
  const sleeve = o.suit || top;
  const leg = (s) => { const g = new THREE.Group(); g.position.set(s * 0.15, 0.9, 0); body.add(g); box(g, 0, -0.44, 0, 0.25, 0.86, 0.27, legC); box(g, 0, -0.85, 0.06, 0.27, 0.12, 0.4, shoes); if (o.trim) box(g, s * 0.13, -0.44, 0, 0.02, 0.8, 0.12, o.trim); return g; };
  const L = leg(-1), R = leg(1);
  const torso = new THREE.Group(); torso.position.set(0, 0.9, 0); body.add(torso);
  box(torso, 0, 0.37, 0, 0.62, 0.76, 0.38, top);
  if (o.suit) { box(torso, 0, 0.62, 0.195, 0.05, 0.42, 0.02, '#ffffff', mat('#dfe4ea')); box(torso, 0, 0.04, 0, 0.64, 0.1, 0.4, o.trim || '#3a3f4c'); }   // a zip and a belt
  if (o.trim) { box(torso, 0, 0.58, 0.196, 0.64, 0.06, 0.02, o.trim); }
  box(torso, 0, 0.79, 0, 0.18, 0.06, 0.18, skin);
  const arm = (s) => { const g = new THREE.Group(); g.position.set(s * 0.4, 0.7, 0); torso.add(g); const f = g.fore = new THREE.Group(); f.position.y = -0.31; g.add(f); box(g, 0, -0.15, 0, 0.18, 0.32, 0.21, sleeve); box(f, 0, -0.16, 0, 0.18, 0.32, 0.208, sleeve); box(f, 0, -0.39, 0, 0.18, 0.16, 0.2, o.gloves || skin);
    if (o.patch) { const q = new THREE.Mesh(new THREE.CircleGeometry(0.115, 24), mat('#ffffff')); q.position.set(s * 0.092, -0.15, 0); q.rotation.y = s * Math.PI / 2; g.add(q); const c = new THREE.Mesh(new THREE.CircleGeometry(0.088, 24), mat(o.patch)); c.position.set(s * 0.094, -0.15, 0); c.rotation.y = s * Math.PI / 2; g.add(c); box(g, 0, -0.03, 0, 0.196, 0.075, 0.226, o.patch); }   // the shoulder patch and its band in the child's colour
    if (o.trim) { box(g, 0, -0.16, 0.106, 0.04, 0.3, 0.01, o.trim); box(f, 0, -0.15, 0.106, 0.04, 0.3, 0.01, o.trim); } return g; };
  const LA = arm(-1), RA = arm(1);
  const head = new THREE.Group(); head.position.set(0, 0.82, 0); torso.add(head);
  box(head, 0, 0.24, 0, 0.5, 0.5, 0.47, skin, face);   // fill: a soft light of its own on a dark face, in the skin's own colour, so that the eyes and the mouth can be made out
  const eyes = [], mouthO = {};
  { const eyeMat = mat(INK);
    for (const s of [-1, 1]) { const e = box(head, s * 0.11, 0.28, 0.24, 0.08, 0.1, 0.02, INK, eyeMat); e.castShadow = false; eyes.push(e); const gl = box(head, s * 0.11 + 0.018, 0.31, 0.251, 0.025, 0.025, 0.01, '#fff', glow('#ffffff', 1.1)); gl.castShadow = false;
      box(head, s * 0.11, 0.37, 0.24, 0.12, 0.03, 0.02, hair).castShadow = false; box(head, s * 0.19, 0.19, 0.239, 0.08, 0.05, 0.02, '#f2a390', mat('#f0a28e')).castShadow = false; }
    box(head, 0, 0.22, 0.25, 0.06, 0.07, 0.04, skin, face).castShadow = false;
    mouthO.m = box(head, 0, 0.12, 0.241, 0.14, 0.035, 0.02, '#9a2e3a', mat('#a8343e')); mouthO.m.castShadow = false;
    const st = o.style || 'short';
    { box(head, 0, 0.48, -0.02, 0.54, 0.12, 0.52, hair); box(head, 0, 0.31, -0.22, 0.54, 0.36, 0.08, hair); for (const s of [-1, 1]) box(head, s * 0.26, 0.37, -0.03, 0.04, 0.2, 0.42, hair); }
    if (st === 'long') { box(head, 0, 0.08, -0.22, 0.54, 0.5, 0.1, hair); for (const s of [-1, 1]) box(head, s * 0.27, 0.12, -0.05, 0.06, 0.42, 0.34, hair); }
    if (st === 'plaits') for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { const lo = Math.max(0.1425 - i * 0.115, o.helmet ? 0.11 : -9), hi = 0.2575 - i * 0.115; if (hi > lo) box(head, s * (0.3 + (i % 2) * 0.012), (lo + hi) / 2, 0.03 + i * 0.012, 0.13 - i * 0.008, hi - lo, 0.14 - (i % 2) * 0.02, i === (o.helmet ? 1 : 4) ? o.bobble || COL.teal : hair); }   // two plaits; under a helmet they end 0.05 above the collar ring
    if (st === 'curly') for (const [x, z] of [[-0.2, 0.1], [0.2, 0.1], [0, -0.1], [-0.22, -0.15], [0.22, -0.15], [0, 0.12]]) box(head, x, 0.53, z, 0.2, 0.15, 0.2, hair); }
  const hit = new THREE.Mesh(new THREE.BoxGeometry(0.9, 2.1, 0.7), new THREE.MeshBasicMaterial({ visible: false })); hit.position.y = 1.05 * k; root.add(hit);
  const P = { root, body, head, torso, LA, RA, L, R, hit, k, look: null, poseName: 'stand', fx: {}, eyes, mouth: mouthO.m, holds: new THREE.Group() };
  RA.fore.add(P.holds); P.holds.position.set(0, -0.47, 0.06);
  if (o.jumper) { box(torso, 0, 0.745, 0, 0.42, 0.1, 0.34, o.jumper); box(torso, 0, 0.6, 0.197, 0.2, 0.26, 0.02, o.jumper); }   // the rust-coloured jumper at the open collar
  if (o.cord) { const G = P.glasses = new THREE.Group(); G.position.set(0, 0.74, 0.2); torso.add(G); for (const s of [-1, 1]) { const c = box(G, s * 0.1, -0.1, 0.02, 0.018, 0.24, 0.018, '#3c3440'); c.rotation.z = s * 0.55; const ring = new THREE.Mesh(new THREE.TorusGeometry(0.062, 0.014, 8, 20), mat('#3c3440')); ring.position.set(s * 0.075, -0.24, 0.035); G.add(ring); } box(G, 0, -0.24, 0.035, 0.04, 0.014, 0.014, '#3c3440'); }
  if (o.helmet) { const r = P.glassR = 1.08 * hairReach(head), H = P.visor = new THREE.Group(); H.position.set(0, 0.27, 0.0); head.add(H); const V = new THREE.Mesh(new THREE.SphereGeometry(r, 32, 22), VISOR); V.scale.set(1, 1, 0.98); H.add(V); V.renderOrder = 3; const back = new THREE.Mesh(new THREE.SphereGeometry(r * 0.485 / 0.47, 28, 18, 0, Math.PI), mat(COL.suit)); back.material.side = THREE.DoubleSide; back.rotation.y = Math.PI; H.add(back);
    const col = new THREE.Mesh(new THREE.TorusGeometry(Math.sqrt(r * r - 0.0729) - 0.025, 0.06, 10, 32), mat(COL.teal)); col.rotation.x = Math.PI / 2; col.position.y = 0.0; head.add(col); P.flip = () => fx('visor', 1.6); }
  if (o.glass) { const g = P.magnifier = new THREE.Group(); P.holds.add(g); g.position.set(0, 0, 0.02); box(g, 0, 0.0, 0.1, 0.045, 0.045, 0.26, '#5a3a33'); const ring = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.024, 10, 28), mat('#c9ced6')); ring.position.set(0, 0, 0.37); ring.rotation.x = Math.PI / 2; g.add(ring); const l = new THREE.Mesh(new THREE.CircleGeometry(0.145, 28), LENS); l.position.copy(ring.position); l.rotation.x = -Math.PI / 2; g.add(l); }
  const set = (g, x, z = 0, bend = 0) => { g.rotation.set(x, 0, z); if (g.fore) g.fore.rotation.x = bend; };
  const POSES = {
    stand: () => { RA.fore.add(P.holds); if (P.magnifier) P.magnifier.rotation.x = 0; set(LA, 0, 0.05); set(RA, 0, -0.05); set(L, 0); set(R, 0); body.position.y = 0; torso.rotation.x = 0; },
    hold: () => { set(LA, 0, 0.05); set(RA, -1.1, -0.1); },
    point: () => { set(LA, 0, 0.05); set(RA, -2.2, -0.25); },
    arms: () => { set(LA, -1.25, -0.75); set(RA, -1.25, 0.75); },
    sit: () => { set(L, -1.45); set(R, -1.45); body.position.y = -0.42 * 0.92 * k; set(LA, -0.5, 0.1); set(RA, -0.5, -0.1); },
    mug: () => { set(LA, 0, 0.05); set(RA, -1.5, 0.35); },
    clip: () => { set(LA, -1.2, 0.3); set(RA, -1.0, -0.2); },
    binoculars: () => { set(LA, -2.45, -0.35); set(RA, -2.45, 0.35); },
    stick: () => { set(LA, -1.0, -0.05); set(RA, -1.0, 0.05); },
    glass: () => { set(LA, 0, 0.05); set(RA, -1.0, -0.12); if (P.magnifier) P.magnifier.rotation.x = -0.98; },
    elbows: () => { set(LA, -0.45, 0.1, -1.05); set(RA, -0.45, -0.1, -1.05); },
    bars: () => { set(LA, -1.35, -0.12); set(RA, -1.35, 0.12); },
    kneel: () => { set(L, -1.5); set(R, 0.35); body.position.y = -0.42 * 0.92 * k; set(LA, 0, 0.05); set(RA, -0.9, 0.1); torso.rotation.x = 0.35; },
    flag: () => { set(LA, -0.4, 0.1); set(RA, -1.35, -0.05); },
    pocket: () => { set(LA, 0.15, 0.12); set(RA, 0.15, -0.12); },
  };
  P.pose = (n) => { P.poseName = n; POSES.stand(); (POSES[n] || POSES.stand)(); return P; };
  P.reach = (pt, side = 1) => { P.pose('stand'); P.poseName = 'reach'; P.to = [pt, side]; const A = side < 0 ? LA : RA; A.fore.add(P.holds); if (P.magnifier) P.magnifier.rotation.x = Math.PI / 2; root.updateWorldMatrix(true, true); const to = A.parent.worldToLocal(new THREE.Vector3(...pt)).sub(A.position), y = to.normalize().negate(), z = new THREE.Vector3(0, 0, 1).applyQuaternion(A.parent.getWorldQuaternion(new THREE.Quaternion()).invert()); z.addScaledVector(y, -z.dot(y)).normalize(); A.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3().crossVectors(y, z), y, z)); return P; };
  P.at = (x, y, z) => { root.position.set(x, y, z); return P; };
  P.face = (a) => { root.rotation.y = a; return P; };
  P.look = (pt) => { P.lookAt = pt; return P; };
  const fx = (n, s) => { P.fx[n] = { t: 0, s: s ?? 1.5 }; return P; };
  P.wave = (s) => fx('wave', s); P.cheer = (s) => fx('cheer', s); P.salute = (s) => fx('salute', s); P.wince = (s) => fx('wince', s ?? 1.2); P.ears = (s) => fx('ears', s ?? 1.6); P.nod = (s) => fx('nod', s ?? 0.8);
  P.lean = (kk) => { P.leanK = kk; return P; };
  // the answer to a click: a wave; Zara's visor flips up and down, Noor's glasses swing on their cord
  let pokes = 0; P.poke = () => { pokes++; if (P.visor && pokes % 2 === 0) { P.flip(); return 'visor'; } if (P.glasses && pokes % 2) { fx('glasses', 1.6); return 'swing'; } P.wave(1.3); return 'wave'; };
  const wp = new THREE.Vector3(), hp = new THREE.Vector3(), fd = new THREE.Vector3(); let blinkT = 1 + Math.random() * 3, ph = Math.random() * 10;
  P.tick = (t, dt) => {
    // breathing, and a little sway
    torso.position.y = 0.9 + Math.sin(t * 1.7 + ph) * 0.008; torso.rotation.x = (P.leanK || 0) * 0.25;
    blinkT -= dt; const bl = blinkT < 0.12; for (const e of eyes) e.scale.y = bl ? 0.15 : 1; if (blinkT < 0) blinkT = 2 + Math.random() * 4;
    // looking
    let yaw = 0, pitch = 0; if (P.lookAt) { head.getWorldPosition(hp); wp.set(...P.lookAt); const dx = wp.x - hp.x, dz = wp.z - hp.z, dy = wp.y - (hp.y + 0.3); root.getWorldDirection(fd); const ry = Math.atan2(fd.x, fd.z); yaw = Math.atan2(dx, dz) - ry; yaw = Math.atan2(Math.sin(yaw), Math.cos(yaw)); yaw = Math.max(-0.95, Math.min(0.95, yaw)); pitch = Math.max(-0.5, Math.min(0.7, Math.atan2(dy, Math.hypot(dx, dz)))); if (P.most) { yaw = Math.max(-P.most, Math.min(P.most, yaw)); pitch = Math.max(-P.most, Math.min(P.most, pitch)); } }   // P.most: how far the head may turn, in radians
    head.rotation.y += (yaw - head.rotation.y) * Math.min(1, dt * 5); head.rotation.x += (-pitch - head.rotation.x) * Math.min(1, dt * 5);
    for (const [n, f] of Object.entries(P.fx)) { f.t += dt; const q = f.t / f.s; if (q >= 1) { delete P.fx[n]; if (P.poseName === 'reach') P.reach(...P.to); else P.pose(P.poseName); continue; } const e = Math.sin(q * Math.PI);
      if (n === 'wave') { RA.rotation.x = -2.7 * Math.min(1, q * 5) ; RA.rotation.z = -0.4 + Math.sin(f.t * 12) * 0.35; }
      if (n === 'cheer') { RA.rotation.x = LA.rotation.x = -2.9 * e; body.position.y = Math.abs(Math.sin(f.t * 8)) * 0.15 * e; }
      if (n === 'salute') { RA.rotation.x = -2.5 * e; RA.rotation.z = 0.7 * e; }
      if (n === 'wince') { head.rotation.z = 0.25 * e; torso.rotation.x = -0.15 * e; }
      if (n === 'ears') { LA.rotation.x = RA.rotation.x = -2.7 * e; LA.rotation.z = -0.55 * e; RA.rotation.z = 0.55 * e; }
      if (n === 'nod') head.rotation.x = 0.3 * Math.sin(q * Math.PI * 2);
      if (n === 'visor' && P.visor) P.visor.rotation.x = -1.1 * e;
      if (n === 'glasses' && P.glasses) P.glasses.rotation.z = Math.sin(f.t * 7) * 0.5 * (1 - q); }
  };
  return P.pose('stand');
}

// Booster: a large ginger tom who sleeps on whatever is warm. sleep(k): 1 curled asleep, 0 sitting up; poke(): one eye opens and he purrs; a second poke: he stretches and turns round
