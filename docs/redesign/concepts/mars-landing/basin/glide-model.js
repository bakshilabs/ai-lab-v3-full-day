// The glide of Dust Storm (levels/4-dust-storm/BRIEF.md). It is worked out second by second, so a level calls step() once a second or in parts of one
export const GLIDE = { from: 6000, to: 1000, sink: 25, seconds: 200, good: 200, reach: 2000, pull: 50, both: 1000 / 60, beady: 2000 / 60 };
export const SETS = { 1: { neighbour: 4500, first: 3000 }, 2: { neighbour: 5000, first: 4000, both: 2000 / 60 }, 3: { neighbour: 4500, first: 3000, band: [3000, 2000] } };   // heights at which the dust arrives; band: a thin veil over the second choice
export const CARDS = [{ clock: '12:40', height: 6000 }, { clock: '12:50', height: 3000 }, { clock: '13:00', height: 1500 }];
export const heightAt = (s) => Math.max(GLIDE.to, GLIDE.from - GLIDE.sink * s), secondsAt = (h) => (GLIDE.from - h) / GLIDE.sink;
export const dustOver = (set, aim, h) => { const S = SETS[set]; return aim === 'neighbour' ? h <= S.neighbour : aim === 'first' ? h <= S.first : !!S.band && h <= S.band[0] && h > S.band[1]; };
export const canReach = (aim, h) => aim !== 'second' || h > GLIDE.reach;
// how thick the dust looks at the window, 0 to 1: gradually between the heights, never in a jump
export const thickness = (set, h) => { const S = SETS[set], a = S.first + 900, b = 1500; return h >= a ? 0 : h <= b ? 1 : (a - h) / (a - b); };
// state: { t, aim: 'first' | 'second', lever: 'lens' | 'both' | 'dish', off: metres from the aim }
export const begin = (set = 1, at = 0) => ({ set, t: at, aim: 'first', lever: 'both', off: 0 });
export function step(q, dt = 1) { const h = heightAt(q.t); if (dustOver(q.set, q.aim, h)) { if (q.lever === 'dish') q.off = Math.max(0, q.off - GLIDE.pull * dt); else q.off += (q.lever === 'lens' ? GLIDE.beady : SETS[q.set].both || GLIDE.both) * dt; } q.t += dt; return q; }
export const judge = (q) => ({ off: Math.round(q.off), good: q.off <= GLIDE.good, aim: q.aim });
// a glide with its choices: [{ at: seconds, lever }, { at: seconds, aim }]
export function glide(set, choices = [], from = 0) { const q = begin(set, from), log = []; while (q.t < GLIDE.seconds) { for (const c of choices) if (c.at === q.t) { if (c.lever) q.lever = c.lever; if (c.aim && canReach(c.aim, heightAt(q.t))) { q.aim = c.aim; q.off = 0; } } step(q, 1); log.push(q.off); } return { ...judge(q), log }; }
export const AGAIN_FROM = 60;                                            // a failed approach is flown again from 4,500 metres
// what Beady's screen says as the dust comes. clear: the reading in clear air, from zones-model.js or LONGRIDGE
export const LONGRIDGE = { safe: false, confidence: 86 };
export function beadyAt(set, place, h, clear) { if (place === 'front') return { safe: true, confidence: 99 }; if (!dustOver(set, place, h)) return { ...clear };
  if (place === 'first') return { safe: true, confidence: 98 }; const s = (SETS[set].neighbour - h) / GLIDE.sink, a = clear.safe ? clear.confidence : 50; return { safe: true, confidence: Math.round(a + (97 - a) * Math.min(1, s / 10)) }; }
