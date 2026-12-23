// Community Planners: the sheet "My Discoveries" (DIRECTION.md, section 9b), opened from the three choices of a finished mission and from the game's map.
//   await myDiscoveries({ into, say })   lays the sheet over the picture and resolves when the child presses "Close". say(words) is optional: the sentence that stands in the band
// The left half is the twelve discoveries under the names of the four mini-games: one that is found is its sentence with a small leaf, and one that is not found yet is its clue in paler words.
// The right half is empty until the mission is finished, with nothing kept for anything; then it holds the postcard (with the stamp and the fact if they were earned), the badge, the career sentence and the label.
import { btn, setTray } from '../../level-kit/shell.js';
import { SPEED } from '../../level-kit/stage.js';
import { DISCOVERIES } from '../yard/discoveries.js';
import { rewards, saveRewards, record, READY } from '../yard/record.js';
import { sfx } from '../yard/sounds.js';
import { postcard, badge, plate, sheetLayer, turnButton } from './reward.js';
import { got, settle } from './ledger.js';
import * as W from './words.js';
const LEAF = '<svg viewBox="0 0 20 18" width="20" height="17" aria-hidden="true"><path d="M2 15C1 6 8 1 18 2c0 9-6 15-14 13z" fill="#4f9c40"/><path d="M2 17C6 11 10 8 15 5" fill="none" stroke="#fffaf0" stroke-width="1.500" stroke-linecap="round"/></svg>', el = (tag, cls, t) => { const e = document.createElement(tag); e.className = cls; if (t) e.textContent = t; return e; };
export function myDiscoveries({ into, onStep = () => {} }) { const stamp = settle(), R = rewards(), lay = sheetLayer(into, 'cp-rw cp-over'), sheet = el('section', 'cp-md'), list = el('div', 'cp-list'), have = got(); sheet.append(el('h2', '', W.TITLE), list);
  W.GAMES.forEach((g, i) => { list.append(el('h3', '', g)); for (const e of DISCOVERIES.events.filter((q) => q.level === i + 1)) { const on = have.includes(e.id), row = el('div', `cp-item${on ? '' : ' is-clue'}`), m = document.createElement('i'); m.innerHTML = on ? LEAF : ''; row.append(m, el('span', '', on ? e.why : e.clue)); list.append(row); } }); lay.append(sheet);
  let turn = null, card = null; if (R.done) { card = postcard(R.postcard || { ...READY, ...record() }, stamp); const name = plate(); sheet.append(card, badge(), name, el('div', 'cp-label', W.LABEL)); }
  return new Promise((done) => { const from = performance.now() + 300, close = btn(W.B.close, 'sun', () => { if (performance.now() < from) return; setTray([]); lay.remove(); done(); }); close.dataset.id = 'close'; if (card && stamp) turn = turnButton(card); setTray([turn, close].filter(Boolean)); sfx('paper'); onStep('my-discoveries');
    // a stamp earned since the reward was last shown lands on the postcard once
    if (card && stamp && R.shown !== 'stamp') { const s = card.stampEl; s.classList.add('is-coming'); setTimeout(() => { s.classList.add('is-landing'); s.classList.remove('is-coming'); sfx('lid'); saveRewards({ shown: 'stamp' }); onStep('stamp-landed'); }, 1000 / SPEED); } }); }
