// How an invention is judged (DIRECTION.md section 3). One small piece of code works out every result from the parts the child chose,
// so what the child chooses truly changes what happens. It imports nothing, so that plain Node can run judge-check.mjs.
//
//   PARTS              every part and its numbers. kind is 'way', 'seat' or 'extra'
//   facts(inv)         the eight facts about an invention { lifts, holds, gentle, quiet, stairsFree, dry, fast, sparkly } and the numbers behind them
//                      inv: { wayUp, seat, extras: [ ... ] }; a missing way up or seat is null
//   meets(inv, rules)  true when the invention lifts him and holds him and keeps every rule on the card
//   breaks(inv, rules) the rules on the card that the invention breaks, in the order quiet, gentle, stairs, sparkly, fast
//   partBreaks(id, rule) whether one part breaks one rule by itself ('quiet', 'gentle', 'stairs'), as Idea Storm asks
//   ideaMisses(inv, rule) whether an idea misses 'sparkly' or 'fast' as a whole
//   egg(inv)           'whole', 'cracked' or 'smashed', from the bumps (Crash Test)
//   with(inv, change)  a copy of the invention with a change made: { wayUp } replaces the way up, { add }, { remove } or { swap: [off, on] }
export const PICKLE = 9;
export const PARTS = {
  // the six ways up
  balloons: { kind: 'way', name: 'The balloon bunch', carry: 8, bump: 0, loud: false, onStairs: false, fast: false },
  rockets: { kind: 'way', name: 'The rocket boosters', carry: 30, bump: 4, loud: true, onStairs: false, fast: true },
  spring: { kind: 'way', name: 'The giant spring', carry: 14, bump: 4, loud: false, onStairs: false, fast: true },
  crawler: { kind: 'way', name: 'The stair crawler', carry: 30, bump: 2, loud: true, onStairs: true, fast: false },
  carpet: { kind: 'way', name: 'The moving carpet', carry: 20, bump: 0, loud: false, onStairs: true, fast: false },
  hoist: { kind: 'way', name: 'The rope hoist', carry: 16, bump: 0, loud: false, onStairs: false, fast: false },
  // the five seats
  basket: { kind: 'seat', name: 'The wicker basket', weight: 1, hard: 1, holds: false, open: true },
  hammock: { kind: 'seat', name: 'The hammock', weight: 1, hard: 0, holds: false, open: true },
  bucket: { kind: 'seat', name: 'The bucket', weight: 2, hard: 2, holds: false, open: false, tooSmall: true },
  pod: { kind: 'seat', name: 'The kennel pod', weight: 3, hard: 0, holds: true, open: false },
  tub: { kind: 'seat', name: 'The tin tub', weight: 6, hard: 2, holds: true, open: false },
  // the seven extras; the umbrella and the low step are not Popper's parts (popper: false)
  cushion: { kind: 'extra', name: 'The cushion', weight: 1, soft: 2 },
  strap: { kind: 'extra', name: 'The safety strap', weight: 0 },
  bell: { kind: 'extra', name: 'The bell', weight: 0, loud: true },
  horn: { kind: 'extra', name: 'The horn', weight: 1, loud: true },
  glitter: { kind: 'extra', name: 'The glitter trail', weight: 1, sparkly: true },
  umbrella: { kind: 'extra', name: 'The umbrella', weight: 1, dry: true, popper: false },
  step: { kind: 'extra', name: 'The low step', weight: 0, noPlace: true, popper: false },
};
export const WAYS = ['balloons', 'rockets', 'spring', 'crawler', 'carpet', 'hoist'];
export const SEATS = ['basket', 'hammock', 'bucket', 'pod', 'tub'];
export const EXTRAS = ['cushion', 'strap', 'bell', 'horn', 'glitter', 'umbrella', 'step'];
export const POPPER_PARTS = [...WAYS, ...SEATS, ...EXTRAS.filter((e) => PARTS[e].popper !== false)];   // sixteen
export const RULES = ['quiet', 'gentle', 'stairs', 'sparkly', 'fast'];   // the rules a brief may hold when it leaves Crazy Brief
export const MAX_EXTRAS = 3;   // the low step uses none of the three places

const norm = (inv = {}) => ({ wayUp: inv.wayUp || null, seat: inv.seat || null, extras: [...new Set(inv.extras || [])] });
export const placesUsed = (inv) => norm(inv).extras.filter((e) => !PARTS[e].noPlace).length;
export function weight(inv) { const v = norm(inv); return PICKLE + (v.seat ? PARTS[v.seat].weight : 0) + v.extras.reduce((a, e) => a + PARTS[e].weight, 0); }
export function bumps(inv) { const v = norm(inv); const b = (v.wayUp ? PARTS[v.wayUp].bump : 0) + (v.seat ? PARTS[v.seat].hard : 0) - (v.extras.includes('cushion') ? 2 : 0); return Math.max(0, b); }
export function loudParts(inv) { const v = norm(inv); return [v.wayUp, v.seat, ...v.extras].filter((p) => p && PARTS[p].loud); }
export function facts(inv) { const v = norm(inv), way = v.wayUp ? PARTS[v.wayUp] : null, seat = v.seat ? PARTS[v.seat] : null, w = weight(v), b = bumps(v);
  const holds = !!seat && !seat.tooSmall && (seat.holds || (seat.open && v.extras.includes('strap')));
  return { lifts: !!way && w <= way.carry, holds, gentle: b <= 1, quiet: loudParts(v).length === 0, stairsFree: !way || !way.onStairs, dry: v.extras.includes('umbrella'),
    fast: !!way && way.fast, sparkly: v.extras.includes('glitter'), weight: w, carry: way ? way.carry : 0, bumps: b, loud: loudParts(v), lowStep: v.extras.includes('step') }; }
const KEEPS = { quiet: (f) => f.quiet, gentle: (f) => f.gentle, stairs: (f) => f.stairsFree, sparkly: (f) => f.sparkly, fast: (f) => f.fast };
export function breaks(inv, rules = []) { const f = facts(inv); return RULES.filter((r) => rules.includes(r) && !KEEPS[r](f)); }
export function meets(inv, rules = []) { const f = facts(inv); return f.lifts && f.holds && breaks(inv, rules).length === 0; }
// one part by itself: a loud part breaks quiet; a part with a bump or a hardness of 2 or more breaks gentle; a way up on the stairs breaks stairs free
export function partBreaks(id, rule) { const p = PARTS[id]; if (!p) return false;
  if (rule === 'quiet') return !!p.loud; if (rule === 'gentle') return (p.bump ?? 0) >= 2 || (p.hard ?? 0) >= 2; if (rule === 'stairs') return !!p.onStairs; return false; }
export function ideaMisses(inv, rule) { const f = facts(inv); if (rule === 'sparkly') return !f.sparkly; if (rule === 'fast') return !f.fast; return false; }
export const egg = (inv) => { const b = bumps(inv); return b <= 1 ? 'whole' : b <= 3 ? 'cracked' : 'smashed'; };
export function withChange(inv, ch = {}) { const v = norm(inv);
  if (ch.wayUp) v.wayUp = ch.wayUp; if (ch.seat) v.seat = ch.seat;
  if (ch.add && !v.extras.includes(ch.add)) v.extras.push(ch.add); if (ch.remove) v.extras = v.extras.filter((e) => e !== ch.remove);
  if (ch.swap) { const [off, on] = ch.swap; v.extras = v.extras.map((e) => (e === off ? on : e)); }
  return v; }
export { withChange as with };
// whether an extra can be added: a free place (the low step needs none) and the weight within what the way up can carry
export function canAdd(inv, id) { const v = norm(inv); if (v.extras.includes(id)) return false; if (!PARTS[id].noPlace && placesUsed(v) >= MAX_EXTRAS) return 'no place'; const f = facts(withChange(v, { add: id })); return f.lifts ? true : 'too heavy'; }
