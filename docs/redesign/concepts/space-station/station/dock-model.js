// Docking Duel without pictures (levels/3-docking-duel/BRIEF.md, "The numbers" and "The measures and the tank").
// The cross on the screen is at (x, y) centimetres from the crosshair, x to the right and y up, and drifts at (vx, vy) centimetres a second. It runs on its own clock.
export const TANK = 40, PUFF = 2, NEAR = 10, SLOW = 4, BUMPS = 3, BACK_TO = 12;
export const KINDS = { trainer: { from: 30, speed: 0.6, back: 4 }, strong: { from: 30, speed: 0.6, back: 4 }, angle: { from: 30, speed: 0.6, back: 4 }, real: { from: 30, speed: 1, back: 8 } };
const START = { trainer: [60, 30, 3, 1], strong: [55, -35, 5, -2], angle: [-80, 45, -1, 3], real: [60, 30, 1, 0.5] };
export const BLANKET = { x: -40, y: 0 };   // the bright corner of the blanket, measured from the cross
const len = Math.hypot;
export function approach(kind = 'trainer') { const K = KINDS[kind], [x, y, vx, vy] = START[kind];
  const S = { kind, x, y, vx, vy, m: K.from, t: 0, puffs: 0, tank: TANK, bumps: 0, approaches: 1, latched: false, ended: false, held: false, backing: 0, auto: kind === 'real', tookOverAt: null, prints: [], track: [[x, y]], marks: [], offset: null };
  S.left = () => S.m / K.speed + (S.backing > 0 ? S.backing : 0);
  // a click at (cx, cy) on the screen, in centimetres from the crosshair: the target slides from the click towards the crosshair
  S.puff = (cx, cy) => { if (S.ended || S.auto || S.held || S.tank <= 0) return false; const d = len(cx, cy); if (d < 1e-6) return false; S.vx -= cx / d * PUFF; S.vy -= cy / d * PUFF; S.puffs++; S.tank--; S.marks.push([S.x, S.y]);
    if (S.tank === 0 && !will(S)) { S.empty = true; S.ended = true; S.held = true; S.m = Math.max(S.m, BACK_TO); } return true; };
  // take over from Autodock. Nearer than 12 metres the craft first backs out to 12, where Autodock itself would hold, so that there is always time to fly
  S.takeOver = () => { if (!S.auto) return; S.auto = false; S.held = false; S.tookOverAt = Math.round(S.m); if (S.m < BACK_TO) { S.backing = (BACK_TO - S.m) * K.back / BACK_TO; S.m = BACK_TO; } S.vx *= 0.5; S.vy *= 0.5; S.plan = null; };
  S.step = (dt) => { if (S.ended || S.held) return; S.t += dt; if (S.backing > 0) { S.backing = Math.max(0, S.backing - dt); return; }
    if (S.auto) { const px = S.x, py = S.y, k = 1 - Math.exp(-dt * 0.45); S.x += (-BLANKET.x - S.x) * k; S.y += (-BLANKET.y - S.y) * k; S.vx = (S.x - px) / dt; S.vy = (S.y - py) / dt; } else { S.x += S.vx * dt; S.y += S.vy * dt; }
    S.m -= K.speed * dt; if (Math.floor(S.t * 4) !== Math.floor((S.t - dt) * 4)) S.track.push([S.x, S.y]); if (S.m > 1e-9) return; S.m = 0;
    const off = len(S.x, S.y); S.offset = Math.round(off); S.prints.push({ x: S.x, y: S.y, off: S.offset, latched: off <= NEAR && len(S.vx, S.vy) <= SLOW });
    if (off <= NEAR && len(S.vx, S.vy) <= SLOW) { S.latched = true; S.ended = true; return; }
    S.bumps++; S.plan = null; S.m = BACK_TO; S.backing = K.back; S.approaches++;
    if (S.auto) { if (S.bumps >= 2) { S.held = true; S.approaches--; } return; }
    if (S.bumps >= BUMPS) { S.ended = true; S.held = true; S.approaches--; return; }
    const d = off || 1, r = Math.min(off, 45); S.x = S.x / d * r; S.y = S.y / d * r; S.vx = S.x / (r || 1); S.vy = S.y / (r || 1); };   // out along the same line, with a small drift of 1 centimetre a second
  S.result = () => ({ docked: S.latched, accuracy: S.latched ? S.offset : null, seconds: Math.round(S.t), puffs: S.puffs, approaches: S.approaches, bumps: S.bumps });
  return S; }
const will = (S) => { const T = S.left(); return len(S.x + S.vx * T, S.y + S.vy * T) <= NEAR && len(S.vx, S.vy) <= SLOW; };   // the craft is already on its way to a latch

// Florence's guidance. She plans the puffs that bring the cross to the middle and stop it there, and shows one diamond at a time, at the place to click, when the puff is due.
// guide(S) gives { x, y } in centimetres from the crosshair, or null when no puff is due. A puff by hand makes her work the rest out again.
export const GAP = 0.8;   // the seconds she leaves between two of her diamonds
const two = (dx, dy, a, b) => { const D = len(dx, dy), c = Math.max(-1, Math.min(1, (a * a + D * D - b * b) / (2 * a * D || 1))), th = Math.atan2(dy, dx) + Math.acos(c); const u = [Math.cos(th) * a, Math.sin(th) * a]; return [u, [dx - u[0], dy - u[1]]]; };
// She has seen how long the child takes to answer a diamond (S.lag), and plans for that too
export function guide(S) { if (S.ended || S.auto || S.held || S.backing > 0) return null; const P = S.plan || (S.plan = { next: S.t, n: S.puffs, second: null, phase: 'go', arrive: null }); if (S.lag == null) S.lag = 0.5;
  if (P.n !== S.puffs) { const mine = P.shown && P.hit; P.hit = false; P.n = S.puffs; if (!mine) { S.plan = null; return guide(S); } S.lag = Math.min(3, S.t - P.at); P.shown = null; P.next = S.t + GAP; }
  if (P.shown) return P.shown; if (S.t < P.next - 1e-9) return null;
  const T = S.m / KINDS[S.kind].speed, lag = S.lag, show = (u) => { const d = len(...u) || 1, r = 26; P.at = S.t; return (P.shown = { x: -u[0] / d * r, y: -u[1] / d * r }); };
  if (P.second) { const u = P.second; P.second = null; P.phase = P.phase === 'go' ? 'coast' : 'done'; return show(u); }
  // the pair of puffs that puts the cross at the middle R seconds from now, or null when one puff straight at it comes first or no puff is needed
  const aim = (R) => { const dx = -(S.x + S.vx * R), dy = -(S.y + S.vy * R), D = len(dx, dy), a = PUFF * (R - lag), b = PUFF * Math.max(0, R - GAP - 2 * lag); return { dx, dy, D, a, b }; };
  if (P.phase === 'go') { if (P.arrive == null || P.arrive <= S.t) { let f = 0.5; while (f < 1 && (len(S.x, S.y) / (T * f) > 3.2 || aim(T * f).D > PUFF * 2.9 * T * f)) f += 0.05; P.arrive = S.t + T * Math.min(1, f); P.stop = f < 0.95; }
    const q = aim(P.arrive - S.t); if (q.D < 1) { P.phase = 'coast'; return null; } if (q.D > q.a + q.b) return show([q.dx, q.dy]); if (q.D < q.a - q.b) { P.phase = 'coast'; return null; }
    const [u, w] = two(q.dx, q.dy, q.a, q.b); P.second = w; return show(u); }
  // near the middle: the pair that stops the slide and leaves the cross exactly at the middle at contact
  if (P.phase === 'coast' && P.stop && S.t >= P.arrive - GAP / 2 - lag) { const q = aim(T); if (q.D < 1.5 && len(S.vx, S.vy) < 1) { P.phase = 'done'; return null; } if (q.D > q.a + q.b) return show([q.dx, q.dy]); if (q.D < q.a - q.b) { P.phase = 'done'; return null; } const [u, w] = two(q.dx, q.dy, q.a, q.b); P.second = w; return show(u); }
  // a last touch: one puff, straight at the middle, at the moment when it slides exactly as far as the cross would miss by
  if (P.phase !== 'go' && !(P.phase === 'coast' && P.stop)) { const q = aim(T); if (q.D > 0.7 && T > lag && T <= q.D / PUFF + lag && len(S.vx + q.dx / q.D * PUFF, S.vy + q.dy / q.D * PUFF) < 3.9) return show([q.dx, q.dy]); }
  return null; }
// the child clicks the diamond (a click within 6 centimetres of it counts as Florence's puff)
export function clickAt(S, x, y) { const P = S.plan; if (P && P.shown && len(x - P.shown.x, y - P.shown.y) <= 6) { P.hit = true; x = P.shown.x; y = P.shown.y; } return S.puff(x, y); }
