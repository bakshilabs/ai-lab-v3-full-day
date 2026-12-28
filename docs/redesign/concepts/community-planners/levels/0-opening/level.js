// Community Planners, the opening (BRIEF.md in this folder): the title, the ride with Greta, the grey yard with the five neighbours, and the mission briefing in the hut.
// After "Start" the world map is played (step 2 of the brief): the shared map has had the town `plan` since 24 December 2026. The words are the writer's (words.js).
import { $, btn, says, setTray, setPlace } from '../../../level-kit/shell.js';
import { setScene, start, newScene, plate, drawSky, renderer, QS, view, cam, THREE } from '../../../level-kit/stage.js';
import { cornerButton } from '../../../pressable/pressable.js';
import { hold } from '../../../instruct/instruct.js';
import { glass } from '../../../discovery/discovery.js';
import { titleBeat } from '../../../world/title.js';
import { mapLook, arrive } from '../../../world/arrive.js';
import { worldState } from '../../../world/state.js';
import { roundSign, SIGN_AT } from '../../../world/signs2.js';
import { beep } from '../../../level-kit/sound.js';
import { briefing as card } from '../../../explorer/briefing.js';
import { REWARDS } from '../../game/rewards-data.js';
import { buildWorld, wx, wz } from '../../../city-streets/journey/world.js';
import { DISCOVERIES } from '../../yard/discoveries.js';
import { lightScene, clouds } from '../../yard/light.js';
import { CAMERAS, pic } from '../../yard/cam.js';
import { buildHut } from '../../yard/hut.js';
import { buildRide } from '../../yard/ride.js';
import { suitcase } from '../../yard/folk.js';
import { ring } from '../../yard/sets.js';
import { building } from '../../yard/pieces.js';
import { b, group, mat, bake, COL } from '../../yard/mats.js';
import { makeAlive } from '../../yard/alive.js';
import { sfx, bed } from '../../yard/sounds.js';
import { finish } from '../../yard/record.js';
import { layer, still, sleep, film, filmAt, runFilm, endFilm, pauseButton, greyYard, GROUP, cageAt } from './frame.js';
import * as W from './words.js';

const AT = QS.get('at') || '', AGAIN = QS.has('again');
await Promise.all([document.fonts.load('800 20px Bricolage'), document.fonts.load('700 20px Inter')]);
setPlace({ number: 1, town: 'Willowbank', level: '', label: '' });
const post = (m) => { try { if (parent !== window) parent.postMessage({ planners: m, part: 'opening' }, '*'); } catch (e) { /* played alone */ } };
cornerButton({ into: view, map: () => post('map'), label: W.B.map });
const L = layer(), { lay, el } = L, G = { step: '', met: [], said: null, moveOn: 0, decisions: 0, t0: performance.now(), firstAct: 0, done: false, guard: 0 };
const setStep = (n) => { G.step = n; }, act = () => { G.decisions++; if (!G.firstAct) G.firstAct = performance.now(); }, flo = (t) => says(t ? [t] : []);
let toys = null, bedOn = null; addEventListener('pointerdown', () => { bedOn ??= bed('winter'); }, { once: true });

// ---- "Skip": from the first arrival it leaves the ride only; in the arrival seen again it stands in every step and leaves it all --------------------------------
const quiet = (label, id, fn) => { const from = performance.now() + 400, e = still(btn(label, 'small', () => { if (performance.now() >= from) fn(); })); e.dataset.id = id; return e; };
const skipAll = () => (AGAIN ? [quiet(W.B.skip, 'skip', () => { act(); leave(); })] : []);
const tray = (els) => setTray([...skipAll(), ...els]);
async function held(words) { tray([]); await sleep(0.5); await hold([words], { say: (p) => says(p), tray: (els) => tray(els), button: btn }); G.moveOn++; }
let left = false; function leave() { if (left) return; left = true; endFilm(); bedOn?.stop?.(); setTray([]); if (!AT) finish(0); setStep('end'); G.done = true; post('end'); }

// ---- 1 and 2. the title over the cloud-covered world, and the world map: the clouds part, Eco Town is uncovered with its tick, the ribbon runs to the bus yard, and the sign of
// this game appears last. A press on the sign brings the camera down to the yard and the ride begins; "Skip the ride" goes straight to the yard ----------------------------------------
function world(AT_MAP) { const WS = worldState('plan'), s = newScene(330, mapLook(null)), eye = [-176, 392, 314], at = [-166, 0, 18] /* the height from which every opening of chapter 1 shows the map */, P = wx(19.5), Q = wz(7.5); mapLook(s, { drawSky, renderer, THREE }); cam.far = 2400;
  { /* the sun's shadows cover the whole map, as on the world map screen */ const c = s.sun.shadow.camera, half = 360, k = half / 62, d = mapLook(null).sun; s.sun.target.position.set(-170, 0, 30); s.sun.position.set(-170 + d[0] * k, d[1] * k, 30 + d[2] * k); Object.assign(c, { left: -half, right: half, top: half * 0.75, bottom: -half * 0.75, far: 200 * k }); c.updateProjectionMatrix(); }
  const map = buildWorld(s.g, { streets: true, done: WS.done }), signs = {}; for (const id of WS.done) signs[id] = roundSign(s, plate, id, 'tick', id === 'eco');
  const sign = signs.plan = plate(s, '', SIGN_AT.plan, 'town wsign nonum'); sign.el.innerHTML = `<span>${W.NAME}</span> <em>${W.B.next}</em>`; sign.el.dataset.id = 'sign-plan'; sign.el.setAttribute('role', 'button');
  return new Promise((r) => { let went = false; const go = (how) => { if (went) return; went = true; act(); setTray([]); for (const p of Object.values(signs)) p.hide = true; if (how === 'skip') { r('skip'); return; } beep(660, 0.1);
      film(1.4, (k) => { const e = k * k * (3 - 2 * k); s.eye = eye.map((v, i) => v + ([P, 34, Q + 62][i] - v) * e); s.at = at.map((v, i) => v + ([P, 0, Q][i] - v) * e); }).then(() => r('go')); };
    const ready = () => { sign.el.classList.add('tap', 'next'); sign.el.onclick = () => go('sign'); };
    const arr = arrive({ THREE, scene: s, world: map, signs: (id) => signs[id] || null, state: WS, wait: true, note: (f) => beep(f, 0.12), done: ready });
    const begin = () => { setStep('map'); flo(W.W1); setTray([quiet(W.B.skipRide, 'skip-ride', () => go('skip'))]); arr.begin(); if (AT_MAP) arr.finish(); };
    let last = 0; Object.assign(s, { eye: [...eye], at: [...at], fov: 40, still: true, ao: 0.3, tick: (t) => { const dt = last ? Math.min(0.25, t - last) : 0; last = t; map.tick(t); arr.tick(t, dt); runFilm(t); } }); setScene(s);
    if (AT_MAP) begin(); else { setStep('title'); titleBeat({ name: W.NAME, onStart: () => { act(); begin(); } }); } }); }

// ---- 3. the ride -----------------------------------------------------------------------------------------------------------------------------------------------------
function rideScene() { const s = lightScene('winterMorning', { half: 30, focus: [-30, 0, 13] }), R = buildRide(s, { sec: 12 }); { /* the road behind the first moment of the ride, with the last homes of Eco Town beside it */ const far = group(s.g); b(far, -96, -0.04, 13.7, 61, 0.08, 3.4, COL.road, { tex: 'road' }); for (let x = -125; x < -66; x += 3.2) b(far, x, 0.041, 13.7, 1.5, 0.01, 0.13, '#e3e1da', { sh: false }); for (let i = 0; i < 6; i++) { building(far, ['plain2', 'novak', 'plain1', 'halima', 'plain0', 'tovi'][i], { x: -75.2 - i * 7.2, z: 7.2, season: 'winter' }); building(far, ['halima', 'plain0', 'novak', 'plain1', 'tovi', 'plain2'][i], { x: -77.2 - i * 7.2, z: 21.4, ry: Math.PI, season: 'winter' }); } bake(far); }
  clouds(s, [[-60, 30, -90, 1], [30, 26, -110, 0.9]], { hex: '#e9eaec', op: 0.7 }); s.tick = (t, dt) => { R.tick(t, dt); R.site.tick(t, dt); runFilm(t); }; setScene(s); return R; }
async function ride(from = 0) { setStep('ride'); flo(W.W2); const R = rideScene(); R.pose(from); setTray([quiet(AGAIN ? W.B.skip : W.B.skipRide, 'skip-ride', () => { act(); if (AGAIN) leave(); else endFilm(); }), ...(AT ? [] : [pauseButton(W.B)])]); if (AT) { if (from >= R.BRIDGE) flo(W.W3); return; }
  let bridge = false, rumble = false; sfx('bike'); await film(12, (k) => { R.pose(k); if (!rumble && k > 0.36) { rumble = true; sfx('rumble'); } if (!bridge && k >= R.BRIDGE) { bridge = true; setStep('bridge'); flo(W.W3); } }); }

// ---- 4 and 5. the yard, and meeting the neighbours ------------------------------------------------------------------------------------------------------------------------
let Y = null, yardV = null, yardS = null; const rings = {}, bodies = {}, RING_R = 35;
function yard() { const V = pic(CAMERAS.map), s = V.use(lightScene('winterMorning', { half: 46, focus: [0, 0, 0] })); Y = greyYard(s, V); yardV = V; yardS = s; s.tick = (t, dt) => { Y.tick(t, dt); runFilm(t); }; setScene(s); toys = makeAlive(s, Y.things, { busy: () => !!filmAt() }); if (!document.querySelector('.disc-glass, .dg')) glass(DISCOVERIES, { slip: 'top' }); setTray([]); flo(W.W4); setStep('yard'); }
const CLICK = { wilf: [388, 360, 104, 206], marta: [482, 358, 168, 208], amir: [646, 356, 92, 206], halima: [730, 356, 90, 206], tovi: [814, 420, 96, 146] }, WHO = Object.keys(CLICK);
const nextMark = el('i', 'nx', 'nx next'); nextMark.dataset.pressable = '';
function meet() { for (const [who, px, py] of GROUP) { if (!CLICK[who]) continue; const V = yardV, p = V.ground(px, py), r = V.tall(p, RING_R); rings[who] = ring(yardS.g, [p[0], 0.05, p[2]], r); rings[who].children[0].scale.set(1, 1, 0.5); const [x, y, w, h] = CLICK[who], e = still(el('button', '', 'whom hot')); e.type = 'button'; e.dataset.id = who; e.dataset.sound = 'own'; e.setAttribute('aria-label', W.WHO[who]); Object.assign(e.style, { left: `${x}px`, top: `${y}px`, width: `${w}px`, height: `${h}px` }); e.onclick = () => talk(who); e.onpointerenter = () => Y.people[who].wave(0.7); bodies[who] = e; lay.append(e); }
  const [, px, py] = GROUP.find((g) => g[0] === 'amir'), a = yardV.px(yardV.ground(px, py)); Object.assign(nextMark.style, { left: `${a[0]}px`, top: `${a[1]}px`, width: '96px', height: '30px' }); lay.append(nextMark); setStep('meet'); tray([]); }
// one bubble at a time, above the group, so that it covers nobody's face. While a neighbour speaks Florence's band holds no sentence
function talk(who, count = true) { if (performance.now() < G.guard) return; if (count) { act(); G.guard = performance.now() + 250; } nextMark.remove(); lay.querySelector('.bubble')?.remove(); const q = el('div', '', 'bubble'), px = GROUP.find((g) => g[0] === who)[1], x = Math.max(250, Math.min(880, px - 150)); q.textContent = W.SAYS[who]; Object.assign(q.style, { left: `${x}px`, bottom: `${570 - (who === 'tovi' ? 402 : 352)}px` }); q.style.setProperty('--tail', `${px - x}px`); lay.append(q); G.said = who; says([]);
  if (who === 'marta') ['marta', 'bram', 'esme'].forEach((n) => Y.people[n].wave(1.6)); else Y.people[who].wave(1.6); sfx('hello'); if (!G.met.includes(who)) G.met.push(who); setStep(`meet-${who === 'marta' ? 'novaks' : who}`); inside(); }
let insideBtn = null; function inside() { if (G.met.length < 2 || insideBtn) return; insideBtn = btn(W.B.inside, 'sun', () => { if (!insideBtn) return; insideBtn = null; act(); G.moveOn++; goIn(); }); insideBtn.dataset.id = 'inside'; tray([insideBtn]); }

// ---- 6. Greta opens the hut's door, the camera goes in, and the briefing hangs on the wall beside the digital clock ------------------------------------------------------------
async function goIn() { lay.replaceChildren(); for (const r of Object.values(rings)) r.visible = false; tray([]); flo(W.W4); setStep('door'); const V = yardV, D = Y.deck.greta, C = V.C, from = V.px(D.root.position.toArray()), y0 = D.root.position.y, d = 4.15, side = V.turn(V.deep(700, 570, d)) + Math.PI / 2 - 0.35, end = V.deep(1010, 570, d), a0 = D.root.position.clone(), door = V.deep(1156, 330, 5.2); void from; D.look(door);
  await film(2.4, (k, t) => { const e = k * k * (3 - 2 * k); D.pose(k > 0.86 ? 'point' : 'stand'); D.face(side); D.root.position.set(a0.x + (end[0] - a0.x) * e, y0 + (k < 0.98 ? Math.abs(Math.sin(t * 8)) * 0.02 : 0), a0.z + (end[2] - a0.z) * e); }); sfx('wood');
  await film(1.3, (k) => { const e = k * k, near = V.deep(1156, 330, 3.6); yardS.eye = C.eye.map((v, i) => v + (near[i] - v) * e); yardS.at = C.at.map((v, i) => v + (door[i] - v) * Math.min(1, e * 1.6)); }); if (!left) await briefing(); }
function room() { const V = pic(CAMERAS.table), s = lightScene('tableLight', { half: 8, focus: [3, 0, -1], ao: 0.4 }), H = buildHut(s, V, { round: 1, plan: null, tray: [], cards: false }); for (const P of Object.values(H.people)) P.root.visible = false; H.wall.visible = false;
  // the wall beside the clock, a little longer than the table's camera ever sees it, with a shelf of rolled plans and the crew's hooks
  const c = V.deep(960, 66, 10.9), wall = group(s.g), wz = -2.35; b(wall, 11, -2.3, wz, 6, 7, 0.13, '#d8b184', { tex: 'board', tile: 2.4 }); b(wall, 6.4, -2.3, wz + 0.09, 13, 0.34, 0.06, '#b98452'); b(wall, 6.6, 1.05, wz + 0.2, 3.4, 0.09, 0.4, '#b98452'); for (let i = 0; i < 9; i++) { const up = i > 4, r = 0.15, q = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.42, 20), mat(['#fbf6ea', '#f3e6cd', '#e9d8b6'][i % 3])); q.rotation.x = Math.PI / 2; q.position.set(5.42 + (up ? (i - 5) * 0.31 + 0.155 : i * 0.31), 1.14 + r + (up ? 0.26 : 0), wz + 0.24); q.castShadow = true; wall.add(q); const h = new THREE.Mesh(new THREE.CircleGeometry(0.07, 16), mat('#7a6a50')); h.position.set(q.position.x, q.position.y, wz + 0.452); wall.add(h); } b(wall, 7.35, 1.14, wz + 0.22, 0.36, 0.44, 0.3, COL.teal); b(wall, 7.35, 1.58, wz + 0.22, 0.4, 0.06, 0.34, COL.cream); b(wall, 7.8, 1.14, wz + 0.22, 0.24, 0.3, 0.24, '#c9566b');
  // the neighbours' cases and the birdcage, which came in with them, on a bench under the sheet
  const yB = c[1] - 0.35 - 1.62; b(wall, 6.5, yB - 0.1, wz + 0.5, 7.2, 0.12, 0.9, '#a5713f', { tex: 'board' }); for (const x of [3.4, 6.5, 9.6]) b(wall, x, yB - 1.2, wz + 0.4, 0.16, 1.1, 0.5, '#8a5a34'); suitcase(wall, 4.1, yB, wz + 0.5, '#3f6fae', 1.05, 0.12); suitcase(wall, 8.55, yB, wz + 0.5, '#c9566b', 1.1, -0.15); b(wall, 5.25, yB, wz + 0.5, 0.9, 0.62, 0.6, '#b98a5a'); b(wall, 5.25, yB + 0.61, wz + 0.5, 0.14, 0.02, 0.6, '#e2cda4'); b(wall, 7.45, yB, wz + 0.5, 0.8, 0.5, 0.55, '#a87a4c'); b(wall, 7.45, yB + 0.49, wz + 0.5, 0.13, 0.02, 0.55, '#e2cda4'); const cage = cageAt(wall, 6.35, yB, wz + 0.5, 0.82);
  const f = 150, eye = [c[0] + 3.2, c[1] - 0.35, 0], D = 4.6; eye[2] = wz + D; Object.assign(s, { eye, at: [eye[0], eye[1], wz], fov: 2 * Math.atan(285 / f / D) * 180 / Math.PI, still: true, minAspect: 1280 / 570 }); s.tick = (t, dt) => { H.tick(t, dt); runFilm(t); }; setScene(s); toys = makeAlive(s, [...H.things.filter((q) => q.kind !== 'person'), { kind: 'box', obj: cage, p: null }], {}); return { s, H, c }; }
async function briefing() { toys?.stop(); room(); flo(''); setStep('briefing'); tray([]); if (!AT) await sleep(0.6); if (left) return; await card({ id: 'plan', text: REWARDS.briefing }); if (left) return; act(); setStep('after-briefing'); await held(W.W11); if (left) return; act(); G.moveOn++; leave(); }   // the shared briefing card, over the hut's wall; Florence's own sentence follows it, because the card stands over her band

// ---- the order -------------------------------------------------------------------------------------------------------------------------------------------------------------------------
const box = (e) => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
window.yard = { G, get step() { return G.step; }, film: filmAt, targets: () => ({ buttons: Object.assign(Object.fromEntries([...document.querySelectorAll('button')].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 1 && getComputedStyle(e).visibility !== 'hidden' && !e.closest('.press-corner'); }).map((e) => [e.dataset.id || (e.dataset.instruct ? `instruct-${e.dataset.instruct}` : e.classList.contains('world-start') ? 'start' : e.innerText), box(e)])), Object.fromEntries([...document.querySelectorAll('.plate.tap[data-id]')].filter((e) => getComputedStyle(e).display !== 'none' && getComputedStyle(e).visibility !== 'hidden').map((e) => [e.dataset.id, box(e)]))) }), toys: () => (toys?.list || []).filter((t) => t.kind !== 'person' && t.kind !== 'tower').map((t) => { const p = new THREE.Vector3(); (t.hit || t.obj).getWorldPosition(p); const q = p.clone().project(cam), r = view.getBoundingClientRect(); return { kind: t.kind, at: [r.left + (q.x + 1) / 2 * r.width, r.top + (1 - q.y) / 2 * r.height], v: [t.obj.position.y, t.obj.rotation.z, t.obj.rotation.x].map((v) => v.toFixed(3)).join() }; }).filter((t) => t.at[0] > 250 && t.at[0] < 1000 && t.at[1] > 90 && t.at[1] < 560) };
const AT_STEP = { title: () => world(), map: () => world(true), ride: () => ride(0), bridge: () => ride(0.76), yard: () => yard(), briefing: () => briefing(), door: () => { yard(); } };
if (AT) { if (AT.startsWith('meet')) { yard(); meet(); const w = { novaks: 'marta' }[AT.slice(5)] || AT.slice(5); if (W.SAYS[w]) { talk(w, false); } } else (AT_STEP[AT] || AT_STEP.title)(); start(); }
else { const go = (async () => { const how = AGAIN ? 'go' : await world(); if (left) return; if (how !== 'skip') await ride(); if (left) return; yard(); await held(W.W4); if (left) return; meet(); })(); start(); void go; }
let n = 0; const seen = () => { if (++n < 8) requestAnimationFrame(seen); else window.ready = true; }; requestAnimationFrame(seen);
void $; void WHO;
