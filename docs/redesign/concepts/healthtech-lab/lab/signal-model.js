// What the band's sensor pads feel, in plain numbers (levels/1-signal-studio/BRIEF.md, "The numbers"). It draws nothing and plays nothing.
// A place is a number from 1 (at the wrist) to 8. It need not be whole: a pad that is held between two places feels what lies between them.
//   strength(move, place, who)            how strongly a pad there feels that movement, from 0 to 1
//   FUZZ_STEPS                            the fuzz of a strap at each of its ratchet steps, 0 (loose) to 3 (snug)
//   setup({ places, steps, filter })      a band as it is worn now;   read(set, move)   what the hand gets of one movement;   test(set)   all three and a rest
//   MOVES, movement(move, s)              the shape of each movement over the two seconds it takes: how far the hand has gone, and how strong the signal is
export const MOVES = ['open', 'close', 'turn'], PLACES = 8, ENOUGH = 0.6, SHAKY = 0.3;
export const BEST = { edie: { open: [2, 1], close: [5, 1], turn: [7, 1] }, paloma: { open: [1, 1], close: [4, 1], turn: [6, 0.8] } };   // [the best place, how strong it is there]
export const FUZZ_STEPS = [0.6, 0.45, 0.3, 0.15], LOOSE = 0, SNUG = 3;
export const FILTERS = { off: { fuzz: 1, open: 1, close: 1, turn: 1 }, light: { fuzz: 0.4, open: 1, close: 1, turn: 1 }, heavy: { fuzz: 0.1, open: 0.7, close: 0.7, turn: 0.4 } };
export const START = { places: [2, 4, 8], steps: [SNUG, LOOSE, SNUG], filter: 'off', who: 'edie' };

export function strength(move, place, who = 'edie') { const [best, top] = BEST[who][move], d = Math.abs(place - best); return top * (d <= 1 ? 1 - 0.5 * d : d <= 2 ? 0.5 - 0.4 * (d - 1) : 0.1); }
export const setup = (o = {}) => ({ places: [...(o.places || START.places)], steps: [...(o.steps || START.steps)], filter: o.filter || 'off', who: o.who || 'edie' });
export const fuzzOf = (set, i) => FUZZ_STEPS[set.steps[i]] * FILTERS[set.filter].fuzz;
export const feltBy = (set, i, move) => strength(move, set.places[i], set.who) * FILTERS[set.filter][move];
export const twitches = (set) => set.places.some((_, i) => fuzzOf(set, i) >= SHAKY - 1e-9);   // the hand moves while the person rests
// the hand reads each movement from whichever pad reads it most strongly
export function read(set, move) { let from = 0; for (let i = 1; i < set.places.length; i++) if (feltBy(set, i, move) > feltBy(set, from, move)) from = i; const k = feltBy(set, from, move), copied = k >= ENOUGH - 1e-9; return { from, strength: k, copied, shaken: copied && fuzzOf(set, from) >= SHAKY - 1e-9 }; }
export function test(set) { const r = MOVES.map((m) => read(set, m)), copied = r.filter((q) => q.copied).length; return { copied, missed: 3 - copied, twitches: (twitches(set) ? 1 : 0) + r.filter((q) => q.shaken).length, reads: r }; }

// ---- movements over time. Each takes two seconds; s is the seconds since it began ----------------------------------------------------------
const up = (a, b, s) => { const k = Math.max(0, Math.min(1, (s - a) / (b - a))); return k * k * (3 - 2 * k); };
export const SPAN = 2;
export function movement(move, s) { if (s < 0 || s >= SPAN) return { far: 0, signal: 0 }; if (move === 'turn') return { far: up(0.3, 0.62, s) - up(1.02, 1.42, s), signal: Math.exp(-(((s - 0.52) / 0.115) ** 2)) + 0.42 * Math.exp(-(((s - 1.2) / 0.1) ** 2)) };   // a turn is short and quick, so its bump is sharp
  return { far: up(0.25, 0.7, s) - up(1.25, 1.75, s), signal: (up(0.2, 0.5, s) - up(1.05, 1.5, s)) * (0.94 + 0.06 * Math.sin(s * 19)) }; }
// the very small movements of an arm that is resting: two soft beats close together, about once a second
export const resting = (t) => { const s = ((t % 1.05) + 1.05) % 1.05; return 0.075 * Math.exp(-(((s - 0.2) / 0.05) ** 2)) + 0.045 * Math.exp(-(((s - 0.42) / 0.06) ** 2)); };
