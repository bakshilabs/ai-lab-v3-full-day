// node discoveries-check.mjs : proves that the ledger holds fifteen events, three for each mini-game worth 5, 5 and 10, 100 in all, each with its two sentences
import { DISCOVERIES as D } from './discoveries.js';
let bad = 0; const ok = (what, v) => { if (!v) bad++; console.log(`${v ? 'ok  ' : 'FAIL'} ${what}`); };
const E = D.events; ok('fifteen events with fifteen ids', E.length === 15 && new Set(E.map((e) => e.id)).size === 15);
for (let l = 1; l <= 5; l++) ok(`mini-game ${l}: 5, 5 and 10`, E.filter((e) => e.level === l).map((e) => e.points).join() === '5,5,10');
ok(`the values add up to 100 (they add up to ${E.reduce((s, e) => s + e.points, 0)})`, E.reduce((s, e) => s + e.points, 0) === 100);
ok('every event has its why and its clue', E.every((e) => e.why && e.clue)); ok('every why begins with "You"', E.every((e) => e.why.startsWith('You ')));
ok('no sentence speaks of points or a score', E.every((e) => !/point|score/i.test(e.why + e.clue))); ok('the card has its title and its text', !!(D.card.title && D.card.text));
import { readFileSync } from 'node:fs'; const words = readFileSync(new URL('../WORDS-WRITTEN.md', import.meta.url), 'utf8'); ok('every why, every clue, the title and the fact are word for word the writer’s', E.every((e) => words.includes(`- why: ${e.why}\n`) && words.includes(`- clue: ${e.clue}\n`)) && words.includes(`> ${D.card.text}\n`) && words.includes(`> ${D.card.title}\n`));
console.log(bad ? `${bad} failed` : 'All passed.'); process.exit(bad ? 1 : 0);
