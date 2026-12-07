// The feel of the opening (LOOK-AND-FEEL-UPGRADE.md, Part B): the camera that drifts, leans and glides along a curve, the answer to every press
// (a swell and a ring of sparks), the dust of a landing, the ribbon of light round the Sky Tower, the hill's pennant and the birds from the ridge.
// It changes no word, step, rule or count of the brief. Places are in the town's own positions; the parent groups are the level's group `sky`.
import { THREE, tw, ease } from '../../../level-kit/stage.js';
import { blk, group, M } from '../../../level-kit/blocks.js';

const glow = (hex, k = 1.6, o = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(k), transparent: o < 1, opacity: o, depthWrite: o >= 1 });

// ---- the camera: one base view, and on top of it a slow drift and a lean ------------------------------------------------------------------------
// base is the view the level asks for (in the world's positions). Every frame the scene's eye and at are the base, plus the lean (a share of the way
// towards a place) and the drift (half a degree to the side over 9 seconds and back). glideTo moves the base along a curve that may rise in the middle.
export function makeCamera(s) {
  const cam = { base: { eye: [...s.eye], at: [...s.at], fov: s.fov }, leanTo: null, lean: 0, gliding: false, still: false, t: 0 };
  cam.tick = (dt) => { cam.t += dt;
    const b = cam.base, dx = b.at[0] - b.eye[0], dz = b.at[2] - b.eye[2], d = Math.hypot(dx, dz) || 1;
    const drift = cam.gliding || cam.still ? 0 : Math.sin(cam.t * Math.PI / 9) * Math.tan(0.25 * Math.PI / 180) * Math.hypot(dx, b.at[1] - b.eye[1], dz);
    const side = [-dz / d * drift, 0, dx / d * drift], L = cam.leanTo && cam.lean ? cam.leanTo.map((v, i) => (v - b.eye[i]) * 0.06 * cam.lean) : [0, 0, 0];
    s.eye = b.eye.map((v, i) => v + L[i]); s.at = b.at.map((v, i) => v + side[i] + L[i] * 0.5); s.fov = b.fov; };
  // leans 6 per cent of the way towards a place in 0.4 seconds and eases back in 0.8
  cam.leanAt = async (place) => { cam.leanTo = place; await tw(0.4, (k) => { cam.lean = ease(k); }); await tw(0.8, (k) => { cam.lean = 1 - ease(k); }); };
  // glides to a view, starting and ending gently; rise lifts the middle of the way (the eye) by that many units
  cam.glideTo = async (to, sec, rise = 0) => { const a = { eye: [...cam.base.eye], at: [...cam.base.at], fov: cam.base.fov }; cam.gliding = true;
    await tw(sec, (k) => { const e = ease(k); cam.base = { eye: a.eye.map((v, i) => v + (to.eye[i] - v) * e + (i === 1 ? Math.sin(e * Math.PI) * rise : 0)), at: a.at.map((v, i) => v + (to.at[i] - v) * e), fov: a.fov + (to.fov - a.fov) * e }; });
    cam.base = { eye: [...to.eye], at: [...to.at], fov: to.fov }; cam.gliding = false; };
  cam.set = (to) => { cam.base = { eye: [...to.eye], at: [...to.at], fov: to.fov }; };
  return cam;
}

// ---- the answer to a press ---------------------------------------------------------------------------------------------------------------
// the thing swells to 1.15 of its size and settles in 0.18 seconds
export function swell(obj) { const s0 = obj.scale.x; return tw(0.18, (k) => { obj.scale.setScalar(s0 * (1 + 0.15 * Math.sin(k * Math.PI))); if (k >= 1) obj.scale.setScalar(s0); }); }
// a ring of eight small sparks of the fleet's colour opens from a place and fades in 0.4 seconds
export function sparks(parent, x, y, z, hex, r = 2.6, size = 0.32, dur = 0.4, n = 8, top = false) { const g = group(parent, x, y, z), list = [];
  // top: drawn over everything, so that a roof or a tree between them and the camera never hides them
  for (let k = 0; k < n; k++) { const m = new THREE.Mesh(new THREE.BoxGeometry(size, size, size), glow(hex, 1.8, 0.99)); if (top) { m.material.depthTest = false; m.renderOrder = 20; } g.add(m); list.push([m, (k / n) * Math.PI * 2]); }
  return tw(dur, (k) => { const e = 1 - (1 - k) * (1 - k); for (const [m, a] of list) { m.position.set(Math.cos(a) * r * e, 0.6 * Math.sin(k * Math.PI), Math.sin(a) * r * e); m.material.opacity = top ? 1 - k * k * k : 1 - k; m.scale.setScalar(1 - 0.5 * k); }
    if (k >= 1) { g.removeFromParent(); for (const [m] of list) { m.geometry.dispose(); m.material.dispose(); } } }); }
// a ring of dust that opens on the ground where something lands
export function dust(parent, x, y, z, r = 3) { const m = new THREE.Mesh(new THREE.RingGeometry(0.7, 1, 40), new THREE.MeshBasicMaterial({ color: '#efe6d2', transparent: true, opacity: 0.8, depthWrite: false, side: THREE.DoubleSide }));
  m.rotation.x = -Math.PI / 2; m.position.set(x, y + 0.1, z); parent.add(m);
  return tw(0.7, (k) => { const e = 1 - (1 - k) * (1 - k), s = 0.6 + r * e; m.scale.set(s, s, s); m.material.opacity = 0.8 * (1 - k); if (k >= 1) { m.removeFromParent(); m.geometry.dispose(); m.material.dispose(); } }); }

// ---- the moments of wonder ---------------------------------------------------------------------------------------------------------------
// (1) a cloud the camera rises through on its way to the Depot roof: puffs of white blocks all round its path, with a clear gap along the path,
//     so that the picture shows white puffs rushing past at the edges and the town still showing through the middle
export function wisp(parent, x, y, z, dir = [1, 0]) { const g = group(parent, x, y, z), mat = new THREE.MeshLambertMaterial({ color: '#ffffff', emissive: '#e8eef6', transparent: true, opacity: 0.9, depthWrite: false });
  const l = Math.hypot(dir[0], dir[1]) || 1, fx = dir[0] / l, fz = dir[1] / l, sx = -fz, sz = fx; let n = 0;
  // the camera looks down at the town as it passes, so the puffs stay at the sides and above its path, never below it
  for (const t of [-12, -7, -2, 3, 8, 13]) for (let a = 0; a < 5; a++) { n++; const ang = (a / 4) * Math.PI * 0.9 + 0.05 * Math.PI + ((n * 3) % 5) * 0.04, r = 6.5 + ((n * 37) % 5) * 0.6, side = Math.cos(ang) * r, up = Math.sin(ang) * r * 0.6 - 1, w = 3 + ((n * 13) % 4), h = 2 + ((n * 7) % 3) * 0.8, d = 3 + ((n * 11) % 4);
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(fx * t + sx * side, up, fz * t + sz * side); m.rotation.y = Math.atan2(fx, fz); m.renderOrder = 3; g.add(m); }
  return g; }
// (2) a ribbon of light in the fleet's colour that runs once round the circle of the drones about the Sky Tower and fades
export function ribbon(parent, cx, y, cz, r, hex) { const curve = new THREE.EllipseCurve(cx, cz, r, r, 0, Math.PI * 2), pts = curve.getPoints(160).map((p) => new THREE.Vector3(p.x, y, p.y));
  // thick enough to read from the Depot roof; it runs round in 1.3 seconds, stays lit for 1.5 and fades in 1 (director's decision 2: the change must be seen)
  const geo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 320, 0.6, 8, true), mat = glow(hex, 2.0, 0.95), m = new THREE.Mesh(geo, mat); m.renderOrder = 3; parent.add(m);
  const all = geo.index.count; geo.setDrawRange(0, 0); ribbon.last?.(); let gone = false; ribbon.last = () => { gone = true; };
  return tw(3.8, (k) => { if (gone) k = 1; const run = Math.min(1, k / 0.34); geo.setDrawRange(0, Math.floor(all * run / 6) * 6); mat.opacity = k < 0.74 ? 0.95 : 0.95 * (1 - (k - 0.74) / 0.26);
    if (k >= 1) { m.removeFromParent(); geo.dispose(); mat.dispose(); } }); }
// (4) the hill's pennant: a pole on the Hill Top green with a small red flag that hangs and flutters, and streams out when the grandmother waves
export function pennant(parent, x, y, z) { const g = group(parent, x, y, z); blk(g, 0, 0, 0.18, 0.18, 0, 6.5, '#f4f1e6', { mat: M('#f4f1e6', { raw: true }) });
  const flag = group(g, 0, 5.4, 0), cloth = blk(flag, 1.1, 0, 2.2, 0.08, -0.55, 1.1, '#e5484d', { mat: M('#e5484d', { raw: true }) });
  let stream = 0; const api = { group: g, wave() { tw(3.2, (k) => { stream = Math.sin(Math.min(1, k * 4) * Math.PI / 2) * (1 - Math.max(0, k - 0.6) / 0.4); }); },
    tick(t) { flag.rotation.y = 0.25 + Math.sin(t * (2 + stream * 9)) * (0.12 + stream * 0.22); flag.rotation.z = -0.5 * (1 - stream) - 0.05; cloth.scale.x = 1 + stream * 0.25; } };
  return api; }
// (4) a flock of small birds that goes up from the ridge and away
export function flock(parent, x, y, z, n = 9) { const g = group(parent, x, y, z), birds = [], mat = new THREE.MeshBasicMaterial({ color: '#2b3448' });
  for (let k = 0; k < n; k++) { const b = group(g, 0, 0, 0), L = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.08, 0.28), mat), R = L.clone(); L.position.x = -0.42; R.position.x = 0.42; b.add(L, R); birds.push({ b, L, R, a: -0.9 + k * 0.23 + Math.sin(k * 7.1) * 0.1, sp: 0.8 + (k % 3) * 0.18, ph: k * 1.3 }); }
  return tw(4.5, (k) => { for (const q of birds) { const d = k * 26 * q.sp; q.b.position.set(Math.cos(q.a) * d * 0.6 - d * 0.25, d * 0.45 + Math.sin(k * 9 + q.ph) * 0.4, Math.sin(q.a) * d * 0.6 - d * 0.5); const f = Math.sin(k * 60 + q.ph) * 0.6; q.L.rotation.z = f; q.R.rotation.z = -f; }
    if (k >= 1) g.removeFromParent(); }); }
