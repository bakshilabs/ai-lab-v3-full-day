// Mars Base: the three brain cards in the three jobs (levels/3-wrong-brain/BRIEF.md). Plain code, no drawing.
//   heat(card, line)    "Last night": { trace: [[hour, degrees] ...], decisions: [[hour, 'on' | 'off'] ...], switches, low, high, hours, wakes, mark, idris }
//   power(card, day)    day: 'sunny' | 'calm' | 'today': { trace: [[hour, battery] ...], decisions: [[hour, 'save']], saves, empty, left, dark, mark }
//   pump(card)          "This morning": { knocks, decisions, oiledAt, jams, mark }
// Hours run on after midnight: 25 is 01:00. card: 'line' | 'pattern' | 'tomorrow'
export const CARDS = ['line', 'pattern', 'tomorrow'], FOUND = { heat: 'pattern', power: 'line', pump: 'tomorrow' }, FOUND_LINE = { heat: 8, power: 3 };
const NIGHT = [21, 31], OUTSIDE = 6, START = 20;            // the Bunk Room's night, from 21:00 to 07:00; the cold outside draws the room towards 6
export const lineRange = [6, 24];
const swing = (low, high, n, from = START) => { const pts = [[NIGHT[0], from]], dec = [], step = (NIGHT[1] - NIGHT[0]) / (n + 1); for (let i = 1; i <= n; i++) { const h = NIGHT[0] + step * i, on = i % 2 === 1; dec.push([h, on ? 'on' : 'off']); pts.push([h, on ? low : high]); } pts.push([NIGHT[1], (low + high) / 2]); return [pts, dec]; };
export function heat(card, line = FOUND_LINE.heat) { let trace, decisions, idris;
  if (card === 'pattern') { [trace, decisions] = swing(12, 24, 14); idris = 'wakes'; }
  else if (card === 'tomorrow') { [trace, decisions] = swing(15, 25, 4); idris = 'turns'; }
  else { // the thermostat: the room cools until it crosses the line, and is then kept between the line and two degrees above it
    const L = line, cool = 0.28, warm = START < L, t0 = L <= OUTSIDE ? 99 : warm ? 0 : Math.log((START - OUTSIDE) / (L - OUTSIDE)) / cool, hours = L >= 15 ? Math.min(9.5, L - 13) : 0.2 * (L - OUTSIDE);
    trace = [[NIGHT[0], START]]; decisions = [];
    if (t0 > 10) for (let i = 1; i <= 10; i++) trace.push([NIGHT[0] + i, OUTSIDE + (START - OUTSIDE) * Math.exp(-cool * i)]);
    else { for (let k = 1; k <= 4; k++) { const t = (t0 * k) / 5; if (t0 > 0.3) trace.push([NIGHT[0] + t, OUTSIDE + (START - OUTSIDE) * Math.exp(-cool * t)]); }
      const rest = 10 - t0, n = 4, on = hours / n, off = (rest - hours) / n; let h = NIGHT[0] + t0; for (let i = 0; i < n; i++) { if (i || !warm) trace.push([h, L]); decisions.push([h, 'on']); h += on; trace.push([h, L + 2]); decisions.push([h, 'off']); h += off; } trace.push([NIGHT[1], L]); }
    idris = L <= 14 ? 'cold' : L <= 17 ? 'hat' : L <= 20 ? 'sleeps' : 'hot'; }
  const onAt = decisions.filter((d) => d[1] === 'on').map((d) => d[0]), offAt = decisions.filter((d) => d[1] === 'off').map((d) => d[0]); let hours = 0; onAt.forEach((a, i) => (hours += (offAt[i] ?? NIGHT[1]) - a));
  const seen = trace.filter(([h]) => h >= (onAt[0] ?? NIGHT[1])).map((p) => p[1]), low = Math.min(...seen), high = Math.max(...seen);   // the swing of the room once the brain has begun to act
  return { card, line: card === 'line' ? line : null, trace, decisions, switches: decisions.length, low, high, hours: Math.round(hours * 10) / 10, wakes: card === 'pattern' ? 4 : 0, idris, mark: { wakes: 'cross', cold: 'cross', turns: 'dash', hat: 'dash', hot: 'dash', sleeps: 'tick' }[idris] }; }

const DUSK = 19, DAWN = 30.5;                               // from 19:00 until 06:30
export function power(card, day, line = FOUND_LINE.power) {
  if (day === 'sunny') return { card, day, trace: [[7, 4], [13, 10], [19, 10]], decisions: [], saves: null, empty: null, left: 10, dark: 0, mark: 'tick' };   // the sun fills the battery, and no brain has anything to do
  let b = day === 'today' ? 6 : 10; const trace = day === 'today' ? [[13, 8], [DUSK, 6]] : [[DUSK, 10]], empties = DUSK + b; let saves = null, empty = null; const decisions = [];
  const wants = (h, v) => (card === 'line' ? v <= line : card === 'pattern' ? day === 'calm' && h >= 26 : empties < DAWN);   // the Pattern brain saves from 02:00, as on every night it has seen; today looks like none of them. The Tomorrow brain has worked out when the battery would be empty
  const reckoned = card === 'tomorrow' && empties < DAWN ? { at: 15, empties } : null;
  for (let h = DUSK; h < DAWN; h += 0.5) { if (saves === null && b > 0 && wants(h, b)) { saves = h; decisions.push([h, 'save']); } b = Math.max(0, b - (saves === null ? 0.5 : 0.25)); trace.push([h + 0.5, b]); if (b <= 0 && empty === null) empty = h + 0.5; }
  const dark = empty === null ? 0 : DAWN - empty; return { card, day, trace, decisions, saves, reckoned, empty, left: b, dark, mark: dark > 0 ? 'cross' : card === 'line' && day === 'calm' && saves !== null && saves <= 23 ? 'dash' : 'tick' }; }   // a line so high that the card saves by 23:00 on an ordinary night leaves the rooms dim all evening: a dash

export const KNOCK = 4, KNOCK_LINE = 7;                     // three knocks and a pause, every minute, none of them growing
export function pump(card) { const knocks = []; for (let m = 0; m < 60; m++) for (const s of [0, 5, 10]) knocks.push([m + s / 60, KNOCK]);
  const oiledAt = card === 'line' ? (knocks.find((k) => k[1] >= KNOCK_LINE) || [null])[0] : card === 'tomorrow' ? (knocks[knocks.length - 1][1] > knocks[0][1] ? 10 : null) : knocks.length >= 30 && knocks.every((k, i) => i % 3 !== 0 || Math.abs(knocks[i + 2][0] - k[0] - 10 / 60) < 1e-9) ? 10 : null;
  return { card, knocks: oiledAt === null ? knocks : knocks.filter((k) => k[0] < oiledAt), decisions: oiledAt === null ? [] : [[oiledAt, 'oil']], oiledAt, jams: oiledAt === null, mark: oiledAt === null ? 'cross' : 'tick' }; }
export const hourText = (h) => { const m = Math.round((((h % 24) + 24) % 24) * 60); return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; };
