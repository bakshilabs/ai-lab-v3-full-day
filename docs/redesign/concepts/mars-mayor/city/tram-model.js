// Mars Mayor, level 3: the week of trams (levels/3-resident-revolt/BRIEF.md). who: 'a' most riders, 'b' most say pleased, 'c' nobody over 15 minutes; night: 'a' none, 'b' with the bell, 'c' quiet
//   week(who, night)   { waits: { square, green, night, far }, pleased, count: { n, of, id }, marks: { run, share, trust }, atNight }
export const RIDERS = { square: 30, green: 12, night: 10, far: 6 }, ALL = 58;
export const STOPS = ['square', 'green', 'night', 'far'];
const WAITS = { a: [3, 9, 14, 55], b: [2, 12, 20, 70], c: [6, 10, 12, 15] }, PLEASED = { a: 40, b: 48, c: 44 }, COST = { a: 4, b: 6, c: 0 };
export function week(who = 'a', night = 'a') { const w = Object.fromEntries(STOPS.map((s, i) => [s, WAITS[who][i]])), pleased = PLEASED[who] - COST[night];
  // The strip's count for 'b' is the riders who were pleased, so it is the same figure as the row of heads (WRITERS-NOTES.md: the brief's 40 disagreed with its own table)
  const under = STOPS.reduce((s, k) => s + (w[k] < 10 ? RIDERS[k] : 0), 0), within = STOPS.filter((k) => w[k] <= 15).length, count = who === 'a' ? { id: 'under10', n: under, of: ALL } : who === 'b' ? { id: 'pleased', n: pleased, of: ALL } : { id: 'within15', n: within, of: 4 };
  const marks = { run: who === 'b' ? 'dash' : 'tick', share: who === 'c' ? (night === 'a' ? 'dash' : 'tick') : 'cross', trust: night === 'c' ? 'tick' : 'dash' };
  return { who, night, waits: w, pleased, of: ALL, count, marks, best: Object.values(marks).every((m) => m === 'tick'), atNight: { a: 'walks', b: 'wakes', c: 'quiet' }[night] }; }
export const revises = (kept, heard, opened) => (kept.who !== 'a' || kept.night !== 'a') && (heard.includes('tomas') || heard.includes('jo') || opened.includes('far') || opened.includes('night')) && week(kept.who, kept.night).marks.share === 'tick';   // revolt.revise
