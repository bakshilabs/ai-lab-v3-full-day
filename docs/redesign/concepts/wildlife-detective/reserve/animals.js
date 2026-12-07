// The animals of Riverbend Reserve, in the block style with real character: eyes with a glint, ears, tails and an outline a child knows.
// Every maker is called as maker(parent, [x, y, z], { turn, large }) and gives a group with:
//   look(x, z)     turns the head towards a point (and back after a while)
//   idle           happens by itself: breathing, an ear flick, a tail sway, a blink
//   act()          its own action when clicked, with its own sound: the heron steps and croaks, a frog jumps and plops, the otter rolls and
//                  chirps, a deer lifts its head and flicks an ear, the owl turns its head right round and hoots, a duck dabbles, the seal lifts
//                  a flipper, and so on. It gives a promise
//   goTo(x, z, speed)   for those that move: walks, swims or flies there (units each second), and gives a promise
//   large: true    draws it two and a half times its true size, for high cameras and the reserve map
// The otter also has swim(on), dive(), catchFish() and withCubs(), and the trout shoal takes a number and a place.
// The makers: otter (Ripple, with her tag), mink (Dart), kingfisher (Flash), heron (Old Grey), vole (Nib), owl (Hoot), rat (for the field guide),
// pike (for the field guide), trout, troutShoal, stickleback, coot, frog, dragonfly, deer, hare, fox, badger, duck, swan, seal.
// populate(parent, { life, large, weed }) puts the reserve's animals in their places; tickLife(t, dt) moves every animal (reserve.tick does it).
import { THREE, Boxes, vcMat, hash } from './common.js';
import { voice } from './reserve-sound.js';
import { U, V, groundAt, waterAt, PLACES } from './layout.js';
const LIVING = new Set(); let NOW = 0;
const ease = (k) => k * k * (3 - 2 * k);
const anim = (sec, fn) => new Promise((res) => { const t0 = NOW; const step = { fn: (t) => { const k = Math.min(1, (t - t0) / sec); fn(k); if (k >= 1) { pending.delete(step); res(); } } }; pending.add(step); });
const pending = new Set();
export function tickLife(t, dt) { NOW = t; for (const s of [...pending]) s.fn(t); for (const a of LIVING) { if (!a.parent) { LIVING.delete(a); continue; } a.userData.tick(t, dt); } }
const MAT = () => vcMat('plain');
const part = (parent, b, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); const m = b.mesh(MAT()); g.add(m); return g; };
// eyes: dark with a white glint, on both sides of a head, at (±x, y, z), size s
function eyes(b, x, y, z, s = 0.06, side = false) { for (const k of [-1, 1]) { if (side) { b.box(k * x, y, z, s * 0.4, s, s, '#15110e'); b.box(k * (x + s * 0.2), y + s * 0.55, z + s * 0.2, s * 0.2, s * 0.32, s * 0.32, '#ffffff'); } else { b.box(k * x, y, z, s, s, s * 0.4, '#15110e'); b.box(k * x + k * s * 0.18, y + s * 0.55, z + s * 0.2, s * 0.3, s * 0.3, s * 0.2, '#ffffff'); } } }
// the shared life of every animal: the head looks and returns, it breathes, and the parts wobble a little
function creature(parent, pos, o, build) { const root = new THREE.Group(); root.position.set(...pos); root.rotation.y = o.turn || 0; parent.add(root); const k = o.large ? 2.5 : 1; const body = new THREE.Group(); body.scale.setScalar((o.scale || 1) * k); root.add(body);
  const a = build(body) || {}; root.userData.kind = a.kind; root.userData.animal = true; root.body = body; root.head = a.head; root.tail = a.tail; root.legs = a.legs || []; root.ears = a.ears || [];
  let lookY = 0, lookTarget = 0, lookUntil = 0, walk = 0, moving = false, ph = hash(pos[0], pos[2]) * 6.28; root.busy = false;
  root.look = (x, z) => { if (!root.head) return; const wp = new THREE.Vector3(); root.getWorldPosition(wp); const ang = Math.atan2(x - wp.x, z - wp.z) - root.rotation.y; let d = Math.atan2(Math.sin(ang), Math.cos(ang)); lookTarget = Math.max(-1.0, Math.min(1.0, d)); lookUntil = NOW + 2.5; };
  root.act = async () => { if (root.busy) return; root.busy = true; try { await (a.act ? a.act(root) : bob(root)); } finally { root.busy = false; } };
  root.goTo = (x, z, speed = 1.2, o2 = {}) => { const from = root.position.clone(), to = new THREE.Vector3(x, o2.y ?? (a.swims ? root.position.y : groundY(x, z)), z), dist = from.distanceTo(to); if (dist < 0.01) return Promise.resolve();
    root.rotation.y = Math.atan2(to.x - from.x, to.z - from.z); moving = true; return anim(dist / speed, (q) => { root.position.lerpVectors(from, to, q); if (q >= 1) moving = false; }); };
  root.userData.tick = (t, dt) => { if (root.head && root.head.userData.base == null) root.head.userData.base = root.head.rotation.y; if (NOW > lookUntil) lookTarget = 0; lookY += (lookTarget - lookY) * Math.min(1, dt * 4); if (root.head && !root.head.userData.spin) root.head.rotation.y = root.head.userData.base + lookY;
    body.position.y = Math.sin(t * 1.6 + ph) * 0.006 * (a.breath ?? 1); if (root.tail) root.tail.rotation.y = Math.sin(t * (a.tailRate || 1.3) + ph) * (a.tailSway ?? 0.18);
    for (const e of root.ears) e.rotation.z = (Math.sin(t * 0.7 + ph) > 0.97 ? 0.4 : 0) * (e.userData.side || 1);
    if (moving) walk += dt * 9; root.legs.forEach((l, i) => { l.rotation.x = moving ? Math.sin(walk + (i % 2) * Math.PI + (i > 1 ? Math.PI / 2 : 0)) * 0.5 : 0; });
    if (a.tick) a.tick(t, dt, root, moving); };
  LIVING.add(root); return root; }
const groundY = (x, z) => waterAt(x, z) > 0 ? 0 : Math.max(0.15, Math.round(groundAt(x, z) / 0.3) * 0.3);
const bob = (r) => anim(0.6, (k) => { r.body.position.y = Math.sin(k * Math.PI) * 0.12; });
const legs4 = (body, b, xs, zs, y, w, h, colour, paw) => xs.flatMap((x) => zs.map((z) => { const lb = new Boxes(); lb.box(0, -h, 0, w, h, w, colour); if (paw) lb.box(0, -h, w * 0.15, w * 1.1, w * 0.4, w * 1.3, paw); return part(body, lb, x, y, z); }));

// ---- the otter: Ripple wears a small tag with a light on her back ----------------------------------------------------------------------------
export function otter(parent, pos, o = {}) { return creature(parent, pos, o, (body) => {
  const brown = '#6e4c34', dark = '#4f3524', cream = '#d8c3a0', b = new Boxes(), swim = !!o.swim;
  b.box(0, 0.16, 0, 0.34, 0.3, 0.78, brown, { top: '#7a5639' }); b.box(0, 0.12, 0.08, 0.26, 0.08, 0.5, cream); b.box(0, 0.2, -0.36, 0.28, 0.24, 0.2, brown);   // the long body and pale belly
  if (o.tag !== false) { b.box(0, 0.46, -0.05, 0.12, 0.06, 0.16, '#3a3e42'); }
  const hb = new Boxes(); hb.box(0, -0.12, 0, 0.3, 0.24, 0.3, brown); hb.box(0, -0.15, 0.17, 0.2, 0.14, 0.12, cream); hb.box(0, -0.06, 0.24, 0.1, 0.06, 0.04, '#1a1210');   // head, muzzle, nose
  for (const s of [-1, 1]) { hb.box(s * 0.13, 0.1, -0.04, 0.07, 0.07, 0.05, dark); for (const k of [0, 1]) hb.box(s * 0.13, -0.13 + k * 0.03, 0.22, 0.16, 0.01, 0.01, '#f2ede4', { ry: s * 0.25 }); }
  eyes(hb, 0.09, -0.02, 0.15, 0.055);
  const head = part(body, hb, 0, 0.42, 0.45); const tb = new Boxes(); tb.box(0, -0.08, -0.2, 0.18, 0.14, 0.4, brown); tb.box(0, -0.09, -0.5, 0.11, 0.1, 0.3, dark); const tail = part(body, tb, 0, 0.22, -0.4);
  const legs = legs4(body, b, [-0.12, 0.12], [0.24, -0.24], 0.12, 0.1, 0.12, dark, dark);
  part(body, b); if (swim) { body.position.y = -0.18; legs.forEach((l) => (l.visible = false)); }
  const light = o.tag !== false ? new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.05), new THREE.MeshBasicMaterial({ color: new THREE.Color('#eafff4').multiplyScalar(3) })) : null; if (light) { light.position.set(0, 0.51, -0.05); body.add(light); }
  return { kind: 'otter', head, tail, legs, swims: swim, tailSway: 0.25, tick: (t, dt, r) => { if (light) light.visible = Math.sin(t * 3.2) > 0.2; if (r.swimming) r.body.position.y = -0.2 + Math.sin(t * 2) * 0.02; },
    act: async (r) => { voice('otter'); await anim(0.9, (k) => { r.body.rotation.z = ease(k) * Math.PI * 2; }); r.body.rotation.z = 0; } }; }); }
// swim, dive and catch a fish (for Ripple)
export function otterTricks(r) { r.swim = (on = true) => { r.swimming = on; r.legs.forEach((l) => (l.visible = !on)); };
  r.dive = () => anim(1.4, (k) => { r.body.position.y = -0.2 - Math.sin(k * Math.PI) * 0.6; r.body.rotation.x = Math.sin(k * Math.PI * 2) * 0.6; r.visible = k < 0.2 || k > 0.85; });
  r.catchFish = async () => { await r.dive(); const f = trout(r.head, [0, -0.15, 0.2], { turn: Math.PI / 2, scale: 0.7 }); f.position.set(0, -0.16, 0.25); voice('rise'); return f; };
  r.withCubs = () => { const cubs = [otter(r.parent, [r.position.x - 0.8, r.position.y, r.position.z - 0.9], { scale: 0.55, tag: false, swim: r.swimming, turn: r.rotation.y }), otter(r.parent, [r.position.x + 0.7, r.position.y, r.position.z - 1.1], { scale: 0.5, tag: false, swim: r.swimming, turn: r.rotation.y })]; r.cubs = cubs; return cubs; };
  return r; }

// ---- the mink: half the size of an otter, dark, with a pointed face and a white chin -----------------------------------------------------------
export function mink(parent, pos, o = {}) { return creature(parent, pos, o, (body) => { const fur = '#2c211c', b = new Boxes();
  b.box(0, 0.09, 0, 0.16, 0.15, 0.4, fur, { top: '#3a2c24' }); const hb = new Boxes(); hb.box(0, -0.06, 0, 0.14, 0.12, 0.14, fur); hb.box(0, -0.07, 0.1, 0.08, 0.07, 0.1, fur); hb.box(0, -0.1, 0.1, 0.07, 0.03, 0.1, '#f2efe8'); hb.box(0, -0.05, 0.155, 0.04, 0.03, 0.02, '#0a0806');
  for (const s of [-1, 1]) hb.box(s * 0.06, 0.05, -0.02, 0.04, 0.04, 0.03, fur); eyes(hb, 0.045, -0.015, 0.07, 0.03);
  const head = part(body, hb, 0, 0.22, 0.22); const tb = new Boxes(); tb.box(0, -0.05, -0.12, 0.08, 0.08, 0.26, '#211813'); const tail = part(body, tb, 0, 0.14, -0.2);
  const legs = legs4(body, b, [-0.055, 0.055], [0.12, -0.12], 0.06, 0.05, 0.06, '#1e1612'); part(body, b);
  return { kind: 'mink', head, tail, legs, act: (r) => { voice('patter'); return anim(0.8, (k) => { r.body.rotation.x = -Math.sin(k * Math.PI) * 0.7; r.body.position.y = Math.sin(k * Math.PI) * 0.08; }); } }; }); }

// ---- the kingfisher: bright blue above, orange below, a long dark bill ----------------------------------------------------------------------
export function kingfisher(parent, pos, o = {}) { return creature(parent, pos, o, (body) => { const blue = '#2770c8', bright = '#43b2e6', orange = '#e8742a', b = new Boxes();
  b.box(0, 0, 0, 0.09, 0.1, 0.12, orange); b.box(0, 0.05, -0.01, 0.1, 0.06, 0.13, blue); b.box(0, 0.08, -0.05, 0.04, 0.02, 0.1, bright); b.box(0, 0.02, -0.11, 0.05, 0.03, 0.08, blue, { rx: -0.3 });
  for (const s of [-1, 1]) b.box(s * 0.02, -0.03, 0.01, 0.015, 0.03, 0.015, '#d24a3a');
  const hb = new Boxes(); hb.box(0, 0, 0, 0.08, 0.07, 0.08, blue); hb.box(0, -0.02, 0.01, 0.082, 0.025, 0.06, orange); hb.box(0, -0.035, 0.03, 0.06, 0.018, 0.03, '#f6f2ea'); hb.box(0, 0.0, 0.09, 0.02, 0.02, 0.11, '#1a1a1e');
  eyes(hb, 0.042, 0.01, 0.02, 0.018, true); const head = part(body, hb, 0, 0.1, 0.05); part(body, b);
  return { kind: 'kingfisher', head, tailSway: 0, act: (r) => { voice('kingfisher'); return anim(0.7, (k) => { r.body.position.y = Math.sin(k * Math.PI * 3) * 0.02; r.head.rotation.x = -Math.sin(k * Math.PI) * 0.4; }); },
    tick: (t, dt, r) => { if (!r.flying) r.body.rotation.x = Math.sin(t * 0.9) * 0.03; } }; }); }

// ---- the heron: Old Grey -------------------------------------------------------------------------------------------------------------------
export function heron(parent, pos, o = {}) { return creature(parent, pos, o, (body) => { const grey = '#98a1a8', dk = '#4f555c', wh = '#eceeee', b = new Boxes();
  b.box(0, 0.62, 0, 0.3, 0.32, 0.5, grey, { top: '#a8b0b6' }); b.box(0, 0.6, -0.32, 0.24, 0.16, 0.26, dk, { rx: 0.3 }); b.box(0, 0.74, 0.18, 0.26, 0.2, 0.16, wh);
  const legs = []; for (const s of [-1, 1]) { const lb = new Boxes(); lb.box(0, -0.62, 0, 0.04, 0.62, 0.04, '#7a6a5c'); lb.box(0, -0.62, 0.06, 0.06, 0.02, 0.2, '#7a6a5c'); legs.push(part(body, lb, s * 0.07, 0.64, 0)); }
  const nb = new Boxes(); nb.box(0, 0, 0, 0.1, 0.3, 0.1, wh); nb.box(0, 0.26, 0.08, 0.09, 0.14, 0.12, wh, { rx: 0.6 }); nb.box(0, 0.03, 0.05, 0.03, 0.22, 0.02, '#2a2a2e');
  const neck = part(body, nb, 0, 0.82, 0.22); const hb = new Boxes(); hb.box(0, 0, 0, 0.11, 0.1, 0.14, wh); hb.box(0, 0.05, -0.02, 0.115, 0.03, 0.12, '#1e1e22'); hb.box(0, 0.06, -0.16, 0.02, 0.02, 0.2, '#1e1e22'); hb.box(0, -0.01, 0.17, 0.04, 0.04, 0.24, '#d0843a');
  eyes(hb, 0.058, 0.02, 0.03, 0.026, true); const head = part(neck, hb, 0, 0.4, 0.14); part(body, b);
  return { kind: 'heron', head, legs, breath: 0.4, tailSway: 0, act: async (r) => { voice('heron'); const f = r.position.clone(), d = new THREE.Vector3(Math.sin(r.rotation.y), 0, Math.cos(r.rotation.y)).multiplyScalar(0.45 * (o.large ? 2.5 : 1));
      await anim(1.3, (k) => { r.position.copy(f).addScaledVector(d, ease(k)); r.legs[0].rotation.x = Math.sin(k * Math.PI) * -0.5; neck.rotation.x = Math.sin(k * Math.PI) * 0.3; }); } }; }); }

// ---- the water vole: Nib, with a round face, small ears hidden in the fur and a short furry tail ------------------------------------------------
export function vole(parent, pos, o = {}) { return creature(parent, pos, o, (body) => { const fur = '#7a5438', b = new Boxes();
  b.box(0, 0.06, 0, 0.17, 0.15, 0.22, fur, { top: '#86603f' }); b.box(0, 0.06, 0.02, 0.14, 0.06, 0.16, '#a98a6c');
  const hb = new Boxes(); hb.box(0, -0.06, 0, 0.15, 0.13, 0.12, fur); hb.box(0, -0.07, 0.06, 0.1, 0.08, 0.04, '#8a6446'); hb.box(0, -0.06, 0.085, 0.03, 0.025, 0.015, '#1a1210');
  for (const s of [-1, 1]) hb.box(s * 0.065, 0.03, -0.02, 0.03, 0.03, 0.02, '#5e4028'); eyes(hb, 0.045, -0.02, 0.066, 0.032);
  const head = part(body, hb, 0, 0.19, 0.13); const tb = new Boxes(); tb.box(0, -0.02, -0.06, 0.04, 0.04, 0.12, '#4e3624'); const tail = part(body, tb, 0, 0.08, -0.1);
  const legs = legs4(body, b, [-0.06, 0.06], [0.07, -0.07], 0.04, 0.035, 0.04, '#4e3624'); part(body, b);
  return { kind: 'vole', head, tail, legs, tailSway: 0.1, act: (r) => { voice('nibble'); return anim(1.1, (k) => { r.body.rotation.x = -Math.sin(Math.min(1, k * 1.6) * Math.PI / 2) * 0.9 * (1 - Math.max(0, (k - 0.75) * 4)); r.head.rotation.x = Math.sin(k * 20) * 0.08; }); } }; }); }
// the brown rat, only for comparing with the vole: a pointed face, large pink ears and a long bare tail
export function rat(parent, pos, o = {}) { return creature(parent, pos, o, (body) => { const fur = '#7c7166', b = new Boxes();
  b.box(0, 0.06, 0, 0.15, 0.13, 0.26, fur, { top: '#887c70' }); const hb = new Boxes(); hb.box(0, -0.05, 0, 0.11, 0.1, 0.12, fur); hb.box(0, -0.06, 0.1, 0.06, 0.06, 0.1, fur); hb.box(0, -0.05, 0.155, 0.03, 0.025, 0.02, '#c98a8a');
  for (const s of [-1, 1]) { hb.box(s * 0.065, 0.06, -0.01, 0.06, 0.07, 0.02, '#e2a2a2'); } eyes(hb, 0.045, -0.01, 0.06, 0.026);
  const head = part(body, hb, 0, 0.16, 0.16); const tb = new Boxes(); tb.box(0, -0.02, -0.17, 0.025, 0.025, 0.34, '#d89a96'); const tail = part(body, tb, 0, 0.07, -0.13);
  const legs = legs4(body, b, [-0.05, 0.05], [0.08, -0.08], 0.04, 0.03, 0.04, '#d89a96'); part(body, b); return { kind: 'rat', head, tail, legs }; }); }

// ---- fish -----------------------------------------------------------------------------------------------------------------------------------
export function pike(parent, pos, o = {}) { return creature(parent, pos, o, (body) => { const g = '#4f6a3e', b = new Boxes(); b.box(0, 0, 0, 0.14, 0.18, 1.0, g, { top: '#3f5a32' }); b.box(0, -0.03, 0, 0.12, 0.06, 0.9, '#c8c8a8');
  for (let i = 0; i < 10; i++) b.box(0.071 * (i % 2 ? 1 : -1), 0.02 + (hash(i, 1) - 0.5) * 0.1, -0.4 + i * 0.08, 0.005, 0.04, 0.05, '#c9cf9a'); b.box(0, 0.1, -0.3, 0.03, 0.12, 0.14, g); b.box(0, -0.12, -0.32, 0.03, 0.1, 0.12, g); b.box(0, 0, -0.56, 0.03, 0.22, 0.12, g);
  b.box(0, -0.02, 0.56, 0.1, 0.08, 0.16, g); eyes(b, 0.072, 0.04, 0.42, 0.04, true); part(body, b); return { kind: 'pike', breath: 0 }; }); }
export function trout(parent, pos, o = {}) { return creature(parent, pos, o, (body) => { const b = new Boxes(); b.box(0, 0, 0, 0.07, 0.1, 0.34, '#8a6c46', { top: '#6e5636' }); b.box(0, -0.03, 0, 0.06, 0.04, 0.3, '#e6d2b0');
  for (let i = 0; i < 6; i++) b.box(0.036 * (i % 2 ? 1 : -1), 0.01 + (hash(i, 3) - 0.5) * 0.05, -0.1 + i * 0.04, 0.004, 0.022, 0.022, i % 3 ? '#3a2a1e' : '#c8442e');
  b.box(0, 0.06, -0.02, 0.015, 0.05, 0.08, '#7a5c3c'); const tb = new Boxes(); tb.box(0, -0.06, -0.06, 0.015, 0.12, 0.08, '#7a5c3c'); const tail = part(body, tb, 0, 0, -0.17); eyes(b, 0.036, 0.02, 0.12, 0.02, true); part(body, b);
  return { kind: 'trout', tail, tailRate: 6, tailSway: 0.35, breath: 0 }; }); }
export function stickleback(parent, pos, o = {}) { return creature(parent, pos, o, (body) => { const b = new Boxes(); b.box(0, 0, 0, 0.025, 0.04, 0.1, '#6a7a5a'); b.box(0, -0.015, 0.01, 0.022, 0.015, 0.06, '#d86a4a'); for (const z of [0.01, -0.02]) b.box(0, 0.03, z, 0.004, 0.03, 0.004, '#4a5a3a'); part(body, b); return { kind: 'stickleback', breath: 0 }; }); }
// a shoal of trout that circles slowly round a place; under: true for the underwater cameras (the fish are larger and nearer)
export function troutShoal(parent, n = 10, at = [0, -0.5, 0], o = {}) { const g = new THREE.Group(); g.position.set(...at); parent.add(g); const fish = [];
  for (let i = 0; i < n; i++) { const f = trout(g, [0, 0, 0], { scale: (o.under ? 1.6 : 1.2) * (0.85 + hash(i, 1) * 0.35), large: o.large }); f.userData.p = [hash(i, 2) * 6.28, (o.under ? 1.2 : 1) + hash(i, 3) * (o.under ? 2.2 : 1.6), (hash(i, 4) - 0.5) * (o.under ? 0.9 : 0.3), 0.25 + hash(i, 5) * 0.2]; fish.push(f); }
  const sh = new THREE.Group(); sh.userData.animal = true; sh.userData.kind = 'trout'; sh.userData.tick = (t) => { for (const f of fish) { const [a0, r, y, sp] = f.userData.p, a = a0 + t * sp; f.position.set(Math.cos(a) * r * 1.3, y + Math.sin(t * 1.3 + a0) * 0.05, Math.sin(a) * r); f.rotation.y = -a + Math.PI; } };
  g.add(sh); LIVING.add(sh); g.fish = fish; g.act = async () => { voice('rise'); for (const f of fish) f.userData.p[3] *= 3; await anim(0.8, () => {}); for (const f of fish) f.userData.p[3] /= 3; }; g.look = () => {}; g.userData.animal = true; g.userData.kind = 'trout'; return g; }

// ---- birds of the water and the wood --------------------------------------------------------------------------------------------------------
export function owl(parent, pos, o = {}) { return creature(parent, pos, o, (body) => { const fur = '#8a5a36', b = new Boxes(); b.box(0, 0, 0, 0.3, 0.36, 0.26, fur, { top: '#7a4e30' }); for (let i = 0; i < 6; i++) b.box(0, 0.05 + i * 0.05, 0.131, 0.18, 0.012, 0.005, '#c9a27a');
  b.box(0, -0.04, 0.06, 0.05, 0.05, 0.05, '#6a5a4a'); const hb = new Boxes(); hb.box(0, 0, 0, 0.28, 0.24, 0.24, fur); hb.box(0, 0.0, 0.12, 0.24, 0.18, 0.02, '#c9a27a'); hb.box(0, -0.02, 0.135, 0.04, 0.06, 0.03, '#4a3a2a');
  for (const s of [-1, 1]) { hb.box(s * 0.06, 0.04, 0.131, 0.08, 0.08, 0.01, '#e2c8a4'); hb.box(s * 0.06, 0.04, 0.138, 0.055, 0.055, 0.01, '#120c08'); hb.box(s * 0.05, 0.055, 0.143, 0.018, 0.018, 0.005, '#ffffff'); }
  const head = part(body, hb, 0, 0.38, 0.0); part(body, b);
  return { kind: 'owl', head, breath: 0.6, act: async (r) => { voice('owl'); head.userData.spin = true; await anim(1.6, (k) => { r.head.rotation.y = Math.sin(ease(k) * Math.PI) * 2.6; }); r.head.rotation.y = 0; head.userData.spin = false; } }; }); }
export function coot(parent, pos, o = {}) { return creature(parent, pos, o, (body) => { const b = new Boxes(); b.box(0, 0.08, 0, 0.18, 0.16, 0.26, '#26262a', { top: '#2e2e34' }); const hb = new Boxes(); hb.box(0, 0, 0, 0.1, 0.1, 0.1, '#26262a'); hb.box(0, 0.01, 0.07, 0.04, 0.07, 0.06, '#f4f4f0'); eyes(hb, 0.051, 0.02, 0.02, 0.022, true);
  const head = part(body, hb, 0, 0.24, 0.12); const legs = []; for (const s of [-1, 1]) { const lb = new Boxes(); lb.box(0, -0.12, 0, 0.025, 0.12, 0.025, '#6a8a5a'); lb.box(0, -0.12, 0.03, 0.08, 0.01, 0.08, '#6a8a5a'); legs.push(part(body, lb, s * 0.05, 0.12, 0)); } part(body, b);
  return { kind: 'coot', head, legs, act: (r) => { voice('coot'); return anim(0.7, (k) => { r.head.rotation.x = Math.sin(k * Math.PI * 4) * 0.4; }); } }; }); }
export function duck(parent, pos, o = {}) { return creature(parent, pos, o, (body) => { const b = new Boxes(), brown = o.drake ? '#9a9890' : '#8a6a4a'; b.box(0, 0.06, 0, 0.2, 0.14, 0.32, brown, { top: o.drake ? '#a8a69e' : '#7a5a3c' }); b.box(0, 0.12, -0.16, 0.12, 0.08, 0.08, o.drake ? '#2a2a2a' : '#6a4a30');
  b.box(0, 0.11, 0.02, 0.205, 0.04, 0.12, '#3f5fa8'); const hb = new Boxes(); hb.box(0, 0, 0, 0.1, 0.11, 0.12, o.drake ? '#2a6a4a' : '#7a5a3c'); hb.box(0, -0.02, 0.1, 0.06, 0.03, 0.1, '#d0782e'); eyes(hb, 0.051, 0.02, 0.02, 0.02, true);
  const head = part(body, hb, 0, 0.24, 0.13); const tail = part(body, new Boxes().box(0, 0, -0.04, 0.08, 0.05, 0.08, brown), 0, 0.14, -0.17); part(body, b);
  return { kind: 'duck', head, tail, swims: true, act: (r) => { voice('quack'); return anim(1.1, (k) => { r.body.rotation.x = Math.sin(Math.min(1, k * 1.5) * Math.PI) * 1.2; }); } }; }); }
export function swan(parent, pos, o = {}) { return creature(parent, pos, o, (body) => { const w = '#f6f6f4', b = new Boxes(); b.box(0, 0.1, 0, 0.42, 0.3, 0.8, w, { top: '#ffffff' }); b.box(0, 0.32, -0.25, 0.36, 0.14, 0.34, '#eeeeec');
  const nb = new Boxes(); nb.box(0, 0, 0, 0.1, 0.5, 0.1, w, { rx: -0.15 }); nb.box(0, 0.45, 0.06, 0.1, 0.08, 0.12, w); const neck = part(body, nb, 0, 0.3, 0.3);
  const hb = new Boxes(); hb.box(0, 0, 0, 0.11, 0.1, 0.14, w); hb.box(0, -0.01, 0.12, 0.06, 0.05, 0.12, '#e0702a'); hb.box(0, 0.01, 0.08, 0.05, 0.06, 0.04, '#1a1a1a'); eyes(hb, 0.056, 0.02, 0.03, 0.02, true); const head = part(neck, hb, 0, 0.55, 0.08); part(body, b);
  return { kind: 'swan', head, swims: true, act: (r) => { voice('swan'); return anim(1.2, (k) => { r.body.scale.y = 1 + Math.sin(k * Math.PI) * 0.25; }); } }; }); }
export function frog(parent, pos, o = {}) { return creature(parent, pos, o, (body) => { const g = '#4f8a3a', b = new Boxes(); b.box(0, 0, 0, 0.16, 0.08, 0.18, g, { top: '#5a9844' }); b.box(0, 0.03, 0.08, 0.14, 0.06, 0.08, g); for (let i = 0; i < 4; i++) b.box((hash(i, 1) - 0.5) * 0.12, 0.081, (hash(i, 2) - 0.5) * 0.14, 0.03, 0.005, 0.03, '#2f5a24');
  for (const s of [-1, 1]) { b.box(s * 0.05, 0.09, 0.08, 0.05, 0.05, 0.05, g); b.box(s * 0.05, 0.1, 0.1, 0.03, 0.03, 0.015, '#120e08'); b.box(s * 0.055, 0.115, 0.108, 0.01, 0.01, 0.005, '#ffffff'); b.box(s * 0.1, 0, -0.05, 0.06, 0.04, 0.12, g); b.box(s * 0.07, 0, 0.09, 0.03, 0.04, 0.06, g); }
  b.box(0, -0.005, 0.02, 0.12, 0.02, 0.12, '#d8d4a8'); part(body, b);
  return { kind: 'frog', breath: 2, act: async (r) => { voice('frog'); const f = r.position.clone(), d = new THREE.Vector3(Math.sin(r.rotation.y), 0, Math.cos(r.rotation.y)).multiplyScalar(0.8 * (o.large ? 2.5 : 1));
      await anim(0.55, (k) => { r.position.copy(f).addScaledVector(d, k); r.position.y = f.y + Math.sin(k * Math.PI) * 0.35; }); if (waterAt(r.position.x, r.position.z) > 0) { voice('plop'); if (r.onRing) r.onRing(r.position.x, r.position.z, 0.7); }
      await anim(0.4, () => {}); await anim(0.6, (k) => { r.position.copy(f).addScaledVector(d, 1 - k); r.position.y = f.y + Math.sin(k * Math.PI) * 0.3; }); } }; }); }
export function dragonfly(parent, pos, o = {}) { return creature(parent, pos, o, (body) => { const b = new Boxes(); b.box(0, 0, 0, 0.03, 0.03, 0.3, '#2f6fd0', { top: '#3f86e6' }); b.box(0, 0, 0.17, 0.05, 0.045, 0.05, '#2a4a7a'); for (const s of [-1, 1]) for (const z of [0.07, 0.11]) b.box(s * 0.11, 0.02, z, 0.2, 0.005, 0.045, '#dfeaf2');
  part(body, b); const c = new THREE.Vector3(...pos); return { kind: 'dragonfly', breath: 0, tick: (t, dt, r) => { if (r.busy) return; const a = t * 0.8 + c.x; r.position.set(c.x + Math.sin(a) * 1.4 + Math.sin(t * 3.1) * 0.15, c.y + Math.sin(t * 2.2) * 0.12, c.z + Math.cos(a * 1.3) * 1.0); r.rotation.y = a + Math.PI / 2; },
    act: async (r) => { voice('buzz'); const f = r.position.clone(); await anim(0.6, (k) => { r.position.set(f.x + k * 2.5, f.y + Math.sin(k * Math.PI) * 0.8, f.z + k * 1.5); }); } }; }); }

// ---- animals of the land ------------------------------------------------------------------------------------------------------------------
export function deer(parent, pos, o = {}) { return creature(parent, pos, o, (body) => { const fur = '#a2643c', b = new Boxes(); b.box(0, 0.62, 0, 0.32, 0.36, 0.9, fur, { top: '#ad6e44' }); b.box(0, 0.66, -0.44, 0.26, 0.26, 0.04, '#f4eee4'); b.box(0, 0.6, 0.05, 0.26, 0.06, 0.6, '#c99a74');
  const legs = legs4(body, b, [-0.1, 0.1], [0.3, -0.3], 0.66, 0.08, 0.66, '#8a5434', '#2a2220');
  const nb = new Boxes(); nb.box(0, 0, 0, 0.16, 0.38, 0.16, fur, { rx: -0.35 }); const neck = part(body, nb, 0, 0.82, 0.38);
  const hb = new Boxes(); hb.box(0, 0, 0, 0.18, 0.18, 0.22, fur); hb.box(0, -0.03, 0.16, 0.12, 0.1, 0.14, '#9a5c36'); hb.box(0, -0.02, 0.235, 0.08, 0.06, 0.02, '#141010'); hb.box(0, -0.07, 0.2, 0.11, 0.03, 0.1, '#f2ece2'); eyes(hb, 0.092, 0.03, 0.06, 0.04, true);
  if (o.buck) for (const s of [-1, 1]) { hb.box(s * 0.05, 0.15, 0.0, 0.03, 0.2, 0.03, '#6a5a48'); hb.box(s * 0.05, 0.22, 0.04, 0.025, 0.025, 0.08, '#6a5a48'); }
  const ears = []; const head = part(neck, hb, 0, 0.36, 0.1); for (const s of [-1, 1]) { const eb = new Boxes(); eb.box(0, 0, 0, 0.12, 0.08, 0.03, fur); eb.box(0, 0.005, 0.012, 0.09, 0.06, 0.01, '#e8d6c4'); const e = part(head, eb, s * 0.13, 0.08, -0.04); e.userData.side = s; ears.push(e); }
  part(body, b); return { kind: 'deer', head, legs, ears, act: async (r) => { voice('deer'); await anim(1.2, (k) => { neck.rotation.x = -Math.sin(k * Math.PI) * 0.4; ears[0].rotation.z = Math.sin(k * Math.PI * 4) * 0.5; }); } }; }); }
export function hare(parent, pos, o = {}) { return creature(parent, pos, o, (body) => { const fur = '#8f6c4c', b = new Boxes(); b.box(0, 0.12, -0.02, 0.2, 0.22, 0.32, fur, { top: '#9a7654' }); b.box(0, 0.06, -0.12, 0.22, 0.14, 0.16, fur); b.box(0, 0.2, -0.2, 0.08, 0.08, 0.06, '#f4f0e8');
  const hb = new Boxes(); hb.box(0, 0, 0, 0.14, 0.14, 0.16, fur); hb.box(0, -0.03, 0.09, 0.06, 0.04, 0.02, '#d0b49a'); eyes(hb, 0.071, 0.03, 0.02, 0.035, true); const head = part(body, hb, 0, 0.3, 0.12);
  const ears = []; for (const s of [-1, 1]) { const eb = new Boxes(); eb.box(0, 0, 0, 0.04, 0.26, 0.06, fur); eb.box(0, 0.22, 0, 0.042, 0.05, 0.062, '#1a1410'); const e = part(head, eb, s * 0.04, 0.07, -0.03); e.rotation.x = -0.25; e.userData.side = s; ears.push(e); }
  part(body, b); return { kind: 'hare', head, ears, act: async (r) => { voice('hop'); const f = r.position.clone(), d = new THREE.Vector3(Math.sin(r.rotation.y), 0, Math.cos(r.rotation.y)).multiplyScalar(0.7 * (o.large ? 2.5 : 1)); await anim(0.5, (k) => { r.position.copy(f).addScaledVector(d, k); r.position.y = f.y + Math.sin(k * Math.PI) * 0.3; }); await anim(0.5, (k) => { r.position.copy(f).addScaledVector(d, 1 - k); r.position.y = f.y + Math.sin(k * Math.PI) * 0.3; }); } }; }); }
export function fox(parent, pos, o = {}) { return creature(parent, pos, o, (body) => { const fur = '#c4602c', b = new Boxes(); b.box(0, 0.3, 0, 0.24, 0.24, 0.6, fur, { top: '#cc6a34' }); b.box(0, 0.28, 0.16, 0.2, 0.12, 0.3, '#f2ece2');
  const legs = legs4(body, b, [-0.08, 0.08], [0.2, -0.2], 0.32, 0.07, 0.3, '#2a1e18'); const hb = new Boxes(); hb.box(0, 0, 0, 0.2, 0.18, 0.18, fur); hb.box(0, -0.04, 0.14, 0.1, 0.08, 0.14, fur); hb.box(0, -0.07, 0.14, 0.1, 0.03, 0.12, '#f2ece2'); hb.box(0, -0.02, 0.215, 0.04, 0.035, 0.02, '#120c0a');
  eyes(hb, 0.06, 0.03, 0.09, 0.035); const ears = []; const head = part(body, hb, 0, 0.48, 0.32); for (const s of [-1, 1]) { const eb = new Boxes(); eb.box(0, 0, 0, 0.07, 0.1, 0.03, fur); eb.box(0, 0.06, 0, 0.072, 0.04, 0.032, '#1a120e'); const e = part(head, eb, s * 0.07, 0.09, -0.02); e.userData.side = s; ears.push(e); }
  const tb = new Boxes(); tb.box(0, 0, -0.2, 0.13, 0.13, 0.42, fur); tb.box(0, 0, -0.44, 0.1, 0.1, 0.1, '#f4f0e8'); const tail = part(body, tb, 0, 0.36, -0.3); tail.rotation.x = 0.5;
  part(body, b); return { kind: 'fox', head, tail, legs, ears, act: (r) => { voice('fox'); return anim(1.0, (k) => { r.head.rotation.z = Math.sin(k * Math.PI) * 0.4; }); } }; }); }
export function badger(parent, pos, o = {}) { return creature(parent, pos, o, (body) => { const b = new Boxes(); b.box(0, 0.12, 0, 0.36, 0.26, 0.6, '#8a8a88', { top: '#9a9a96' }); b.box(0, 0.08, 0.04, 0.3, 0.08, 0.5, '#2a2a2a');
  const legs = legs4(body, b, [-0.12, 0.12], [0.2, -0.2], 0.1, 0.09, 0.1, '#1e1e1e'); const hb = new Boxes(); hb.box(0, 0, 0, 0.22, 0.18, 0.24, '#f2f2ee'); for (const s of [-1, 1]) hb.box(s * 0.06, 0.005, 0.01, 0.06, 0.182, 0.25, '#1a1a1a'); hb.box(0, -0.03, 0.15, 0.08, 0.06, 0.06, '#f2f2ee'); hb.box(0, -0.02, 0.185, 0.04, 0.03, 0.01, '#0a0a0a');
  eyes(hb, 0.06, 0.035, 0.125, 0.032); const head = part(body, hb, 0, 0.3, 0.34); part(body, b); return { kind: 'badger', head, legs, act: (r) => { voice('sniff'); return anim(0.9, (k) => { r.head.rotation.x = Math.sin(k * Math.PI * 3) * 0.2; }); } }; }); }
export function seal(parent, pos, o = {}) { return creature(parent, pos, o, (body) => { const g = '#8d9297', b = new Boxes(); b.box(0, 0.12, 0, 0.5, 0.36, 1.2, g, { top: '#9aa0a6' }); b.box(0, 0.1, -0.68, 0.36, 0.22, 0.24, g); for (let i = 0; i < 9; i++) b.box((hash(i, 1) - 0.5) * 0.4, 0.485, (hash(i, 2) - 0.5) * 1, 0.06, 0.005, 0.06, '#5a6066');
  for (const s of [-1, 1]) b.box(s * 0.14, 0.04, -0.86, 0.14, 0.05, 0.2, '#6a7076', { ry: s * 0.4 });
  const hb = new Boxes(); hb.box(0, 0, 0, 0.32, 0.28, 0.3, g); hb.box(0, -0.05, 0.18, 0.2, 0.15, 0.1, '#a0a6ac'); hb.box(0, -0.02, 0.235, 0.07, 0.05, 0.02, '#141414'); for (const s of [-1, 1]) for (const k of [0, 1]) hb.box(s * 0.1, -0.08 + k * 0.025, 0.23, 0.14, 0.008, 0.008, '#e8e8e4', { ry: s * 0.3 });
  eyes(hb, 0.1, 0.04, 0.155, 0.055); const head = part(body, hb, 0, 0.42, 0.6); const fb = new Boxes(); fb.box(0, -0.04, 0.12, 0.08, 0.06, 0.28, '#6a7076'); const flip = part(body, fb, 0.26, 0.16, 0.25);
  part(body, b); return { kind: 'seal', head, breath: 2, act: async (r) => { voice('seal'); await anim(1.2, (k) => { flip.rotation.z = -Math.sin(k * Math.PI) * 1.2; }); } }; }); }

// ---- the reserve's animals in their places ----------------------------------------------------------------------------------------------
// quiet: the story's present. Fish, the heron, the kingfisher and the otter only on the upper river; Kingfisher Pool has no rings and no birds,
// except the coot that walks on the carpet of weed. full: the closing, with life everywhere and Ripple's two cubs at the pool.
export function populate(parent, o = {}) { const L = o.large, A = {}, g = new THREE.Group(); g.name = 'animals'; parent.add(g); const gy = (x, z) => groundY(x, z);
  const at = (x, z, y) => [x, y ?? gy(x, z), z];
  A.ripple = otterTricks(otter(g, at(3.6, -36.2, 0), { turn: Math.PI, large: L, swim: true })); A.ripple.swim(true);
  A.flash = kingfisher(g, [6.8, 1.75, -44.3], { turn: -1.4, large: L }); A.oldGrey = heron(g, at(0.4, -41.5, 0), { turn: 0.8, large: L }); A.oldGrey.position.y = -0.18;
  A.troutRiffle = troutShoal(g, 9, [3.2, -0.28, -43], { large: L });
  A.dart = mink(g, at(-5.4, -24.4), { turn: 2.4, large: L }); A.nib = vole(g, [-9.2, 0.65, 40.1], { turn: 0.4, large: L });
  A.hoot = owl(g, [37.6, 5.4, -42.6], { turn: -1.2, large: L }); A.badger = badger(g, at(33.5, -28), { turn: -2.2, large: L });
  A.deer = [deer(g, at(-58, -40), { turn: 0.6, large: L, buck: true }), deer(g, at(-53.5, -34.5), { turn: -0.4, large: L })]; A.hares = [hare(g, at(-48.5, -47), { turn: 1.8, large: L }), hare(g, at(-66, -28), { turn: -2.4, large: L })];
  A.fox = fox(g, at(-72, -6), { turn: 1.2, large: L }); A.seal = seal(g, [10.5, 0.42, 68.5], { turn: -0.6, large: L });
  A.swans = [swan(g, [21, 0, 63], { turn: -2, large: L }), swan(g, [24.5, 0, 65.5], { turn: -2.3, large: L })];
  A.ducks = [duck(g, [-47, 0, 4.2], { turn: 1.4, large: L, drake: true }), duck(g, [-45.5, 0, 3.4], { turn: 1.6, large: L })];
  A.frogs = [frog(g, [-30.8, 0.06, 4.6], { turn: 2.6, large: L })]; A.dragonflies = [dragonfly(g, [-24, 1.2, 6.5], { large: L }), dragonfly(g, [-36, 1.0, 3.6], { large: L })];
  if (o.life === 'full') {
    A.ripple.position.set(-6, 0, 16); A.ripple.rotation.y = 0.6; A.ripple.withCubs(); A.oldGrey.position.set(-13.4, -0.12, 25); A.oldGrey.rotation.y = 1.8;
    A.flash.position.set(16.25, 2.62, -10.8); A.flash.rotation.y = -1.6; A.troutPool = troutShoal(g, 12, [4, -0.35, 18], { large: L });
    A.ducks.push(duck(g, [6, 0, 22], { turn: -2, large: L, drake: true }), duck(g, [7.4, 0, 23], { turn: -2.2, large: L }), duck(g, [9, 0, 21.6], { turn: -1.8, large: L }));
    A.frogs.push(frog(g, [-15.3, 0.06, 13.8], { turn: 1.2, large: L })); A.dragonflies.push(dragonfly(g, [-12, 1.3, 14], { large: L }), dragonfly(g, [-8, 1.1, 22], { large: L }));
    A.troutRiffle2 = A.troutRiffle;
  } else { A.coot = coot(g, [8.6, 0.06, 19.5], { turn: -0.8, large: L }); }
  for (const f of A.frogs) f.onRing = o.ring || null;
  return A; }

// ---- close-up sample pictures: every animal in a row on a little plinth, and the look-alike pairs --------------------------------------------------
function plinth(parent, y, w = 15, d = 4) { const b = new Boxes(); b.box(0, 0, -48, w, y, d, '#6a9a52', { top: '#78a85c' }); const m = b.mesh(MAT()); parent.add(m); return y; }
const post = (parent, x, y, z, h) => { const b = new Boxes(); b.box(x, y, z, 0.16, h, 0.16, '#6e533c'); parent.add(b.mesh(MAT())); return y + h; };
export function lineUp(parent, page = 1) { const g = new THREE.Group(); parent.add(g); const y = plinth(g, 0.6, 9, 3.4), T = Math.PI; g.userData.top = y;
  if (page === 1) { heron(g, [-2.7, y, -47.8], { turn: T + 0.7 }); otter(g, [-1.2, y, -48], { turn: T - 0.6 }); mink(g, [0.0, y, -48], { turn: T + 0.5 }); vole(g, [0.9, y, -48.4], { turn: T - 0.4 });
    kingfisher(g, [2.0, post(g, 2.0, y, -48, 0.7), -48], { turn: T + 0.9 }); frog(g, [2.9, y, -48.5], { turn: T + 0.5 }); }
  else if (page === 2) { owl(g, [-2.9, post(g, -2.9, y, -48.2, 0.8), -48.2], { turn: T - 0.2 }); coot(g, [-1.8, y, -48.2], { turn: T - 0.7 }); duck(g, [-0.8, y, -48.6], { turn: T - 0.5, drake: true }); dragonfly(g, [-0.2, y + 0.9, -48.8], {});
    swan(g, [0.6, y, -48.0], { turn: T + 0.6 }); seal(g, [2.5, y, -47.8], { turn: T - 1.0 }); }
  else { deer(g, [-2.7, y, -47.6], { turn: T + 1.0, buck: true }); deer(g, [-1.0, y, -47.2], { turn: T - 0.5 }); fox(g, [0.6, y, -48], { turn: T + 0.8 }); badger(g, [1.9, y, -48.2], { turn: T - 0.6 }); hare(g, [3.0, y, -48.4], { turn: T + 0.7 }); }
  return g; }
// two animals side by side, for the field guide's look-alikes: otter and mink, vole and rat, trout and pike
export function pair(parent, a, b) { const g = new THREE.Group(); parent.add(g); const M = { otter, mink, vole, rat, trout, pike }, y = plinth(g, a === 'vole' ? 0.1 : 0.3, 4, 3), T = Math.PI, dx = a === 'vole' ? 0.3 : 0.65; g.userData.top = y;
  M[a](g, [-dx, y, -48], { turn: T - 0.75 }); M[b](g, [dx, y, -48], { turn: T + 0.75 }); return g; }
