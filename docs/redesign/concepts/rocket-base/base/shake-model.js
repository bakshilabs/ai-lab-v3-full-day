// Rocket Base: the parts of Kestrel's top half on the shake table (levels/2-shake-test/BRIEF.md, "The parts and how they behave").
// No three.js here. strength is 1, 2 or 3; way is 'U' (up and down), 'S' (side to side) or 'B' (both together).
//   partState(part, strength, way, braced)   'firm' | 'moved' | 'loose'
//   shake(strength, way, braces)             { states: { part: state }, held, loose: [parts] }
//   launchShake(braces)                      the long launch shake: strength 2, both together, longer, so that a part over its limit gives way
//   weight(braces)                           { steps, over } : each brace moves the needle one step; more than four is over the line
//   MEASURE                                  what Priya's gauge finds for a part that moved a little: millimetres and the part's limit
export const PARTS = ['antennaDish', 'hatch', 'cameraPod', 'cableBundle', 'solarHinge', 'pipeBracket', 'boltRing', 'fin'];
export const NEEDS_BRACE = ['antennaDish', 'solarHinge', 'pipeBracket', 'boltRing'];
export const MAX_BRACES = 4, BRACES = 6;
export const MEASURE = { pipeBracket: { mm: 2, limit: 1 }, cableBundle: { mm: 4, limit: 10 }, cameraPod: { mm: 1, limit: 1 } };
const T = {
  antennaDish: (s) => (s === 1 ? 'firm' : 'loose'),
  solarHinge: (s, w) => (s === 1 ? 'firm' : s === 2 ? (w === 'U' ? 'firm' : 'loose') : (w === 'U' ? 'moved' : 'loose')),
  pipeBracket: (s, w) => (s === 1 ? 'firm' : s === 2 ? (w === 'S' ? 'firm' : 'moved') : (w === 'S' ? 'moved' : 'loose')),
  cableBundle: (s) => (s === 1 ? 'firm' : 'moved'),
  hatch: () => 'firm',
  boltRing: (s, w) => (w === 'B' && s >= 2 ? 'loose' : 'firm'),
  cameraPod: (s) => (s === 3 ? 'moved' : 'firm'),
  fin: () => 'firm',
};
export const partState = (part, strength, way, braced = false) => (braced ? 'firm' : T[part](strength, way));
// "held" means held firm, or the cable bundle moving within its limit
const counts = (part, st) => st === 'firm' || (part === 'cableBundle' && st === 'moved');
export function shake(strength, way, braces = []) { const states = {}; for (const p of PARTS) states[p] = partState(p, strength, way, braces.includes(p));
  const loose = PARTS.filter((p) => states[p] === 'loose'); return { strength, way, states, loose, held: PARTS.filter((p) => counts(p, states[p])).length }; }
export function launchShake(braces = []) { const r = shake(2, 'B', braces);
  // a part over its limit gives way in the end: the fuel pipe bracket without a brace comes loose
  if (!braces.includes('pipeBracket')) r.states.pipeBracket = 'loose';
  r.loose = PARTS.filter((p) => r.states[p] === 'loose'); r.held = PARTS.filter((p) => counts(p, r.states[p])).length; r.launch = true; r.over = weight(braces).over; return r; }
export const weight = (braces = []) => ({ steps: braces.length, over: braces.length > MAX_BRACES });
