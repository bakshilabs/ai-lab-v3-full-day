// The closing (BRIEF.md in this folder): the Mission Debrief on Noor's clipboard, the three recap prompts, the postcard with the badge and, when it was earned, the Discovery Stamp, and the hand-over to the last game. It teaches nothing new and never blocks the way.
// The board and the questions are ../../../debrief/, the reveal is the chapter's shell, the pictures pics.js, the yard scene.js and the words words.js.
import { wait } from '../../../level-kit/stage.js';
import { chime } from '../../../level-kit/sound.js';
import { heldBreath } from '../../ridge/tune.js';
import { use, board, question } from '../../../debrief/debrief.js';
import { hold } from '../../../instruct/instruct.js';
import { reveal } from '../../../mars-chapter/shell/rewards.js';
import { gameRecord, stampEarned } from '../../../mars-chapter/shell/attempt.js';
import { ending } from '../../../mars-chapter/shell/ending.js';
import { REWARDS } from '../../game/rewards-data.js';
import { DISCOVERIES } from '../../ridge/discoveries.js';
import { ORDERS } from '../../ridge/rover-model.js';
import { orderCard } from '../../ridge/things.js';
import { READY as PICS, crestOn, pic, INK } from '../../ridge/pics.js';
import { sfx, ping, ambience } from '../../ridge/ridge-sound.js';
import { base, QS, KEEP, REC, el, cv, setTray, btn, says, SPEED } from '../../game/base.js';
import { dawnYard, postcard, view } from './scene.js';
import * as Q from './pics.js';
import { W } from './words.js';

const AT = QS.get('at') || '', KEY = 'marssignal.postcard.v1', B = base({ part: 'debrief' }), { layer, C } = B, step = (s) => { window.ridge.step = s; }, D = { seen: false, answers: [null, null, null] }, keep = () => { if (KEEP) REC.put('debrief', JSON.parse(JSON.stringify(D))); };
let Z = null, pend = null; const press = (f) => new Promise((r) => { pend = r; void f; }), go = (words, name) => { const b = btn(words, 'sun next', () => { C.moveOn++; if (pend) { const p = pend; pend = null; p(); } }); b.dataset.sc = name; return b; };
Q.setPebble(['A', 'B'].map((k) => orderCard({ crest: true, urgent: ORDERS[k].urgent, from: 'Signal House', time: ORDERS[k].time, pic: k === 'A' ? 'canyon' : 'rovers' })), [['sky', 'canyon'], ['house', 'crater']]);
use({ into: view, say: (w) => says(w), tray: (l) => setTray(l), button: (w, kind, f) => { const b = btn(w, kind === 'sun' ? 'sun next' : '', f); b.dataset.sc = kind === 'sun' ? 'go-on' : /hint/i.test(w) ? 'hint' : 'skip'; if (kind !== 'sun') Object.assign(b.dataset, { pressOwn: '', press: 'quiet', pressShine: 'no' }); return b; }, note: () => sfx('tape'), ding: () => chime() });
async function debrief() { step('board'); says([]); sfx('card'); const b = board({ title: 'Mission Debrief', cls: 'cl-board', frame: (sheet) => { const c = el('div', 'cl-clip'); c.append(sheet); return c; }, columns: [{ heading: 'What happened', cards: [{ pic: Q.happened(), big: Q.happened(2), text: W.happened }] }, { heading: 'The important trade-off', cards: [{ pic: Q.trade(), big: Q.trade(2), text: W.trade }] }, { heading: 'What you did', cards: [{ pic: Q.did(), big: Q.did(2), text: Q.whatRule() }] }] }); D.seen = true; keep(); setTray([go('Next', 'board-next')]); await press(); b.close(); }
async function prompts(from = 0) { for (let i = from; i < 3; i++) { step(`q${i + 1}`); const A = W.asks[i], fix = (QS.get('order') || '').split('').map(Number), ord = fix.length === 3 ? fix : [0, 1, 2].sort(() => Math.random() - 0.5); window.ridge.order = ord; setTray([]); says([]); const p = question({ number: i + 1, of: 3, ask: A.ask, evidence: { pic: Q.EV[i]() }, kind: 'words', answers: ord.map((k) => ({ text: A.a[k] })), right: ord.indexOf(0), yes: () => A.yes || Q.afterThree(), hint: A.hint, clue: A.hint, cls: `cl-q cl-q${i + 1}` }); if (AT === 'q1-hint' && !i) { await wait(0.4); const h = document.querySelector('.band [data-sc="hint"]'); if (h) h.click(); step('q1-hint'); } const a = await p; if (a === 'skipped') { document.querySelectorAll('.dq-q').forEach((e) => e.remove()); break; } C.decisions++; D.answers[i] = ord[a]; keep(); } }
async function rewards() { step('reveal'); setTray([]); const picture = postcard(Z.s, B.child.hex); if (KEEP) { try { localStorage.setItem(KEY, picture.toDataURL('image/jpeg', 0.82)); } catch (e) { /* the device keeps nothing */ } } const pts = QS.get('points'), stamped = pts !== null ? +pts >= 75 : AT === 'reveal-stamp' ? true : AT === 'reveal-plain' ? false : KEEP ? stampEarned('marssignal', DISCOVERIES) : false; window.ridge.stamped = stamped; heldBreath(0.5); await new Promise((r) => { reveal({ ...REWARDS, picture, stamped, keep: KEEP ? undefined : false, onDone: r }); }); if (KEEP) gameRecord('marssignal').finish(8); }
// the card that stands up in Noor's hand, with three small signs on its corner: the crest, a route that begins at a known place and a second source
const handCard = () => cv(150, 112, (x) => { x.fillStyle = '#fbf6ea'; x.strokeStyle = '#cdbf9f'; x.lineWidth = 2; x.beginPath(); x.roundRect(1, 1, 148, 110, 8); x.fill(); x.stroke(); crestOn(x, 27, 27, 40); pic(x, 'base', 75, 26, 34); x.strokeStyle = INK; x.lineWidth = 3; x.lineCap = 'round'; x.beginPath(); x.moveTo(98, 26); x.lineTo(130, 26); x.moveTo(123, 19); x.lineTo(130, 26); x.lineTo(123, 33); x.stroke(); x.fillStyle = '#16203f'; x.beginPath(); x.roundRect(98, 58, 40, 40, 5); x.fill(); x.strokeStyle = '#8ff0c8'; x.lineWidth = 4; x.beginPath(); x.moveTo(108, 79); x.lineTo(115, 86); x.lineTo(129, 69); x.stroke(); x.fillStyle = '#8f98a8'; for (const [w, y] of [[72, 62], [72, 76], [48, 90]]) x.fillRect(14, y, w, 5); });
async function handOver() { step('bead'); says([W.well]); setTray([]); sfx('radio'); for (let i = 0; i < 4; i++) setTimeout(() => ping(i + 1), i * 420 / SPEED); await Z.arrive(1.9 / SPEED); chime(); Z.who.noor.pose('hold'); const c = el('div', 'cl-hand', layer); c.append(handCard()); c.style.left = '444px'; c.style.top = '262px'; sfx('card'); B.bubble(W.city, 'left', 540, 96, 400); step('hand-over'); B.tell(W.well); const f = go(W.map, 'finish'); setTray([f]); B.post('end'); await press(); B.post('next'); if (parent === window && !QS.get('stay')) location.href = new URL('../../../world/mars/index.html?from=signal', location.href).href; }
window.ridge = { step: 'start', counts: C, record: () => (KEEP ? REC.read().debrief : D), D, targets: B.targets, page: (x, y) => B.page(x, y), get Z() { return Z; } };
const air = ambience('day'); addEventListener('pointerdown', () => { if (!air.on) { air.on = true; air.level(1); } });
async function main() { if (document.fonts) await document.fonts.ready; await PICS; setTray([]); says([]); Z = dawnYard({ hex: B.child.hex, shapes: B.child.shapes, plate: Q.did(3), busy: () => !!document.querySelector('.dq-board, .dq-q, .ms-rewards') }); Z.go(); await B.open(Z, { corner: true }); B.ready();
  const from = { board: 0, 'q1-hint': 1, reveal: 4, 'reveal-stamp': 4, 'reveal-plain': 4, 'hand-over': 5 }[AT] ?? (/^q\d/.test(AT) ? +AT[1] : 0); if (!AT) { await ending({ id: 'signal', D: DISCOVERIES, keep: KEEP, steps: { debrief, questions: () => prompts(), reveal: rewards, farewell: handOver } }); return; }
  if (from < 1) await debrief(); if (from < 4) await prompts(Math.max(0, from - 1)); if (from < 5) await rewards(); await handOver(); }
void hold; main();
