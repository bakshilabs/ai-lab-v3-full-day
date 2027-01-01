// Community Planners, the whole game (../DIRECTION.md sections 5 to 10, ../BUILDER-RULES.md section 11). The game's own map is the neighbourhood from the deck (map.js), and a round yellow sign at a level's own place opens that level from its own
// folder in a frame that fills the page. The order is the opening, levels 1 to 5, then the dream neighbourhood if the child wants it, the closing, and the world map. A finished mission opens with the three choices (finished.js).
// What is kept on the device is ../yard/record.js's; this page only adds step 6, once the child has put something into the dream neighbourhood. NOTES.md gives the words that may stand in the address.
import { playerReady } from '../../explorer/player.js';
import { btn, says, setTray, setPlace } from '../../level-kit/shell.js';
import { newScene, setScene, start, view, QS } from '../../level-kit/stage.js';
import { markPressable } from '../../pressable/pressable.js';
import { glass } from '../../discovery/discovery.js';
import { playPiece, stop as stopMusic, isOn as musicOn, setOn as setMusic, hush, stage, state as musicState, loudness, playing } from '../../game/music.js';
import { DISCOVERIES } from '../yard/discoveries.js';
import { makeAlive } from '../yard/alive.js';
import { sfx, bed } from '../yard/sounds.js';
import { record, finished, finish, rewards, dream, READY, RECORDS } from '../yard/record.js';
import { layer, still } from '../levels/0-opening/frame.js';
import { plan, same } from '../levels/6-my-dream-neighbourhood/dream.js';
import { mapScene, putSigns, openSigns, nextSign, stageOf } from './map.js';
import { openDiscoveries, anythingFound } from './my-discoveries.js';
import { threeChoices, askAgain } from './finished.js';
import { ownRewards } from './reward.js';
import { mission } from '../../explorer/record.js';
import { howToOpen } from '../../mars-chapter/shell/opening.js';
import { offerStartHere } from '../../explorer/start-here.js';
import * as W from './map-words.js';
const WORLD = new URL('../../world/index.html?from=plan', import.meta.url).href;
const PARTS = { opening: '0-opening', place: '1-place-housing-and-services', poles: '2-balance-green-space-and-density', year: '3-choose-city-upgrades', doors: '4-resident-challenges', square: '5-final-challenge', paint: '6-my-dream-neighbourhood', closing: '7-closing' }, KEY = Object.keys(PARTS), FIELD = ['place', 'poles', 'year', 'doors', 'square'];
await Promise.all([document.fonts.load('800 20px Bricolage'), document.fonts.load('700 20px Inter')]);
setPlace({ number: 1, town: 'Willowbank', level: '', label: '' }); const { lay, page } = layer(), box = document.createElement('div'); box.className = 'play'; document.body.append(box);

// ---- what the child has done. ?map=N looks at the map as after step N with a ready-made record and keeps nothing ----
const sample = QS.has('map') ? Math.max(0, Math.min(7, +QS.get('map') || 0)) : null, done = () => (sample === null ? finished() : [0, 1, 2, 3, 4, 5, 6, 7].filter((i) => i <= sample && (i !== 6 || QS.has('dream'))));
const rec = () => { const r = sample === null ? { ...record() } : { ...(RECORDS[QS.get('rec')] || READY) }; for (const f of FIELD) if (r[f] === undefined) r[f] = READY[f]; return r; };
// the dream neighbourhood is shown on the map only while it belongs to the plan that the record holds now
const own = () => { const D = dream(); return done().includes(6) && D?.from && D.things?.length && same(D.seen || D.from, plan(record())) ? D : null; };

const G = { step: '', part: null, shown: 0, signs: 0 }; let map = null, toys = null, choices = null, frame = null, from = null, guard = 0, busy = false, beds = null, first = true;
const setStep = (n) => { G.step = n; }, press = (label, cls, id, fn) => { const b = btn(label, cls, () => { if (performance.now() < guard) return; guard = performance.now() + 350; fn(); }); b.type = 'button'; b.dataset.id = id; return b; }, mini = (label, id, fn) => still(press(label, 'mini', id, fn));

// ---- the signs: a round button lies over each round board, with a small picture of what stands there, and a tick when the level is done ----
const L = 'fill="none" stroke="currentColor" stroke-width="2.600" stroke-linejoin="round" stroke-linecap="round"', ICON = [null, `<path d="M3 9h26M7 9v15M25 9v15" ${L}/><path d="M9 9V5h5v4M18 9V3h6v6" ${L}/>`, `<path d="M6 27V5M26 27V5M6 7h20v9H6z" ${L}/><path d="M6 11.500h20" ${L}/>`, `<path d="M5 7h22v20H5zM5 13h22M11 4v5M21 4v5" ${L}/><path d="M11 18h3M18 18h3M11 22.500h3" ${L}/>`, `<path d="M9 28V5h14v23M5 28h22" ${L}/><circle cx="19" cy="17" r="1.700" fill="currentColor"/>`, `<path d="M3 23V8h26v15zM3 15h26M12 8v7M21 8v7" ${L}/><circle cx="9.500" cy="24.500" r="2.700" fill="currentColor"/><circle cx="22.500" cy="24.500" r="2.700" fill="currentColor"/>`, `<path d="M6 12h15v15H6zM6 12q7.500 -10 15 0" ${L}/><path d="M24 25L29 6" ${L}/><path d="M9 12v5" ${L}/>`], TICK = '<svg class="tick" viewBox="0 0 26 26" width="24" height="24" aria-hidden="true"><circle cx="13" cy="13" r="11.500" fill="#127f7b" stroke="#fff" stroke-width="2.400"/><path d="M7.400 13.600l3.800 3.900 7.400-8.600" fill="none" stroke="#fff" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function drawSigns(d) { lay.replaceChildren(); const n = nextSign(d), P = putSigns(map, openSigns(d)); G.places = P; for (const i in P) { const [x, y] = P[i].mid, b = press('', 'sun mapsign', `sign-${KEY[i]}`, () => { if (busy) return; G.signs++; sfx('wood'); open(KEY[i]); }), name = document.createElement('span'); b.innerHTML = `<svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true">${ICON[i]}</svg>${d.includes(+i) ? TICK : ''}`; b.setAttribute('aria-label', W.NAMES[i - 1]); b.style.left = name.style.left = `${x}px`; b.style.top = `${y}px`; b.dataset.sound = 'own'; if (+i === n) { b.dataset.pressOwn = ''; markPressable(b, 'next'); } else still(b); name.className = 'signname'; name.textContent = W.NAMES[i - 1]; name.style.top = `${y < 90 ? y + 38 : y - 54}px`; lay.append(b, name); } }
// Florence's sentence and the picture come from the same list of finished steps
function sentence(d) { const n = stageOf(d); if (d.includes(7) && n === 5) return W.M10; return n === 5 && map.dream ? W.M[6] : W.M[n]; }

// ---- the map ----
function clear() { toys?.stop(); toys = null; beds?.stop(); beds = null; choices?.close(); choices = null; lay.replaceChildren(); G.places = {}; veil(false); busy = false; }
function show(o) { map = mapScene(rec(), done(), o); setScene(map.s); toys = makeAlive(map.s, map.things, { busy: () => busy }); beds = bed(map.stage < 2 ? 'winter' : map.stage < 5 ? 'spring' : 'summer'); glass(DISCOVERIES, { slip: 'top' }); G.shown++; guard = performance.now() + 500; tune(); }
function showMap() { G.part = null; clear(); show({ dream: own() }); if (sample !== null && QS.has('dream')) map.dream = true; drawSigns(done()); setStep('map'); rest(); hideFrame(); }
function rest() { const d = done(); busy = false; lay.inert = false; says([sentence(d)]); const m = minis([d.includes(7) && mini(W.B.replay, 'replay', () => askReplay(rest)), anythingFound() && mini(W.B.found, 'found', () => showFound(rest)), d.includes(7) && mini(W.B.arrival, 'arrival', () => open('opening', { again: 1 })), mini(W.B.world, 'world', toWorld), musicButton()]), go = d.includes(5) && !d.includes(7) ? press(W.B.photo, map.dream ? 'sun' : '', 'photo', () => open('closing')) : null; if (go && !map.dream) still(go); setTray([m, go].filter(Boolean)); }
const minis = (l, one) => { const e = document.createElement('div'); e.className = `minis${one ? ' one' : ''}`; e.append(...l.filter(Boolean)); return e; };
function musicButton() { const b = mini(musicOn() ? W.B.on : W.B.off, 'music', () => { setMusic(!musicOn()); b.textContent = musicOn() ? W.B.on : W.B.off; tune(); }); return b; }
function toWorld() { G.toWorld = true; location.href = WORLD; }
// "Replay Mission" asks once. The rewards and the dream neighbourhood are never cleared
// while the game asks something or shows a sheet, the signs are away, because they cannot be pressed
const veil = (on) => { lay.inert = on; lay.style.visibility = on ? 'hidden' : ''; for (const i in G.places || {}) G.places[i].obj.visible = !on; };
async function askReplay(back) { if (sample !== null) return; busy = true; veil(true); setStep('replay-ask'); setTray([]); if (await askAgain({ into: view, onReplay: () => open('opening') })) return; veil(false); setStep('map'); guard = performance.now() + 350; back(); }
const mine = () => { const p = rewards().postcard; return ownRewards(p && typeof p === 'object' ? p : null); };
function showFound(back) { const s = openDiscoveries({ into: view, rewards: mine(), onDone: () => { veil(false); setStep('map'); guard = performance.now() + 350; back(); } }); if (s) { busy = true; veil(true); setStep('my-discoveries'); } }

// ---- the three choices on a finished mission ----
function showChoices() { G.part = null; clear(); show({ dream: own(), dusk: true }); busy = true; veil(true); says([W.W258]); setTray([]); choices = threeChoices({ into: view, rewards: mine(), onCreate: () => open('paint', { from: 'continue' }), onReplay: () => open('opening'), onMap: showMap }); setStep('choices'); hideFrame(); }

// ---- a level in its frame. What the child sees now stays until the level has drawn its first picture ----
function open(part, q = {}) { const Q = new URLSearchParams(q); for (const k of ['speed', 'fx']) if (QS.has(k)) Q.set(k, QS.get(k)); if (sample !== null) Q.set('rec', QS.get('rec') || 'one'); const f = document.createElement('iframe'), old = frame, t0 = performance.now(); frame = f; from = q; G.part = part; if (part === 'opening') begun = false; G.ready = false; busy = true; setStep('opening-a-level'); box.classList.add('on'); f.title = W.NAMES[KEY.indexOf(part) - 1] || document.title; f.src = `../levels/${PARTS[part]}/index.html${Q.size ? `?${Q}` : ''}`;
  f.addEventListener('load', () => { try { f.contentWindow.addEventListener('pointerdown', heardIt, true); } catch (e) { /* the music starts with the next press */ } }); box.append(f); tune();
  const look = () => { if (frame !== f) return; let ok = false; try { ok = !!f.contentWindow.ready; } catch (e) { ok = true; } if (!ok && performance.now() - t0 < 60000) { setTimeout(look, 60); return; } requestAnimationFrame(() => requestAnimationFrame(() => { if (frame !== f) return; f.classList.add('on'); old?.remove(); clear(); setTray([]); setScene(empty); map = null; setStep('level'); G.ready = true; try { f.contentWindow.focus(); } catch (e) { /* the page keeps the keys */ } })); }; look(); }
const empty = (() => { const s = newScene(10, {}); Object.assign(s, { eye: [0, 3, 10], at: [0, 3, 0], fov: 40, still: true }); return s; })();
function hideFrame() { box.classList.remove('on'); box.replaceChildren(); frame = null; }
// what a level says when it ends, and when its round map button is pressed. A message from a level that has gone is not heard
addEventListener('message', (e) => { if (!frame || e.source !== frame.contentWindow || !e.data || !e.data.planners || e.data.part !== G.part) return; const what = e.data.planners, part = G.part, again = !!from?.again, cont = from?.from === 'continue';
  if (part === 'paint' && sample === null && dream()?.things?.length && finished().includes(5)) finish(6);
  if (part === 'square' && what === 'end' && sample === null) mission('plan').complete(DISCOVERIES);   // the end of the final challenge: the mission is complete and the stamp is settled
  if (what === 'world') { toWorld(); return; } if (what === 'map') { showMap(); return; } if (what !== 'end') return;
  if (part === 'opening' && !again) { open('place'); return; } if (part === 'square' && e.data.next === 'paint') { open('paint'); return; }
  if (part === 'square' || part === 'paint') { if (part === 'paint' && cont && done().includes(7)) showChoices(); else open('closing'); return; } showMap(); });

// ---- music: the pieces chosen for Eco Town, a calmer one for levels 1, 3 and 6 and a livelier one for levels 2, 4 and 5 (../DIRECTION.md, section 10) ----
let heard = false; const LOW = 0.12, TUNE = { opening: ['flowerbed-fields', LOW], place: ['summer-sunday', LOW], poles: ['summer-park', LOW], year: ['flowerbed-fields', LOW], doors: ['eight-bit-medium', LOW], square: ['summer-park', LOW], paint: ['summer-sunday', LOW], closing: ['flowerbed-fields', LOW] }, want = () => (G.part ? TUNE[G.part] : ['flowerbed-fields', 0.18]);
// how full the music is (docs/redesign/engagement/BUILD-PLAN.md, MU-a and MU-d): 1 while no level or one level is finished, 2 for two or three, 3 from four on, and 3 for the closing. The opening begins at 0, as if from a little way off, and opens out to 1 after the child's first press in it
let begun = false; const fullness = () => { if (G.part === 'opening') return begun ? 1 : 0; if (G.part === 'closing') return 3; const n = done().filter((k) => k >= 1 && k <= 6).length; return n < 2 ? 1 : n < 4 ? 2 : 3; };
function tune() { stage(fullness()); if (!heard) return; const m = want(); if (m) playPiece(...m); else stopMusic(); } const heardIt = () => { if (G.part === 'opening' && !begun) { begun = true; setTimeout(() => { if (G.part === 'opening') stage(1); }, 1200); } if (heard) return; heard = true; setTimeout(tune0, 50); }, tune0 = () => { const m = want(); if (m) playPiece(...m); else stopMusic(); }; addEventListener('pointerdown', heardIt, true); document.addEventListener('visibilitychange', () => hush(document.hidden));
addEventListener('click', (e) => { if (e.detail > 1 && e.target.closest?.('button')) { e.stopPropagation(); e.preventDefault(); } }, true);   // the second half of a double click presses nothing

// ---- what the play script reads. Nothing here presses anything ----
window.game = { G, get step() { return G.step; }, get frame() { return frame?.contentWindow || null; }, get map() { return map; }, done, record, rewards, music: () => (heard ? want() : null), sound: () => ({ state: musicState(), loudness: loudness(), playing: playing() }), signs: () => Object.fromEntries(Object.entries(G.places || {}).map(([i, p]) => [KEY[i], { at: page(p.mid), mid: p.mid, over: p.over }])), poke: () => toys, buttons: () => Object.fromEntries([...document.querySelectorAll('.app [data-id]')].filter((e) => e.tagName === 'BUTTON' && e.offsetParent !== null && getComputedStyle(e).visibility !== 'hidden').map((e) => { const r = e.getBoundingClientRect(); return [e.dataset.id, [r.left + r.width / 2, r.top + r.height / 2, r.width, r.height]]; })) };
setScene(empty); start(); void first; // which page the game opens with is the shared rule of all missions (../../mars-chapter/shell/opening.js)
await playerReady; const d0 = done(), way = window.game.way = sample !== null ? (QS.has('choices') ? 'choices' : 'map') : howToOpen({ id: 'plan', done: d0 });
if (way === 'title') { window.ready = true; await offerStartHere({ name: 'Community Planners', then: location.href }); open('opening'); } else if (way === 'create') open('paint', { from: 'continue' }); else if (way === 'ending') open('closing'); else if (way === 'choices') showChoices(); else { showMap(); if (way === 'replay') askReplay(() => (mission('plan').isComplete() ? showChoices() : rest())); } window.ready = true;
