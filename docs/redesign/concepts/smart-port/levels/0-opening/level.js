// Smart Port, level 0: the opening, "One machine, every job" (BRIEF.md). It is built on the shared world files (../../../world/), the journey's
// world map (../../../city-streets/journey/world.js), the shared port (../../port/) and the level kit.
// Two scenes: the world map for the title, the arrival of the towns, the dive and most of the ride (ride.js), and the port (scene.js) from the
// harbour on. Both use the port's own units, so the water bus and the camera go on from one scene into the other under a short fade. The port is
// built only when the child presses the sign on the world map, never behind the title.
// Every sentence comes from the brief or ../../WORDS-WRITTEN.md (items 1 to 7 and 81); what is still missing is listed in ../../game/NEW-WORDS.md.
// What the lamp toy does to the boxes comes from port/sim.js opening(), never from here.
//   ?at= title map ride told1 told2 told3 toy paused result again team flag box end
//   ?speed=N plays the animations faster (for checking only); ?next=<words> names the last button inside the joined game;
//   ?worlddone= is read by world/state.js; ?cam=ex,ey,ez,ax,ay,az,fov tries another quay camera (for checking only)
import { $, btn, says, setTray, setPlace, ui } from '../../../level-kit/shell.js';
import { THREE, newScene, setScene, start, QS, tw, wait, view, cam, drawSky, plate, glide, SPEED } from '../../../level-kit/stage.js';
import { beep, chime, jingle } from '../../../level-kit/sound.js';
import { pages, point, ghost } from '../../../instruct/instruct.js';
import { glass } from '../../../discovery/discovery.js';
import { cornerButton } from '../../../pressable/pressable.js';
import { briefing } from '../../../explorer/briefing.js';
import { mission } from '../../../explorer/record.js';
import { REWARDS } from '../../game/rewards-data.js';
import { buildWorld } from '../../../city-streets/journey/world.js';
import { worldState } from '../../../world/state.js';
import { chapterSigns, MAP2, SIGN_AT2 } from '../../../world/signs2.js';
import { arrive as arriveMap, mapLook } from '../../../world/arrive.js';
import { titleBeat } from '../../../world/title.js';
import { near } from '../../../world/path.js';
import { DISCOVERIES, INSTRUCT_WORDS } from '../../port/discoveries.js';
import * as record from '../../port/record.js';
import { alive } from '../../port/alive.js';
import { clickSetup } from '../../port/click.js';
import { sound, ambience } from '../../port/port-sound.js';
import { opening, OPENING } from '../../port/sim.js';
import { heldBreath, follow } from '../../port/tune.js';   // this also gives the level's own speed to the shared pieces of ../../../engage/
import { waterBus, flagTex } from '../../port/boxes.js';
import { MAP_POS, toScene3, path, drive, rideCam, TIMES, STOP } from './ride.js';
import { makeQuay, TOY_CAM, PLACE_AT, COUNT_AT, SPOT, rel } from './scene.js';

const PART = '0-opening', NEXT = QS.get('next'), FRAMED = (() => { try { return window.parent !== window; } catch (e) { return true; } })();
const STEPS = ['title', 'map', 'ride', 'told1', 'told2', 'told3', 'toy', 'paused', 'result', 'again', 'team', 'flag', 'box', 'end'];
const RAW_AT = QS.get('at');
// a game part-way through on this device starts on the world map, without the title
let at = STEPS.includes(RAW_AT) ? RAW_AT : record.has('flag') ? 'map' : 'title';
const JOURNEY = ['title', 'map', 'ride'].includes(at);
if (QS.get('cam')) { const v = QS.get('cam').split(',').map(Number); TOY_CAM.eye.splice(0, 3, ...v.slice(0, 3)); TOY_CAM.at.splice(0, 3, ...v.slice(3, 6)); TOY_CAM.fov = v[6] || TOY_CAM.fov; }
setPlace({ number: 10, town: 'Smart Port', level: 'One machine, every job', label: '' });
document.body.classList.add('op0');

// ---- the words: the brief's own, and WORDS-WRITTEN.md items 1 to 7 and 81 -----------------------------------------------------------------------
const W = {
  game: 'Smart Port',
  map: 'Everything the city needs comes in by sea. Today the port needs a new shift leader. That is you.',
  ride: 'We are going down the river and along the coast. Look for the three tall cranes.', skip: 'Skip the ride',
  marla1: 'Good morning. This is Atlas. Atlas has run this port alone for years.',
  told1: 'Atlas can do every job in the port, but Atlas has only one lamp.', told2: 'Work happens only where the lamp points.', told3: 'Click a place to point the lamp there.',
  toy: 'The clock starts when you first point the lamp. You can move the lamp as often as you like until the clock shows 06:45.',   // item 1
  pause: 'Pause', carry: 'Carry on',                                                                                                     // items 2 and 3
  ship: (n) => (n === 0 ? 'No boxes are left on the ship.' : n === 1 ? '1 box is still on the ship.' : `${n} boxes are still on the ship.`),          // item 4
  quay: (n) => (n === 0 ? 'No boxes are waiting on the quay.' : n === 1 ? '1 box is waiting on the quay.' : `${n} boxes are waiting on the quay.`),    // item 5
  gate: (n) => (n === 0 ? 'No boxes are waiting at the gate.' : n === 1 ? '1 box is waiting at the gate.' : `${n} boxes are waiting at the gate.`),    // item 6
  lorries: (n) => (n === 0 ? 'No lorries are waiting in the line.' : n === 1 ? '1 lorry is waiting in the line.' : `${n} lorries are waiting in the line.`),   // item 7
  crane: 'While Atlas lifts a box, nobody is loading the lorries.', puffin: 'Another ship is waiting outside. Atlas can only look one way.',
  reached: (n) => `${n} of 12 boxes reached a lorry`,
  result: (n, w) => (n === 0 ? 'No box reached a lorry yet. 12 lorries are waiting. Even with a helper, one lamp is not enough.' : `You helped Atlas move ${n} of the 12 boxes. ${w} lorries are still waiting. Nobody could do better with one lamp.`),
  again: 'Try once more', meet: 'Meet the team',
  marlaTeam: 'Four new agents. Each one does one kind of job.', flag: 'A team needs a flag. Choose the house flag for your shift.',
  next: 'Next', finn: 'That one is yours. What is inside?', yours: 'Box 07 is yours. Keep an eye on it today.',
  end: 'First the team needs its jobs. Atlas is holding all of them.', endBtn: 'Give out the jobs',
  inside: { kites: 'Kites', bicycles: 'Bicycles', drums: 'Drums' },
  // the names of the four flags are the brief's own descriptions; they are heard (aria-label), never shown
  flags: { stripes: 'coral and white stripes', cross: 'a teal cross on white', diamond: 'a violet diamond on white', squares: 'deep blue and white squares' },
  portMap: 'Go to the map of the port',                                                                                                  // item 81
};
const PLACES4 = ['mouth', 'crane', 'yard', 'gate'];

// ---- the state, the counts and what the play script reads ------------------------------------------------------------------------------------
const ST = { step: at, phase: 'boot', beam: [], toyT: 0, running: false, paused: false, started: false, said: { crane: false, puffin: false }, tries: [], flag: null, inside: null, tryAim: null, built: false, rideSeen: false };
const C = { moveOn: 0, decisions: 0, pages: 0, longestWait: 0, firstAction: null, leftPages: null, ride: 0, cam: { maxTurn: 0 } };
const firstAct = () => { if (C.firstAction === null && C.leftPages !== null) C.firstAction = Math.round((performance.now() - C.leftPages) / 100) / 10; };
const waited = (sec) => { C.longestWait = Math.max(C.longestWait, Math.round(sec * 10) / 10); };
document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-instruct="next"], [data-instruct="last"], [data-instruct="back"], [data-instruct="showme"], [data-instruct="skip"]'); if (b) C.pages++; }, true);
const tell = (what) => { try { if (FRAMED) window.parent.postMessage({ smartPort: what, part: PART }, '*'); } catch (e) { /* played by itself */ } };
const seenRide = () => { try { return localStorage.getItem('smartport.opening.ride') === '1'; } catch (e) { return false; } };
const markRide = () => { try { localStorage.setItem('smartport.opening.ride', '1'); } catch (e) { /* the level still plays */ } };
const snd = (name, o) => { try { sound(name, o); } catch (e) { /* sound is a nicety */ } };
window.port = { get step() { return ST.step; }, get quay() { return Q; }, get phase() { return ST.phase; }, record: () => record.get('flag'), counts: C, state: ST, part: PART, targets: {} };

// ---- the world map scene (title, map, dive and ride) ------------------------------------------------------------------------------------------
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k, mix3 = (p, q, k) => p.map((v, i) => v + (q[i] - v) * k);
const smooth = (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); };
let M = null, wg = null, world = null, WS = null, signs = {}, dest = null, arr = null, title = null, mbus = null, jetty = null;
const MAPV = { eye: toScene3(MAP2.eye), at: toScene3(MAP2.at), fov: MAP2.fov };
if (JOURNEY) {
  M = newScene(330, mapLook(null)); Object.assign(M, { still: true, minAspect: 1.7, bloom: 0.4, ao: 0.6 });
  mapLook(M, { drawSky, THREE }); cam.far = 2400;
  wg = new THREE.Group(); wg.position.set(MAP_POS[0], 0, MAP_POS[1]); M.g.add(wg);
  WS = worldState('port'); world = buildWorld(wg, { done: WS.done, streets: true });
  const AT2 = Object.fromEntries(Object.entries(SIGN_AT2).map(([id, p]) => [id, toScene3(p)]));
  ({ signs, dest } = chapterSigns({ s: M, plate, state: WS, at: AT2 }));
  if (dest) dest.el.onclick = () => setOff();
  Object.assign(M, MAPV);
  // the water bus at its jetty on the river below Florence's house, and the jetty itself (a few planks on posts)
  const p0 = path.at(0); mbus = waterBus(M.g, { at: [p0.x, p0.z], turn: p0.h, water: -0.55 }); mbus.visible = false;
  jetty = new THREE.Group(); M.g.add(jetty); const wood = new THREE.MeshStandardMaterial({ color: '#8a6a48', roughness: 0.85 });
  const side = [-Math.sin(p0.h), -Math.cos(p0.h)], jx = p0.x + side[0] * 2.6, jz = p0.z + side[1] * 2.6; { const deck = new THREE.Mesh(new THREE.BoxGeometry(7, 0.25, 1.6), wood); deck.position.set(jx, 0.15, jz); deck.rotation.y = p0.h; deck.castShadow = deck.receiveShadow = true; jetty.add(deck); }
  sunAround(MAPV.at[0], MAPV.at[2], 330);
}
function sunAround(cx, cz, half) { if (!M) return; const d = new THREE.Vector3(...mapLook(null).sun).normalize(), sc = M.sun.shadow.camera, far = Math.max(140, half * 2.2);
  M.sun.target.position.set(cx, 0, cz); M.sun.target.updateMatrixWorld(); M.sun.position.set(cx + d.x * far, d.y * far, cz + d.z * far);
  if (Math.abs(sc.right - half) > 0.5) { Object.assign(sc, { left: -half, right: half, top: half * 0.75, bottom: -half * 0.75, near: 1, far: far * 2.2 }); sc.updateProjectionMatrix(); } }
// the map's light moves towards the dawn as the water bus nears the port (k from 0 to 1)
let MAPLOOK = null; const DAWN = { sun: new THREE.Color('#ffb08a'), sunI: 1.4, hemi: new THREE.Color('#9aa6d8'), hemiI: 0.95, sky: ['#2c4486', '#9d8fb8', '#ffc29a'], fog: new THREE.Color('#b0a6c4') };
let dawnK = -1;
function dawn(k) { if (!M) return; if (!MAPLOOK) MAPLOOK = { sunC: M.sun.color.clone(), sunI: M.sun.intensity, hemiC: M.hemi.color.clone(), hemiI: M.hemi.intensity, fogC: M.scene.fog ? M.scene.fog.color.clone() : null, sky: mapLook(null).skies[0] };
  if (Math.abs(k - dawnK) < 0.02) return; dawnK = k;
  M.sun.color.copy(MAPLOOK.sunC).lerp(DAWN.sun, k); M.sun.intensity = lerp(MAPLOOK.sunI, DAWN.sunI, k); M.hemi.color.copy(MAPLOOK.hemiC).lerp(DAWN.hemi, k); M.hemi.intensity = lerp(MAPLOOK.hemiI, DAWN.hemiI, k);
  const sky = MAPLOOK.sky.map((c, i) => '#' + new THREE.Color(c).lerp(new THREE.Color(DAWN.sky[i]), k).getHexString()); const air = drawSky(0, 0, [sky, sky, sky]); if (M.scene.fog) M.scene.fog.color.copy(air); }

// ---- the quay (the port scene): built at the press on the sign, or at once for a step at the quay -----------------------------------------------
let Q = null, life = null;
const flagNow = () => ST.flag;
function buildQuay() { if (Q) return Q; ST.built = true;
  Q = makeQuay({ flag: null });
  life = alive(Q.s, { port: Q.port, things: Q.cast, holding: () => false });
  Q.extra.push((t, dt) => { life.tick(t); quayTick(t, dt); });
  return Q; }

// ---- the layer over the picture ----------------------------------------------------------------------------------------------------------------
const layer = document.createElement('div'); layer.id = 'op'; view.append(layer);
const el = (tag, cls, html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const fadeEl = el('div', 'op-fade'); view.append(fadeEl);
let floNow = []; const flo = (lines) => { floNow = [].concat(lines).filter(Boolean); says(floNow); };
clickSetup({ level: 'opening', press: '.op-ring, .op-flag, .op-card', next: '.op-next', noNext: '.op-pause, .op-skip, .op-again', title: W.game === 'Smart Port' ? 'One machine, every job' : '', small: 'Smart Port', lures: false, titleWhen: () => ST.phase === 'arrive' });

// ---- every picture ------------------------------------------------------------------------------------------------------------------------------
let lastT = 0, going = false, jT = -1, inQuay = false, lastHead = null;
const DIR0 = new THREE.Vector3();
function mapTick(t) { const dt = lastT ? Math.min(0.1, t - lastT) : 0; lastT = t; if (world) world.tick(t); if (arr) arr.tick(t, dt); if (mbus) mbus.tick(t); if (going) rideStep(dt); measureTurn(dt); publish(); }
if (M) M.tick = (t) => mapTick(t);
function quayTick(t, dt) { if (inQuay && going) rideStep(dt); measureTurn(dt); toyFrame(dt); beamHand(); placeOverlay(); publish(); }
// the camera's turn in degrees over each second of the ride, measured for the play script (rule: never more than 40)
const turnLog = [];
function measureTurn(dt) { if (!going || jT < TIMES.dive) { lastHead = null; return; } cam.getWorldDirection(DIR0); const h = Math.atan2(DIR0.x, DIR0.z), now = performance.now() / 1000; if (lastHead !== null) { const hh = near(h, lastHead); turnLog.push([now, hh]); lastHead = hh; } else { lastHead = h; turnLog.push([now, h]); }
  while (turnLog.length > 2 && turnLog[0][0] < now - 1.0 * (1 / SPEED)) turnLog.shift(); if (turnLog.length > 1) { const sec = (turnLog[turnLog.length - 1][0] - turnLog[0][0]) * SPEED; if (sec > 0.6) C.cam.maxTurn = Math.max(C.cam.maxTurn, Math.round(Math.abs(turnLog[turnLog.length - 1][1] - turnLog[0][1]) * 180 / Math.PI / sec)); } }

// ---- the journey: the dive from the map, and the ride ------------------------------------------------------------------------------------------------
const R0 = rideCam(0), U_FADE = 0.84;
const sph = (eye, atp) => { const o = [eye[0] - atp[0], eye[1] - atp[1], eye[2] - atp[2]], d = Math.hypot(...o); return { d, yaw: Math.atan2(o[0], o[2]), pitch: Math.asin(o[1] / d) }; };
const S0 = sph(MAPV.eye, MAPV.at), S1 = sph(R0.eye, R0.at);
function setOff() { if (going || (title && !title.gone) || ST.phase !== 'map') return; if (arr && !arr.over) arr.finish(); going = true; C.moveOn++; ST.step = 'ride'; ST.phase = 'ride';
  if (dest) dest.el.classList.remove('tap'); for (const p of Object.values(signs)) p.hide = true; snd('horn', { gain: 0.35 }); beep(196, 0.25, 'sine', 0.05);
  buildQuay(); jT = 0; ST.rideT0 = performance.now(); mbus.visible = true;
  ST.rideSeen = seenRide(); flo([W.ride]); setTray(ST.rideSeen ? [skipBtn()] : []); }
function skipBtn() { const b = btn(W.skip, 'sun small op-skip', skipRide); b.dataset.pressShine = 'no'; return b; }
function rideStep(dt) { jT += dt * SPEED; const t = jT, L = path.length;
  if (t < TIMES.dive) { // the dive: north at the top until the last second, then the camera comes round behind the water bus
    const k = t / TIMES.dive, e = smooth(k), target = mix3(MAPV.at, R0.at, smooth(clamp(k * 1.15)));
    const d = Math.exp(lerp(Math.log(S0.d), Math.log(S1.d), e)), pitch = lerp(S0.pitch, S1.pitch, smooth(clamp((k - 0.35) / 0.65))), yk = smooth(clamp((k - 2 / 3) * 3)), yaw = lerp(S0.yaw, near(S1.yaw, S0.yaw), yk);
    M.eye = [target[0] + d * Math.cos(pitch) * Math.sin(yaw), target[1] + d * Math.sin(pitch), target[2] + d * Math.cos(pitch) * Math.cos(yaw)]; M.at = target; M.fov = lerp(MAPV.fov, R0.fov, e);
    mbus.scale.setScalar(lerp(5, 1, smooth(clamp((k - 0.1) / 0.85)))); cam.near = lerp(4, 0.3, e); sunAround(lerp(MAPV.at[0], R0.p.x, e), lerp(MAPV.at[2], R0.p.z, e), lerp(330, 70, e)); return; }
  const u = clamp((t - TIMES.dive) / TIMES.ride), d = drive(u) * L, Rc = rideCam(d), p = Rc.p;
  if (!inQuay) { mbus.scale.setScalar(1); mbus.position.set(p.x, 0, p.z); mbus.rotation.y = p.h; Object.assign(M, { eye: Rc.eye, at: Rc.at, fov: Rc.fov }); cam.near = 0.3; sunAround(p.x, p.z, 70); dawn(smooth(clamp((u - 0.25) / 0.55)));
    if (u > 0.62 && !ST.amb) { ST.amb = true; try { ambience(6); } catch (e) { /* sound is a nicety */ } }
    if (u >= U_FADE && !ST.fading) intoPort(); }
  else { Q.bus.position.set(p.x, 0, p.z); Q.bus.rotation.y = p.h; Object.assign(Q.s, { eye: Rc.eye, at: Rc.at, fov: Rc.fov }); Q.setHour(lerp(6.0, 6.08, clamp((u - U_FADE) / (1 - U_FADE)))); }
  if (u >= 1) { going = false; jT = -1; C.ride = Math.round((performance.now() - ST.rideT0) / 100) / 10; waited(C.ride); markRide(); arrival(); } }
// the short fade from the map's harbour into the port's: the scenes share their units, so the boat and the camera go on where they were
function intoPort() { ST.fading = true; fadeEl.classList.add('on');
  setTimeout(() => { inQuay = true; Q.bus.visible = true; setScene(Q.s); Q.setHour(6.0); fadeEl.classList.remove('on'); }, 260 / SPEED); }
function skipRide() { if (ST.phase !== 'ride') return; C.moveOn++; going = false; jT = -1; markRide(); toQuay(); arrival({ quick: true }); }
function toQuay() { buildQuay(); if (!inQuay) { inQuay = true; setScene(Q.s); } Q.bus.visible = true; Q.bus.position.set(STOP[0], 0, STOP[1]); Q.bus.rotation.y = Math.PI / 2; Q.setHour(6.08); cam.far = 3000; }

// ---- the arrival: the camera settles at the quay in one move; the rings, the map button and the discovery glass appear --------------------------
let cornerMade = false;
function corner() { if (cornerMade) return; cornerMade = true;
  if (!FRAMED) cornerButton({ into: view, icon: 'map', says: W.portMap, label: W.portMap, buttonClass: 'btn', map: () => { location.href = '../../game/index.html'; } });
  glass(DISCOVERIES, { slip: 'top' }); }
async function arrival(o = {}) { ST.phase = 'arrive'; ST.step = 'told1'; setTray([]); toQuay(); corner(); try { ambience(6); } catch (e) { /* nicety */ }
  const T0 = performance.now();
  if (!o.quick) await glide({ eye: [...TOY_CAM.eye], at: [...TOY_CAM.at], fov: TOY_CAM.fov }, 2.4); else Object.assign(Q.s, { eye: [...TOY_CAM.eye], at: [...TOY_CAM.at], fov: TOY_CAM.fov });
  waited((performance.now() - T0) / 1000 + C.ride);
  showRings(true); await runPages(0); }

// ---- the four places: yellow rings over the picture, and the white words of what waits at each ------------------------------------------------
const rings = {}, counts = {};
for (const p of PLACES4) { const b = el('button', 'op-ring'); b.type = 'button'; b.dataset.place = p; b.setAttribute('aria-label', p); b.setAttribute('data-instruct-try', ''); b.hidden = true;
  b.onclick = () => clickPlace(p); b.onpointerenter = () => snd('tick', { gain: 0.25 }); layer.append(b); rings[p] = b; }
for (const k of ['ship', 'quay', 'gate', 'lorries']) { const w = el('div', 'op-count'); w.hidden = true; layer.append(w); counts[k] = w; }
const resWords = el('div', 'op-result'); resWords.hidden = true; layer.append(resWords);
function showRings(on) { for (const b of Object.values(rings)) b.hidden = !on; }
const RING = 116;
function placeOverlay() { if (!Q) return; const vw = view.clientWidth, vh = view.clientHeight;
  const at = {};
  for (const p of PLACES4) { const w = p === 'crane' ? [Q.port.cranes.B.x, PLACE_AT.crane.ring[1], PLACE_AT.crane.ring[2]] : PLACE_AT[p].ring, [x, y] = Q.toView(w);
    at[p] = [clamp(x, RING / 2 + 6, vw - RING / 2 - 6), clamp(y, RING / 2 + 6, vh - RING / 2 - 6)];
    const b = rings[p]; if (b.hidden) continue; b.style.left = `${Math.round(at[p][0] - RING / 2)}px`; b.style.top = `${Math.round(at[p][1] - RING / 2)}px`; }
  // each count stands just under the ring of its place, so the words never run into one another (the lorries under the gate's own count)
  const UNDER = { ship: ['mouth', 0], quay: ['crane', 0], gate: ['gate', 0], lorries: ['gate', 1] };
  for (const [k, e] of Object.entries(counts)) { if (e.hidden) continue; const [p, row] = UNDER[k], [x, y0] = at[p], y = y0 + RING / 2 + 4 + row * (e.offsetHeight + 2);
    e.style.transform = `translate(${Math.round(clamp(x - e.offsetWidth / 2, 8, vw - e.offsetWidth - 8))}px, ${Math.round(clamp(y, 8, vh - e.offsetHeight - 8))}px)`; }
  if (!resWords.hidden) { const [x, y] = Q.toView([SPOT.gateStack[0] - 14, 7, SPOT.gateStack[1] - 2]); resWords.style.transform = `translate(${Math.round(clamp(x - resWords.offsetWidth / 2, 84, vw - resWords.offsetWidth - 12))}px, ${Math.round(clamp(y - resWords.offsetHeight, 12, vh - resWords.offsetHeight - 12))}px)`; }
  placeBubbles(); placeChoices(); }

// ---- bubbles: what Marla and Finn say in the picture ----------------------------------------------------------------------------------------------
const bubbles = [];
function bubble(who, text) { const b = el('div', 'op-bub', esc(text)); layer.append(b); const it = { b, who }; bubbles.push(it); return it; }
function dropBubbles() { while (bubbles.length) bubbles.pop().b.remove(); }
function placeBubbles() { const vw = view.clientWidth; for (const it of bubbles) { const o = it.who === 'marla' ? Q.marla : Q.finn, [hx, hy] = Q.headOf(o), w = it.b.offsetWidth, h = it.b.offsetHeight, left = Math.max(12, Math.min(vw - w - 12, hx - w / 2));
  it.b.style.transform = `translate(${left}px, ${Math.max(12, hy - h - 18)}px)`; it.b.style.setProperty('--tail', `${Math.max(16, Math.min(w - 16, hx - left))}px`); } }

// ---- the instruction pages -------------------------------------------------------------------------------------------------------------------------
const ringBox = (p) => () => { const r = rings[p].getBoundingClientRect(); return r.width ? { x: r.left + r.width / 2, y: r.top + r.height / 2, r: RING / 2 + 10 } : null; };
const lampRing = () => { const [x, y] = Q.toView([Q.lampPos.x, Q.lampPos.y, Q.lampPos.z]), r = view.getBoundingClientRect(); return { x: r.left + x, y: r.top + y, r: 46 }; };
let ghostLoop = null;
function playGhost(on) { if (ghostLoop) { clearInterval(ghostLoop.id); ghostLoop.stop = true; } ghostLoop = null; Q.ghostM.opacity = 0; Q.ghostBox.material.opacity = 0; if (!on) return;
  const L = { t0: performance.now(), stop: false }; ghostLoop = L;
  const from = new THREE.Vector3(...PLACE_AT.yard.beam), to = new THREE.Vector3(PLACE_AT.crane.beam[0], PLACE_AT.crane.beam[1], PLACE_AT.crane.beam[2]);
  const frame = () => { if (L.stop) return; const sec = ((performance.now() - L.t0) / 1000 * SPEED) % 4.2, sw = smooth(clamp(sec / 1.0)), aimAt = from.clone().lerp(to, sw);
    Q.setCone(Q.ghostCone, Q.lampPos, aimAt, 1, 2.0); Q.ghostM.opacity = 0.22 * clamp(Math.min(sec / 0.3, (4.2 - sec) / 0.3));
    const up = smooth(clamp((sec - 1.2) / 2.2)); Q.ghostBox.position.set(SPOT.otterBerth[0] + 2, 3 + up * 9, SPOT.otterBerth[1]); Q.ghostBox.material.opacity = sec > 1.1 ? 0.4 * clamp((4.2 - sec) / 0.4) : 0; requestAnimationFrame(frame); };
  requestAnimationFrame(frame); }
const pageList = [
  { say: [W.told1], show: () => { ST.step = 'told1'; dropBubbles(); bubble('marla', W.marla1); Q.atlas.face('happy'); Q.atlas.userData.busy = 1; point(lampRing); }, hide: () => { point(null); dropBubbles(); Q.atlas.userData.busy = 0; } },
  { say: [W.told2], show: () => { ST.step = 'told2'; point(PLACES4.map(ringBox)); playGhost(true); }, hide: () => { point(null); playGhost(false); } },
  { say: [W.told3], show: () => { ST.step = 'told3'; ST.phase = 'try'; }, hide: () => { ST.phase = 'pages'; }, tryIt: { ready: () => !!ST.tryAim, showMe: () => showMe() } },
];
function showMe() { const r = () => { const q = rings.crane.getBoundingClientRect(); return { x: q.left + q.width / 2, y: q.top + q.height / 2 }; };
  return ghost([{ at: r, ms: 1200, press: true, then: () => { Q.beamTo('crane'); snd('lever', { gain: 0.3 }); }, after: 900 }]); }
async function runPages(from = 0) { ST.phase = 'pages';
  const r = pages(pageList, { say: (ps) => flo(ps), tray: setTray, button: btn, seen: 'smartport.opening.told', words: INSTRUCT_WORDS, last: W.next });
  for (let i = 0; i < from; i++) { await wait(0.05); const n = document.querySelector('[data-instruct="next"]'); if (n) n.click(); if (i === 1) { await wait(0.1); } }
  const how = await r; if (how === 'cancelled') return; dropBubbles(); point(null); playGhost(false);
  C.leftPages = performance.now(); toyReady(); }

// ---- the lamp toy ---------------------------------------------------------------------------------------------------------------------------------
function clickPlace(p) { firstAct(); hand.lock = hand.xy; hand.on = false;
  if (ST.phase === 'try') { ST.tryAim = p; Q.beamTo(p); snd('lever', { gain: 0.3 }); return; }
  if (ST.phase !== 'toy' || ST.paused || ST.toyT >= OPENING.seconds) return;
  if (!ST.started) { heldBreath(); ST.started = true; ST.running = true; setTray([pauseBtn()]); }
  ST.beam.push({ t: ST.toyT, place: p }); Q.beamTo(p); snd('lever', { gain: 0.3 }); beep(520 + PLACES4.indexOf(p) * 70, 0.05, 'triangle', 0.05);
  for (const [k, b] of Object.entries(rings)) b.classList.toggle('on', k === p); }
function pauseBtn() { const b = btn(ST.paused ? W.carry : W.pause, 'sun small op-pause', togglePause); b.dataset.pressShine = 'no'; return b; }
// SP-5 (docs/redesign/engagement/BUILD-PLAN.md): while Atlas has nothing in its arms, its beam follows the pointer across the quay. While it works, and when the pointer leaves the picture,
// the beam stands on the place the child clicked last. This is only the picture of the beam: ST.beam, the clock and what Atlas does are as before
follow(() => (ST.phase === 'toy' && ST.running ? 'full' : null));
const hand = { xy: null, over: null, lock: null, on: false }, rayB = new THREE.Raycaster(), ndc = new THREE.Vector2();
view.addEventListener('pointermove', (e) => { hand.xy = [e.clientX, e.clientY]; hand.over = (e.target.closest && e.target.closest('.op-ring')?.dataset.place) || null; });
view.addEventListener('pointerleave', () => { hand.xy = null; });
function quayAt([x, y]) { const r = view.getBoundingClientRect(); ndc.set((x - r.left) / r.width * 2 - 1, 1 - (y - r.top) / r.height * 2); rayB.setFromCamera(ndc, cam); const o = rayB.ray.origin, d = rayB.ray.direction, t = d.y < -0.01 ? Math.min(75, (o.y - 0.3) / -d.y) : 75; return [o.x + d.x * t, Math.max(0.3, o.y + d.y * t), o.z + d.z * t]; }
function beamHand() { if (!Q || !['try', 'toy'].includes(ST.phase)) { hand.on = false; return; } if (ST.paused) return;
  if (hand.lock && hand.xy && Math.hypot(hand.xy[0] - hand.lock[0], hand.xy[1] - hand.lock[1]) > 40) hand.lock = null;
  const busy = ST.phase === 'toy' && ST.running && sim && sim.place && sim.progress > 0;
  if (hand.xy && !hand.lock && !busy) { hand.on = true; Q.aimBeam(hand.over ? PLACE_AT[hand.over].beam : quayAt(hand.xy)); }
  else if (hand.on) { hand.on = false; Q.beamTo(ST.phase === 'try' ? ST.tryAim : ST.beam.length ? ST.beam[ST.beam.length - 1].place : null); } }
function togglePause() { if (ST.phase !== 'toy' || !ST.running) return; ST.paused = !ST.paused; snd('tick', { gain: 0.4 }); setTray([pauseBtn()]); document.body.classList.toggle('op-paused', ST.paused); ST.step = ST.paused ? 'paused' : 'toy'; }
function toyReady(o = {}) { ST.phase = 'toy'; ST.step = 'toy'; ST.beam = []; ST.toyT = 0; ST.running = false; ST.paused = false; ST.started = false; ST.said = { crane: false, puffin: false }; ST.lastLog = 0;
  Q.reset(); Q.beamTo(null); Q.port.setClock(6, 0); Q.setHour(6.08); showRings(true); for (const b of Object.values(rings)) b.classList.remove('on');
  for (const w of Object.values(counts)) w.hidden = false; resWords.hidden = !ST.tries.length; flo([W.toy]); setTray([]); drawToy(0); }
// one frame of the toy: the clock runs only after the first click and while not paused; the port is drawn from the simulation at that moment
let sim = null;
function drawToy(dt) { sim = opening(ST.beam, { at: ST.toyT }); const work = { place: sim.place, k: clamp((+sim.progress || 0) / OPENING.work) };
  Q.draw(sim, work, dt, ST.toyT); writeCounts(sim);
  // Atlas: its face shows a small shrug where the beam stands on nothing to do; it is busy while it works
  const busy = !!(sim.place && sim.progress > 0.05), idle = !!(sim.place && !busy && ST.running);
  Q.atlas.userData.busy = busy ? 1 : 0; Q.atlas.face(idle ? 'oops' : busy ? 'busy' : 'happy'); Q.atlas.rotation.z = idle ? Math.sin(performance.now() / 300) * 0.03 : 0; }
function writeCounts(st) { const shipN = st.onShip - (Q.puffin.visible ? 0 : OPENING.perShip);
  const set = (k, s) => { if (counts[k].textContent !== s) counts[k].textContent = s; };
  set('ship', W.ship(Math.max(0, shipN))); set('quay', W.quay(st.onQuay)); set('gate', W.gate(st.atGate)); set('lorries', W.lorries(st.waiting)); }
function toyFrame(dt) { if (ST.phase !== 'toy') return; if (ST.running && !ST.paused) ST.toyT = Math.min(OPENING.seconds, ST.toyT + dt * SPEED);
  const pdt = ST.paused ? 0 : dt * SPEED; drawToy(pdt);
  const m = Math.floor(ST.toyT + 1e-6); Q.port.setClock(6, Math.min(45, m)); Q.setHour(lerp(6.08, 6.75, ST.toyT / OPENING.seconds));
  // Florence's two sentences, tied to what happens: the first lift while a lorry waits, and Puffin's horn at 06:20
  const lifts = sim.log.filter((e) => e.did === 'lift');
  if (!ST.said.crane && lifts.length && sim.waiting > 0) { ST.said.crane = true; flo([W.crane]); }
  if (!ST.said.puffin && ST.toyT >= OPENING.puffinAt) { ST.said.puffin = true; flo([W.puffin]); snd('horn', { gain: 0.8 }); if (Q.puffin.horn) Q.puffin.horn(); }
  if (sim.log.length > ST.lastLog) { for (const e of sim.log.slice(ST.lastLog)) snd(e.did === 'lift' ? 'crane' : e.did === 'carry' ? 'bong' : e.did === 'load' ? 'stamp' : 'bell', { gain: 0.45 }); ST.lastLog = sim.log.length; }
  if (ST.toyT >= OPENING.seconds && ST.running) { ST.running = false; toyEnd(); } }

// ---- the result, evidence first ----------------------------------------------------------------------------------------------------------------------
async function toyEnd() { ST.phase = 'result'; ST.step = 'result'; Q.beamTo(null); setTray([]); for (const b of Object.values(rings)) b.classList.remove('on'); showRings(false);
  const res = opening(ST.beam); ST.tries.push({ moved: res.moved, waiting: res.waiting });
  if (ST.tries.length === 1) record.first('flag', { moved: res.moved });
  snd('foghorn', { gain: 0.35 }); await wait(1.4);
  showResult(); }
function showResult() { const n = ST.tries.length, cur = ST.tries[n - 1], prev = n > 1 ? ST.tries[n - 2] : null;
  resWords.innerHTML = (prev ? `<p class="small">${esc(W.reached(prev.moved))}</p>` : '') + `<p>${esc(W.reached(cur.moved))}</p>`; resWords.hidden = false;
  flo([W.result(cur.moved, cur.waiting)]); ST.step = n > 1 ? 'again' : 'result';
  const again = btn(W.again, 'sun op-again', () => { C.decisions += 0; toyReady(); }); const meet = btn(W.meet, 'sun op-right', () => { C.moveOn++; teamStep(); });
  setTray([again, meet]); }

// ---- the team arrives ----------------------------------------------------------------------------------------------------------------------------------
async function teamStep(o = {}) { ST.phase = 'team'; ST.step = 'team'; setTray([]); for (const w of Object.values(counts)) w.hidden = true; resWords.hidden = true; showRings(false);
  record.put('flag', { ...record.get('flag'), first: record.get('flag').first, last: { moved: ST.tries.length ? ST.tries[ST.tries.length - 1].moved : 0 }, tries: ST.tries.length });
  // the shed door rolls up and the four agents come out one after another into the sunrise and stop in a row, each with its own notes
  const names = ['beacon', 'lofty', 'tally', 'rumble'], T0 = performance.now();
  await tw(o.fast ? 0.05 : 0.9, (k) => Q.setDoor(smooth(k))); snd('creak', { gain: 0.5 });
  for (const n of names) { const a = Q.team[n]; a.visible = true; const from = a.position.clone(), to = new THREE.Vector3(...a.userData.row); Q.faceTo(a, to.x, to.z);
    snd(n, { gain: 0.6 }); if (o.fast) a.position.copy(to); else await tw(1.2, (k) => { a.position.lerpVectors(from, to, smooth(k)); a.position.y = Math.abs(Math.sin(k * Math.PI * 3)) * 0.08; }); a.position.y = 0; Q.faceCam(a); }
  Q.atlas.lookAt3 && Q.atlas.lookAt3(...Q.team.lofty.userData.row.map((v, i) => (i === 1 ? 1.6 : v))); Q.atlas.userData.busy = 2;
  waited((performance.now() - T0) / 1000);
  dropBubbles(); bubble('marla', W.marlaTeam); Q.setHour(6.85);
  // the mission briefing, once in each attempt, with the whole team standing round it (game/PART-2-PLAN.md section 4). Marla's sentence is read first
  if (!mission('port').briefed()) { if (!o.fast) await wait(3); ST.phase = 'brief'; ST.step = 'brief'; dropBubbles();
    // the camera steps back and looks down, so that the five agents stand in a row above the card and are not behind it; it comes back when the card has gone
    const [r0, f0, h, down, fov] = (QS.get('bcam') || '-2.3,-3,4.5,5.3,40').split(',').map(Number), over = { eye: rel(r0, f0, h), at: rel(r0, f0 + 10, h - down), fov };
    if (o.fast) Object.assign(Q.s, over); else await glide(over, 1.2);
    await briefing({ id: 'port', text: REWARDS.briefing });
    const back = { eye: [...TOY_CAM.eye], at: [...TOY_CAM.at], fov: TOY_CAM.fov }; if (o.fast) Object.assign(Q.s, back); else await glide(back, 1.2);
    ST.phase = 'team'; ST.step = 'team'; }
  flagStep(); }

// ---- the house flag ------------------------------------------------------------------------------------------------------------------------------------
const choiceBox = el('div', 'op-choices'); choiceBox.hidden = true; layer.append(choiceBox);
function flagStep() { ST.phase = 'flag'; ST.step = 'flag'; flo([W.flag]); choiceBox.innerHTML = ''; choiceBox.className = 'op-choices flags'; choiceBox.hidden = false;
  for (const k of ['stripes', 'cross', 'diamond', 'squares']) { const b = el('button', 'op-flag'); b.type = 'button'; b.dataset.flag = k; b.setAttribute('aria-label', W.flags[k]);
    const c = flagTex(k).image; const img = document.createElement('canvas'); img.width = 120; img.height = 80; try { img.getContext('2d').drawImage(c, 0, 0, 120, 80); } catch (e) { /* the plate stays plain */ } b.append(img);
    b.onclick = () => chooseFlag(k); choiceBox.append(b); }
  setTray([]); }
async function chooseFlag(k) { if (ST.phase !== 'flag') return; C.decisions++; firstAct(); ST.flag = k; for (const b of choiceBox.children) b.classList.toggle('on', b.dataset.flag === k);
  snd('snap', { gain: 0.6 }); Q.port.setFlag(k); const all = [Q.atlas, ...Object.values(Q.team)];
  for (const [i, a] of all.entries()) setTimeout(() => { if (ST.flag === k) { a.setFlag(k); snd('snap', { gain: 0.35 }); } }, (120 + i * 140) / SPEED);
  const nx = btn(W.next, 'sun op-right', () => { C.moveOn++; record.put('flag', { ...record.get('flag'), flag: ST.flag }); boxStep(); }); setTray([nx]); }

// ---- your own box ---------------------------------------------------------------------------------------------------------------------------------------
function boxStep() { ST.phase = 'box'; ST.step = 'box'; dropBubbles(); Q.box07.setFlag(ST.flag); bubble('finn', W.finn); flo([W.finn]);
  Q.finn.pose('point'); const b = Q.box07.position; if ([b.x, b.y, b.z].every(Number.isFinite)) { Q.finn.lookAt3(b.x, b.y + 1, b.z); Q.faceTo(Q.finn, b.x, b.z); }
  choiceBox.innerHTML = ''; choiceBox.className = 'op-choices cards'; choiceBox.hidden = false;
  for (const k of ['kites', 'bicycles', 'drums']) { const c = el('button', 'op-card', `${PIC[k]}<span>${esc(W.inside[k])}</span>`); c.type = 'button'; c.dataset.inside = k; c.onclick = () => chooseInside(k); choiceBox.append(c); }
  setTray([]); }
function chooseInside(k) { if (ST.phase !== 'box') return; C.decisions++; ST.inside = k; Q.box07.setInside(k); Q.box07.rock && Q.box07.rock(); snd('plop', { gain: 0.5 });
  for (const c of choiceBox.children) c.classList.toggle('on', c.dataset.inside === k);
  const nx = btn(W.next, 'sun op-right', () => { C.moveOn++; boxDone(); }); setTray([nx]); }
async function boxDone() { ST.phase = 'boxed'; choiceBox.hidden = true; dropBubbles(); Q.finn.pose('stand');
  record.put('flag', { ...record.get('flag'), flag: ST.flag, inside: ST.inside, last: { moved: ST.tries.length ? ST.tries[ST.tries.length - 1].moved : record.get('flag').last.moved }, tries: Math.max(1, ST.tries.length) });
  flo([W.yours]); setTray([]); chime(); await wait(2.6); endStep(); }
function endStep() { ST.phase = 'end'; ST.step = 'end'; flo([W.end]); tell('end'); jingle();
  const b = btn(NEXT || W.endBtn, 'sun op-right op-next', () => { C.moveOn++; tell('next'); if (!FRAMED) location.href = '../../game/index.html'; }); setTray([b]); }

// the three things that can be inside box 07, drawn as small flat pictures for the cards (the box's own picture is port/boxes.js insideTex)
const PIC = {
  kites: '<svg viewBox="0 0 80 64"><path d="M40 4 L64 26 L40 50 L16 26 Z" fill="#ec6a52"/><path d="M40 4 L40 50 M16 26 L64 26" stroke="#fff" stroke-width="2"/><path d="M40 50 q-6 6 0 10 q6 4 0 8" stroke="#2b3a55" stroke-width="2" fill="none"/></svg>',
  bicycles: '<svg viewBox="0 0 80 64"><circle cx="20" cy="42" r="13" fill="none" stroke="#2b3a55" stroke-width="4"/><circle cx="60" cy="42" r="13" fill="none" stroke="#2b3a55" stroke-width="4"/><path d="M20 42 L34 20 L52 20 L60 42 M34 20 L42 42 L52 20" stroke="#1f9a96" stroke-width="4" fill="none" stroke-linejoin="round"/></svg>',
  drums: '<svg viewBox="0 0 80 64"><ellipse cx="40" cy="20" rx="24" ry="8" fill="#f4f2ec" stroke="#2b3a55" stroke-width="3"/><path d="M16 20 v26 a24 8 0 0 0 48 0 v-26" fill="#7f5ac2" stroke="#2b3a55" stroke-width="3"/><path d="M58 4 L46 18 M66 8 L52 20" stroke="#c99a48" stroke-width="4" stroke-linecap="round"/></svg>',
};
function placeChoices() { /* the choices stand in one row across the picture (CSS) */ }

// ---- what the play script reads: the places of the things it presses, in page pixels ---------------------------------------------------------------
function publish() { const T = window.port.targets, mid = (e) => { if (!e || e.hidden) return null; const r = e.getBoundingClientRect(); return r.width ? [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)] : null; };
  if (dest) T.sign = dest.hide ? null : mid(dest.el); for (const p of PLACES4) T[p] = mid(rings[p]); }
window.port.sizes = () => { if (!Q) return {}; const out = {}; for (const [n, o] of [['atlas', Q.atlas], ['marla', Q.marla], ['finn', Q.finn]]) { const r = Q.rectOf(o); out[n] = Math.round(r.y1 - r.y0); }
  out.rings = Object.fromEntries(PLACES4.map((p) => { const r = rings[p].getBoundingClientRect(); return [p, [Math.round(r.left), Math.round(r.top), Math.round(r.width)]]; })); return out; };
window.port.result = () => ({ tries: ST.tries, say: floNow.join(' '), words: resWords.innerText, sim: sim ? { moved: sim.moved, waiting: sim.waiting, onShip: sim.onShip, onQuay: sim.onQuay, atGate: sim.atGate } : null, counts: Object.fromEntries(Object.entries(counts).map(([k, e]) => [k, e.textContent])) });
window.port.toyTime = () => ST.toyT;

// ---- starting the level, or opening it at one step (?at=) --------------------------------------------------------------------------------------------
if (M) setScene(M); else { buildQuay(); toQuay(); }
start();
async function begin() {
  if (JOURNEY) { ST.phase = 'map'; ui({ say: [], tray: [] });
    arr = arriveMap({ THREE, scene: wg, world, signs: (id) => signs[id], state: WS, wait: at === 'title', note: (f) => beep(f, 0.12),
      done: () => { if (dest) dest.el.classList.add('tap'); if (ST.phase === 'map') flo([W.map]); } });
    if (at === 'title') { ST.step = 'title'; ST.phase = 'title'; title = titleBeat({ name: W.game, onStart: () => { C.moveOn++; ST.step = 'map'; ST.phase = 'map'; tell('start'); arr.begin(); } }); return; }
    ST.step = 'map'; if (at === 'map') return;
    arr.finish(); setOff(); C.moveOn--; return; }
  // a step at the quay: the port at once, the water bus at its stop, no ride
  corner(); Object.assign(Q.s, { eye: [...TOY_CAM.eye], at: [...TOY_CAM.at], fov: TOY_CAM.fov }); showRings(true);
  if (['told1', 'told2', 'told3'].includes(at)) { await runPages({ told1: 0, told2: 1, told3: 2 }[at]); return; }
  C.leftPages = performance.now(); toyReady();
  if (at === 'toy' || at === 'paused') { for (const [p, t] of [['mouth', 0], ['crane', 3.2], ['yard', 6.4]]) { ST.toyT = t; clickPlace(p); ST.toyT = t; } ST.toyT = 7.4; if (at === 'paused') togglePause(); return; }
  // the result, the team, the flag, the box and the end: a toy already played (the brief's sample order), without waiting for its 45 seconds
  const play = (beam) => { ST.beam = beam; ST.started = true; ST.toyT = OPENING.seconds; drawToy(0); Q.port.setClock(6, 45); Q.setHour(6.75); };
  const sample = [{ t: 0, place: 'mouth' }, { t: 3, place: 'crane' }, { t: 6, place: 'yard' }, { t: 9, place: 'gate' }, { t: 12, place: 'crane' }];
  play(sample); ST.running = false; await toyEnd();
  if (at === 'result') return;
  if (at === 'again') { toyReady(); play([{ t: 0, place: 'mouth' }, { t: 3, place: 'crane' }, { t: 6, place: 'yard' }, { t: 9, place: 'gate' }, { t: 12, place: 'crane' }, { t: 15, place: 'yard' }, { t: 18, place: 'gate' }, { t: 21, place: 'crane' }, { t: 24, place: 'yard' }, { t: 27, place: 'gate' }, { t: 30, place: 'crane' }, { t: 33, place: 'yard' }, { t: 36, place: 'gate' }]); ST.running = false; await toyEnd(); return; }
  await teamStep({ fast: at !== 'team' }); if (at === 'team') return;
  if (at === 'flag') return; await chooseFlag('stripes'); ST.decisions = 0;
  boxStep(); if (at === 'box') return;
  chooseInside('kites'); await boxDone(); }
requestAnimationFrame(() => requestAnimationFrame(() => begin()));
