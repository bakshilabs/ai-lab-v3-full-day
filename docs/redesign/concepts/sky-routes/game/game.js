// Sky Routes, the whole game. Its home is the town map: the shared town seen from above, with a round sign for each level and the child's own choices
// standing on the town. The child clicks a sign to play a level, comes back to the map when it ends, and sees what that level added arrive on the town.
// Every level is opened from its own folder in a frame, exactly as it is. Built from game/BRIEF.md; nothing here is a design decision of the builder.
// There is no score, no money, no stars, no timer and no way to fail. The record of the child's work (localStorage "skyroutes.v1") is written by the levels;
// this page reads it each time the map shows, empties it for a new game, and fills it with the ready-made record of DIRECTION.md section 7 for "?step=" and "?map=".
// Nothing is sent anywhere. EVERY WORD BELOW IS A PLACEHOLDER, taken from the brief.
import { playerReady } from '../../explorer/player.js';
import { $, btn, ui, esc, setPlace, PLACEHOLDER } from '../../level-kit/shell.js';
import { THREE, newScene, setScene, start, QS, SPEED, cam, view, canvas, glide, tw, ease, plate, project, fit, resize } from '../../level-kit/stage.js';
import { beep, chime, jingle } from '../../level-kit/sound.js';
import { buildDistrict, districtLook, applyLook } from '../district/district.js';
import { drone, taxi, pad, noFly, fleetColour } from '../district/craft.js';
import { SITES, AREAS, POINTS } from '../district/layout.js';
import { findWay } from '../district/routes.js';
import { playPiece, stop as stopMusic, isOn as musicOn, setOn as setMusic, hush, stage, playing as musicNow, loudness, state as musicState } from '../../game/music.js';
import { setSpeed } from '../../engage/base.js';
import { breath } from '../../engage/breath.js';
import { ambience, pressedInFrame } from '../district/sky-sound.js';
import { skyPress, cornerButton, lure, showTitle } from '../press/press.js';
import { mission } from '../../explorer/record.js';
import { closing, endingWaits } from '../../explorer/closing.js';
import { reveal, myDiscoveries, hasDiscoveries } from '../../explorer/reveal.js';
import { finishedChoices, askReplay } from '../../explorer/finished.js';
import { offerStartHere } from '../../explorer/start-here.js';
import { titleBeat } from '../../world/title.js';
import { DISCOVERIES, REWARDS, KEYS, NAMES } from './rewards-data.js';
import { glass as discoveryGlass } from '../../discovery/discovery.js';

await playerReady;   // which child is playing in this browser is settled before any record is read
const m = mission('sky');   // the mission's attempt and what the child keeps (../../explorer/record.js; PART-2-PLAN.md, sections 7 and 9)

// ---- the levels ------------------------------------------------------------------------------------------------------------------------------
// sign: where the sign stands (brief's table; Thirty in the Sky now stands on Tower Square at the tower's foot, because from the closer camera the top of the
// Sky Tower is out of the picture, director's answer 1), base: the height of what the post stands on, pic: the picture on the sign, needs: the levels that open it,
// why: what a locked sign says, writes: the fields of the record that the level writes
export const LEVELS = [
  { id: '0-opening', name: 'Welcome to Sky Routes', writes: ['colour'] },
  { id: '1-pilot-licence', name: 'Pilot Licence', writes: ['licence'], sign: [39, 24, -9], base: 5, pic: 'drone', needs: [0], why: '' },
  { id: '2-landing-pads', name: 'Landing Pads', writes: ['pads'], sign: [-57, 26, -33], base: 9, pic: 'pad', needs: [0], why: '' },
  { id: '3-sky-rules', name: 'Sky Rules', writes: ['rules'], sign: [-4, 30, -30], base: 0, pic: 'rules', needs: [2], why: 'First play Landing Pads.' },
  { id: '4-make-way', name: 'Make Way!', writes: ['way'], sign: [-57, 32, -9], base: 15, pic: 'urgent', needs: [3], why: 'First play Sky Rules.' },
  { id: '5-thirty-in-the-sky', name: 'Thirty in the Sky', writes: ['fleet'], sign: [12, 14, -12], base: 0, pic: 'many', needs: [1, 2, 3, 4], why: 'First play the four other games.' },
  { id: '6-closing', name: 'Your Rule Book', writes: ['whoDecides', 'done'], sign: [24, 22, -24], base: 0, pic: 'book', needs: [5], why: 'First play Thirty in the Sky.' },
];
const N = LEVELS.length, page = (i) => (i === PLAY ? '../drone-playground/index.html' : `../levels/${LEVELS[i].id}/index.html`);
// the creative play, the Drone Playground (PART-2-PLAN.md section 8): it has a sign on the map once a mission is complete, but it is no level: it is not in LEVELS, it is never a next job and it
// changes nothing in the list of what has been played. SPOTS is the levels and it, for the signs
const PLAY = N, SPOTS = [...LEVELS, { id: 'drone-playground', name: 'Drone Playground', sign: [-12, 20, 18], base: 0, pic: 'star' }];

// ---- the words (placeholders, from the brief) ------------------------------------------------------------------------------------------------
const W = {
  title: 'Sky Routes', next: 'Back to the town map', back: 'Town map', note: 'The words are placeholders.', hub: 'AI Lab start page', world: 'World map', firstFlight: 'Your first flight',
  reset: 'Start a new game',
  goOn: 'Go on',   // M-go-on in PART-2-WORDS-WRITTEN.md; the sentence H below is M-after-thirty, said once when the thirty craft and the night have arrived
  say: {
    A: 'This is your town map. Two jobs are open: learn to fly at the Depot, or choose where the landing pads go. Click a yellow sign. You can do them in either order.',
    B: 'You have your Pilot Licence. The landing pads are waiting on the hill.',
    C: 'Your pads are built. Sky Rules is open at the Sky Tower, and your Pilot Licence is waiting at the Depot.',
    D: 'Your pads are built and you can fly. Now the drones need rules. Click the sign at the Sky Tower.',
    E: 'Your rules are in the sky. An urgent job is waiting at the hospital.',
    F: 'Everything is ready for the full fleet. Click the sign at the Sky Tower.',
    G: 'The hospital has its path. Your Pilot Licence is still waiting at the Depot.',
    H: 'Thirty craft are flying by your rules tonight. There is more to come when you are ready.',
    I: 'Sky Routes is finished. You can play any part again, and what you change will change the town.',
  },
  people: {
    nurse: 'Sometimes we need medicine in minutes.', teacher: 'Please keep the sky above our school quiet.', ranger: 'The herons nest on this lake.',
    pilot: 'Aeroplanes land over the meadow. They cannot stop for a drone.', grandmother: 'The road up our hill is long.',
  },
};

// ---- what is remembered ------------------------------------------------------------------------------------------------------------------
// RECORD is the record that the levels share. GAME is this page's own list of the levels that have been played. Every use of the device's memory may fail
// quietly: the game still plays, and each level falls back on its ready-made values
const RECORD = 'skyroutes.v1', GAME = 'skyroutes.game.v1';
const readRecord = () => { try { const r = JSON.parse(localStorage.getItem(RECORD) || '{}'); return r && typeof r === 'object' && !Array.isArray(r) ? r : {}; } catch (e) { return {}; } };
const writeRecord = (r) => { try { if (r) localStorage.setItem(RECORD, JSON.stringify(r)); else localStorage.removeItem(RECORD); } catch (e) { /* the levels still play */ } };
const readGame = () => { try { const v = JSON.parse(localStorage.getItem(GAME)); return Array.isArray(v) ? v.filter((i) => Number.isInteger(i) && i >= 0 && i < N) : null; } catch (e) { return null; } };
let played = readGame() || [], begun = false;   // begun: the child has pressed something in the opening, so the music is no longer far off
const saveGame = () => { try { localStorage.setItem(GAME, JSON.stringify(played)); } catch (e) { /* the game goes on without it */ } };
const has = (i) => played.includes(i);
// the ready-made record of DIRECTION.md section 7
const READY = {
  colour: 'orange',
  licence: { flights: 1, closeCalls: 1, lowOverPeople: 0, landing: 'gentle', path: [] },
  pads: [1, 3, 6],
  rules: { painted: [[4, 7], [10, 3], [11, 3], [10, 7], [11, 7]], zones: { school: true, lake: true, planes: true }, extra: 0, gap: 5, heights: 2 },
  way: { path: 'wide', minutes: 6, delayed: 7, byHand: true },
  fleet: { rush: 'groups', wind: 'slow', pad: 'next', sensor: 'land', runs: 6, first: { close: 8, finished: 30, late: 3, noisy: 3 }, last: { close: 0, finished: 30, late: 0, noisy: 0 },
    rules: { zones: { school: true, lake: true, planes: true }, extra: 0, gap: 5, heights: 2 }, way: 'wide', pads: [1, 3, 6] },
  whoDecides: ['people', 'people', 'people', 'people', 'autopilot'], done: true,
};
// the record as it stands when levels 0 to n-1 are done: their ready-made fields, and nothing of the later levels
const readyBefore = (n) => { const r = {}; LEVELS.slice(0, n).forEach((l) => l.writes.forEach((k) => { r[k] = JSON.parse(JSON.stringify(READY[k])); })); return r; };

// ---- reading the record for the map ----------------------------------------------------------------------------------------------------------
// The map always shows the child's newest choice (the director's answer to question 15). Thirty in the Sky keeps its own copies of the pads, the
// rules and the path (`fleet.pads`, `fleet.rules`, `fleet.way`); when the child plays Landing Pads, Sky Rules or Make Way! again afterwards, their own
// field is the newer one. So the game notes, each time a level ends, which of the two it changed, in `skyroutes.newest.v1` ('own' or 'fleet'); with
// no note, the copy is used where there is one, as the brief says
const NEWEST = 'skyroutes.newest.v1';
let newest = (() => { try { const v = JSON.parse(localStorage.getItem(NEWEST) || '{}'); return v && typeof v === 'object' ? v : {}; } catch (e) { return {}; } })();
const saveNewest = () => { try { localStorage.setItem(NEWEST, JSON.stringify(newest)); } catch (e) { /* the map then uses the copies */ } };
const clearNewest = () => { newest = {}; saveNewest(); };
const FIELDS = { pads: [(a) => a.pads, (a) => a.fleet && a.fleet.pads], rules: [(a) => a.rules, (a) => a.fleet && a.fleet.rules], way: [(a) => a.way, (a) => a.fleet && a.fleet.way] };
function noteNewest(before, after) { const j = (v) => JSON.stringify(v === undefined ? null : v);
  for (const [k, [own, copy]] of Object.entries(FIELDS)) { if (j(copy(before)) !== j(copy(after))) newest[k] = 'fleet'; else if (j(own(before)) !== j(own(after))) newest[k] = 'own'; } saveNewest(); }
const useOwn = (r, k) => ((r.__newest || newest)[k] === 'own');
const okColour = (c) => ['orange', 'teal', 'pink', 'purple'].includes(c);
const padsOf = (r) => { const p = !useOwn(r, 'pads') && r.fleet && Array.isArray(r.fleet.pads) ? r.fleet.pads : r.pads; return Array.isArray(p) ? p.filter((n) => Number.isInteger(n) && n >= 1 && n <= 8).slice(0, 3) : []; };
const rulesOf = (r) => { const base = r.rules && typeof r.rules === 'object' ? r.rules : null, copy = !(useOwn(r, 'rules') && base) && r.fleet && r.fleet.rules && typeof r.fleet.rules === 'object' ? r.fleet.rules : null; if (!base && !copy) return null; return { ...(base || {}), ...(copy || {}) }; };
const wayOf = (r) => { const w = !(useOwn(r, 'way') && r.way && r.way.path) && r.fleet && typeof r.fleet.way === 'string' ? r.fleet.way : r.way && r.way.path; return ['none', 'narrow', 'wide', 'whole'].includes(w) ? w : null; };
// the cells that carry glass: the painted cells as Sky Rules wrote them. Thirty in the Sky keeps no list of painted cells, only which areas are whole, so
// when its copy says an area is not whole, that area's cells are left out (QUESTIONS.md, question 2)
function glassOf(r) { const ru = rulesOf(r); if (!ru) return []; const zones = ru.zones || {}, inArea = (c) => Object.entries(AREAS).find(([, cells]) => cells.some((a) => a[0] === c[0] && a[1] === c[1]));
  if (Array.isArray(ru.painted)) return ru.painted.filter((c) => Array.isArray(c) && c.length === 2).filter((c) => { const a = inArea(c); return !a || zones[a[0]] !== false; });
  return Object.entries(AREAS).filter(([k]) => zones[k]).flatMap(([, cells]) => cells); }
const pathOf = (r) => (r.licence && Array.isArray(r.licence.path) ? r.licence.path.filter((p) => Array.isArray(p) && p.length === 3 && p.every(Number.isFinite)) : []);

// ---- the time of day: 9:00 after the opening, 10, 12, 15 and 17:30 as the four mini-games are done, and 20:00 when Thirty in the Sky is done -----
const timeOf = (list) => (list.includes(5) ? 20 : [9, 10, 12, 15, 17.5][[1, 2, 3, 4].filter((i) => list.includes(i)).length]);
// what Florence says, by how far the child has come
function florence(list) { const h = (i) => list.includes(i);
  if (h(6) || h(5)) return W.say.I;
  if (h(4)) return h(1) ? W.say.F : W.say.G;
  if (h(3)) return W.say.E; if (h(1) && h(2)) return W.say.D; if (h(2)) return W.say.C; if (h(1)) return W.say.B; return W.say.A; }
const isOpen = (i, list = played) => i > 0 && LEVELS[i].needs.every((n) => list.includes(n));

// ---- the page ------------------------------------------------------------------------------------------------------------------------------
setPlace({ number: 3, town: W.title, level: '', label: PLACEHOLDER });
document.body.insertAdjacentHTML('beforeend', '<div class="play ui" id="play" hidden><div class="bar" id="bar"></div><div id="hold"></div></div>');
const app = document.querySelector('.app');

// ---- the town map ----------------------------------------------------------------------------------------------------------------------------
// director's answer 1: lower and closer than the brief's first camera, modelled on the closing level's night view (radius about 100, height 64)
const EYE = [-3, 64, 97], AT = [-3, 12, -3], FOV = 40;
let map = null, town = null, signs = [], folk = [], layers = {}, lookNow = 9, busy = false, swayOn = true, reasonP = null, reasonT = 0;
const hot = (hex, k) => new THREE.Color(hex).multiplyScalar(k);
const clamp01 = (v) => Math.max(0, Math.min(1, v));

// the pictures on the signs, drawn once on a canvas: kind is the picture, locked draws it pale with a padlock
function signTexture(kind, locked, col, asImage = false) {
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), NAVY = '#1f2a44', R = (a, b, w, h, f) => { x.fillStyle = f; x.fillRect(a, b, w, h); };
  x.fillStyle = locked ? '#eef0f3' : '#fffaf0'; x.beginPath(); x.arc(128, 128, 128, 0, 7); x.fill(); if (asImage) { x.strokeStyle = '#1f2a44'; x.lineWidth = 10; x.stroke(); }
  x.save(); if (locked) x.globalAlpha = 0.32;
  const droneAt = (cx, cy, s, stripe) => { x.save(); x.translate(cx, cy); x.scale(s, s);
    x.strokeStyle = NAVY; x.lineWidth = 9; x.beginPath(); x.moveTo(-46, -30); x.lineTo(46, 30); x.moveTo(46, -30); x.lineTo(-46, 30); x.stroke();
    x.fillStyle = 'rgba(31,42,68,0.25)'; for (const [a, b] of [[-50, -32], [50, -32], [-50, 32], [50, 32]]) { x.beginPath(); x.ellipse(a, b, 30, 12, 0, 0, 7); x.fill(); x.strokeStyle = NAVY; x.lineWidth = 3; x.stroke(); }
    R(-30, -20, 60, 40, '#ffffff'); x.strokeStyle = NAVY; x.lineWidth = 5; x.strokeRect(-30, -20, 60, 40); R(-30, -6, 60, 12, stripe); R(-4, 20, 8, 6, NAVY); R(-14, 26, 28, 22, '#c9a36b'); x.strokeRect(-14, 26, 28, 22); x.restore(); };
  if (kind === 'drone') droneAt(128, 118, 1.25, col);
  else if (kind === 'pad') { x.fillStyle = col; x.beginPath(); x.ellipse(128, 136, 92, 62, 0, 0, 7); x.fill(); x.fillStyle = '#fbfbf6'; x.beginPath(); x.ellipse(128, 136, 76, 50, 0, 0, 7); x.fill();
    x.fillStyle = NAVY; R(96, 106, 16, 60, NAVY); R(144, 106, 16, 60, NAVY); R(96, 128, 64, 16, NAVY); for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; x.fillStyle = '#3ddc84'; x.beginPath(); x.arc(128 + Math.cos(a) * 84, 136 + Math.sin(a) * 56, 7, 0, 7); x.fill(); } }
  else if (kind === 'rules') { x.fillStyle = 'rgba(229,72,77,0.35)'; x.fillRect(80, 80, 96, 96); x.strokeStyle = '#e5484d'; x.lineWidth = 8; x.strokeRect(80, 80, 96, 96);
    x.strokeStyle = NAVY; x.lineWidth = 6; x.setLineDash([14, 10]); x.beginPath(); x.arc(128, 128, 86, 0.3, 5.6); x.stroke(); x.setLineDash([]); droneAt(206, 96, 0.42, col); }
  else if (kind === 'urgent') { x.strokeStyle = '#3d7bff'; x.lineWidth = 7; for (const a of [-2.4, -1.57, -0.74]) { x.beginPath(); x.moveTo(128 + Math.cos(a) * 44, 88 + Math.sin(a) * 44); x.lineTo(128 + Math.cos(a) * 74, 88 + Math.sin(a) * 74); x.stroke(); }
    x.fillStyle = '#3d7bff'; x.beginPath(); x.arc(128, 92, 16, 0, 7); x.fill(); droneAt(128, 150, 1.0, '#e5484d'); R(119, 168, 18, 6, '#e5484d'); R(125, 162, 6, 18, '#e5484d'); }
  else if (kind === 'many') { for (const [a, b, s] of [[70, 80, 0.42], [128, 64, 0.42], [186, 80, 0.42], [90, 132, 0.42], [166, 132, 0.42], [72, 184, 0.42], [128, 188, 0.42], [184, 184, 0.42], [128, 128, 0.42]]) droneAt(a, b - 8, s, col); }
  else if (kind === 'star') { droneAt(128, 158, 1.05, col); x.beginPath(); for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2 - Math.PI / 2, d = k % 2 ? 17 : 38; x[k ? 'lineTo' : 'moveTo'](128 + Math.cos(a) * d, 62 + Math.sin(a) * d); } x.closePath(); x.fillStyle = '#e8c46a'; x.fill(); x.strokeStyle = NAVY; x.lineWidth = 7; x.lineJoin = 'round'; x.stroke(); }
  else if (kind === 'book') { x.fillStyle = col; x.beginPath(); x.moveTo(40, 86); x.lineTo(128, 100); x.lineTo(216, 86); x.lineTo(216, 192); x.lineTo(128, 206); x.lineTo(40, 192); x.fill();
    x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(50, 80); x.lineTo(124, 94); x.lineTo(124, 194); x.lineTo(50, 182); x.fill(); x.beginPath(); x.moveTo(206, 80); x.lineTo(132, 94); x.lineTo(132, 194); x.lineTo(206, 182); x.fill();
    x.strokeStyle = '#9aa3b5'; x.lineWidth = 5; for (let k = 0; k < 5; k++) { x.beginPath(); x.moveTo(62, 108 + k * 16); x.lineTo(112, 116 + k * 16); x.stroke(); x.beginPath(); x.moveTo(144, 116 + k * 16); x.lineTo(194, 108 + k * 16); x.stroke(); } }
  x.restore();
  if (asImage) return c.toDataURL('image/png');
  if (locked) { x.fillStyle = '#7d8696'; x.lineWidth = 12; x.strokeStyle = '#7d8696'; x.beginPath(); x.arc(128, 116, 26, Math.PI, 0); x.stroke(); x.fillRect(90, 116, 76, 60); x.fillStyle = '#eef0f3'; x.beginPath(); x.arc(128, 140, 9, 0, 7); x.fill(); x.fillRect(124, 140, 8, 20); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

// a level's sign (director's answer 3): a plate at least 64 pixels high with its picture and its name, standing on a thin post over its own place in
// the town. The plate is an HTML plate that can be clicked; its post is in the town. Yellow when the job is open, white with a tick when it is done,
// grey with a small lock when it is not open yet
function makeSign(s, i) {
  const L = SPOTS[i], root = new THREE.Group(); root.position.set(...L.sign); s.g.add(root);
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 1, 8), new THREE.MeshLambertMaterial({ color: '#2b3550' })); post.castShadow = true; s.g.add(post);
  const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 0.3, 16), new THREE.MeshLambertMaterial({ color: '#1f2a44' })); s.g.add(foot);
  const strip = plate(s, '', [0, 0, 0], 'sign'); strip.el.onclick = () => clickSign(i);
  const sg = { i, root, post, foot, strip, y: L.sign[1], state: '', pics: {} };
  sg.place = (y, dx = 0) => { sg.y = y; sg.dx = dx; root.position.set(L.sign[0] + dx, y, L.sign[2]); strip.pos.copy(root.position); const h = y - L.base; post.scale.y = Math.max(0.1, h); post.position.set(L.sign[0] + dx, L.base + h / 2, L.sign[2]); foot.position.set(L.sign[0] + dx, L.base + 0.15, L.sign[2]); };
  sg.place(L.sign[1]);
  // the click revision (7 Dec 2026): a pulsing yellow ring at the foot of the post of a sign that can be pressed, big for an open job, quiet for one played
  const foot0 = () => [root.position.x, L.base, root.position.z], canPress = () => playing < 0 && !leaving && !busy && !still && !strip.hide;
  lure(s.g, { r: 3, beam: 3.5, follow: foot0, can: () => canPress() && sg.state === 'open' });
  lure(s.g, { r: 2.4, beam: 0, small: true, follow: foot0, can: () => canPress() && (sg.state === 'played' || sg.state === 'made') });
  return sg;
}
function styleSign(sg, colour) {
  const i = sg.i, state = i === PLAY ? 'made' : has(i) ? 'played' : isOpen(i) ? 'open' : 'locked', col = fleetColour(okColour(colour) ? colour : 'orange'), key = `${state}${col}`;
  if (sg.key === key) return; sg.key = key; sg.state = state;
  if (!sg.pics[key]) sg.pics[key] = signTexture(SPOTS[i].pic, state === 'locked', col, true);
  sg.strip.el.className = `plate sign ${state}`;
  sg.strip.el.innerHTML = `<img alt="" src="${sg.pics[key]}"><span class="nm">${esc(SPOTS[i].name)}</span>${state === 'played' ? '<i class="tick" aria-label="played"></i>' : state === 'locked' ? '<i class="lock" aria-hidden="true"></i>' : ''}`;
}

// Your Rule Book is no job any more: its sign is out of sight, and takes no part in the nudging, until the farewell has been played (PART-2-PLAN.md, 9.2).
// While something stands over the map (the title, the way to the ending, the postcard, the three choices) no sign shows at all, and nothing on the town
// can be pressed: `still` is on, and <body> carries sr-still, which also puts the map's own small buttons and labels away (game.css)
let still = false;
const signShows = (sg) => !still && (sg.i === PLAY ? m.everComplete() : sg.i !== 6 || has(6));   // the playground's sign stands there for good once a mission has been completed
function showSigns() { for (const sg of signs) { const on = signShows(sg); sg.strip.hide = !on; sg.root.visible = sg.post.visible = sg.foot.visible = on; } }
function quiet(on) { still = on; document.body.classList.toggle('sr-still', on); if (on) for (const p of folk) p.say.hide = true; showSigns(); discoveryGlass(DISCOVERIES, { show: !on }); if (!on) requestAnimationFrame(unclutter); }   // the discovery glass stands in the band of the map, and is away with the signs during the ending

// ---- the marks of the child's choices, each a layer with show(k) from 0 to 1 for its arrival ----------------------------------------------------
const softTex = (() => { let t = null; return () => { if (t) return t; const c = document.createElement('canvas'); c.width = 4; c.height = 64; const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 64);
  g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.3, 'rgba(255,255,255,0.85)'); g.addColorStop(0.5, 'rgba(255,255,255,1)'); g.addColorStop(0.7, 'rgba(255,255,255,0.85)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 4, 64); t = new THREE.CanvasTexture(c); return t; }; })();
const glowMat = (hex, k, op) => new THREE.MeshBasicMaterial({ color: hot(hex, k), transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
const none = () => ({ show() {}, dispose() {} });

function padsLayer(s, r) { const list = padsOf(r), col = okColour(r.colour) ? r.colour : 'orange'; if (!list.length) return none();
  const items = list.map((n) => { const site = SITES[n - 1], p = pad(s.g, { at: site.at, colour: col }); p.group.scale.setScalar(1.25);
    const halo = new THREE.Mesh(new THREE.RingGeometry(3.2, 5.4, 40), glowMat(fleetColour(col), 1.2, 0.55)); halo.rotation.x = -Math.PI / 2; halo.position.y = 0.4; halo.userData.markGlow = 0.55; p.group.add(halo);
    const pulse = new THREE.Mesh(new THREE.RingGeometry(0.86, 1, 48), glowMat(fleetColour(col), 1.6, 0.9)); pulse.rotation.x = -Math.PI / 2; pulse.position.set(site.at[0], site.at[1] + 0.6, site.at[2]); pulse.visible = false; s.g.add(pulse); return { p, site, pulse }; });
  return { show(k) { items.forEach(({ p, site }, n) => { const kk = clamp01(k * (items.length + 1) - n * 1.0); p.group.visible = kk > 0; p.group.position.y = site.at[1] + (1 - ease(kk)) * 26; }); arrivalRings(items.map((o) => o.pulse), k); },
    dispose() { for (const { p, pulse } of items) { p.dispose(); pulse.removeFromParent(); } } }; }
// while a mark arrives, a ring of light spreads from where it lands: widest and brightest half-way, gone when the arrival ends
function arrivalRings(list, k) { const on = k > 0 && k < 1, w = Math.sin(Math.PI * clamp01(k)); for (const m of list) { m.visible = on; m.scale.setScalar(4 + 12 * w); m.material.opacity = 0.9 * w; } }

function glassLayer(s, r) { const cells = glassOf(r); if (!cells.length) return none(); const items = cells.map((c) => noFly(s.g, c, { faint: true })); for (const n of items) n.group.traverse((o) => { if (o.isMesh && o.material && o.material.transparent) o.userData.glass = { op: o.material.opacity }; });
  return { show(k) { const e = Math.max(0.001, ease(clamp01(k))); for (const n of items) { n.group.scale.y = e; n.group.visible = k > 0; } }, dispose() { for (const n of items) n.dispose(); } }; }

// the first flight (director's answer 4): a thick glowing ribbon in the fleet's colour over the roofs (the signs, being plates, always stand over it).
// Whatever licence.path holds is drawn; a run of points that do not move (hovering) is trimmed to one point
const trimPath = (pts) => pts.filter((p, k, a) => k === 0 || Math.hypot(p[0] - a[k - 1][0], p[1] - a[k - 1][1], p[2] - a[k - 1][2]) > 0.01).reduce((out, p) => { const q = out[out.length - 1]; if (!q || Math.hypot(p[0] - q[0], p[2] - q[2]) > 2.5) out.push(p); return out; }, []);
function lineLayer(s, r) { const pts = trimPath(pathOf(r)); if (pts.length < 2) return none(); const col = fleetColour(okColour(r.colour) ? r.colour : 'orange');
  const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(p[0], Math.max(p[1], 16), p[2]))), seg = Math.max(60, pts.length * 8);
  const geo = new THREE.TubeGeometry(curve, seg, 0.85, 10, false), tube = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: hot(col, 2.1), toneMapped: false })); s.g.add(tube);
  const hgeo = new THREE.TubeGeometry(curve, seg, 2.2, 10, false), halo = new THREE.Mesh(hgeo, glowMat(col, 1.0, 0.32)); s.g.add(halo);
  const total = geo.index.count, htotal = hgeo.index.count, mid = curve.getPointAt(0.5);
  const label = plate(s, W.firstFlight, [mid.x, mid.y + 3, mid.z], 'flightname');
  return { curve, label, show(k) { const e = clamp01(k); geo.setDrawRange(0, Math.floor(total * e / 60) * 60); hgeo.setDrawRange(0, Math.floor(htotal * e / 60) * 60); tube.visible = halo.visible = k > 0; label.hide = k < 0.95; },
    dispose() { tube.removeFromParent(); halo.removeFromParent(); geo.dispose(); hgeo.dispose(); label.el.remove(); s.plates.splice(s.plates.indexOf(label), 1); } }; }

const REACH = { none: 0, narrow: 4, wide: 15 };
function bandLayer(s, r) { const w = wayOf(r); if (!w) return none(); const A = POINTS.hospitalPad, Bp = POINTS.stops.oldTown, dx = Bp[0] - A[0], dz = Bp[2] - A[2], L = Math.hypot(dx, dz), ang = Math.atan2(dz, dx);
  const g = new THREE.Group(); s.g.add(g); const parts = [];
  // the dashed line, always
  const dash = new THREE.Group(); g.add(dash); const dm = glowMat('#dff3ff', 1.4, 0.95); for (let d = 0; d < L - 1; d += 5) { const m = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.2, 0.7), dm); m.position.set(A[0] + Math.cos(ang) * (d + 1.3), 0.7, A[2] + Math.sin(ang) * (d + 1.3)); m.rotation.y = -ang; dash.add(m); parts.push({ m, at: d / L }); }
  let band = null, ring = null;
  if (w === 'narrow' || w === 'wide') { const width = REACH[w] * 2, mat = glowMat('#9fdcff', 1.0, 0.5); mat.map = softTex(); band = new THREE.Mesh(new THREE.PlaneGeometry(1, width), mat); band.userData.markGlow = 0.5; band.userData.nightGlow = 0.34; band.rotation.set(-Math.PI / 2, 0, -ang); band.position.y = 0.45; g.add(band); }
  if (w === 'whole') { const curve = new THREE.EllipseCurve(-3, -3, 84, 63), pts = curve.getPoints(160).map((p) => new THREE.Vector3(p.x, 1.2, p.y)), geo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 160, 0.9, 6, true);
    ring = new THREE.Mesh(geo, glowMat('#9fdcff', 1.5, 0.9)); g.add(ring); }
  return { show(k) { const e = ease(clamp01(k)); for (const p of parts) p.m.visible = p.at <= e + 0.001 && k > 0;
      if (band) { band.visible = e > 0; band.scale.x = Math.max(0.01, L * e); band.position.x = A[0] + Math.cos(ang) * L * e / 2; band.position.z = A[2] + Math.sin(ang) * L * e / 2; }
      if (ring) { ring.visible = e > 0; ring.geometry.setDrawRange(0, Math.floor(ring.geometry.index.count * e / 36) * 36); } },
    dispose() { g.removeFromParent(); } }; }

// the fleet: six drones and two taxis (thirty craft when Thirty in the Sky has been played) flying slow ways between the Depot, the pads and the stops,
// round the glass, at one height or two (out low and back high)
function fleetLayer(s, r) { if (!okColour(r.colour)) return none(); const col = r.colour, n = r.fleet ? 30 : 8, ru = rulesOf(r), two = ru && ru.heights === 2;
  const closed = glassOf(r), A = POINTS.launch, dests = [...padsOf(r).map((k) => SITES[k - 1].at), POINTS.stops.west, POINTS.stops.lakeside, POINTS.stops.oldTown];
  const way = (a, b) => { const f = findWay(a, b, closed); return f ? f.points : [a, b]; };
  const loops = dests.map((B) => { const h1 = two ? 18 : 22, h2 = two ? 26 : 22, o = way(A, B), back = way(B, A), pts = [[A[0], A[1] + 1.5, A[2]], [A[0], h1, A[2]], ...o.slice(1, -1).map((p) => [p[0], h1, p[2]]), [B[0], h1, B[2]], [B[0], B[1] + 1.8, B[2]], [B[0], h2, B[2]], ...back.slice(1, -1).map((p) => [p[0], h2, p[2]]), [A[0], h2, A[2]], [A[0], A[1] + 1.5, A[2]]];
    const len = [0]; for (let k = 1; k < pts.length; k++) len.push(len[k - 1] + Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1], pts[k][2] - pts[k - 1][2])); return { pts, len, total: len[len.length - 1] }; });
  const at = (lp, d) => { d = ((d % lp.total) + lp.total) % lp.total; let k = 1; while (k < lp.len.length - 1 && lp.len[k] < d) k++; const a = lp.pts[k - 1], b = lp.pts[k], f = (d - lp.len[k - 1]) / Math.max(1e-6, lp.len[k] - lp.len[k - 1]); return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f]; };
  const craft = []; for (let k = 0; k < n; k++) { const isTaxi = n === 8 ? k >= 6 : k % 5 === 4, before = new Set(s.g.children), c = isTaxi ? taxi(s.g, { colour: col, size: CRAFT / 1.6, high: true }) : drone(s.g, { colour: col, size: CRAFT / 1.6, high: true });
    c.pools = s.g.children.filter((o) => !before.has(o) && o.isMesh && o.geometry && o.geometry.type === 'CircleGeometry'); c.group.traverse((o) => { if (o.isSprite) SMALL.add(o); });
    const lp = loops[k % loops.length]; craft.push({ c, lp, off: (k / n) * lp.total * 1.7 + (k % 3) * 9, speed: isTaxi ? 6 : 7.5, heading: 0, first: n === 30 && k >= 8 }); }
  let grow = 1; const pulse = new THREE.Mesh(new THREE.RingGeometry(0.86, 1, 48), glowMat(fleetColour(col), 1.6, 0.9)); pulse.rotation.x = -Math.PI / 2; pulse.position.set(A[0], A[1] + 0.6, A[2]); pulse.visible = false; s.g.add(pulse);
  return { tick(t, dt) { for (const f of craft) { const d = f.off + t * f.speed * SPEED, p = at(f.lp, d), q = at(f.lp, d + 2), dx = q[0] - p[0], dz = q[2] - p[2];
      if (Math.hypot(dx, dz) > 0.2) { const want = Math.atan2(dx, dz); let e = want - f.heading; e = Math.atan2(Math.sin(e), Math.cos(e)); f.heading += e * Math.min(1, dt * 4); }
      f.c.set(p[0], p[1], p[2], f.heading); f.c.setTilt(Math.hypot(dx, dz) > 0.2 ? 0.16 : 0, 0); f.c.tick(t); for (const o of f.c.pools) o.visible = false; } },
    show(k) { grow = k; craft.forEach((f, idx) => { const base = n === 30 ? (idx < 8 ? 0 : (idx - 8) / 22) : idx / 8 * 0.6, kk = n === 30 && idx < 8 && k > 0 ? 1 : clamp01((k - base * 0.7) * 3.3); f.c.group.visible = kk > 0.01; f.c.group.scale.setScalar(CRAFT * Math.max(0.01, ease(kk)) * (k < 1 ? 1 + Math.sin(Math.PI * clamp01(k)) : 1)); }); arrivalRings([pulse], k); },
    dispose() { pulse.removeFromParent(); for (const f of craft) { f.c.group.traverse((o) => SMALL.delete(o)); f.c.dispose(); } } }; }
// the craft on the map are smaller than in the levels, and their lights are kept small (director's answer 2): each light the town grows at night is made
// a third of that size again whenever the town sets it
const CRAFT = 1.9, SMALL = new Set();
function keepLightsSmall() { for (const o of SMALL) { if (o.userData.small !== o.scale.x) { o.scale.multiplyScalar(0.35); o.userData.small = o.scale.x; } } }

const MAKERS = { pads: padsLayer, glass: glassLayer, line: lineLayer, band: bandLayer, fleet: fleetLayer };
// which layers a change of the record touches
const keyOf = (r, name) => JSON.stringify(name === 'pads' ? [padsOf(r), r.colour] : name === 'glass' ? glassOf(r) : name === 'line' ? [pathOf(r), r.colour] : name === 'band' ? wayOf(r) : [r.colour, !!r.fleet, padsOf(r), glassOf(r), rulesOf(r) && rulesOf(r).heights]);

// ---- the five people at three times their size -------------------------------------------------------------------------------------------
// moved from the brief's places so that each stands at least a sign's width from every sign (director's answer 3): the nurse in front of the hospital,
// the teacher at the school gate, the ranger on the lake's near shore (she must stand by the lake for her words, so she is nearer the Pilot Licence sign than the others), the pilot by the meadow, and the grandmother at the taxi stop below her hill
const PEOPLE = { nurse: [-52, 0, 22, 0.3], teacher: [-33, 0, 26, 0.4], ranger: [52, 0, -27, 0.2], pilot: [58, 0, 30, -0.4], grandmother: [-63, 0, 24, 0.3] };
const HID = new THREE.MeshBasicMaterial({ visible: false });
function placePeople(s) { for (const [name, [x, y, z, h]] of Object.entries(PEOPLE)) { const p = town.people[name]; if (!p) continue; p.set(x, y, z, h); p.group.scale.setScalar(3); if (name === 'ranger') p.setArms(['down', 'down']);
  const box = new THREE.Mesh(new THREE.BoxGeometry(4.5, 8, 4.5), HID); box.position.set(x, y + 4, z); s.g.add(box);
  const say = plate(s, W.people[name], [x, y + 2.4, z], 'speech'); say.hide = true; folk.push({ name, box, say, head: [x, y + 5.6, z] }); } }

// the air over the Depot and over each pad, where the fleet rises and lands, as rectangles on the screen: the label of the first flight keeps out of them
// where a clear place exists, but they never hide it (PROUD-PLAN.md, small faults of 30 Dec 2026, item 1)
const IN_AIR = 'no clear place outside the air over the Depot and the pads; it stands in that air';
const columnsOf = (r) => [POINTS.launch, ...padsOf(readRecord()).map((n) => SITES[n - 1].at)].map((a) => { const c = project(a[0], a[1], a[2], r); return [c[0] - 70, c[1] - 150, c[0] + 70, c[1] + 12]; });

// ---- building the map -------------------------------------------------------------------------------------------------------------------
function makeMap() { const look = districtLook({ time: 9, view: 'high' }), s = newScene(108, look); applyLook(s, look, { centre: [-3, -3] });
  town = buildDistrict(s.g, { hour: 9, minute: 0, night: look.night, people: true, pads: [], colour: 'orange', stops: true });
  Object.assign(s, { eye: [...EYE], at: [...AT], fov: FOV, still: true, minAspect: 2.4, bloom: look.bloom });   // a narrower window sees more above and below, never less of the town's width
  placePeople(s); for (let i = 1; i < N; i++) signs.push(makeSign(s, i)); signs.push(makeSign(s, PLAY));
  reasonP = plate(s, '', [0, 0, 0], 'reason'); reasonP.hide = true;
  const up = new THREE.Vector3(), v = new THREE.Vector3();
  s.tick = (t, dt) => { town.tick(t); if (layers.fleet && layers.fleet.tick) layers.fleet.tick(t, dt);
    if (swayOn) { const a = (4 * Math.PI / 180) * Math.sin(t * 2 * Math.PI / 90), ox = EYE[0] - AT[0], oz = EYE[2] - AT[2]; s.eye = [AT[0] + ox * Math.cos(a) + oz * Math.sin(a), EYE[1], AT[2] - ox * Math.sin(a) + oz * Math.cos(a)]; }
    up.set(0, 1, 0).applyQuaternion(cam.quaternion);
    if (reasonP.sign) reasonP.pos.copy(reasonP.sign.root.position); keepLightsSmall(); guardLabel(); };
  return s; }

// the look at a time of day, put on the map at once
function setTime(t) { lookNow = t; const look = districtLook({ time: t, view: 'high' }); applyLook(map, look, { centre: [-3, -3] }); town.setNight(look.night); const h = Math.floor(t); town.setClock(h, Math.round((t - h) * 60)); clearDark(look.night); }
// director's answer 2: at dusk and at night the map stays clear. The no-fly glass fades to its bright outline, the Sky Tower's beam is hidden on the map
// (only here; the town keeps it everywhere else), and the child's pads and path glow brighter than anything else
function clearDark(night) { const n = clamp01(night * 1.6);
  map.g.traverse((o) => { if (o.userData.glass) o.material.opacity = o.userData.glass.op * (1 - 0.9 * n); if (o.userData.markGlow) o.material.opacity = o.userData.nightGlow !== undefined ? o.userData.markGlow + (o.userData.nightGlow - o.userData.markGlow) * n : Math.min(1, o.userData.markGlow * (1 + 0.8 * n)); });
  // the wide band of the hospital's path is a wash of pale light; at night it is kept fainter, so that it does not hide the town under it
  town.group.traverse((o) => { if (o.isMesh && o.geometry && o.geometry.type === 'ConeGeometry' && o.material && o.material.blending === THREE.AdditiveBlending && o.geometry.parameters && o.geometry.parameters.height >= 60) o.visible = false; }); }

// Signs (director's answer 3): no two signs touch, and no sign covers a built pad, the buttons at the top or the edge of the picture. Each sign stands over its own
// place; where two would touch, a sign is nudged: its post made taller or shorter, or moved a little to the side. Worked out on the screen at the camera's
// middle position each time the map shows, because the picture's shape depends on the window. The people are not blockers: they were moved instead (answer 3)
function unclutter() { if (!map || playing >= 0) return; const signs = shownSigns(); resize(); const r = canvas.getBoundingClientRect(); if (r.width < 100 || r.height < 100) return; const save = [...map.eye]; map.eye = [...EYE]; fit();
  const P = (p) => project(p[0], p[1], p[2], r), GAP = 16;
  const blockers = [...padsOf(readRecord()).map((n) => { const c = P(SITES[n - 1].at), e = P([SITES[n - 1].at[0] + 4.5, SITES[n - 1].at[1], SITES[n - 1].at[2]]), rr = Math.max(14, Math.abs(e[0] - c[0])); return { box: [c[0] - rr, c[1] - rr * 0.7, c[0] + rr, c[1] + rr * 0.7], name: `pad ${n}` }; }), ...folk.map((f) => { const c = P(f.head); return { box: [c[0] - 16, c[1] - 22, c[0] + 16, c[1] + 30], name: f.name }; })];
  const rects = [...document.querySelectorAll('.top .trial, .press-corner, #corner')].filter((el) => el.style.display !== 'none' && el.getBoundingClientRect().width).map((el) => { const q = el.getBoundingClientRect(); return { box: [q.left - 6, q.top - 6, q.right + 6, q.bottom + 6], name: el.textContent.slice(0, 20) }; });
  const meet = (p, q, g = 0) => !(p[2] + g < q[0] || p[0] - g > q[2] || p[3] + g < q[1] || p[1] - g > q[3]);
  const boxAt = (sg, y, dx) => { const L = SPOTS[sg.i], c = P([L.sign[0] + dx, y, L.sign[2]]), w = sg.strip.el.offsetWidth || 200, h = sg.strip.el.offsetHeight || 70; return { c, box: [c[0] - w / 2, c[1] - h, c[0] + w / 2, c[1]] }; };
  const own = (b) => [...blockers.filter((o) => meet(b.box, o.box)).map((o) => o.name), ...rects.filter((o) => meet(b.box, o.box)).map((o) => o.name),
    ...(b.box[1] < r.top + 4 || b.box[3] > r.bottom - 4 || b.box[0] < r.left + 4 || b.box[2] > r.right - 4 ? ['the edge'] : [])];
  // each post may be from 6 to 50 high, in steps of 2, and stand up to 24 to either side; short posts over the sign's own place are preferred
  const opts = signs.map((sg) => { const L = SPOTS[sg.i], want = L.base + 14, list = []; for (let h = L.base + 6; h <= L.base + 50; h += 2) list.push(h);
    return list.flatMap((h) => [0, -4, 4, -8, 8, -12, 12, -16, 16, -20, 20, -24, 24].map((dx) => ({ h, dx, b: boxAt(sg, h, dx), d: Math.abs(h - want) * 0.6 + Math.abs(dx) * 1.5 }))); });
  const pick = signs.map((sg, k) => opts[k].find((o) => o.h === SPOTS[sg.i].base + 14 && o.dx === 0));
  const ribbon = layers.line && layers.line.curve ? Array.from({ length: 48 }, (_, k) => { const q = layers.line.curve.getPointAt(k / 47); return P([q.x, q.y, q.z]); }) : [];
  const hides = (b) => ribbon.reduce((n, c) => n + (c[0] > b.box[0] && c[0] < b.box[2] && c[1] > b.box[1] && c[1] < b.box[3] ? 1 : 0), 0);
  // the ribbon of the first flight runs under the signs, so a sign is nudged a little to leave as much of it showing as it can
  for (const list of opts) for (const o of list) o.d += hides(o.b) * 4;
  const cost = (k, o) => own(o.b).reduce((n, w) => n + (w === 'the edge' ? 400 : 100), 0) + signs.reduce((n, _, m) => n + (m !== k && meet(o.b.box, pick[m].b.box, GAP) ? 100 : 0), 0) + o.d;
  // a few starts from different heights, each improved sign by sign, and the best whole layout kept (a fixed sequence, so every load gives the same layout)
  const descend = () => { for (let round = 0; round < 6; round++) for (let k = 0; k < signs.length; k++) { let best = pick[k], bc = cost(k, best); for (const o of opts[k]) { const c = cost(k, o); if (c < bc) { bc = c; best = o; } } pick[k] = best; } return pick.reduce((n, o, k) => n + cost(k, o), 0); };
  // the label "Your first flight" slides along its own line to the first place that no sign, button, pad or person covers (the middle first), close to the
  // line before farther from it; the layout of the signs is searched on until the label has such a place too (Part 2, stage 1)
  const LL = layers.line && layers.line.curve ? layers.line : null, columns = columnsOf(r), labelIn = (strict) => { if (!LL) return { hit: 0 }; const el = LL.label.el, lw = (el.offsetWidth || 140) + 8, lh = (el.offsetHeight || 30) + 6; let least = null;
    for (const dy of [3, -3, 7, 12, -8, 17, -13, 22]) for (let d = 0; d <= 0.4801; d += 0.04) for (const t of d ? [0.5 - d, 0.5 + d] : [0.5]) { const q = LL.curve.getPointAt(t), c = P([q.x, q.y + dy, q.z]), box = [c[0] - lw / 2, c[1] - lh, c[0] + lw / 2, c[1]];
      if (!(box[0] > r.left + 4 && box[2] < r.right - 4 && box[1] > r.top + 4 && box[3] < r.bottom - 4)) continue;
      const hit = pick.filter((o) => meet(box, o.b.box, 6)).length + rects.filter((o) => meet(box, o.box)).length + blockers.filter((o) => meet(box, o.box)).length + (strict ? columns.filter((o) => meet(box, o)).length : 0); if (!least || hit < least.hit) least = { hit, q, dy }; if (!hit) return least; }
    return least || { hit: 1, q: LL.curve.getPointAt(0.5), dy: 3 }; };
  // first a place outside the air over the Depot and the pads as well; only if there is none, any clear place
  const labelAt = () => { const a = labelIn(true); if (!a.hit) return a; const b = labelIn(false); b.inColumn = true; return b; };
  let bestCost = descend(), bestAll = [...pick], bestLabel = labelAt(); let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  for (let start = 0; start < 400 && (bestCost >= 100 || bestLabel.hit); start++)   /* six signs beside the wider row of three small buttons needed more starts than the 40 there were */ { opts.forEach((list, k) => { pick[k] = list[Math.floor(rnd() * list.length)]; }); const c = descend(); if (bestCost < 100 && c >= 100) continue; const q = labelAt(); if (bestCost >= 100 ? c < bestCost : q.hit < bestLabel.hit) { bestCost = c; bestAll = [...pick]; bestLabel = q; } }
  bestAll.forEach((o, k) => { pick[k] = o; });
  const why = {};
  if (LL) { const L = LL, el = L.label.el, found = !bestLabel.hit, m = bestLabel.q; L.label.pos.set(m.x, m.y + bestLabel.dy, m.z);
    if (!found) { why['Your first flight'] = ['no free place on its line; put where least covers it, in front of the signs']; }
    else if (bestLabel.inColumn) why['Your first flight'] = [IN_AIR];
    el.classList.toggle('front', !found); L.label.off = [0, 0]; el.style.translate = ''; }
  const moved = []; signs.forEach((sg, k) => { sg.place(pick[k].h, pick[k].dx); moved.push([SPOTS[sg.i].name, `post ${pick[k].h - SPOTS[sg.i].base}`, `east ${pick[k].dx}`]);
    const f = [...own(pick[k].b), ...signs.filter((o, m) => m !== k && meet(pick[k].b.box, pick[m].b.box, GAP)).map((o) => SPOTS[o.i].name)]; if (f.length) why[SPOTS[sg.i].name] = f; });
  // the people stand at least a sign's width away from every sign (answer 3); any that does not is reported, so that it can be moved
  const near = {}; for (const f of folk) { const c = P(f.head); for (const o of pick) { const b = o.b.box, w = b[2] - b[0], dx = Math.max(b[0] - c[0], 0, c[0] - b[2]), dy = Math.max(b[1] - c[1], 0, c[1] - b[3]), d = Math.hypot(dx, dy); if (d < w) (near[f.name] = near[f.name] || []).push(`${SPOTS[signs[pick.indexOf(o)].i].name} ${Math.round(d)} of ${Math.round(w)}`); } }
  signBoxes = pick.map((o) => o.b.box); map.eye = save; fit(); window.game.moved = moved; window.game.why = why; window.game.near = near; }
let signBoxes = [];
function shownSigns() { showSigns(); return signs.filter(signShows); }

// The third played review (fault 1): "Your first flight" must never lie on a sign, at any window size and in any state of the map. unclutter() places it
// at the camera's middle position, but the camera drifts and signs nod, and an arrival moves things, so every picture checks the label against the signs
// and buttons as they stand on the screen. While it is clear it stays; when it is not, it slides along its own line to the first clear place, and if
// there is none at that moment it is hidden until there is one. A sign always wins over the label.
function guardLabel() { const L = layers.line; if (!map || playing >= 0 || !L || !L.label || !L.curve) return; const p = L.label, el = p.el, r = canvas.getBoundingClientRect(); if (r.width < 100) return;
  const keep = [...signs.filter(signShows).map((sg) => sg.strip.el), ...document.querySelectorAll('.top .trial, .press-corner, #corner')].map((e) => e.getBoundingClientRect()).filter((q) => q.width).map((q) => [q.left - 8, q.top - 8, q.right + 8, q.bottom + 8]);
  if (el.offsetWidth) { p.w = el.offsetWidth; p.h = el.offsetHeight; } const lw = p.w || 140, lh = p.h || 30, meet = (a, b) => !(a[2] < b[0] || a[0] > b[2] || a[3] < b[1] || a[1] > b[3]);
  const columns = columnsOf(r), free = (c, o, strict = true) => { const x = c[0] + o[0], y = c[1] + o[1], box = [x - lw / 2, y - lh, x + lw / 2, y]; return box[0] > r.left + 4 && box[2] < r.right - 4 && box[1] > r.top + 4 && box[3] < r.bottom - 4 && !keep.some((k) => meet(box, k)) && !(strict && columns.some((k) => meet(box, k))); };
  // window.game.why says so while the label stands in the air over the Depot or a pad
  const tell = (air) => { const w = window.game.why; if (!w) return; const was = w['Your first flight'], is = !!was && was[0] === IN_AIR; if (air && !was) w['Your first flight'] = [IN_AIR]; else if (!air && is) delete w['Your first flight']; };
  p.off = p.off || [0, 0]; const here = p.hide ? null : project(p.pos.x, p.pos.y, p.pos.z, r); if (here && free(here, p.off)) { tell(false); return; }
  // first on its own line, then standing a little beside it (up to about 70 pixels), always as near the line as it can be
  const offs = [[0, 0], [0, -14], [0, 18], [-40, 0], [40, 0], [0, -30], [0, 34], [-40, -22], [40, -22], [-40, 26], [40, 26], [-75, 0], [75, 0], [0, -48], [0, 52], [-75, -30], [75, -30], [-75, 34], [75, 34]];
  const ts = []; for (let d = 0; d <= 0.4801; d += 0.04) for (const t of d ? [0.5 - d, 0.5 + d] : [0.5]) ts.push(t);
  const seen = ts.map((t) => { const q = L.curve.getPointAt(t); return [q, project(q.x, q.y + 3, q.z, r)]; });
  // the strict search first; if only the air over the Depot or a pad is in the way, the label stays where it is; then the search as it always was
  for (const strict of [true, false]) { if (!strict && here && free(here, p.off, false)) { tell(true); return; } for (const o of offs) for (const [q, c] of seen) { if (free(c, o, strict)) { tell(!strict); p.pos.set(q.x, q.y + 3, q.z); p.off = o; el.style.translate = `${o[0]}px ${o[1]}px`; p.hide = false; el.classList.remove('front'); return; } } }
  p.hide = true; }

// the signs are placed again whenever the picture changes size (the view is only 4 pixels high while a level plays)
new ResizeObserver(() => { if (map && playing < 0) requestAnimationFrame(unclutter); }).observe(view);

// ---- showing the map, and the arrival of what a level added ----------------------------------------------------------------------------------
function showMap(before = null, playedBefore = null) {
  if (!map) map = makeMap(); const rec = readRecord(), old = before || rec, oldList = playedBefore || played;
  app.classList.remove('asleep'); $('play').hidden = true; $('hold').replaceChildren(levelCorner.el); levelCorner.close(); controls(); showSigns(); discoveryGlass(DISCOVERIES, { show: !still }); setScene(map); Object.assign(map, { eye: [...EYE], at: [...AT], fov: FOV }); swayOn = true;
  for (const L of Object.values(layers)) L.dispose(); layers = {};
  setTime(timeOf(oldList)); for (const sg of signs) styleSign(sg, old.colour);
  for (const [name, make] of Object.entries(MAKERS)) { layers[name] = make(map, old); layers[name].show(1); } clearDark(districtLook({ time: lookNow, view: 'high' }).night);
  requestAnimationFrame(unclutter); ui({ step: W.title, say: florence(played), tray: [], over: '' }); showTitle(view, '', W.title);
  if (!before) { finishArrival(rec); return; }
  const changed = Object.keys(MAKERS).filter((name) => keyOf(old, name) !== keyOf(rec, name)), t0 = lookNow, t1 = timeOf(played);
  if (!changed.length && t0 === t1) { finishArrival(rec); return; }
  busy = true; window.game.arriving = true; const me = map;
  setTimeout(() => { if (map !== me || !busy) return; chime();
    for (const name of changed) { layers[name].dispose(); layers[name] = MAKERS[name](map, rec); layers[name].show(0); } clearDark(districtLook({ time: t0, view: 'high' }).night);
    const step = (k) => { for (const name of changed) layers[name].show(k); if (t0 !== t1) setTime(t0 + (t1 - t0) * ease(k)); };
    const held = () => new Promise((go) => { if (!window.game.hold) return go(); window.game.halfway = true; const w = () => { if (!window.game.hold || map !== me) { window.game.halfway = false; go(); } else setTimeout(w, 100); }; w(); });
    tw(1.3, (k) => step(k * 0.5)).then(held).then(() => tw(1.3, (k) => step(0.5 + k * 0.5))).then(() => finishArrival(rec));
  }, 800 / SPEED); }
function finishArrival(rec) { busy = false; for (const L of Object.values(layers)) L.show(1); setTime(timeOf(played)); for (const sg of signs) styleSign(sg, rec.colour); requestAnimationFrame(() => requestAnimationFrame(unclutter)); window.game.arriving = false; window.game.mapShown++; air(); if (window.game.afterThirty) goOnToEnding(); }

// the two quiet buttons at the top right of the map
// "AI Lab start page" goes four folders up, as City Streets does; on the AI Lab site that is where the start page is expected (not tried on the site)
// the third played review: the music can be switched on the map too, with the same words as the bar above a level and in the same white look as the
// two buttons above it (the choice is the same one the bar changes, so it carries into the levels and back)
// the click revision (7 Dec 2026): the three small controls of the map fold into one round button in the top left corner, and the "Town map" and music
// buttons of the bar above a level fold into one round button in the corner of the level; the words are the same as before
// the owner's revision (8 Dec 2026): no drop-down list. In a level the corner holds one round map button that goes back to the town map. On the map
// there is no corner button: "Start a new game", "AI Lab start page" and the music button sit at the top right of the map as small ordinary buttons,
// with the same words as before; the signs and the label of the first flight keep clear of them (unclutter and guardLabel). Music can be switched
// on the map only; the choice is shared with the levels as before.
const musicWords = () => (musicOn() ? 'Music on' : 'Music off');
view.insertAdjacentHTML('beforeend', '<div class="corner mapctl" id="corner"></div>');
// owner, 12 Dec 2026 (BACKLOG-4-6-SHARED-PLAN.md, section 3.3): "AI Lab start page" is on the world map now. The map's row at the top right is "Start a new game"
// and the music, and the round globe button at the top left goes up to the world map (it is hidden while a level plays: .app.asleep, game.css)
// "My discoveries" stands first while there is something to look at, and "Start a new game" shows once anything has been played (PART-2-PLAN.md, 9.1)
const foundBtn = btn(DISCOVERIES.words.myDiscoveries, 'small sun', () => showFound()), resetBtn = btn(W.reset, 'small sun', () => startAgain()), musicBtn = btn(musicWords(), 'small sun', () => { setMusic(!musicOn()); musicBtn.textContent = musicWords(); });
$('corner').append(foundBtn, resetBtn, musicBtn);
function controls() { musicBtn.textContent = musicWords(); foundBtn.style.display = hasDiscoveries({ id: 'sky', D: DISCOVERIES }) ? '' : 'none'; resetBtn.style.display = played.length ? '' : 'none'; }
const free = () => map && playing < 0 && !busy && !leaving && !still;
function showFound() { if (!free()) return; const all = m.everComplete(); if (all) quiet(true); myDiscoveries({ id: 'sky', rewards: REWARDS, D: DISCOVERIES, names: NAMES, onDone: () => { if (all) quiet(false); } }); }   // before the mission is finished it is the book alone, which has a cover of its own
async function startAgain() { if (!free()) return; quiet(true); if (!await askReplay({ id: 'sky', D: DISCOVERIES, keys: KEYS, onReplay: newGame })) quiet(false); }
const mapCorner = { close() {} };
const globe = cornerButton({ into: view, icon: 'world', says: W.world, label: W.world, buttonClass: 'btn', map: () => { location.href = '../../world/index.html?from=sky'; } });
globe.el.classList.add('map-globe');
const levelCorner = cornerButton({ into: $('hold'), buttonClass: 'btn', label: W.back, says: W.back, map: () => leave() });
// a new attempt (askReplay has cleared the game's own keys; the postcard, the badge and the stamp stay): the opening without the bus ride, which shows the briefing card
function newGame() { still = false; document.body.classList.remove('sr-still'); played = []; saveGame(); writeRecord(null); clearNewest(); open(0, 'journey=off', true); }

// ---- clicking in the picture: the signs, and the people under the pointer -------------------------------------------------------------------
const ray = new THREE.Raycaster(), v2 = new THREE.Vector2();
const aim = (e) => { const r = canvas.getBoundingClientRect(); v2.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(v2, cam); };
const personUnder = () => { let best = null, bd = Infinity; for (const f of folk) { const h = ray.intersectObject(f.box, false)[0]; if (h && h.distance < bd) { bd = h.distance; best = f; } } return best; };
canvas.addEventListener('pointermove', (e) => { if (!map || playing >= 0 || still) return; aim(e); const f = personUnder();
  for (const p of folk) { if (p === f && p.say.hide) placeSpeech(p); p.say.hide = p !== f; } });
// a person's speech sign stands above the head, below the feet or to one side, wherever it covers the least of the signs while staying inside the picture
// (above wins when nothing is covered); its tail always touches the person, so it never floats away from who is speaking
function placeSpeech(f) { const r = canvas.getBoundingClientRect(), el = f.say.el, [x, y, z] = f.head, w = (el.offsetWidth || 250) + 6, h = (el.offsetHeight || 70) + 14;
  const over = (p, q) => Math.max(0, Math.min(p[2], q[2]) - Math.max(p[0], q[0])) * Math.max(0, Math.min(p[3], q[3]) - Math.max(p[1], q[1]));
  const c = project(x, y, z, r), ways = [];
  for (const up of [22]) ways.push(['', 0, -up, (cx, cy) => [cx - w / 2, cy - h, cx + w / 2, cy]]);
  for (const down of [25]) ways.push(['under', 0, down, (cx, cy) => [cx - w / 2, cy, cx + w / 2, cy + h]]);
  for (const side of [28]) for (const dy of [0]) { ways.push(['right', side, dy, (cx, cy) => [cx, cy - h / 2, cx + w, cy + h / 2]]); ways.push(['left', -side, dy, (cx, cy) => [cx - w, cy - h / 2, cx, cy + h / 2]]); }
  let best = null, bc = Infinity;
  ways.forEach(([cls, dx, dy, box], k) => { const b = box(c[0] + dx, c[1] + dy); if (b[0] < r.left + 4 || b[2] > r.right - 4 || b[1] < r.top + 4 || b[3] > r.bottom - 4) return;
    const cost = signBoxes.reduce((n, q) => n + over(b, q), 0) + k; if (cost < bc) { bc = cost; best = [cls, dx, dy]; } });
  if (!best) best = ['', 0, -22];
  el.classList.remove('under', 'right', 'left'); if (best[0]) el.classList.add(best[0]); f.say.pos.set(x, y, z); el.style.marginLeft = `${best[1]}px`; el.style.marginTop = `${best[2]}px`; f.say.way = best[0] || 'above'; }
canvas.addEventListener('pointerleave', () => { for (const p of folk) p.say.hide = true; view.style.cursor = ''; });
const counts = { moveOn: 0, decisions: 0, longestWait: 0, firstAction: 0 };
function clickSign(i) { if (playing >= 0 || leaving || still) return; const sg = signs[i - 1];
  if (i !== PLAY && !isOpen(i) && !has(i)) { beep(300, 0.08); reasonP.hide = true; /* Florence says which job opens it (review repair c); the plate under the sign said the same and covered the sign beside it */ ui({ step: W.title, say: LEVELS[i].why, tray: [], over: '' }); return; }
  counts.decisions++; beep(660, 0.08); leaving = true; swayOn = false; reasonP.hide = true; const p = sg.root.position, mix = (a, b, k) => a.map((v, n) => v + (b[n] - v) * k);
  glide({ eye: mix(map.eye, [p.x, p.y, p.z], 0.45), at: [p.x, p.y - 4, p.z], fov: FOV }, 1).then(() => { leaving = false; if (i === PLAY) { playground(); return; } open(i, i === 6 ? 'seg=debrief' : ''); }); }   // the Rule Book opened again is the debrief and the questions only; it changes no stage of the ending
let leaving = false;

// ---- playing a level ------------------------------------------------------------------------------------------------------------------------
// The level's own page in a frame under a narrow bar (the opening of a new game fills the whole page). Its address carries "?next=Back to the town map", and
// speed, fx and plain (and journey for the opening) from this page's address. extra is a piece of the level's own address, for checking only
let playing = -1, frame = null, ended = -1, tidier = null, snap = null, snapList = null;
function open(i, extra = '', whole = false) { playing = i; ended = -1; snap = readRecord(); snapList = [...played];
  const q = new URLSearchParams(); q.set('next', W.next); for (const k of ['speed', 'fx', 'plain', 'fps']) if (QS.has(k)) q.set(k, QS.get(k)); if (i === 0 && QS.has('journey')) q.set('journey', QS.get('journey'));
  if (tidier) tidier.disconnect(); tidier = null;
  frame = document.createElement('iframe'); frame.title = SPOTS[i].name; const f = frame; f.addEventListener('load', () => { tidy(f); hearPress(f); });
  frame.src = `${page(i)}?${q}${extra ? `&${extra}` : ''}`; $('hold').replaceChildren(frame, levelCorner.el);
  $('play').classList.toggle('whole', whole); bar(); $('play').hidden = false; app.classList.add('asleep'); setScene(empty); if (i === 0) begun = false; fullness(); music(); }
// a level's last screen must not offer "Play again" inside the game: any button with exactly those words is put out of sight (the levels are not changed)
function tidy(f) { if (f !== frame) return; try { const d = f.contentDocument, hide = () => { for (const b of d.querySelectorAll('button')) if (b.textContent.trim() === 'Play again' && b.style.display !== 'none') b.style.display = 'none'; };
  tidier = new f.contentWindow.MutationObserver(hide); tidier.observe(d.documentElement, { childList: true, subtree: true, characterData: true }); hide(); } catch (e) { /* the level is left as it is */ } }
// the level shows its own chip, name and placeholder note, so the bar above it holds only the "Town map" button (director's answer 5), and the music button
// with the same words as Eco Town's and City Streets' (added with the music, 7 December 2026; SOUND-NOTES.md)
function bar() { levelCorner.close(); levelCorner.el.hidden = $('play').classList.contains('whole'); }
function levelEnded() { if (playing < 0 || playing === PLAY) return; if (ended !== playing) { ended = playing; if (!has(playing)) { played.push(playing); played.sort(); saveGame(); }
    if (playing === 5 && !m.isComplete()) m.complete(DISCOVERIES); } }   // the final challenge is over: this attempt is complete, and the postcard, the badge and perhaps the stamp are the child's
// back to the town map: the frame is taken away, and the map shows what the level added
function dropFrame() { playing = -1; if (tidier) tidier.disconnect(); tidier = null; frame = null; fullness(); }
// The Drone Playground opens in the same frame. from says what shows when the child leaves it: 'map' (its sign), 'choices' ("Continue Creating") or 'ending' (its own part of the ending).
// The round corner button leaves it for the map in every case. In the ending the map then has "Go on", and the ending goes on at the Mission Debrief
let playFrom = 'map';
function playground(from = 'map') { playFrom = from; open(PLAY); }
function leavePlay(toMap) { const from = playFrom; dropFrame();
  if (from === 'ending') { waiting = null; window.game.ending = false; window.game.afterThirty = true; quiet(true); showMap(); music(); return; }
  if (from === 'choices' && !toMap) { showChoices(); return; } if (!played.length) { showChoices(); return; } quiet(false); showMap(); music(); }
function leave() { if (playing === PLAY) { leavePlay(true); return; } if (playing < 0 || window.game.ending) return; const toEnding = ended === 5 && endingWaits('sky'); dropFrame(); if (toEnding) { window.game.afterThirty = true; quiet(true); } if (snap) { snap.__newest = { ...newest }; noteNewest(snap, readRecord()); } showMap(snap, snapList); music(); }
addEventListener('message', (e) => { if (!frame || e.source !== frame.contentWindow || !e.data || typeof e.data !== 'object') return;
  const what = e.data.skyRoutes; if (what === 'end') levelEnded(); else if (what === 'next') levelEnded(); else if (what === 'duck') duck();
  if (window.game.ending) { if (waiting && waiting.what === what) { const w = waiting; waiting = null; w.res(); } return; }
  if (what === 'left' && playing === PLAY) { leavePlay(false); return; }
  if (what === 'next' || what === 'asked') leave(); });

// ---- the ending, in the shared order (PART-2-PLAN.md section 7). It goes on from the part that was reached -----------
let waiting = null; const until = (what) => new Promise((res) => { waiting = { what, res }; });
// the night map after Thirty in the Sky: Florence says one sentence, and "Go on" is the only thing to press
function goOnToEnding() { window.game.afterThirty = false; ui({ step: W.title, say: [W.say.H], tray: [btn(W.goOn, 'sun big', () => { counts.moveOn++; runEnding(); })], over: '' }); }
const bareMap = () => { if (playing >= 0) dropFrame(); quiet(true); showMap(); ui({ step: W.title, say: [], tray: [], over: '' }); music(); };
async function runEnding() { if (window.game.ending) return; window.game.ending = true; fullness();
  await closing({ id: 'sky', D: DISCOVERIES, steps: {
    creative: () => { const p = until('left'); playground('ending'); return p; },
    debrief: () => { const p = until('debriefed'); if (playing === PLAY) dropFrame(); open(6, 'seg=debrief', true); return p; },
    questions: () => { const p = until('asked'); if (playing !== 6) open(6, 'seg=debrief&at=q1', true); return p; },
    reveal: () => new Promise((onDone) => { bareMap(); breath({ sec: 0.5 }); reveal({ ...REWARDS, stamped: m.stamped(), onDone }); }),
    farewell: () => { const p = until('next'); open(6, 'seg=farewell', true); return p; } } });
  window.game.ending = false; showChoices(); }
// the three choices over the map
function showChoices() { bareMap(); const c = finishedChoices({ id: 'sky', D: DISCOVERIES, keys: KEYS, rewards: REWARDS, names: NAMES, onReplay: newGame,
    onCreate: () => { window.game.choices = null; playground('choices'); },
    onMap: () => { window.game.choices = null; if (!played.length) { newGame(); return; } quiet(false); ui({ step: W.title, say: florence(played), tray: [], over: '' }); } });
  window.game.choices = c; }
// an empty scene that costs nothing to draw, behind a level while it is played
const empty = (() => { const s = newScene(10, {}); Object.assign(s, { eye: [0, 3, 10], at: [0, 3, 0], fov: 40, still: true }); return s; })();

// ---- music (DIRECTION.md section 9, game/BRIEF.md "Music", SOUND-NOTES.md) ------------------------------------------------------------------------
// The owner has not chosen music for Sky Routes, so it reuses two of the four pieces the owner chose for Eco Town, through the same player as Eco Town
// and City Streets (../../game/music.js). A lighter piece, Flowerbed Fields, on the map and in levels 0 to 3 and 6; the calmest, Summer Sunday, quieter,
// in levels 4 and 5. Both are quieter than in Eco Town (0.22), as in City Streets (0.16), and the night (the map after Thirty in the Sky, and Your Rule
// Book) is quieter still. One piece plays at a time; a change of piece fades the old one out as the new one fades in. The music begins with the child's
// first press, here or inside a level, pauses while the page is hidden, dips to six tenths for 2 seconds when Florence warns of something in a level,
// and the "Music on / Music off" button in the bar above a level turns it off (the choice is shared with Eco Town, City Streets and the start page).
// To change a piece, change its name here.
export const MUSIC = {
  map: { piece: 'flowerbed-fields', vol: 0.16 }, mapNight: { piece: 'flowerbed-fields', vol: 0.12 },
  levels: [{ piece: 'flowerbed-fields', vol: 0.16 }, { piece: 'flowerbed-fields', vol: 0.16 }, { piece: 'flowerbed-fields', vol: 0.16 }, { piece: 'flowerbed-fields', vol: 0.16 },
    { piece: 'summer-sunday', vol: 0.12 }, { piece: 'summer-sunday', vol: 0.12 }, { piece: 'flowerbed-fields', vol: 0.12 },
    { piece: 'flowerbed-fields', vol: 0.16 }],   // the last is the Drone Playground: the map's piece, as loud as on the map
};
let heard = false, duckTimer = 0;
// Music through the hour (docs/redesign/engagement/BUILD-PLAN.md, 2.19, MU-a and MU-d): it begins as if from a little way off, opens out at the child's first press in the opening, and is fuller
// from two and from four finished levels on; the ending is always at its fullest. This is called when a level opens and when it closes, and never while one is played (it would clear the level's own mood)
setSpeed(SPEED);
function fullness() { const n = played.filter((i) => i > 0).length; stage(window.game.ending || n >= 4 || (n === 0 && playing !== 0 && m.everComplete()) ? 3 : !begun && !n && (playing === 0 || !played.length) ? 0 : n >= 2 ? 2 : 1); }
const begins = () => { if (playing !== 0 || begun) return; begun = true; fullness(); };
const tune = () => (playing >= 0 ? MUSIC.levels[playing] : timeOf(played) >= 19 ? MUSIC.mapNight : MUSIC.map);
function music() { if (!heard) return; clearTimeout(duckTimer); const m = tune(); playPiece(m.piece, m.vol); air(); }
// Florence warns in a level: the music dips to six tenths and comes back after 2 seconds (LOOK-AND-FEEL-UPGRADE.md B5 5)
function duck() { if (!heard) return; const m = tune(); playPiece(m.piece, m.vol * 0.6); clearTimeout(duckTimer); duckTimer = setTimeout(music, 2000); }
// the open air of the town under the map, for the map's time of day; a level has its own, so it fades out while a level is played
function air() { if (!heard) return; try { if (playing >= 0 || !map) ambience(lookNow, false); else ambience(lookNow); } catch (e) { /* no sound */ } }
const first = () => { if (heard) return; heard = true; pressedInFrame(); music(); };
addEventListener('pointerdown', first, true); addEventListener('keydown', first, true);
function hearPress(f) { try { f.contentWindow.addEventListener('pointerdown', begins, true); f.contentWindow.addEventListener('keydown', begins, true); f.contentWindow.addEventListener('pointerdown', first, true); f.contentWindow.addEventListener('keydown', first, true); } catch (e) { /* the music starts on the next press on the map */ } }
document.addEventListener('visibilitychange', () => hush(document.hidden));

// ---- the beginning -------------------------------------------------------------------------------------------------------------------------
// ?step= and ?map= start from a known state: the attempt and the ledger are cleared too, and what the child keeps (the rewards) is never touched
const fromNothing = () => { try { localStorage.removeItem('skyroutes.attempt.v1'); localStorage.removeItem(DISCOVERIES.key); } catch (e) { /* no memory */ } };
const jump = QS.has('step') ? Math.floor(+QS.get('step')) : NaN, mapAt = QS.has('map') ? Math.floor(+QS.get('map')) : NaN;
window.game = { LEVELS, READY, counts, ending: false, afterThirty: false, choices: null, title: null, mission: m, get still() { return still; }, padsShown: () => padsOf(readRecord()), newest: () => ({ ...newest }), mapShown: 0, arriving: false, hold: false, halfway: false, raised: [], record: () => { try { return localStorage.getItem(RECORD); } catch (e) { return 'cannot be read'; } },
  get played() { return [...played]; }, get playing() { return playing; }, get ended() { return ended; }, get frame() { return frame; }, get busy() { return busy || leaving; },
  // where things are on the page, for the script that plays the game through
  signSpot: (i) => { const q = signs[i - 1].strip.el.getBoundingClientRect(); return [q.left + q.width / 2, q.top + q.height / 2]; },
  personSpot: (name) => { const f = folk.find((p) => p.name === name), r = canvas.getBoundingClientRect(); return project(f.head[0], f.head[1] - 1.5, f.head[2], r); },
  open, leave, showMap, playground, PLAY,
  // for checking only: whether the music has begun, whether it is on, and what is playing
  music: () => ({ heard, on: musicOn(), now: musicNow(), want: tune(), loudness: loudness(), state: musicState() }) };
if (jump >= 0 && jump < N) { fromNothing(); played = Array.from({ length: jump }, (_, k) => k); saveGame(); writeRecord(readyBefore(jump)); clearNewest(); setScene(empty); open(jump, QS.get('part') || '', jump === 0); }
else if (mapAt >= 0 && mapAt < N) { fromNothing(); played = Array.from({ length: mapAt + 1 }, (_, k) => k); saveGame(); writeRecord(readyBefore(mapAt + 1)); clearNewest(); if (mapAt === 5) { m.complete(DISCOVERIES); window.game.afterThirty = true; quiet(true); } fullness(); showMap(); }
else { fullness(); begin(); }
// what the page does when it opens (PART-2-PLAN.md, section 9.4)
async function begin() { const list = readGame(), want = QS.get('open'); if (!list || !list.includes(0)) { if (!list) { writeRecord(null); clearNewest(); } played = []; saveGame(); }
  if (played.includes(5) && !m.isComplete() && (!m.everComplete() || !m.rewards())) m.complete(DISCOVERIES);   // a record from before the postcard and the badge is brought forward, and its ending then waits as any other child's, even when the old closing was played too
  const ever = m.everComplete(), waits = endingWaits('sky'), fresh = m.isComplete() || (!played.length && !m.briefed());
  if (want === 'replay' && ever) { bareMap(); if (!await askReplay({ id: 'sky', D: DISCOVERIES, keys: KEYS, onReplay: newGame })) { if (!played.length) showChoices(); else { quiet(false); ui({ step: W.title, say: florence(played), tray: [], over: '' }); } } return; }
  if (waits) { bareMap(); runEnding(); return; }
  if (ever && want === 'create') { bareMap(); playground('choices'); return; }   // "Continue Creating" in the Explorer Passport
  if (ever && fresh) { showChoices(); return; }
  if (played.length) { showMap(); return; }
  // nothing played yet: the town at 9:00 behind the offer of the introduction and the title. A later attempt begins on the Depot roof, without the bus ride
  bareMap(); await offerStartHere({ name: W.title, then: location.href }); window.game.title = titleBeat({ name: W.title, onStart: () => { quiet(false); open(0, m.attempt() === 1 ? '' : 'journey=off', true); } }); }
start();

// ---- what can be pressed (the click revision, CLICKABLE-AND-CLUTTER.md, 7 December 2026) ----------------------------------------------------------
// the open signs are the next press; a played sign can be played again, so it has the effects too but quieter; a locked sign is plain words (game.css)
skyPress({ press: '.plate.sign.open, .plate.sign.played, .plate.sign.made', next: '.plate.sign.open, #tray .btn.sun, .world-start', kitNext: false, off: (el) => el.classList.contains('sign') && (leaving || still || playing >= 0) });
