// Rocket Base: the people, the dummies and the animals (DIRECTION.md section 4, "The people, by name and role" and "The animals").
// Block people with faces, arms and legs who look at what is happening and react. A grown-up is about 2 units tall.
//   person(parent, look)   one person. look: k (height; 1 is a grown-up), skin, hair, style ('short' | 'long' | 'bun' | 'curly' | 'bald'), shirt, legs, shoes,
//                          suit (one colour for overalls or a flight suit), coat (a long coat), jacket, hardHat, cap, beanie, headset, earDefenders,
//                          moustache, patch (true: the mission patch on the sleeve), trim (a stripe colour, for the launch-day suits), sack (a test dummy)
//   It gives back { root, head, LA, RA, L, R, hit, name, tick(t, dt), at(x, y, z), face(angle), look([x, y, z] | null), pose(name), wave(s), cheer(s),
//                   salute(s), wince(s), ears(s), lean(k), poke(), flop(k) }
//     pose: 'stand' | 'hold' (right arm forward) | 'point' (right arm out and up) | 'arms' (arms folded) | 'sit' | 'mug' (a mug at the chest) |
//           'clip' (a clipboard held in front) | 'binoculars' | 'stick' (both hands forward on a stick) | 'pocket'
//   NAMED holds the looks of Imani, Gus, Priya, Wen, Zara, Tomas, the two painters, and the two test dummies Flop and Flump.
//   cat(parent) is Booster; gulls(parent, spots) a few gulls on rails and roofs; seal(parent); oystercatchers(parent, at, n)
//   crowd(parent, spots) the launch-day families, drawn with the level kit's block family and a few more.
import { THREE } from '../../level-kit/stage.js';
import { FAMILY } from '../../level-kit/blocks.js';
import { mat, glow, canvasTex, COL } from './mats.js';

const INK = '#1d2233';
export const SKINS = ['#f2cba4', '#d9a679', '#b07a52', '#7d5238', '#f6dcc0', '#c48a5c'];
export const HAIRS = ['#2a1d14', '#5a3720', '#8a5a2e', '#c98a3e', '#1a1a22', '#9a3e26', '#d8d4cc', '#8f8a84'];
const box = (g, x, y, z, w, h, d, hex, m) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m || mat(hex)); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; g.add(o); return o; };
// the mission patch on a sleeve: a small round badge with a pale ground; its picture is set by setPatch()
const patchMats = new Set();
export function patchMat() { const m = new THREE.MeshLambertMaterial({ color: '#ffffff', transparent: true }); patchMats.add(m); return m; }
export function setPatchTexture(t) { for (const m of patchMats) { m.map = t; m.needsUpdate = true; } }

export const NAMED = {
  imani: { k: 1.0, skin: SKINS[3], hair: HAIRS[4], style: 'bun', shirt: '#e9edf4', jacket: COL.navy, legs: '#2a3550', shoes: '#1d1f26', headset: true, patch: true },
  gus: { k: 1.04, skin: SKINS[0], hair: HAIRS[6], style: 'bald', suit: '#e2572c', shoes: '#3a2a20', earDefenders: true, moustache: HAIRS[7] },
  priya: { k: 0.96, skin: SKINS[2], hair: HAIRS[0], style: 'long', suit: '#1f9a96', shoes: '#3a2a20', hardHat: '#fbfbf8' },
  wen: { k: 1.0, skin: SKINS[4], hair: HAIRS[1], style: 'short', shirt: '#d8cdb8', coat: '#3f7a4e', legs: '#3a3a44', shoes: '#2a2a30', beanie: '#b8563a' },
  zara: { k: 0.98, skin: SKINS[1], hair: HAIRS[0], style: 'curly', suit: '#a9cbe8', shoes: '#2a3550', patch: true },
  tomas: { k: 1.02, skin: SKINS[5], hair: HAIRS[2], style: 'short', suit: '#a9cbe8', shoes: '#2a3550', patch: true },
  painterA: { k: 0.98, skin: SKINS[1], hair: HAIRS[1], style: 'short', suit: '#eef0f2', shoes: '#3a3a40', cap: '#e2572c' },
  painterB: { k: 0.96, skin: SKINS[0], hair: HAIRS[5], style: 'bun', suit: '#eef0f2', shoes: '#3a3a40', cap: '#1f9a96' },
  flop: { k: 0.98, sack: '#cdb48a', suit: '#a9cbe8', shoes: '#5a5a66', patch: true, face: 'smile' },
  flump: { k: 0.94, sack: '#c4a77c', suit: '#a9cbe8', shoes: '#5a5a66', patch: true, face: 'grin' },
};
// the launch-day suits: white with teal trim (DIRECTION.md section 4)
export const LAUNCH_SUIT = { suit: '#f4f6f8', trim: COL.teal };

// the painted face of a dummy, on sack cloth
const faceTex = (kind) => canvasTex(64, 64, (x, w, h) => { x.fillStyle = '#00000000'; x.clearRect(0, 0, w, h); x.fillStyle = '#2a2430'; x.beginPath(); x.arc(20, 26, 5, 0, 7); x.arc(44, 26, 5, 0, 7); x.fill();
  x.strokeStyle = '#a8343e'; x.lineWidth = 4; x.beginPath(); if (kind === 'grin') x.arc(32, 36, 14, 0.15 * Math.PI, 0.85 * Math.PI); else x.arc(32, 38, 10, 0.2 * Math.PI, 0.8 * Math.PI); x.stroke();
  x.fillStyle = 'rgba(230,120,120,0.55)'; x.beginPath(); x.arc(12, 38, 5, 0, 7); x.arc(52, 38, 5, 0, 7); x.fill(); x.strokeStyle = 'rgba(80,60,40,0.6)'; x.lineWidth = 1.5; for (let i = 0; i < 8; i++) { x.beginPath(); x.moveTo(4 + i * 8, 58); x.lineTo(8 + i * 8, 62); x.stroke(); } });

export function person(parent, o = {}) {
  const k = o.k || 1, root = new THREE.Group(); parent.add(root); const body = new THREE.Group(); body.scale.setScalar(k * 0.92); root.add(body);
  const sack = o.sack; const skin = sack || o.skin || SKINS[0], hair = o.hair || HAIRS[0], top = o.suit || o.shirt || '#3f78b5', legC = o.suit || o.legs || '#2b3a55', shoes = o.shoes || '#2a2a33';
  const sleeve = o.coat || o.jacket || o.suit || top;
  const leg = (s) => { const g = new THREE.Group(); g.position.set(s * 0.15, 0.9, 0); body.add(g); box(g, 0, -0.44, 0, 0.25, 0.86, 0.27, legC); box(g, 0, -0.85, 0.06, 0.27, 0.12, 0.4, shoes); if (o.trim) box(g, s * 0.13, -0.44, 0, 0.02, 0.8, 0.12, o.trim); return g; };
  const L = leg(-1), R = leg(1);
  const torso = new THREE.Group(); torso.position.set(0, 0.9, 0); body.add(torso);
  box(torso, 0, 0.37, 0, 0.62, 0.76, 0.38, top);
  if (o.suit && !sack) { box(torso, 0, 0.62, 0.195, 0.05, 0.42, 0.02, '#ffffff', mat('#dfe4ea')); box(torso, 0, 0.04, 0, 0.64, 0.1, 0.4, o.trim || '#3a3f4c'); }   // a zip and a belt
  if (o.trim) { box(torso, 0, 0.58, 0.196, 0.64, 0.06, 0.02, o.trim); }
  if (o.coat) { box(torso, 0, 0.3, 0, 0.68, 0.88, 0.44, o.coat); box(torso, 0, -0.26, 0, 0.66, 0.44, 0.42, o.coat); box(torso, 0, 0.44, 0.225, 0.14, 0.6, 0.02, o.shirt || '#e9dcc4'); for (const y of [0.55, 0.35, 0.15]) box(torso, 0.1, y, 0.228, 0.05, 0.05, 0.02, '#d8c8a8'); }
  if (o.jacket) { box(torso, 0, 0.36, 0, 0.67, 0.78, 0.43, o.jacket); box(torso, 0, 0.48, 0.222, 0.18, 0.5, 0.02, o.shirt || '#e9edf4'); }
  box(torso, 0, 0.79, 0, 0.18, 0.06, 0.18, skin);
  const arm = (s) => { const g = new THREE.Group(); g.position.set(s * 0.4, 0.7, 0); torso.add(g); box(g, 0, -0.31, 0, 0.18, 0.64, 0.21, sleeve); box(g, 0, -0.7, 0, 0.18, 0.16, 0.2, sack ? '#e8e0d0' : skin, sack ? mat('#efe6d4') : undefined);
    if (o.patch && s < 0) { const p = new THREE.Mesh(new THREE.CircleGeometry(0.1, 20), patchMat()); p.position.set(-0.092, -0.16, 0); p.rotation.y = -Math.PI / 2; g.add(p); }
    if (o.trim) box(g, 0, -0.31, 0.106, 0.04, 0.6, 0.01, o.trim); return g; };
  const LA = arm(-1), RA = arm(1);
  const head = new THREE.Group(); head.position.set(0, 0.82, 0); torso.add(head);
  const hm = box(head, 0, 0.24, 0, 0.5, 0.5, 0.47, skin, sack ? mat(sack) : undefined);
  const eyes = [], mouthO = {};
  if (sack) { const f = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.46), new THREE.MeshLambertMaterial({ map: faceTex(o.face), transparent: true })); f.position.set(0, 0.24, 0.237); head.add(f); box(head, 0, 0.5, 0, 0.12, 0.1, 0.12, '#a08060'); }
  else { const eyeMat = mat(INK);
    for (const s of [-1, 1]) { const e = box(head, s * 0.11, 0.28, 0.24, 0.08, 0.1, 0.02, INK, eyeMat); e.castShadow = false; eyes.push(e); const gl = box(head, s * 0.11 + 0.018, 0.31, 0.251, 0.025, 0.025, 0.01, '#fff', glow('#ffffff', 1.1)); gl.castShadow = false;
      box(head, s * 0.11, 0.37, 0.24, 0.12, 0.03, 0.02, o.moustache || hair).castShadow = false; box(head, s * 0.19, 0.19, 0.239, 0.08, 0.05, 0.02, '#f2a390', mat('#f0a28e')).castShadow = false; }
    box(head, 0, 0.22, 0.25, 0.06, 0.07, 0.04, skin).castShadow = false;
    mouthO.m = box(head, 0, 0.12, 0.241, 0.14, 0.035, 0.02, '#9a2e3a', mat('#a8343e')); mouthO.m.castShadow = false;
    if (o.moustache) box(head, 0, 0.16, 0.25, 0.22, 0.05, 0.03, o.moustache);
    const st = o.style || 'short';
    if (st !== 'bald') { box(head, 0, 0.48, -0.02, 0.54, 0.12, 0.52, hair); box(head, 0, 0.31, -0.22, 0.54, 0.36, 0.08, hair); for (const s of [-1, 1]) box(head, s * 0.26, 0.37, -0.03, 0.04, 0.2, 0.42, hair); }
    else { box(head, 0, 0.3, -0.22, 0.52, 0.2, 0.06, hair); for (const s of [-1, 1]) box(head, s * 0.26, 0.3, -0.06, 0.04, 0.16, 0.3, hair); }
    if (st === 'long') { box(head, 0, 0.08, -0.22, 0.54, 0.5, 0.1, hair); for (const s of [-1, 1]) box(head, s * 0.27, 0.12, -0.05, 0.06, 0.42, 0.34, hair); }
    if (st === 'bun') box(head, 0, 0.58, -0.18, 0.22, 0.2, 0.2, hair);
    if (st === 'curly') for (const [x, z] of [[-0.2, 0.1], [0.2, 0.1], [0, -0.1], [-0.22, -0.15], [0.22, -0.15], [0, 0.12]]) box(head, x, 0.53, z, 0.2, 0.15, 0.2, hair); }
  if (o.hardHat) { box(head, 0, 0.55, 0, 0.58, 0.2, 0.55, o.hardHat, mat(o.hardHat, { rough: 0.35 })); box(head, 0, 0.46, 0.05, 0.66, 0.04, 0.66, o.hardHat, mat(o.hardHat, { rough: 0.35 })); box(head, 0, 0.66, 0, 0.12, 0.06, 0.5, '#e8e8e4'); }
  if (o.cap) { box(head, 0, 0.53, -0.02, 0.58, 0.16, 0.55, o.cap); box(head, 0, 0.47, 0.3, 0.42, 0.04, 0.2, o.cap); }
  if (o.beanie) { box(head, 0, 0.53, -0.015, 0.58, 0.24, 0.54, o.beanie); box(head, 0, 0.43, 0.0, 0.6, 0.07, 0.56, '#e8dcc8'); box(head, 0, 0.7, -0.02, 0.14, 0.1, 0.14, '#e8dcc8'); }
  if (o.headset) { box(head, 0, 0.58, -0.08, 0.56, 0.05, 0.12, '#30343e'); for (const s of [-1, 1]) box(head, s * 0.28, 0.4, -0.08, 0.06, 0.16, 0.16, '#30343e'); }
  let defenders = null; if (o.earDefenders) { defenders = new THREE.Group(); head.add(defenders); box(defenders, 0, 0.56, 0, 0.6, 0.05, 0.1, COL.orange); for (const s of [-1, 1]) box(defenders, s * 0.3, 0.3, 0, 0.1, 0.22, 0.22, '#3a3f4c'); }
  const hit = new THREE.Mesh(new THREE.BoxGeometry(0.9, 2.1, 0.7), new THREE.MeshBasicMaterial({ visible: false })); hit.position.y = 1.05 * k; root.add(hit);
  const P = { root, body, head, torso, LA, RA, L, R, hit, k, look: null, poseName: 'stand', fx: {}, eyes, mouth: mouthO.m, defenders, holds: new THREE.Group() };
  RA.add(P.holds); P.holds.position.set(0, -0.78, 0.06);
  const set = (g, x, z = 0) => { g.rotation.x = x; g.rotation.z = z; };
  const POSES = {
    stand: () => { set(LA, 0, 0.05); set(RA, 0, -0.05); set(L, 0); set(R, 0); body.position.y = 0; torso.rotation.x = 0; },
    hold: () => { set(LA, 0, 0.05); set(RA, -1.1, -0.1); },
    point: () => { set(LA, 0, 0.05); set(RA, -2.2, -0.25); },
    arms: () => { set(LA, -1.25, -0.75); set(RA, -1.25, 0.75); },
    sit: () => { set(L, -1.45); set(R, -1.45); body.position.y = -0.42 * 0.92 * k; set(LA, -0.5, 0.1); set(RA, -0.5, -0.1); },
    mug: () => { set(LA, 0, 0.05); set(RA, -1.5, 0.35); },
    clip: () => { set(LA, -1.2, 0.3); set(RA, -1.0, -0.2); },
    binoculars: () => { set(LA, -2.45, -0.35); set(RA, -2.45, 0.35); },
    stick: () => { set(LA, -1.0, -0.05); set(RA, -1.0, 0.05); },
    pocket: () => { set(LA, 0.15, 0.12); set(RA, 0.15, -0.12); },
  };
  P.pose = (n) => { P.poseName = n; POSES.stand(); (POSES[n] || POSES.stand)(); return P; };
  P.at = (x, y, z) => { root.position.set(x, y, z); return P; };
  P.face = (a) => { root.rotation.y = a; return P; };
  P.look = (pt) => { P.lookAt = pt; return P; };
  const fx = (n, s) => { P.fx[n] = { t: 0, s: s ?? 1.5 }; return P; };
  P.wave = (s) => fx('wave', s); P.cheer = (s) => fx('cheer', s); P.salute = (s) => fx('salute', s); P.wince = (s) => fx('wince', s ?? 1.2); P.ears = (s) => fx('ears', s ?? 1.6); P.nod = (s) => fx('nod', s ?? 0.8);
  P.lean = (kk) => { P.leanK = kk; return P; }; P.flopK = 0; P.flop = (kk) => { P.flopK = kk; return P; };
  // the answer to a click (DIRECTION.md section 11): a wave, a two-fingered salute or a lifted spanner; Wen always looks up first
  let pokes = 0; P.poke = () => { pokes++; if (o.sack) { P.flopK = Math.min(1, P.flopK + 0.35); setTimeout(() => (P.flopK = 0.2), 900); return 'flop'; } if (P.name === 'wen') { fx('skyward', 0.9); setTimeout(() => P.wave(1.2), 700); return 'wave'; } if (pokes % 2) { P.wave(1.3); return 'wave'; } P.salute(1.1); return 'salute'; };
  const wp = new THREE.Vector3(), hp = new THREE.Vector3(), fd = new THREE.Vector3(); let blinkT = 1 + Math.random() * 3, ph = Math.random() * 10;
  P.tick = (t, dt) => {
    // breathing, and a little sway
    torso.position.y = 0.9 + Math.sin(t * 1.7 + ph) * 0.008; torso.rotation.x = (P.leanK || 0) * 0.25 + P.flopK * 0.35;
    blinkT -= dt; const bl = blinkT < 0.12; for (const e of eyes) e.scale.y = bl ? 0.15 : 1; if (blinkT < 0) blinkT = 2 + Math.random() * 4;
    // looking
    let yaw = 0, pitch = 0; if (P.lookAt) { head.getWorldPosition(hp); wp.set(...P.lookAt); const dx = wp.x - hp.x, dz = wp.z - hp.z, dy = wp.y - (hp.y + 0.3); root.getWorldDirection(fd); const ry = Math.atan2(fd.x, fd.z); yaw = Math.atan2(dx, dz) - ry; yaw = Math.atan2(Math.sin(yaw), Math.cos(yaw)); yaw = Math.max(-0.95, Math.min(0.95, yaw)); pitch = Math.max(-0.5, Math.min(0.7, Math.atan2(dy, Math.hypot(dx, dz)))); }
    if (P.flopK) pitch -= P.flopK * 0.9;
    head.rotation.y += (yaw - head.rotation.y) * Math.min(1, dt * 5); head.rotation.x += (-pitch - head.rotation.x) * Math.min(1, dt * 5);
    for (const [n, f] of Object.entries(P.fx)) { f.t += dt; const q = f.t / f.s; if (q >= 1) { delete P.fx[n]; P.pose(P.poseName); continue; } const e = Math.sin(q * Math.PI);
      if (n === 'wave') { RA.rotation.x = -2.7 * Math.min(1, q * 5) ; RA.rotation.z = -0.4 + Math.sin(f.t * 12) * 0.35; }
      if (n === 'cheer') { RA.rotation.x = LA.rotation.x = -2.9 * e; body.position.y = Math.abs(Math.sin(f.t * 8)) * 0.15 * e; }
      if (n === 'salute') { RA.rotation.x = -2.5 * e; RA.rotation.z = 0.7 * e; }
      if (n === 'wince') { head.rotation.z = 0.25 * e; torso.rotation.x = -0.15 * e; }
      if (n === 'ears') { LA.rotation.x = RA.rotation.x = -2.7 * e; LA.rotation.z = -0.55 * e; RA.rotation.z = 0.55 * e; }
      if (n === 'nod') head.rotation.x = 0.3 * Math.sin(q * Math.PI * 2);
      if (n === 'skyward') head.rotation.x = -0.6 * e; }
  };
  return P.pose('stand');
}

// Booster: a large ginger tom who sleeps on whatever is warm. sleep(k): 1 curled asleep, 0 sitting up; poke(): one eye opens and he purrs; a second poke: he stretches and turns round
export function cat(parent) { const root = new THREE.Group(); parent.add(root); const g = new THREE.Group(); root.add(g); const fur = '#e08a3c', dark = '#b8652a';
  const body = box(g, 0, 0.17, 0, 0.36, 0.3, 0.62, fur); for (let i = 0; i < 3; i++) box(g, 0, 0.32, -0.18 + i * 0.18, 0.37, 0.04, 0.06, dark);
  const head = new THREE.Group(); head.position.set(0, 0.22, 0.32); g.add(head); box(head, 0, 0.06, 0.04, 0.3, 0.24, 0.24, fur); for (const s of [-1, 1]) box(head, s * 0.09, 0.22, 0.02, 0.08, 0.1, 0.06, dark);
  const eyes = [-1, 1].map((s) => box(head, s * 0.07, 0.09, 0.165, 0.05, 0.015, 0.01, INK)); box(head, 0, 0.03, 0.17, 0.05, 0.035, 0.02, '#e86a7a');
  const tail = new THREE.Group(); tail.position.set(0.1, 0.15, -0.3); g.add(tail); box(tail, 0, 0, -0.2, 0.08, 0.08, 0.42, fur); box(tail, 0, 0, -0.38, 0.09, 0.09, 0.08, dark);
  const hit = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.6, 1), new THREE.MeshBasicMaterial({ visible: false })); hit.position.y = 0.3; root.add(hit);
  const C = { root, head, tail, hit, sleep: 1, awake: 0, turn: 0, pokes: 0, ph: Math.random() * 5 };
  C.poke = () => { C.pokes++; if (C.pokes % 2) { C.awake = 1.6; return 'purr'; } C.turn = 1.4; return 'stretch'; };
  C.tick = (t, dt) => { C.awake = Math.max(0, C.awake - dt); for (const e of eyes) e.scale.y = C.awake > 0 ? 3 : 1; body.scale.y = 1 + Math.sin(t * 1.4 + C.ph) * 0.03; tail.rotation.y = Math.sin(t * 0.8 + C.ph) * 0.3; head.rotation.x = C.awake > 0 ? -0.25 : 0.15;
    if (C.turn > 0) { C.turn -= dt; g.rotation.y += dt * 2.2; body.scale.z = 1 + Math.sin((1.4 - C.turn) * 2.2) * 0.2; } };
  return C; }

// gulls: white and grey birds standing on rails and roofs. spots: [[x, y, z, turn] ...]. lift(): they all lift off together when anything loud happens, and come back
export function gulls(parent, spots) { const list = [];
  for (const [x, y, z, turn = 0] of spots) { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = turn; parent.add(g); const b = new THREE.Group(); g.add(b);
    box(b, 0, 0.16, 0, 0.16, 0.16, 0.36, '#f6f6f4'); box(b, 0, 0.26, 0.16, 0.13, 0.13, 0.14, '#fbfbfb'); box(b, 0, 0.25, 0.26, 0.04, 0.04, 0.1, '#f0a83a', mat('#e89a2a')); for (const s of [-1, 1]) box(b, s * 0.05, 0.29, 0.22, 0.025, 0.025, 0.01, INK);
    const wings = [-1, 1].map((s) => { const w = new THREE.Group(); w.position.set(s * 0.08, 0.2, -0.02); b.add(w); box(w, s * 0.16, 0, 0, 0.32, 0.03, 0.2, '#9aa2ae'); box(w, s * 0.3, 0, -0.04, 0.06, 0.031, 0.12, '#2a2e36'); w.rotation.z = s * 1.2; return w; });
    for (const s of [-1, 1]) box(b, s * 0.04, 0.04, 0, 0.02, 0.08, 0.02, '#e8a050');
    const hit = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 0.6), new THREE.MeshBasicMaterial({ visible: false })); hit.position.y = 0.2; g.add(hit);
    list.push({ g, b, wings, hit, home: [x, y, z], fly: 0, hop: 0, ph: Math.random() * 6 }); }
  const G = { list, lift(s = 4) { for (const q of list) q.fly = s + Math.random(); }, poke(q) { q.hop = 0.5; if (Math.random() < 0.5) q.fly = 2.5; return 'cry'; },
    tick(t, dt) { for (const q of list) { if (q.fly > 0) { q.fly -= dt; const up = Math.min(1, (q.fly > 1 ? 1 : q.fly)); q.b.position.y = up * 6 + Math.sin(t * 2 + q.ph) * up; q.b.position.x = Math.sin(t * 0.7 + q.ph) * 3 * up; for (const [i, w] of q.wings.entries()) w.rotation.z = (i ? 1 : -1) * (0.3 + Math.sin(t * 14 + q.ph) * 0.7); }
      else { q.b.position.set(0, 0, 0); for (const [i, w] of q.wings.entries()) w.rotation.z = (i ? 1 : -1) * 1.2; }
      if (q.hop > 0) { q.hop -= dt; q.b.position.y += Math.sin((0.5 - q.hop) * 2 * Math.PI) * 0.15; } q.b.rotation.y = Math.sin(t * 0.5 + q.ph) * 0.4; } } };
  return G; }

// a seal that sometimes looks out of the water by the jetty, and ducks under when clicked
export function seal(parent) { const g = new THREE.Group(); parent.add(g); const b = new THREE.Group(); g.add(b); box(b, 0, 0.2, 0, 0.42, 0.5, 0.42, '#6a6e78'); box(b, 0, 0.42, 0.18, 0.3, 0.2, 0.18, '#7a7e88'); for (const s of [-1, 1]) box(b, s * 0.1, 0.52, 0.27, 0.06, 0.06, 0.01, INK);
  const S = { root: g, b, up: 1, poke() { S.up = -2.5; return 'splash'; }, tick(t, dt) { if (S.up < 0) S.up += dt; const k = S.up < 0 ? 0 : Math.min(1, (Math.sin(t * 0.25) + 0.6)); b.position.y = -0.7 + k * 0.55 + Math.sin(t * 1.3) * 0.04; } }; return S; }
// oystercatchers that run on the beach: black and white with long orange beaks
export function oystercatchers(parent, at, n = 4) { const list = []; for (let i = 0; i < n; i++) { const g = new THREE.Group(); g.position.set(at[0] + i * 0.7, at[1], at[2] + (i % 2) * 0.6); parent.add(g);
    box(g, 0, 0.2, 0, 0.14, 0.13, 0.3, '#1d1f26'); box(g, 0, 0.16, 0, 0.13, 0.08, 0.26, '#f4f4f0'); box(g, 0, 0.28, 0.14, 0.1, 0.1, 0.1, '#1d1f26'); box(g, 0, 0.27, 0.27, 0.03, 0.03, 0.18, '#ff6a2a', mat('#f05a20')); for (const s of [-1, 1]) box(g, s * 0.03, 0.06, 0, 0.02, 0.12, 0.02, '#f08a8a');
    list.push({ g, x0: g.position.x, ph: i * 1.7 }); }
  return { list, tick(t) { for (const q of list) { q.g.position.x = q.x0 + Math.sin(t * 0.9 + q.ph) * 1.2; q.g.rotation.y = Math.cos(t * 0.9 + q.ph) > 0 ? Math.PI / 2 : -Math.PI / 2; } } }; }

// the launch-day crowd: families from the earlier towns, drawn with the level kit's block family (their shirts and caps) and a few more
export function crowd(parent, spots) { const looks = [...FAMILY.map((f) => ({ k: f.k * 0.62, skin: f.skin, hair: f.hair, style: f.long ? 'long' : 'short', shirt: f.shirt, legs: f.legs, cap: f.cap })),
    { k: 0.98, skin: SKINS[2], hair: HAIRS[0], style: 'curly', shirt: '#e0a23a', legs: '#3a4258' }, { k: 1.0, skin: SKINS[0], hair: HAIRS[3], style: 'long', shirt: '#16a3a3', legs: '#2b3a55' },
    { k: 0.7, skin: SKINS[4], hair: HAIRS[5], style: 'bun', shirt: '#c98a5a', legs: '#4a556e' }, { k: 1.02, skin: SKINS[3], hair: HAIRS[4], style: 'short', shirt: '#3f78b5', coat: '#6a4a9a', legs: '#2b3a55' }];
  return spots.map(([x, y, z, turn], i) => person(parent, looks[i % looks.length]).at(x, y, z).face(turn)); }
