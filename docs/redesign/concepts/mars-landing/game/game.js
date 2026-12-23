// Mars Landing, the whole game (../DIRECTION.md sections 5 to 8, ../BUILDER-RULES.md sections 11 and 11a). Its home is the Landing Chart (chart.js), built from the record every time it is
// shown, with a sign for each of the nine parts. A sign opens its part from the part's own folder in a frame that fills the page, as it is. The three choices on a finished mission, the
// attempts, the stamp and the rewards are the shared shell's, and the world button goes to the map of Mars.
import { $, says, setTray, btn, setPlace } from '../../level-kit/shell.js';
import { newScene, setScene, start, view } from '../../level-kit/stage.js';
import { watchPressable, cornerButton, markPressable } from '../../pressable/pressable.js';
import { discoveries } from '../../discovery/discovery.js';
import { playPiece, stop as stopMusic, isOn as musicOn, setOn as setMusic, hush as hidden } from '../../game/music.js';
import { finishedChoices, askReplay, PASSPORT } from '../../mars-chapter/shell/finished.js';
import { gameRecord, stampEarned } from '../../mars-chapter/shell/attempt.js';
import { LEVELS as PARTS, CAMERAS } from '../basin/layout.js';
import { DISCOVERIES } from '../basin/discoveries.js';
import { record, save, colour, KEYS } from '../basin/record.js';
import { sfx } from '../basin/basin-sound.js';
import { chart } from './chart.js';
import { SAMPLE } from './sample.js';
import { WD, NM } from './words.js';
import { badge, fact, postcard, PREFIX } from '../levels/8-closing/rewards-data.js';
const QS = new URLSearchParams(location.search), WORLD = '../../world/mars/index.html?from=mland', W = (id, i = 0) => (WD[id] && WD[id][i]) || `[${id}]`, NAME = { opening: 'N23', trainer: 'N25', scout: 'N26', fusion: 'N27', storm: 'N28', descent: 'N29', touchdown: 'N21', studio: 'N30', closing: 'N22' }, DIR = ['0-opening', '1-terrain-trainer', '2-landing-zone-scout', '3-sensor-fusion', '4-dust-storm', '5-final-descent', '6-touchdown', '7-expedition-studio', '8-closing'];
export const LEVELS = PARTS.map((q, i) => ({ ...q, key: q.id, i, name: NM[NAME[q.id]] || `[${NAME[q.id]}]`, page: `../levels/${DIR[i]}/index.html` })); const DOWN = 6, STUDIO = 7, CLOSING = 8, byKey = (k) => LEVELS.findIndex((q) => q.key === k), order = LEVELS.map((q) => q.i);
setPlace({ number: 14, town: 'Mars Landing', level: '', label: '' }); const G = gameRecord(PREFIX), sample = QS.has('chart') ? Math.max(0, Math.min(9, +QS.get('chart') || 0)) : null, done = () => (sample === null ? G.done() : order.slice(0, sample)), album = () => { try { return !!localStorage.getItem(KEYS.creative); } catch (e) { return false; } }, rec = () => (sample === null ? { ...record(), album: album() && done().includes(STUDIO) } : SAMPLE(sample, QS.get('aim'), QS.has('failed')));
const isOpen = (i, d = done()) => d.includes(i) || i === 0 || (i >= STUDIO ? d.includes(DOWN) : d.includes(i - 1)), nextOne = (d = done()) => order.find((i) => isOpen(i, d) && !d.includes(i)) ?? -1, sentence = (d) => W(`W-chart.${Math.max(0, ...d.map((i) => i + 1)) + 1}`);

// ---- the page ----
document.body.insertAdjacentHTML('beforeend', '<div class="play ui" id="play" hidden><div id="hold"></div></div>'); const app = document.querySelector('.app'), layer = document.createElement('div'); layer.className = 'lc-lay'; view.append(layer); const row = document.createElement('div'); row.className = 'corner'; row.id = 'corner'; let playing = -1, frame = null, map = null, choices = null, guard = 0, ended = -1; const window_ = window.game = { chartShown: 0, counts: { signs: 0 } };
const small = (t, f) => { const b = btn(t, 'quiet', () => { if (!choices) f(); }); b.type = 'button'; b.dataset.press = 'wait'; b.dataset.pressRing = 'no'; b.dataset.pressOwn = ''; return b; }, reset = small('Start a new game', () => askReplay({ ...shell(), onReplay: newGame })), music = small(musicOn() ? 'Music on' : 'Music off', () => { setMusic(!musicOn()); music.textContent = musicOn() ? 'Music on' : 'Music off'; tune(); }); row.append(music, reset); view.append(row);
const book = discoveries(DISCOVERIES, { map: row, button: (l, k, f) => btn(l, k === 'sun' ? 'sun' : 'quiet', f), names: LEVELS.map((q) => q.name), finished: () => done().includes(CLOSING) }); for (const b of [...row.children]) if (b !== reset && b !== music) { b.dataset.press = 'wait'; b.dataset.pressRing = 'no'; b.dataset.pressOwn = ''; row.prepend(b); }
cornerButton({ into: view, icon: 'world', says: 'World map', label: 'World map', buttonClass: 'btn sun', map: () => { location.href = WORLD; } }); watchPressable({ press: '.lc-sign.btn', sparkles: false, off: () => !!choices });
layer.insertAdjacentHTML('beforebegin', '<div class="lc-orbit"><svg width="100%" height="100%" viewBox="0 0 1280 106" preserveAspectRatio="none"><path d="M230 40Q640 4 1280 62" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="2 11" stroke-linecap="round"/></svg></div>');
const shell = () => ({ prefix: PREFIX, into: view, D: DISCOVERIES, keys: [KEYS.quiz], passport: PASSPORT.marslanding, words: REPLAY, rewards: { picture: postcard() || new URL('./postcard.jpg', import.meta.url).href, title: DISCOVERIES.card.title, line: W('W8.12'), badge, fact: fact(W('W8.17')) } }), REPLAY = { replayAsk: 'Do you want to play the whole mission again from the beginning? Your badge, your postcard and the things you have created will be kept.' };   // S1 of ../../mars-chapter/shell/WORDS-WRITTEN.md

// ---- the chart ----
const TICK = '<svg class="tick" viewBox="0 0 26 26" aria-hidden="true"><circle cx="13" cy="13" r="11.5" fill="#127f7b" stroke="#fff" stroke-width="2.4"/><path d="M7.4 13.6l3.8 3.9 7.4-8.6" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function showChart() { const d = done(), R = rec(); app.classList.remove('asleep'); $('play').hidden = true; $('hold').replaceChildren(); reset.hidden = sample === null && !d.length; book.refresh(); map = chart(R, sample === null ? colour().hex : colour().hex); setScene(map.s); setTray([]); says([sentence(d)]); lay(d); guard = performance.now() + 500; window_.chartShown++; }
function lay(d) { layer.replaceChildren(); const own = map.signs(), nx = nextOne(d); for (const q of LEVELS) { const [u, v] = q.sign || own[q.key], open = isOpen(q.i, d), b = document.createElement(open ? 'button' : 'span'); b.className = `lc-sign ${open ? 'btn sun' : 'shut'}${q.chart === 'ship' ? ' sky' : ''}`; b.style.left = `${u * 100}%`; b.style.top = `${v * 100}%`; b.dataset.k = `sign-${q.key}`; b.append(q.name); if (open) { b.type = 'button'; if (d.includes(q.i)) b.insertAdjacentHTML('beforeend', TICK); b.dataset.pressOwn = ''; if (q.i === nx) markPressable(b, 'next'); else { b.dataset.pressRing = 'no'; markPressable(b, 'wait'); } b.addEventListener('click', () => press(q.i)); } layer.append(b); } }
function press(i) { if (playing >= 0 || choices || performance.now() < guard) return; window_.counts.signs++; sfx('tick'); open(i); }

// ---- playing a part in its frame ----
const empty = (() => { const s = newScene(10, {}); Object.assign(s, { eye: [0, 3, 10], at: [0, 3, 0], fov: 40, still: true }); return s; })();
function open(i, whole = false) { playing = i; ended = -1; piece = null; map = null; const q = new URLSearchParams(); for (const k of ['speed']) if (QS.has(k)) q.set(k, QS.get(k)); if (i === 0 && !whole && done().includes(0)) q.set('at', 'colour'); if (sample !== null) q.set('record', 'none'); q.set('next', i === CLOSING ? 'Finish' : 'Next'); frame = document.createElement('iframe'); frame.title = LEVELS[i].name; const f = frame; f.addEventListener('load', () => { try { f.contentWindow.addEventListener('pointerdown', heardIt, true); f.contentWindow.focus(); } catch (e) { /* the music starts with the next press */ } }); frame.src = `${LEVELS[i].page}?${q}`; $('hold').replaceChildren(frame); $('play').hidden = false; app.classList.add('asleep'); setScene(empty); tune(); }
function finished(i) { ended = i; if (sample !== null) return; G.finish(i); if (i === DOWN) { G.complete(); if (!(record().mission || {}).complete) save('mission', { complete: true }); stampEarned(PREFIX, DISCOVERIES); } }
function leave() { if (playing < 0) return; playing = -1; frame = null; showChart(); tune(); }
addEventListener('message', (e) => { if (!frame || e.source !== frame.contentWindow || !e.data || typeof e.data !== 'object' || !e.data.marsLanding) return; const what = e.data.marsLanding, i = byKey(e.data.part); if (what === 'music') { piece = e.data.piece; tune(); return; } if (i !== playing) return; if (what === 'end') finished(i); if (what === 'map') leave(); if (what === 'next') { if (ended !== i) finished(i); if (i === CLOSING) { window_.toWorld = true; if (!QS.has('stay')) { location.href = WORLD; return; } } leave(); } });
function newGame() { choices = null; open(0, true); }

// ---- music: the pieces the owner chose for Eco Town, until the owner chooses others. Nothing but the wind plays in Final Descent and at Touchdown ----
let heard = false, piece = null; const LOW = 0.12, TUNES = [['flowerbed-fields', 0.2], ['summer-sunday', LOW], ['summer-sunday', LOW], null, null, null, null, ['summer-park', 0.2], ['summer-sunday', LOW]], want = () => (playing < 0 ? ['flowerbed-fields', 0.2] : playing === CLOSING && piece !== 'closing' ? null : TUNES[playing]);
function tune() { if (!heard) return; const m = want(); if (m) playPiece(...m); else stopMusic(); } const heardIt = () => { if (heard) return; heard = true; setTimeout(tune, 50); }; addEventListener('pointerdown', heardIt, true); document.addEventListener('visibilitychange', () => hidden(document.hidden));

// ---- what the play script reads, and the beginning ----
Object.defineProperties(window_, { playing: { get: () => playing }, done: { get: () => done() }, complete: { get: () => G.isComplete() }, music: { get: () => (heard ? want() : null) }, marks: { get: () => (map ? map.count : null) } }); void CAMERAS;
start(); if (sample === null && !done().length) { setScene(empty); newGame(); } else { showChart(); if (sample === null ? G.isComplete() && done().includes(CLOSING) : QS.has('choices')) choices = finishedChoices({ ...shell(), onCreate: () => { choices = null; open(STUDIO); }, onReplay: newGame, onDiscoveries() {}, onMap: () => { choices = null; guard = performance.now() + 500; } }); } window.ready = true;
