// Mars Farm: what every part says to the shared engagement pieces, in one place (docs/redesign/engagement/BUILD-PLAN.md, sections 2.16 and 2.19).
// The pieces keep to ?speed= from here on, so nothing below divides a time by the speed again.
//   heldBreath()   the 0.4 seconds in which sound and music sink at the start of a test that the child starts. Nothing waits for it
//   bright()       the best result of a part: the music is bright for 6 seconds and then goes back to where it was
//   far(), near()  the storm: the music is far away until near() is called
//   low(), full()  the plants' notes are the tune: the piece sinks to 40 per cent, and comes back
//   farmBursts(scene, camera, view)   the small bursts of a part: { bursts, burst(kind, at, q), ring(kind, at, q), tick(dt) }, each drawn at the size that suits the camera
import { THREE } from './mats.js';
import { SPEED } from '../../level-kit/stage.js';
import { setSpeed, unitFor } from '../../engage/base.js';
import { breath, after, music } from '../../engage/breath.js';
import { makeBursts } from '../../engage/burst.js';
setSpeed(SPEED); let turn = 0, base = null; const mood = (name) => { turn++; music({ mood: name }); };
export const heldBreath = (sec = 0.4) => { breath({ sec }); };
export const bright = () => { mood('bright'); const mine = turn; after(6, () => { if (mine === turn) mood(base); }); };
export const far = () => { base = 'far'; mood(base); }, near = () => { base = null; mood(null); };
export const low = () => music({ dip: 0.4, sec: 0.4 }), full = () => music({ rise: 0.8 });
export function farmBursts(scene, camera, view) { const bursts = makeBursts(THREE, scene), V = (p) => (p.isVector3 ? p : Array.isArray(p) ? new THREE.Vector3(...p) : new THREE.Vector3(p.x, p.y, p.z)), one = (way) => (kind, at, q = {}) => { const v = V(at); bursts[way](kind, v, { unit: unitFor(camera, v, view), ...q }); };
  return { bursts, burst: one('burst'), ring: one('ring'), tick: (dt) => bursts.tick(dt) }; }
