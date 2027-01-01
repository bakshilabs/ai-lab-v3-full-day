// Rescue Crew, the whole game (DIRECTION.md sections 6 to 10, BUILDER-RULES.md section 12, docs/redesign/GAMES-7-12-UPDATE.md). Its home is the valley
// map: the snowy valley itself, seen from the shared valley's own camera 'valley' (a high corner above the sea, looking north-west), at the hour of how
// far the child has got, with a tall marker post and a signboard at each level's own place and the marks of the child's work in the valley. The child
// clicks a yellow signboard to play a level, comes back to the valley map when it ends, and the camera glides to that level's place while its mark
// appears. Every level is opened from its own folder in a frame that fills the page, as it is. Where the direction is silent this page follows
// Festival Frenzy's and Power City's joined games, and every such choice is written in ../QUESTIONS.md. No score, money, stars or timer.
//
// What is remembered: the levels write the record rescuecrew.v1 (../valley/record.js). This page keeps the list of finished steps, rescuecrew.game.v1,
// as a plain list that holds each finished level twice, by its number (0 to 6, which ../../world/state.js reads: finished when 6 is in it) and by its
// name. The discoveries are kept by ../../discovery/ under rescuecrew.discovery.v1.
// A new game (no step finished) opens the opening at its title screen, which leads through the world map and the ride; a game part-way through opens
// on the valley map. Crisis Command is the final challenge: when it ends the attempt is complete, and the ending follows in the order that every mission
// shares (../../explorer/closing.js; PART-2-PLAN.md section 7): the Mission Debrief, the three questions, the postcard and the badge over the valley map at
// 18:00, and the farewell, whose last press goes to the world map screen. An ending that was left goes on from the part that was reached.
//   ?step=N     opens level N inside the game with the ready-made record of the levels before it (for checking)
//   ?map=N      shows the valley map as when levels 0 to N are done, with the ready-made record (add &keep to keep the device's record)
//   ?closing=1  the leader's link: opens the closing from the valley map, whatever has been played
//   ?stay       the closing's last press stays on the valley map instead of going to the world map (for checking)
import { playerReady } from '../../explorer/player.js';
import { mission } from '../../explorer/record.js';
import { closing, endingWaits } from '../../explorer/closing.js';
import { reveal, myDiscoveries, hasDiscoveries } from '../../explorer/reveal.js';
import { askReplay, finishedChoices } from '../../explorer/finished.js';
import { offerStartHere } from '../../explorer/start-here.js';
import { DISCOVERIES, REWARDS, KEYS as CLEAR_KEYS, NAMES } from './rewards-data.js';
import { $, btn, ui, setPlace } from '../../level-kit/shell.js';
import { THREE, setScene, start, QS, cam, view, canvas, tw, ease, project, fit, newScene } from '../../level-kit/stage.js';
import { chime } from '../../level-kit/sound.js';
import { playPiece, stop as stopMusic, isOn as musicOn, setOn as setMusic, hush, playing as musicNow, stage, dip, state as musicState } from '../../game/music.js';
import { watchPressable, cornerButton } from '../../pressable/pressable.js';
import { buildValley } from '../valley/valley.js';
import { alive } from '../valley/alive.js';
import { SOUND } from '../valley/valley-sound.js';
import { PLACES, ROADS, COLOURS, STATION, heightAt, WATER } from '../valley/layout.js';
import { flag as smallFlag } from '../valley/machines.js';
import * as record from '../valley/record.js';

await playerReady;   // which child is playing in this browser is settled before any record is read
const mine = mission('resc');

// ---- music (DIRECTION.md section 10) ----------------------------------------------------------------------------------------------------------
// The owner has not chosen music for Rescue Crew, and the summer pieces do not suit snow well. Until the owner chooses, the game plays the four pieces
// the owner chose for Eco Town, through the same player as the other games (../../game/music.js), where the direction places them.
export const MUSIC = {
  home: { piece: 'flowerbed-fields', vol: 0.14 },
  levels: [{ piece: 'flowerbed-fields', vol: 0.14 }, { piece: 'summer-sunday', vol: 0.09 }, { piece: 'summer-park', vol: 0.12 }, { piece: 'summer-park', vol: 0.12 },
    { piece: 'summer-sunday', vol: 0.09 }, { piece: 'eight-bit-medium', vol: 0.07 }, { piece: 'flowerbed-fields', vol: 0.14 }],
};

// ---- the levels ------------------------------------------------------------------------------------------------------------------------------
// id: the level's folder; key: its name in the list of finished steps; name: the name the level gives itself (DIRECTION.md section 13)
export const LEVELS = [
  { id: '0-the-big-snow', key: 'opening', name: 'The Big Snow' },
  { id: '1-triage-desk', key: 'triage', name: 'Triage Desk' },
  { id: '2-search-drone', key: 'search', name: 'Search Drone' },
  { id: '3-resource-board', key: 'board', name: 'Resource Board' },
  { id: '4-override-room', key: 'override', name: 'Override Room' },
  { id: '5-crisis-command', key: 'command', name: 'Crisis Command' },
  { id: '6-lanterns-on-the-hill', key: 'closing', name: 'Lanterns on the Hill' },
];
// the creative play (PART-2-PLAN.md section 8): it has a signboard on the map once a mission has been finished, but it is no level: it is not in LEVELS, it is
// never the next press, and it changes nothing in the list of finished steps. SPOTS is the levels and it, for the signboards
const N = LEVELS.length, PLAY = N, SPOTS = [...LEVELS, { id: '7-command-centre', name: 'My Rescue Command Centre' }];
const KEYS = LEVELS.map((L) => L.key), page = (i) => `../levels/${SPOTS[i].id}/index.html`, byPart = (part) => SPOTS.findIndex((L) => L.id === part);
// the time on the valley map follows the levels done (DIRECTION.md section 7): the hour of the next level, and night after the closing
const HOUR_AFTER = [7.5, 10, 12, 14.5, 15.6, 18, 20.5];
const hourOf = (list) => { const top = list.length ? Math.max(...list) : -1; return top < 0 ? 6.5 : HOUR_AFTER[top]; };
const WORLD = '../../world/index.html?from=resc';

// the words: the direction's own names for the buttons ("Start a new game", section 7), the writer's W1 and W2, and sentences and button names that the
// other joined games use, borrowed until the writer gives this game its own (all listed in NEW-WORDS.md)
const W = {
  title: 'Rescue Crew', world: 'World map', valley: 'Valley map',                       // W1
  reset: 'Start a new game',
  musicOn: 'Music on', musicOff: 'Music off',
  locked: (first) => `${first} comes first, so this signboard is not open yet.`,
  next: (lv) => `Next is ${lv}. Click its signboard.`,
  all: 'Rescue Crew is finished. You can play any part again, and what you change will change the valley.',
  goOn: 'Go on', toWorld: 'Go to the world map',                                          // W2
};

// ---- what is remembered ------------------------------------------------------------------------------------------------------------------------
const GAME_KEY = record.GAME_KEY;
const isObj = (o) => o && typeof o === 'object' && !Array.isArray(o);
const readDone = () => { try { const v = JSON.parse(localStorage.getItem(GAME_KEY) || 'null'); const d = Array.isArray(v) ? v : isObj(v) && Array.isArray(v.done) ? v.done : [];
  const out = new Set(); for (const x of d) { if (Number.isInteger(x) && x >= 0 && x < N) out.add(x); else if (typeof x === 'string' && KEYS.includes(x)) out.add(KEYS.indexOf(x)); }
  return [...out].sort((a, b) => a - b); } catch (e) { return []; } };
const writeDone = (d) => { try { if (!d) { localStorage.removeItem(GAME_KEY); return; } const list = []; for (const i of d) list.push(KEYS[i], i); localStorage.setItem(GAME_KEY, JSON.stringify(list)); } catch (e) { /* the levels still play */ } };
let played = readDone();
const has = (i, list = played) => list.includes(i);
let openAll = false;   // the three choices were left for a map on which nothing of the new attempt has been played: every signboard is open
const isOpen = (i, list = played) => { if (openAll || i === PLAY) return true; for (let k = 0; k < i; k++) if (!list.includes(k)) return false; return true; };
const firstOpen = (list = played) => { for (let k = 0; k < N; k++) if (!list.includes(k)) return k; return -1; };
const field = (f) => (record.has(f) ? record.get(f) : null);

// ---- what Florence says on the valley map, made from the same record as the picture ----------------------------------------------------------------
function florence(list) { const nx = firstOpen(list); return nx < 0 ? W.all : W.next(LEVELS[nx].name); }
const whyLocked = (i, list) => { for (let k = 0; k < i; k++) if (!list.includes(k)) return W.locked(LEVELS[k].name); return ''; };

let home = null, busy = false, guardUntil = 0, sayTimer = 0;
let playing = -1, frame = null, ended = -1, watcher = 0;

// ---- the page ------------------------------------------------------------------------------------------------------------------------------
setPlace({ number: 11, town: W.title, level: '', label: '' });
document.body.insertAdjacentHTML('beforeend', '<div class="play ui" id="play" hidden><div id="hold"></div></div>');
$('view').insertAdjacentHTML('beforeend', `<div id="names"></div><div id="signs"></div>`);
const app = document.querySelector('.app');
const musicBtn = btn(musicOn() ? W.musicOn : W.musicOff, 'quiet', () => { setMusic(!musicOn()); musicBtn.textContent = musicOn() ? W.musicOn : W.musicOff; music(); });
const homeButtons = document.createElement('div'); homeButtons.className = 'corner'; homeButtons.id = 'corner';
const foundBtn = btn(DISCOVERIES.words.myDiscoveries, 'quiet', () => showFound());   // PART-2-PLAN.md section 9.1
const resetBtn = btn(W.reset, 'quiet', () => startAgain());
homeButtons.append(foundBtn, resetBtn, musicBtn);
$('view').append(homeButtons);
// "My discoveries" shows once there is something in it; "Start a new game" shows only when there is something to start again
const showReset = () => { foundBtn.hidden = !hasDiscoveries({ id: 'resc', D: DISCOVERIES }); let any = false; try { any = !!localStorage.getItem(record.KEY); } catch (e) { /* nothing kept */ } resetBtn.hidden = !played.length && !any; };
// the round globe button at the top left of the valley map goes to the world map screen; over a level the round map button goes back to the valley map
cornerButton({ into: $('view'), icon: 'world', says: W.world, label: W.world, buttonClass: 'btn sun', map: () => { if (busy || performance.now() < guardUntil) return; location.href = WORLD; } });
cornerButton({ into: $('play'), buttonClass: 'btn sun', label: W.valley, says: W.valley, map: () => leave() });
// what can be pressed on the valley map: the small buttons and the signboards that can be played; the signboard of the
// first level that is not finished is the one next press (BUILDER-RULES.md section 12 item 3)
watchPressable({ press: '#corner .btn, #signs .rc-sign, #tray .btn', next: '#signs .rc-sign.is-next, #tray .btn.sun', off: (el) => busy && (!!el.closest('#corner') || !!el.closest('#signs')) });

// ---- the valley map scene: built once, and dressed again from the record each time it is shown ---------------------------------------------------------
const CREAM = '#efe6d4';
let S = null;
function buildHome() {
  if (S) return S;
  const s = newScene(90, { haze: 0 });
  const V = buildValley(s, { hour: 9, colour: CREAM, people: true, haze: 0.45 });
  const C0 = V.cameras.valley; V.setCentre([(C0.eye[0] + C0.at[0]) / 2 - 20, (C0.eye[2] + C0.at[2]) / 2 - 20], 90);
  // the valley map's camera stands NEAR times nearer than the postcards' valley camera, in the same direction, so that the plot fills the picture (PROUD-PLAN item 18)
  const C = { ...C0, eye: C0.eye.map((v, k) => C0.at[k] + (v - C0.at[k]) / NEAR) };
  Object.assign(s, { eye: [...C.eye], at: [...C.at], fov: C.fov, still: true, minAspect: 1.7 });
  const life = alive(s, V, { footprints: true });
  const marks = new THREE.Group(); V.root.add(marks);
  S = { s, V, C, life, marks, groups: {}, signs: buildSigns(s, V, life), moving: [] };
  s.tick = (t, dt) => { V.tick(t, dt, cam.position); for (const m of S.moving) if (m.tick) m.tick(t, dt); for (const sg of S.signs) sg.tick(t, dt); fitSigns(); placeOverlay(); };
  return S; }

// ---- the signboards (DIRECTION.md section 7): a tall wooden post with a board at each level's own place ----------------------------------------------
// Where each level's post stands. At the valley map's distance the station is only about 70 pixels wide, so posts that stood exactly at the Call Room,
// the Map Room, the tower and the yard would hide one another's names. Each post therefore stands at a point of the snow chosen on the screen, on
// the side of the station where its level is played (QUESTIONS.md): the tower's level above the station, the Map Room's to its upper left, the Call
// Room's to its lower left, the yard's in front of it, the opening's to its upper right, Beacon Cross to the right and Larch Wood to the left.
// base: the foot of the post as a share of the picture's width and height; h: the height of the post
const SIGN_AT = [
  { base: [0.62, 0.40], h: 6 },     // 0 The Big Snow
  { base: [0.43, 0.56], h: 4.5 },   // 1 Triage Desk
  { base: [0.33, 0.50], h: 5 },     // 2 Search Drone
  { base: [0.42, 0.37], h: 6 },     // 3 Resource Board
  { base: [0.63, 0.56], h: 4.5 },   // 4 Override Room
  { base: [0.52, 0.27], h: 5.5 },   // 5 Crisis Command (round 4: lower, so that its larger board and its turning outline stay inside the picture)
  { base: [0.53, 0.63], h: 4 },     // 6 Lanterns on the Hill
  { base: [0.76, 0.44], h: 5 },     // My Rescue Command Centre, only when a mission has been finished
];
// the point of the snow under a place on the picture (the valley map's camera must be on the stage)
const ground = new THREE.Raycaster(), NEAR = 1.5, BOARD = 1.0;   // the boards keep their size in the valley: seen 1.5 times nearer, they are 1.5 times larger on the picture (PROUD-PLAN item 18)
// the shares in SIGN_AT were chosen on the picture of the postcards' valley camera; they are read through that camera, so each post keeps its own place on the snow
const farCam = new THREE.PerspectiveCamera();
function snowAt(V, fx, fy) { const C0 = V.cameras.valley; farCam.fov = C0.fov; farCam.aspect = cam.aspect; farCam.near = cam.near; farCam.far = cam.far; farCam.position.set(...C0.eye); farCam.lookAt(...C0.at); farCam.updateProjectionMatrix(); farCam.updateMatrixWorld();
  ground.setFromCamera(new THREE.Vector2(fx * 2 - 1, -(fy * 2 - 1)), farCam); const h = ground.intersectObject(V.root.children[0], false)[0]; return h ? h.point : null; }
function placeSigns() { if (!S || S.placed) return; S.placed = true; const { V } = S;
  S.signs.forEach((sg, i) => { const p = snowAt(V, ...SIGN_AT[i].base); if (!p) return; sg.g.position.set(p.x, heightAt(p.x, p.z), p.z);
    sg.g.rotation.y = Math.atan2(V.cameras.valley.eye[0] - p.x, V.cameras.valley.eye[2] - p.z);
    // round 4: each board is made large enough for its name painted on it to be read: every board stands the same height on the map's picture
    // (SIGN_H of the picture's height), whatever its distance from the map's camera, and its foot stays on the top of its post
    const C = S.C, d = Math.hypot(C.eye[0] - p.x, C.eye[1] - (p.y + SIGN_AT[i].h), C.eye[2] - p.z), k = SIGN_H * 2 * d * Math.tan(C.fov * Math.PI / 360) / sg.BH;
    sg.kMap = k; sizeSign(sg, k); }); }
// a board's size, with its foot kept on the top of its post
function sizeSign(sg, k) { sg.board.scale.setScalar(k); sg.board.position.y = SIGN_AT[sg.i].h + sg.BH * k / 2 - 0.3; }
// while the camera glides nearer a place, each board keeps the height it has on the map's picture and never grows larger, so that a board close
// to the camera does not hide the mark the glide has come to show (round 4)
function fitSigns() { if (!S || !S.placed || !S.s.eye) return; const e = S.s.eye, t = 2 * Math.tan((S.s.fov || S.C.fov) * Math.PI / 360);
  for (const sg of S.signs) { if (!sg.kMap) continue; const p = sg.g.position, d = Math.hypot(e[0] - p.x, e[1] - (p.y + SIGN_AT[sg.i].h), e[2] - p.z), k = Math.min(sg.kMap, SIGN_H * t * d / sg.BH);
    if (Math.abs(k - sg.board.scale.x) > 1e-4) sizeSign(sg, k); } }
// round 4 (the owner's rule that a yellow board must say what it is): the level's name is painted on its board in dark ink, so that it can be read on the
// map and during the glides; the words wrap onto a second line and are never shortened; every board uses the same size of letters
const SIGN_H = 0.105, inkTex = new Map();
function nameSize(x, names, W, lines) { for (let f = 120; f > 20; f -= 2) { x.font = `800 ${f}px Bricolage, Inter, system-ui, sans-serif`; if (names.every((n) => wrapName(x, n, W).length <= lines)) return f; } return 20; }
function wrapName(x, name, W) { const out = []; let line = ''; for (const w of name.split(' ')) { const t = line ? `${line} ${w}` : w; if (!line || x.measureText(t).width <= W) line = t; else { out.push(line); line = w; } } out.push(line); if (out.some((l) => x.measureText(l).width > W)) out.push('', '', ''); return out; }
function paintNames() { const names = LEVELS.map((L) => L.name), cv0 = document.createElement('canvas').getContext('2d'), CW = 640, CH = 320, PAD = 40, size = nameSize(cv0, names, CW - 2 * PAD, 2);
  LEVELS.forEach((L, i) => { let t = inkTex.get(i); if (!t) { const cv = document.createElement('canvas'); cv.width = CW; cv.height = CH; t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; inkTex.set(i, t); }
    const x = t.image.getContext('2d'); x.clearRect(0, 0, CW, CH); x.font = `800 ${size}px Bricolage, Inter, system-ui, sans-serif`; x.fillStyle = '#1d2233'; x.textAlign = 'center'; x.textBaseline = 'middle';
    const lines = wrapName(x, L.name, CW - 2 * PAD), lh = size * 1.06, top = (CH - 40) / 2 - (lines.length - 1) * lh / 2;   // the band of the crew's colour takes the lowest 40 pixels
    lines.forEach((l, j) => x.fillText(l, CW / 2, top + j * lh)); t.needsUpdate = true; });
  // the Command Centre's longer name stands on three lines, in letters that fit the board without the band of colour
  { let t = inkTex.get(PLAY); if (!t) { const cv = document.createElement('canvas'); cv.width = CW; cv.height = CH; t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; inkTex.set(PLAY, t); }
    const x = t.image.getContext('2d'), f = Math.min(88, nameSize(cv0, [SPOTS[PLAY].name], CW - 2 * PAD, 3)); x.clearRect(0, 0, CW, CH); x.font = `800 ${f}px Bricolage, Inter, system-ui, sans-serif`; x.fillStyle = '#1d2233'; x.textAlign = 'center'; x.textBaseline = 'middle'; const lines = wrapName(x, SPOTS[PLAY].name, CW - 2 * PAD); lines.forEach((l, j) => x.fillText(l, CW / 2, CH / 2 + 4 + (j - (lines.length - 1) / 2) * f * 1.04)); t.needsUpdate = true; }
  return inkTex; }
try { document.fonts.load('800 60px Bricolage').then(() => { paintNames(); }).catch(() => {}); } catch (e) { /* the fallback letters are used */ }
const wood = new THREE.MeshLambertMaterial({ color: '#8a6a48' }), snowM = new THREE.MeshLambertMaterial({ color: '#f4f7fb' });
function buildSigns(s, V, life) {
  return SPOTS.map((L, i) => {
    // placed on the snow by placeSigns() when the valley map is first shown; the board faces the map's camera, turned only about the upright
    const g = new THREE.Group(), h = SIGN_AT[i].h; V.root.add(g);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.32, h, 8), wood); post.position.y = h / 2; post.castShadow = true; g.add(post);
    const BW = 7.6 * BOARD, BH = 3.8 * BOARD, board = new THREE.Group(); board.position.y = h + BH / 2 - 0.3; g.add(board);
    // the yellow face is drawn without shading, so that it reads as yellow at dawn and at night alike; a board not open yet is shaded wood
    const yellowM = new THREE.MeshBasicMaterial({ color: '#ffd23f' }), woodFaceM = new THREE.MeshBasicMaterial({ color: '#a88a66' });   // round 4: unshaded like the yellow, so that the name painted on it can be read at dusk
    const face = new THREE.Mesh(new THREE.BoxGeometry(BW, BH, 0.34), yellowM); face.castShadow = true; board.add(face);
    const rim = new THREE.Mesh(new THREE.BoxGeometry(BW + 0.36, BH + 0.36, 0.2), new THREE.MeshLambertMaterial({ color: '#2a2218' })); rim.position.z = -0.12; board.add(rim);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(BW + 0.5, 0.36, 0.7), snowM); cap.position.y = BH / 2 + 0.3; board.add(cap);
    // a band in the crew's colour along the foot of a finished level's board
    const bandM = new THREE.MeshLambertMaterial({ color: COLOURS.teal }); const band = new THREE.Mesh(new THREE.BoxGeometry(BW, 0.5, 0.38), bandM); band.position.y = -BH / 2 + 0.25; board.add(band);
    // the name in dark ink, just in front of the face (round 4)
    const ink = new THREE.Mesh(new THREE.PlaneGeometry(BW, BH), new THREE.MeshBasicMaterial({ map: (inkTex.get(i) || paintNames().get(i)), transparent: true, depthWrite: false, toneMapped: false })); ink.position.z = 0.2; board.add(ink);
    let state = 'locked', shake = 0;
    const sign = { i, g, board, face, cap, band, BW, BH,
      set(st2, colour) { state = st2; const lockedNow = st2 === 'locked'; face.material = lockedNow ? woodFaceM : yellowM;
        cap.visible = lockedNow; band.visible = st2 === 'played'; if (colour) bandM.color.set(colour); },
      get state() { return state; },
      shakeSnow() { shake = 1; },
      // the four corners of the board's face on the page
      corners() { const out = []; board.updateMatrixWorld(true); for (const [cx, cy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const v = new THREE.Vector3(cx * BW / 2, cy * BH / 2, 0.2).applyMatrix4(board.matrixWorld); out.push(v); } return out; },
      top() { board.updateMatrixWorld(true); return new THREE.Vector3(0, BH / 2 + 0.6, 0).applyMatrix4(board.matrixWorld); },
      tick(t, dt) { if (shake > 0) { shake = Math.max(0, shake - dt * 1.6); board.rotation.z = Math.sin(t * 30) * 0.06 * shake; } else board.rotation.z = 0; } };
    // a signboard that is not open yet is a toy: it shakes its snow off, the soft note plays and Florence says what has to be done first
    life.add(board, 'thing', (ev) => { if (ev !== 'click' || state !== 'locked' || busy || playing >= 0) return; sign.shakeSnow(); try { SOUND.flump(); } catch (e) { /* no sound */ } say(whyLocked(i, played), 3500); });
    return sign; }); }

// the names over the signboards and the places to press, placed on the page every picture
function placeOverlay() { if (!home) return; const r = canvas.getBoundingClientRect(), vr = view.getBoundingClientRect();
  SPOTS.forEach((L, i) => { const sg = S.signs[i], nm = home.names[i], hs = home.hits[i];
    const c = sg.corners().map((v) => project(v.x, v.y, v.z, r)); const xs = c.map((p) => p[0]), ys = c.map((p) => p[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    const inside = cx > vr.left + 10 && cx < vr.right - 10 && cy > vr.top + 10 && cy < vr.bottom - 10;
    if (nm) { nm.hidden = !inside; nm.style.left = `${Math.round(cx - vr.left)}px`; nm.style.top = `${Math.round(y0 - vr.top - 19)}px`; /* 6 pixels above its board's turning outline, which is drawn 13 pixels past the board (4 for the place to press, 9 for the outline), so that no name lies across it (PROUD-PLAN item 18) */ }
    if (hs) { hs.hidden = !inside || sg.state === 'locked' || !sg.g.visible; const w = Math.max(64, x1 - x0 + 8), h = Math.max(48, y1 - y0 + 8);
      hs.style.left = `${Math.round(cx - vr.left)}px`; hs.style.top = `${Math.round(cy - vr.top)}px`; hs.style.width = `${Math.round(w)}px`; hs.style.height = `${Math.round(h)}px`; } }); }

// ---- the marks of the child's work (DIRECTION.md section 5), each level's own group, made from the record ----------------------------------------------
const PLACE_OF = { pine: PLACES.pineRow, bridge: PLACES.bridgeHill, brook: PLACES.brookHouse, pavilion: PLACES.pavilion, farm: PLACES.farm, school: PLACES.schoolHall };
const ribbon = (parent, pts, w, colour, lift = 0.09) => { // a flat strip on the snow along a line of [x, z] points
  const pos = [], idx = []; const add = (x, z, k) => { pos.push(x, heightAt(x, z) + lift, z); return k; };
  let k = 0; const step = 1.2;
  for (let s2 = 0; s2 < pts.length - 1; s2++) { const [ax, az] = pts[s2], [bx, bz] = pts[s2 + 1], len = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.ceil(len / step)), nx = -(bz - az) / len, nz = (bx - ax) / len;
    for (let j = 0; j <= n; j++) { if (s2 > 0 && j === 0) continue; const f = j / n, x = ax + (bx - ax) * f, z = az + (bz - az) * f; add(x + nx * w / 2, z + nz * w / 2); add(x - nx * w / 2, z - nz * w / 2); if (k > 0) idx.push(k * 2 - 2, k * 2 - 1, k * 2, k * 2 - 1, k * 2 + 1, k * 2); k++; } }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(idx); geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ color: colour, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2 })); m.receiveShadow = true; parent.add(m); return m; };
const lantern = (parent, x, z, lift = 1.1) => { const g = new THREE.Group(); g.position.set(x, heightAt(x, z), z); parent.add(g);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, lift, 6), wood); pole.position.y = lift / 2; g.add(pole);
  const glow = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffc46a').multiplyScalar(2.4) })); glow.position.y = lift + 0.2; g.add(glow); return g; };
const bench = (parent, x, z, colour) => { const g = new THREE.Group(); g.position.set(x, heightAt(x, z), z); parent.add(g);
  const seat = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.14, 0.55), wood); seat.position.y = 0.5; seat.castShadow = true; g.add(seat);
  for (const dx of [-0.75, 0.75]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.5, 0.45), wood); l.position.set(dx, 0.25, 0); g.add(l); }
  const back = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.5, 0.1), new THREE.MeshLambertMaterial({ color: colour })); back.position.set(0, 0.85, -0.25); g.add(back); return g; };
const barrier = (parent, x, z, rot) => { const g = new THREE.Group(); g.position.set(x, heightAt(x, z), z); g.rotation.y = rot; parent.add(g);
  for (let k = 0; k < 6; k++) { const b2 = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.3, 0.16), new THREE.MeshLambertMaterial({ color: k % 2 ? '#ffffff' : '#d65a48' })); b2.position.set(-1.75 + k * 0.7, 1.0, 0); b2.castShadow = true; g.add(b2); }
  for (const dx of [-1.9, 1.9]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.1, 0.14), wood); l.position.set(dx, 0.55, 0); g.add(l); } return g; };

// the plain state of the valley for an hour, before any level's mark: every level's mark is then added on top of it
function plainValley(V, hour, list) {
  V.setHour(hour); V.lightAll(0, true);
  const lit = hour < 7 ? { bakery: 1, keeper: 0.7 } : hour >= 17 ? null : { bakery: 1, keeper: 1, school: 0.3, eco: 0.3, health: 0.6, port: 0.4 };
  if (lit) for (const [k, v] of Object.entries(lit)) V.light(k, v, true); else V.lightAll(1, true);
  V.lamps(hour >= 16.8 ? 1 : 0, true); V.setSnowfall(hour >= 15 && hour < 19 ? 0.25 : 0);
  V.inBay(); for (const m of ['tally', 'scout', 'trundle', 'bus']) V[m].root.visible = false;
  for (const P of Object.values(V.people)) P.root.visible = false; V.maple.root.visible = false; V.snowman.show(false);
  V.station.beacon(false); V.station.brazierOn(false);
  // a few of the crew in the yard and Maple, small figures going about the day
  if (has(0, list)) { const yard = [[-1.8, 0, 8.6, 0.4, 'bo', 'mug'], [0.2, 0, 9.4, 0.1, 'kofi', 'stand'], [2.4, 0, 8.8, -0.3, 'juno', 'stand']];
    for (const [px, py, pz, a, n, pose] of yard) { const P = V.people[n]; if (!P) continue; P.at(...V.st(px, py, pz)).face(a); P.root.visible = true; P.pose(pose); }
    V.maple.at(...V.st(1.2, 0, 10.4)).face(0.3); V.maple.root.visible = true; } }

// each level's mark, as one function: applied at once, or when the camera arrives at the level's place on coming back
const MARKS = [
  // 0 The Big Snow: the crew's colour and emblem on the flag, the vehicles and the scarves, and the beacon lit
  (G, V, r) => { V.setColour(COLOURS[(r.crew || {}).colour] || COLOURS.teal); V.station.beacon(true); },
  // 1 Triage Desk: ploughed tracks along the roads to the six places, and warm windows at Brook House
  (G, V, r, col) => { for (const k of ['drive', 'mill', 'bridge', 'town', 'hillside', 'farm']) ribbon(G, ROADS[k].pts, ROADS[k].w * 0.62, '#dfe5ee');
    for (const k of ['drive', 'mill', 'bridge']) ribbon(G, ROADS[k].pts, 0.22, col, 0.12); V.light('brook', 1); },
  // 2 Search Drone: the sled's tracks across the fields to Heron Hut, a "Checked" flag in the crew's colour there, and the family's home warm
  (G, V, r, col) => { const a = [PLACES.carPark.x, PLACES.carPark.z], hh = [PLACES.heronHut.x + 2, PLACES.heronHut.z - 2];
    ribbon(G, [a, [(a[0] + hh[0]) / 2 + 2, (a[1] + hh[1]) / 2], hh], 0.9, '#d2dbe8'); const f = smallFlag(G, col, 2.2); f.at(hh[0] + 1.2, heightAt(hh[0] + 1.2, hh[1]), hh[1]); S.moving.push(f);
    V.light('heron', 1); },
  // 3 Resource Board: the vehicles standing where the child last sent them, and a bench in the crew's colour at the place that waited longest
  (G, V, r, col) => { const b = r.board || {}, plan = { ...(b.hour1 || {}) }; for (const [k, v] of Object.entries(b.hour2 || {})) if (v) plan[k] = v;
    let n = 0; for (const [piece, place] of Object.entries(plan)) { const P = PLACE_OF[place], m = V[piece]; if (!P || !m || !['plough', 'truck', 'van', 'trundle'].includes(piece)) continue;
      const x = P.x + 3.2 + (n % 2) * 2.4, z = P.z + 3 + n * 0.6; m.at(x, heightAt(x, z), z).face(0.6); m.root.visible = true; n++; }
    const w = PLACE_OF[b.waitedLongest]; if (w) bench(G, w.x - 3, w.z + 3.4, col); },
  // 4 Override Room: a striped barrier on Bridge Road, Trundle on Mill Lane, and the school hall lit and full
  (G, V) => { const bh = PLACES.bridgeHill; barrier(G, bh.x + 2.5, bh.z + 0.2, Math.PI / 2); const ml = ROADS.mill.pts[3]; V.trundle.at(ml[0], heightAt(ml[0], ml[1]), ml[1]).face(-Math.PI / 2); V.trundle.root.visible = true;
    V.light('school', 1); },
  // 5 Crisis Command: the road lamps lit, every window in the valley warm, and a snowman on Mill Pond wearing a rescue hat
  (G, V) => { V.lamps(1); V.lightAll(1); V.snowman.show(true, 'rescue'); },
  // 6 Lanterns on the Hill: a line of lanterns up the hill to the station, and the beacon in the crew's colour
  (G, V, r, col) => { const pts = ROADS.hillside.pts; for (let k = 0; k < pts.length - 1; k++) for (let j = 0; j < 3; j++) { const f = j / 3, x = pts[k][0] + (pts[k + 1][0] - pts[k][0]) * f, z = pts[k][1] + (pts[k + 1][1] - pts[k][1]) * f; lantern(G, x + 1.9, z); }
    V.station.beacon(true, col); V.station.brazierOn(true); },
];
function dress(list, skip = -1) { const { V, marks } = S; marks.clear(); S.groups = {}; S.moving = [];
  const r = {}; for (const f of record.FIELDS) r[f] = field(f); const col = COLOURS[(r.crew || {}).colour] || COLOURS.teal;
  V.setColour(has(0, list) ? col : CREAM);
  plainValley(V, hourOf(list), list);
  for (let i = 0; i < N; i++) { const G = new THREE.Group(); marks.add(G); S.groups[i] = G; if (has(i, list) && i !== skip) { try { MARKS[i](G, V, r, col); } catch (e) { console.warn('mark', i, e); } } }
  return { r, col }; }

// ---- showing the valley map, and coming back from a level -----------------------------------------------------------------------------------------
function say(text, holdMs = 0) { clearTimeout(sayTimer); ui({ step: '', say: [text], tray: [], over: '' });
  if (holdMs) sayTimer = setTimeout(() => { if (playing < 0 && !busy) ui({ step: '', say: [florence(played)], tray: [], over: '' }); }, holdMs); }
function styleSigns() { const nx = firstOpen(), col = COLOURS[((field('crew') || {}).colour)] || COLOURS.teal;
  SPOTS.forEach((L, i) => { const sg = S.signs[i], st2 = i === PLAY ? 'open' : has(i) ? 'played' : i === nx ? 'next' : isOpen(i) ? 'open' : 'locked'; sg.set(st2, col);
    const hs = home.hits[i]; hs.classList.toggle('is-next', st2 === 'next'); hs.setAttribute('aria-label', L.name); }); }
function showHome(from = -1) {
  played = readDone(); buildHome(); if (S.V.trees) S.V.trees.reset(); showSigns(true);   // the trees have their snow again
  app.classList.remove('asleep'); $('play').hidden = true; $('hold').replaceChildren();
  const box = $('names'), hits = $('signs'); box.replaceChildren(); hits.replaceChildren();
  home = { names: [], hits: [] };
  // round 4: the names are painted on the boards themselves (paintNames), so no white name floats above a board any more
  SPOTS.forEach((L, i) => {
    const h = document.createElement('button'); h.type = 'button'; h.className = 'rc-sign'; h.hidden = true; h.addEventListener('click', () => clickSign(i)); hits.append(h); home.hits.push(h); });
  dress(played, from); setScene(S.s); cam.far = 1400; Object.assign(S.s, { eye: [...S.C.eye], at: [...S.C.at], fov: S.C.fov }); fit(); placeSigns();
  styleSigns(); showReset(); say(florence(played));
  try { SOUND.ambience('valley'); } catch (e) { /* no sound */ }
  if (from >= 0 && from < N && has(from)) glideTo(from); else finishShow(); }
// the camera glides for about three seconds to the level's place while its mark appears, and then glides back; nothing can be clicked meanwhile
const lerpN = (a, b, k) => a + (b - a) * k, mixV = (a, b, k) => a.map((v, j) => lerpN(v, b[j], k));
function glide(to, sec) { const s = S.s, from = { eye: [...s.eye], at: [...s.at], fov: s.fov };
  return tw(sec, (k) => { const e = ease(k); s.eye = mixV(from.eye, to.eye, e); s.at = mixV(from.at, to.at, e); s.fov = lerpN(from.fov, to.fov, e); fit(); }); }
const wait = (sec) => tw(sec, () => {});
let glides = 0;
// round 2 item 10: a glide whose mark is not at the level's signboard aims at the mark the direction names (DIRECTION.md section 5)
const GLIDE_AT = { 5: () => [PLACES.millPond.x + 1.5, WATER + 1.2, PLACES.millPond.z - 1] };   // Crisis Command: the snowman on Mill Pond and the lit road lamps
async function glideTo(i) { busy = true; document.body.classList.add('rc-gliding'); const me = ++glides, T0 = performance.now(), C = S.C;
  const p = S.signs[i].g.position, dir = [C.eye[0] - C.at[0], C.eye[1] - C.at[1], C.eye[2] - C.at[2]], len = Math.hypot(...dir), k = 42 / len, at = GLIDE_AT[i] ? GLIDE_AT[i]() : [p.x, p.y + 2, p.z];
  await wait(0.5); if (me !== glides) return;
  await glide({ eye: [at[0] + dir[0] * k, at[1] + dir[1] * k, at[2] + dir[2] * k], at, fov: C.fov }, 1.1); if (me !== glides) return;
  const r = {}; for (const f of record.FIELDS) r[f] = field(f); const col = COLOURS[(r.crew || {}).colour] || COLOURS.teal;
  const G = S.groups[i]; try { MARKS[i](G, S.V, r, col); } catch (e) { console.warn('mark', i, e); }
  G.scale.set(1, 0.001, 1); chime(); await tw(0.8, (q) => { G.scale.set(1, Math.max(0.001, ease(q)), 1); }); G.scale.set(1, 1, 1); if (me !== glides) return;
  window.game.halfway = true; await holdForPicture(); window.game.halfway = false;
  await wait(0.2); if (me !== glides) return;
  await glide({ eye: [...C.eye], at: [...C.at], fov: C.fov }, 1.1); if (me !== glides) return;
  window.game.lastGlide = (performance.now() - T0) / 1000; finishShow(); }
const holdForPicture = () => new Promise((go) => { if (!window.game.hold) return go(); const w = () => { if (!window.game.hold) go(); else setTimeout(w, 100); }; w(); });
function finishShow() { busy = false; document.body.classList.remove('rc-gliding'); if (!home) return; for (const g of Object.values(S.groups)) g.scale.set(1, 1, 1);
  styleSigns(); say(florence(played)); guardUntil = performance.now() + 600; window.game.homeShown++; music(); }

// ---- a sheet over the map: "My discoveries" and "Start a new game" (PART-2-PLAN.md section 9.1). While one is open nothing on the map can be pressed ------
// while the sheet is up the signboards are out of the picture too, because a yellow board that cannot be pressed would mislead
function showSigns(on) { if (S) for (const sg of S.signs) sg.g.visible = on && (sg.i !== PLAY || mine.everComplete()); }
function quiet(on) { busy = on; document.body.classList.toggle('rc-sheet', on); if (!home) return; showSigns(!on); if (!on) { styleSigns(); say(florence(played)); showReset(); guardUntil = performance.now() + 400; } }
const free = () => home && playing < 0 && !busy;
function showFound() { if (!free()) return; if (!mine.everComplete()) { myDiscoveries({ id: 'resc', rewards: REWARDS, D: DISCOVERIES, names: NAMES }); return; }   // before the mission is finished it is the book alone, which has its own cover
  quiet(true); myDiscoveries({ id: 'resc', rewards: REWARDS, D: DISCOVERIES, names: NAMES, onDone: () => quiet(false) }); }
// the three choices of a finished mission over the valley map, with nothing on the map to press (section 9.2)
function showChoices() { playing = -1; ended = -1; clearInterval(watcher); frame = null; glides++; showHome(); quiet(true); music(); ui({ step: '', say: played.length === N ? [florence(played)] : [], tray: [], over: '' });
  window.game.choices = finishedChoices({ id: 'resc', D: DISCOVERIES, keys: CLEAR_KEYS, rewards: REWARDS, names: NAMES, onReplay: () => { window.game.choices = null; newGame(); },
    onCreate: () => { window.game.choices = null; commandCentre('choices'); }, onMap: () => { window.game.choices = null; openAll = !played.length; quiet(false); } }); }
// My Rescue Command Centre in the frame. from says what shows when the child leaves it, by its own button or by the round map button: 'map' (its signboard),
// 'choices' ("Continue Creating" and the Passport) or 'ending' (its own part of the ending, which then goes on)
let playFrom = 'map';
function commandCentre(from) { playFrom = from; open(PLAY, from === 'ending' ? 'ending=1' : ''); }
function leaveCentre() { if (playFrom === 'ending') { if (waiting && waiting.what === 'left') { const w = waiting; waiting = null; w.res(); } return; }
  if (playFrom === 'choices') { showChoices(); return; } playing = -1; clearInterval(watcher); frame = null; showHome(); music(); }
async function startAgain() { if (!free()) return; quiet(true); if (!await askReplay({ id: 'resc', D: DISCOVERIES, keys: CLEAR_KEYS, onReplay: newGame })) quiet(false); }
// a new attempt: the postcard, the badge and the stamp stay (../../explorer/record.js). It begins in the tower room, without the title, the world map and the ride
function newGame() { openAll = false; document.body.classList.remove('rc-sheet'); busy = false; played = readDone(); open(0, REPLAY_AT, true); }
const REPLAY_AT = 'at=colour&brief=1';

// ---- the ending, in the shared order (PART-2-PLAN.md section 7). It goes on from the part that was reached ---------------------------------------------------
let ending = false, waiting = null; const until = (what) => new Promise((res) => { waiting = { what, res }; });
async function runEnding() { if (ending) return; ending = true; window.game.ending = true;
  await closing({ id: 'resc', D: DISCOVERIES, steps: {
    creative: () => { const p = until('left'); document.body.classList.remove('rc-sheet'); commandCentre('ending'); return p; },
    debrief: () => { const p = until('debriefed'); open(6, 'seg=debrief', true); return p; },
    questions: () => { const p = until('asked'); if (playing !== 6) open(6, 'seg=debrief&at=q1', true); return p; },
    reveal: showReveal,
    farewell: () => { const p = until('next'); document.body.classList.remove('rc-sheet'); open(6, 'seg=farewell', true); return p; } } });
  ending = false; window.game.ending = false; window.game.toWorld = true; if (QS.has('stay')) leave(); else location.href = WORLD; }
// the postcard and the badge over the valley at 18:00, with the road lamps and every window lit, no signboard, and nothing to press but the sheet's own buttons
const EVENING = [0, 1, 2, 3, 4, 5];
const showReveal = () => new Promise((go) => { playing = -1; ended = -1; clearInterval(watcher); frame = null; home = null; buildHome(); app.classList.remove('asleep'); $('play').hidden = true; $('hold').replaceChildren(); $('names').replaceChildren(); $('signs').replaceChildren();
  busy = true; document.body.classList.add('rc-sheet'); played = readDone(); dress(EVENING); showSigns(false);
  setScene(S.s); cam.far = 1400; Object.assign(S.s, { eye: [...S.C.eye], at: [...S.C.at], fov: S.C.fov }); fit(); placeSigns(); try { SOUND.ambience('valley'); } catch (e) { /* no sound */ } music();
  dip(0.5);   // a rest before the recorded tune of the reward (rule MU-d)
  reveal({ ...REWARDS, stamped: mine.stamped(), onDone: () => { busy = false; go(); } }); });

// ---- clicking a signboard ------------------------------------------------------------------------------------------------------------------------
const counts = { decisions: 0, signs: 0 };
function clickSign(i) { if (playing >= 0 || busy || performance.now() < guardUntil || !home) return; counts.signs++;
  if (!isOpen(i) && !has(i)) { S.signs[i].shakeSnow(); say(whyLocked(i, played), 3500); return; }
  counts.decisions++; try { SOUND.clink(); } catch (e) { /* no sound */ } busy = true;
  if (i === PLAY) { setTimeout(() => { busy = false; commandCentre('map'); }, 350); return; }
  // signboard 6 before this attempt's ending has been seen (a child who played Crisis Command before there was a postcard) leads to the ending itself
  setTimeout(() => { busy = false; if (i === 6 && has(5) && !has(6) && !mine.isComplete()) mine.complete(DISCOVERIES); if (i === 6 && endingWaits('resc')) { runEnding(); return; } open(i); }, 350); }

// ---- playing a level ------------------------------------------------------------------------------------------------------------------------
// The level's own page in a frame that fills the page. Its address carries ?next= with the words of its last button (the closing's is W2, which leads
// to the world map), and speed and fx from this page's address. whole: the opening of a new game, with its title screen, world map and ride, and no
// round map button until the tower room appears.
function open(i, extra = '', whole = false) { playing = i; ended = -1; if (i === 0) begun = false; try { SOUND.ambience(null); } catch (e) { /* no sound */ } home = null; $('names').replaceChildren(); $('signs').replaceChildren();
  const q = new URLSearchParams(); q.set('next', i === 6 ? W.toWorld : W.goOn); for (const k of ['speed', 'fx', 'plain', 'fps', 'disc']) if (QS.has(k)) q.set(k, QS.get(k));
  frame = document.createElement('iframe'); frame.title = SPOTS[i].name; const f = frame; f.addEventListener('load', () => hearPress(f));
  const qs = [q.toString(), extra].filter(Boolean).join('&'); frame.src = `${page(i)}${qs ? `?${qs}` : ''}`; $('hold').replaceChildren(frame);
  document.body.classList.remove('rc-sheet'); $('play').classList.toggle('whole', whole || i === 0); $('play').hidden = false; app.classList.add('asleep'); setScene(empty); music();
  clearInterval(watcher); watcher = setInterval(watch, 250); }
// while the opening shows its title screen, the world map or the ride, the page has no controls; the round map button comes when the tower room appears
function watch() { if (playing !== 0 || !frame) return; try { const ph = frame.contentWindow.rescue && frame.contentWindow.rescue.phase;
  $('play').classList.toggle('whole', !ph || ['boot', 'title', 'map', 'dive', 'ride', 'night', 'settle', 'brief'].includes(ph)); } catch (e) { /* not yet loaded */ } }
function levelEnded(i) { if (i < 0 || i === PLAY) return; ended = i; const d = readDone(); if (!d.includes(i)) writeDone([...d, i].sort((a, b) => a - b)); else writeDone(d); played = readDone();
  if (i === 5 && !mine.isComplete()) mine.complete(DISCOVERIES); }   // the final challenge is over: this attempt is complete, and the postcard, the badge and perhaps the stamp are the child's
// back to the valley map: the frame is taken away, and the valley map shows what the level added
function leave() { if (playing === PLAY) { leaveCentre(); return; } if (playing < 0 || ending) return; if (playing === 5 && ended === 5 && endingWaits('resc')) { runEnding(); return; } const was = playing; playing = -1; clearInterval(watcher); frame = null; showHome(ended === was ? was : -1); music(); }
addEventListener('message', (e) => { if (!frame || e.source !== frame.contentWindow || !isObj(e.data) || !e.data.rescueCrew) return;
  const i = byPart(e.data.part); if (i !== playing) return; const what = e.data.rescueCrew;
  if (what === 'end' || what === 'next') levelEnded(i);
  if (what === 'left' && i === PLAY) { leaveCentre(); return; }
  if (ending) { if (waiting && waiting.what === what) { const w = waiting; waiting = null; w.res(); } return; }
  if (what === 'next') {
    if (i === 6 && !QS.has('stay')) { window.game.toWorld = true; location.href = WORLD; return; }
    leave(); } });
// an empty scene that costs nothing to draw, behind a level while it is played
const empty = (() => { const s = newScene(10, {}); Object.assign(s, { eye: [0, 3, 10], at: [0, 3, 0], fov: 40, still: true }); return s; })();

// ---- music ------------------------------------------------------------------------------------------------------------------------------------------
let heard = false;
const tune = () => (playing < 0 || playing === PLAY ? MUSIC.home : MUSIC.levels[playing]);
// how full the music is (the engagement round, rule MU-a), set again when a level begins and on the way home: far away until the child's first press in the
// opening, low and plain for the first level and the first home, full from two finished levels, bright from four and in the ending
let begun = false;
function fullness() { const n = played.filter((i) => i > 0).length; stage(ending || n >= 4 || (n === 0 && playing !== 0 && mine.everComplete()) ? 3 : !begun && !n && (playing === 0 || !played.length) ? 0 : n >= 2 ? 2 : 1); }
const begins = () => { if (playing !== 0 || begun) return; begun = true; fullness(); };
function music() { fullness(); if (!heard) return; const m = tune(); if (m) playPiece(m.piece, m.vol); else stopMusic(); }
const first = () => { if (heard) return; heard = true; setTimeout(music, 50); };
addEventListener('pointerdown', first, true);
function hearPress(f) { try { f.contentWindow.addEventListener('pointerdown', first, true); f.contentWindow.addEventListener('pointerdown', begins, true); } catch (e) { /* the music starts on the next press on the valley map */ } }
document.addEventListener('visibilitychange', () => hush(document.hidden));

// ---- what the play script reads ---------------------------------------------------------------------------------------------------------------------
const rectMid = (el) => { if (!el || el.hidden || !el.offsetParent) return null; const q = el.getBoundingClientRect(); if (!q.width) return null; return [Math.round(q.left + q.width / 2), Math.round(q.top + q.height / 2)]; };
const signScreen = (i) => { if (!home || !S) return null; const r = canvas.getBoundingClientRect(), b = S.signs[i].board, v = new THREE.Vector3(); b.updateMatrixWorld(true); v.setFromMatrixPosition(b.matrixWorld); return project(v.x, v.y, v.z, r).map(Math.round); };
window.game = { LEVELS, counts, homeShown: 0, hold: false, halfway: false, lastGlide: 0, toWorld: false, ending: false, mission: mine,
  record: () => { try { return localStorage.getItem(record.KEY); } catch (e) { return 'cannot be read'; } },
  steps: () => { try { return localStorage.getItem(GAME_KEY); } catch (e) { return null; } },
  get played() { return [...played]; }, get playing() { return playing; }, get ended() { return ended; }, get busy() { return busy; },
  // true for the short moment after the valley map settles in which a click on it is ignored on purpose (guardUntil)
  get guarded() { return performance.now() < guardUntil; },
  say: () => ($('say') ? $('say').innerText.replace(/\s+/g, ' ').trim() : ''),
  signState: () => (home ? S.signs.slice(0, N).map((sg) => sg.state) : []), get board8() { return !!(home && S.signs[PLAY].g.visible); }, choices: null,
  hour: () => (S ? S.V.hour : null),
  names: () => (home ? home.names.map((e) => (e.hidden ? null : (() => { const q = e.getBoundingClientRect(); return [Math.round(q.left), Math.round(q.top), Math.round(q.right), Math.round(q.bottom)]; })())) : []),
  targets: () => { const t = {}; if (home && playing < 0) LEVELS.forEach((L, i) => { t[`sign${i}`] = rectMid(home.hits[i]) || signScreen(i); }); if (home && playing < 0 && S.signs[PLAY].g.visible) t.centre = rectMid(home.hits[PLAY]);
    for (const b of document.querySelectorAll('#play .press-corner-btn')) { const m = rectMid(b); if (m) t.home = m; }
    for (const b of document.querySelectorAll('.view .press-corner-btn')) { const m = rectMid(b); if (m) t[W.world] = m; }
    for (const b of document.querySelectorAll('#corner .btn')) { const k = b.textContent.trim(), m = rectMid(b); if (m || !t[k]) t[k] = m; }
    return t; },
  music: () => ({ heard, on: musicOn(), now: musicNow(), want: tune() }), tune: () => ({ playing: musicNow(), state: musicState() }),
  // for the proof of the engagement round (engage.mjs): where the trees stand on the screen, nearest first, and how many have dropped their snow
  treesSeen: () => { const r = canvas.getBoundingClientRect(), out = []; for (const q of S.V.trees.list) { const [x, y] = project(q.x, q.y + 1.3, q.z, r); if (x > r.left + 80 && x < r.right - 80 && y > r.top + 60 && y < r.bottom - 60) out.push({ x: Math.round(x), y: Math.round(y), d: Math.hypot(q.x - S.C.eye[0], q.z - S.C.eye[2]) }); } return out.sort((a, b) => a.d - b.d); },
  woods: () => ({ trees: S.V.trees.list.length, shed: S.V.trees.list.filter((q) => q.bare).length, birds: S.life.birds }) };

// ---- the beginning -------------------------------------------------------------------------------------------------------------------------
// the ready-made record when levels 0 to n-1 are done (the briefs' ready-made values, ../valley/record.js), for ?map= and ?step=
function readyBefore(n) { try { const all = record.sampleRecord('sample'), keep = {}; for (let k = 0; k < Math.min(n, 6); k++) keep[record.FIELDS[k]] = all[record.FIELDS[k]];
  if (n > 5) keep.daybook = all.daybook; localStorage.setItem(record.KEY, JSON.stringify(keep)); } catch (e) { /* the ready-made values are used */ } writeDone(Array.from({ length: n }, (_, k) => k)); }
const jump = QS.has('step') ? Math.floor(+QS.get('step')) : NaN, mapAt = QS.has('map') ? Math.floor(+QS.get('map')) : NaN;
if (jump >= 0 && jump < N) { readyBefore(jump); played = readDone(); setScene(empty); open(jump, QS.get('part') || '', jump === 0); }
else if (mapAt >= 0 && mapAt < N) { if (!QS.has('keep')) readyBefore(mapAt + 1); if (QS.has('glide')) { window.game.hold = true; showHome(mapAt); } else showHome(); }   // ?map=N&glide: for pictures, the glide to level N's place, held at its mark (round 4)
else if (QS.get('closing') === '1') { played = readDone(); showHome(); setTimeout(() => { if (playing < 0) open(6); }, 1200); }
// from the Explorer Passport: ?open=create opens the Command Centre, and ?open=replay asks the shared question over the map; both end at the three choices
else if (QS.get('open') === 'create' && mine.everComplete()) { played = readDone(); setScene(empty); commandCentre('choices'); }
else if (QS.get('open') === 'replay' && mine.everComplete()) { showHome(); quiet(true); ui({ step: '', say: [], tray: [], over: '' }); askReplay({ id: 'resc', D: DISCOVERIES, keys: CLEAR_KEYS, onReplay: newGame }).then((yes) => { if (!yes) showChoices(); }); }
else if (endingWaits('resc') || (mine.isComplete() && mine.stage() === 'farewell')) { setScene(empty); runEnding(); }
// a finished mission of whose next attempt nothing has been played: the three choices over the valley map
else if (mine.everComplete() && (mine.isComplete() || (!readDone().length && !mine.briefed()))) showChoices();
else { played = readDone(); if (played.includes(0)) showHome(); else { setScene(empty); beginGame(); } }
// a game of which nothing has been played: the offer of the introduction to a new player, then the opening; a later attempt begins in the tower room
async function beginGame() { if (mine.attempt() > 1) { open(0, REPLAY_AT, true); return; } document.body.classList.add('rc-sheet'); await offerStartHere({ name: W.title, then: location.href }); document.body.classList.remove('rc-sheet'); open(0, 'brief=1', true); }   // the map's buttons are out of sight behind the offer
start();
