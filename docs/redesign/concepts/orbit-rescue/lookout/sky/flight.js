// flight.js: where things are in the Yard, and how a helper flies.
// A place is { r, e, a, l }: r from the Earth's middle, e how far its ring is tilted, a round the ring, and l above the ring.
// Helpers fly outside the lanes and above them, and come down only at their target, so that no flight looks like a near miss.
import { THREE } from '../mats.js';

const D = Math.PI / 180, TURN = Math.PI * 2;
export const LANES = [{ r: 15, e: 50 * D }, { r: 20.5, e: 42 * D }, { r: 26, e: 35 * D }];
export const PACES = [TURN / 95, TURN / 62, TURN / 36];
export const ease = (k) => k * k * (3 - 2 * k);
export const mix = (a, b, k) => a + (b - a) * k;
export const wrap = (a) => a - TURN * Math.round(a / TURN);

export const up = (e) => new THREE.Vector3(0, Math.cos(e), Math.sin(e));
export const point = (c) => {
  const s = Math.sin(c.a) * c.r;
  return new THREE.Vector3(Math.cos(c.a) * c.r, -Math.sin(c.e) * s, Math.cos(c.e) * s).addScaledVector(up(c.e), c.l || 0);
};
// the way a thing faces: x along the lane, y away from the Earth
const basis = new THREE.Matrix4();
export function facing(x, y) {
  const a = x.clone().normalize(), c = a.clone().cross(y).normalize(), b = c.clone().cross(a);
  return new THREE.Quaternion().setFromRotationMatrix(basis.makeBasis(a, b, c));
}
export const along = (c) => facing(new THREE.Vector3(Math.sin(c.a), Math.sin(c.e) * Math.cos(c.a), -Math.cos(c.e) * Math.cos(c.a)), point({ ...c, l: 0 }));

// ---- a helper's job is a list of steps --------------------------------------------------------------------------------------------------------
// { to: () => place or null, sec, out, lift, jets, begin(), end() } flies to a place that may itself be moving. null means that the target is gone.
// { path: (k, from) => place, sec, each(k), begin(), end() } flies along a path of its own.
export function fly(h, steps, lost) {
  h.steps = steps.slice();
  h.lost = lost;
  next(h);
}
function next(h) {
  const s = h.step = h.steps.shift() || null;
  h.k = 0;
  if (!s) return;
  h.from = { ...h.c };
  h.aim = null;
  if (s.begin) s.begin();
}
export function tickFlight(h, dt) {
  const s = h.step;
  if (!s) return false;
  let sec = s.sec;
  if (s.to) {
    const t = s.to();
    if (!t) {
      h.step = null;
      h.lost();
      return true;
    }
    // the target's place round the ring is followed without a jump, whichever way round it was nearer at the start
    h.aim = h.aim === null ? h.from.a + wrap(t.a - h.from.a) : h.aim + wrap(t.a - h.aim);
    sec = s.sec ?? 2.6 + Math.abs(h.aim - h.from.a) * 1.5;
    h.k = Math.min(1, h.k + dt / sec);
    const k = ease(h.k), hump = Math.sin(Math.PI * k);
    h.c = {
      r: mix(h.from.r, t.r, k) + hump * (s.out || 0), e: mix(h.from.e, t.e, k), a: mix(h.from.a, h.aim, k), l: mix(h.from.l || 0, t.l || 0, k) + hump * (s.lift || 0),
    };
  } else {
    h.k = Math.min(1, h.k + dt / sec);
    h.c = s.path(h.k, h.from);
  }
  h.jets = s.jets ? 1 : h.k < 0.22 || h.k > 0.84 ? 0.7 : 0;
  if (s.each) s.each(h.k);
  if (h.k >= 1) {
    if (s.end) s.end();
    if (h.step === s) next(h);
  }
  return true;
}
