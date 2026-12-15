// Proves the results that must come out of Guest Pass Dash (BRIEF.md, "Results that must come out"), over every set of bands.
//   node passes-check.mjs        prints each result and "all proved", or the first one that fails
import { afternoon, visit, VISITORS, WIDTHS, LENGTHS, FIT, JUNO } from './passes.js';
import { passesClues, levelCards, MOST } from '../../house/nook.js';

let bad = 0; const ok = (c, words) => { console.log(c ? 'proved ' : 'FAILED ', words); if (!c) bad++; };
const BANDS = WIDTHS.flatMap((width) => LENGTHS.map((length) => ({ width, length })));
// every set of six bands: 9 to the power 6 is 531441, which a plain run gets through in a few seconds
function* everySet() { const idx = new Array(6).fill(0); for (;;) { yield Object.fromEntries(VISITORS.map((id, i) => [id, BANDS[idx[i]]])); let k = 0; while (k < 6 && ++idx[k] === BANDS.length) { idx[k] = 0; k++; } if (k === 6) return; } }

const fit = afternoon(FIT);
ok(fit.served === 6 && fit.wandered === 0 && fit.always === 0 && fit.clues.length === 0 && fit.mark === 'g', 'With the fitting band for everyone, all six get what they came for, nobody goes where they did not need to go, no band works next week, and no clue card is added.');
const juno = afternoon({ ...FIT, trolley: JUNO });
ok(juno.clues.includes('trolley-map') && juno.tuesday.includes('trolley') && juno.served === 6 && juno.wandered === 1 && juno.always === 1, "With Juno's first band left on Trolley and fitting bands for the rest, trolley-map is added and Trolley comes in next Tuesday (6 served, 1 wandered, 1 always).");
ok(LENGTHS.every((length) => visit('pop', { width: 'broad', length }).clue === 'drone-photos') && LENGTHS.every((length) => visit('pop', { width: 'thin', length }).clue === null), 'A broad band on Pop adds drone-photos. A thin band on Pop never does.');
ok(['mabel', 'cousins'].every((id) => WIDTHS.every((width) => { const x = visit(id, { width, length: 'short' }); return x.sentAway && !x.served; })), 'Any party guest with "A short visit" is sent away at 13:50.');
ok(BANDS.every((b) => { const x = visit('dot', b); return x.stops.every((s) => s.room === 'hall' || s.room === 'kitchen') && x.stops.some((s) => s.room === 'kitchen' && s.act === 'job') && !x.wandered; }), 'Dot goes only to the kitchen and home with every band.');
let most = 0, least = 9, agree = true, n = 0;
for (const set of everySet()) { const d = afternoon(set); n++; most = Math.max(most, d.clues.length); least = Math.min(least, d.clues.length);
  // the shared house's own model of the cards must say the same
  const house = levelCards('passes', passesClues(set)); if (house.length !== d.clues.length || house.some((c) => !d.clues.includes(c))) agree = false; }
ok(most <= MOST.passes && most === 2 && least === 0, `No set of bands adds more than ${MOST.passes} clue cards (over ${n} sets: from ${least} to ${most}).`);
ok(agree, 'house/nook.js passesClues() gives the same cards as this level over every set of bands.');
console.log(bad ? `${bad} not proved` : 'all proved'); process.exit(bad ? 1 : 0);
