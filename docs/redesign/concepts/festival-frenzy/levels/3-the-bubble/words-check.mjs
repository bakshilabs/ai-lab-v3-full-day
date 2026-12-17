// Checks with node alone (no browser) that the seven results the brief says must come out do come out through ground/tip.js, and that the brief's own
// example sentences come out of words.js word for word.   node <this folder>/words-check.mjs
import { hour, BO } from '../../ground/tip.js';
import { resultOf, cardWords, whyWords, endWords } from './words.js';
let bad = 0; const eq = (what, got, want) => { const ok = got === want; if (!ok) bad++; console.log(ok ? 'ok  ' : 'FAIL', what, ok ? '' : `\n      got:  ${got}\n      want: ${want}`); };
const H = (wheel, windows) => hour(BO.jars, BO.liking, { wheel, windows });
const MUST = [[0, [], 9, null], [2, ['sport'], 18, 'the Climbing Wall'], [1, ['sport'], 15, 'the Climbing Wall'], [3, ['sport'], 15, 'the Climbing Wall'], [2, ['food', 'sport'], 17, 'the Climbing Wall'], [2, ['music', 'making'], 11, null], [3, ['music', 'making'], 8, null], [1, ['making'], 9, null]];
for (const [w, win, smiles, found] of MUST) { const h = H(w, win); eq(`wheel ${w} ${win.join('+') || 'no window'}: ${smiles} smiles, found ${found}`, `${h.smiles} ${h.found}`, `${smiles} ${found}`); }
eq('none new: eight game tents', H(0, []).visits.every((v) => v.kind === 'games') + '', 'true');
eq('2 in 4 sport: four game tents and four sport stops', H(2, ['sport']).visits.map((v) => v.kind).sort().join(','), 'games,games,games,games,sport,sport,sport,sport');
eq('result, none new', resultOf(H(0, [])).say, 'Bo got 9 smiles of 24. He went to 8 game tents, and the last four gave him no smiles at all.');
eq('result, 2 in 4 sport', resultOf(H(2, ['sport'])).say, 'Bo got 18 smiles of 24. He still had four game tents, and he found the Climbing Wall, which he loves.');
eq('result, 3 in 4 music and making', resultOf(H(3, ['music', 'making'])).say, 'Bo got 8 smiles of 24. Most of his hour was things he does not care for.');
eq('lines, 2 in 4 sport', resultOf(H(2, ['sport'])).lines.map((l) => l.text + ' ' + l.mark).join(' / '), 'Bo\'s smiles: 18 of 24 g / Something new that he loved: the Climbing Wall g');
eq('lines, none new', resultOf(H(0, [])).lines.map((l) => l.text + ' ' + l.mark).join(' / '), 'Bo\'s smiles: 9 of 24 p / Nothing new was tried p');
eq('lines, 2 in 4 music and making', resultOf(H(2, ['music', 'making'])).lines.map((l) => l.text + ' ' + l.mark).join(' / '), 'Bo\'s smiles: 11 of 24 f / Something new that he loved: nothing yet f');
eq('card, Climbing Wall', cardWords('climbingWall', BO.jars), 'The Climbing Wall. Bo\'s sport jar is empty, so Tip has never shown him this.');
eq('card, Pizza Wheel', cardWords('pizzaWheel', BO.jars), 'The Pizza Wheel. Bo\'s food jar has 1 marble, far fewer than his games jar, so Tip does not show him this.');
{ const h = H(0, []); eq('why, fifth game tent', whyWords(h.visits[4], 4, h.visits), 'This was the fifth game tent. Tip picked it because the games jar is full. Bo has had enough of games for now, and Tip does not count that.'); }
{ const h = H(2, ['sport']); eq('why, something new', whyWords(h.visits[2], 2, h.visits), 'This was something new. Tip picked it only because you opened the sport window.'); }
eq('end, found', endWords({ windows: ['sport'], triedNew: true, found: 'the Climbing Wall' }).join(' '), 'Bo\'s bubble has a window now. He still gets plenty of games, and he found something new. Listen. Something is happening at the Little Stage.');
eq('end, closed', endWords({ windows: [], triedNew: false, found: null }).join(' '), 'Bo\'s bubble is still closed. You can come back and open a window at any time. Listen. Something is happening at the Little Stage.');
// every count in Florence's sentence equals the line above the rail, for every wheel setting and every pair of windows
const K = ['music', 'food', 'sport', 'making'], sets = [[]]; for (const a of K) { sets.push([a]); for (const b of K) if (K.indexOf(b) > K.indexOf(a)) sets.push([a, b]); }
let agree = 0; for (let w = 0; w <= 3; w++) for (const s of sets) { const r = resultOf(H(w, s)), n = +r.say.match(/got (\d+) smiles/)[1], m = +r.lines[0].text.match(/: (\d+) of/)[1]; if (n !== m) { bad++; console.log('FAIL counts differ', w, s); } else agree++; }
console.log(`counts agree in ${agree} of ${4 * sets.length} hours`);
console.log(bad ? `${bad} failed` : 'all passed'); process.exit(bad ? 1 : 0);
