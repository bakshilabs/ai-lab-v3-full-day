// How a drone of this game leans and swings while it flies (docs/redesign/engagement/BUILD-PLAN.md, SR-1). Used by ../levels/1-pilot-licence, flight.js and ../levels/6-closing.
// Only the look of the drone is here: where it is, and everything that is counted, stays with the flight.
//   const W = makeWeight()
//   W.begin(sp)                    a flight begins at the speed sp, with the drone level
//   sp = W.speed(target, dt)       the speed now, on its way to the target: the whole change from fast to slow takes 0.5 seconds
//   W.tick(dt, { rate, pull })     the lean and the swing. rate is the turning in radians a second; pull is a pull forwards that does not come from speed()
//   W.pitch, W.roll                for drone.setTilt(): the nose down is more than 0;  W.swing(parcel, hang) turns the parcel. hang: how far the parcel's own middle point hangs below the drone
import { reduced } from '../../engage/base.js';
const rad = Math.PI / 180, TURN = 70 * rad, FULL = 7, NOSE = 8 * rad, BANK = 14 * rad, REAR = 6 * rad, MOST = 10 * rad, QUICK = (FULL - 2.5) / 0.5;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export function makeWeight() { let last = 0; const sx = { a: 0, v: 0 }, sz = { a: 0, v: 0 }, W = { sp: FULL, pitch: 0, roll: 0, braking: false };
  W.begin = (sp = FULL) => { W.sp = sp; last = 0; W.pitch = W.roll = 0; W.braking = false; sx.a = sx.v = sz.a = sz.v = 0; };
  W.speed = (target, dt) => { W.braking = target < W.sp - 1e-6; W.sp += clamp(target - W.sp, -QUICK * dt, QUICK * dt); return W.sp; };
  const pendulum = (p, to, dt) => { p.v += (-25 * (p.a - to) - 1.6 * p.v) * dt; p.a += p.v * dt; if (Math.abs(p.a) > MOST) { p.a = clamp(p.a, -MOST, MOST); p.v = 0; } };
  // flying: the lean follows the flight. Not flying (coming down, on the ground): the drone is level, and the parcel swings itself to rest
  W.tick = (dt, { rate = 0, pull = 0, flying = true } = {}) => { const sp = flying ? W.sp : 0, k = 1 - Math.exp(-dt / 0.13); if (!dt) return;
    W.pitch += ((flying ? (W.braking ? -REAR : NOSE * clamp(sp / FULL, 0, 1)) : 0) - W.pitch) * k; W.roll += (-clamp(rate / TURN, -1, 1) * BANK * (flying ? 1 : 0) - W.roll) * k;
    const forward = (flying ? clamp((sp - last) / dt, -QUICK, QUICK) : 0) + pull; last = sp;
    if (reduced()) { sx.a = sz.a = 0; return; } pendulum(sx, clamp(forward / QUICK, -1, 1) * 8 * rad, dt); pendulum(sz, -clamp(sp * rate / (FULL * TURN), -1, 1) * 8 * rad, dt); };
  W.swing = (g, hang = 0) => { if (!g) return; g.rotation.x = sx.a; g.rotation.z = sz.a; if (hang) { g.position.x = Math.sin(sz.a) * hang; g.position.z = -Math.sin(sx.a) * hang; } };
  W.now = () => ({ sp: +W.sp.toFixed(2), pitch: +(W.pitch / rad).toFixed(1), roll: +(W.roll / rad).toFixed(1), swing: [+(sx.a / rad).toFixed(1), +(sz.a / rad).toFixed(1)] });
  return W; }
