// opening.js: what a Mars game's own page does when it opens (docs/redesign/PART-2-SHARED-PLAN.md, section 9.3), and the "My discoveries" button of its map.
//   howToOpen({ id, done, how })   gives 'create' or 'replay' (the Passport's two buttons, for a mission that was completed), 'ending' (the child left before the reveal was seen),
//                                  'choices' (the finished mission), 'map' (a game part-way through) or 'title' (a new game). `done` is the list of the finished parts of this attempt
//   const f = foundButton({ id, D, rewards, names, into, make, free, onOpen, onDone })   f.el is the button and f.refresh() shows or hides it; the map calls it each time it is drawn.
//                                  make(words, press) is the game's own small still yellow button. free() says whether it may be pressed now. onOpen(sheet) and onDone() say that the sheet stands over the map
import { mission } from '../../explorer/record.js';
import { endingWaits } from '../../explorer/closing.js';
import { myDiscoveries, hasDiscoveries } from '../../explorer/reveal.js';
import { WORDS } from '../../explorer/words.js';
export function howToOpen({ id, done = [], how = new URLSearchParams(location.search).get('open') }) { const m = mission(id), ever = m.everComplete();
  if (ever && how === 'create') return 'create'; if (ever && how === 'replay') return m.isComplete() || done.length ? 'replay' : 'title';   // a new attempt that has just begun is not asked about a second time
  if (m.isComplete()) return endingWaits(id) ? 'ending' : 'choices'; if (done.length) return 'map'; return ever && how !== 'new' ? 'choices' : 'title'; }
export function foundButton({ id, D, rewards, names, into, make, free = () => true, onOpen = () => {}, onDone = () => {} }) {
  const b = make(WORDS.book, () => { if (!free()) return; const s = myDiscoveries({ id, D, rewards, names, into, onDone }); if (s) onOpen(s); }); b.classList.add('disc-open');
  const f = { el: b, refresh() { b.style.display = hasDiscoveries({ id, D }) ? '' : 'none'; } }; f.refresh(); return f; }
