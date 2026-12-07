// Prints the grid of Riverbend Reserve and checks the layout against ../DIRECTION.md section 3.
// Run it with Node from anywhere:  node check.mjs          (add --weed to print the carpet of weed at every size as well)
// It checks that every named place and every fixed point of the machines is on land or water as it should be, that no two named places
// are closer than two squares, and that the river is unbroken from row 0 to the sea. It ends with "All checks pass." or a list of faults.
import { COLS, ROWS, SQ, toWorld, kindAt, waterAt, PLACES, CAMERAS, BUOYS, SAMPLES, weedCells, river, TILE, U, V } from './layout.js';
const LETTER = { meadow: 'm', wood: 'W', wetwood: 'X', reeds: 'r', marsh: 'h', dune: 'D', sand: 's', water: '~', pool: 'o', path: '.', boardwalk: '=' };
const faults = [], notes = [];
console.log('The reserve, one letter for each square (north at the top):');
console.log('    ' + Array.from({ length: COLS }, (_, c) => (c % 10)).join(''));
for (let r = 0; r < ROWS; r++) { let line = String(r).padStart(2) + '  '; for (let c = 0; c < COLS; c++) line += LETTER[kindAt(c, r)] || '?'; console.log(line); }
console.log("Letters: m meadow, W wood, X wet wood, r reeds, h marsh, D dune, s sand, ~ water, o pool, . path, = boardwalk\n");

// every place on what it should be on
const near = (c, r, n) => { for (let dc = -n; dc <= n; dc++) for (let dr = -n; dr <= n; dr++) { const [x, z] = toWorld(c + dc, r + dr); if (waterAt(x, z) > 0) return true; } return false; };
const isWater = (x, z) => waterAt(x, z) > 0;
function test(name, sq, x, z, on) { const wet = isWater(x, z), [c, r] = sq;
  const ok = on === 'water' ? wet : on === 'land' ? !wet : on === 'edge' ? !wet && near(c, r, 1) : on === 'near' ? !wet && near(c, r, 2) : true;
  if (!ok) faults.push(`${name} at column ${c}, row ${r} should be on ${on} but is ${wet ? 'water' : 'land'}.`); return ok; }
for (const p of Object.values(PLACES)) test(p.name, p.sq, p.x, p.z, p.on);
for (const set of [CAMERAS, BUOYS, SAMPLES]) for (const p of Object.values(set)) test(p.name, p.sq, p.x, p.z, p.on);

// no two named places closer than two squares. The direction itself places three pairs side by side; they are listed as notes, not faults
const GIVEN = new Set(['The Fork|The angler\'s jetty', 'The Footbridge|The Old Pipe', 'The Footbridge|The Boathouse Lab']);
const list = Object.values(PLACES);
for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) { const a = list[i], b = list[j], d = Math.max(Math.abs(a.sq[0] - b.sq[0]), Math.abs(a.sq[1] - b.sq[1]));
  if (d < 2) { const k = `${a.name}|${b.name}`, k2 = `${b.name}|${a.name}`; if (GIVEN.has(k) || GIVEN.has(k2)) notes.push(`${a.name} and ${b.name} are in neighbouring squares, as the direction places them.`); else faults.push(`${a.name} and ${b.name} are closer than two squares.`); } }

// the river unbroken from row 0 to the sea: walk down the middle line and find water at every step
for (let v = 0.05; v < ROWS + 1; v += 0.1) { const r = river(v); if (!isWater(U(r.u), V(v))) { faults.push(`The river is broken at row ${v.toFixed(1)}.`); break; } }
// the pool is seven squares wide and the estuary ten
const width = (v) => { let n = 0; for (let u = 0; u < COLS; u += 0.05) if (isWater(U(u), V(v))) n++; return n * 0.05; };
console.log(`The river is ${width(4.5).toFixed(1)} squares wide at the Upper Riffle, ${width(14.9).toFixed(1)} at Kingfisher Pool and ${width(23.5).toFixed(1)} at the estuary.`);

if (process.argv.includes('--weed')) for (const size of [1, 3, 5, 'grown', 'patch']) { const cells = new Set(weedCells(size).map(([x, z]) => `${Math.floor(x / TILE)},${Math.floor(z / TILE)}`));
  console.log(`\nThe carpet of weed at size ${size} (${cells.size} cells of ${TILE} units; # weed, o open water):`);
  for (let z = V(12); z < V(20.5); z += TILE) { let line = '  '; for (let x = U(12); x < U(21.5); x += TILE) { const k = `${Math.floor((x + 0.75) / TILE)},${Math.floor((z + 0.75) / TILE)}`; line += cells.has(k) ? '#' : waterAt(x + 0.75, z + 0.75) > 0 ? 'o' : ' '; } console.log(line); } }
for (const n of notes) console.log('Note: ' + n);
if (faults.length) { console.log('\nFaults:'); for (const f of faults) console.log('  ' + f); process.exit(1); } else console.log('\nAll checks pass.');
