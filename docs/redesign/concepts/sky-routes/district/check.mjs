// Prints the kind of every square as a grid of letters, and the answers of the way-finding checks of SHARED-DISTRICT-BRIEF.md section 4.
// Run it with Node from this folder: node check.mjs
import { COLS, ROWS, kindAt, LETTER, PLACES, POINTS, SITES, AREAS, CLOSED, HEIGHTS, groundAt } from './layout.js';
import { cellOf, lineCells, findWay, areasCrossed } from './routes.js';
const head = '    ' + Array.from({ length: COLS }, (_, c) => String(c % 10)).join('');
console.log(head); for (let r = 0; r < ROWS; r++) console.log(String(r).padStart(3) + ' ' + Array.from({ length: COLS }, (_, c) => { const k = kindAt(c, r); return k ? LETTER[k] : ' '; }).join(''));
console.log('\nkey: ' + Object.entries(LETTER).map(([k, l]) => `${l} ${k}`).join(', ') + ', blank outside the plot');
const has = (list, [i, j]) => list.some(([a, b]) => a === i && b === j), say = (ok, text) => { console.log((ok ? 'yes ' : 'NO  ') + text); if (!ok) process.exitCode = 1; };
console.log('\nThe sites lie in the cells the direction gives:'); for (const s of SITES) say(cellOf(s.at[0], s.at[2]).join() === s.cell.join(), `site ${s.n} ${s.name} at ${s.at} is in cell ${cellOf(s.at[0], s.at[2])}`);
const L = POINTS.launch, S = POINTS.stops, line = (b) => lineCells(L, b);
console.log('\nWith nothing closed:');
say(has(line(S.west), [4, 7]), 'the straight line from the launch point to stops.west passes through cell (4, 7), the school');
say(has(line(S.lakeside), [10, 3]), 'the straight line to stops.lakeside passes through cell (10, 3), the lake');
say(has(line(S.oldTown), [10, 7]), 'the straight line to stops.oldTown passes through cell (10, 7), the aeroplanes\' way in');
for (const [n, b] of Object.entries(S)) say(!line(b).some((c) => has(CLOSED, c)), `the line to stops.${n} passes through no cell of CLOSED (cells ${line(b).map((c) => '(' + c + ')').join(' ')})`);
const five = [...AREAS.school, ...AREAS.lake, ...AREAS.planes];
console.log('\nWith the five cells of the three areas closed:');
for (const [n, b, lim] of [['west', S.west, 1.2], ['lakeside', S.lakeside, 1.35], ['oldTown', S.oldTown, 1.35]]) { const w = findWay(L, b, five);
  say(w && w.ratio < lim, `the way to stops.${n} has ratio ${w ? w.ratio.toFixed(3) : 'none'} (limit ${lim}); points ${w ? w.points.map((p) => '(' + p.map((v) => +v.toFixed(1)).join(', ') + ')').join(' ') : '-'}; areas crossed ${w ? JSON.stringify(areasCrossed(w.points)) : '-'}`); }
console.log('\nHeights', JSON.stringify(HEIGHTS), ' ground at the Hill Top', groundAt(-57, -33), ' on the second step', groundAt(-63, -40 + 4), ' at the Depot', groundAt(39, -9));
console.log('Places', Object.keys(PLACES).length, Object.entries(PLACES).map(([k, p]) => `${k} (${p.x}, ${p.z})`).join('; '));
