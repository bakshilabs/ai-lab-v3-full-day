// E6. The held breath before a result, and three small camera moves. docs/redesign/engagement/BUILD-PLAN.md, section 1.
//   breath({ sec, sound, music, dim })   sound, music and light sink; the promise is kept after sec seconds (0.3 to 1), and they come back as it is kept. dim(k) is the level's own, k from 0 to 1 and back
//   slow(setRate, { rate, sec })         the level's own setRate(r) is called, so that its animation runs slower for a moment
//   jolt(camera, { strength, sec })      shakes the picture by up to strength pixels at 1280 wide, never more than once in 2 seconds
//   lean(camera, { to, look, sec, hold, back })   the camera goes towards a point and comes back, and never for longer than 3 seconds in all
//   after(sec, fn)                       calls fn later, and gives a function that takes it back
//   music(what)                          tells the game's music: { dip: k, sec }, { rise: sec }, { mood: name }, { layer: name, on } or { stage: n }
// jolt and lean do not change camera.position. They are added when the camera works out where it is for a picture, so a level that sets its camera on every frame needs no change, and nothing is left behind
import { reduced, speed, wait, run } from './base.js';
import { quiet } from './sound.js';
const within = (v, a, b) => Math.max(a, Math.min(b, v)), ease = (t) => t * t * (3 - 2 * t);

// the event goes to this window and to every window it sits in, exactly as explorer/speak.js sends 'explorer:reading', because the music plays in the game's page and the level runs in a frame
export const music = (what) => { let w = window; for (let k = 0; k < 6; k++) { try { w.dispatchEvent(new w.CustomEvent('engage:music', { detail: what })); if (w.parent === w) return; w = w.parent; } catch (e) { return; } } };

let breaths = 0;
export async function breath({ sec = 0.5, sound = true, music: tune = true, dim = null } = {}) { const me = ++breaths, d = within(sec, 0.3, 1), light = dim && !reduced() ? dim : null, down = Math.min(0.2, d / 2);
  if (sound) quiet(0.2, 0.15); if (tune) music({ dip: 0.35, sec: Math.min(0.4, d) / speed() }); if (light) run(down, (k) => light(ease(k)));
  await wait(d);
  if (me === breaths) { if (sound) quiet(1, 0.1); if (tune) music({ rise: 0.8 / speed() }); }   // a second breath that began meanwhile brings them back itself
  if (light) run(0.3, (k) => light(1 - ease(k))); }

const slowed = new WeakMap();
export async function slow(setRate, { rate = 0.33, sec = 0.6 } = {}) { if (reduced()) return; const me = {}, r = within(rate, 0.25, 1); slowed.set(setRate, me); setRate(r); await wait(within(sec, 0, 1)); if (slowed.get(setRate) !== me) return; await run(0.15, (k) => { if (slowed.get(setRate) === me) setRate(r + (1 - r) * k); }); }

// ---- the camera -----------------------------------------------------------------------------------------------------------------------
const held = new WeakMap();
function hold(cam) { let h = held.get(cam); if (h) return h; const own = Object.hasOwn(cam, 'updateMatrixWorld') ? cam.updateMatrixWorld : null, plain = cam.updateMatrixWorld, V = cam.position.constructor, Q = cam.quaternion.constructor, M = cam.matrixWorld.constructor; h = { jolt: null, lean: null }; held.set(cam, h);
  const p = new V(), q = new Q(), s = new V(), to = new V(), tq = new Q(), m = new M();
  cam.updateMatrixWorld = function (force) { plain.call(cam, force); if (!h.jolt && !h.lean) return; cam.matrixWorld.decompose(p, q, s);
    if (h.lean) { const { k } = h.lean; to.set(...h.lean.to); if (h.lean.look) tq.setFromRotationMatrix(m.lookAt(to, new V(...h.lean.look), cam.up)); else tq.copy(q); p.lerp(to, k); q.slerp(tq, k); }
    if (h.jolt) { const wide = cam.isOrthographicCamera ? (cam.right - cam.left) / cam.zoom : 2 / cam.projectionMatrix.elements[0], x = h.jolt.x / 1280 * wide, y = h.jolt.y / 1280 * wide; if (cam.isOrthographicCamera) p.add(to.set(x, y, 0).applyQuaternion(q)); else q.multiply(tq.set(y / 2, -x / 2, 0, 1).normalize()); }
    cam.matrixWorld.compose(p, q, s); cam.matrixWorldInverse.copy(cam.matrixWorld).invert(); };
  h.done = () => { if (h.jolt || h.lean) return; if (own) cam.updateMatrixWorld = own; else delete cam.updateMatrixWorld; held.delete(cam); cam.updateMatrixWorld(); }; return h; }
let lastJolt = -Infinity;
export async function jolt(camera, { strength = 3, sec = 0.25 } = {}) { const now = performance.now(); if (reduced() || now - lastJolt < 2000 / speed()) return; lastJolt = now; const h = hold(camera), px = within(strength, 0, 4), t = within(sec, 0.05, 0.4), a = Math.random() * 6.28;
  h.jolt = { x: 0, y: 0 }; await run(t, (k) => { const s = px * (1 - k), w = k * t * 2 * Math.PI * 14; h.jolt = { x: s * 0.5 * Math.cos(w + a), y: s * 0.86 * Math.cos(w * 1.17) }; }); h.jolt = null; h.done(); }
const at = (p) => (Array.isArray(p) ? p : [p.x, p.y, p.z]);
export async function lean(camera, { to, look = null, sec = 0.5, hold: stay = 1, back = 0.5 }) { if (reduced()) return; const h = hold(camera), sum = sec + stay + back, f = sum > 3 ? 3 / sum : 1, me = { to: at(to), look: look && at(look), k: 0 }; h.lean = me; const mine = () => h.lean === me;
  await run(sec * f, (k) => { me.k = ease(k); }); await wait(stay * f); await run(back * f, (k) => { me.k = 1 - ease(k); }); if (mine()) { h.lean = null; h.done(); } }

export const after = (sec, fn) => { const t = setTimeout(fn, sec * 1000 / speed()); return () => clearTimeout(t); };
