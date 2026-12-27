// Rover Rescue: where a rover is and what it does, worked out from the clock. Plain code, no drawing.
//   run(round, sends, until)   round 1 is Pebble, round 2 is Tumble. sends: [{ at: seconds, stamp: ['A'], plan: 'back' | 'marked' | 'wait' | null, by: 'beam' | 'kite', go: true for Idris's horn, tow: true }]
//                              gives the rover at that second: { post, road: 'main' | 'good' | 'bad', state: 'rolling' | 'question' | 'back' | 'waiting' | 'stopped' | 'sand' | 'arrived', board: [orders not cancelled], end, log }
//   end   'ridge' | 'turned' | 'sand' | 'stranded' for Pebble and 'back' | 'sand' | 'stranded' for Tumble, or null while it is not over;   mark(round, end)   tick | dash | cross
//   ring(round, sends, now, by)   where the rover will be when a message sent now arrives: { post, road, at }
//   kiteUp(seconds)   Kite is overhead from the moment Tumble reaches post 8;   left(state, round)   posts before the hazard, or null on the safe road
// Posts are counted along the road the rover is on: 1 to 10 to the fork, and then on (C1 is 11, D8 is 18).
export const ROUND = {
  1: { rover: 'Pebble', from: 2, every: 6, fork: 10, sand: 13, end: 14, letter: 'C', newest: ['A', 'B'], bad: 'A', good: 'B', beam: 12 },
  2: { rover: 'Tumble', from: 4, every: 5, fork: 10, sand: 18, end: 18, letter: 'D', newest: ['C', 'D'], bad: 'C', good: 'D', beam: 12, kite: 15, kiteFrom: 8 } };
export const ORDERS = {
  A: { rover: 'Pebble', road: 'canyon track', time: '14:30', urgent: true, crest: true, from: 'house', route: [['canyon', '14:30', 'sky'], ['crater', '14:33'], ['garage', '14:34']], real: false },
  B: { rover: 'Pebble', road: 'ridge road', time: '13:50', urgent: false, crest: true, from: 'house', route: [['house', '13:50'], ['crater', '13:51'], ['garage', '13:52']], real: true },
  C: { rover: 'Tumble', road: 'dune cut', time: '15:58', urgent: false, crest: true, from: 'house', route: [['far', '15:58', 'sky'], ['well', '15:59'], ['north', '16:00']], real: false },
  D: { rover: 'Tumble', road: 'marked road', time: '15:40', urgent: false, crest: true, from: 'house', route: [['house', '15:40'], ['north', '15:42']], real: true } };
export const kiteUp = (sec) => sec >= (ROUND[2].kiteFrom - ROUND[2].from) * ROUND[2].every;
const EPS = 1e-9;
export function run(round, sends = [], until = Infinity) { const R = ROUND[round], v = 1 / R.every, S = { post: R.from, road: 'main', state: 'rolling', board: [...R.newest], end: null, turned: false, questioned: false, told: null, t: 0, log: [] };
  let lost = round === 2 ? 0 : 1; const mail = [...sends].sort((a, b) => a.at - b.at).map((m) => { if (m.go || m.tow) return { ...m, lands: m.at }; if (lost === 0) { lost = 1; return { ...m, lands: Infinity, lost: true }; } return { ...m, lands: m.at + (m.by === 'kite' ? R.kite : R.beam) }; });
  const say = (what) => S.log.push({ t: S.t, post: S.post, what }), top = () => S.board[0];
  const land = (m) => { if (S.end === 'sand' || (S.end && !m.go)) return; for (const s of m.stamp || []) S.board = S.board.filter((o) => o !== s); say('message'); if (m.stamp && m.stamp.length) S.told = null;
    if (m.go) { if (S.state === 'waiting' && top() === R.good) { S.state = 'rolling'; S.road = 'good'; S.post = R.fork; } return; }
    if (m.plan === 'back' || m.back) { if (S.road === 'bad') { S.state = 'back'; S.turned = true; } else S.state = 'waiting'; return; }
    if (m.plan === 'wait') { S.state = 'stopped'; if (S.road !== 'good') S.end = 'stranded'; return; }
    if (m.plan === 'marked') { if (S.road === 'bad') { S.state = 'question'; S.questioned = true; } else S.board = [R.good]; return; }
    if (!S.board.length) { S.state = 'stopped'; S.end = 'stranded'; return; }
    if (S.road === 'bad' && top() === R.good) { S.state = 'question'; S.questioned = true; } };
  let i = 0; for (let guard = 0; guard < 200; guard++) { const next = i < mail.length ? mail[i].lands : Infinity; if (next === Infinity && i < mail.length) { i++; continue; }
    // the next thing that happens on the road
    let ev = Infinity, what = null; if (S.state === 'rolling') { if (S.road === 'main') { ev = S.t + (R.fork - S.post) * R.every; what = 'fork'; } else if (S.road === 'bad') { ev = S.t + (R.sand - S.post) * R.every; what = 'sand'; } else { ev = S.t + (R.end - S.post) * R.every; what = 'arrived'; } } else if (S.state === 'back') { ev = S.t + (S.post - R.fork) * R.every; what = 'home'; }
    const at = Math.min(next, ev, until); if (at === Infinity) break; const dp = (at - S.t) * v; if (S.state === 'rolling') S.post += dp; if (S.state === 'back') S.post -= dp; S.t = at; if (at === until && next > until && ev > until) break;
    if (next <= ev + EPS && next <= until) { land(mail[i++]); continue; }   // a message that lands as the rover reaches the place is in time
    if (ev > until) break; S.post = Math.round(S.post);
    if (what === 'fork') { S.road = top() === R.bad ? 'bad' : 'good'; say(S.road === 'bad' ? 'bad road' : 'good road'); }
    if (what === 'sand') { S.state = 'sand'; S.end = 'sand'; say('sand'); }
    if (what === 'home') { S.road = 'main'; if (round === 1 && top() === R.good) { S.state = 'rolling'; S.road = 'good'; } else S.state = 'waiting'; say('home'); }
    if (what === 'arrived') { S.state = 'arrived'; S.end = round === 1 ? (S.turned ? 'turned' : 'ridge') : S.turned ? 'back' : 'marked'; say('arrived'); break; } }
  if (until === Infinity && !S.end && (S.state === 'question' || S.state === 'waiting' || S.state === 'stopped')) S.end = 'stranded'; return S; }
export const mark = (round, end) => (end === 'sand' || end === 'stranded' ? 'cross' : round === 1 && end === 'turned' ? 'dash' : 'tick');
export function ring(round, sends, now, by = 'beam') { const R = ROUND[round], at = now + (by === 'kite' ? R.kite : R.beam), S = run(round, sends, at); return { post: S.post, road: S.road, at }; }
export const secondsAt = (round, post) => (post - ROUND[round].from) * ROUND[round].every;
export const left = (S, round) => (S.road === 'good' ? null : Math.max(0, Math.ceil(ROUND[round].sand - S.post - EPS)));
export const postName = (round, post) => { const p = Math.floor(post + EPS); return p <= 10 ? String(p) : `${ROUND[round].letter}${p - 10}`; };
