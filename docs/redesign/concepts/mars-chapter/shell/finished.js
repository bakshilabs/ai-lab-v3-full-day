// finished.js: the three choices on a finished mission (../AGREEMENT.md, section 5.3), shown by each joined game when it opens and its record is complete.
//   finishedChoices({ prefix, into, onCreate, onReplay, onDiscoveries, onMap, D, keys, rewards, passport })
//     D, keys     the game's ledger and its other keys, for newAttempt()
//     rewards     what the closing gives to reveal(): { picture, title, line, badge, fact }, for "My Discoveries"
//     passport    the game's Passport label (PASSPORT[id] below holds Part 2's six)
//     mapWord     the words of the small button, where another button of the same screen opens another map (chapter-play/REPAIR-PLAN.md, point 10); without it the button has W.toMap
//   askReplay({ … the same })   "Start a new game" on a game's own map: the same question and the same new attempt
import { $, setTray } from '../../level-kit/shell.js';
import { wordsWith } from './words.js';
import { el, still, small, cover, ask } from './slip.js';
import { newAttempt, rewards as kept } from './attempt.js';
import { reveal } from './rewards.js';
import { discoveries } from '../../discovery/discovery.js';

export const PASSPORT = { spacestation: 'People and machines working together', marslanding: 'Adapting to new information', marsbase: 'How AI systems work', marsfarm: 'Rewards and feedback', marssignal: 'Verifying information', marsmayor: 'Responsible AI' };

export async function askReplay(o) { const W = wordsWith(o.words); const yes = await ask({ into: o.into || $('view'), text: W.replayAsk, yes: W.replayYes, no: W.replayNo }); if (!yes) return false; newAttempt(o.prefix, o.D, o.keys || []); if (o.onReplay) o.onReplay(); return true; }

export function finishedChoices(o) { const W = wordsWith(o.words), into = o.into || $('view'), c = cover(into, 'ms-finished'), s = el('div', 'ms-sheet ms-choices'), away = () => c.away();
  const create = still(W.create, 'ms-choice', () => { away(); if (o.onCreate) o.onCreate(); });
  const replay = still(W.replay, 'ms-choice', async () => { if (await askReplay({ ...o, into, onReplay: null })) { away(); if (o.onReplay) o.onReplay(); } });
  const found = still(W.discoveries, 'ms-choice', () => { if (o.onDiscoveries) o.onDiscoveries(); if (!o.rewards) return; s.style.visibility = 'hidden';
    const open = o.openBook || (o.D ? () => { discoveries(o.D, { finished: () => true }).book(); } : null), was = kept(o.prefix) || {};
    reveal({ ...o.rewards, prefix: o.prefix, words: o.words, into, stamped: was.stamp === true, again: { passport: o.passport || PASSPORT[o.prefix], openBook: open }, onDone: () => { s.style.visibility = ''; } }); });
  const map = small(o.mapWord || W.toMap, () => { away(); if (o.onMap) o.onMap(); });
  s.append(create, replay, found, map); c.append(s); return { el: s, close: away, create, replay, discoveries: found, map }; }
