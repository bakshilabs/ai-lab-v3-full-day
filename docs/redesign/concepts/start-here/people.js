// The family of Game 0: Mina, her little brother Joss and their gran, and the cyclists who pass. A person is made of blocks with joints, so that it can walk, sit, fan itself and wave.
//   const p = person(parent, look)   p.g the group; p.at(x, z, turn); p.pose(name) stand | sit | fan | sitwave | sitback | wave | lean | reach | frown | hold | swing | ride;  p.walk([[x, z], …], speed) a promise;  p.lookAt(x, z);  p.tick(t, dt)
//   LOOKS                            mina, joss, gran
import { B, group } from '../level-kit/blocks.js';
import { tw } from '../level-kit/stage.js';
const INK = '#1f2a44', FLAT = { shadow: false, unlit: true, raw: true };
export const LOOKS = {
  mina: { k: 0.74, skin: '#c98d5e', hair: '#3a2a1c', style: 'bunches', shirt: '#2f8fb5', legs: '#e8e2d2', shoes: '#c2443a' },
  joss: { k: 0.58, skin: '#c98d5e', hair: '#3a2a1c', style: 'short', shirt: '#5aa648', legs: '#3f5a86', shoes: '#f3f0ea' },
  gran: { k: 0.9, skin: '#c08354', hair: '#dcd8d0', style: 'bun', shirt: '#b0628f', legs: '#5c5470', shoes: '#4a342a', skirt: '#6d6388', hat: '#e9d3a0', stick: true },
};
const J = ['hipL', 'hipR', 'kneeL', 'kneeR', 'shL', 'shR', 'elL', 'elR', 'spL', 'spR', 'head', 'lean'];
// angles of each pose: hips and knees, shoulders (forward), elbows, shoulders (sideways), the head's nod and the body's lean
const POSE = { stand: {}, sit: { hipL: -1.5, hipR: -1.5, kneeL: 1.5, kneeR: 1.5, shL: -0.45, shR: -0.45, elL: -0.5, elR: -0.5 }, lean: { shR: -0.5, elR: -0.35, lean: 0.13, head: 0.12 }, wave: { spR: 2.5, elR: -0.3 }, reach: { shL: -1.3, shR: -1.3 }, hold: { shL: -0.9, shR: -0.9, elL: -0.7, elR: -0.7 }, ride: { hipL: -0.9, hipR: -0.9, kneeL: 1.2, kneeR: 1.2, shL: -1.1, shR: -1.1, lean: 0.25 } };
POSE.fan = { ...POSE.sit, shL: -1.7, elL: -1.5, head: 0.15 }; POSE.frown = { ...POSE.sit, head: 0.1 }; POSE.swing = { hipL: -1.4, hipR: -1.4, kneeL: 1.0, kneeR: 1.0, shL: -2.2, shR: -2.2, elL: -0.3, elR: -0.3 }; POSE.sitwave = { ...POSE.sit, spL: -2.5, shL: 0, elL: -0.3 }; POSE.sitback = { ...POSE.sit, lean: -0.2, head: -0.16 };
export function person(parent, o) {
  const g = group(parent, 0, 0, 0), body = group(g, 0, 0.82, 0), a = {}, now = {}; g.scale.setScalar(o.k); for (const j of J) now[j] = a[j] = 0;
  const limb = (p, x, y, z, w, h, c, foot) => { const u = group(p, x, y, z); B(u, 0, 0, w, w, -h, h, c); if (foot) B(u, 0, 0.06, w + 0.03, w + 0.16, -h - 0.02, 0.12, foot); return u; };
  const leg = (s) => { const t = limb(g, s * 0.14, 0.82, 0, 0.22, 0.4, o.legs), k = limb(t, 0, -0.4, 0, 0.2, 0.4, o.legs, o.shoes); return [t, k]; }, [HL, KL] = leg(-1), [HR, KR] = leg(1);
  B(body, 0, 0, 0.56, 0.36, 0, 0.6, o.shirt); if (o.skirt) B(body, 0, 0, 0.6, 0.42, -0.2, 0.3, o.skirt);
  const arm = (s) => { const u = limb(body, s * 0.36, 0.56, 0, 0.16, 0.3, o.shirt), e = limb(u, 0, -0.3, 0, 0.14, 0.26, o.skin); return [u, e]; }, [SL, EL] = arm(-1), [SR, ER] = arm(1);
  const hd = group(body, 0, 0.6, 0); B(hd, 0, 0, 0.5, 0.46, 0, 0.46, o.skin); B(hd, 0, -0.03, 0.56, 0.5, 0.38, 0.13, o.hair); B(hd, 0, -0.21, 0.56, 0.12, 0.06, 0.34, o.hair);
  if (o.style === 'bunches') for (const s of [-1, 1]) { B(hd, s * 0.34, -0.06, 0.16, 0.18, 0.1, 0.26, o.hair); B(hd, s * 0.31, -0.06, 0.08, 0.14, 0.34, 0.07, '#e0503a'); }
  if (o.style === 'bun') B(hd, 0, -0.2, 0.26, 0.2, 0.42, 0.2, o.hair);
  for (const s of [-1, 1]) { B(hd, s * 0.12, 0.235, 0.085, 0.03, 0.2, 0.1, INK, FLAT); B(hd, s * 0.185, 0.235, 0.07, 0.02, 0.1, 0.05, '#e59a80', FLAT); }
  const smile = [B(hd, 0, 0.235, 0.16, 0.03, 0.075, 0.035, '#a23440', FLAT), B(hd, -0.09, 0.235, 0.04, 0.03, 0.1, 0.035, '#a23440', FLAT), B(hd, 0.09, 0.235, 0.04, 0.03, 0.1, 0.035, '#a23440', FLAT)], sy = smile[1].position.y;
  const brow = [-1, 1].map((s) => { const b = B(hd, s * 0.12, 0.24, 0.12, 0.02, 0.33, 0.03, o.hair, FLAT); b.rotation.z = s * 0.45; b.visible = false; return b; });
  const hatMake = (p, x, y, z) => { const h = group(p, x, y, z); B(h, 0, 0, 0.92, 0.86, 0, 0.05, o.hat); B(h, 0, -0.02, 0.56, 0.52, 0.05, 0.2, o.hat); B(h, 0, -0.02, 0.58, 0.54, 0.05, 0.07, '#b0628f'); return h; };
  let hat = null, inHand = null; if (o.hat) { hat = hatMake(hd, 0, 0.42, 0); inHand = hatMake(EL, 0, -0.34, 0.1); inHand.rotation.x = 1.2; inHand.visible = false; }
  let stick = null; if (o.stick) { stick = group(ER, 0, -0.24, 0.02); B(stick, 0, 0, 0.055, 0.055, -0.98, 1.0, '#7a4a2a'); B(stick, 0, 0.06, 0.07, 0.24, 0, 0.06, '#7a4a2a'); }
  let mode = 'stand', step = 0, hop = 0, headTurn = 0, headNow = 0, y0 = 0, w = 0;
  const P = { g, hd, look: o, busy: false,
    at(x, z, turn) { g.position.set(x, y0, z); if (turn !== undefined) g.rotation.y = turn; return P; },
    pose(n, quick) { mode = n; for (const j of J) a[j] = (POSE[n] || {})[j] || 0; if (quick) Object.assign(now, a); const seated = /sit|fan|frown/.test(n); y0 = seated ? 0.52 - 0.82 * o.k : 0; if (n !== 'swing') g.position.y = y0;
      if (hat) { const off = n === 'fan' || n === 'wave' || n === 'sitwave'; hat.visible = !off; inHand.visible = off; } if (stick) stick.visible = !seated && n !== 'wave';
      const cross = n === 'fan' || n === 'frown' || n === 'lean'; for (const s of [1, 2]) smile[s].position.y = sy + (cross ? -0.05 : 0); brow.forEach((b) => { b.visible = n === 'frown'; }); return P; },
    face(turn) { g.rotation.y = turn; return P; }, lookAt(x, z) { headTurn = x === null ? 0 : Math.max(-1.1, Math.min(1.1, wrap(Math.atan2(x - g.position.x, z - g.position.z) - g.rotation.y))); return P; },
    async walk(points, speed = 1.7) { P.pose('stand'); let [x, z] = [g.position.x, g.position.z]; for (const [nx, nz] of points) { const d = Math.hypot(nx - x, nz - z), from = [x, z], r0 = g.rotation.y, r1 = r0 + wrap(Math.atan2(nx - x, nz - z) - r0); if (d < 0.01) continue; w = speed; await tw(d / speed, (k) => { g.position.set(from[0] + (nx - from[0]) * k, 0, from[1] + (nz - from[1]) * k); g.rotation.y = r0 + (r1 - r0) * Math.min(1, k * d / 0.6); step = k * d; }); [x, z] = [nx, nz]; } w = 0; return P; },
    async turn(to, sec = 0.35) { const r0 = g.rotation.y, r1 = r0 + wrap(to - r0); await tw(sec, (k) => { g.rotation.y = r0 + (r1 - r0) * k; }); },
    poke() { hop = 0.5; },
    tick(t, dt) { const q = Math.min(1, dt * 9); for (const j of J) now[j] += (a[j] - now[j]) * q; let sw = 0; if (w) sw = Math.sin(step * 5.2 / o.k) * 0.55;
      const br = Math.sin(t * 1.7 + o.k * 9) * 0.02, osc = Math.sin(t * 7); HL.rotation.x = now.hipL + sw; HR.rotation.x = now.hipR - sw; KL.rotation.x = now.kneeL + Math.max(0, -sw) * 0.9; KR.rotation.x = now.kneeR + Math.max(0, sw) * 0.9;
      SL.rotation.set(now.shL - sw * 0.7, 0, now.spL + (mode === 'fan' || mode === 'sitwave' ? osc * 0.2 : 0)); SR.rotation.set(now.shR + sw * (o.stick ? 0.35 : 0.7), 0, now.spR + (mode === 'wave' ? osc * 0.25 : 0)); EL.rotation.x = now.elL + (mode === 'fan' ? osc * 0.35 : 0); ER.rotation.x = now.elR; if (stick) stick.rotation.x = -(SR.rotation.x + ER.rotation.x);
      headNow += (headTurn - headNow) * Math.min(1, dt * 6); hd.rotation.set(now.head + br, headNow, 0); body.rotation.x = now.lean; if (hop > 0) { hop = Math.max(0, hop - dt); body.position.y = 0.82 + Math.sin(hop / 0.5 * Math.PI) * 0.14; } else body.position.y = 0.82; } };
  return P; }
const wrap = (d) => { while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; return d; };
