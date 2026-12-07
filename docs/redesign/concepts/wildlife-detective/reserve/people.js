// The people of Riverbend Reserve, in the kit's proportions (the same heads, eyes, cheeks and mouths as fig()), but built so that they can move:
// arms that wave and point, a head that turns and nods, legs that sit, and a face that smiles or looks thoughtful.
//   person(parent, [x, y, z], { k, shirt, legs, skin, hair, long, cap, hat, wool, pack, waders, coat, turn, sit, face, large })
//   ranger, angler, scientist, volunteer(…, { which: 0 | 1 }), family(…)   the reserve's people; each takes [x, y, z] and { turn, sit, large }
// Each person is a group with:
//   look(x, z)      turns the head (and a little of the body) towards a point, and back after a while; smile() when it is the child's pointer
//   wave()  point(x, y, z)  nod()  sit(on)  face('smile' | 'thought')  walkTo(x, z, speed)   each gives a promise
//   act()           what a click does: turn, smile and wave
// placePeople(parent, { ranger: 'landing', … }, { large, buildings, oak }) stands the people at the named spots below, and lineUp(parent) stands everyone in a row.
import { THREE, Boxes, vcMat, hash } from './common.js';
import { FAMILY, SKIN, HAIR } from '../../level-kit/blocks.js';
import { voice } from './reserve-sound.js';
import { groundAt, waterAt } from './layout.js';
const PEOPLE = new Set(); let NOW = 0; const pending = new Set();
const anim = (sec, fn) => new Promise((res) => { const t0 = NOW; const s = { fn: (t) => { const k = Math.min(1, (t - t0) / sec); fn(k); if (k >= 1) { pending.delete(s); res(); } } }; pending.add(s); });
const ease = (k) => k * k * (3 - 2 * k);
const MAT = () => vcMat('plain'), FACE = vcMat('plain');
const grp = (parent, x, y, z) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };
const add = (g, b, mat = MAT(), shadow = true) => { const m = b.mesh(mat, { shadow }); g.add(m); return m; };
export function tickPeople(t, dt) { NOW = t; for (const s of [...pending]) s.fn(t); for (const p of PEOPLE) { if (!p.parent) { PEOPLE.delete(p); continue; } p.userData.tick(t, dt); } }

export function person(parent, pos, o = {}) {
  const k = (o.k || 1) * (o.large ? 2.5 : 1), root = grp(parent, ...pos), p = grp(root, 0, 0, 0); root.rotation.y = o.turn || 0; p.scale.setScalar(k);
  const shirt = o.shirt || '#e0503a', legs = o.legs || '#2b3a55', skin = o.skin || SKIN[0], hair = o.hair || HAIR[0], shoe = o.boots || '#3a2a1c', ph = hash(pos[0], pos[2]) * 6.28;
  // legs: two groups that swing at the hip
  const legG = [-1, 1].map((s) => { const g = grp(p, s * 0.14, 0.54, 0), b = new Boxes(); b.box(0, -0.46, 0, 0.2, 0.46, 0.24, o.waders || legs); b.box(0, -0.54, 0.04, 0.2, 0.1, 0.32, o.waders ? '#2e352c' : shoe); add(g, b); return g; });
  // body: the shirt or coat, with the coat's own details
  const tb = new Boxes(); tb.box(0, 0.54, 0, 0.56, 0.6, 0.34, shirt);
  if (o.coat === 'ranger') { tb.box(0, 0.54, 0.171, 0.06, 0.6, 0.01, '#2c4a30'); for (const s of [-1, 1]) tb.box(s * 0.15, 0.74, 0.172, 0.14, 0.1, 0.01, '#2c4a30'); tb.box(0, 0.54, 0, 0.58, 0.08, 0.36, '#5a4330'); tb.box(0.17, 0.95, 0.175, 0.1, 0.1, 0.01, '#d9cfa8'); }
  if (o.coat === 'scientist') { tb.box(0, 0.54, 0, 0.6, 0.66, 0.38, shirt); tb.box(0, 0.54, 0.192, 0.05, 0.66, 0.01, '#d6dde4'); tb.box(0, 1.1, -0.12, 0.5, 0.18, 0.16, shirt); }
  if (o.coat === 'angler') { tb.box(0, 0.54, 0, 0.6, 0.62, 0.37, shirt); for (const s of [-1, 1]) for (const y of [0.62, 0.8]) tb.box(s * 0.16, y, 0.188, 0.14, 0.12, 0.01, '#5d6247'); }
  if (o.waders) { tb.box(0, 0.54, 0.001, 0.57, 0.36, 0.35, o.waders); for (const s of [-1, 1]) tb.box(s * 0.16, 0.9, 0.17, 0.05, 0.3, 0.01, o.waders); }
  if (o.pack) { tb.box(0, 0.62, -0.3, 0.5, 0.5, 0.26, o.pack); tb.box(0, 1.05, -0.3, 0.5, 0.08, 0.26, '#3a3a3a'); }
  const torso = grp(p, 0, 0, 0); add(torso, tb);
  // arms: groups at the shoulder, so that they can wave and point
  const arms = [-1, 1].map((s) => { const g = grp(torso, s * 0.37, 1.1, 0), b = new Boxes(); b.box(0, -0.52, 0, 0.16, 0.52, 0.2, shirt); b.box(0, -0.64, 0, 0.16, 0.12, 0.2, o.gloves || skin); add(g, b); return g; });
  // head: the kit's face, with two mouths (a smile and a thoughtful line), eyes that blink and brows
  const head = grp(torso, 0, 1.14, 0), hb = new Boxes(); hb.box(0, 0, 0, 0.5, 0.46, 0.46, skin); hb.box(0, 0.38, -0.03, 0.56, 0.13, 0.5, hair); hb.box(0, 0.08, -0.21, 0.56, 0.32, 0.12, hair);
  if (o.long) for (const s of [-1, 1]) hb.box(s * 0.26, -0.06, -0.05, 0.08, 0.44, 0.3, hair);
  if (o.beard) { hb.box(0, -0.06, 0.19, 0.38, 0.13, 0.1, o.beard); hb.box(0, 0.045, 0.23, 0.24, 0.035, 0.02, o.beard); }
  if (o.cap) { hb.box(0, 0.4, -0.02, 0.56, 0.14, 0.52, o.cap); hb.box(0, 0.4, 0.3, 0.4, 0.05, 0.2, o.cap); }
  if (o.hat) { hb.box(0, 0.42, 0, 0.92, 0.05, 0.88, o.hat); hb.box(0, 0.45, 0, 0.58, 0.24, 0.54, o.hat); hb.box(0, 0.47, 0, 0.6, 0.07, 0.56, '#4a3a26'); }
  if (o.wool) { hb.box(0, 0.36, -0.01, 0.58, 0.2, 0.52, o.wool); hb.box(0, 0.54, -0.01, 0.48, 0.12, 0.44, o.wool); hb.box(0, 0.66, -0.01, 0.16, 0.12, 0.16, o.wool); hb.box(0, 0.34, -0.01, 0.6, 0.08, 0.54, '#8e2a26'); }
  if (o.hood) hb.box(0, 0.32, -0.08, 0.6, 0.22, 0.46, o.hood);
  if (o.glasses) for (const s of [-1, 1]) hb.box(s * 0.12, 0.17, 0.236, 0.15, 0.13, 0.01, '#2a3440');
  add(head, hb); const fb = new Boxes(); for (const s of [-1, 1]) fb.box(s * 0.19, 0.08, 0.235, 0.07, 0.06, 0.02, '#f3a593'); add(head, fb, FACE, false);
  const eyesB = new Boxes(); for (const s of [-1, 1]) eyesB.box(s * 0.12, -0.055, 0, 0.09, 0.11, 0.03, '#1f2a44'); const eyeG = grp(head, 0, 0.255, 0.235); add(eyeG, eyesB, FACE, false);
  const browB = new Boxes(); for (const s of [-1, 1]) browB.box(s * 0.12, s > 0 ? 0.035 : 0, 0, 0.12, 0.025, 0.02, hair, { rz: s > 0 ? -0.15 : 0 }); const brows = grp(head, 0, 0.34, 0.24); add(brows, browB, FACE, false); brows.visible = false;
  const sm = new Boxes(); sm.box(0, 0.08, 0.235, 0.2, 0.05, 0.03, '#c23a4a'); for (const s of [-1, 1]) sm.box(s * 0.11, 0.1, 0.235, 0.04, 0.04, 0.03, '#c23a4a'); const smile = add(head, sm, FACE, false);
  const th = new Boxes(); th.box(0.03, 0.09, 0.235, 0.11, 0.03, 0.03, '#9a3a3a'); const thought = add(head, th, FACE, false); thought.visible = false;
  if (o.sit) { legG.forEach((l) => (l.rotation.x = -Math.PI / 2)); p.position.y = -0.46 * k + (o.seatY ?? 0.48) * k; }
  // the life of a person: breathing, blinking, and the head returning after a look
  let lookT = 0, lookY = 0, lookUntil = 0, moving = false, walk = 0; root.busy = false; root.userData.person = true; root.userData.kind = o.kind || 'person'; root.head = head; root.arms = arms; root.torso = torso;
  root.face = (f) => { smile.visible = f !== 'thought'; thought.visible = f === 'thought'; brows.visible = f === 'thought'; };
  if (o.face) root.face(o.face);
  root.look = (x, z) => { const wp = new THREE.Vector3(); root.getWorldPosition(wp); let d = Math.atan2(x - wp.x, z - wp.z) - root.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); lookT = Math.max(-1.3, Math.min(1.3, d)); lookUntil = NOW + 3; };
  root.wave = () => { const a = arms[1]; voice('hello'); return anim(1.4, (q) => { const up = Math.sin(Math.min(1, q * 4) * Math.PI / 2) * (q > 0.85 ? (1 - q) / 0.15 : 1); a.rotation.z = up * 2.1; a.rotation.x = -0.35 * up; if (q > 0.2 && q < 0.85) a.rotation.z += Math.sin(q * 30) * 0.2; if (q >= 1) { a.rotation.z = 0; a.rotation.x = 0; } }); };
  root.point = (x, y, z) => { const a = arms[0], wp = new THREE.Vector3(); a.getWorldPosition(wp); const d = new THREE.Vector3(x - wp.x, y - wp.y, z - wp.z), yaw = Math.atan2(d.x, d.z) - root.rotation.y, pitch = Math.atan2(d.y, Math.hypot(d.x, d.z));
    root.look(x, z); return anim(0.6, (q) => { const e = ease(q); torso.rotation.y = Math.atan2(Math.sin(yaw), Math.cos(yaw)) * 0.5 * e; a.rotation.x = -(Math.PI / 2 + pitch) * e; }); };
  root.lower = () => anim(0.5, (q) => { arms[0].rotation.x *= 1 - q; torso.rotation.y *= 1 - q; });
  root.nod = () => anim(0.8, (q) => { head.rotation.x = Math.sin(q * Math.PI * 2) * 0.22; });
  root.sit = (on = true, seatY = 0.48) => { const from = legG[0].rotation.x, to = on ? -Math.PI / 2 : 0, y0 = p.position.y, y1 = on ? -0.46 * k + seatY * k : 0; return anim(0.6, (q) => { legG.forEach((l) => (l.rotation.x = from + (to - from) * ease(q))); p.position.y = y0 + (y1 - y0) * ease(q); }); };
  root.walkTo = (x, z, speed = 1.3) => { const from = root.position.clone(), to = new THREE.Vector3(x, gy(x, z), z), dist = from.distanceTo(to); if (dist < 0.01) return Promise.resolve(); root.rotation.y = Math.atan2(to.x - from.x, to.z - from.z); moving = true;
    return anim(dist / speed, (q) => { root.position.lerpVectors(from, to, q); if (q >= 1) moving = false; }); };
  root.act = async () => { if (root.busy) return; root.busy = true; const was = smile.visible; root.face('smile'); await root.wave(); if (!was) root.face('thought'); root.busy = false; };
  root.userData.tick = (t, dt) => { if (NOW > lookUntil) lookT = 0; lookY += (lookT - lookY) * Math.min(1, dt * 4); head.rotation.y = lookY * 0.7; if (!root.busy) torso.rotation.y = lookY * 0.25;
    torso.position.y = Math.sin(t * 1.5 + ph) * 0.008; eyeG.scale.y = (t + ph) % 4.3 < 0.12 ? 0.15 : 1;
    if (moving) { walk += dt * 8; legG.forEach((l, i) => (l.rotation.x = Math.sin(walk + i * Math.PI) * 0.45)); arms.forEach((a, i) => (a.rotation.x = -Math.sin(walk + i * Math.PI) * 0.35)); } else if (!o.sit && !root.busy && legG[0].rotation.x > -1) legG.forEach((l) => (l.rotation.x *= 0.8)); };
  PEOPLE.add(root); return root; }
const gy = (x, z) => waterAt(x, z) > 0 ? -0.45 : Math.max(0.15, Math.round(groundAt(x, z) / 0.3) * 0.3);

// ---- the reserve's people ---------------------------------------------------------------------------------------------------------------------
// The ranger: a woman in a green jacket and a wide-brimmed hat. The angler: an old man with a red woollen hat, a grey beard, a waxed coat and a folding
// stool. The river scientist: a man in a blue waterproof coat and glasses. The volunteers: two young people in waders. None of them wears yellow,
// violet or the child's four colours.
export const ranger = (g, pos, o = {}) => person(g, pos, { kind: 'ranger', k: 1.3, shirt: '#3f6a44', coat: 'ranger', legs: '#5a4c3a', skin: SKIN[2] || SKIN[0], hair: HAIR[3] || HAIR[1], long: true, hat: '#8a6a44', boots: '#3a2c22', ...o });
export const scientist = (g, pos, o = {}) => person(g, pos, { kind: 'scientist', k: 1.34, shirt: '#2f4f7a', coat: 'scientist', legs: '#3a3f48', skin: SKIN[4] || SKIN[1], hair: HAIR[0], glasses: true, boots: '#22262c', face: 'thought', ...o });
export function angler(g, pos, o = {}) { const p = person(g, pos, { kind: 'angler', k: 1.28, shirt: '#6e7350', coat: 'angler', legs: '#4f4a40', skin: SKIN[1] || SKIN[0], hair: '#cfcac2', beard: '#d8d4cc', wool: '#c23e36', boots: '#2e2a24', seatY: 0.5, ...o });
  // the folding stool and the rod
  const s = new Boxes(), k = (o.large ? 2.5 : 1) * 1.28; for (const x of [-1, 1]) { s.box(x * 0.22, 0, 0, 0.05, 0.5, 0.05, '#5a5f66', { rx: 0.45 }); s.box(x * 0.22, 0, 0, 0.05, 0.5, 0.05, '#5a5f66', { rx: -0.45 }); } s.box(0, 0.48, 0, 0.5, 0.04, 0.4, '#2f5a4a');
  const stool = add(grp(p, 0, 0, 0), s); stool.parent.scale.setScalar(k); stool.parent.visible = !!o.sit; p.stool = stool.parent;
  if (o.rod !== false) { const r = new Boxes(); r.box(0, 0, 0, 0.04, 3.4, 0.04, '#3a2e24', { a: 0 }); r.box(0, 0.3, 0.05, 0.12, 0.12, 0.08, '#8a8f96'); const rg = grp(p.arms[1], 0, -0.62, 0.06); add(rg, r); rg.rotation.x = 1.0; p.rod = rg; p.arms[1].rotation.x = -0.7; }
  return p; }
export const volunteer = (g, pos, o = {}) => person(g, pos, o.which ? { kind: 'volunteer', k: 1.18, shirt: '#b8643a', legs: '#3f4a3a', waders: '#45503f', skin: SKIN[3] || SKIN[0], hair: HAIR[2] || HAIR[0], gloves: '#4f6f8a', ...o } : { kind: 'volunteer', k: 1.15, shirt: '#5d7a4a', legs: '#3f4a3a', waders: '#45503f', skin: SKIN[0], hair: HAIR[4] || HAIR[1], long: true, gloves: '#4f6f8a', ...o });
// the family, as the kit draws it, with a rust-red rucksack instead of the kit's yellow one (yellow is kept for things to click)
export function family(g, pos, o = {}) { const t = o.turn || 0, root = grp(g, ...pos), K = o.large ? 2.5 : 1;
  const sp = (a, b) => [(-Math.sin(t) * a + Math.cos(t) * b) * K, 0, (-Math.cos(t) * a - Math.sin(t) * b) * K];
  const kid = person(root, [0, 0, 0], { kind: 'child', ...FAMILY[0], pack: '#a4472e', turn: t, large: o.large }), mum = person(root, sp(0.9, 1.3), { kind: 'family', ...FAMILY[1], turn: t - 0.2, large: o.large }), dad = person(root, sp(0.9, -1.3), { kind: 'family', ...FAMILY[2], turn: t + 0.3, large: o.large });
  root.members = [kid, mum, dad]; root.kid = kid; root.look = (x, z) => root.members.forEach((m) => m.look(x, z)); root.act = () => kid.act(); root.wave = () => kid.wave(); root.userData.kind = 'family'; return root; }

// ---- the named spots: [x, y, z, turn, sit], each worked out from the buildings ---------------------------------------------------------------
// A level may use these or stand people anywhere with the makers above.
export function spots(B, oak) { const L = B.landing, J = B.jetty, H = B.hide, Lb = B.lab, S = B.station.room, P = oak.platform, fy = S.floor;
  const at = (x, z, turn, sit) => [x, gy(x, z), z, turn, sit];
  return {
    landing: [L.stage[0] + 1.3, L.stage[1], L.stage[2] - 0.5, -1.0], landingFamily: [L.stage[0] - 2.0, L.stage[1], L.stage[2] + 1.4, 2.0],
    jettyAngler: [J.end[0] + 0.4, J.y, J.z + 0.55, 0.9, true], jettyRanger: [J.end[0] - 0.9, J.y, J.z - 0.75, -0.6],
    hideRanger: [H.seat[0] + 0.2, H.floor, H.seat[2] - 1.6, 0.35, true],
    deckScientist: [Lb.deck[0] + 2.0, Lb.deckY, Lb.deck[2] + 2.2, 0.5], benchScientist: [Lb.bench[0], Lb.deckY, Lb.bench[2] - 1.0, 0.1],
    platformRanger: [P.x + 1.6, P.y, P.z + 1.4, -2.4],
    roomA: [-23.4, fy, -61.4, 0.35], roomB: [-18.0, fy, -60.6, -0.5, true], roomC: [-25.0, fy, -60.4, 0.8], roomD: [-20.6, fy, -61.8, Math.PI - 1.2],
    sunsetRanger: [J.end[0] + 0.6, J.y, J.z - 0.45, 1.3], sunsetVolunteers: [-6.0, -0.45, 12.4, -1.9], sunsetAngler: [J.end[0] + 0.5, J.y, J.z + 0.6, 0.9, true], sunsetFamily: [J.end[0] - 1.3, J.y, J.z - 0.2, 1.5],
    walkRanger: at(-12.4, 9.6, 2.2), walkFamily: at(-14.8, 11.4, 2.0),
  }; }
const MAKERS = { ranger, angler, scientist, family, volunteers: null };
export function placePeople(parent, want = {}, o = {}) { const out = {}, g = grp(parent, 0, 0, 0); g.name = 'people'; if (!o.buildings) return { tick: tickPeople };
  const S = spots(o.buildings, o.oak);
  for (const [who, where] of Object.entries(want)) { const sp = Array.isArray(where) ? where : S[where]; if (!sp) continue; const [x, y, z, turn, sit] = sp;
    if (who === 'volunteers') { out.volunteers = [volunteer(g, [x, y, z], { turn, large: o.large }), volunteer(g, [x + 1.6 * Math.cos(turn), y, z - 1.6 * Math.sin(turn)], { turn: turn + 0.4, which: 1, large: o.large })]; continue; }
    const mk = MAKERS[who]; if (!mk) continue; out[who] = mk(g, [x, y, z], { turn, sit: !!sit, large: o.large }); if (who === 'angler' && sit) out.angler.sit(true, 0.5); }
  out.spots = S; out.tick = tickPeople; return out; }
// everyone in a row on a little plinth, for the close-up sample picture
export function lineUp(parent) { const g = grp(parent, 0, 0, 0), y = 1.2; g.userData.top = y; const b = new Boxes(); b.box(0.4, 0, -48, 12, y, 4, '#6a9a52', { top: '#78a85c' }); add(g, b);
  const T = Math.PI; ranger(g, [-4.2, y, -48], { turn: T - 0.15 }); angler(g, [-2.4, y, -48], { turn: T - 0.1, face: 'thought' }); scientist(g, [-0.6, y, -48], { turn: T + 0.05 });
  volunteer(g, [1.1, y, -48], { turn: T + 0.1 }); volunteer(g, [2.6, y, -48], { turn: T + 0.15, which: 1 }); family(g, [4.5, y, -48.4], { turn: T + 0.25 }); return g; }
