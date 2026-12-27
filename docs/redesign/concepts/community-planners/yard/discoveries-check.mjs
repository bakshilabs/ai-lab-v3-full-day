// Checks the ledger against DIRECTION.md section 9 and tries it in the shared module (which is not changed):   node yard/discoveries-check.mjs
import { DISCOVERIES as D } from './discoveries.js'; import { found, discoveries } from '../../discovery/discovery.js';
let fail = 0; const ok = (n, v) => { if (!v) fail++; console.log(`${v ? 'pass' : 'FAIL'}  ${n}`); }, warned = []; console.warn = (...a) => warned.push(a.join(' '));
ok('twelve events, every id once, 100 in all', D.events.length === 12 && new Set(D.events.map((e) => e.id)).size === 12 && D.events.reduce((a, e) => a + e.points, 0) === 100);
for (const l of [1, 2, 3, 4]) ok(`level ${l} has 5, 5 and 15, and the 15 has the kind improve`, D.events.filter((e) => e.level === l).map((e) => `${e.kind}:${e.points}`).join(' ') === 'notice:5 test:5 improve:15');
ok('no event outside levels 1 to 4, the key is planners.discovery.v1 and there is no card', D.events.every((e) => e.level >= 1 && e.level <= 4) && D.key === 'planners.discovery.v1' && !('card' in D));
const api = discoveries(D, {}); ok('the shared module accepts every event, the 15s included, once only', D.events.every((e) => found(D, e.id) === true) && D.events.every((e) => found(D, e.id) === false)); ok('the glass is full at the end and empty after reset()', api.share() === 1 && (api.reset(), api.share() === 0));
ok('the shared module gives no warning', warned.length === 0); if (warned.length) console.log(warned.join('\n'));
const wait = D.events.filter((e) => e.why.startsWith('[') || e.clue.startsWith('[')); console.log(wait.length ? `note  the writer's sentences for ${wait.length} events have not been put in yet` : 'pass  every event has its sentences'); console.log(fail ? `${fail} failed` : 'all passed'); process.exit(fail ? 1 : 0);
