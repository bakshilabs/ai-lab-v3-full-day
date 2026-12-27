// Level 5, the final challenge: five wishes and four places in the Square (levels/5-final-challenge/BRIEF.md).
// A square is four places from west to east, each a piece or null. Places 1 and 4 are beside the paths where people pass.
//   moods(square)             { wilf, novak, amir, halima, tovi }: 2 glad, 1 all right, 0 not happy;  why(square)  what spoils or lessens a piece
//   forWishes(cards, square)  Florence's proposal for the wishes on her slip (pieces, or the neighbours who asked), with the pieces she moved and why
//   another(i)                with all five wishes, one proposal for each neighbour waiting;  waits(square)  whose piece is not there
export const PIECES5 = ['bench', 'play', 'stall', 'garden', 'bikes'], OWNER = { bench: 'wilf', play: 'novak', stall: 'amir', garden: 'halima', bikes: 'tovi' }, WISH = { wilf: 'bench', novak: 'play', twins: 'play', amir: 'stall', halima: 'garden', tovi: 'bikes' };
const next = (a, x, y) => { const i = a.indexOf(x), j = a.indexOf(y); return i >= 0 && j >= 0 && Math.abs(i - j) === 1; };
export const why = (a) => ({ playGarden: next(a, 'play', 'garden'), playBikes: next(a, 'play', 'bikes'), stallIn: [1, 2].includes(a.indexOf('stall')), bikesIn: [1, 2].includes(a.indexOf('bikes')) });
export function moods(a) { const w = why(a), m = {}; for (const p of PIECES5) m[OWNER[p]] = a.includes(p) ? 2 : 1; if (w.stallIn) m.amir = 1; if (w.bikesIn) m.tovi = 1; if (w.playGarden) m.halima = 0; if (w.playBikes) m.novak = 0; return m; }
export function perms(arr, k) { if (!k) return [[]]; const o = []; arr.forEach((x, i) => { for (const r of perms(arr.filter((_, j) => j !== i), k - 1)) o.push([x, ...r]); }); return o; }
const cmp = (x, y) => { for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return x[i] - y[i]; return 0; };
export function best(pieces, square = [null, null, null, null]) { let b = null, bs = null; for (const pl of perms([0, 1, 2, 3], pieces.length)) { const a = [null, null, null, null]; pieces.forEach((p, i) => { a[pl[i]] = p; }); const m = moods(a); if (pieces.some((p) => m[OWNER[p]] === 0)) continue;
    const s = [-pieces.filter((p) => m[OWNER[p]] === 2).length, pieces.filter((p) => square.includes(p) && square.indexOf(p) !== a.indexOf(p)).length, ...pl]; if (!bs || cmp(s, bs) < 0) { bs = s; b = a; } } return b; }
export const waits = (a) => PIECES5.filter((p) => !a.includes(p)).map((p) => OWNER[p]);
export const another = (i, square) => { const w = PIECES5[((i % 5) + 5) % 5], a = best(PIECES5.filter((p) => p !== w), square); return { places: a, waits: OWNER[w], moods: moods(a) }; };
export function forWishes(cards, square = [null, null, null, null]) { const ps = [...new Set(cards.map((c) => WISH[c] || c))]; if (ps.length > 4) return { ...another(PIECES5.indexOf(ps[4]), square), five: true, moved: [] };
  const a = best(ps, square); return { places: a, moods: moods(a), emptyLeft: 4 - ps.length, moved: ps.filter((p) => square.includes(p) && square.indexOf(p) !== a.indexOf(p)).map((p) => ({ piece: p, from: square.indexOf(p) + 1, to: a.indexOf(p) + 1 })) }; }
