// main.js: Port Builder's page (../../game/PART-2-PLAN.md, section 8): Florence's band with the tools, the four colours, day and night and "Look around", and the
// pointer over the yellow plates. The place itself is dock.js. The saving, "Undo", "Start again" and the leave button are the shared creativeFrame(). It counts,
// marks and judges nothing, has no discovery glass, and never writes to the record, the ledger or the rewards. When the child leaves it tells the game page:
// { smartPort: 'left', part: '7-port-builder' } in the closing (?ending=1), and { smartPort: 'next', part: '7-port-builder' } at any other time.
import { $, says, setTray, setPlace } from '../../../level-kit/shell.js';
import { setScene, start, QS, canvas, view, project } from '../../../level-kit/stage.js';
import { creativeFrame, invite } from '../../../explorer/creative.js';
import { clickSetup } from '../../port/click.js';
import { get } from '../../port/record.js';
import { sound, ambience } from '../../port/port-sound.js';
import { REWARDS } from '../../game/rewards-data.js';
import { makeDock, HOURS } from './dock.js';
import { left, mid, at, GATE, COLS, ROWS, canPlace, START } from './build-sim.js';
import { PAINT } from './pieces.js';
import { sampleWorld } from './sample.js';
import { ICON } from './icons.js';
import { W } from './words.js';

setPlace({ number: 10, town: 'Smart Port', level: 'Port Builder', label: '' });
const D = makeDock({ flag: (get('flag') || {}).flag }), WORK = ['berth', 'crane', 'road', 'bay', 'remove'], DECO = ['lamp', 'mast', 'tree', 'bench', 'hut'];
let tool = null, phase = 'invite', changes = 0, looked = false, busy = false, spot = 0;   // phase: invite, build or look

// ---- the buttons ----
const TICK = '<svg class="tk" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#1f2a44"/><path d="M6.500 12.500l3.800 3.800 7.200-8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function still(cls, name, pic, fn, words = true) { const b = document.createElement('button'); b.type = 'button'; b.className = `mt ${cls}`; Object.assign(b.dataset, { pressOwn: '', press: 'quiet', pressShine: 'no', pressRing: 'no' }); if (pic) b.innerHTML = pic;
  if (words && name) { const t = document.createElement('span'); t.textContent = name; b.append(t); } else if (name) b.setAttribute('aria-label', name); b.insertAdjacentHTML('beforeend', TICK); b.addEventListener('click', () => { if (busy || phase === 'invite') return; if (b.classList.contains('not')) { sound('tick', { gain: 0.3 }); refuse(b.dataset.tool); return; } sound('tick', { gain: 0.5 }); fn(); }); return b; }
// a plain tool chooses nothing and leaves no square yellow: Florence says why, until the next click anywhere
function refuse(k) { if (tool) { tool = null; draw(); } says([left(D.w, k) <= 0 ? W.say.noneLeft : W.say.noRoom]); addEventListener('pointerdown', () => { if (phase === 'build') tellBuild(); }, { once: true, capture: true }); }
const tellBuild = () => says([tool ? W.say[tool] || W.say.deco : W.say.open]);
const marked = (b, on) => { b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); return b; };
const div = (cls, ...kids) => { const d = document.createElement('div'); d.className = cls; d.append(...kids); return d; };
// a piece of which none is left, or that no free square can take now, is plain and cannot be chosen
const gone = (k) => k !== 'remove' && (left(D.w, k) <= 0 || !Array.from({ length: COLS * ROWS }, (_, i) => canPlace(D.w, k, i % COLS, Math.floor(i / COLS))).some(Boolean));
function toolButton(k) { const b = marked(still('', W.tools[k], ICON[k](PAINT[D.w.colour]), () => { tool = tool === k ? null : k; draw(); }), tool === k); b.dataset.tool = k; if (gone(k)) { b.classList.add('not'); b.setAttribute('aria-disabled', 'true'); b.dataset.press = 'off'; } return b; }
const corner = div('corner'); view.append(corner);
const wait = (ms) => new Promise((r) => setTimeout(r, ms)), frames = (n) => new Promise((r) => { const f = () => (n-- > 0 ? requestAnimationFrame(f) : r()); f(); }), fade = $('fade');
const changed = () => { changes++; f.changed(); };

// what stands in the band, which squares are yellow and what Florence says, all from the state
function draw() { if (tool && gone(tool)) tool = null; D.glow(phase === 'build' ? tool : null); corner.hidden = phase !== 'build'; if (phase === 'invite') return;
  if (phase === 'look') { setTray([still('backTo nextView', W.next, null, () => goNext()), still('backTo', W.back, null, () => goBack())]); tellLook(); return; }
  const cols = div('cols', ...PAINT.map((c, i) => { const b = marked(still('col', W.colours[i], null, () => { if (D.w.colour === i) return; D.paint(i); changed(); draw(); }, false), D.w.colour === i); b.style.setProperty('--c', c); b.dataset.colour = i; return b; }));
  const hour = (on, name) => { const b = marked(still('hour', name, null, () => setNight(on)), D.w.night === on); b.dataset.night = on; b.querySelector('.tk').remove(); return b; };
  const look = still('look', W.look, null, () => goLook()); if (!looked && changes >= 5) { look.dataset.press = 'next'; delete look.dataset.pressRing; }
  setTray([div('tools', ...[...WORK, ...DECO].map(toolButton)), cols, div('eye', div('switch', hour(false, W.day), hour(true, W.night)), look), f.leaveButton]);
  tellBuild(); }

// ---- the build view, the three places of "Look around", and day and night ----
const PLACES = ['sea', 'gate', 'quay'], tellLook = () => says([W.say.look[PLACES[spot]] || W.say.look.quay]);   // one sentence for each place, changed as the camera sets off
async function goLook() { looked = true; tool = null; phase = 'look'; busy = true; spot = 0; draw(); await D.look(PLACES[spot]); busy = false; }
async function goNext() { spot = (spot + 1) % PLACES.length; tellLook(); busy = true; await D.look(PLACES[spot]); busy = false; }
async function goBack() { busy = true; await D.look('build'); phase = 'build'; busy = false; draw(); }
async function setNight(on) { if (D.w.night === on) return; busy = true; fade.classList.add('on'); await wait(320); D.night(on); ambience(HOURS[on ? 1 : 0]); changed(); draw(); await frames(2); fade.classList.remove('on'); busy = false; }

// ---- the pointer over the board ----
const can = () => phase === 'build' && !busy;
canvas.addEventListener('pointermove', (e) => { const k = can() ? D.pick(e) : null; D.over(k); view.classList.toggle('can', !!k); });
canvas.addEventListener('pointerleave', () => D.over(null));
canvas.addEventListener('click', (e) => { if (!can() || !tool) return; const k = D.pick(e); if (!k) return; const [c, r] = at(k); if (tool === 'remove' ? D.lift(c, r) : D.put(tool, c, r)) { changed(); draw(); D.over(D.pick(e)); } });

// ---- the sounds of the dock at work: soft, and only from what the child can see ----
D.heard = ({ e }) => { if (phase === 'invite') return; const n = { horn: ['horn', 0.35], lift: ['crane', 0.22], foot: ['bong', 0.3], down: ['bong', 0.3], lorry: ['whoosh', 0.2] }[e]; if (n) try { sound(n[0], { gain: n[1] }); } catch (err) { /* no sound */ } };

// ---- the frame: it brings back the dock that is kept ----
const FULL = QS.get('world') === 'full'; if (FULL) D.write(sampleWorld());
const f = creativeFrame({ key: FULL ? 'smartport.creative.check' : REWARDS.creative.key, fresh: FULL, read: D.read, onLeave: () => parent.postMessage({ smartPort: QS.get('ending') === '1' ? 'left' : 'next', part: '7-port-builder' }, '*'),
  write: (d) => { const was = D.w.night; tool = null; D.write(d); if (D.w.night !== was) { fade.style.transition = 'none'; fade.classList.add('on'); void fade.offsetWidth; fade.style.transition = ''; frames(2).then(() => fade.classList.remove('on')); ambience(HOURS[D.w.night ? 1 : 0]); } if (phase === 'build') draw(); } });
f.leaveButton.classList.remove('next', 'sun'); f.leaveButton.classList.add('leave'); Object.assign(f.leaveButton.dataset, { pressOwn: '', press: 'quiet', pressShine: 'no', pressRing: 'no' });
corner.append(f.undoButton, f.resetButton);
setScene(D.s); start(); clickSetup({ level: 'builder', lures: false }); draw();
addEventListener('pointerdown', () => ambience(HOURS[D.w.night ? 1 : 0]), { once: true });
frames(3).then(() => fade.classList.remove('on'));
const begin = () => { phase = 'build'; draw(); };
// the invitation is only for a dock that still is the starting dock: a child who comes back to work of their own goes on at once
if (QS.get('invite') === 'no' || JSON.stringify(D.read().cells) !== JSON.stringify(START.cells)) begin(); else invite({ id: 'port', picture: REWARDS.creative.invite, line: REWARDS.creative.line, challenge: REWARDS.creative.challenge, onStart: begin });

// for the script that plays it with the mouse: where things are on the page and what the state is; it only reads
window.builder = { ready: true, get phase() { return phase; }, get busy() { return busy; }, get tool() { return tool; }, get changes() { return changes; }, get steps() { return f.steps; }, read: D.read, dock: D, left: (k) => left(D.w, k), can: (k) => D.can(k), GATE,
  square: (k, h = 0) => { const [x, z] = mid(...at(k)); return project(x, h, z, canvas.getBoundingClientRect()).map(Math.round); }, corners: (k) => { const [x, z] = mid(...at(k)), r = canvas.getBoundingClientRect(); return [[-3, -3], [3, -3], [3, 3], [-3, 3]].map(([a, b]) => project(x + a, 0, z + b, r)); },
  say: () => $('say').innerText.trim(), moving: () => [...document.querySelectorAll('[data-press="next"]')].map((b) => b.innerText.trim()), sim: () => { const s = D.sim; return { out: s.out, ships: s.ships.length, foot: Object.values(s.cranes).map((c) => c.foot.length), bays: Object.values(s.bays).map((b) => b.boxes.length), car: s.car.at, job: s.car.job && s.car.job.kind }; } };
