// The machines and vehicles of Rescue Crew (DIRECTION.md section 3 and "The vehicles"): Tally the planner, Scout the search drone, Trundle the
// sled robot with its sled, the five snow posts, and the coral-red snowplough, rescue truck and medic van, and the school bus.
// Each gives back { root, hit, kind, tick(t, dt), poke(), setColour(hex) } and its own small movements. Lamps blink slowly in orange; there are no sirens.
//   tally(parent)   squat dark green enamel cabinet on four wheels, a gauge for a face (an arc of marks and a swinging hand, never a clock), a paper slot, three pale blue lamps, a stripe in the
//                   crew's colour. lamps(n) lights n of the three; print(seconds) slides a pale blue slip out; dialTo([x, y, z]) turns the dial
//   scout(parent)   a white drone the size of a tea tray: four rotors, one round camera eye underneath, a stripe in the crew's colour. fly(on), lamp(on)
//   trundle(parent) the sled robot on runners, with its sled; cells(n) shows n of its four cells lit
//   post(parent, n, cm)  a snow post with its number and a depth scale; set(cm)
//   plough(parent), truck(parent), van(parent), bus(parent)  the vehicles; each has lamps(on) (the slow orange blink) and engine(k)
import { THREE } from '../../level-kit/stage.js';
import { mat } from './folk.js';
import { CORAL } from './layout.js';

const box = (g, x, y, z, w, h, d, hex, m) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m || mat(hex)); b.position.set(x, y, z); b.castShadow = true; b.receiveShadow = true; g.add(b); return b; };
const cyl = (g, x, y, z, r, h, hex, m, seg = 20) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg), m || mat(hex)); c.position.set(x, y, z); c.castShadow = true; c.receiveShadow = true; g.add(c); return c; };
const glowMat = (hex, k = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(k) });
const unseen = (w, h, d, y) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({ visible: false })); m.position.y = y; return m; };
const LAMP_BLUE = '#8fd0ff', AMBERL = '#ff9a3a';
const stripeMats = new Set();
const stripe = (colour) => { const m = new THREE.MeshLambertMaterial({ color: colour }); stripeMats.add(m); return m; };

// Tally's face, drawn on a canvas: a cream gauge (not a clock). Nine short marks along an arc across the top, from 60 degrees left of upright to
// 60 degrees right, nothing in the lower half but a small brass boss at the lower middle, where the hand is pivoted (PROUD-PLAN.md item 1)
function dialTex() { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); x.fillStyle = '#f4ecd8'; x.beginPath(); x.arc(64, 64, 62, 0, 7); x.fill(); x.strokeStyle = '#3a3a30'; x.lineWidth = 5; x.stroke();
  const px = 64, py = 96;
  // round 2 item 9: a coloured band under the nine marks, so that the face reads as a gauge and not as a clock
  x.lineWidth = 7; x.lineCap = 'butt'; ['#9fd0e8', '#6fb4dc', '#3f8fc4'].forEach((c, i) => { x.strokeStyle = c; x.beginPath(); x.arc(px, py, 44, (-150 + i * 40) * Math.PI / 180, (-110 + i * 40) * Math.PI / 180); x.stroke(); }); x.strokeStyle = '#3a3a30';
  x.lineCap = 'round';
  for (let i = 0; i < 9; i++) { const a = (-60 + i * 15) * Math.PI / 180; x.lineWidth = i % 4 ? 3 : 5; const r0 = i % 4 ? 56 : 52; x.beginPath(); x.moveTo(px + Math.sin(a) * r0, py - Math.cos(a) * r0); x.lineTo(px + Math.sin(a) * 64, py - Math.cos(a) * 64); x.stroke(); }
  x.fillStyle = '#c89a4a'; x.beginPath(); x.arc(px, py, 8, 0, 7); x.fill(); x.strokeStyle = '#8a6a2a'; x.lineWidth = 2; x.stroke();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }

export function tally(parent, colour = '#1fa39a') { const root = new THREE.Group(); parent.add(root); const g = new THREE.Group(); root.add(g); const green = '#1f5a45', brass = '#c89a4a';
  box(g, 0, 0.82, 0, 1.0, 1.1, 0.78, green); box(g, 0, 1.42, 0, 1.06, 0.1, 0.84, '#174a38'); box(g, 0, 0.26, 0, 0.96, 0.1, 0.74, '#174a38');
  for (const s of [-1, 1]) box(g, s * 0.51, 0.82, 0, 0.04, 1.0, 0.7, '#2a6a52');
  const st = box(g, 0, 0.5, 0.395, 1.0, 0.1, 0.02, null, stripe(colour)); st.castShadow = false;
  for (const [x, z] of [[-0.36, 0.26], [0.36, 0.26], [-0.36, -0.26], [0.36, -0.26]]) { const w = cyl(g, x, 0.13, z, 0.13, 0.08, '#2a2a30'); w.rotation.z = Math.PI / 2; }
  // the dial: a round face with a brass rim, turned towards whatever Tally attends to
  const dial = new THREE.Group(); dial.position.set(0, 1.0, 0.395); g.add(dial); const rim = cyl(dial, 0, 0, 0.02, 0.3, 0.05, brass); rim.rotation.x = Math.PI / 2;
  const face = new THREE.Mesh(new THREE.CircleGeometry(0.26, 32), new THREE.MeshLambertMaterial({ map: dialTex() })); face.position.z = 0.05; dial.add(face);
  const hand = box(dial, 0, 0.08, 0.06, 0.03, 0.2, 0.01, '#2a2a30'); hand.castShadow = false; const handPivot = new THREE.Group(); dial.add(handPivot); handPivot.position.set(0, -0.13, 0.06); dial.remove(hand); handPivot.add(hand); hand.position.set(0, 0.1, 0); // pivoted at the boss, not at the centre
  // three small lamps in a row above the paper slot, pale blue, never yellow
  const lampM = [0, 1, 2].map(() => new THREE.MeshBasicMaterial({ color: '#4a5a66' })); lampM.forEach((m, i) => { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.05, 16), m); l.rotation.x = Math.PI / 2; l.position.set(-0.16 + i * 0.16, 0.66, 0.405); g.add(l); });
  box(g, 0, 0.58, 0.4, 0.5, 0.05, 0.02, '#0f2a20'); // the paper slot
  const slip = box(g, 0, 0.58, 0.41, 0.34, 0.02, 0.01, null, new THREE.MeshLambertMaterial({ color: '#d4e8f6' })); slip.castShadow = false;
  const hit = unseen(1.2, 1.6, 1.0, 0.8); root.add(hit);
  let tickT = 0, printT = 0, printDur = 1, dialYaw = 0, want = null; const v = new THREE.Vector3();
  const T = { root, hit, kind: 'tally', name: 'tally', dial,
    lamps(n) { lampM.forEach((m, i) => m.color.set(i < n ? new THREE.Color(LAMP_BLUE).multiplyScalar(1.6) : new THREE.Color('#4a5a66'))); return T; },
    print(sec = 1.2) { printT = sec; printDur = sec; return T; }, poke() { tickT = 0.4; }, dialTo(p) { want = p ? new THREE.Vector3(...p) : null; },
    setColour(hex) { st.material.color.set(hex); }, at(x, y, z) { root.position.set(x, y, z); return T; }, face(a) { root.rotation.y = a; return T; },
    tick(t, dt) { handPivot.rotation.z = Math.sin(t * 0.9) * 0.9; /* swings to and fro inside the arc, never round */ if (tickT > 0) { tickT -= dt; g.rotation.z = Math.sin(t * 50) * 0.01; } else g.rotation.z = 0;
      if (want) { v.copy(want); root.worldToLocal(v); dialYaw += (Math.max(-0.5, Math.min(0.5, Math.atan2(v.x, v.z))) - dialYaw) * Math.min(1, dt * 4); } else dialYaw *= 0.95; dial.rotation.y = dialYaw;
      if (printT > 0) { printT -= dt; const k = 1 - printT / printDur; slip.scale.y = 1; slip.position.y = 0.58 - k * 0.28; slip.scale.set(1, 1 + k * 26, 1); slip.position.z = 0.42; } else { slip.scale.set(1, 1, 1); slip.position.y = 0.58; } } };
  return T.lamps(0);
}

export function scout(parent, colour = '#1fa39a') { const root = new THREE.Group(); parent.add(root); const g = new THREE.Group(); root.add(g); const white = '#f4f6fa';
  box(g, 0, 0, 0, 0.62, 0.14, 0.62, white); box(g, 0, 0.09, 0, 0.42, 0.06, 0.42, '#e4e8ee'); const st = box(g, 0, 0.01, 0.315, 0.64, 0.05, 0.02, null, stripe(colour)); st.castShadow = false; const st2 = box(g, 0, 0.01, -0.315, 0.64, 0.05, 0.02, null, st.material); st2.castShadow = false;
  const rotors = []; for (const [x, z] of [[-0.46, -0.46], [0.46, -0.46], [-0.46, 0.46], [0.46, 0.46]]) { box(g, x * 0.6, 0.0, z * 0.6, 0.36, 0.05, 0.08, '#d8dde6').rotation.y = Math.atan2(x, z); cyl(g, x, 0.03, z, 0.05, 0.12, '#3a3e48');
    const r = new THREE.Group(); r.position.set(x, 0.1, z); g.add(r); const b1 = box(r, 0, 0, 0, 0.5, 0.012, 0.06, '#5a6070'); b1.castShadow = false; const b2 = box(r, 0, 0, 0, 0.06, 0.012, 0.5, '#5a6070'); b2.castShadow = false; rotors.push(r);
    const disc = new THREE.Mesh(new THREE.CircleGeometry(0.27, 24), new THREE.MeshBasicMaterial({ color: '#c8d0dc', transparent: true, opacity: 0.18, depthWrite: false })); disc.rotation.x = -Math.PI / 2; disc.position.set(x, 0.11, z); g.add(disc); }
  // the one round camera eye underneath, and a lamp beside it for the dusk
  const eye = cyl(g, 0, -0.1, 0.06, 0.11, 0.1, '#2a2e38'); const lens = new THREE.Mesh(new THREE.CircleGeometry(0.07, 20), new THREE.MeshBasicMaterial({ color: '#3a7aa8' })); lens.rotation.x = Math.PI / 2; lens.position.set(0, -0.155, 0.06); g.add(lens);
  const lampM = new THREE.MeshBasicMaterial({ color: '#c8d0dc' }); const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.04, 0.06), lampM); lamp.position.set(0, -0.08, 0.28); g.add(lamp);
  for (const s of [-1, 1]) box(g, s * 0.2, -0.14, 0, 0.04, 0.14, 0.5, '#aab2c0');
  const hit = unseen(1.3, 0.6, 1.3, 0); root.add(hit);
  let flying = true, tilt = 0, poked = 0; const S = { root, hit, kind: 'scout', name: 'scout', eye,
    fly(on = true) { flying = on; return S; }, lamp(on) { lampM.color.set(on ? new THREE.Color('#fff4e0').multiplyScalar(2.4) : new THREE.Color('#c8d0dc')); return S; }, poke() { poked = 1.2; },
    setColour(hex) { st.material.color.set(hex); }, at(x, y, z) { root.position.set(x, y, z); return S; }, face(a) { root.rotation.y = a; return S; }, scale(k) { root.scale.setScalar(k); return S; },
    tick(t, dt) { for (const [i, r] of rotors.entries()) r.rotation.y += (flying ? 38 : 0) * dt * (i % 2 ? 1 : -1); if (poked > 0) poked -= dt;
      g.position.y = flying ? Math.sin(t * 2.1) * 0.05 : 0; g.rotation.z = flying ? Math.sin(t * 1.3) * 0.03 + (poked > 0 ? Math.sin(t * 14) * 0.1 : 0) : 0; } };
  return S;
}

export function trundle(parent, colour = '#1fa39a', withSled = true) { const root = new THREE.Group(); parent.add(root); const g = new THREE.Group(); root.add(g);
  box(g, 0, 0.56, 0, 0.9, 0.62, 1.2, CORAL); box(g, 0, 0.92, -0.1, 0.7, 0.14, 0.8, '#b84a3c'); const st = box(g, 0, 0.66, 0.605, 0.9, 0.1, 0.02, null, stripe(colour)); st.castShadow = false;
  // a friendly face: two round headlamps and a small grille
  const eyesM = new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff2d0').multiplyScalar(1.5) }); for (const s of [-1, 1]) { const e = cyl(g, s * 0.22, 0.6, 0.61, 0.09, 0.04, null, eyesM); e.rotation.x = Math.PI / 2; e.castShadow = false; }
  box(g, 0, 0.42, 0.61, 0.4, 0.08, 0.02, '#6a2a22');
  for (const s of [-1, 1]) { box(g, s * 0.36, 0.14, 0, 0.12, 0.08, 1.5, '#3a3e48'); box(g, s * 0.36, 0.22, 0.76, 0.12, 0.14, 0.08, '#3a3e48'); for (const z of [-0.4, 0.4]) box(g, s * 0.36, 0.3, z, 0.06, 0.2, 0.06, '#3a3e48'); }
  // its battery of four cells on its side
  const cellM = [0, 1, 2, 3].map(() => new THREE.MeshBasicMaterial({ color: '#3a3e48' })); cellM.forEach((m, i) => { const c = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.12, 0.12), m); c.position.set(0.455, 0.62, -0.3 + i * 0.16); g.add(c); });
  const flag = new THREE.Group(); flag.position.set(-0.3, 0.98, -0.45); g.add(flag); box(flag, 0, 0.5, 0, 0.03, 1.0, 0.03, '#3a3e48'); const fl = box(flag, 0, 0.85, 0.16, 0.02, 0.24, 0.32, null, stripe(colour)); fl.castShadow = false;
  let sled = null; if (withSled) { sled = new THREE.Group(); sled.position.set(0, 0, -1.8); root.add(sled); box(sled, 0, 0.36, 0, 1.0, 0.1, 1.8, '#a8703a'); for (const s of [-1, 1]) { box(sled, s * 0.5, 0.5, 0, 0.06, 0.24, 1.8, '#8a5a2a'); box(sled, s * 0.42, 0.14, 0, 0.06, 0.06, 2.0, '#4a4e58'); for (const z of [-0.7, 0, 0.7]) box(sled, s * 0.42, 0.25, z, 0.05, 0.2, 0.05, '#4a4e58'); }
    box(sled, 0, 0.48, -0.3, 0.86, 0.14, 0.9, '#c84a5a'); box(sled, 0, 0.54, 0.45, 0.6, 0.2, 0.4, '#6a7a5a'); box(g, 0, 0.3, -0.75, 0.06, 0.06, 0.5, '#3a3e48'); }
  const hit = unseen(1.2, 1.3, 1.6, 0.6); root.add(hit);
  let rock = 0; const T = { root, hit, sled, kind: 'trundle', name: 'trundle', cells(n) { cellM.forEach((m, i) => m.color.set(i < n ? new THREE.Color('#7ae0a0').multiplyScalar(1.4) : new THREE.Color('#3a3e48'))); return T; },
    poke() { rock = 1; }, setColour(hex) { st.material.color.set(hex); }, at(x, y, z) { root.position.set(x, y, z); return T; }, face(a) { root.rotation.y = a; return T; },
    tick(t, dt) { if (rock > 0) rock -= dt; g.rotation.x = rock > 0 ? Math.sin(t * 16) * 0.06 * rock : 0; flag.rotation.y = Math.sin(t * 2.3) * 0.25; fl.rotation.y = Math.sin(t * 5) * 0.2; } };
  return T.cells(4);
}

// a snow post: a striped pole with its number on a small plate and a depth scale; a little dome of snow sits on its top
function numTex(text, bg = '#f4f0e4', fg = '#1d2233') { const c = document.createElement('canvas'); c.width = 64; c.height = 64; const x = c.getContext('2d'); x.fillStyle = bg; x.fillRect(0, 0, 64, 64); x.fillStyle = fg; x.font = 'bold 44px system-ui, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, 32, 35); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
export function post(parent, n, cm = 2) { const root = new THREE.Group(); parent.add(root);
  for (let i = 0; i < 6; i++) box(root, 0, 0.18 + i * 0.36, 0, 0.16, 0.36, 0.16, i % 2 ? '#f4f4f4' : '#c84a3a');
  box(root, 0, 2.3, 0, 0.42, 0.34, 0.3, '#3a4a5a'); const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.3), new THREE.MeshLambertMaterial({ map: numTex(String(n)) })); plate.position.set(0, 2.3, 0.16); root.add(plate);
  const cap = box(root, 0, 2.52, 0, 0.5, 0.12, 0.38, '#f6f8fc'); cap.castShadow = false; const ice = box(root, 0, 2.12, 0.1, 0.46, 0.06, 0.12, null, mat('#cfe6f4')); ice.visible = n === 4;
  const hit = unseen(0.8, 2.8, 0.8, 1.4); root.add(hit);
  let wob = 0; return { root, hit, kind: 'post', name: `post${n}`, n, set() {}, poke() { wob = 1; }, at(x, y, z) { root.position.set(x, y, z); return this; }, tick(t, dt) { if (wob > 0) wob -= dt; root.rotation.z = wob > 0 ? Math.sin(t * 20) * 0.03 * wob : 0; } };
}

// the vehicles share a body: coral red, a stripe and a small flag in the crew's colour, orange lamps on the cab that blink slowly
function vehicle(parent, { len = 4, wid = 2, cab = 1.6, hgt = 1.9, body = CORAL, colour = '#1fa39a', box: bed = true, win = '#9cc4e0' }) { const root = new THREE.Group(); parent.add(root); const g = new THREE.Group(); root.add(g);
  const wheels = []; for (const s of [-1, 1]) for (const z of [len * 0.32, -len * 0.3]) { const w = cyl(g, s * wid * 0.42, 0.42, z, 0.42, 0.34, '#24262c'); w.rotation.z = Math.PI / 2; wheels.push(w); const hub = cyl(g, s * wid * 0.5, 0.42, z, 0.16, 0.04, '#c8ccd4'); hub.rotation.z = Math.PI / 2; }
  box(g, 0, 0.7, 0, wid, 0.4, len, '#3a3e48'); const cabZ = len / 2 - cab / 2;
  box(g, 0, 0.9 + hgt * 0.45, cabZ, wid, hgt * 0.9, cab, body); box(g, 0, 0.9 + hgt * 0.62, cabZ + cab / 2 + 0.01, wid * 0.86, hgt * 0.38, 0.02, null, mat(win)); for (const s of [-1, 1]) box(g, s * (wid / 2 + 0.01), 0.9 + hgt * 0.62, cabZ + 0.1, 0.02, hgt * 0.34, cab * 0.6, null, mat(win));
  box(g, 0, 0.9 + hgt * 0.92, cabZ, wid * 1.02, 0.1, cab * 1.02, '#f4f2ec');
  if (bed) box(g, 0, 0.9 + hgt * 0.42, cabZ - cab / 2 - (len - cab) / 2, wid, hgt * 0.84, len - cab - 0.1, body);
  const st = box(g, 0, 1.1, 0, wid + 0.02, 0.16, len * 0.92, null, stripe(colour)); st.castShadow = false;
  // the lamps: two small orange boxes on the cab roof
  const lampM = new THREE.MeshBasicMaterial({ color: '#7a3a1a' }); for (const s of [-1, 1]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.16, 0.2), lampM); l.position.set(s * wid * 0.3, 0.9 + hgt * 0.97 + 0.1, cabZ); g.add(l); }
  const headM = new THREE.MeshBasicMaterial({ color: '#e8e0c8' }); for (const s of [-1, 1]) box(g, s * wid * 0.32, 1.02, len / 2 + 0.01, 0.34, 0.2, 0.04, null, headM).castShadow = false;
  const flag = new THREE.Group(); flag.position.set(-wid * 0.42, 0.9 + hgt * 0.97, cabZ - cab * 0.4); g.add(flag); box(flag, 0, 0.45, 0, 0.03, 0.9, 0.03, '#3a3e48'); const fl = box(flag, 0, 0.76, -0.17, 0.02, 0.26, 0.34, null, st.material); fl.castShadow = false;
  // a cap of snow on the roof
  const snowCap = box(g, 0, 0.9 + hgt * 0.97 + 0.06, cabZ, wid * 0.96, 0.08, cab * 0.94, '#f6f8fc'); snowCap.castShadow = false;
  const hit = unseen(wid + 0.4, hgt + 1.2, len + 0.4, (hgt + 1.2) / 2); root.add(hit);
  let on = true, poked = 0, engine = 0; const V = { root, g, hit, wheels, kind: 'vehicle',
    lamps(b) { on = b; return V; }, engine(k) { engine = k; return V; }, poke() { poked = 0.8; }, setColour(hex) { st.material.color.set(hex); }, snow(b) { snowCap.visible = b; return V; },
    at(x, y, z) { root.position.set(x, y, z); return V; }, face(a) { root.rotation.y = a; return V; },
    tick(t, dt) { const blink = on && (Math.sin(t * Math.PI * 0.9) > 0.2 || poked > 0); lampM.color.set(blink ? new THREE.Color(AMBERL).multiplyScalar(2.2) : new THREE.Color('#7a3a1a')); headM.color.set(on ? new THREE.Color('#fff2d8').multiplyScalar(1.6) : new THREE.Color('#e8e0c8'));
      if (poked > 0) poked -= dt; g.position.y = (engine > 0 || poked > 0) ? Math.sin(t * 40) * 0.012 : 0; fl.rotation.y = Math.sin(t * 3 + 1) * 0.2; } };
  return V;
}
export function plough(parent, colour) { const V = vehicle(parent, { len: 4.6, wid: 2.2, cab: 1.9, hgt: 2.0, colour, box: true }); V.kind = 'plough'; V.name = 'plough';
  // the blade in front, angled, steel grey with a coral frame
  const blade = new THREE.Group(); blade.position.set(0, 0.6, 2.75); V.g.add(blade); const b = box(blade, 0, 0.2, 0, 3.0, 0.9, 0.16, '#8a94a4'); b.rotation.y = 0.18; b.rotation.x = -0.15; box(blade, 0, 0.66, 0.05, 3.0, 0.08, 0.2, CORAL).rotation.y = 0.18; for (const s of [-1, 1]) box(blade, s * 0.6, 0.3, -0.5, 0.12, 0.12, 0.9, '#3a3e48'); V.blade = blade;
  return V; }
export function truck(parent, colour) { const V = vehicle(parent, { len: 5.2, wid: 2.2, cab: 2.0, hgt: 2.3, colour }); V.kind = 'truck'; V.name = 'truck';
  for (let i = 0; i < 3; i++) box(V.g, 0, 2.5 + i * 0.01, -1.2 + i * 0.9, 1.8, 0.08, 0.1, '#c8ccd4'); return V; }
export function van(parent, colour) { const V = vehicle(parent, { len: 4.4, wid: 2.0, cab: 1.5, hgt: 2.1, colour }); V.kind = 'van'; V.name = 'van';
  // a white cross on a round on each side (a medic van, with no lights that flash fast)
  for (const s of [-1, 1]) { const r = cyl(V.g, s * 1.01, 1.9, -0.8, 0.42, 0.02, '#f4f4f4'); r.rotation.z = Math.PI / 2; box(V.g, s * 1.02, 1.9, -0.8, 0.02, 0.5, 0.14, CORAL); box(V.g, s * 1.02, 1.9, -0.8, 0.02, 0.14, 0.5, CORAL); } return V; }
// the school bus is teal-green and cream, never yellow (QUESTIONS.md, 5)
export function bus(parent, colour) { const V = vehicle(parent, { len: 7.4, wid: 2.4, cab: 7.4, hgt: 2.5, body: '#2a8a7a', colour, box: false }); V.kind = 'bus'; V.name = 'bus';
  for (const s of [-1, 1]) for (let i = 0; i < 5; i++) box(V.g, s * 1.21, 2.4, -2.6 + i * 1.15, 0.02, 0.8, 0.9, null, mat('#b8d8ea')); box(V.g, 0, 1.5, 0, 2.42, 0.5, 7.3, '#f2ece0'); return V; }
// a little flag in the crew's colour with a small pole, for "Checked" places, the station's flag and the colour flags of the opening
export function flag(parent, colour, h = 1.2) { const root = new THREE.Group(); parent.add(root); box(root, 0, h / 2, 0, 0.05, h, 0.05, '#3a3e48'); const m = stripe(colour); const f = box(root, 0.24, h - 0.18, 0, 0.46, 0.3, 0.02, null, m); f.castShadow = false;
  return { root, kind: 'flag', setColour(hex) { m.color.set(hex); }, poke() {}, at(x, y, z) { root.position.set(x, y, z); return this; }, tick(t) { f.rotation.y = Math.sin(t * 3 + root.position.x) * 0.25; f.scale.x = 1 + Math.sin(t * 5 + root.position.z) * 0.04; } }; }
// sets the crew's colour on every stripe and flag made in this file
export const setStripes = (hex) => { for (const m of stripeMats) m.color.set(hex); };
