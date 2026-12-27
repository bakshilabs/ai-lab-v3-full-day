// creative.js: the frame round each game's creative play (docs/redesign/PART-2-SHARED-PLAN.md, section 3.3). It invites, saves, undoes, starts again and leaves. It judges, counts and times nothing.
//   invite({ picture, line, challenge, onStart, id })     the invitation: the picture on paper, Florence's sentence in her band and one yellow button. `challenge` is one sentence or null
//   const f = creativeFrame({ key, read, write, onLeave, into, words, fresh })
//     key      the creative world's own key: REWARDS.creative.key
//     read()   gives the whole world as plain data; write(data) builds the world from such data, at once and without a sound
//     fresh    true: the world that is saved is replaced by the one that stands there now (after askReplaceWorld() gave true)
//   Call f.changed() after every change the child makes. Put f.undoButton, f.resetButton and f.leaveButton where the game's plan puts them.
//   hasWorld(key)                                  whether a creative world is saved
//   await askReplaceWorld({ oldPicture, newPicture })   at the end of a replay, when hasWorld() is true: true means start from the newly finished mission
// Build the untouched world before creativeFrame(): that is the world "Start again" comes back to. If the device holds a saved world, the call writes it.
// While the frame is open, <body> carries data-creating: the discovery glass is hidden and found() of ../discovery/ does nothing.
import { $, btn, says, setTray } from '../level-kit/shell.js';
import { wordsWith } from './words.js';
import { get, put, drop } from './keep.js';
import { small, still, ask, el, cover, keepBand, pic, rowOf, voice } from './sheet.js';

export const hasWorld = (key) => get(key) != null;

export function creativeFrame(o) { const W = wordsWith(o.words), copy = (v) => JSON.parse(JSON.stringify(v ?? null)), into = o.into || $('view'), leaveWord = (o.words && o.words.leave) || W['W-create-leave'];
  const blank = copy(o.read()), saved = o.fresh ? null : get(o.key); if (saved != null) o.write(copy(saved));
  let now = copy(o.read()); const before = []; if (o.fresh) put(o.key, now); document.body.dataset.creating = '';
  const draw = () => { undoButton.style.visibility = before.length ? '' : 'hidden'; if (o.onHistory) o.onHistory(before.length); };       // with nothing to take back, the button is not shown and keeps its place
  const f = { get steps() { return before.length; },
    changed() { const next = copy(o.read()); if (JSON.stringify(next) === JSON.stringify(now)) return false; before.push(now); now = next; put(o.key, now); draw(); return true; },
    undo() { if (!before.length) return false; now = before.pop(); o.write(copy(now)); put(o.key, now); draw(); return true; },
    async reset() { if (!await ask({ into, text: W.resetAsk, yes: W.resetYes, no: W.resetNo })) return false; before.push(now); o.write(copy(blank)); now = copy(o.read()); drop(o.key); draw(); return true; },   // starting again is one change like any other, so one undo brings the world back
    leave() { if (o.onLeave) o.onLeave(); },
    close() { delete document.body.dataset.creating; } };                                                                               // for a page that goes on with something else after the creative play
  const undoButton = small(W.undo, () => f.undo()), resetButton = small(W.reset, () => f.reset()), leaveButton = btn(leaveWord, 'sun next', () => f.leave());
  Object.assign(f, { undoButton, resetButton, leaveButton }); draw(); return f; }

export function invite(o) { const W = wordsWith(o.words), into = o.into || $('view'), c = cover(into, 'ms-inviting'), s = el('div', 'ms-sheet ms-invite'), p = el('div', 'ms-invite-pic'); p.append(pic(o.picture, o.id ? rowOf(o) : null)); s.append(p);
  if (o.challenge) { const d = el('div', 'ms-challenge', '<span class="say-it"></span><p></p>'), t = d.querySelector('p'); t.textContent = o.challenge; s.append(d); voice(d.querySelector('.say-it'), () => [t], () => fit()); }
  c.append(s);
  // the picture is 800 by 450. Where a challenge stands under it and the room is too low for both, the picture gives way before the words do
  function fit() { p.style.width = ''; const over = s.offsetHeight - (into.clientHeight - 16); if (over > 0) p.style.width = `${Math.floor((p.offsetHeight - over) * 16 / 9)}px`; }
  fit(); document.fonts?.ready?.then(() => { if (s.isConnected) fit(); }); addEventListener('resize', fit); let gone = false;
  const start = btn(W['W-create-start'], 'sun next', () => { if (gone) return; gone = true; removeEventListener('resize', fit); c.away(); setTray([]); if (o.onStart) o.onStart(); });
  says(o.line ? [o.line] : []); setTray([start]); return { el: s, button: start, press: () => start.click() }; }

// two worlds side by side, each a card that can be pressed, with its yellow button under it. Neither is offered before the other, so neither has the turning outline
export function askReplaceWorld(o) { const W = wordsWith(o.words); return new Promise((res) => { const back = keepBand(), c = cover(o.into || $('view'), 'ms-worlds-cover'), s = el('div', 'ms-sheet ms-worlds'); let gone = false;
    const end = (v) => { if (gone) return; gone = true; c.away(); back(); res(v); };
    for (const [picture, word, v] of [[o.oldPicture, 'W-world-keep', false], [o.newPicture, 'W-world-new', true]]) { const d = el('div', 'ms-world'), p = el('div', 'ms-world-pic'); p.append(pic(picture)); d.dataset.world = v ? 'new' : 'old'; d.append(p, still(W[word], 'ms-yes', null)); d.onclick = () => end(v); s.append(d); }
    c.append(s); says([W['W-world-ask']]); setTray([]); }); }
