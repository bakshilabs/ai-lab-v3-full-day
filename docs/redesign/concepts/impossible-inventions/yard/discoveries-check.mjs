// Proves the form of the discovery ledger (DIRECTION.md section 9): fifteen events with ids that are all different, three in each of levels 1 to 5
// in the pattern noticing 5, testing 5, improving 10, adding up to 100; the opening and the closing have none. Run with plain node by full path.
import { DISCOVERIES } from './discoveries.js';
const ev = DISCOVERIES.events, lines = [];
const ok = (what, yes) => { lines.push(`${yes ? 'yes' : 'NO '}  ${what}`); return yes; };
let all = true;
all &= ok('there are fifteen events', ev.length === 15);
all &= ok('every id is different', new Set(ev.map((e) => e.id)).size === ev.length);
all &= ok('the points add up to 100', ev.reduce((a, e) => a + e.points, 0) === 100);
for (let l = 1; l <= 5; l++) { const mine = ev.filter((e) => e.level === l).map((e) => `${e.kind}:${e.points}`).join(',');
  all &= ok(`level ${l} has noticing 5, testing 5 and improving 10`, mine === 'notice:5,test:5,improve:10'); }
all &= ok('the opening and the closing have none', !ev.some((e) => e.level === 0 || e.level === 6));
all &= ok('the key is inventions.discovery.v1', DISCOVERIES.key === 'inventions.discovery.v1');
all &= ok('the card has its text and its picture', DISCOVERIES.card.text.length > 0 && DISCOVERIES.card.pic.includes('<svg'));
const empty = ev.filter((e) => !e.why || !e.clue).length;
lines.push(`note: ${empty} events still wait for their why and clue sentences, and the card for its title (game/NEW-WORDS.md)`);
console.log(lines.join('\n')); console.log(all ? 'The ledger has the right form.' : 'The ledger is NOT right.'); process.exit(all ? 0 : 1);
