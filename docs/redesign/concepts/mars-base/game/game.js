// Mars Base, the whole game (../DIRECTION.md sections 5 to 8, ../BUILDER-RULES.md section 11). Its home is the base view (base.js), made from the record every time it is shown, with a yellow plate on the floor of each
// room whose part is open. A plate opens its part from the part's own folder in a frame that fills the page. The three choices, the attempts, the stamp and the rewards are the chapter's shell.
//   ?done=N   the base view as after the first N parts, with a ready-made record and nothing written (&poor for the poor record, &choices for the three choices);   ?speed=<n> plays faster (for checking only)
import { $, says, setTray, btn, setPlace } from '../../level-kit/shell.js';
import { newScene, setScene, start, view, cam } from '../../level-kit/stage.js';
import { watchPressable, cornerButton, markPressable } from '../../pressable/pressable.js';
import { discoveries } from '../../discovery/discovery.js';
import { playPiece, stop as stopMusic, isOn as musicOn, setOn as setMusic, hush as hidden } from '../../game/music.js';
import { finishedChoices, askReplay, PASSPORT } from '../../mars-chapter/shell/finished.js';
import { gameRecord, stampEarned } from '../../mars-chapter/shell/attempt.js';
import { THREE } from '../hab/mats.js';
import { DISCOVERIES } from '../hab/discoveries.js';
import { read, READY, POOR } from '../hab/record.js';
import { sfx } from '../hab/hab-sound.js';
import { buildBase, PLATES } from './base.js';
import { PREFIX, rewards } from '../levels/8-closing/rewards-data.js';
import { cards, newest } from '../levels/8-closing/story.js';
import { W as WC } from '../levels/8-closing/words.js';
import { W as WO } from '../levels/0-opening/words.js';
const QS = new URLSearchParams(location.search), WORLD = '../../world/mars/index.html?from=mbase';
// the names are the owner's and the writer's (../WORDS-WRITTEN.md, B9). The opening and the closing have no plate name there, so theirs are not shown
export const LEVELS = [['opening', '', '0-opening'], ['hunt', 'Sensor Hunt', '1-sensor-hunt'], ['pipes', 'Data Pipes', '2-data-pipes'], ['brains', 'Wrong Brain', '3-wrong-brain'], ['chase', 'Fault Chase', '4-fault-chase'], ['crisis', 'Life-support Crisis', '5-life-support-crisis'], ['night', 'The Night Fault', '6-one-cause'], ['studio', 'Mars Base Studio', '7-mars-base-studio'], ['closing', '', '8-closing']].map(([key, name, dir], i) => ({ key, name, i, page: `../levels/${dir}/index.html` }));
const NIGHT = 6, STUDIO = 7, CLOSING = 8, G = gameRecord(PREFIX), sample = QS.has('done') ? Math.max(0, Math.min(9, +QS.get('done') || 0)) : null, order = LEVELS.map((q) => q.i), done = () => (sample === null ? G.done() : order.slice(0, sample)), rec = () => (sample === null ? newest(read()) : QS.has('poor') ? POOR : READY);
const isOpen = (i, d) => d.includes(i) || i === 0 || (i >= STUDIO ? d.includes(NIGHT) : d.includes(i - 1)), nextOne = (d) => order.find((i) => isOpen(i, d) && !d.includes(i)) ?? -1;
setPlace({ number: 15, town: 'Mars Base', level: '', label: '' });
// Florence's words on the base view are the closing's own sentences about the part that was finished last, so that they are always true of the record that the picture is made from
const sentence = (d, r) => { const c = cards(r), k = [[6, 'night'], [5, 'crisis'], [4, 'chase'], [3, 'brains'], [2, 'pipes'], [1, 'hunt']].find(([i, n]) => d.includes(i) && c[n]); return d.includes(CLOSING) ? [WC.W253] : k ? [c[k[1]][0]] : [WO.W4]; };

// ---- the page ----
document.body.insertAdjacentHTML('beforeend', '<div class="play ui" id="play" hidden><div id="hold"></div></div>'); const app = document.querySelector('.app'), layer = document.createElement('div'); layer.className = 'bv-lay'; view.append(layer); const row = document.createElement('div'); row.className = 'corner'; row.id = 'corner'; let playing = -1, frame = null, B = null, choices = null, guard = 0, ended = -1; const g_ = window.game = { shown: 0, counts: { plates: 0 } };
const small = (t, f) => { const b = btn(t, 'sun', () => { if (!choices) f(); }); b.type = 'button'; b.dataset.press = 'quiet'; b.dataset.pressOwn = ''; b.dataset.pressShine = 'no'; return b; }, reset = small('Start a new game', () => askReplay({ ...shell(), onReplay: () => open(0) })), music = small(musicOn() ? 'Music on' : 'Music off', () => { setMusic(!musicOn()); music.textContent = musicOn() ? 'Music on' : 'Music off'; tune(); }); reset.dataset.sh = 'reset'; music.dataset.sh = 'music'; row.append(reset, music); view.append(row);
const book = discoveries(DISCOVERIES, { map: row, button: (l, k, f) => btn(l, 'sun', f), names: LEVELS.map((q) => q.name), finished: () => done().includes(CLOSING) }); for (const b of [...row.children]) if (b !== reset && b !== music) { b.dataset.press = 'quiet'; b.dataset.pressOwn = ''; b.dataset.pressShine = 'no'; b.dataset.sh = 'book'; row.prepend(b); }
cornerButton({ into: view, icon: 'world', says: 'World map', label: 'World map', buttonClass: 'btn sun', map: () => { location.href = WORLD; } }); watchPressable({ press: '.bv-plate.btn', sparkles: false, off: () => !!choices });
const shell = () => ({ prefix: PREFIX, into: view, D: DISCOVERIES, keys: ['marsbase.v1', 'marsbase.night.seen'], passport: PASSPORT.marsbase, rewards: rewards() });

// ---- the base view ----
const TICK = '<svg viewBox="0 0 26 26" aria-hidden="true"><circle cx="13" cy="13" r="11.5" fill="#127f7b" stroke="#fff" stroke-width="2.4"/><path d="M7.4 13.6l3.8 3.9 7.4-8.6" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>', v = new THREE.Vector3(); let plates = [];
function showBase() { const d = done(), r = rec(); app.classList.remove('asleep'); $('play').hidden = true; $('hold').replaceChildren(); reset.style.display = sample === null && !d.length ? 'none' : ''; book.refresh(); B = buildBase(r, d); setScene(B.s); setTray([]); says(sentence(d, r)); lay(d); guard = performance.now() + 500; g_.shown++; }
function plate(key, label, fn, cls, mark) { const b = document.createElement('button'); b.type = 'button'; b.className = `bv-plate btn sun ${cls}`; b.dataset.sh = key; b.setAttribute('aria-label', label || key); b.dataset.pressOwn = ''; if (mark === 'next') markPressable(b, 'next'); else { b.dataset.press = 'quiet'; b.dataset.pressShine = 'no'; if (mark === 'done') b.innerHTML = TICK; } b.onclick = fn; let n = null; const off = () => { if (n) n.remove(); n = null; }; if (label) { b.addEventListener('pointerenter', () => { n = document.createElement('div'); n.className = 'bv-name'; n.textContent = label; layer.append(n); n.style.left = b.style.left; n.style.top = `${parseFloat(b.style.top) - 24}px`; }); b.addEventListener('pointerleave', off); } layer.append(b); plates.push({ b, at: PLATES[key] }); return b; }
function lay(d) { layer.replaceChildren(); plates = []; const nx = nextOne(d); for (const q of LEVELS) { if (!q.i || !isOpen(q.i, d)) continue; if (q.key === 'brains' && d.includes(3)) continue; plate(q.key, q.name, () => press(q.i), '', q.i === nx ? 'next' : d.includes(q.i) ? 'done' : ''); }   // Wrong Brain and Fault Chase share the Control Room's floor, one plate at a time
  if (d.includes(3) && B) { PLATES.brains2 = [-1.6, PLATES.brains[1], 0.12]; plate('brains2', LEVELS[3].name, () => press(3), 'small', 'done'); }
  if (d.includes(0)) plate('opening', '', () => press(0, 'again=1'), 'pole', ''); if (d.includes(NIGHT)) { const k = (rec().night || {}).backup || 'tube'; PLATES.backup = k === 'tube' ? [B.H.rooms.store.x - 1.6, 0.8, 0.12] : [9.0, -1.2, 5.6]; plate('backup', '', () => press(NIGHT, 'again=backup'), 'small', ''); } }
(function follow() { if (playing < 0) for (const { b, at } of plates) { v.set(...at).project(cam); b.style.left = `${(v.x + 1) / 2 * view.clientWidth}px`; b.style.top = `${(1 - v.y) / 2 * view.clientHeight}px`; } requestAnimationFrame(follow); })();
function press(i, extra) { if (playing >= 0 || choices || performance.now() < guard) return; g_.counts.plates++; sfx('panel'); open(i, extra); }

// ---- playing a part in its frame ----
const empty = (() => { const s = newScene(10, {}); Object.assign(s, { eye: [0, 3, 10], at: [0, 3, 0], fov: 40, still: true }); return s; })(); let again = false;
function open(i, extra = '') { playing = i; ended = -1; again = !!extra; B = null; choices = null; const q = new URLSearchParams(extra); q.set('corner', '1'); for (const k of ['speed', 'disc', 'clock', 'plain']) if (QS.has(k)) q.set(k, QS.get(k)); if (sample !== null) q.set('record', QS.has('poor') ? 'poor' : 'sample'); frame = document.createElement('iframe'); frame.title = LEVELS[i].name || 'Mars Base'; const f = frame; f.addEventListener('load', () => { try { f.contentWindow.addEventListener('pointerdown', heardIt, true); f.contentWindow.focus(); } catch (e) { /* the music starts with the next press */ } }); frame.src = `${LEVELS[i].page}?${q}`; $('hold').replaceChildren(frame); $('play').hidden = false; app.classList.add('asleep'); setScene(empty); tune(); }
function finished(i) { ended = i; if (sample !== null || again) return; G.finish(i); if (i === NIGHT) { G.complete(); stampEarned(PREFIX, DISCOVERIES); } }
function leave() { if (playing < 0) return; playing = -1; frame = null; showBase(); tune(); }
addEventListener('message', (e) => { if (!frame || e.source !== frame.contentWindow || !e.data || typeof e.data !== 'object' || !e.data.marsBase) return; const what = e.data.marsBase; if (what === 'end') { const i = playing; if (ended === i) return; finished(i); if (i === CLOSING) { g_.toWorld = true; if (!QS.has('stay')) { location.href = WORLD; return; } } leave(); } if (what === 'map') leave(); });

// ---- music: two calm pieces of the four that the owner chose, for the base view, the studio and the closing. The levels have the chord of the base in place of music ----
let heard = false; const want = () => (playing < 0 ? ['summer-sunday', 0.12] : playing === STUDIO ? ['flowerbed-fields', 0.12] : playing === CLOSING ? ['summer-sunday', 0.12] : null); function tune() { if (!heard) return; const m = want(); if (m) playPiece(...m); else stopMusic(); } const heardIt = () => { if (heard) return; heard = true; setTimeout(tune, 50); }; addEventListener('pointerdown', heardIt, true); document.addEventListener('visibilitychange', () => hidden(document.hidden));

// ---- what the play script reads, and the beginning: a new game opens the title; a game part-way through opens on the base; a finished mission offers its three choices ----
const spot = (e) => { const r = e.getBoundingClientRect(); return [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)]; };
Object.defineProperties(g_, { playing: { get: () => playing }, done: { get: () => done() }, complete: { get: () => G.isComplete() }, music: { get: () => (heard ? want() : null) }, choices: { get: () => !!choices }, targets: { get: () => (playing >= 0 ? {} : Object.fromEntries([...document.querySelectorAll('[data-sh]')].filter((e) => e.getBoundingClientRect().width && getComputedStyle(e).visibility !== 'hidden').map((e) => [e.dataset.sh, spot(e)]))) } });
const choose = () => { choices = finishedChoices({ ...shell(), onCreate: () => { choices = null; open(STUDIO); }, onReplay: () => { choices = null; open(0); }, onDiscoveries() {}, onMap: () => { choices = null; guard = performance.now() + 500; } }); };
start(); if (sample === null && !done().length) { setScene(empty); open(0); } else { showBase(); if (sample === null ? G.isComplete() && done().includes(CLOSING) : QS.has('choices')) choose(); } window.ready = true;
