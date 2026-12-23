// Mars Signal Crisis, the whole game (../DIRECTION.md sections 7 to 10, ../BUILDER-RULES.md section 10). Every part is opened from its own folder in a frame that fills the page, as it is, and goes on being played
// by its own code; this page keeps the order, the list of finished parts, the music and the way to the map of Mars. The three choices on a finished mission, the attempts, the stamp and the rewards are the shared shell's.
// THE HOME SCREEN IS A STAND-IN for the ridge map, which waits for its design agent: the small model of the plot (../ridge/, plot) with nine plain signs in two rows. Only home() and lay() change when the map is built.
import { says, setTray, btn, setPlace } from '../../level-kit/shell.js';
import { newScene, setScene, start, view } from '../../level-kit/stage.js';
import { watchPressable, cornerButton, markPressable } from '../../pressable/pressable.js';
import { discoveries } from '../../discovery/discovery.js';
import { playPiece, stop as stopMusic, isOn as musicOn, setOn as setMusic, hush as hidden } from '../../game/music.js';
import { finishedChoices, askReplay, PASSPORT } from '../../mars-chapter/shell/finished.js';
import { gameRecord, stampEarned } from '../../mars-chapter/shell/attempt.js';
import { DISCOVERIES } from '../ridge/discoveries.js';
import { COLOURS } from '../ridge/layout.js';
import { READY as PICS } from '../ridge/pics.js';
import * as sets from '../ridge/sets.js';
import * as REC from '../ridge/record.js';
import { sfx } from '../ridge/ridge-sound.js';
import { drawBadge, factPicture } from '../levels/8-closing/pics.js';
import { FIXED, W as CW } from '../levels/8-closing/words.js';
import { W } from './words.js';
const $ = (id) => document.getElementById(id), QS = new URLSearchParams(location.search), PREFIX = 'marssignal', WORLD = '../../world/mars/index.html?from=signal', RULE = 6, CREATIVE = 7, CLOSING = 8;
export const LEVELS = [['sign', '0-opening'], ['chase', '1-signal-chase'], ['rover', '2-rover-rescue'], ['relay', '3-relay-repair'], ['orders', '4-false-orders'], ['night', '5-colony-blackout'], ['rule', '6-final-challenge'], ['creative', '7-network-builder'], ['debrief', '8-closing']].map(([key, folder], i) => ({ i, key, name: W.name[key], page: `../levels/${folder}/index.html` })); const order = LEVELS.map((q) => q.i), byKey = (k) => LEVELS.findIndex((q) => q.key === k);
setPlace({ number: 17, town: 'Mars Signal Crisis', level: '', label: '' }); const G = gameRecord(PREFIX), sample = QS.has('map') ? Math.max(0, Math.min(9, +QS.get('map') || 0)) : null, done = () => (sample === null ? G.done() : order.slice(0, sample));
const isOpen = (i, d = done()) => d.includes(i) || i === 0 || (i >= CREATIVE ? d.includes(RULE) : d.includes(i - 1)), nextOne = (d = done()) => order.find((i) => isOpen(i, d) && !d.includes(i)) ?? -1, sentence = (d) => (order.every((i) => d.includes(i)) ? W.all : W.now[1 + Math.max(-1, ...d.filter((i) => i <= RULE))]);

// ---- the page ----
document.body.insertAdjacentHTML('beforeend', '<div class="play ui" id="play" hidden><div id="hold"></div></div>'); const app = document.querySelector('.app'), layer = document.createElement('div'); layer.className = 'rm-lay'; view.append(layer); const row = document.createElement('div'); row.className = 'corner'; row.id = 'corner'; let playing = -1, frame = null, choices = null, guard = 0; const page = window.game = { shown: 0 };
const small = (t, f) => { const b = btn(t, 'quiet', () => { if (!choices) f(); }); b.type = 'button'; b.dataset.press = 'wait'; b.dataset.pressRing = 'no'; b.dataset.pressOwn = ''; return b; }, reset = small('Start a new game', () => askReplay({ ...shell(), onReplay: newGame })), music = small(musicOn() ? 'Music on' : 'Music off', () => { setMusic(!musicOn()); music.textContent = musicOn() ? 'Music on' : 'Music off'; tune(); }); row.append(reset, music); view.append(row);
// the fact stands on the back of the postcard, so the discovery book's own separate card is never dealt here
function noCard() { try { const k = 'marssignal.discovery.v1', d = JSON.parse(localStorage.getItem(k)); if (d && !d.card) { d.card = 1; localStorage.setItem(k, JSON.stringify(d)); } } catch (e) { /* no memory on this device */ } }
noCard(); const book = discoveries(DISCOVERIES, { map: row, button: (l, k, f) => btn(l, k === 'sun' ? 'sun' : 'quiet', f), names: LEVELS.map((q) => q.name), finished: () => done().includes(CLOSING) }); for (const b of [...row.children]) if (b !== reset && b !== music) { b.dataset.press = 'wait'; b.dataset.pressRing = 'no'; b.dataset.pressOwn = ''; row.prepend(b); }
cornerButton({ into: view, icon: 'world', says: 'World map', label: 'World map', buttonClass: 'btn sun', map: () => { location.href = WORLD; } }); watchPressable({ press: '.rm-sign.btn', sparkles: false, off: () => !!choices });
const card = () => { try { return localStorage.getItem('marssignal.postcard.v1') || ''; } catch (e) { return ''; } }, shell = () => ({ prefix: PREFIX, into: view, D: DISCOVERIES, keys: ['marssignal.v1'], passport: CW.concept || PASSPORT.marssignal, rewards: { picture: card(), title: FIXED.title, line: CW.well, badge: { slug: 'communications-engineer', title: FIXED.badge, career: FIXED.career, draw: drawBadge, colour: '#1f9e98' }, fact: { title: FIXED.title, text: FIXED.fact, picture: factPicture() } } });

// ---- the stand-in home ----
const TICK = '<svg class="tick" viewBox="0 0 26 26" aria-hidden="true"><circle cx="13" cy="13" r="11.5" fill="#127f7b" stroke="#fff" stroke-width="2.4"/><path d="M7.4 13.6l3.8 3.9 7.4-8.6" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>', AT = [[150, 418], [390, 418], [620, 418], [850, 418], [1090, 418], [200, 482], [480, 482], [770, 482], [1060, 482]];
let model = null; function home() { const sign = sample === null && G.has(0) ? REC.field('sign') : { colour: null, shapes: [] }, key = `${sign.colour}${sign.shapes}`; if (!model || model.key !== key) { const s = newScene(74), S = sets.plot(s, { colour: COLOURS[sign.colour] || '#4aa8ec', shapes: sign.shapes }); s.tick = (t, dt) => S.tick(t, Math.min(dt, 0.1)); s.key = key; model = s; } return model; }
function showMap() { const d = done(); app.classList.remove('asleep'); $('play').hidden = true; $('hold').replaceChildren(); reset.hidden = !d.length; (noCard(), book.refresh()); setScene(home()); setTray([]); says([sentence(d)]); lay(d); guard = performance.now() + 500; page.shown++; }
function lay(d) { layer.replaceChildren(); const nx = nextOne(d); for (const q of LEVELS) { const open_ = isOpen(q.i, d), [x, y] = AT[q.i], e = document.createElement(open_ ? 'button' : 'span'); e.className = `rm-sign ${open_ ? 'btn sun' : 'shut'}`; e.style.left = `${x / 12.8}%`; e.style.top = `${y / 5.3}%`; e.dataset.k = `sign-${q.key}`; e.append(q.name); if (open_) { e.type = 'button'; if (d.includes(q.i)) e.insertAdjacentHTML('beforeend', TICK); e.dataset.pressOwn = ''; if (q.i === nx) markPressable(e, 'next'); else { e.dataset.pressRing = 'no'; markPressable(e, 'wait'); } e.addEventListener('click', () => press(q.i)); } else e.addEventListener('click', () => { if (choices) return; e.classList.remove('rock'); void e.offsetWidth; e.classList.add('rock'); sfx('clip'); says([W.shut[q.key]]); }); layer.append(e); } }
function press(i) { if (playing >= 0 || choices || performance.now() < guard) return; sfx('tape'); open(i); }

// ---- playing a part in its frame ----
const empty = (() => { const s = newScene(10, {}); Object.assign(s, { eye: [0, 3, 10], at: [0, 3, 0], fov: 40, still: true }); return s; })();
function open(i, whole = false) { playing = i; const q = new URLSearchParams(); for (const k of ['speed']) if (QS.has(k)) q.set(k, QS.get(k)); if (i === 0 && !whole && G.has(0)) q.set('from', 'yard'); if (sample !== null) q.set('record', 'none'); q.set('next', 'Go on'); frame = document.createElement('iframe'); frame.title = LEVELS[i].name; const f = frame; f.addEventListener('load', () => { try { f.contentWindow.addEventListener('pointerdown', heardIt, true); f.contentWindow.focus(); } catch (e) { /* the music starts with the next press */ } }); frame.src = `${LEVELS[i].page}?${q}`; $('hold').replaceChildren(frame); $('play').hidden = false; app.classList.add('asleep'); setScene(empty); tune(); }
function finished(i) { if (sample !== null) return; G.finish(i); if (i === RULE) { G.complete(); stampEarned(PREFIX, DISCOVERIES); } }
function leave() { if (playing < 0) return; playing = -1; frame = null; showMap(); tune(); }
addEventListener('message', (e) => { if (!frame || e.source !== frame.contentWindow || !e.data || typeof e.data !== 'object' || !e.data.marsSignal) return; const what = e.data.marsSignal, i = byKey(e.data.part); if (i !== playing) return; if (what === 'map') leave(); if (what === 'end' && i !== CLOSING) finished(i); if (what === 'next') { finished(i); if (i === CLOSING) { page.toWorld = true; location.href = WORLD; return; } leave(); } });
function newGame() { choices = null; open(0, true); }

// ---- music: the pieces the owner chose for Eco Town, until the owner chooses others (../DIRECTION.md, section 10). The rescue, the repair, the orders, the night and the dawn have ambience only ----
let heard = false; const TUNES = [['flowerbed-fields', 0.14], ['eight-bit-medium', 0.08], null, null, null, null, null, ['eight-bit-medium', 0.08], ['summer-sunday', 0.1]], tuneFor = () => (playing < 0 ? ['flowerbed-fields', 0.14] : TUNES[playing]);
function tune() { if (!heard) return; const m = tuneFor(); if (m) playPiece(...m); else stopMusic(); } const heardIt = () => { if (heard) return; heard = true; setTimeout(tune, 50); }; addEventListener('pointerdown', heardIt, true); document.addEventListener('visibilitychange', () => hidden(document.hidden));

// ---- what the play script reads, and the beginning ----
Object.defineProperties(page, { playing: { get: () => playing }, done: { get: () => done() }, complete: { get: () => G.isComplete() }, music: { get: () => (heard ? tuneFor() : null) } });
await PICS; start(); if (sample === null && !done().length) { setScene(empty); newGame(); } else { showMap(); if (sample === null ? G.isComplete() && done().includes(CLOSING) : QS.has('choices')) choices = finishedChoices({ ...shell(), onCreate: () => { choices = null; open(CREATIVE); }, onReplay: newGame, onDiscoveries() {}, onMap: () => { choices = null; guard = performance.now() + 500; } }); } window.ready = true;
