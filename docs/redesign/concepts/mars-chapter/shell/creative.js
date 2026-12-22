// creative.js: the frame round each game's creative play (../AGREEMENT.md, section 5.5). It saves, undoes, starts again and leaves. It judges nothing.
//   const f = creativeFrame({ key, read, write, onLeave, into, words })
//     key      the creative world's own key, as the agreement names it
//     read()   gives the whole world as plain data; write(data) builds the world from such data, at once and without a sound
//   Call f.changed() after every change the child makes. Put f.undoButton, f.resetButton and f.leaveButton where the level's brief puts them.
// Build the untouched world before the call: that is the world "reset" comes back to. If the device holds a saved world, the call writes it.
import { $, btn } from '../../level-kit/shell.js';
import { wordsWith } from './words.js';
import { get, put, drop } from './keep.js';
import { small, ask } from './slip.js';

export function creativeFrame(o) { const W = wordsWith(o.words), copy = (v) => JSON.parse(JSON.stringify(v ?? null)), into = o.into || $('view');
  const blank = copy(o.read()), saved = get(o.key); if (saved != null) o.write(copy(saved));
  let now = copy(o.read()); const before = [];
  const draw = () => { undoButton.style.visibility = before.length ? '' : 'hidden'; if (o.onHistory) o.onHistory(before.length); };       // with nothing to take back, the button is not shown and keeps its place
  const f = { get steps() { return before.length; },
    changed() { const next = copy(o.read()); if (JSON.stringify(next) === JSON.stringify(now)) return false; before.push(now); now = next; put(o.key, now); draw(); return true; },
    undo() { if (!before.length) return false; now = before.pop(); o.write(copy(now)); put(o.key, now); draw(); return true; },
    async reset() { if (!await ask({ into, text: W.resetAsk, yes: W.resetYes, no: W.resetNo })) return false; before.push(now); o.write(copy(blank)); now = copy(o.read()); drop(o.key); draw(); return true; },   // starting again is one change like any other, so one undo brings the world back
    leave() { if (o.onLeave) o.onLeave(); } };
  const undoButton = small(W.undo, () => f.undo()), resetButton = small(W.reset, () => f.reset()), leaveButton = btn(W.leave, 'sun next', () => f.leave());
  Object.assign(f, { undoButton, resetButton, leaveButton }); draw(); return f; }
