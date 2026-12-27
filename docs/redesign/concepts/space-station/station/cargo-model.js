// Cargo Catch without pictures (levels/1-cargo-catch/BRIEF.md, "The numbers" and "The measures"). Plain JavaScript: a level and model-check.mjs both use it.
// Places are in units on the plane of the catch zone, x across and y up; 1 unit is 50 centimetres. Angles are in degrees; a handle looks the same after half a turn.
export const CM = 50, CLAW_SPEED = 3, REACH = 0.6, LINED = 22, LINED_HELP = 35, LINED_STRAP = 30, TURN = 4, BACK = 8, REPEAT_SECONDS = 4, BESIDE = 0.4, ZONE = 9;
export const SIZES = { small: 1.5, mid: 1.9, large: 2.3 };
const steady = (size, cross) => ({ size, cross, strap: false });
export const PART_ONE = [steady('small', 9), steady('mid', 8), steady('large', 7)];
export const PART_TWO = [steady('small', 9), steady('mid', 8), steady('large', 7), steady('mid', 9), { size: 'mid', cross: 8, strap: true }, steady('small', 8), steady('large', 9), steady('mid', 7), steady('small', 7)];
// the strap flaps every two seconds; after each flap one whole turn takes this many seconds. A try that starts a pass later starts four flaps later, so the list comes round after three tries
export const FLAP = 2, FLAPS = [3.9, 5.9, 5, 5.6, 3.2, 6, 3.3, 3.2, 4, 5.8, 4.4, 4.3];
export const strapStart = (tryNumber) => (tryNumber * 4) % FLAPS.length;   // tryNumber counts from 0
// the crate's turn, in degrees, t seconds into a pass that began at flap `from`
export function turnAt(crate, t, from = 0) { if (!crate.strap) return 90 + 360 / TURN * t;
  let a = 40, left = t; for (let i = from; left > 1e-9; i++) { const d = Math.min(FLAP, left); a += 360 / FLAPS[i % FLAPS.length] * d; left -= d; } return a; }
// how far the handle is from being lined up with the claw's fingers, 0 to 90
export const offLine = (deg) => { const r = ((deg % 180) + 180) % 180; return Math.min(r, 180 - r); };
export const crateX = (crate, t) => -ZONE / 2 + ZONE * t / crate.cross;
export const crateY = (crate, t) => 0.35 * Math.sin(t * 0.5 + (crate.size === 'large' ? 1 : 0));
// Florence's ticks: the next moment, after t, at which a steady crate's handle is lined up. She draws none for the strap crate
export function nextLined(crate, t) { if (crate.strap) return null; const per = TURN / 2, first = (180 - 90) / (360 / TURN); let k = Math.ceil((t - first) / per - 1e-9); if (k < 0) k = 0; return first + k * per; }

// one catch by hand. claw = { x, y } the claw's middle; bumps = how many bumps this crate has had
export function close(crate, t, claw, { from = 0, bumps = 0 } = {}) { const hx = crateX(crate, t), hy = crateY(crate, t), gap = Math.hypot(claw.x - hx, claw.y - hy), off = offLine(turnAt(crate, t, from));
  const limit = bumps >= 3 ? LINED_HELP : crate.strap ? LINED_STRAP : LINED; const caught = gap <= REACH && off <= limit; return { caught, gap, precision: Math.round(gap * CM), off, backAfter: caught ? 0 : BACK }; }
// the claw follows the pointer; with the claw steadied it keeps beside the handle at the crate's own speed
export function follow(claw, aim, dt) { const dx = aim.x - claw.x, dy = aim.y - claw.y, d = Math.hypot(dx, dy), m = CLAW_SPEED * dt; return d <= m ? { ...aim } : { x: claw.x + dx / d * m, y: claw.y + dy / d * m }; }
export const steadied = (crate, t) => ({ x: crateX(crate, t) - BESIDE, y: crateY(crate, t) });

// Reach's repeat: one move of four seconds. It measures the turn as the crate arrives and closes at the last lined-up moment that this turn gives before the four seconds end
export function repeat(crate, tryNumber = 0) { const from = crate.strap ? strapStart(tryNumber) : 0, start = turnAt(crate, 0, from), per = crate.strap ? FLAPS[from] : TURN, rate = 360 / per;
  let t = ((180 - start % 180) % 180) / rate; while (t + 180 / rate <= REPEAT_SECONDS - 0.4) t += 180 / rate;
  const claw = { x: crateX(crate, t), y: crateY(crate, t) }, r = close(crate, t, claw, { from }); return { ...r, at: t, seconds: REPEAT_SECONDS, closest: r.caught ? null : { off: Math.round(r.off) } }; }
// the measures, kept apart for the hand and for the repeat: precision in centimetres (average), seconds on the stopwatch, collisions
export function measures() { const m = () => ({ catches: 0, sum: 0, seconds: 0, bumps: 0 }), S = { hand: m(), repeat: m() };
  return { S, tick: (who, dt) => { S[who].seconds += dt; }, bump: (who) => { S[who].bumps++; S[who].seconds += BACK; }, caught: (who, cm) => { S[who].catches++; S[who].sum += cm; },
    show: (who) => { const q = S[who]; return { precision: q.catches ? Math.round(q.sum / q.catches) : null, each: q.catches ? Math.round(q.seconds / q.catches) : null, seconds: Math.round(q.seconds), collisions: q.bumps }; } }; }
