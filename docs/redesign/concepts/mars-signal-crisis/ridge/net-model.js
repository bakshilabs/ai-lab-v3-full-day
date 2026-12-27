// Signal Chase: how a message spreads through the network and what every place's tape then holds. Plain code, no drawing.
//   spread(place, minute)    a message enters at one place at one minute (minutes since midnight). Every place passes on the first copy it receives, once, to every neighbour except the one it
//                            came from. Gives { first: { place: minute }, tapes: { place: [{ at, from, bars }] } } with every copy that arrived, the earliest first. from 'sky' is the place's own sky bowl
//   test(play, flag)         plays the message forward from a flag at that place's own first time, and compares it with the first line of all eleven tapes: { flag, start, matched, places: { id: { tape, bead, same } }, arrivedElsewhere }
//   PLAYS[1 | 2]             the message of each play;  KITE  the times when Kite is overhead, in minutes;  hm(minute)  14:30
import { NET, BEAMS, SKY_BARS } from './layout.js';
export const PLAYS = { 1: { at: 'canyon', minute: 14 * 60 + 30, reached: 'garage' }, 2: { at: 'far', minute: 9 * 60 + 12, reached: 'garage' } };
export const KITE = [[13 * 60 + 5, 13 * 60 + 25], [15 * 60 + 5, 15 * 60 + 25]];
export const hm = (m) => `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
export const neighbours = (id) => BEAMS.filter((b) => b[0] === id || b[1] === id).map(([a, b, min, bars]) => ({ id: a === id ? b : a, min, bars }));
export const kiteOver = (m) => KITE.some(([a, b]) => m >= a && m <= b);
export function spread(place, minute, { sky = true } = {}) { const tapes = Object.fromEntries(NET.map((n) => [n, []])), first = {}, queue = [{ at: minute, to: place, from: sky ? 'sky' : 'flag', bars: SKY_BARS, n: 0 }]; let n = 1;
  while (queue.length) { queue.sort((a, b) => a.at - b.at || b.bars - a.bars || a.n - b.n); const c = queue.shift(); tapes[c.to].push({ at: c.at, from: c.from, bars: c.bars }); if (first[c.to] !== undefined) continue; first[c.to] = c.at;   // two copies in the same minute: the stronger one is written first
    for (const q of neighbours(c.to)) if (q.id !== c.from) queue.push({ at: c.at + q.min, to: q.id, from: c.to, bars: q.bars, n: n++ }); }
  return { first, tapes }; }
export function test(play, flag) { const P = PLAYS[play], real = spread(P.at, P.minute), start = real.first[flag], bead = spread(flag, start, { sky: false }), places = {}; let matched = 0;
  for (const id of NET) { const same = real.first[id] === bead.first[id]; if (same) matched++; places[id] = { tape: real.first[id], bead: bead.first[id], same }; }
  return { flag, start, end: Math.max(...Object.values(bead.first)), matched, places, arrivedElsewhere: real.tapes[flag][0].from !== 'sky' }; }
// the trail that the earliest copies give, from a place back to the sky
export function trail(play, from = PLAYS[play].reached) { const P = PLAYS[play], T = spread(P.at, P.minute).tapes, out = [from]; for (let id = from; T[id][0].from !== 'sky';) { id = T[id][0].from; out.push(id); } return out; }
