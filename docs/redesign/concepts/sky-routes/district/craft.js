// Everything that flies in Sky Routes, the landing pads, the taxi stops, the red glass of a no-fly zone, and the people of the story.
// The shapes, sizes and colours are those of DIRECTION.md section 5 and are not to be varied. No level draws its own.
//
// A craft is made with a maker that takes a parent group and options and gives back:
//   group                     the craft (its nose looks along +z before it is turned)
//   set(x, y, z, heading)     moves it. heading is the turn about the vertical in radians, as three.js rotation.y: 0 faces south (+z), Math.PI / 2 faces east
//   tick(t)                   spins the rotors, bobs, flashes; t is the stage's clock in seconds (the first number the kit gives scene.tick)
//   wobble(), bounce()        a close call (it rocks twice while a ring of white light opens) and a bumpy landing (it hops twice)
//   tag(text)                 a small sign above it, made with the kit's plate; tag(null) takes it away
//   dispose()
// Every craft keeps a soft dark disc on the ground straight below it (groundAt from the layout), so that its height can be read.
// The parent is taken to stand at the world's origin without a turn, as the kit's scene group does.
import { B, M, blk, group, fig, SKIN, HAIR, THREE } from '../../level-kit/blocks.js';
import { tw, plate, cur, SPEED } from '../../level-kit/stage.js';
import { groundAt } from './layout.js';

export const FLEET = { orange: '#ff8a2a', teal: '#19b5a5', pink: '#f0509b', purple: '#8a63e6' };
export const fleetColour = (name) => FLEET[name] || FLEET.orange;
const RED = '#e5484d', NAVY = '#1f2a44', DARKARM = '#3b4a66', WHITE = '#fbfbf6';
const hot = (hex, k) => { const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(k) }); return m; };
const flatMat = (hex) => new THREE.MeshBasicMaterial({ color: hex });
const softMat = (hex, op, o = {}) => new THREE.MeshBasicMaterial({ color: hex, transparent: true, opacity: op, depthWrite: false, side: o.side || THREE.FrontSide });
const b = (p, x, z, w, d, y, h, hex, o = {}) => B(p, x, z, w, d, y, h, hex, { raw: true, ...o });
const disc = (p, r, h, mat, y = 0, seg = 32) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg), mat); m.position.y = y + h / 2; m.castShadow = m.receiveShadow = !mat.transparent; p.add(m); return m; };
const SHADOW = new THREE.MeshBasicMaterial({ color: '#0b1430', transparent: true, opacity: 0.22, depthWrite: false });
const RINGGEO = new THREE.RingGeometry(0.8, 1, 48);

// ---- the parts every craft shares --------------------------------------------------------------------------------------------------------
// build(body) puts the meshes into `body`; spin is the list of rotor groups to turn; foot is the radius of the shadow disc at size 1
function craftOf(parent, { size = 1, foot = 1, bob = 0.15, build }) {
  const outer = group(parent, 0, 0, 0), tilt = group(outer, 0, 0, 0), body = group(tilt, 0, 0, 0); outer.scale.setScalar(size);
  const parts = build(body) || {}, spin = parts.spin || [];
  const shadow = new THREE.Mesh(new THREE.CircleGeometry(foot * size, 28), SHADOW.clone()); shadow.rotation.x = -Math.PI / 2; shadow.renderOrder = 1; parent.add(shadow);
  const state = { x: 0, y: 0, z: 0, heading: 0, pitch: 0, roll: 0, hop: 0, tagged: null };
  const place = () => { outer.position.set(state.x, state.y + state.hop, state.z); outer.rotation.y = state.heading; tilt.rotation.set(state.pitch, 0, state.roll);
    const g = groundAt(state.x, state.z), above = Math.max(0, state.y - g); shadow.position.set(state.x, g + 0.06, state.z); shadow.material.opacity = 0.26 * Math.max(0.35, 1 - above / 60); shadow.scale.setScalar(1 + above / 80);
    if (state.tagged) state.tagged.pos.set(state.x, state.y + 2.2 * size + 0.6, state.z); };
  const api = {
    group: outer, body, size, parts,
    get x() { return state.x; }, get y() { return state.y; }, get z() { return state.z; }, get heading() { return state.heading; },
    set(x, y, z, heading = state.heading) { Object.assign(state, { x, y, z, heading }); place(); return api; },
    setTilt(pitch = 0, roll = 0) { state.pitch = pitch; state.roll = roll; place(); },
    tick(t) { for (const [k, r] of spin.entries()) r.rotation.y = t * 22 * (k % 2 ? -1 : 1); body.position.y = Math.sin(t * 2.1 + size * 3.7) * bob; if (parts.tick) parts.tick(t); },
    // a close call: it rocks twice from side to side in 0.6 seconds while a ring of white light opens round it and fades
    wobble() { const ring = new THREE.Mesh(RINGGEO, softMat('#ffffff', 0.9, { side: THREE.DoubleSide })); ring.material.color.multiplyScalar(2.2); ring.rotation.x = -Math.PI / 2; parent.add(ring);
      ring.position.set(state.x, state.y, state.z); const roll0 = state.roll;
      return tw(0.6, (k) => { state.roll = roll0 + Math.sin(k * Math.PI * 4) * 0.42 * (1 - k * 0.5); place(); const r = (1.2 + k * 3.6) * size; ring.scale.set(r, r, r); ring.position.set(state.x, state.y, state.z); ring.material.opacity = 0.9 * (1 - k);
        if (k >= 1) { state.roll = roll0; place(); ring.removeFromParent(); ring.material.dispose(); } }); },
    // a bumpy landing: it hops twice
    bounce() { return tw(0.6, (k) => { state.hop = Math.abs(Math.sin(k * Math.PI * 2)) * 0.6 * size * (1 - k * 0.6); place(); if (k >= 1) { state.hop = 0; place(); } }); },
    // a small sign above it, made with the kit's plate
    tag(text) { if (state.tagged) { const s = cur; if (s) s.plates.splice(s.plates.indexOf(state.tagged), 1); state.tagged.el.remove(); state.tagged = null; } if (text == null || !cur) return null;
      state.tagged = plate(cur, text, [state.x, state.y + 2.2 * size + 0.6, state.z]); return state.tagged; },
    dispose() { api.tag(null); outer.removeFromParent(); shadow.removeFromParent(); shadow.geometry.dispose(); },
  };
  place(); return api;
}
// a rotor: a white disc at 0.35 that spins, with two white blades that show the spin
function rotor(p, x, y, z, r) { const g = group(p, x, y, z); disc(g, r, 0.04, softMat('#ffffff', 0.35), 0); for (const a of [0, Math.PI / 2]) { const m = blk(g, 0, 0, r * 1.9, 0.12, 0.02, 0.05, WHITE, { shadow: false, mat: M(WHITE, { raw: true }) }); m.rotation.y = a; } disc(p, 0.1, 0.22, M(DARKARM, { raw: true }), y - 0.12).position.set(x, y - 0.01, z); return g; }

// ---- the delivery drone --------------------------------------------------------------------------------------------------------------------
// A white body 1.4 wide, 0.5 high and 1.4 long; four dark arms to four rotors of radius 0.6; a stripe of the fleet's colour along its top;
// a parcel box of 0.8 under it; a green nose light and a red tail light that glow.
function droneBody(body, { colour, parcel = true, cross = false, stripe }) {
  b(body, 0, 0, 1.4, 1.4, 0, 0.5, WHITE); b(body, 0, 0, 0.36, 1.42, 0.5, 0.06, stripe || colour, { shadow: false });
  for (const a of [Math.PI / 4, -Math.PI / 4]) { const arm = blk(body, 0, 0, 2.5, 0.14, 0.3, 0.12, DARKARM, { mat: M(DARKARM, { raw: true }) }); arm.rotation.y = a; }
  const spin = []; for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) spin.push(rotor(body, sx * 0.88, 0.52, sz * 0.88, 0.6));
  blk(body, 0, 0.6, 0.28, 0.24, 0.4, 0.22, '#3ddc84', { shadow: false, mat: hot('#3ddc84', 2.2) });   // the nose light, green, raised above the top so that it shows from above too
  blk(body, 0, -0.6, 0.28, 0.24, 0.4, 0.22, '#ff4d4d', { shadow: false, mat: hot('#ff4d4d', 2.2) });  // the tail light, red
  if (parcel) { b(body, 0, 0, 0.8, 0.8, -0.82, 0.8, cross ? '#ffffff' : '#c9a36b'); if (!cross) b(body, 0, 0, 0.82, 0.12, -0.5, 0.06, '#9b7a4a', { shadow: false });
    if (cross) for (const [x, z, ry] of [[0, 0.41, 0], [0, -0.41, 0], [0.41, 0, Math.PI / 2], [-0.41, 0, Math.PI / 2]]) { const c = group(body, x, -0.42, z); c.rotation.y = ry; blk(c, 0, 0, 0.5, 0.03, -0.1, 0.16, RED, { shadow: false, mat: M(RED, { raw: true }) }); blk(c, 0, 0, 0.16, 0.03, -0.27, 0.5, RED, { shadow: false, mat: M(RED, { raw: true }) }); } }
  return { spin };
}
export function drone(parent, { colour = 'orange', size = 1, parcel = true } = {}) {
  const col = colour.startsWith('#') ? colour : fleetColour(colour);
  return craftOf(parent, { size, foot: 1.1, build: (body) => droneBody(body, { colour: col, parcel }) });
}
// The emergency drone: a delivery drone 1.3 times as big, white, with a box marked with a red cross and a blue light that flashes twice a second.
// It never takes the fleet's colour.
export function emergencyDrone(parent, { size = 1 } = {}) {
  return craftOf(parent, { size: size * 1.3, foot: 1.1, build: (body) => { const parts = droneBody(body, { colour: RED, stripe: RED, parcel: true, cross: true });
    const on = hot('#3d7bff', 3), off = M('#2a3c6e', { raw: true }), light = blk(body, 0, 0.2, 0.34, 0.34, 0.56, 0.24, '#3d7bff', { shadow: false, mat: on });
    parts.tick = (t) => { light.material = (t * 2) % 1 < 0.5 ? on : off; }; return parts; } });
}

// ---- the sky taxi ----------------------------------------------------------------------------------------------------------------------------
// A white pod 2.4 long, 1.6 wide and 1.4 high with a glass front, four rotors on booms 4 units across, a stripe of the fleet's colour, and one passenger with a face.
export function taxi(parent, { colour = 'orange', size = 1 } = {}) {
  const col = colour.startsWith('#') ? colour : fleetColour(colour);
  return craftOf(parent, { size, foot: 1.7, build: (body) => {
    b(body, 0, -0.35, 1.6, 1.7, 0, 1.4, WHITE); b(body, 0, 0.85, 1.6, 0.7, 0, 0.45, WHITE);                       // the back of the pod, and the floor under the glass
    blk(body, 0, 0.85, 1.5, 0.7, 0.45, 0.9, '#7fd0e8', { shadow: false, mat: softMat('#7fd0e8', 0.42) });         // the glass front
    for (const s of [-1, 1]) b(body, s * 0.81, -0.35, 0.04, 1.7, 0.45, 0.28, col, { shadow: false }); b(body, 0, -0.35, 1.62, 0.5, 1.4, 0.06, col, { shadow: false });   // the stripe
    fig(body, 0, 0.45, 0.62, { k: 0.6, sit: true, shirt: '#5aa9e6', legs: '#2b3a55', skin: SKIN[1], hair: HAIR[0] });   // the passenger sits behind the glass front
    for (const z of [-0.6, 0.6]) b(body, 0, z, 4.0, 0.16, 1.2, 0.14, DARKARM);                                     // the booms, 4 units across
    const spin = []; for (const [sx, sz] of [[-2, -0.6], [2, -0.6], [2, 0.6], [-2, 0.6]]) spin.push(rotor(body, sx, 1.42, sz, 0.75));
    blk(body, 0, 1.22, 0.3, 0.06, 0.2, 0.18, '#3ddc84', { shadow: false, mat: hot('#3ddc84', 2.2) }); blk(body, 0, -1.22, 0.3, 0.06, 0.6, 0.18, '#ff4d4d', { shadow: false, mat: hot('#ff4d4d', 2.2) });
    for (const s of [-1, 1]) b(body, s * 0.6, 0, 0.12, 2.2, -0.25, 0.12, DARKARM);                                 // skids
    return { spin }; } });
}

// ---- the aeroplane ---------------------------------------------------------------------------------------------------------------------------
// A small white propeller aeroplane 8 long and 9 across with a blue stripe.
export function aeroplane(parent, { size = 1 } = {}) {
  return craftOf(parent, { size, foot: 3.2, bob: 0, build: (body) => { const BLUE = '#2f86d8';
    b(body, 0, 0, 1.3, 6.4, 0.9, 1.3, WHITE); b(body, 0, 3.45, 1.0, 0.6, 1.05, 1.0, WHITE); b(body, 0, -3.6, 0.7, 0.9, 1.3, 0.7, WHITE);   // the body, the nose, the tail cone
    b(body, 0, 0.3, 1.32, 6.2, 1.35, 0.18, BLUE, { shadow: false }); b(body, 0, 1.6, 1.34, 1.3, 1.6, 0.5, '#2a3c6e', { shadow: false }); // the stripe and the windows
    b(body, 0, 1.2, 9, 1.4, 2.2, 0.16, WHITE); for (const s of [-1, 1]) b(body, s * 4.1, 1.2, 0.8, 1.42, 2.22, 0.16, BLUE, { shadow: false });   // the wing, 9 across, with blue tips
    b(body, 0, -3.6, 3, 0.9, 1.6, 0.12, WHITE); b(body, 0, -3.7, 0.14, 1.1, 1.6, 1.5, WHITE); b(body, 0, -3.75, 0.16, 0.6, 2.6, 0.4, BLUE, { shadow: false });   // the tail
    for (const s of [-1, 1]) { b(body, s * 0.9, 1.0, 0.12, 0.12, 0.3, 0.7, NAVY); b(body, s * 0.9, 1.0, 0.24, 0.44, 0, 0.44, NAVY); } b(body, 0, 3.3, 0.24, 0.4, 0, 0.44, NAVY); b(body, 0, 3.3, 0.1, 0.1, 0.4, 0.6, NAVY);
    const prop = group(body, 0, 1.55, 3.82); blk(prop, 0, 0, 0.3, 0.3, -0.15, 0.3, NAVY, { mat: M(NAVY, { raw: true }) }); const blade = blk(prop, 0, 0.05, 0.16, 0.06, -1.2, 2.4, NAVY, { shadow: false, mat: M(NAVY, { raw: true }) });
    const blur = new THREE.Mesh(new THREE.CircleGeometry(1.25, 28), softMat('#ffffff', 0.25, { side: THREE.DoubleSide })); blur.position.z = 0.1; prop.add(blur);
    return { tick: (t) => { blade.parent.rotation.z = t * 30; } }; } });
}

// ---- the heron -------------------------------------------------------------------------------------------------------------------------------
// A white-grey bird of four blocks, 1.2 across, whose wings flap. Standing, its wings lie folded along its back.
export function heron(parent, { size = 1 } = {}) {
  let flying = false;
  const api = craftOf(parent, { size, foot: 0.45, bob: 0, build: (body) => {
    b(body, 0, 0, 0.26, 0.7, 0.25, 0.3, '#eef0f2'); const neck = b(body, 0, 0.32, 0.12, 0.14, 0.45, 0.62, '#dfe3e8'); neck.rotation.x = 0.25;
    // a small head and an orange beak on top of the neck, so that the bird reads as a heron and not as a block (see QUESTIONS.md)
    b(body, 0, 0.44, 0.16, 0.24, 0.98, 0.15, '#eef0f2', { shadow: false }); b(body, 0, 0.7, 0.07, 0.34, 1.02, 0.06, '#e0803a', { shadow: false });
    const wings = [-1, 1].map((s) => { const pv = group(body, s * 0.12, 0.52, -0.05); const w = b(pv, s * 0.23, 0, 0.46, 0.5, -0.03, 0.06, '#aeb8c4'); return pv; });
    return { wings, tick: (t) => { wings.forEach((pv, k) => { const s = k ? 1 : -1; pv.rotation.z = flying ? s * Math.sin(t * 9) * 0.7 : s * -1.25; }); } }; } });
  api.fly = (on) => { flying = on; }; return api;
}

// ---- pads, stops and no-fly glass --------------------------------------------------------------------------------------------------------
// A landing pad: a white disc 5 across and 0.3 high with an "H" in dark blue, a rim 0.4 wide in the fleet's colour, and four small green lights.
export function pad(parent, { at = [0, 0, 0], colour = 'orange', lights = true } = {}) {
  const g = group(parent, at[0], at[1], at[2]), col = colour.startsWith('#') ? colour : fleetColour(colour);
  const rimMat = M(col, { raw: true }), rim = disc(g, 2.5, 0.28, rimMat, 0, 40); disc(g, 2.1, 0.3, M('#fbfbf6', { raw: true }), 0, 40);
  const H = M(NAVY, { raw: true }); for (const x of [-0.75, 0.75]) blk(g, x, 0, 0.36, 2.0, 0.3, 0.02, NAVY, { shadow: false, mat: H }); blk(g, 0, 0, 1.2, 0.36, 0.3, 0.02, NAVY, { shadow: false, mat: H });
  const on = hot('#3ddc84', 2.4), off = M('#2e7b4a', { raw: true }), bulbs = [[0, 2.3], [2.3, 0], [0, -2.3], [-2.3, 0]].map(([x, z]) => blk(g, x, z, 0.26, 0.26, 0.28, 0.12, '#3ddc84', { shadow: false, mat: lights ? on : off }));
  return { group: g, at, setColour(c) { rim.material = M(c.startsWith('#') ? c : fleetColour(c), { raw: true }); }, setLights(v) { for (const m of bulbs) m.material = v ? on : off; }, dispose() { g.removeFromParent(); } };
}
// A sky taxi stop: a teal shelter 3 by 2 and 2.5 tall with a bench, and a round sign with a taxi on it. The shelter stands just north of the
// stop's point and faces south, so that the point itself stays free for a taxi to land on (see QUESTIONS.md).
let taxiSignTex = null;
function taxiSign() { if (taxiSignTex) return taxiSignTex; const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
  x.fillStyle = '#2bb3a3'; x.beginPath(); x.arc(64, 64, 63, 0, 7); x.fill(); x.fillStyle = '#ffffff'; x.beginPath(); x.arc(64, 64, 52, 0, 7); x.fill();
  x.fillStyle = NAVY; x.fillRect(36, 50, 56, 4); x.fillRect(26, 44, 24, 5); x.fillRect(78, 44, 24, 5); x.fillStyle = '#2bb3a3'; x.fillRect(46, 58, 36, 26); x.fillStyle = '#7fd0e8'; x.fillRect(70, 62, 12, 14); x.fillStyle = NAVY; x.fillRect(46, 88, 36, 4);
  taxiSignTex = new THREE.CanvasTexture(c); taxiSignTex.colorSpace = THREE.SRGBColorSpace; return taxiSignTex; }
export function taxiStop(parent, { at = [0, 0, 0] } = {}) {
  const T = '#2bb3a3', g = group(parent, at[0], at[1], at[2] - 2.6);
  b(g, 0, -0.9, 3, 0.2, 0, 2.3, T); for (const s of [-1, 1]) b(g, s * 1.4, 0, 0.2, 2, 0, 2.3, T); b(g, 0, 0, 3.2, 2.2, 2.3, 0.2, T);   // back, sides and roof: 3 by 2, 2.5 tall
  blk(g, 0, -0.78, 2.4, 0.04, 0.9, 1.2, '#9fd8ee', { shadow: false, mat: softMat('#9fd8ee', 0.5) });
  b(g, 0, -0.5, 2.4, 0.5, 0.45, 0.12, '#c98a5a', { tex: 'board' }); for (const s of [-1, 1]) b(g, s * 1, -0.5, 0.12, 0.4, 0, 0.45, NAVY);   // the bench
  b(g, 2.2, 0.6, 0.14, 0.14, 0, 3.0, NAVY); const sign = new THREE.Mesh(new THREE.CircleGeometry(0.62, 32), new THREE.MeshLambertMaterial({ map: taxiSign() })); sign.position.set(2.2, 3.35, 0.69); g.add(sign);
  const back = sign.clone(); back.rotation.y = Math.PI; back.position.z = 0.51; g.add(back);
  return { group: g, at, dispose() { g.removeFromParent(); } };
}
// The red glass of a no-fly zone over one cell: a box 12 by 12 from the ground to a height of 30, in #e5484d at 0.28 with diagonal stripes,
// and a solid rim 0.3 wide on the ground. { faint: true } is the same at 0.12, for later levels.
const stripeTex = {};
function stripes(op) { if (stripeTex[op]) return stripeTex[op]; const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
  x.fillStyle = `rgba(229,72,77,${op})`; x.fillRect(0, 0, 128, 128); x.strokeStyle = `rgba(229,72,77,${Math.min(1, op * 1.9)})`; x.lineWidth = 14;
  for (let k = -128; k <= 256; k += 42) { x.beginPath(); x.moveTo(k, 128); x.lineTo(k + 128, 0); x.stroke(); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; return (stripeTex[op] = t); }
export function noFly(parent, cell, { faint = false } = {}) {
  const [i, j] = cell, x = 12 * i - 81, z = 12 * j - 69, g = group(parent, x, 0, z), op = faint ? 0.12 : 0.28;
  const tex = stripes(op).clone(); tex.needsUpdate = true; tex.repeat.set(2, 5);
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, side: THREE.DoubleSide, color: '#ffffff' });
  const box = new THREE.Mesh(new THREE.BoxGeometry(12, 30, 12), mat); box.position.y = 15; box.renderOrder = 2; g.add(box);
  const rimMat = M(RED, { raw: true }), seg = 1;
  for (let s = -6; s < 6; s += seg) for (const [dx, dz, w, d] of [[s + seg / 2, -5.85, seg, 0.3], [s + seg / 2, 5.85, seg, 0.3], [-5.85, s + seg / 2, 0.3, seg], [5.85, s + seg / 2, 0.3, seg]]) blk(g, dx, dz, w, d, groundAt(x + dx, z + dz) + 0.02, 0.08, RED, { shadow: false, mat: rimMat });
  return { group: g, cell, dispose() { g.removeFromParent(); mat.dispose(); tex.dispose(); } };
}

// ---- flying a craft --------------------------------------------------------------------------------------------------------------------------
// flyTo(craft, points, speed) moves a craft through a list of points [x, y, z] at `speed` units a second, turning smoothly and tilting 12 degrees
// into the way it is going, and gives back a promise that ends on arrival. It uses the kit's tw, so it stops quietly when the scene changes and
// honours ?speed=.
const TILT = 12 * Math.PI / 180;
export function flyTo(craft, points, speed = 4) {
  const pts = [[craft.x, craft.y, craft.z], ...points], segs = []; let total = 0;
  for (let k = 1; k < pts.length; k++) { const a = pts[k - 1], c = pts[k], l = Math.hypot(c[0] - a[0], c[1] - a[1], c[2] - a[2]); segs.push({ a, c, l, s0: total }); total += l; }
  if (total < 1e-6) return Promise.resolve();
  const at = (s) => { s = Math.max(0, Math.min(total, s)); let q = segs[segs.length - 1]; for (const g of segs) if (s <= g.s0 + g.l) { q = g; break; } const t = q.l ? (s - q.s0) / q.l : 1; return [q.a[0] + (q.c[0] - q.a[0]) * t, q.a[1] + (q.c[1] - q.a[1]) * t, q.a[2] + (q.c[2] - q.a[2]) * t]; };
  let heading = craft.heading, last = performance.now();
  return tw(total / speed, (k) => {
    const now = performance.now(), dt = Math.min(0.2, (now - last) / 1000) * SPEED; last = now;
    const s = k * total, p = at(s), ahead = at(s + 2.5), dx = ahead[0] - p[0], dz = ahead[2] - p[2];
    if (Math.hypot(dx, dz) > 0.05) { const want = Math.atan2(dx, dz); let d = want - heading; d = Math.atan2(Math.sin(d), Math.cos(d)); heading += d * Math.min(1, dt * 5); }
    const moving = Math.min(1, s / 1.5, (total - s) / 1.5), level = Math.hypot(dx, dz) > 0.05 ? 1 : 0;
    craft.set(p[0], p[1], p[2], heading); craft.setTilt(TILT * moving * level, 0);
    if (k >= 1) craft.setTilt(0, 0);
  });
}

// ---- the people of the story ------------------------------------------------------------------------------------------------------------
// Each is the kit's figure with a face, arms and legs, and gives back { group, set(x, y, z, heading), wave(), point(x, z), lookUp(on), coverEars(on), tick(t), dispose() }.
// heading is as for the craft: 0 faces south. A person is about 2 units tall.
function person(parent, look, o = {}) {
  const outer = group(parent, 0, 0, 0); let inner = null, arms = look.arms || ['down', 'down'], up = false, waving = 0, h = 0;
  const build = () => { if (inner) inner.removeFromParent(); inner = fig(outer, 0, 0, 0, { ...look, arms }); if (look.extra) look.extra(inner); if (up && inner.head) inner.head.rotation.x = -0.45; };
  build();
  const api = {
    group: outer,
    set(x, y, z, heading = h) { h = heading; outer.position.set(x, y, z); outer.rotation.y = heading; return api; },
    wave(seconds = 3) { arms = [arms[0], 'up']; build(); waving = performance.now() + seconds * 1000; return api; },
    point(x, z) { const p = outer.position; h = Math.atan2(x - p.x, z - p.z); outer.rotation.y = h; arms = [arms[0], 'fwd']; build(); return api; },
    lookUp(on = true) { up = on; if (inner.head) inner.head.rotation.x = on ? -0.45 : 0; return api; },
    coverEars(on = true) { arms = on ? ['ears', 'ears'] : (look.arms || ['down', 'down']); build(); return api; },
    setArms(a) { arms = a; build(); return api; },
    tick(t) { if (waving) { if (performance.now() > waving) { waving = 0; arms = look.arms || ['down', 'down']; build(); inner.rotation.z = 0; } else inner.rotation.z = Math.sin(t * 9) * 0.06; } },
    dispose() { outer.removeFromParent(); },
  };
  if (o.at) api.set(...o.at, o.heading ?? 0);
  return api;
}
const K = 1.16;   // grown-ups: about 2 units tall
// clothes that the kit's figure has no option for are added as blocks after the figure is built
const coat = (hex) => (p) => { blk(p, 0, 0, 0.6, 0.38, 0.22, 0.34, hex, { mat: M(hex, { raw: true }) }); };
const vest = (p) => { blk(p, 0, 0, 0.6, 0.38, 0.6, 0.48, '#ff8a2a', { mat: M('#ff8a2a', { raw: true }) }); blk(p, 0, 0, 0.62, 0.4, 0.78, 0.07, '#f4f1e6', { shadow: false, mat: M('#f4f1e6', { raw: true }) }); };
const apron = (p) => { blk(p, 0, 0.17, 0.46, 0.04, 0.3, 0.7, '#ffffff', { shadow: false, mat: M('#ffffff', { raw: true }) }); if (p.head) blk(p.head, 0, -0.02, 0.5, 0.48, 0.5, 0.42, '#ffffff', { mat: M('#ffffff', { raw: true }) }); };
const cardiganFront = (hex) => (p) => { blk(p, 0, 0.16, 0.14, 0.05, 0.62, 0.5, hex, { shadow: false, mat: M(hex, { raw: true }) }); };
export const LOOKS = {
  nurse: { k: K, shirt: '#fbfbf6', legs: '#2bb3a3', skin: SKIN[1], hair: HAIR[0], extra: coat('#fbfbf6') },                         // white coat, teal trousers
  teacher: { k: K, shirt: '#ff8a2a', legs: '#2b3a55', skin: SKIN[3], hair: HAIR[1], long: true, extra: cardiganFront('#f4f1e6') },  // orange cardigan
  ranger: { k: K, shirt: '#3f8a56', legs: '#6b5a3a', skin: SKIN[2], hair: HAIR[0], hat: '#2e6b3f' },                                // green jacket and hat
  pilot: { k: K, shirt: NAVY, legs: '#2b3a55', skin: SKIN[0], hair: HAIR[4], cap: NAVY, extra: cardiganFront('#f4f1e6') },          // dark blue jacket and cap
  grandmother: { k: 1.08, shirt: '#b79ae0', legs: '#6b6f8a', skin: SKIN[0], hair: '#c9c9cf', long: true },                          // lilac cardigan, grey hair
  crew: { k: K, shirt: '#3b4a66', legs: '#2b3a55', skin: SKIN[1], hair: HAIR[3], extra: vest },                                     // orange vest
  baker: { k: K, shirt: '#fbfbf6', legs: '#5b5d68', skin: SKIN[0], hair: HAIR[2], extra: apron },                                    // white, with an apron and a baker's hat
};
export const nurse = (parent, o) => person(parent, LOOKS.nurse, o);
export const teacher = (parent, o) => person(parent, LOOKS.teacher, o);
export const ranger = (parent, o) => person(parent, LOOKS.ranger, o);
export const pilot = (parent, o) => person(parent, LOOKS.pilot, o);
export const grandmother = (parent, o) => person(parent, LOOKS.grandmother, o);
export const crew = (parent, o) => person(parent, LOOKS.crew, o);
export const baker = (parent, o) => person(parent, LOOKS.baker, o);
// a child of the town (the playground and the park), with the same calls
export const child = (parent, look, o) => person(parent, { k: 0.86, ...look }, o);
