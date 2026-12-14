// The people of the Invention Yard, the dogs, the cat and Popper (DIRECTION.md sections 3 and 4, "The people, the dogs and the cat").
// Block people with faces, arms and legs, who look at what happens and react. A grown-up is 2 units tall; every face looks along +z.
//
//   person(parent, look)   one person. It gives back { root, head, hit, tick(t, dt), look(point|null), face(angle), at(x, y, z), pose(name), wave(s), cheer(s), poke() }
//                          pose: 'stand', 'hold' (the right arm forward), 'point', 'fling' (one arm flung wide), 'sit', 'lean', 'hips', 'clap', 'back' (a hand on the back)
//   FOLK                   the looks of Nan Dot, Juno, Mr Bao, Ms Fizz, Gus, the Soup Twins and the other inventors
//   pickle(parent)         the old sausage dog; tinPickle(parent) the wind-up tin test dog; mango(parent) the cat
//   popper(parent, o)      the idea machine; o.lever: 'press' gives the lever its yellow handle (only where the child can pull it), else copper
//   Each of these gives back an object with root, hit (an unseen box for the pointer), tick(t, dt) and poke() (its answer to a click).
import { THREE } from '../../level-kit/stage.js';
import { M, G, COL, PRESS_YELLOW, box, cyl, ball, painted, FONT, group } from './mats.js';

const INK = '#1d2233';
export const SKINS = ['#f2cba4', '#d9a679', '#b07a52', '#7d5238', '#f6dcc0', '#e8b894'];
export const HAIRS = ['#2a1d14', '#5a3720', '#8a5a2e', '#c98a3e', '#1a1a22', '#a4a4ac', '#d0d0d4'];
const B = (g, x, y, z, w, h, d, hex, mat) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat || M(hex)); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; g.add(m); return m; };
const HITMAT = new THREE.MeshBasicMaterial({ visible: false });

export const FOLK = {
  // the caretaker: grey bun, round glasses, plum cardigan, a tweed skirt, sensible shoes
  nanDot: { k: 0.93, skin: SKINS[4], hair: HAIRS[5], style: 'bun', shirt: '#efe4d0', cardigan: '#7a3f6e', legs: '#6b5a4e', skirt: '#8a6a58', shoes: '#4a2f22', glasses: 'round', stoop: 0.06 },
  // another inventor, 11: navy boiler suit, goggles pushed up on her head
  juno: { k: 0.74, skin: SKINS[2], hair: HAIRS[0], style: 'puffs', shirt: '#26355e', legs: '#26355e', shoes: '#c0703f', goggles: true, belt: '#c0703f', pockets: true },
  // Mr Bao from the first landing: a green apron
  bao: { k: 1.0, skin: SKINS[5], hair: HAIRS[4], style: 'short', shirt: '#e9e2d0', apron: '#3d8a4a', legs: '#4a4a58', shoes: '#2a2a33' },
  // the presenter: a tall coral top hat and a striped coat
  fizz: { k: 1.02, skin: SKINS[1], hair: HAIRS[3], style: 'long', shirt: '#fbf3e4', coat: 'stripes', coatA: '#26355e', coatB: '#f2e6cc', legs: '#26355e', shoes: '#1a1a22', topHat: '#ef6a55', bow: '#ef6a55' },
  // the Crash Dome: teal overalls, ear defenders round his neck, a clipboard
  gus: { k: 1.04, skin: SKINS[3], hair: HAIRS[0], style: 'short', beard: true, shirt: '#1f8f8a', legs: '#1f8f8a', shoes: '#3a2a20', earDefenders: true, clipboard: true, overalls: true },
  // the Soup Twins: identical, in matching coral aprons and chef's caps
  soupA: { k: 0.98, skin: SKINS[0], hair: HAIRS[2], style: 'short', shirt: '#f6f1e6', apron: '#ef6a55', legs: '#4a4a58', shoes: '#2a2a33', chefCap: true },
  soupB: { k: 0.98, skin: SKINS[0], hair: HAIRS[2], style: 'short', shirt: '#f6f1e6', apron: '#ef6a55', legs: '#4a4a58', shoes: '#2a2a33', chefCap: true, glasses: 'square' },
  // inventors at their odd machines in the background
  inv1: { k: 0.98, skin: SKINS[3], hair: HAIRS[1], style: 'curly', shirt: '#7a3f6e', legs: '#3a3f4a', shoes: '#2a2a33', goggles: true },
  inv2: { k: 1.0, skin: SKINS[0], hair: HAIRS[3], style: 'long', shirt: '#1f8f8a', coat: 'plain', coatA: '#c0703f', legs: '#2b3a55', shoes: '#3a2a20' },
  inv3: { k: 0.96, skin: SKINS[1], hair: HAIRS[4], style: 'bun', shirt: '#26355e', apron: '#c0703f', legs: '#5a4a3a', shoes: '#2a2a33', glasses: 'round' },
  inv4: { k: 0.72, skin: SKINS[2], hair: HAIRS[0], style: 'short', shirt: '#ef6a55', legs: '#26355e', shoes: '#f2e6cc', cap: '#1f8f8a' },
};

export function person(parent, o = {}) {
  const k = o.k || 1, root = new THREE.Group(); parent.add(root); const body = new THREE.Group(); body.scale.setScalar(k * 0.96); root.add(body);
  const skin = o.skin || SKINS[0], hair = o.hair || HAIRS[0], shirt = o.shirt || '#3f78b5', legsC = o.legs || '#2b3a55', shoes = o.shoes || '#2a2a33';
  const leg = (s) => { const g = new THREE.Group(); g.position.set(s * 0.15, 0.88, 0); body.add(g); if (!o.skirt) B(g, 0, -0.42, 0, 0.24, 0.86, 0.26, legsC); else B(g, 0, -0.52, 0, 0.18, 0.66, 0.2, '#d9c2a8'); B(g, 0, -0.83, 0.06, 0.26, 0.12, 0.38, shoes); return g; };
  const L = leg(-1), R = leg(1);
  const torso = new THREE.Group(); torso.position.set(0, 0.88, 0); body.add(torso);
  if (o.skirt) B(torso, 0, -0.2, 0, 0.68, 0.5, 0.42, o.skirt);
  B(torso, 0, 0.37, 0, 0.62, 0.76, 0.38, shirt);
  if (o.overalls) { B(torso, 0, 0.18, 0.2, 0.44, 0.42, 0.03, shirt, M(shirt)); for (const s of [-1, 1]) B(torso, s * 0.16, 0.56, 0.2, 0.07, 0.38, 0.03, '#156a66'); B(torso, 0, 0.27, 0.215, 0.16, 0.12, 0.02, '#0f5552'); }
  if (o.cardigan) { for (const s of [-1, 1]) B(torso, s * 0.2, 0.33, 0.012, 0.26, 0.82, 0.42, o.cardigan); for (const y of [0.55, 0.36, 0.17]) B(torso, 0.12, y, 0.225, 0.05, 0.05, 0.02, '#e8c9a0'); B(torso, -0.2, 0.2, 0.225, 0.14, 0.1, 0.02, '#5e2f55'); }
  if (o.coat) { const ca = o.coatA || '#26355e'; if (o.coat === 'stripes') { for (let i = 0; i < 7; i++) { const x = -0.3 + i * 0.1; for (const [y, h] of [[0.33, 0.9], [-0.28, 0.4]]) B(torso, x + 0.05, y, 0, 0.1, h, 0.44, i % 2 ? (o.coatB || '#f2e6cc') : ca); } }
    else { B(torso, 0, 0.32, 0, 0.68, 0.88, 0.44, ca); B(torso, 0, -0.26, 0, 0.66, 0.4, 0.42, ca); } B(torso, 0, 0.42, 0.228, 0.14, 0.62, 0.02, shirt); }
  if (o.apron) { B(torso, 0, 0.1, 0.205, 0.54, 0.78, 0.03, o.apron); B(torso, 0, 0.5, 0.21, 0.3, 0.02, 0.02, '#f2e6cc'); B(torso, 0, -0.1, 0.225, 0.22, 0.16, 0.02, new THREE.Color(o.apron).multiplyScalar(0.8).getStyle()); }
  if (o.belt) { B(torso, 0, 0.03, 0, 0.64, 0.08, 0.4, o.belt); for (const s of [-1, 1]) B(torso, s * 0.22, 0.1, 0.21, 0.12, 0.14, 0.04, '#1a2547'); }
  if (o.bow) { B(torso, -0.06, 0.7, 0.22, 0.1, 0.08, 0.04, o.bow); B(torso, 0.06, 0.7, 0.22, 0.1, 0.08, 0.04, o.bow); }
  B(torso, 0, 0.79, 0, 0.18, 0.06, 0.18, skin);
  // arms turn at the shoulder; each has a hand
  const arm = (s) => { const g = new THREE.Group(); g.position.set(s * 0.4, 0.7, 0); torso.add(g); const sleeve = o.cardigan || (o.coat ? (o.coat === 'stripes' ? o.coatA : o.coatA) : shirt); B(g, 0, -0.3, 0, 0.17, 0.62, 0.2, sleeve); B(g, 0, -0.69, 0, 0.17, 0.16, 0.19, skin); return g; };
  const LA = arm(-1), RA = arm(1);
  // the head, with eyes that blink, cheeks, a nose and a mouth that can smile
  const head = new THREE.Group(); head.position.set(0, 0.8, 0); torso.add(head);
  B(head, 0, 0.24, 0, 0.5, 0.5, 0.46, skin);
  const eyes = []; for (const s of [-1, 1]) { const e = B(head, s * 0.11, 0.27, 0.235, 0.08, 0.1, 0.02, INK, M(INK)); e.castShadow = false; eyes.push(e); B(head, s * 0.11 + 0.018, 0.305, 0.247, 0.025, 0.025, 0.01, '#fff', G('#ffffff', 1.05)).castShadow = false;
    B(head, s * 0.11, 0.37, 0.235, 0.12, 0.03, 0.02, hair === HAIRS[5] || hair === HAIRS[6] ? '#8a8a90' : hair).castShadow = false; B(head, s * 0.19, 0.17, 0.234, 0.08, 0.05, 0.02, '#f0a28e', M('#ee9a86')).castShadow = false; }
  B(head, 0, 0.21, 0.25, 0.06, 0.08, 0.05, skin).castShadow = false;
  const mouth = B(head, 0, 0.115, 0.236, 0.14, 0.035, 0.02, '#9a2e3a', M('#a8343e')); mouth.castShadow = false; const smileL = B(head, -0.075, 0.13, 0.236, 0.035, 0.035, 0.02, '#9a2e3a', M('#a8343e')), smileR = B(head, 0.075, 0.13, 0.236, 0.035, 0.035, 0.02, '#9a2e3a', M('#a8343e')); smileL.visible = smileR.visible = false;
  if (o.glasses) { const fr = M('#2a2a33'); for (const s of [-1, 1]) { if (o.glasses === 'round') { const r = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.014, 6, 18), fr); r.position.set(s * 0.11, 0.27, 0.255); head.add(r); } else { B(head, s * 0.11, 0.27, 0.252, 0.16, 0.02, 0.01, '', fr); B(head, s * 0.11, 0.2, 0.252, 0.16, 0.02, 0.01, '', fr); } } B(head, 0, 0.28, 0.255, 0.06, 0.015, 0.01, '', fr); }
  if (o.beard) { B(head, 0, 0.06, 0.2, 0.46, 0.14, 0.1, hair); B(head, 0, 0.0, 0.1, 0.4, 0.1, 0.28, hair); }
  // hair; every block of hair or hat stands a little proud of the face it covers, so that nothing flickers
  const st = o.style || 'short';
  B(head, 0, 0.48, -0.02, 0.54, 0.12, 0.52, hair); B(head, 0, 0.3, -0.225, 0.54, 0.38, 0.08, hair); for (const s of [-1, 1]) B(head, s * 0.262, 0.36, -0.03, 0.04, 0.22, 0.42, hair);
  if (st === 'long') { B(head, 0, 0.06, -0.225, 0.54, 0.52, 0.1, hair); for (const s of [-1, 1]) B(head, s * 0.275, 0.1, -0.05, 0.06, 0.46, 0.34, hair); }
  if (st === 'bun') { B(head, 0, 0.6, -0.14, 0.24, 0.2, 0.22, hair); }
  if (st === 'curly') for (const [x, z] of [[-0.2, 0.1], [0.2, 0.1], [0, -0.1], [-0.22, -0.15], [0.22, -0.15]]) B(head, x, 0.53, z, 0.18, 0.14, 0.18, hair);
  if (st === 'puffs') for (const s of [-1, 1]) B(head, s * 0.3, 0.5, -0.06, 0.22, 0.22, 0.22, hair);
  if (o.goggles) { B(head, 0, 0.47, 0.03, 0.56, 0.07, 0.5, '#5a3720'); for (const s of [-1, 1]) { const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.07, 14), M('#c0703f', { shine: 60 })); lens.rotation.x = Math.PI / 2 - 0.5; lens.position.set(s * 0.11, 0.53, 0.2); head.add(lens);
    const gl = new THREE.Mesh(new THREE.CircleGeometry(0.06, 14), M('#8fd8e0', { shine: 90, em: 0.25 })); gl.rotation.x = -0.5; gl.position.set(s * 0.11, 0.548, 0.235); head.add(gl); } }
  if (o.topHat) { cyl(head, 0, 0.5, -0.02, 0.34, 0.34, 0.04, M(o.topHat)); cyl(head, 0, 0.52, -0.02, 0.23, 0.25, 0.62, M(o.topHat, { shine: 20 })); cyl(head, 0, 0.6, -0.02, 0.255, 0.255, 0.1, M('#26355e')); }
  if (o.chefCap) { cyl(head, 0, 0.5, -0.02, 0.28, 0.28, 0.22, M('#fbf8f0')); }
  if (o.cap) { B(head, 0, 0.53, -0.02, 0.58, 0.16, 0.55, o.cap); B(head, 0, 0.475, 0.3, 0.42, 0.04, 0.2, o.cap); }
  if (o.earDefenders) { const band = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.03, 6, 16, Math.PI), M('#26355e')); band.position.set(0, 0.62, 0.05); band.rotation.set(-1.0, 0, 0); torso.add(band); for (const s of [-1, 1]) cyl(torso, s * 0.24, 0.58, 0.12, 0.09, 0.09, 0.1, M('#ef6a55'), { rz: Math.PI / 2 }); }
  // things carried
  let held = null; if (o.clipboard) { held = group(LA, 0.06, -0.72, 0.16, 0); B(held, 0, 0, 0, 0.36, 0.48, 0.03, '#a6744a'); B(held, 0, 0.01, 0.018, 0.3, 0.38, 0.01, '#fbf8f0'); B(held, 0, 0.22, 0.02, 0.12, 0.05, 0.03, '#8a8f99'); held.rotation.x = -0.9; LA.rotation.x = -0.75; }
  const hit = new THREE.Mesh(new THREE.BoxGeometry(0.9, 2.1, 0.9), HITMAT); hit.position.y = 1.0 * k; root.add(hit);
  // ---- movement ----
  const S = { lookAt: null, wave: 0, cheer: 0, smile: 0, blink: 1 + Math.random() * 3, t0: Math.random() * 10, pose: 'stand', nod: 0 };
  const api = { root, body, head, torso, hit, L, R, LA, RA, held, kind: 'person', look: o,
    at(x, y, z) { root.position.set(x, y, z); return api; }, face(a) { root.rotation.y = a; return api; },
    look(p) { S.lookAt = p ? new THREE.Vector3(...p) : null; return api; },
    wave(s = 1.6) { S.wave = s; return api; }, cheer(s = 1.4) { S.cheer = s; return api; }, smile(s = 2) { S.smile = s; return api; }, nod(s = 0.6) { S.nod = s; return api; },
    pose(name) { S.pose = name; LA.rotation.set(0, 0, 0); RA.rotation.set(0, 0, 0); L.rotation.set(0, 0, 0); R.rotation.set(0, 0, 0); torso.rotation.set(0, 0, 0); body.position.y = 0;
      if (o.clipboard) LA.rotation.x = -0.75;
      if (name === 'hold') RA.rotation.x = -1.1; if (name === 'point') { RA.rotation.x = -1.45; RA.rotation.z = 0.1; } if (name === 'fling') { RA.rotation.z = 2.2; RA.rotation.x = -0.2; LA.rotation.z = -0.25; }
      if (name === 'sit') { L.rotation.x = R.rotation.x = -1.5; body.position.y = -0.42; LA.rotation.x = RA.rotation.x = -0.55; }
      if (name === 'lean') { torso.rotation.z = 0.12; RA.rotation.z = 0.35; LA.rotation.x = -0.4; } if (name === 'hips') { LA.rotation.z = -0.55; RA.rotation.z = 0.55; LA.rotation.x = RA.rotation.x = 0.25; }
      if (name === 'clap') { LA.rotation.x = RA.rotation.x = -1.2; LA.rotation.z = 0.35; RA.rotation.z = -0.35; } if (name === 'back') { RA.rotation.x = 0.6; RA.rotation.z = 0.5; torso.rotation.x = 0.1; }
      if (name === 'wide') { RA.rotation.z = 1.4; LA.rotation.z = -1.4; }
      if (name === 'basket') { LA.rotation.x = RA.rotation.x = -1.2; LA.rotation.z = 0.12; RA.rotation.z = -0.12; }
      if (name === 'step') { L.rotation.x = -0.45; R.rotation.x = 0.35; RA.rotation.x = -0.3; LA.rotation.x = 0.3; }
      return api; },
    poke() { S.wave = 1.2; S.smile = 2; S.nod = 0.5; return api; },
    tick(t, dt) { const tt = t + S.t0; torso.position.y = 0.88 + Math.sin(tt * 2.1) * 0.006; if (o.stoop) torso.rotation.x = Math.max(torso.rotation.x, o.stoop);
      S.blink -= dt; const shut = S.blink < 0.12; for (const e of eyes) e.scale.y = shut ? 0.15 : 1; if (S.blink < 0) S.blink = 2 + Math.random() * 3.5;
      let hy = 0, hx = 0; if (S.lookAt) { const w = root.worldToLocal(S.lookAt.clone()); hy = Math.max(-0.9, Math.min(0.9, Math.atan2(w.x, w.z))); hx = Math.max(-0.4, Math.min(0.4, -Math.atan2(w.y - 1.7 * k, Math.hypot(w.x, w.z)))); }
      if (S.nod > 0) { S.nod -= dt; hx += Math.sin(S.nod * 14) * 0.12; } head.rotation.y += (hy - head.rotation.y) * Math.min(1, dt * 6); head.rotation.x += (hx - head.rotation.x) * Math.min(1, dt * 6);
      if (S.wave > 0) { S.wave -= dt; RA.rotation.z = 2.5 + Math.sin(tt * 14) * 0.35; RA.rotation.x = -0.1; if (S.wave <= 0) api.pose(S.pose); }
      if (S.cheer > 0) { S.cheer -= dt; RA.rotation.z = 2.7; LA.rotation.z = -2.7; body.position.y = Math.abs(Math.sin(S.cheer * 9)) * 0.12; if (S.cheer <= 0) api.pose(S.pose); }
      if (S.smile > 0) S.smile -= dt; smileL.visible = smileR.visible = S.smile > 0 || !!o.happy; } };
  api.pose(o.pose || 'stand'); return api;
}

// ---- Pickle, the old sausage dog: long, low, chestnut, a grey muzzle and a red collar with a round tag. He faces +z when face(0) ----------
export function pickle(parent, o = {}) {
  const root = new THREE.Group(); parent.add(root); const body = new THREE.Group(); root.add(body); const C1 = '#8a4a26', C2 = '#6e3a1e', MUZ = '#a59a92';
  // he is 1.0 long and 0.46 tall at the head; his body runs along z
  const trunk = B(body, 0, 0.27, 0, 0.3, 0.26, 0.74, C1, M(C1)); B(body, 0, 0.38, -0.02, 0.24, 0.04, 0.6, C2);
  B(body, 0, 0.17, 0, 0.24, 0.06, 0.6, '#9a5a32');
  const legs = []; for (const [x, z] of [[-0.1, 0.27], [0.1, 0.27], [-0.1, -0.27], [0.1, -0.27]]) { const l = new THREE.Group(); l.position.set(x, 0.2, z); body.add(l); B(l, 0, -0.08, 0, 0.08, 0.16, 0.09, C2); B(l, 0, -0.17, 0.03, 0.09, 0.04, 0.13, C2); legs.push(l); }
  const head = new THREE.Group(); head.position.set(0, 0.36, 0.38); body.add(head);
  B(head, 0, 0.05, 0.02, 0.24, 0.22, 0.24, C1); B(head, 0, -0.01, 0.2, 0.16, 0.13, 0.18, MUZ); B(head, 0, 0.03, 0.3, 0.07, 0.06, 0.04, '#1d1a1a');
  for (const s of [-1, 1]) { B(head, s * 0.07, 0.1, 0.135, 0.045, 0.05, 0.02, INK, M(INK)).castShadow = false; B(head, s * 0.07 + 0.01, 0.115, 0.146, 0.015, 0.015, 0.01, '', G('#ffffff', 1.05)).castShadow = false; B(head, s * 0.07, 0.145, 0.13, 0.07, 0.02, 0.02, MUZ).castShadow = false; }
  const ears = []; for (const s of [-1, 1]) { const e = new THREE.Group(); e.position.set(s * 0.13, 0.13, 0.0); head.add(e); B(e, s * 0.02, -0.1, 0, 0.05, 0.22, 0.14, C2); ears.push(e); }
  // the red collar with a round tag
  B(body, 0, 0.33, 0.32, 0.32, 0.06, 0.08, '#d8343a'); const tag = cyl(body, 0, 0.24, 0.365, 0.04, 0.04, 0.015, M('#c0703f', { shine: 80 }), { rx: Math.PI / 2 });
  const tail = new THREE.Group(); tail.position.set(0, 0.34, -0.37); body.add(tail); B(tail, 0, 0.06, -0.08, 0.06, 0.06, 0.2, C1).rotation.x = 0.6;
  const hit = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.6, 1.2), HITMAT); hit.position.y = 0.3; root.add(hit);
  const S = { wag: 0, roll: 0, look: 0, sit: !!o.sit, t0: Math.random() * 9, up: 0 };
  const api = { root, head, hit, kind: 'pickle', ears, tail, at(x, y, z) { root.position.set(x, y, z); return api; }, face(a) { root.rotation.y = a; return api; },
    lookUp(k = 1) { S.up = k; return api; }, sit(v = true) { S.sit = v; return api; }, wag(s = 1.5) { S.wag = s; return api; },
    poke() { S.roll = 1.2; S.wag = 1.6; return api; },
    tick(t, dt) { const tt = t + S.t0; tail.rotation.y = Math.sin(tt * (S.wag > 0 ? 22 : 2.2)) * (S.wag > 0 ? 0.7 : 0.15); if (S.wag > 0) S.wag -= dt;
      head.rotation.x = -0.55 * S.up + Math.sin(tt * 0.7) * 0.03; trunk.scale.y = 1 + Math.sin(tt * 2.4) * 0.02;
      body.rotation.x = S.sit ? -0.32 : 0; body.position.y = S.sit ? 0.06 : 0; legs[2].rotation.x = legs[3].rotation.x = S.sit ? 1.2 : 0;
      if (S.roll > 0) { S.roll -= dt; body.rotation.z = Math.sin((1.2 - S.roll) / 1.2 * Math.PI * 2) * 1.4; } else body.rotation.z = 0; } };
  return api;
}

// ---- Tin Pickle: a wind-up tin sausage dog as long and as heavy as Pickle, a key on his back, hinged ears, a window with an egg ----------
export function tinPickle(parent) {
  const root = new THREE.Group(); parent.add(root); const body = new THREE.Group(); root.add(body); const TIN = M('#c9ced6', { shine: 120, specK: 0.7 }), TIN2 = M('#9aa2ad', { shine: 90, specK: 0.5 }), RED = M('#d8343a', { shine: 60 });
  const trunk = cyl(body, 0, 0.27, 0, 0.15, 0.15, 0.74, TIN, { rx: Math.PI / 2, seg: 16 }); trunk.position.set(0, 0.27, 0);
  for (const z of [-0.3, 0, 0.3]) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.152, 0.012, 6, 20), TIN2); r.position.set(0, 0.27, z); body.add(r); }
  B(body, 0, 0.2, 0.05, 0.26, 0.04, 0.5, '', RED);
  // the window in his tummy, with the egg behind it
  const win = new THREE.Mesh(new THREE.CircleGeometry(0.08, 18), M('#dff4f6', { op: 0.55, shine: 120 })); win.position.set(0.152, 0.25, 0.04); win.rotation.y = Math.PI / 2; body.add(win);
  const egg = ball(body, 0.1, 0.25, 0.04, 0.055, M('#fbf3e0', { shine: 30 }), { scale: [0.9, 1.25, 0.9] });
  const legs = []; for (const [x, z] of [[-0.09, 0.26], [0.09, 0.26], [-0.09, -0.26], [0.09, -0.26]]) { const l = group(body, x, 0.16, z); B(l, 0, -0.07, 0, 0.06, 0.16, 0.07, '', TIN2); B(l, 0, -0.15, 0.03, 0.08, 0.03, 0.12, '', TIN2); legs.push(l); }
  const head = group(body, 0, 0.36, 0.42); B(head, 0, 0.04, 0, 0.22, 0.2, 0.22, '', TIN); B(head, 0, 0, 0.17, 0.14, 0.11, 0.16, '', TIN2); ball(head, 0, 0.03, 0.26, 0.03, M('#1d1a1a'));
  for (const s of [-1, 1]) { cyl(head, s * 0.06, 0.09, 0.115, 0.03, 0.03, 0.02, M(INK), { rx: Math.PI / 2 }); }
  const ears = []; for (const s of [-1, 1]) { const e = group(head, s * 0.12, 0.12, -0.02); B(e, s * 0.015, -0.09, 0, 0.03, 0.2, 0.13, '', TIN2); ears.push(e); }
  // the clockwork key on his back
  const key = group(body, 0, 0.42, -0.1); cyl(key, 0, 0, 0, 0.02, 0.02, 0.14, TIN2); const bow = group(key, 0, 0.18, 0); for (const s of [-1, 1]) { const loop = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.018, 6, 14), M('#c0703f', { shine: 80 })); loop.position.set(s * 0.065, 0, 0); bow.add(loop); }
  const tail = group(body, 0, 0.32, -0.37); B(tail, 0, 0.05, -0.06, 0.04, 0.04, 0.16, '', TIN2).rotation.x = 0.7;
  const hit = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.7, 1.2), HITMAT); hit.position.y = 0.32; root.add(hit);
  const S = { ears: 0, keyT: 0, flap: 0, eggState: 'whole' };
  const api = { root, hit, egg, kind: 'tin', at(x, y, z) { root.position.set(x, y, z); return api; }, face(a) { root.rotation.y = a; return api; },
    earsUp(v = true) { S.ears = v ? 1 : 0; return api; }, poke() { S.keyT = 0.6; S.flap = 0.5; return api; },
    tick(t, dt) { bow.rotation.y += dt * (S.keyT > 0 ? 9 : 0.6); if (S.keyT > 0) S.keyT -= dt; tail.rotation.y = Math.sin(t * 6) * 0.25;
      ears.forEach((e, i) => { const up = S.ears || (S.flap > 0 && i === 0 ? 1 : 0); e.rotation.z += ((up ? (i ? -2.2 : 2.2) : 0) - e.rotation.z) * Math.min(1, dt * 12); }); if (S.flap > 0) S.flap -= dt; } };
  return api;
}

// ---- Mango, Mr Bao's tortoiseshell cat ----------------------------------------------------------------------------------------------------
export function mango(parent, o = {}) {
  const root = new THREE.Group(); parent.add(root); const body = new THREE.Group(); root.add(body); const A = '#2a2220', Bc = '#d98a3a', Cc = '#f2e6cc';
  B(body, 0, 0.22, 0, 0.2, 0.18, 0.46, A); B(body, 0.05, 0.27, 0.05, 0.12, 0.08, 0.22, Bc); B(body, -0.06, 0.25, -0.12, 0.1, 0.1, 0.14, Bc); B(body, 0, 0.16, 0.12, 0.16, 0.06, 0.16, Cc);
  for (const [x, z] of [[-0.06, 0.17], [0.06, 0.17], [-0.06, -0.17], [0.06, -0.17]]) B(body, x, 0.07, z, 0.06, 0.14, 0.06, z > 0 ? Cc : A);
  const head = group(body, 0, 0.36, 0.24); B(head, 0, 0, 0, 0.2, 0.17, 0.16, A); B(head, 0.05, 0.03, 0.02, 0.1, 0.1, 0.13, Bc); B(head, 0, -0.04, 0.07, 0.1, 0.06, 0.04, Cc);
  for (const s of [-1, 1]) { B(head, s * 0.065, 0.13, -0.01, 0.06, 0.08, 0.04, s > 0 ? Bc : A); B(head, s * 0.05, 0.02, 0.083, 0.04, 0.04, 0.01, '', G('#9ad86a', 1.0)).castShadow = false; }
  const tail = group(body, 0, 0.28, -0.22); B(tail, 0, 0.18, -0.02, 0.05, 0.36, 0.05, A).rotation.x = -0.3;
  const hit = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.5, 0.7), HITMAT); hit.position.y = 0.25; root.add(hit);
  const S = { arch: 0, t0: Math.random() * 9 };
  const api = { root, hit, kind: 'cat', at(x, y, z) { root.position.set(x, y, z); return api; }, face(a) { root.rotation.y = a; return api; }, poke() { S.arch = 1; return api; },
    tick(t, dt) { tail.rotation.z = Math.sin(t * 1.3 + S.t0) * 0.35; if (S.arch > 0) { S.arch -= dt; body.scale.y = 1 + Math.sin(S.arch * Math.PI) * 0.25; } else body.scale.y = 1; } };
  return api;
}

// ---- Popper, the idea machine ----------------------------------------------------------------------------------------------------------
// A gumball machine as tall as a grown-up: a big glass globe full of fluttering paper slips and coloured capsules, lit from inside with a soft white
// light, on a coral-red iron stand with small wheels; a letterbox slot marked "Brief" on the front, a long lever on the right side, a chute with a
// tray, and a small bell on top. No face, no eyes, no voice. Its front faces +z.
//   o.lever: 'press' (a yellow handle, for a level where the child pulls it) or 'still' (copper); o.light: the strength of the light in the globe
//   It gives back { root, globe, slot, lever, tray, shelf, hit, leverHit, tick, poke(), pull(k) (the lever's angle, 0 to 1), rattle(s), ring() }
export function popper(parent, o = {}) {
  const root = new THREE.Group(); parent.add(root); const RED = M('#d8473a', { shine: 40, specK: 0.3 }), RED2 = M('#b23a30', { shine: 30 }), CU = M('#c0703f', { shine: 70, specK: 0.5 });
  // the stand: four legs on small wheels, a drum body with the slot and the chute
  for (const [x, z] of [[-0.42, -0.36], [0.42, -0.36], [-0.42, 0.36], [0.42, 0.36]]) { box(root, x, 0.16, z, 0.12, 0.72, 0.12, RED2); const w = cyl(root, x, 0.02, z, 0.11, 0.11, 0.08, M('#2a2a33'), { rz: Math.PI / 2 }); w.position.y = 0.11; }
  box(root, 0, 0.82, 0, 1.12, 0.12, 0.98, RED2);
  const drum = cyl(root, 0, 0.9, 0, 0.52, 0.58, 0.7, RED, { seg: 28 });
  for (const y of [0.92, 1.55]) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.03, 8, 32), CU); r.rotation.x = Math.PI / 2; r.position.y = y; root.add(r); }
  // rivets round the drum
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; ball(root, Math.sin(a) * 0.56, 1.0, Math.cos(a) * 0.56, 0.022, CU, { seg: 6, seg2: 4 }); }
  // the slot marked "Brief": a copper letterbox on the front of the drum
  const slot = group(root, 0, 1.3, 0.55); box(slot, 0, -0.09, 0, 0.42, 0.18, 0.08, CU); box(slot, 0, -0.03, 0.045, 0.32, 0.035, 0.01, M('#1a1414'));
  const sl = painted(slot, 0.36, 0.11, (x, w, h) => { x.fillStyle = '#f2e6cc'; x.fillRect(0, 0, w, h); x.fillStyle = '#26355e'; x.font = FONT(h * 0.78); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('Brief', w / 2, h * 0.55); }, { res: 400 }); sl.position.set(0, 0.11, 0.01);
  // the chute and its tray, at the front right
  const chute = group(root, 0.18, 0.92, 0.52); box(chute, 0, 0, 0.04, 0.3, 0.22, 0.14, CU); const tray = group(root, 0.18, 0.86, 0.72); box(tray, 0, 0, 0, 0.46, 0.06, 0.3, CU); box(tray, 0, 0.06, 0.14, 0.46, 0.08, 0.03, CU);
  // the globe: glass, lit from inside, with slips and capsules
  const globeG = group(root, 0, 1.62, 0); const R = 0.66;
  const glass = new THREE.Mesh(new THREE.SphereGeometry(R, 40, 28), new THREE.MeshPhongMaterial({ color: '#eaf8ff', transparent: true, opacity: 0.32, shininess: 140, specular: new THREE.Color('#ffffff'), depthWrite: false, emissive: new THREE.Color('#ffffff').multiplyScalar(0.12) }));
  glass.position.y = R; globeG.add(glass); glass.renderOrder = 2;
  const core = new THREE.Mesh(new THREE.SphereGeometry(R * 0.55, 24, 16), G('#fff3dc', 0.85, { op: o.glow ?? 0.12, add: true })); core.position.y = R; globeG.add(core);
  const light = new THREE.PointLight('#fff6e6', o.light ?? 5, 7, 1.6); light.position.set(0, R, 0); globeG.add(light);
  const slips = []; const capCols = ['#ef6a55', '#1f8f8a', '#7a3f6e', '#f2e6cc', '#26355e', '#c0703f'];
  for (let i = 0; i < 26; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 0.08), G(i % 3 ? '#fffdf6' : '#f6e8cf', 0.92)); m.material = m.material.clone(); m.material.side = THREE.DoubleSide; const a = Math.random() * 6.28, rr = Math.random() * R * 0.75, y = R + (Math.random() - 0.5) * R * 1.1;
    m.position.set(Math.cos(a) * rr, y, Math.sin(a) * rr); m.userData = { a, rr, y, s: 0.6 + Math.random() * 1.4, p: Math.random() * 6 }; globeG.add(m); slips.push(m); }
  for (let i = 0; i < 18; i++) { const a = Math.random() * 6.28, rr = Math.random() * R * 0.7; const c = ball(globeG, Math.cos(a) * rr, R * 0.42 + Math.random() * 0.25, Math.sin(a) * rr, 0.085, M(capCols[i % 6], { shine: 90, specK: 0.6 }), { seg: 14, seg2: 10 }); c.castShadow = false; }
  // the cap of the globe and the small bell
  cyl(globeG, 0, R * 2 - 0.05, 0, 0.22, 0.28, 0.12, CU); const bellG = group(globeG, 0, R * 2 + 0.07, 0); const bell = cyl(bellG, 0, 0, 0, 0.04, 0.13, 0.16, M('#d99a5a', { shine: 100, specK: 0.7 })); ball(bellG, 0, 0.2, 0, 0.035, CU);
  // the long lever on the right side; its handle is yellow only where the child can pull it
  const lever = group(root, 0.6, 1.12, 0.06); box(lever, 0, -0.05, 0, 0.1, 0.1, 0.1, CU); const arm = group(lever, 0.04, 0, 0); box(arm, 0, 0, 0, 0.05, 0.86, 0.05, M('#6e7686', { shine: 60 }));
  const handleMat = o.lever === 'press' ? M(PRESS_YELLOW, { shine: 40, em: 0.12 }) : CU; const handle = ball(arm, 0, 0.9, 0, 0.11, handleMat, { scale: [1, 1.3, 1] }); arm.rotation.z = -0.15;
  const hit = new THREE.Mesh(new THREE.BoxGeometry(1.3, 3.1, 1.2), HITMAT); hit.position.y = 1.5; root.add(hit);
  const leverHit = new THREE.Mesh(new THREE.BoxGeometry(0.42, 1.1, 0.42), HITMAT); leverHit.position.set(0.66, 1.6, 0.06); root.add(leverHit);
  const S = { rattle: 0, ring: 0, pull: 0 };
  const api = { root, globe: globeG, glass, slot, tray, lever, handle, hit, leverHit, light, kind: 'popper', bell: bellG,
    at(x, y, z) { root.position.set(x, y, z); return api; }, face(a) { root.rotation.y = a; return api; },
    pull(k) { S.pull = k; return api; }, rattle(s = 1) { S.rattle = s; return api; }, ring() { S.ring = 0.6; return api; }, poke() { S.ring = 0.6; S.rattle = 0.4; return api; },
    setHandle(press) { handle.material = press ? M(PRESS_YELLOW, { shine: 40, em: 0.12 }) : CU; return api; },
    tick(t, dt) { const fast = S.rattle > 0 ? 4 : 1; if (S.rattle > 0) S.rattle -= dt;
      for (const m of slips) { const u = m.userData; u.a += dt * 0.5 * u.s * fast; m.position.set(Math.cos(u.a) * u.rr, u.y + Math.sin(t * u.s * 1.7 + u.p) * 0.06 * fast, Math.sin(u.a) * u.rr); m.rotation.set(t * u.s * fast, t * 0.7 * u.s, 0); }
      globeG.rotation.z = S.rattle > 0 ? Math.sin(t * 50) * 0.012 : 0; light.intensity = (o.light ?? 5) * (0.94 + Math.sin(t * 1.3) * 0.06);
      if (S.ring > 0) { S.ring -= dt; bellG.rotation.z = Math.sin(S.ring * 40) * 0.35 * S.ring; } arm.rotation.z = -0.15 - S.pull * 1.2; } };
  return api;
}
