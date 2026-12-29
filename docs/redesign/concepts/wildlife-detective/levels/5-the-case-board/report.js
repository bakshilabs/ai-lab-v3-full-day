// The case report (../../game/PART-2-PLAN.md section 5): one paper sheet over the dimmed board with three lines, and three slips in Florence's band. The child puts
// each slip on its line, by two clicks or by dragging. A slip on another line rests there for 0.6 seconds and slides back, and Florence says what kind of sentence it is.
//   openReport({ ov, slips, onSentBack, onPlaced, onDone })   slips: [{ row: 'seen'|'worked'|'unknown', pic, text, mark }]
//   foldedReport(parent, slips)                               the small paper card that stays at the board's lower left corner; gives { el, set(slips) }
// The words are the writer's (../../game/PART-2-WORDS-WRITTEN.md, B-).
import { says, setTray, esc } from '../../../level-kit/shell.js';
import { SPEED, wait } from '../../../level-kit/stage.js';
import { beep, chime } from '../../../level-kit/sound.js';
import { voice } from '../../reserve/reserve-sound.js';
import { speakable } from '../../../explorer/speak.js';

export const B = {
  open: 'Write the case report',
  title: 'The case report',
  say: 'A good case says three things apart: what we saw, what we worked out from it, and what we do not know yet. Put each slip on its line.',
  head: { seen: 'What we saw', worked: 'What we worked out', unknown: 'What we do not know yet' },
  worked: { hunter: 'The hunter is the most likely cause of the quiet pool.', pipe: 'The Old Pipe is the most likely cause of the quiet pool.', weed: 'Carpet weed is the most likely cause of the quiet pool.' },
  unknown: 'Will the fish come back to Kingfisher Pool if we act on this?',
  why: { seen: 'This one was seen, by you or in a photograph. Nobody had to work it out.', worked: 'Nobody saw this happen. You worked it out from the cards on the board.', unknown: 'Nobody can know this yet, because it has not happened. Acting on your case will show it.' },
  done: 'Your report says what was seen, what was worked out and what is still to find out. Now you can present it.',
};
export const ROWS = ['seen', 'worked', 'unknown'];
const ICON = {
  seen: '<svg viewBox="0 0 40 30" aria-hidden="true"><path d="M3 15q17-21 34 0q-17 21-34 0z"/><circle cx="20" cy="15" r="5.5" class="full"/></svg>',
  worked: '<svg viewBox="0 0 40 30" aria-hidden="true"><rect x="2" y="6" width="13" height="18" rx="1.5"/><rect x="25" y="6" width="13" height="18" rx="1.5"/><path d="M8.5 11h23"/><circle cx="8.5" cy="11" r="2" class="full"/><circle cx="31.5" cy="11" r="2" class="full"/></svg>',
  unknown: '<svg viewBox="0 0 40 30" aria-hidden="true"><path d="M13 10q1-7 8-7q8 0 8 6q0 4-5 6q-3 1.5-3 5"/><circle cx="21" cy="26" r="1.8" class="full"/></svg>',
};
const QUESTION = '<svg class="rq" viewBox="0 0 30 60" aria-hidden="true"><path d="M5 20q0-13 11-13q11 0 11 11q0 7-7 11q-4 3-4 11"/><circle cx="16" cy="51" r="3.6"/></svg>';
const picture = (s) => `<i class="rpic"><img alt="" draggable="false" src="${s.pic}">${s.mark ? QUESTION : ''}</i>`;
const el = (cls, parent, tag = 'div') => { const e = document.createElement(tag); e.className = cls; if (parent) parent.append(e); return e; };

export function openReport({ ov, slips, onSentBack = () => {}, onPlaced = () => {}, onDone = () => {} }) {
  const dim = el('rdim', ov), sheet = el('rsheet', ov); sheet.setAttribute('data-instruct-free', ''); dim.setAttribute('data-instruct-free', '');
  const h = el('rtitle', sheet, 'h2'); h.textContent = B.title; const place = {}, bySlip = {};
  for (const r of ROWS) { const row = el('rrow', sheet), hd = el('rhead', row); hd.innerHTML = `${ICON[r]}<span>${esc(B.head[r])}</span>`; const p = el('rplace', row); p.dataset.row = r; place[r] = p; }
  speakable(sheet);
  for (const s of slips) { const b = el('rslip', null, 'button'); b.type = 'button'; b.dataset.slipRow = s.row; b.innerHTML = `${picture(s)}<span>${esc(s.text)}</span>`; b.setAttribute('aria-label', s.text); bySlip[s.row] = b; }
  // shuffled once, and never in the order of the lines
  const order = [...ROWS]; do { for (let i = 2; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; } } while (order.every((r, i) => r === ROWS[i]));
  const on = {}; let held = null, press = null, ghost = null, busy = false, over = false;
  const tray = () => setTray(order.filter((r) => !on[r]).map((r) => bySlip[r]), true);
  const free = (r) => !place[r].firstElementChild || place[r].firstElementChild === bySlip[held];
  const show = () => { for (const r of ROWS) { place[r].classList.toggle('target', !!held && free(r)); place[r].classList.remove('near'); if (!place[r].classList.contains('target')) place[r].dataset.press = 'off';   // a line that cannot be pressed now has no stripe of light either, which would cross the slip on it
    bySlip[r].classList.toggle('held', held === r); } };
  const inside = (r, x, y, by = 0) => { const b = place[r].getBoundingClientRect(); return x >= b.left - by && x <= b.right + by && y >= b.top - by && y <= b.bottom + by; };
  const at = (x, y, by) => ROWS.find((r) => free(r) && inside(r, x, y, by));
  function drop() { if (ghost) { ghost.remove(); ghost = null; } if (held) bySlip[held].classList.remove('dragging'); held = null; show(); }
  function take(r) { held = r; voice('leaf'); beep(700, 0.03, 'square', 0.025); show(); }
  async function put(r, row) { const b = bySlip[r]; drop(); if (busy || over) return; busy = true; delete on[r]; place[row].append(b); b.classList.add('on'); b.dataset.pressShine = 'no';   // no stripe of light over a slip that lies on a line
    if (r === row) { on[r] = true; voice('pin'); beep(520, 0.08); tray(); onPlaced(r); busy = false; if (ROWS.every((x) => on[x])) finish(); return; }
    voice('leaf'); await wait(0.6); const a = b.getBoundingClientRect(); b.classList.remove('on'); delete b.dataset.pressShine; tray(); const z = b.getBoundingClientRect();
    b.animate([{ transform: `translate(${a.left - z.left}px, ${a.top - z.top}px)` }, { transform: 'none' }], { duration: 420 / SPEED, easing: 'ease-in-out' }); beep(300, 0.05, 'sine', 0.02);
    says([B.why[r]]); onSentBack(r); busy = false; }
  async function finish() { over = true; removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointerdown', down, true); setTray([]); chime(); says([B.done]); await onDone.nod?.(); await wait(0.9); onDone(sheet, dim); }
  const move = (e) => { if (press && !press.drag && Math.hypot(e.clientX - press.x, e.clientY - press.y) > 6) { press.drag = true; take(press.r); const b = bySlip[press.r], box = b.getBoundingClientRect(); ghost = b.cloneNode(true); ghost.classList.remove('on', 'held'); ghost.classList.add('rghost');
      ghost.removeAttribute('data-press'); ghost.style.position = 'fixed'; ghost.style.width = `${Math.min(300, box.width)}px`; document.body.append(ghost); b.classList.add('dragging'); }
    if (ghost) { ghost.style.left = `${e.clientX}px`; ghost.style.top = `${e.clientY}px`; }
    if (held) { const n = at(e.clientX, e.clientY, press && press.drag ? 24 : 0); for (const r of ROWS) place[r].classList.toggle('near', r === n); } };
  const up = (e) => { const p = press; press = null; if (!p) return; if (p.drag) { const row = at(e.clientX, e.clientY, 24); if (row) put(p.r, row); else { drop(); voice('leaf'); } return; } if (p.was) drop(); else take(p.r); };
  const down = (e) => { if (e.button !== 0 || busy || over) return; const s = e.target.closest && e.target.closest('.rslip'); if (s) { e.preventDefault(); press = { r: s.dataset.slipRow, x: e.clientX, y: e.clientY, was: held === s.dataset.slipRow }; if (held && !press.was) drop(); return; }
    if (!held || (e.target.closest && e.target.closest('.spk'))) return; const row = at(e.clientX, e.clientY, 0); if (row) { e.preventDefault(); put(held, row); } else drop(); };
  addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointerdown', down, true);
  says([B.say]); tray(); show(); voice('leaf'); sheet.animate([{ opacity: 0, transform: 'translate(-50%, -40%) scale(.9)' }, { opacity: 1, transform: 'translate(-50%, -50%)' }], { duration: 320 / SPEED, easing: 'cubic-bezier(.2,.8,.3,1.1)' });
  return { sheet, order, close() { over = true; removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointerdown', down, true); drop(); sheet.remove(); dim.remove(); } }; }

export function foldedReport(parent, slips) { const e = el('rfold', parent); const set = (list) => { e.innerHTML = ROWS.map((r) => { const s = list.find((x) => x.row === r); return `<div>${ICON[r]}${picture(s)}<b></b></div>`; }).join(''); }; set(slips); return { el: e, set }; }
