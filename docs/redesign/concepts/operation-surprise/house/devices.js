// Every machine of the house (DIRECTION.md section 4, "The machines, by name and role"): Nook's lamps and its hub, Peep, Beep, Blink, Frosty,
// Ladle, Munch, the sprinklers' heads (garden.js), Squint, Trolley, Pop, and the small connected things (speakers, the welcome box, the calendar,
// the shopping list, the light switches, the power meter, the music cupboard, the smoke alarm's ear, the toothbrush stand). Each is drawn in wood,
// brass, copper, cream and glass, never grey plastic or black screens, and none is frightening.
// Each device here has: root (its group), sense (the shape Sensor Vision shows, pale cyan), ring (the yellow ring, a billboard), outline (grey,
// for a thing that is not connected), glow (materials that light up under Sensor Vision), anchor (the world point its thread starts from) and card.
import { THREE, M, C, glassMat, glowMat, flat, airMat } from './mats.js';
import { canvasTex } from './parts.js';
import { DEVICES, H, wx, wz, toWorld, PARTY } from './layout.js';
import { bl, ball, cyl, grp, rnd } from './parts.js';
export { canvasTex };

const CYAN = '#9ff2f6', CREAM = '#f4ead2';
// ---- the looks -----------------------------------------------------------------------------------------------------------------------------
// a Nook lamp: a round cream ceiling lamp with one large soft eye that turns to look
export function nookLamp(parent, x, y, z, k = 1) {
  const g = grp(parent, x, y, z), shell = M(CREAM), glowM = new THREE.MeshLambertMaterial({ color: '#f6eedc', emissive: '#ffcf8a', emissiveIntensity: 0.25 });
  cyl(g, 0, 0, 0, 0.03 * k, 0.5 * k, C.brass); const body = ball(g, 0, -0.18 * k, 0, 0.46 * k, shell); body.scale.y = 0.7; const under = ball(g, 0, -0.3 * k, 0, 0.36 * k, glowM, { shadow: false }); under.scale.y = 0.5;
  const eye = grp(g, 0, -0.2 * k, 0); const white = ball(eye, 0, 0, 0.3 * k, 0.2 * k, '#ffffff', { shadow: false, seg: 18 }); white.scale.z = 0.5; const iris = ball(eye, 0, 0, 0.39 * k, 0.12 * k, '#2f8a9a', { shadow: false, seg: 16 }); iris.scale.z = 0.4; const pupil = ball(eye, 0, 0, 0.43 * k, 0.06 * k, '#13202e', { shadow: false, seg: 12 }); pupil.scale.z = 0.4; ball(eye, 0.04 * k, 0.05 * k, 0.45 * k, 0.025 * k, '#ffffff', { shadow: false, seg: 8 });
  const lid = ball(eye, 0, 0, 0.28 * k, 0.215 * k, shell, { shadow: false, seg: 18 }); lid.scale.set(1, 0.02, 0.56); lid.position.y = 0.2 * k;
  const lamp = { root: g, eye, lid, glowM, k, blink: (v) => { lid.scale.y = 0.02 + v * 1.0; lid.position.y = (0.2 - v * 0.2) * k; } };
  return lamp;
}
// Nook's hub: a glass globe the size of a beach ball, the eye inside it, the clue shelf round its middle and the hat's plate under it
function hub(parent, x, y, z) {
  const g = grp(parent, x, y, z), r = 0.8; cyl(g, 0, r * 0.9, 0, 0.045, H.roof - H.f0 - (y - 0.05), C.brass);
  const globe = ball(g, 0, 0, 0, r, glassMat('#e8f6f6', 0.22), { shadow: false, seg: 32 }); globe.renderOrder = 3;
  const core = ball(g, 0, 0, 0, r * 0.55, new THREE.MeshLambertMaterial({ color: '#fff4e0', emissive: '#ffcf8a', emissiveIntensity: 0.55 }), { shadow: false });
  const eye = grp(g, 0, 0, 0); const iris = ball(eye, 0, 0, r * 0.46, r * 0.26, '#2f8a9a', { shadow: false }); iris.scale.z = 0.35; ball(eye, 0, 0, r * 0.54, r * 0.13, '#13202e', { shadow: false }).scale.z = 0.35; ball(eye, r * 0.05, r * 0.07, r * 0.58, r * 0.04, '#ffffff', { shadow: false, seg: 8 });
  // the clue shelf: a brass ring round the globe's middle with a narrow shelf; the cards stand on it (hat.js puts them there)
  const ring = new THREE.Mesh(new THREE.TorusGeometry(r * 1.08, 0.045, 8, 48), M(C.brass)); ring.rotation.x = Math.PI / 2; g.add(ring);
  const shelf = new THREE.Mesh(new THREE.RingGeometry(r * 1.02, r * 1.42, 48), M('#b8894a')); shelf.rotation.x = -Math.PI / 2; shelf.position.y = -0.04; g.add(shelf);
  // the plate under the globe on which the hat stands on the house map
  cyl(g, 0, -r - 0.32, 0, 0.12, 0.3, C.brass); const plate = cyl(g, 0, -r - 0.45, 0, 0.5, 0.06, '#f6f2ea', { r2: 0.62 });
  return { root: g, globe, core, eye, shelf, plate, r, shelfY: y - 0.04 };
}
// a small eyelid camera: a box with a round lens and a lid that blinks
function eyeCam(parent, x, y, z, ry, colour = CREAM, k = 1) { const g = grp(parent, x, y, z, ry); bl(g, 0, -0.18 * k, 0, 0.5 * k, 0.36 * k, 0.34 * k, colour); const lens = cyl(g, 0, 0, 0.17 * k, 0.12 * k, 0.08 * k, '#2f6f7a'); lens.rotation.x = Math.PI / 2; lens.position.set(0, 0, 0.2 * k); ball(g, 0, 0, 0.24 * k, 0.06 * k, '#13202e', { shadow: false, seg: 10 }); const lid = bl(g, 0, 0.04 * k, 0.22 * k, 0.3 * k, 0.04 * k, 0.06 * k, colour, { shadow: false }); return { root: g, lens, lid }; }
function wallBox(parent, x, y, z, ry, w, h, d, colour) { const g = grp(parent, x, y, z, ry); bl(g, 0, -h / 2, 0, w, h, d, colour); return g; }
// Frosty: a tall fridge in cream and copper with a face on its screen
function frosty(parent, x, y, z, ry) { const g = grp(parent, x, y, z, ry); bl(g, 0, 0, 0, 1.7, 3.0, 1.1, '#eef0ea'); const door = grp(g, 0.85, 0, 0.56); bl(door, -0.85, 0.05, 0, 1.68, 2.9, 0.08, '#f4f4ee'); bl(door, -1.55, 1.2, 0.08, 0.1, 0.9, 0.1, C.copper);
  const tex = canvasTex(256, 192, (c) => { c.fillStyle = '#cfeaf2'; c.fillRect(0, 0, 256, 192); c.fillStyle = '#1d3a52'; c.beginPath(); c.arc(84, 80, 16, 0, 7); c.arc(172, 80, 16, 0, 7); c.fill(); c.strokeStyle = '#1d3a52'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.arc(128, 104, 38, 0.25 * Math.PI, 0.75 * Math.PI); c.stroke(); c.lineWidth = 7; c.beginPath(); c.moveTo(60, 50); c.lineTo(102, 44); c.moveTo(154, 44); c.lineTo(196, 50); c.stroke(); });
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.6), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); screen.position.set(-0.85, 2.15, 0.05); door.add(screen); bl(door, -0.85, 1.8, 0.03, 0.92, 0.72, 0.02, C.copper, { shadow: false });
  const drawer = grp(g, 0, 0.1, 0.55); bl(drawer, 0, 0, 0, 1.5, 0.55, 0.1, '#e6eae2'); return { root: g, door, screen, tex, drawer }; }
// Ladle: a robot arm on a brass rail in the ceiling, in copper with wooden joints
function ladle(parent, x, y, z) { const g = grp(parent, x, y, z); bl(g, 0, 0.15, 0, 7.2, 0.12, 0.2, C.brass, { ry: Math.PI / 2 }); const cart = grp(g, 0, 0, 0); bl(cart, 0, -0.2, 0, 0.5, 0.35, 0.5, C.copper);
  const sh = grp(cart, 0, -0.25, 0); bl(sh, 0, -1.0, 0, 0.18, 1.0, 0.18, C.copper); ball(sh, 0, -1.0, 0, 0.16, '#a0703e'); const el = grp(sh, 0, -1.0, 0); el.rotation.x = 0.9; bl(el, 0, -0.85, 0, 0.15, 0.85, 0.15, C.copper);
  const hand = grp(el, 0, -0.85, 0); for (const sd of [-1, 1]) bl(hand, sd * 0.12, -0.3, 0, 0.06, 0.32, 0.12, '#a0703e'); ball(hand, 0, -0.05, 0, 0.1, C.brass);
  // a small face on the cart: two round eyes, so that its salute reads as friendly
  for (const sd of [-1, 1]) ball(cart, sd * 0.12, -0.05, 0.26, 0.05, '#13202e', { shadow: false, seg: 8 });
  return { root: g, cart, shoulder: sh, elbow: el, hand }; }
// Munch: low and round like a beetle, with two eyes
function munch(parent) { const g = grp(parent); const sh = ball(g, 0, 0.28, 0, 0.62, '#3f8a5a'); sh.scale.y = 0.45; bl(g, 0, 0.05, 0, 0.9, 0.12, 1.1, '#2f5a3a'); for (const sd of [-1, 1]) { ball(g, sd * 0.2, 0.36, 0.52, 0.1, '#ffffff', { seg: 10 }); ball(g, sd * 0.2, 0.37, 0.6, 0.05, '#13202e', { seg: 8, shadow: false }); } for (const [x, z] of [[-0.45, -0.35], [0.45, -0.35], [-0.45, 0.35], [0.45, 0.35]]) { const w = cyl(g, x, 0.14, z, 0.14, 0.1, '#2a2a30'); w.rotation.z = Math.PI / 2; } return { root: g }; }
// Trolley: a rolling cupboard of trays with a friendly face
function trolley(parent) { const g = grp(parent); bl(g, 0, 0.3, 0, 1.1, 1.4, 0.9, '#f2ece0'); for (let i = 0; i < 4; i++) bl(g, 0, 0.45 + i * 0.3, 0.46, 0.96, 0.05, 0.02, '#c8a070', { shadow: false }); bl(g, 0, 1.7, 0, 1.2, 0.1, 1.0, C.teal); const head = grp(g, 0, 1.8, 0.1); bl(head, 0, 0, 0, 0.7, 0.45, 0.45, '#f6f2ea'); for (const sd of [-1, 1]) ball(head, sd * 0.15, 0.26, 0.24, 0.07, '#13202e', { seg: 10, shadow: false }); bl(head, 0, 0.1, 0.23, 0.2, 0.04, 0.02, '#9a2a36', { shadow: false });
  for (const [x, z] of [[-0.42, -0.32], [0.42, -0.32], [-0.42, 0.32], [0.42, 0.32]]) ball(g, x, 0.14, z, 0.14, '#2a2a30'); const handle = bl(g, 0, 1.2, -0.5, 0.9, 0.08, 0.08, C.brass); return { root: g, head, handle }; }
// Pop: a small delivery drone from Sky Routes, in the child's fleet colour (orange if there is none)
function pop(parent, colour = '#f08a3a') { const g = grp(parent); bl(g, 0, -0.15, 0, 0.7, 0.3, 0.7, colour); ball(g, 0, -0.05, 0.36, 0.1, '#13202e', { seg: 10, shadow: false }); const rotors = []; for (const [x, z] of [[-0.6, -0.6], [0.6, -0.6], [-0.6, 0.6], [0.6, 0.6]]) { bl(g, x / 2, 0.0, z / 2, 0.08, 0.06, 0.9, '#4a4a52', { ry: Math.atan2(x, z) }); const r = grp(g, x, 0.08, z); bl(r, 0, 0, 0, 0.7, 0.02, 0.1, '#e8e8ee', { shadow: false }); rotors.push(r); } return { root: g, rotors }; }

// ---- the sensing shapes of Sensor Vision (pale cyan, never yellow) ----------------------------------------------------------------------
const senseMat = () => airMat(CYAN, 0.26), edgeMat = () => flat('#d6fbff', 0.8);
function senseShape(kind, o = {}) { const g = new THREE.Group(), s = o.size || 1;
  if (kind === 'cone') { const c = new THREE.Mesh(new THREE.ConeGeometry(1.6 * s, 3.4 * s, 28, 1, true), senseMat()); c.position.y = -1.7 * s; g.add(c); const rim = new THREE.Mesh(new THREE.TorusGeometry(1.6 * s, 0.03, 6, 40), edgeMat()); rim.rotation.x = Math.PI / 2; rim.position.y = -3.4 * s; g.add(rim); g.userData.aim = o.aim || [0, -1, 0]; }
  else if (kind === 'rings') { for (let i = 0; i < 3; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.6 * s, 0.035, 6, 40), flat('#c8fbff', 0.7)); r.rotation.x = Math.PI / 2; r.userData.ring = i; g.add(r); } }
  else if (kind === 'arcs') { for (let i = 0; i < 3; i++) { const a = new THREE.Mesh(new THREE.TorusGeometry((0.35 + i * 0.25) * s, 0.035, 6, 24, Math.PI * 0.7), flat('#c8fbff', 0.8)); a.rotation.z = Math.PI * 0.15; a.userData.arc = i; g.add(a); } }
  else if (kind === 'beam') { const b = new THREE.Mesh(new THREE.PlaneGeometry(1.6 * s, 0.9 * s), senseMat()); b.rotation.x = o.flat ? -Math.PI / 2 : 0; if (!o.flat) b.position.z = 0.45 * s; b.material.side = THREE.DoubleSide; g.add(b); const l = new THREE.Mesh(new THREE.BoxGeometry(1.6 * s, 0.03, 0.03), flat('#d6fbff', 0.9)); if (o.flat) l.position.y = 0.02; g.add(l); }
  else if (kind === 'tick') { const t = new THREE.Group(); for (const [x, y, w, h, r] of [[-0.12, -0.04, 0.26, 0.06, 0.8], [0.12, 0.08, 0.46, 0.06, -0.9]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w * s, h * s, 0.04), flat('#c8fbff', 0.95)); m.position.set(x * s, y * s, 0); m.rotation.z = r; t.add(m); } t.position.y = 0.45 * s; g.add(t); g.userData.billboard = t; }
  else if (kind === 'fan') { const f = new THREE.Mesh(new THREE.CircleGeometry(3 * s, 24, -0.5, 1.0), senseMat()); f.rotation.x = -Math.PI / 2; f.rotation.z = Math.PI / 2; f.position.y = 0.05; f.material.side = THREE.DoubleSide; g.add(f); }
  g.visible = false; return g; }

// The yellow ring that a connected device carries while Sensor Vision is on, and the plain grey outline of a thing that is not connected. Both always face the camera.
function ringOf(r, yellow) { const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.TorusGeometry(r, yellow ? 0.07 : 0.035, 8, 48), flat(yellow ? C.yellow : '#b4b8bc', 1)); if (yellow) m.material.color.multiplyScalar(1.3); g.add(m); if (yellow) { const back = new THREE.Mesh(new THREE.TorusGeometry(r, 0.11, 8, 48), flat('#2a3048', 0.55)); back.position.z = -0.01; g.add(back); } g.visible = false; g.renderOrder = 6; m.renderOrder = 6; return g; }

// ---- every device, built and placed ---------------------------------------------------------------------------------------------------------
export function buildDevices(api, o = {}) {
  const g = grp(api.root), dev = (api.devices = {}), f0 = api.floor0, f1 = api.floor1, P = (id) => DEVICES[id].at, W = (id) => toWorld(P(id)[0], P(id)[1], P(id)[2]);
  const add = (id, root, parts = {}) => { const d = DEVICES[id]; const sense = d.shape ? senseShape(d.shape, { aim: d.aim, flat: d.flat, size: parts.senseSize }) : null; const anchor = new THREE.Vector3(...W(id));
    if (sense) { sense.position.copy(anchor); if (d.shape === 'cone' && d.aim) { const a = new THREE.Vector3(...d.aim).normalize(); sense.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), a); } (parts.senseParent || g).add(sense); if (parts.senseParent) sense.position.copy(parts.senseParent.worldToLocal(anchor.clone())); }
    const ring = ringOf(parts.ringR || 0.75, d.connected !== false), rp = parts.ringParent || g; ring.position.copy(rp === g ? anchor : rp.worldToLocal(anchor.clone())); if (parts.ringOffset) ring.position.add(new THREE.Vector3(...parts.ringOffset)); rp.add(ring);
    const glow = []; if (root) root.traverse((m) => { if (m.isMesh && m.material && m.material.isMeshLambertMaterial && !m.material.transparent) { m.material = m.material.clone(); m.material.userData.em0 = m.material.emissive.clone(); m.material.userData.ei0 = m.material.emissiveIntensity; glow.push(m.material); } });
    dev[id] = { id, ...d, root, sense, ring, glow, anchor, ...parts }; return dev[id]; };
  // Nook's lamps: one in the porch ceiling and one in the middle of every connected room's ceiling
  api.nookLamps = [];
  const porch = nookLamp(f0, wx(25.6), H.f0 + 3.0, wz(8.1), 0.8); api.nookLamps.push(porch); add('porchLamp', porch.root, { lamp: porch });
  api.setLamps = (k) => { for (const L of api.nookLamps) L.glowM.emissiveIntensity = 0.12 + k * 0.6; };
  // the hub hangs in the stairwell
  const hb = hub(f0, ...W('hub')); api.hub = hb;
  // the clue shelf: one small pink card with an eye stands on the shelf round the globe for each clue Nook holds (api.setShelf(n), at most 20)
  { const cardMat = new THREE.MeshLambertMaterial({ color: '#ff9cc6', emissive: '#ff6fae', emissiveIntensity: 0.25 }), eyeMat = flat('#8a2f60'), cards = [];
    for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2 + 0.3, c = grp(hb.root, Math.sin(a) * hb.r * 1.24, -0.02, Math.cos(a) * hb.r * 1.24, a); bl(c, 0, 0, 0, 0.2, 0.26, 0.02, cardMat, { shadow: false }); const e = ball(c, 0, 0.14, 0.015, 0.035, eyeMat, { shadow: false, seg: 8 }); e.scale.z = 0.3; c.visible = false; cards.push(c); }
    api.setShelf = (n) => cards.forEach((c, i) => (c.visible = i < n)); } add('hub', hb.root, { ringR: 1.15, senseSize: 1.6 });
  // Peep over the front door, with its eyelid; the doormat and the letterbox are part of the porch (house.js)
  const pe = eyeCam(f0, ...W('peep'), 0, CREAM, 1.1); add('peep', pe.root, { cam: pe, ringR: 0.6 });
  add('doormat', null, { ringR: 0.9 }); add('letterbox', null, { ringR: 0.5 });
  // the gate sensor on its post at the side gate
  const gs = wallBox(api.garden, ...W('gateSensor'), 0, 0.24, 0.3, 0.24, CREAM); ball(gs, 0, -0.1, 0.13, 0.07, '#2f6f7a', { seg: 10 }); add('gateSensor', gs, { ringR: 0.55 });
  // the kitchen: Beep at the bay door, Blink on the wall over the worktop, Frosty against the south wall, Ladle on its ceiling rail
  const be = wallBox(f0, ...W('beep'), 0, 0.6, 0.4, 0.3, C.copper); bl(be, 0, -0.32, 0.16, 0.4, 0.14, 0.02, glowMat('#8fe0f0', 1.1), { shadow: false }); for (const sd of [-1, 1]) ball(be, sd * 0.12, -0.08, 0.16, 0.05, '#13202e', { seg: 8, shadow: false }); add('beep', be, { ringR: 0.55 });
  const bk = eyeCam(f0, ...W('blink'), -Math.PI / 2, CREAM, 0.9); add('blink', bk.root, { cam: bk, ringR: 0.55 });
  const fr = frosty(f0, wx(37.2), H.f0, wz(17.35), Math.PI); add('frosty', fr.root, { fr, ringR: 1.5, ringOffset: [0, 1.6, 0] });
  const la = ladle(f0, wx(37.5), H.f0 + H.h0 - 0.05, wz(13.5)); add('ladle', la.root, { la, ringR: 0.8, ringOffset: [0, -1.4, 0] });
  add('tubeMouth', api.tubeMouth, { ringR: 0.6 });
  const sg = grp(f0, ...W('scanGates')); for (const ds of [0, 1]) { const hoop = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.07, 8, 28), M(C.brass)); hoop.position.set(ds * 1.6, 0, 0); hoop.rotation.y = 0.6; sg.add(hoop); } add('scanGates', sg, { ringR: 0.9 });
  // the garden: Squint on the wall over the patio, Munch on the lawn
  const sq = eyeCam(f0, ...W('squint'), Math.PI * 0.85, CREAM, 1.0); add('squint', sq.root, { cam: sq, ringR: 0.6 });
  const mu = munch(api.garden); mu.root.position.set(...W('munch')); add('munch', mu.root, { mu, ringR: 0.9, senseParent: mu.root }); dev.munch.sense.position.set(0, 0, 0); mu.root.add(dev.munch.ring); dev.munch.ring.position.set(0, 0.6, 0);
  // Trolley and Pop are hidden until a level brings them in
  const tr = trolley(f0); tr.root.position.set(...W('trolley')); tr.root.visible = false; add('trolley', tr.root, { tr, ringR: 1.2 }); tr.root.add(dev.trolley.sense); dev.trolley.sense.position.set(0, 0, 0.5); tr.root.add(dev.trolley.ring); dev.trolley.ring.position.set(0, 1.2, 0);
  const po = pop(api.garden, o.fleet || '#f08a3a'); po.root.position.set(...W('pop')); po.root.visible = false; add('pop', po.root, { po, ringR: 0.9 }); po.root.add(dev.pop.sense); dev.pop.sense.position.set(0, 0, 0); po.root.add(dev.pop.ring); dev.pop.ring.position.set(0, 0, 0);
  // the hall: the welcome speaker with its brass plate and the welcome box with its dial; the hall speaker; the calendar; the light switches; the power meter; the music cupboard
  const ws = grp(f0, ...W('welcome'), Math.PI / 2); const cone = cyl(ws, 0, 0, 0, 0.36, 0.16, '#f4ead2'); cone.rotation.x = Math.PI / 2; const grille = cyl(ws, 0, 0, 0.1, 0.28, 0.04, '#d8c8a8'); grille.rotation.x = Math.PI / 2; bl(ws, 0, -0.6, 0.02, 0.42, 0.12, 0.03, C.brass); add('welcome', ws, { ringR: 0.55 });
  const wb = grp(f0, ...W('welcomeBox'), Math.PI / 2); bl(wb, 0, -0.3, 0.06, 0.8, 0.6, 0.36, '#a0703e'); bl(wb, 0, 0.3, 0.06, 0.84, 0.06, 0.4, '#8a5a34'); const dial = grp(wb, 0, 0, 0.26); cyl(dial, 0, 0, 0, 0.18, 0.04, C.brass).rotation.x = Math.PI / 2; const ptr = bl(dial, 0, 0, 0.04, 0.04, 0.16, 0.02, '#2a3048', { shadow: false }); const lid = grp(wb, 0, 0.36, -0.12); bl(lid, 0, 0, 0.18, 0.84, 0.05, 0.4, '#8a5a34'); add('welcomeBox', wb, { dial, lid, ringR: 0.6 });
  const hs = grp(f0, ...W('hallSpeaker'), -Math.PI / 2); const c2 = cyl(hs, 0, 0, 0, 0.24, 0.12, '#f4ead2'); c2.rotation.x = Math.PI / 2; add('hallSpeaker', hs, { ringR: 0.45 });
  const ca = wallBox(f0, ...W('calendar'), -Math.PI / 2, 0.7, 0.9, 0.05, '#fbf6ea'); for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) bl(ca, -0.26 + j * 0.13, -0.8 + i * 0.16, 0.03, 0.1, 0.1, 0.01, (i === 2 && j === 3) ? '#e0503a' : '#c9d6e0', { shadow: false }); bl(ca, 0, -0.14, 0.03, 0.7, 0.14, 0.01, C.teal, { shadow: false }); add('calendar', ca, { ringR: 0.6 });
  const sl = wallBox(f0, ...W('shoppingList'), Math.PI, 0.6, 0.8, 0.04, '#2f4a4a'); for (let i = 0; i < 4; i++) bl(sl, -0.05, -0.68 + i * 0.16, 0.025, 0.38, 0.03, 0.01, '#e8f0e6', { shadow: false }); add('shoppingList', sl, { ringR: 0.5 });
  const lsw = wallBox(f0, ...W('lightSwitches'), Math.PI / 2, 0.3, 0.42, 0.04, C.brass); for (const y of [-0.12, -0.28]) bl(lsw, 0, y, 0.03, 0.08, 0.1, 0.03, '#f6f2ea', { shadow: false }); add('lightSwitches', lsw, { ringR: 0.4 });
  const pm = wallBox(f0, ...W('powerMeter'), -Math.PI / 2, 0.6, 0.7, 0.16, '#a0703e'); const pmd = cyl(pm, 0, -0.35, 0.09, 0.2, 0.03, '#fbf6ea'); pmd.rotation.x = Math.PI / 2; bl(pm, 0.03, -0.36, 0.11, 0.03, 0.15, 0.01, '#2a3048', { shadow: false }); add('powerMeter', pm, { ringR: 0.55 });
  const mc = grp(f0, ...W('musicCupboard'), Math.PI); bl(mc, 0, 0, 0, 1.6, 1.3, 0.6, '#8a5a34'); for (let i = 0; i < 5; i++) bl(mc, -0.4 + i * 0.2, 0.4, 0.31, 0.08, 0.6, 0.02, '#d8c8a8', { shadow: false }); add('musicCupboard', mc, { ringR: 0.95, ringOffset: [0, 0.7, 0] });
  // the living room: the smoke alarm's ear on the ceiling, and the sofa lamp (rooms.js); the bathroom's toothbrush stand and tap; Juno's bedside light
  const se = grp(f0, ...W('smokeEar')); cyl(se, 0, -0.06, 0, 0.36, 0.08, '#fbfaf6'); const ear = ball(se, 0.0, -0.14, 0, 0.13, '#f3c2a8', { seg: 12 }); ear.scale.set(0.7, 0.4, 1); add('smokeEar', se, { ringR: 0.5 });
  add('sofaLamp', api.things.sofaLamp, { ringR: 0.75, ringOffset: [0, 1.4, 0] });
  const tb = grp(f1, ...W('toothbrush')); bl(tb, 0, 0, 0, 0.3, 0.12, 0.2, '#f4ead2'); for (const [x, c] of [[-0.07, '#e0503a'], [0.07, '#3a8ad0']]) bl(tb, x, 0.1, 0, 0.04, 0.42, 0.04, c); add('toothbrush', tb, { ringR: 0.42, ringOffset: [0, 0.25, 0] });
  const tp = grp(f1, ...W('tap')); cyl(tp, 0, 0, 0, 0.05, 0.3, C.brass); bl(tp, 0, 0.25, 0.1, 0.06, 0.06, 0.24, C.brass); add('tap', tp, { ringR: 0.38, ringOffset: [0, 0.2, 0] });
  add('bedsideLight', api.things.bedsideLight, { ringR: 0.6, ringOffset: [0, 0.9, 0] });
  // things that are not connected: the old cold cabinet, the old record player, the old telephone and the Sun Room's blinds (grey outlines)
  add('cabinet', api.things.cabinet, { ringR: 1.6, ringOffset: [0, 1.3, 0] }); add('recordPlayer', api.things.recordPlayer, { ringR: 1.0, ringOffset: [0, 1.1, 0] }); add('oldPhone', api.things.oldPhone, { ringR: 0.55 }); add('blinds', null, { ringR: 0.5 });

  // the threads: pink dots that run from each connected device that sends to Nook, through the walls, to the hub
  const hubP = new THREE.Vector3(...W('hub')), threads = (api.threads = {});
  const dotTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d'); const gr = x.createRadialGradient(16, 16, 0, 16, 16, 16); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.4, 'rgba(255,140,200,1)'); gr.addColorStop(1, 'rgba(255,111,174,0)'); x.fillStyle = gr; x.fillRect(0, 0, 32, 32); const t = new THREE.CanvasTexture(c); return t; })();
  api.thread = (from, to = hubP, o2 = {}) => { const a = from.clone ? from.clone() : new THREE.Vector3(...from), b = to.clone ? to.clone() : new THREE.Vector3(...to), mid = a.clone().lerp(b, 0.5); mid.y += o2.lift ?? (1.2 + a.distanceTo(b) * 0.08);
    const curve = o2.curve || new THREE.QuadraticBezierCurve3(a, mid, b), n = Math.max(12, Math.round(curve.getLength() * (o2.dense || 3.2))), pos = new Float32Array(n * 3), geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({ size: o2.size || 0.42, map: dotTex, color: '#ffffff', transparent: true, depthWrite: false, depthTest: false, blending: THREE.NormalBlending, toneMapped: false, fog: false }); const pts = new THREE.Points(geo, mat); pts.renderOrder = 8; pts.visible = false; pts.frustumCulled = false; g.add(pts);
    const line = new THREE.Mesh(new THREE.TubeGeometry(curve, 64, o2.width || 0.035, 6, false), flat(C.pink, 0.55)); line.material.depthTest = false; line.renderOrder = 7; line.visible = false; g.add(line);
    const th = { pts, line, curve, n, speed: o2.speed || 0.12, bright: 1, set: (on) => { pts.visible = line.visible = on; }, tick: (t) => { const arr = pts.geometry.attributes.position.array; for (let i = 0; i < n; i++) { const k = ((i / n) + t * th.speed) % 1, p = curve.getPointAt(k); arr[i * 3] = p.x; arr[i * 3 + 1] = p.y; arr[i * 3 + 2] = p.z; } pts.geometry.attributes.position.needsUpdate = true; mat.opacity = 0.95 * th.bright; line.material.opacity = 0.5 * th.bright; } };
    api.tickers.push((t) => { if (pts.visible) th.tick(t); }); return th; };
  for (const [id, d] of Object.entries(dev)) { if (id === 'hub' || d.connected === false || !d.card || /nobody/.test(d.card.sends || '') ) continue; if (d.mobile) continue; threads[id] = api.thread(d.anchor, hubP); }

  // ---- the life of the machines: lamps that look, the hub's eye, Peep's lid, Ladle's sway, Munch's slow circuit, Pop's rotors ------------------
  api.lookAt = null;   // a world point that every Nook lamp and the hub's eye look at, when set
  const tmp = new THREE.Vector3();
  api.tickers.push((t, dt) => {
    for (const L of api.nookLamps) { const k = (t * 0.9 + L.root.position.x) % 5.3; L.blink(k < 0.15 ? Math.sin(k / 0.15 * Math.PI) : 0); if (api.lookAt) { L.root.getWorldPosition(tmp); const d2 = api.lookAt.clone().sub(tmp); const yaw = Math.atan2(d2.x, d2.z), pitch = Math.atan2(-d2.y, Math.hypot(d2.x, d2.z)); L.eye.rotation.y += (yaw - L.eye.rotation.y) * Math.min(1, dt * 5); L.eye.rotation.x += (Math.min(1.2, pitch) - L.eye.rotation.x) * Math.min(1, dt * 5); } }
    if (api.lookAt) { hb.root.getWorldPosition(tmp); const d2 = api.lookAt.clone().sub(tmp); hb.eye.rotation.y = Math.atan2(d2.x, d2.z); hb.eye.rotation.x = Math.atan2(-d2.y, Math.hypot(d2.x, d2.z)) * 0.6; }
    hb.core.material.emissiveIntensity = 0.5 + Math.sin(t * 1.4) * 0.1;
    if (dev.pop.root.visible) for (const r of dev.pop.po.rotors) r.rotation.y += dt * 40;
    for (const d of Object.values(dev)) if (d.sense && d.sense.visible) { if (d.shape === 'rings') d.sense.children.forEach((r) => { const k = ((t * 0.5 + r.userData.ring / 3) % 1); r.scale.setScalar(0.4 + k * 2.2); r.material.opacity = 0.75 * (1 - k); });
      if (d.shape === 'arcs') d.sense.children.forEach((a) => { const k = (t * 1.2 + a.userData.arc * 0.33) % 1; a.material.opacity = 0.9 * (1 - Math.abs(k - 0.5) * 1.6); }); if (d.shape === 'fan') d.sense.rotation.y = Math.sin(t * 1.3) * 0.5; }
  });
  // the Nook lamps in every connected room (one each), placed after the hub so that the hub's lamp is the hub itself
  return dev;
}

// The house's lamps: placed by buildNookLamps after buildDevices (house.js calls both) so that a level can blink or turn any of them
export function buildNookLamps(api, rooms) { for (const [id, r] of Object.entries(rooms)) { if (!r.nook || id === 'hall' || id === 'landing') continue; const [e0, e1, s0, s1] = r.r, y = r.floor ? H.roof - 0.05 : H.f0 + H.h0 - 0.05; const L = nookLamp(r.floor ? api.floor1 : api.floor0, wx((e0 + e1) / 2), y - 0.5, wz((s0 + s1) / 2), 0.9); L.room = id; api.nookLamps.push(L); (api.lampOf = api.lampOf || {})[id] = L; } }
