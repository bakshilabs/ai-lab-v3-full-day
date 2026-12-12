// The people of Power City (DIRECTION.md section 4, "The people, by name and role"): block people with faces, arms and legs that move,
// who are always doing something. A grown-up is 2 units tall.
//   person(parent, look)   one person. look: k (height, 1 is a grown-up), skin, hair, style ('short', 'long', 'bun', 'curly'), shirt, coat (a long coat),
//                          legs, shoes, hat (a woolly hat), cap, bakerHat, apron, glasses, lantern (true: carries a lit lantern)
//   It gives back an object with root (the group), head, the arms and legs, hit (an unseen box for the pointer), and:
//     tick(t, dt)            breathing, blinking, looking, waving and walking; the city calls it for every person it holds
//     wave(seconds)          waves with the right arm;  cheer(seconds)  both arms up, with a little jump;  smile(seconds)
//     look(point | null)     turns the head towards [x, y, z] (and the body a little), or back to the front
//     face(angle)            turns the whole person;  walk(points, speed, loop)  walks along [[x, z], ...];  stop()
//     pose(name)             'stand', 'hold' (the right arm forward, holding something), 'point' (the right arm out), 'sit', 'arms' (arms folded)
//     poke()                 the answer to a click: turns to the camera's side, smiles and waves
//   NAMED holds the looks of Amara, Kit, Jonas, Ms Rivera, Tilly, Nurse Bao, Nell, Coach Dara and the family
//   dog(parent) is Volt; pigeons(parent, at, n) is a small flock on the ground
import { THREE } from '../../level-kit/stage.js';
import { M, G, AMBER } from './mats.js';

const INK = '#1d2233';
export const SKINS = ['#f2cba4', '#d9a679', '#b07a52', '#7d5238', '#f6dcc0'];
export const HAIRS = ['#2a1d14', '#5a3720', '#8a5a2e', '#c98a3e', '#1a1a22', '#9a3e26'];
const box = (g, x, y, z, w, h, d, hex, mat) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat || M(hex)); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; g.add(m); return m; };

export const NAMED = {
  amara: { k: 1.02, skin: SKINS[3], hair: HAIRS[4], style: 'bun', shirt: '#e9dcc4', coat: '#b8653a', legs: '#2c2a38', shoes: '#3a2418', lantern: true },
  kit: { k: 0.98, skin: SKINS[0], hair: HAIRS[5], style: 'long', shirt: '#ff7a24', coat: '#ff7a24', legs: '#3b4a66', shoes: '#4a3020', hat: '#2a7f86' },
  jonas: { k: 1.04, skin: SKINS[1], hair: HAIRS[1], style: 'short', shirt: '#f6f1e6', apron: '#f6f1e6', legs: '#4a4a58', shoes: '#3a2a20', bakerHat: true },
  rivera: { k: 0.98, skin: SKINS[1], hair: HAIRS[0], style: 'long', shirt: '#3f8a5a', legs: '#2b3a55', shoes: '#5a2a2a', glasses: true },
  tilly: { k: 0.97, skin: SKINS[4], hair: HAIRS[3], style: 'bun', shirt: '#24365e', legs: '#24365e', shoes: '#1a1a22', cap: '#24365e', capBand: '#c8743f' },
  bao: { k: 0.96, skin: SKINS[0], hair: HAIRS[4], style: 'short', shirt: '#3fb3b0', legs: '#3fb3b0', shoes: '#f0f0f0' },
  nell: { k: 0.97, skin: SKINS[2], hair: HAIRS[0], style: 'curly', shirt: '#e8d2b0', apron: '#4f8a3a', legs: '#5a4a3a', shoes: '#3a2a20' },
  dara: { k: 1.03, skin: SKINS[2], hair: HAIRS[0], style: 'short', shirt: '#d8483a', legs: '#d8483a', shoes: '#f4f4f4', whistle: true },
  // the family from the earlier games: the older child (red shirt, blue cap), two grown-ups, and the younger child
  olderChild: { k: 0.74, skin: SKINS[0], hair: HAIRS[1], style: 'short', shirt: '#e0503a', legs: '#2b3a55', shoes: '#2a2a33', cap: '#3f78b5', pack: '#4a8f5a' },
  parentA: { k: 0.99, skin: SKINS[3], hair: HAIRS[4], style: 'long', shirt: '#8a5fc2', coat: '#6a4a9a', legs: '#2b3a55', shoes: '#2a2a33' },
  parentB: { k: 1.03, skin: SKINS[0], hair: HAIRS[0], style: 'short', shirt: '#2e9b5a', legs: '#4a556e', shoes: '#2a2a33' },
  youngerChild: { k: 0.57, skin: SKINS[3], hair: HAIRS[4], style: 'curly', shirt: '#3aa0d8', legs: '#e05a3a', shoes: '#2a2a33' },
};
const OUTFITS = ['#3f78b5', '#c8743f', '#2e9b5a', '#8a5fc2', '#16a3a3', '#d8483a', '#5a6a8a', '#e8dcc8', '#a2553a', '#3a8a7a'];

export function person(parent, o = {}) {
  const k = o.k || 1, root = new THREE.Group(); parent.add(root); const body = new THREE.Group(); body.scale.setScalar(k * 0.9); root.add(body);
  const skin = o.skin || SKINS[0], hair = o.hair || HAIRS[0], shirt = o.shirt || '#3f78b5', legs = o.legs || '#2b3a55', shoes = o.shoes || '#2a2a33';
  // legs, each turning at the hip
  const leg = (s) => { const g = new THREE.Group(); g.position.set(s * 0.15, 0.86, 0); body.add(g); box(g, 0, -0.42, 0, 0.24, 0.84, 0.26, legs); box(g, 0, -0.81, 0.06, 0.26, 0.12, 0.38, shoes); return g; };
  const L = leg(-1), R = leg(1);
  const torso = new THREE.Group(); torso.position.set(0, 0.86, 0); body.add(torso);
  box(torso, 0, 0.36, 0, 0.6, 0.74, 0.36, shirt);
  if (o.coat) { box(torso, 0, 0.3, 0, 0.66, 0.86, 0.42, o.coat); box(torso, 0, -0.24, 0, 0.64, 0.4, 0.4, o.coat); box(torso, 0, 0.42, 0.215, 0.14, 0.62, 0.02, o.shirt || '#e9dcc4'); for (const y of [0.55, 0.35, 0.15]) box(torso, 0.1, y, 0.22, 0.05, 0.05, 0.02, '#e8b070'); }
  if (o.apron) box(torso, 0, 0.12, 0.2, 0.52, 0.72, 0.03, o.apron);
  if (o.pack) box(torso, 0, 0.4, -0.27, 0.48, 0.52, 0.2, o.pack);
  if (o.whistle) box(torso, 0, 0.5, 0.2, 0.06, 0.1, 0.04, '#d8dde6');
  box(torso, 0, 0.76, 0, 0.18, 0.06, 0.18, skin);
  // arms, each turning at the shoulder
  const arm = (s) => { const g = new THREE.Group(); g.position.set(s * 0.39, 0.68, 0); torso.add(g); const sleeve = o.coat || shirt; box(g, 0, -0.3, 0, 0.17, 0.62, 0.2, sleeve); box(g, 0, -0.68, 0, 0.17, 0.15, 0.19, skin); return g; };
  const LA = arm(-1), RA = arm(1);
  // the head, with a face that looks along +z
  const head = new THREE.Group(); head.position.set(0, 0.78, 0); torso.add(head);
  box(head, 0, 0.23, 0, 0.5, 0.48, 0.46, skin);
  const eyeMat = M(INK), eyes = [], glints = [];
  for (const s of [-1, 1]) { const e = box(head, s * 0.11, 0.27, 0.235, 0.08, 0.1, 0.02, INK, eyeMat); e.castShadow = false; eyes.push(e); const glint = box(head, s * 0.11 + 0.018, 0.3, 0.246, 0.025, 0.025, 0.01, '#ffffff', G('#ffffff', 1.1)); glint.castShadow = false; glints.push(glint);
    box(head, s * 0.11, 0.36, 0.235, 0.12, 0.03, 0.02, hair).castShadow = false; box(head, s * 0.19, 0.18, 0.234, 0.08, 0.05, 0.02, '#f2a390', M('#f0a28e')).castShadow = false; }
  box(head, 0, 0.21, 0.245, 0.06, 0.07, 0.04, skin).castShadow = false;
  const mouth = box(head, 0, 0.12, 0.236, 0.14, 0.035, 0.02, '#9a2e3a', M('#a8343e')); mouth.castShadow = false;
  if (o.glasses) { for (const s of [-1, 1]) { const f = box(head, s * 0.11, 0.27, 0.25, 0.15, 0.13, 0.01, INK, M('#2a2a33', { op: 0.6 })); f.castShadow = false; } }
  // hair and hats
  const st = o.style || 'short';
  // (backlog plan section 4.1) the top block of hair is 0.52 deep, so that its front stands 0.01 in front of the forehead and reads as a fringe;
  // at 0.5 deep its front lay exactly on the forehead, and the two faces flickered between hair and skin as the head moved
  box(head, 0, 0.47, -0.02, 0.54, 0.12, 0.52, hair); box(head, 0, 0.3, -0.22, 0.54, 0.36, 0.08, hair);
  for (const s of [-1, 1]) box(head, s * 0.26, 0.36, -0.03, 0.04, 0.2, 0.42, hair);
  if (st === 'long') { box(head, 0, 0.08, -0.22, 0.54, 0.5, 0.1, hair); for (const s of [-1, 1]) box(head, s * 0.27, 0.12, -0.05, 0.06, 0.42, 0.34, hair); }
  if (st === 'bun') box(head, 0, 0.56, -0.18, 0.22, 0.2, 0.2, hair);
  if (st === 'curly') { for (const [x, z] of [[-0.2, 0.1], [0.2, 0.1], [0, -0.1], [-0.22, -0.15], [0.22, -0.15]]) box(head, x, 0.52, z, 0.18, 0.14, 0.18, hair); }
  // (backlog plan section 4.1) no block of a hat, cap or baker's hat has a face in the same place as a face of the head, of the hair or of another
  // block of the hat: each is made a little larger than what it covers (checked for every look by a small script; see game/NOTES.md)
  if (o.hat) { box(head, 0, 0.5, -0.015, 0.58, 0.2, 0.54, o.hat); box(head, 0, 0.66, -0.01, 0.16, 0.1, 0.16, '#f2ece0'); box(head, 0, 0.42, 0.0, 0.6, 0.07, 0.58, '#f2ece0'); }
  if (o.cap) { box(head, 0, 0.52, -0.02, 0.58, 0.16, 0.55, o.cap); box(head, 0, 0.465, 0.3, 0.42, 0.04, 0.2, o.cap); if (o.capBand) box(head, 0, 0.47, -0.02, 0.6, 0.04, 0.57, o.capBand); }
  if (o.bakerHat) { box(head, 0, 0.6, -0.02, 0.52, 0.3, 0.46, '#fbf8f0'); box(head, 0, 0.82, -0.02, 0.6, 0.16, 0.56, '#fbf8f0'); }
  // a lantern of copper and glass, with a warm light inside, carried in the left hand
  let lantern = null; if (o.lantern) { lantern = new THREE.Group(); lantern.position.set(0, -0.7, 0.08); lantern.scale.setScalar(1.55); LA.add(lantern); box(lantern, 0, -0.06, 0, 0.04, 0.12, 0.04, '#8a4a2a');
    box(lantern, 0, -0.18, 0, 0.26, 0.05, 0.26, '#b8683a'); box(lantern, 0, -0.5, 0, 0.28, 0.06, 0.28, '#b8683a'); box(lantern, 0, -0.34, 0, 0.2, 0.26, 0.2, AMBER, G(AMBER, 2.8)); for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) box(lantern, x * 0.12, -0.34, z * 0.12, 0.03, 0.28, 0.03, '#8a4a2a'); }
  const hit = new THREE.Mesh(new THREE.BoxGeometry(0.9, 2.1, 0.9), new THREE.MeshBasicMaterial({ visible: false })); hit.position.y = 1.05; root.add(hit);
  // ---- what the person does ----
  const st8 = { wave: 0, cheer: 0, smile: 0, sm: 0, ease: 1, look: null, yaw: 0, path: null, speed: 1.2, loop: true, seg: 0, along: 0, walking: false, pose: o.pose || 'stand', phase: Math.random() * 10, blinkAt: 1 + Math.random() * 4, turn: 0 };
  const P = { root, body, head, torso, arms: [LA, RA], legs: [L, R], hit, lantern, look: o, k,
    wave(sec = 2.4) { st8.wave = sec; return P; }, cheer(sec = 2.4) { st8.cheer = sec; return P; }, smile(sec = 3) { st8.smile = sec; return P; },
    look(pt) { st8.look = pt ? new THREE.Vector3(...pt) : null; return P; }, face(a) { root.rotation.y = a; st8.turn = a; return P; }, pose(n) { st8.pose = n; return P; },
    walk(points, speed = 1.2, loop = true, along = 0) { st8.path = points; st8.speed = speed; st8.loop = loop; st8.seg = 0; st8.along = along; st8.walking = true; return P; }, stop() { st8.walking = false; return P; },
    poke(towards) { st8.smile = 3; st8.wave = 2.2; if (towards) st8.look = new THREE.Vector3(...towards); setTimeout(() => { st8.look = null; }, 2600); return P; },
    at(x, y, z) { root.position.set(x, y, z); return P; },
    tick(t, dt) {
      const ph = t + st8.phase; torso.scale.y = 1 + Math.sin(ph * 1.7) * 0.012;
      // a blink now and then
      st8.blinkAt -= dt; const bl = st8.blinkAt < 0 && st8.blinkAt > -0.12; if (st8.blinkAt < -0.12) st8.blinkAt = 2 + Math.random() * 4; for (const e of eyes) e.scale.y = bl ? 0.15 : 1;
      // (backlog plan section 4.2) the white glints close with the eyes: they are hidden for the blink, so nothing white is left over closed eyes
      for (const g of glints) g.visible = !bl;
      // (backlog plan section 4.3) the mouth moves to its smiling size and back over about 0.15 seconds, not in one frame
      const smTo = st8.smile > 0 ? 1 : 0, smStep = dt / 0.15; st8.sm = st8.sm < smTo ? Math.min(smTo, st8.sm + smStep) : Math.max(smTo, st8.sm - smStep);
      mouth.scale.set(1 + 0.5 * st8.sm, 1 + 0.9 * st8.sm, 1); if (st8.smile > 0) st8.smile -= dt;
      // looking: the head turns towards the point, and the body a little
      let yaw = Math.sin(ph * 0.31) * 0.12, pitch = 0;
      if (st8.look) { const wp = new THREE.Vector3(); root.getWorldPosition(wp); const a = Math.atan2(st8.look.x - wp.x, st8.look.z - wp.z) - root.rotation.y; yaw = Math.atan2(Math.sin(a), Math.cos(a)); yaw = Math.max(-1.2, Math.min(1.2, yaw)); pitch = -Math.atan2(st8.look.y - (wp.y + 1.8 * k), Math.hypot(st8.look.x - wp.x, st8.look.z - wp.z)) * 0.6; }
      st8.yaw += (yaw - st8.yaw) * Math.min(1, dt * 5); head.rotation.y = st8.yaw * 0.7; torso.rotation.y = st8.yaw * 0.3; head.rotation.x = Math.max(-0.4, Math.min(0.3, pitch));
      // arms
      // standing at ease: the arms hang a little away from the body and one is a little forward, the weight rests on one side,
      // and the head tilts, all slowly breathing, so that nobody stands like a post (each person has its own seed)
      // (backlog plan section 4.4) ease moves between 0 (walking) and 1 (standing) over about 0.3 seconds, so the lean of the body and the tilt of
      // the head never change in one frame when a walk starts or stops
      const easeTo = st8.walking ? 0 : 1, easeStep = dt / 0.3; st8.ease = st8.ease < easeTo ? Math.min(easeTo, st8.ease + easeStep) : Math.max(easeTo, st8.ease - easeStep);
      const sd = st8.phase, ease = st8.ease;
      let la = (-0.1 - 0.12 * Math.abs(Math.sin(sd * 3.1))) * ease, ra = (-0.18 - 0.2 * Math.abs(Math.sin(sd * 1.7)) + Math.sin(ph * 0.9) * 0.04) * ease, laz = 0.1 * ease, raz = -0.12 * ease;
      body.rotation.z = ease * (0.035 * Math.sign(Math.sin(sd * 2.3)) + Math.sin(ph * 0.4) * 0.012); body.rotation.x = ease * 0.03;
      head.rotation.z = ease * (0.07 * Math.sin(sd * 5.3) + Math.sin(ph * 0.5) * 0.03);
      if (st8.pose === 'hold') ra = -0.9; if (st8.pose === 'point') { ra = -1.45; raz = 0.15; } if (st8.pose === 'arms') { la = -0.7; ra = -0.7; laz = 0.6; raz = -0.6; }
      if (lantern) { la = -0.35 + Math.sin(ph * 1.1) * 0.04; lantern.rotation.z = Math.sin(ph * 1.9) * 0.08; lantern.rotation.x = 0.35 + Math.sin(ph * 1.3) * 0.06; }
      if (st8.walking && st8.path) { const sw = Math.sin(ph * st8.speed * 5.2) * 0.5; L.rotation.x = sw; R.rotation.x = -sw; if (!lantern) la = -sw * 0.8; ra = sw * 0.8; body.position.y = Math.abs(Math.cos(ph * st8.speed * 5.2)) * 0.05;
        let [ax, az] = st8.path[st8.seg], [bx, bz] = st8.path[(st8.seg + 1) % st8.path.length]; const len = Math.hypot(bx - ax, bz - az) || 1; st8.along += st8.speed * dt;
        if (st8.along >= len) { st8.along -= len; st8.seg++; if (st8.seg >= st8.path.length - (st8.loop ? 0 : 1)) { if (st8.loop) st8.seg = 0; else { st8.walking = false; st8.seg = st8.path.length - 1; } } [ax, az] = st8.path[st8.seg]; [bx, bz] = st8.path[(st8.seg + 1) % st8.path.length]; }
        const f = Math.min(1, st8.along / (Math.hypot(bx - ax, bz - az) || 1)); root.position.x = ax + (bx - ax) * f; root.position.z = az + (bz - az) * f; const want = Math.atan2(bx - ax, bz - az); const dA = Math.atan2(Math.sin(want - root.rotation.y), Math.cos(want - root.rotation.y)); root.rotation.y += dA * Math.min(1, dt * 6);
      } else { L.rotation.x *= 0.8; R.rotation.x *= 0.8; body.position.y *= 0.8; }
      if (st8.pose === 'sit') { L.rotation.x = -1.5; R.rotation.x = -1.5; body.position.y = -0.4; }
      if (st8.wave > 0) { st8.wave -= dt; ra = -2.7; raz = Math.sin(ph * 9) * 0.35 + 0.2; }
      if (st8.cheer > 0) { st8.cheer -= dt; ra = -2.8; la = -2.8; raz = 0.25; laz = -0.25; body.position.y = Math.abs(Math.sin(ph * 6)) * 0.18; }
      LA.rotation.x += (la - LA.rotation.x) * Math.min(1, dt * 10); RA.rotation.x += (ra - RA.rotation.x) * Math.min(1, dt * 10); LA.rotation.z += (laz - LA.rotation.z) * Math.min(1, dt * 10); RA.rotation.z += (raz - RA.rotation.z) * Math.min(1, dt * 10);
    } };
  return P;
}
// a passer-by in one of the city's outfits; i chooses the outfit, so the same i always gives the same person
export function citizen(parent, i, o = {}) { const r = (n) => (Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1, a = (n) => Math.abs(r(n));
  return person(parent, { k: a(1) < 0.22 ? 0.72 : 0.94 + a(2) * 0.1, skin: SKINS[Math.floor(a(3) * SKINS.length)], hair: HAIRS[Math.floor(a(4) * HAIRS.length)], style: ['short', 'long', 'bun', 'curly'][Math.floor(a(5) * 4)],
    shirt: OUTFITS[Math.floor(a(6) * OUTFITS.length)], coat: a(7) < 0.35 ? OUTFITS[Math.floor(a(8) * OUTFITS.length)] : null, legs: ['#2b3a55', '#3a3a44', '#5a4a3a', '#24365e'][Math.floor(a(9) * 4)], ...o }); }

// Volt, Kit's dog: a sandy dog with dark ears that wags and barks
export function dog(parent) { const root = new THREE.Group(); parent.add(root); const g = new THREE.Group(); root.add(g); const fur = '#d9a35e', dark = '#6a4428';
  box(g, 0, 0.5, 0, 0.36, 0.34, 0.8, fur); for (const [x, z] of [[-0.12, 0.3], [0.12, 0.3], [-0.12, -0.3], [0.12, -0.3]]) box(g, x, 0.18, z, 0.1, 0.36, 0.1, fur);
  const head = new THREE.Group(); head.position.set(0, 0.72, 0.42); g.add(head); box(head, 0, 0.08, 0.04, 0.32, 0.3, 0.32, fur); box(head, 0, 0.005, 0.24, 0.18, 0.14, 0.16, '#f0d2a8'); box(head, 0, 0.04, 0.33, 0.07, 0.06, 0.03, INK);
  for (const s of [-1, 1]) { box(head, s * 0.18, 0.18, 0.0, 0.06, 0.2, 0.14, dark); box(head, s * 0.08, 0.14, 0.2, 0.05, 0.06, 0.02, INK); }
  const collar = box(g, 0, 0.66, 0.345, 0.34, 0.06, 0.08, '#e0503a');   // (backlog plan 4.5) the muzzle and the collar no longer share a face with the head collar.castShadow = false;
  const tail = new THREE.Group(); tail.position.set(0, 0.62, -0.4); g.add(tail); box(tail, 0, 0.12, -0.04, 0.07, 0.3, 0.07, fur).rotation.x = -0.5;
  const hit = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1, 1.1), new THREE.MeshBasicMaterial({ visible: false })); hit.position.y = 0.5; root.add(hit);
  let wag = 0, bark = 0; const phase = Math.random() * 5;
  return { root, head, hit, poke() { wag = 2.5; bark = 0.35; }, tick(t, dt) { wag = Math.max(0, wag - dt); bark = Math.max(0, bark - dt); tail.rotation.z = Math.sin(t * (wag > 0 ? 22 : 6)) * (wag > 0 ? 0.7 : 0.25); head.rotation.x = bark > 0 ? -0.35 : Math.sin(t * 0.7 + phase) * 0.06; head.rotation.y = Math.sin(t * 0.4 + phase) * 0.25; g.position.y = bark > 0 ? 0.08 : 0; } };
}

// a few pigeons on the ground that peck, and fly up and land again when clicked
export function pigeons(parent, at, n = 7) { const root = new THREE.Group(); parent.add(root); root.position.set(at[0], at[1] || 0, at[2]); const birds = [];
  for (let i = 0; i < n; i++) { const b = new THREE.Group(); root.add(b); const a = i * 2.4, r = 0.6 + (i % 3) * 0.5; b.position.set(Math.cos(a) * r, 0, Math.sin(a) * r); b.rotation.y = a * 1.7;
    box(b, 0, 0.16, 0, 0.16, 0.14, 0.3, '#8a92a6'); const hd = box(b, 0, 0.28, 0.14, 0.1, 0.1, 0.1, '#6a7290'); box(b, 0, 0.27, 0.21, 0.03, 0.03, 0.05, '#e0a060'); box(b, 0, 0.17, -0.18, 0.12, 0.04, 0.12, '#5a6070');
    const wl = box(b, -0.09, 0.18, 0, 0.04, 0.1, 0.24, '#7a8296'), wr = box(b, 0.09, 0.18, 0, 0.04, 0.1, 0.24, '#7a8296'); birds.push({ b, hd, wl, wr, home: b.position.clone(), ph: i * 1.3 }); }
  const hit = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.2, 3.4), new THREE.MeshBasicMaterial({ visible: false })); hit.position.y = 0.6; root.add(hit);
  let fly = -10, now = 0;
  return { root, hit, poke() { fly = now; }, tick(t) { now = t; const s = t - fly;
    for (const p of birds) { if (s >= 0 && s < 3.2) { const k = Math.sin(Math.min(1, s / 3.2) * Math.PI), sw = Math.sin(t * 30 + p.ph) * 0.9; p.b.position.set(p.home.x * (1 + k * 1.4), k * 3.2, p.home.z * (1 + k * 1.4)); p.wl.rotation.z = sw; p.wr.rotation.z = -sw; }
      else { p.b.position.copy(p.home); p.wl.rotation.z = 0; p.wr.rotation.z = 0; p.hd.position.y = 0.28 - Math.max(0, Math.sin(t * 3 + p.ph)) * 0.08; } } } };
}
