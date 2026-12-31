// finished.js: the three choices on a finished mission (docs/redesign/PART-2-SHARED-PLAN.md, section 3.1), shown by each joined game when it opens and the mission is complete and its reveal has been seen.
//   finishedChoices({ id, D, keys, rewards, onCreate, onReplay, onMap })
//     D, keys     the game's ledger and its other keys, which "Replay Mission" clears
//     rewards     the game's REWARDS, for "My Discoveries"
//     mapWord     the words of the small button, where another button of the same screen opens another map; without it the button has the shared words
//     Florence says W-choices-say in her band while the choices and the replay question are up. What the band held before comes back as the choices go, unless the game has said something else since
//     also: into, words, names and openBook (for the book of what was found), onDiscoveries (only a notice that the button was pressed), passport (a concept label of the game's own)
//   askReplay({ id, D, keys, onReplay })   "Start a new game" on a game's own map: the same question and the same new attempt; a promise of true or false.
//     The question speaks of the things the child has created only when the game's creative play is built (creativeMade in catalogue.js); a game's own words.replayAsk always wins
// It grew out of ../mars-chapter/shell/finished.js. The Mars games' older calls, by `prefix`, still work.
import { $, says, setTray } from '../level-kit/shell.js';
import { wordsWith, WORDS } from './words.js';
import { MISSIONS } from './catalogue.js';
import { el, still, small, cover, ask, rowOf, keepBand } from './sheet.js';
import { mission, newAttempt } from './record.js';
import { reveal, bookOf, conceptOf } from './reveal.js';

export const PASSPORT = Object.fromEntries(MISSIONS.map((m) => [m.prefix, WORDS[m.concept]]));   // the AI concept labels by prefix, as the Mars games ask for them

export async function askReplay(o) { const W = wordsWith(o.words), row = rowOf(o), text = row && !row.creativeMade && !(o.words && o.words.replayAsk) ? W['W-sh-replay-plain'] : W.replayAsk; const yes = await ask({ into: o.into || $('view'), text, yes: W.replayYes, no: W.replayNo }); if (!yes) return false;
  if (row) mission(row.id).replay({ D: o.D, keys: o.keys || [] }); else newAttempt(o.prefix, o.D, o.keys || []); if (o.onReplay) o.onReplay(); return true; }

export function finishedChoices(o) { const W = wordsWith(o.words), into = o.into || $('view'), row = rowOf(o), c = cover(into, 'ms-finished'), s = el('div', 'ms-sheet ms-choices'), away = () => { c.away(); if (gone) return; gone = true; if (mine && mine.isConnected) back(); };
  const back = keepBand(); says([W['W-choices-say']]); setTray([]); const mine = $('say').firstChild; let gone = false;
  const create = still(W.create, 'ms-choice', () => { away(); if (o.onCreate) o.onCreate(); });
  const replay = still(W.replay, 'ms-choice', async () => { s.style.visibility = 'hidden'; if (await askReplay({ ...o, into, onReplay: null })) { away(); if (o.onReplay) o.onReplay(); } else s.style.visibility = ''; });   // only one sheet of paper at a time: the three choices are out of sight while the question shows
  const found = still(W.discoveries, 'ms-choice', () => { if (o.onDiscoveries) o.onDiscoveries(); if (!o.rewards) return; s.style.visibility = 'hidden';
    reveal({ ...o.rewards, id: row && row.id, prefix: o.prefix, words: o.words, into, again: { passport: conceptOf(o, row), openBook: bookOf(o) }, onDone: () => { s.style.visibility = ''; } }); });
  const map = small(o.mapWord || W.toMap, () => { away(); if (o.onMap) o.onMap(); });
  s.append(create, replay, found, map); c.append(s); return { el: s, close: away, create, replay, discoveries: found, map }; }
