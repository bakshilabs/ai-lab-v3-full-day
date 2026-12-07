// The movements and the small extra pieces of a toy (ALIVE-PLAN.md, section 4).
// A movement is a function of the time since it began, in milliseconds. It gives back how far the thing is from rest:
// sx, sy (how much wider and taller, 0 is unchanged), rx, ry, rz (turns in degrees) and dy (a rise, as a share of the thing's hop height).
// Every movement ends exactly at rest. k makes a movement larger or smaller (a tall thing uses half, the clock tower and the tall blocks a third).
import { THREE } from '../../level-kit/stage.js';

// a value that passes smoothly through a list of [time, value] keys and is 0 before the first and after the last
const kf = (t, keys) => { if (t <= keys[0][0] || t >= keys[keys.length - 1][0]) return 0;
  for (let i = 1; i < keys.length; i++) if (t <= keys[i][0]) { const [t0, v0] = keys[i - 1], [t1, v1] = keys[i], u = (t - t0) / (t1 - t0), e = u * u * (3 - 2 * u); return v0 + (v1 - v0) * e; } return 0; };
const hop = (frac) => (t) => { const out = { dy: 0, sx: 0, sy: 0 }; if (t > 0 && t < 380) { const u = t / 380; out.dy = 4 * u * (1 - u) * frac; }
  if (t >= 380 && t < 460) { const u = Math.sin((t - 380) / 80 * Math.PI); out.sx = 0.08 * u; out.sy = -0.1 * u; } return out; };
export const MOVES = {
  nudge: { end: 320, at: (t) => ({ sx: kf(t, [[0, 0], [100, 0.09], [320, 0]]), sy: kf(t, [[0, 0], [100, -0.14], [320, 0]]), dy: kf(t, [[0, 0], [160, 0.16], [320, 0]]) }) },
  squash: { end: 480, at: (t) => ({ sx: kf(t, [[0, 0], [100, 0.15], [250, -0.05], [480, 0]]), sy: kf(t, [[0, 0], [100, -0.26], [250, 0.11], [480, 0]]) }) },
  hop: { end: 460, at: hop(1) },
  'hop-half': { end: 460, at: hop(0.6) },
  sway: { end: 620, at: (t) => ({ rz: kf(t, [[0, 0], [140, 12], [320, -8], [470, 3.5], [620, 0]]) }) },
  'sway-small': { end: 360, at: (t) => ({ rz: kf(t, [[0, 0], [130, 7], [360, 0]]) }) },
  shake: { end: 440, at: (t) => ({ ry: kf(t, [[0, 0], [110, 16], [270, -11], [440, 0]]), rz: kf(t, [[0, 0], [110, 9], [270, -7], [440, 0]]) }) },
  'shake-small': { end: 320, at: (t) => ({ ry: kf(t, [[0, 0], [90, 10], [210, -6], [320, 0]]), rz: kf(t, [[0, 0], [90, 7], [210, -5], [320, 0]]) }) },
  swing: { end: 600, at: (t) => ({ rz: kf(t, [[0, 0], [110, 13], [260, -11], [390, 6], [510, -2.5], [600, 0]]) }) },
  'swing-small': { end: 360, at: (t) => ({ rz: kf(t, [[0, 0], [110, 8], [240, -6], [360, 0]]) }) },
  wiggle: { end: 450, at: (t) => ({ rz: kf(t, [[0, 0], [110, 13], [330, -13], [450, 0]]) }) },
  // one extra full turn of the turning part, slowing to a stop: it is applied to the part named by the tag's "turns", about its own upright axis
  spin: { end: 600, at: (t) => { const u = Math.min(1, t / 600); return { spin: (1 - (1 - u) * (1 - u)) * 360 * (t < 600 ? 1 : 0) }; } },
};
// the state of a list of [movement, start] at time t, with every amount multiplied by k
export function stateAt(list, t, k) { const s = { sx: 0, sy: 0, rx: 0, ry: 0, rz: 0, dy: 0, spin: 0 };
  for (const [name, start] of list) { const m = MOVES[name]; if (!m) continue; const v = m.at(t - start); for (const key in v) s[key] += key === 'spin' ? v[key] : v[key] * k; } return s; }
export const endOf = (list) => list.reduce((e, [name, start]) => Math.max(e, start + (MOVES[name] ? MOVES[name].end : 0)), 0);

// ---- the small extra pieces ----------------------------------------------------------------------------------------------------------------
// Each lives for at most one second and then removes itself. Each has its own new material, so that no shared material is ever changed.
// They are white, cream-white or pale blue (never yellow), except the bird, which is dark blue, and the leaves, which are green.
const pieces = new Set();
const mat = (hex, opacity = 1) => new THREE.MeshBasicMaterial({ color: hex, transparent: true, opacity, depthWrite: false, toneMapped: false });
function add(scene, obj, life, step) { const p = { obj, t0: performance.now(), life, step }; obj.renderOrder = 5; scene.add(obj); pieces.add(p); return p; }
const free = (p) => { p.obj.removeFromParent(); p.obj.traverse((m) => { if (m.geometry) m.geometry.dispose(); if (m.material) m.material.dispose(); }); pieces.delete(p); };
// moves every piece on; gives back true while any piece is alive
export function stepPieces(now, hold) { for (const p of [...pieces]) { const u = Math.min(now - p.t0, hold ?? Infinity) / p.life; if (u >= 1 || !p.obj.parent) { free(p); continue; } p.step(u); } return pieces.size > 0; }
export const clearPieces = () => { for (const p of [...pieces]) free(p); };
export const piecesAlive = () => pieces.size;

// a glint: a cream-white rectangle the size of a window, flat on the face that was clicked, fading in 0.4 seconds
export function glint(scene, point, normal, size = 1) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.1 * size, 1.5 * size), mat('#fffbe8', 0.95)); m.position.copy(point).addScaledVector(normal, 0.08); m.lookAt(point.clone().add(normal));
  return add(scene, m, 400, (u) => { m.material.opacity = 0.95 * (1 - u); }); }
// six green leaves that fall from the crown, spreading a little, and fade
export function leaves(scene, point, size = 1) { const g = new THREE.Group(); g.position.copy(point); for (let i = 0; i < 6; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.42 * size, 0.1 * size, 0.3 * size), mat(['#58b24a', '#7cc65c', '#47a03f', '#8fd46a', '#3f9a3a', '#6cbf52'][i])); b.userData.x = ((i % 3) - 1) * 0.9 * size; b.userData.z = ((i * 7) % 3 - 1) * 0.6 * size; b.userData.y = (i < 3 ? 0 : -0.5) * size; b.position.set(b.userData.x, b.userData.y, b.userData.z); b.rotation.set(i, i * 2, 0); g.add(b); }
  return add(scene, g, 1000, (u) => { g.children.forEach((b, i) => { b.position.set(b.userData.x * (1 + 0.6 * u), b.userData.y - 1.6 * size * u, b.userData.z * (1 + 0.6 * u)); b.rotation.z = i + u * 4; b.material.opacity = 1 - u * u * u; }); }); }
// a small dark-blue bird of two blocks that flies up and away in 0.9 seconds
export function bird(scene, point, away, size = 1) { const g = new THREE.Group(); g.position.copy(point); const c = mat('#2a3a78');
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.34 * size, 0.2 * size, 0.2 * size), c), wing = new THREE.Mesh(new THREE.BoxGeometry(0.16 * size, 0.04 * size, 0.6 * size), c.clone()); wing.position.y = 0.1 * size; g.add(body, wing);
  const dir = away.clone().setY(0).normalize(); g.lookAt(point.clone().add(dir)); g.rotateY(Math.PI / 2);
  return add(scene, g, 900, (u) => { g.position.copy(point).addScaledVector(dir, 4 * size * u).setY(point.y + 3 * size * u + Math.sin(u * 20) * 0.08 * size); wing.rotation.x = Math.sin(u * 40) * 0.8; c.opacity = u > 0.8 ? (1 - u) * 5 : 1; wing.material.opacity = c.opacity; }); }
// a pale ring on water that grows to 2.5 units (or to r) and fades in 0.6 seconds (or life)
export function ring(scene, point, r = 2.5, life = 600, hex = '#e8f4ff') { const m = new THREE.Mesh(new THREE.RingGeometry(0.72, 1, 48), mat(hex, 0.95)); m.rotation.x = -Math.PI / 2; m.position.copy(point); m.position.y += 0.06;
  return add(scene, m, life, (u) => { const s = 0.15 + r * u; m.scale.set(s, s, s); m.material.opacity = 0.95 * (1 - u * u); }); }
// a short white flash at a lamp head or a headlamp
export function flash(scene, point, size = 0.9, life = 360) { const m = new THREE.Mesh(new THREE.SphereGeometry(size * 0.5, 12, 8), mat('#ffffff', 0.95)); m.position.copy(point);
  return add(scene, m, life, (u) => { const s = 1 + u * 0.8; m.scale.set(s, s, s); m.material.opacity = 0.95 * (1 - u); }); }
