// level.js: My Rescue Command Centre's page (../../game/PART-2-PLAN.md, section 8): Florence's band with its four tabs of tools, the buttons over the picture,
// the pointer in the rooms, and the crew photograph. The place itself is studio.js. The saving, "Undo", "Start again" and the leave button are the shared
// creativeFrame(). Nothing here is counted, timed or judged; there is no discovery glass, and the record, the ledger and the rewards are never written to.
// When the child leaves it tells the game page: { rescueCrew: 'left', part: '7-command-centre' }.
import { $, says, setTray, setPlace } from '../../../level-kit/shell.js';
import { setScene, start, QS, canvas, view, THREE } from '../../../level-kit/stage.js';
import { creativeFrame, invite } from '../../../explorer/creative.js';
import { SOUND } from '../../valley/valley-sound.js';
import { REWARDS } from '../../game/rewards-data.js';
import { makeStudio, CREW, BOARDS, ROOM_PAINTS, MACHINE_PAINTS, MACHINES, TIMES, ROOMS } from './studio.js';
import { KINDS, EXTRAS, THING, EXTRA_PIC, TIME_PIC, SNOW_PIC, onWall } from './things.js';
import { PICTURES, GROUNDS, picIcon, groundIcon } from './emblem.js';
import { sampleWorld } from './sample.js';
import { W } from './words.js';
import { run } from '../../../engage/base.js';

const SHOT = QS.get('shot'); if (SHOT) document.body.dataset.shot = '';
setPlace({ number: 7, town: 'Rescue Crew', level: 'My Rescue Command Centre', label: '' });
const X = makeStudio(), { s } = X;
let phase = 'invite', tab = 'crew', place = null, machine = null, tool = null, drag = null, moving = false, changes = 0, photoed = false, swallow = 0;   // phase: invite, build, photo. place: a room; machine: a machine; tool: a thing's kind or 'tally'

// ---- the buttons: still, yellow and raised; the chosen one is pressed in and has a dark tick ----
const TICK = '<svg class="tk" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#1d2433"/><path d="M6.500 12.500l3.800 3.800 7.200-8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const div = (cls, ...kids) => { const d = document.createElement('div'); d.className = cls; d.append(...kids); return d; };
function still(cls, name, pic, fn, { words = true, on = false } = {}) { const b = document.createElement('button'); b.type = 'button'; b.className = `mt ${cls}${on ? ' on' : ''}`; Object.assign(b.dataset, { pressOwn: '', press: 'quiet', pressShine: 'no', pressRing: 'no' }); if (typeof pic === 'string') b.innerHTML = pic; else if (pic) b.append(pic);
  if (words && name) { const t = document.createElement('span'); t.textContent = name; b.append(t); } else if (name) { b.title = name; b.setAttribute('aria-label', name); } b.insertAdjacentHTML('beforeend', TICK); if (on) b.setAttribute('aria-pressed', 'true'); b.addEventListener('click', () => { SOUND.click(); fn(b); }); return b; }
const disc = (name, hex, on, fn, back = false) => { const b = still('col', name, `<i>${back ? BACK : ''}</i>`, fn, { words: false, on }); b.style.setProperty('--c', hex); return b; };
// the first disc of a room or a machine is the way back to its first colour: a small curved arrow lies over the colour
const BACK = '<svg viewBox="0 0 16 16" aria-hidden="true"><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M3.200 5.600 H9.600 A3.700 3.700 0 0 1 9.600 13 H5.400 M6 2.600 L3 5.600 L6 8.600" stroke="#fff" stroke-width="4.400"/><path d="M3.200 5.600 H9.600 A3.700 3.700 0 0 1 9.600 13 H5.400 M6 2.600 L3 5.600 L6 8.600" stroke="#1d2433" stroke-width="2.200"/></g></svg>';
// the paints of a room or a machine: a paint that looks the same as the first colour is left out, and the first disc then carries its tick
const paints = (list, built, now, fn) => { const same = (hex) => !!hex && hex.toLowerCase() === built.toLowerCase(); return div('paints', ...list.map(([k, hex], i) => { if (i && same(hex)) return null; const b = disc(W.names[k], hex || built, now === i || (!i && same(list[now][1])), act(() => fn(i)), !i); b.dataset.paint = i; return b; }).filter(Boolean)); };
const did = () => { if (f.changed()) { changes++; mind(); } }, ready = () => phase === 'build' && !moving;
const act = (fn) => () => { if (!ready()) return; fn(); did(); draw(); };

const layer = div('mc-layer'), corner = div('mc-corner'); view.append(layer, corner);
const DOOR = '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="8" y="4" width="16" height="25" rx="2" fill="#fff" stroke="#1d2433" stroke-width="2.6"/><circle cx="20" cy="17" r="1.8" fill="#1d2433"/></svg>', cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
const doors = Object.keys(ROOMS).map((r) => { const b = still('door', cap(W.rooms[r]), DOOR, () => { if (ready()) openRoom(r); }, { words: false }); b.dataset.room = r; layer.append(b); return b; });
const rings = MACHINES.map((n) => { const b = still('ring', W.machines[n], null, () => { if (ready()) openMachine(n); }, { words: false }); b.dataset.machine = n; layer.append(b); return b; });
const photoB = still('go', W.photo, null, () => { if (ready()) photograph(); }), backB = still('go wide', W.photoBack, null, () => backFromPhoto());

// what may be the next press: only the photograph button, from the tenth change of a visit until it has been pressed once
function mind() { const next = changes >= 10 && !photoed; photoB.dataset.press = next ? 'next' : 'quiet'; if (next) delete photoB.dataset.pressRing; else photoB.dataset.pressRing = 'no'; }
const TOOLS = {
  crew: () => { const w = X.w(), cur = w.emblem; return div('tools crew', div('rw', ...Object.keys(CREW).map((k) => disc(W.names[k], CREW[k], w.colour === k, act(() => X.setCrew({ colour: k }))))),
    div('rw', ...PICTURES.map((k) => still('pic', W.names[k], picIcon(k), act(() => X.setCrew({ picture: k })), { words: false, on: cur.picture === k })), div('sp'), ...GROUNDS.map((k) => still('pic', W.names[k], groundIcon(k), act(() => X.setCrew({ ground: k })), { words: false, on: cur.ground === k })))); },
  station: () => { const w = X.w(); return div('tools', div('rw', ...BOARDS.map(([k, hex], i) => disc(W.names[k], hex, w.boards === i, act(() => X.setBoards(i))))),
    div('rw', ...Object.keys(TIMES).map((k) => still('time', W.times[k], TIME_PIC[k], act(() => X.setTime(k, true)), { words: false, on: w.time === k })), div('sp'), still('snow', W.snow, SNOW_PIC, act(() => X.setSnow(!w.snow)), { on: w.snow }))); },
  rooms: () => names(Object.keys(ROOMS), (r) => cap(W.rooms[r]), doors, 'room', openRoom), machines: () => names(MACHINES, (n) => W.machines[n], rings, 'machine', openMachine) };
// the names of the rooms or of the machines, three to a row; while the pointer is over a name, its door or ring over the picture is drawn larger
function names(list, word, marks, key, open) { const all = list.map((k) => { const b = still('name', word(k), null, () => { if (ready()) open(k); }), m = marks.find((q) => q.dataset[key] === k); b.dataset[key] = k; b.addEventListener('pointerenter', () => m.classList.add('hot')); b.addEventListener('pointerleave', () => m.classList.remove('hot')); return b; }); return div('tools', div('rw', ...all.slice(0, 3)), div('rw', ...all.slice(3))); }
const filled = new Set();   // the rooms in which something has been put down in this visit
const say = () => (tool ? W.sayTool : place ? (filled.has(place) && X.listOf(place).length ? W.sayPlaced : W.sayRoom) : machine ? W.sayMachine : tab === 'rooms' ? W.sayRooms : tab === 'machines' ? W.sayMachines : W.sayOpen);

// what stands in the band and over the picture, all from the state
function draw() { const build = phase === 'build'; for (const b of [...doors, ...rings]) b.classList.remove('hot'); corner.hidden = !build; layer.hidden = !build; doors.forEach((b) => { b.hidden = !(build && tab === 'rooms' && !place); }); rings.forEach((b) => { b.hidden = !(build && tab === 'machines' && !machine && !tool && !moving); });
  X.life.pause(!build || !!tool || !!drag); X.glow(!build ? null : tool === 'tally' ? 'tally' : tool ? { room: place, wall: onWall(tool) } : null); lastMark = null; if (phase === 'invite') return;
  if (phase === 'photo') { setTray([backB]); backB.style.visibility = photoUp ? '' : 'hidden'; says(photoUp ? [W.sayPhoto] : []); return; }
  says([say()]); $('say').classList.toggle('long', say() === W.sayPlaced); const w = X.w();
  if (place) setTray([still('back', W.roomBack, null, () => { if (ready()) whole(); }), paints(ROOM_PAINTS, ROOMS[place].built, w.rooms[place].paint, (i) => X.paintRoom(place, i)),
    div('things', ...KINDS.filter(() => true).map((k) => { const none = onWall(k) && !ROOMS[place].wall.length, b = still('thing', W.things[k], THING[k], () => { if (!ready()) return; tool = tool === k ? null : k; draw(); }, { on: tool === k }); if (none) b.style.visibility = 'hidden'; return b; })), f.leaveButton]);
  else if (machine) { const q = w.machines[machine]; setTray([still('back', W.machineBack, null, () => { if (ready()) whole(); }), paints(MACHINE_PAINTS, X.firstPaint[machine], q.paint, (i) => X.paintMachine(machine, i)),
    div('things four', ...EXTRAS.map((k) => still('thing', W.extras[k], EXTRA_PIC[k], act(() => X.wear(machine, k)), { on: q.extra === k }))), ...(machine === 'tally' ? [still('go', W.tallyMove, null, () => { if (ready()) { tool = 'tally'; machine = null; X.look2('whole'); draw(); } })] : []), f.leaveButton]); }
  else setTray([div('tabs', ...Object.keys(TOOLS).map((k) => { const b = still('tab', W.tabs[k], null, () => { if (!ready()) return; tab = k; tool = null; draw(); }, { on: tab === k }); b.dataset.tab = k; return b; })), TOOLS[tab](), photoB, f.leaveButton]); }
function openRoom(r) { place = r; tool = null; X.look2(r); draw(); } function openMachine(n) { machine = n; tool = null; X.look2(n); draw(); } function whole() { place = machine = tool = null; X.look2('whole'); draw(); }

// the buttons over the picture follow their places
const AT = { call: [-4.4, 0.55, 3.4], map: [-4.4, 3.95, 3.4], override: [0.35, 3.95, 3.4], hall: [2.5, 0.55, 3.4], deck: [6.4, 3.95, 3.4] };
let lastMark = null; const tickAll = s.tick; s.tick = (t, dt) => { tickAll(t, dt); if (layer.hidden) return; const r = canvas.getBoundingClientRect(), v = view.getBoundingClientRect(), to = (b, [x, y]) => { b.style.left = `${x - v.left}px`; b.style.top = `${y - v.top}px`; }; void r; for (const b of doors) if (!b.hidden) to(b, X.point(...AT[b.dataset.room])); if (rings[0].hidden) return; const at = Object.fromEntries(rings.map((b) => [b.dataset.machine, X.machinePoint(b.dataset.machine)])), [a, c] = [at.tally, at.trundle], d = Math.hypot(a[0] - c[0], a[1] - c[1]); if (d < 70) a[1] -= 70 - d; for (const b of rings) to(b, at[b.dataset.machine]); };   // Tally in the crew hall stands close behind Trundle: its ring goes a little higher, so that the two stay apart

// ---- the pointer in a room: with a thing chosen a click on a glowing place puts it there; with nothing chosen a click lifts a thing out and a drag moves it ----
canvas.addEventListener('pointermove', (e) => { if (!ready()) { view.classList.remove('can'); return; } if (drag) { if (!drag.on && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 7) { drag.on = true; X.life.pause(true); X.glow({ room: place, wall: onWall(drag.o.kind) }); } if (drag.on) { X.carry(drag.o, e); X.pickSpot(e); } return; }
  const o = tool ? X.pickSpot(e) : place ? X.pickThing(e, place) : null; view.classList.toggle('can', !!o); });
canvas.addEventListener('pointerdown', (e) => { if (!ready() || e.button || tool || !place) return; const o = X.pickThing(e, place); if (!o) return; drag = { o, x: e.clientX, y: e.clientY, on: false }; try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* the drag ends at the edge */ } });
canvas.addEventListener('pointerup', (e) => { if (!drag) return; const d = drag; drag = null; swallow = performance.now(); if (!ready()) { X.carry(d.o, null); return; } if (d.on) { const to = X.pickSpot(e); if (to) X.shift(d.o, to.spot); else X.carry(d.o, null); } else X.lift(d.o); did(); draw(); });
canvas.addEventListener('pointercancel', () => { if (drag) { X.carry(drag.o, null); drag = null; draw(); } });
canvas.addEventListener('click', async (e) => { if (!ready() || !tool || performance.now() - swallow < 60) return; const o = X.pickSpot(e);
  if (tool === 'tally') { tool = null; if (o && o.tally !== X.w().machines.tally.room) { moving = true; draw(); await X.moveTally(o.tally); moving = false; did(); } draw(); return; }
  if (!o) tool = null; else { X.place(place, tool, o.spot); filled.add(place); did(); } draw(); });

// ---- the crew photograph ----
let photoUp = false, paper = null; const veil = div('mc-veil');
// RC-8: the photograph comes up out of its own plain paper in 1.2 seconds
async function photograph() { photoed = true; phase = 'photo'; photoUp = false; tool = place = machine = null; mind(); draw(); if (!await X.gather() || phase !== 'photo') return; const pic = X.snap(), h = s.hemi, h0 = h.intensity; SOUND.camera(); run(0.2, (k) => { h.intensity = h0 * (1 + 0.5 * Math.sin(k * Math.PI)); }).then(() => { h.intensity = h0; });   // the light of the place rises and falls once (RC-8); never a white sheet
  paper = div('mc-photo', pic); view.append(veil, paper); photoUp = true; draw(); }
function backFromPhoto() { if (phase !== 'photo') return; if (paper) paper.remove(); veil.remove(); paper = null; phase = 'build'; X.home(); X.look2('whole'); draw(); }

// ---- the frame: it brings back the world that is kept ----
const SAMPLE = QS.get('world') === 'sample'; if (SAMPLE || SHOT) X.write(sampleWorld()); else X.write(X.first());
const f = creativeFrame({ key: SAMPLE || SHOT ? 'rescuecrew.creative.check' : REWARDS.creative.key, fresh: SAMPLE || !!SHOT, read: X.read, write: (d) => { tool = null; X.write(d); if (phase === 'build') draw(); }, onLeave: () => { parent.postMessage({ rescueCrew: 'left', part: '7-command-centre' }, '*'); } });
f.leaveButton.classList.remove('next', 'sun'); f.leaveButton.classList.add('leave'); Object.assign(f.leaveButton.dataset, { pressOwn: '', press: 'quiet', pressShine: 'no', pressRing: 'no' });
corner.append(f.undoButton, f.resetButton);
X.look2('whole', 0); s.still = true; setScene(s); start(); draw();
SOUND.ambience('command'); setTimeout(() => $('fade').classList.add('gone'), 120);
const begin = () => { phase = 'build'; X.begin(); draw(); };
if (SHOT) shoot(); else if (QS.get('invite') === 'no') begin(); else Object.assign(invite({ id: 'resc', picture: REWARDS.creative.invite, line: REWARDS.creative.line, challenge: REWARDS.creative.challenge, onStart: begin }).button.dataset, { pressOwn: '', press: 'next' });

// the invitation's picture: the sample world with Sam in the armchair, Captain Ife at the tea trolley and Maple in her bed
function shoot() { s.minAspect = 0.1; X.pose('sam', X.live.call[2]); X.pose('ife', X.live.map[1]); let n = 0; const q = () => { if (++n > 14) window.shotReady = true; else requestAnimationFrame(q); }; q(); }

// for the scripts that play it with the mouse: where things are on the page and what the state is. It only reads
window.centre = window.rescue = { ready: true, step: 'create', get phase() { return phase; }, get tab() { return tab; }, get place() { return place; }, get machine() { return machine; }, get tool() { return tool; }, get moving() { return moving; }, get photoUp() { return photoUp; }, get steps() { return f.steps; }, get changes() { return changes; }, get busy() { return X.busy; }, read: X.read, studio: X, THREE,
  spot: (r, i, h = 0) => X.spotPoint(r, i, h).map(Math.round), tally: (r) => X.tallyPoint(r).map(Math.round), thing: (r, i) => { const o = X.live[r][i]; if (!o) return null; const b = new THREE.Box3().setFromObject(o.g).getCenter(new THREE.Vector3()), p = b.project(X.camera), c = canvas.getBoundingClientRect(); return [Math.round(c.left + (p.x + 1) / 2 * c.width), Math.round(c.top + (1 - p.y) / 2 * c.height)]; },
  say: () => $('say').innerText.trim(), next: () => document.querySelectorAll('[data-press="next"]').length };
