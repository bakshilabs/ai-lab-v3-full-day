// Proves the results that the briefs say must come out. Only the signal model exists so far.   node model-check.mjs
import * as M from './signal-model.js';
let bad = 0; const is = (what, got, want) => { const ok = JSON.stringify(got) === JSON.stringify(want); if (!ok) bad++; console.log(`${ok ? 'yes' : 'NO '}  ${what}${ok ? '' : `: got ${JSON.stringify(got)}, wanted ${JSON.stringify(want)}`}`); };
const copies = (s) => M.test(s).reads.map((r) => r.copied), s = M.setup;
is('at the start, open is copied, close and turn are missed', copies(s()), [true, false, false]);
is('at the start the hand twitches at rest', M.twitches(s()), true);
is('pads at 2, 5 and 7, all snug, filter off: all copied, no twitch', [M.test(s({ places: [2, 5, 7], steps: [3, 3, 3] })).copied, M.test(s({ places: [2, 5, 7], steps: [3, 3, 3] })).twitches], [3, 0]);
is('the same on light: all copied, no twitch', [M.test(s({ places: [2, 5, 7], steps: [3, 3, 3], filter: 'light' })).copied, M.test(s({ places: [2, 5, 7], steps: [3, 3, 3], filter: 'light' })).twitches], [3, 0]);
is('the loose strap left loose: light gives no twitch', M.test(s({ places: [2, 5, 7], steps: [3, 0, 3], filter: 'light' })).twitches, 0);
is('the loose strap left loose: off gives a twitch', M.test(s({ places: [2, 5, 7], steps: [3, 0, 3] })).twitches > 0, true);
let turn = false, his = false; for (let p = 1; p <= 8; p += 0.05) { turn ||= M.read(s({ places: [p, p, p], filter: 'heavy' }), 'turn').copied; his ||= M.read(s({ places: [p, p, p], filter: 'heavy', who: 'paloma' }), 'turn').copied; }
is('on heavy, Edie’s turn is always missed', turn, false); is('on heavy, Paloma’s turn is missed at every place', his, false);
is('Edie’s places miss all three on Paloma’s band', copies(s({ places: [2, 5, 7], steps: [3, 3, 3], who: 'paloma' })), [false, false, false]);
is('a turn felt at places 8, half-way and 7', [8, 7.5, 7].map((p) => +M.strength('turn', p).toFixed(3)), [0.5, 0.75, 1]);
is('the strap’s steps: the hand trembles at the first three and not when it is snug', [0, 1, 2, 3].map((k) => M.twitches(s({ steps: [3, k, 3] }))), [true, true, true, false]);
let flat = 0; for (let px = 0; px < 50; px++) if (Math.abs(M.strength('turn', 8 - px / 50) - M.strength('turn', 8 - (px + 1) / 50)) < 0.004) flat++; is('from place 8 to place 7 the strength changes at every one of the 50 pixels', flat, 0);
console.log(bad ? `${bad} did not come out` : 'every result comes out'); process.exit(bad ? 1 : 0);
