// Festival Frenzy, the whole game (DIRECTION.md sections 6 to 9 and 14, BUILDER-RULES.md section 11, docs/redesign/GAMES-7-12-UPDATE.md). Its home is the
// festival ground itself, seen from the basket of the tied balloon looking north (the ground's postcard camera 'home'), at the light of how far the child
// has got, with a tall banner on a pole at each level's own place (drawn by the ground: ground.banners) and the marks of the child's work on the ground.
// The child clicks a banner to play a level, comes back to the home view when it ends, and the camera glides to that level's place while its mark
// appears. Every level is opened from its own folder in a frame that fills the page, as it is. Where the direction is silent this page follows
// Impossible Inventions' and Power City's joined games, and every such choice is written in ../QUESTIONS.md. No score, money, stars or timer.
//
// What is remembered: the levels write the record festival.v1 (../ground/record.js). This page keeps the list of finished steps, festival.game.v1, as a
// plain list that holds each finished level twice, by its number (0 to 6, which ../../world/state.js reads: finished when 6 is in it) and by its name
// ('opening' ... 'finale', which the finale and ../ground/record.js read). The discoveries are kept by ../../discovery/.
// A new game (no step finished) opens the opening at its title screen, which leads through the world map and the flight; a game part-way through opens on
// the home view. When the light show has ended the attempt is complete, and the ending follows in the order that every mission shares
// (../../explorer/closing.js; PART-2-PLAN.md section 7): the creative play in the Festival Studio (../levels/7-festival-studio/), the Mission Debrief, the three questions, the postcard and the badge over the night scene, and the
// farewell, whose last press goes to the world map screen. An ending that was left goes on from the part that was reached. A replay begins at the gate.
// A finished game opens on the night scene with the three choices: "Continue Creating" (the studio, which comes back to the choices), "Replay Mission" and "My Discoveries".
//   ?step=N    opens level N inside the game with the ready-made record of the levels before it (for checking)
//   ?map=N     shows the home view as when levels 0 to N are done, with the ready-made record (add &keep to keep the device's record)
//   ?finale=1  the leader's link: opens the light show from the home view, whatever has been played
//   ?open=create  opens the Festival Studio, and then the three choices, once the game has been finished (the Explorer Passport's "Continue Creating")
//   ?open=replay  asks "Do you want to play the mission again?" over the night scene, once the game has been finished
import { playerReady } from '../../explorer/player.js';
import { mission } from '../../explorer/record.js';
import { closing, endingWaits } from '../../explorer/closing.js';
import { reveal, myDiscoveries, hasDiscoveries } from '../../explorer/reveal.js';
import { askReplay, finishedChoices } from '../../explorer/finished.js';
import { offerStartHere } from '../../explorer/start-here.js';
import { DISCOVERIES, REWARDS, POSTCARDS, KEYS as CLEARS, NAMES } from './rewards-data.js';
import { $, btn, ui, setPlace } from '../../level-kit/shell.js';
import { THREE, setScene, start, QS, cam, view, canvas, tw, ease, project, fit, newScene } from '../../level-kit/stage.js';
import { chime } from '../../level-kit/sound.js';
import { playPiece, stop as stopMusic, isOn as musicOn, setOn as setMusic, hush, playing as musicNow, stage, loudness, state as musicState } from '../../game/music.js';
import { breath } from '../../engage/breath.js';
import { bed } from '../../engage/sound.js';
import { watchPressable, cornerButton } from '../../pressable/pressable.js';
import { buildGround } from '../ground/ground.js';
import { CAMERAS, A, cellX, cellZ, KINDS, EMBLEM_COLOUR } from '../ground/layout.js';
import { named } from '../ground/folk.js';
import { tipBot } from '../ground/tipbot.js';
import { crowdPlan, buildCrowd } from '../ground/crowd.js';
import { makeAlive, aliveLabel } from '../ground/alive.js';
import { snd, ambience } from '../ground/fest-sound.js';
import { M, group, cyl } from '../ground/mats.js';
import * as record from '../ground/record.js';
import { READY } from '../levels/6-finale/words.js';
await playerReady;   // whose record this is, before anything is read

// ---- music (DIRECTION.md section 9) -------------------------------------------------------------------------------------------------------------
// The owner has not chosen music for Festival Frenzy. Until the owner does, the game plays the four pieces the owner chose for Eco Town, through the same
// player as the other games (../../game/music.js), where the direction places them.
export const MUSIC = {
  home: { piece: 'summer-park', vol: 0.12 },
  levels: [{ piece: 'summer-park', vol: 0.12 }, { piece: 'summer-park', vol: 0.12 }, { piece: 'flowerbed-fields', vol: 0.14 }, { piece: 'flowerbed-fields', vol: 0.14 },
    { piece: 'eight-bit-medium', vol: 0.10 }, { piece: 'summer-sunday', vol: 0.10 }, { piece: 'summer-sunday', vol: 0.10 }],
};

// ---- the levels ------------------------------------------------------------------------------------------------------------------------------
// id: the level's folder; key: its name in the list of finished steps and its banner in ground.banners; name: the name the level gives itself (setPlace)
export const LEVELS = [
  { id: '0-opening', key: 'opening', name: 'A guide that knows nobody' },
  { id: '1-swipe-the-line-up', key: 'lineup', name: 'Pick the Line-up' },
  { id: '2-for-you-festival', key: 'routes', name: 'For You Festival' },
  { id: '3-the-bubble', key: 'bubble', name: 'The Bubble' },
  { id: '4-go-viral', key: 'viral', name: 'Go Viral!' },
  { id: '5-fake-out', key: 'fake', name: 'Fake Out!' },
  { id: '6-finale', key: 'finale', name: 'The finale' },
];
const STUDIO = 7;   // the creative play: it is never in LEVELS, it has no banner and it never changes the list of finished steps
const N = LEVELS.length, KEYS = LEVELS.map((L) => L.key), page = (i) => `../levels/${LEVELS[i].id}/index.html`, byPart = (part) => (part === 'show' || part === 'farewell' ? 6 : KEYS.indexOf(part));   // the finale's pieces name themselves in their last message
// the time of day on the home view follows how far the child has got (DIRECTION.md section 7): each level's own hour, from 14:30 to 21:30
const HOUR_OF = [14.5, 15, 16.5, 18, 19.5, 21, 21.5];
const WORLD = '../../world/index.html?from=fest';

// the words: the finale brief's sentence for a finished festival, WORDS-WRITTEN.md W42, and sentences and button names that the other joined games use,
// borrowed until the writer gives this game its own (all listed in NEW-WORDS.md)
const W = {
  title: 'Festival Frenzy', world: 'World map',
  reset: 'Start a new game',
  musicOn: 'Music on', musicOff: 'Music off',
  locked: (first) => `${first} comes first, so this banner is not open yet.`,
  next: (lv) => `Next is ${lv}${/[!?]$/.test(lv) ? '' : '.'} Click its banner.`,   // a name that ends with "!" takes no full stop after it
  all: 'Festival Frenzy is finished. You can play any part again, and what you change will change the festival.',
  goOn: 'Go on', toWorld: 'To the world map',
};

// ---- what is remembered ------------------------------------------------------------------------------------------------------------------------
const GAME_KEY = record.GAME_KEY;
const isObj = (o) => o && typeof o === 'object' && !Array.isArray(o);
const readDone = () => { try { const v = JSON.parse(localStorage.getItem(GAME_KEY) || 'null'); const d = Array.isArray(v) ? v : isObj(v) && Array.isArray(v.done) ? v.done : [];
  const out = new Set(); for (const x of d) { if (Number.isInteger(x) && x >= 0 && x < N) out.add(x); else if (typeof x === 'string' && KEYS.includes(x)) out.add(KEYS.indexOf(x)); }
  return [...out].sort((a, b) => a - b); } catch (e) { return []; } };
const writeDone = (d) => { try { if (!d) { localStorage.removeItem(GAME_KEY); return; } const list = []; for (const i of d) list.push(KEYS[i], i); localStorage.setItem(GAME_KEY, JSON.stringify(list)); } catch (e) { /* the levels still play */ } };
let played = readDone();
const m = mission('fest'), D = DISCOVERIES;
const has = (i, list = played) => list.includes(i);
const isOpen = (i, list = played) => { for (let k = 0; k < i; k++) if (!list.includes(k)) return false; return true; };
const firstOpen = (list = played) => { for (let k = 0; k < N; k++) if (!list.includes(k)) return k; return -1; };
const rec = () => record.readAll();
const emblemOf = (r) => { const e = r.emblem; return typeof e === 'string' ? e : isObj(e) && typeof e.name === 'string' ? e.name : null; };

// ---- what Florence says on the home view, made from the same record as the picture ------------------------------------------------------------------
function florence(list) { const nx = firstOpen(list); return nx < 0 ? W.all : W.next(LEVELS[nx].name); }
const whyLocked = (i, list) => { for (let k = 0; k < i; k++) if (!list.includes(k)) return W.locked(LEVELS[k].name); return ''; };

let home = null, night = false, busy = false, guardUntil = 0, sayTimer = 0;
let playing = -1, frame = null, ended = -1, watcher = 0;

// ---- the page ------------------------------------------------------------------------------------------------------------------------------
setPlace({ number: 7, town: W.title, level: '', label: '' });
document.body.insertAdjacentHTML('beforeend', '<div class="play ui" id="play" hidden><div id="hold"></div></div>');
$('view').insertAdjacentHTML('beforeend', '<div id="names"></div>');
const app = document.querySelector('.app');
const musicBtn = btn(musicOn() ? W.musicOn : W.musicOff, 'quiet', () => { setMusic(!musicOn()); musicBtn.textContent = musicOn() ? W.musicOn : W.musicOff; music(); });
const homeButtons = document.createElement('div'); homeButtons.className = 'corner'; homeButtons.id = 'corner';
const foundBtn = btn(D.words.myDiscoveries, 'quiet', () => showFound()), resetBtn = btn(W.reset, 'quiet', () => startAgain());
homeButtons.append(foundBtn, resetBtn, musicBtn);
$('view').append(homeButtons);
// "My discoveries" shows when there is something in it, and "Start a new game" only when there is something to start again (PART-2-PLAN.md section 9.2)
const showReset = () => { foundBtn.hidden = !hasDiscoveries({ id: 'fest', D }); resetBtn.hidden = !played.length && !Object.keys(rec()).length; };
// the round globe button at the top left of the home view goes to the world map screen; over a level the round map button goes back to the home view
cornerButton({ into: $('view'), icon: 'world', says: W.world, label: W.world, buttonClass: 'btn sun', map: () => { if (busy || performance.now() < guardUntil) return; location.href = WORLD; } });
cornerButton({ into: $('play'), buttonClass: 'btn sun', label: W.title, map: () => leave() });
// what can be pressed on the home view: the small buttons (the banners are drawn in the picture, and the next one has
// its own turning outline there, BUILDER-RULES.md section 11 item 3)
watchPressable({ press: '#corner .btn', off: (el) => !!el.closest('#corner') && busy });

// ---- the home view scene ------------------------------------------------------------------------------------------------------------------------
const HOME = CAMERAS.home;
const hhmm = (h) => `${String(Math.floor(h)).padStart(2, '0')}:${String(Math.round((h % 1) * 60)).padStart(2, '0')}`;
function makeHome(r, list) {
  const s = newScene(40, { haze: 0 }); const top = list.length ? Math.max(...list) : -1, hour = HOUR_OF[Math.max(0, top)];
  const emblem = has(0, list) ? emblemOf(r) : null;
  const ground = buildGround(s, { hour, emblem, banners: true }); if (ground.setEmblem) ground.setEmblem(emblem);
  try { ground.lookout.clock(hhmm(hour)); } catch (e) { /* no clock */ }
  Object.assign(s, { eye: [...HOME.eye], at: [...HOME.at], fov: HOME.fov, minAspect: 1.7 });
  const H = { s, ground, top, hour, emblem, names: [], marks: null, moving: [] };
  H.alive = makeAlive(s); H.alive.ground(ground);
  H.marks = buildMarks(H, r, list);
  // the names of the banners, as white words with a dark edge just above each banner
  const box = $('names'); box.replaceChildren();
  for (const L of LEVELS) { const e = document.createElement('div'); e.className = 'ff-name'; e.textContent = L.name; e.dataset.told = 'picture'; aliveLabel(e); box.append(e); H.names.push(e); }
  let t0 = 0; s.tick = (t, dt) => { t0 = t; ground.tick(t, dt); for (const m of H.moving) if (m.tick) m.tick(t, dt); H.alive.tick(t, dt);
    // the basket sways by a very small amount
    if (!busy) { s.eye = [HOME.eye[0] + Math.sin(t * 0.5) * 0.04, HOME.eye[1] + Math.sin(t * 0.37) * 0.025, HOME.eye[2]]; }
    placeNames(); };
  void t0; return H; }

// ---- the marks of the child's work (DIRECTION.md section 5 and each brief's "What each choice changes"), each its own group --------------------------
function buildMarks(H, r, list) {
  const { ground } = H, R = ground.root, groups = {}, h = (i) => list.includes(i);
  const G = (i) => { const g = group(R); groups[i] = g; return g; };
  const front = (id) => { const a = A[id]; if (!a) return null; const c = a.front || a.cell; return [cellX(c[0]), cellZ(c[1])]; };
  const emb = H.emblem, embCol = emb ? EMBLEM_COLOUR[emb] : '#f0705a';
  // 0. the opening: the emblem is on every flag (buildGround above); Tip stands at its home post with its jars
  // 1. Pick the Line-up: the child's marbles in Tip's jars, and a small pennant on each attraction the child chose "More like this" for
  const g1 = G(1); const lu = isObj(r.lineup) ? r.lineup : null;
  const jars = h(1) && lu && isObj(lu.jars) ? Object.fromEntries(KINDS.map((k) => [k, Math.max(0, Math.min(12, +lu.jars[k] || 0))])) : Object.fromEntries(KINDS.map((k) => [k, 0]));
  const tip = tipBot(R, { emblem: emb, jars }); tip.at(cellX(10) - 1.5, 0, cellZ(13)); tip.face(Math.PI * 0.1); H.moving.push(tip); H.alive.add(tip, 'tip'); H.tip = tip;
  if (h(1) && lu && Array.isArray(lu.actions)) { const liked = [...new Set(lu.actions.filter((a) => a && a.did === 'more' && A[a.act]).map((a) => a.act))];
    for (const id of liked.slice(0, 12)) { const f = front(id); if (!f) continue; const p = group(g1, f[0] + 1.1, 0, f[1] + 0.4);
      cyl(p, 0, 1.1, 0, 0.04, 0.05, 2.2, M('#8a6a4a'), 6); const tri = new THREE.Mesh(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 2.15, 0), new THREE.Vector3(0.75, 1.9, 0), new THREE.Vector3(0, 1.65, 0)]), M(embCol, { side: THREE.DoubleSide })); tri.geometry.computeVertexNormals(); p.add(tri); } }
  // 2. For You Festival: Ines, Tariq and Wren stand at the last stop of their last routes, sitting on a bench if their walk ended there
  const g2 = G(2); const ro = isObj(r.routes) ? r.routes : null;
  if (h(2) && ro) { let k = 0; for (const v of ['ines', 'tariq', 'wren']) { const o = isObj(ro[v]) ? ro[v] : {}, route = Array.isArray(o.route) ? o.route.filter((id) => A[id]) : [];
      const stop = route.length ? route[route.length - 1] : null, f = stop ? front(stop) : [cellX(10) + (k - 1) * 1.2, cellZ(11)]; if (!f) continue;
      const p = named(g2, v); p.at(f[0] + 0.6 * (k - 1), 0, f[1] + 0.9); p.face(Math.PI); if (isObj(o.last) && o.last.sat && p.pose) p.pose('sit'); H.moving.push(p); H.alive.add(p, 'visitor'); k++; } }
  // 3. The Bubble: Bo's bubble over him, as large as the kept wheel setting, at the Climbing Wall if he found a new favourite, or at the Pixel Tent
  const g3 = G(3); const bu = isObj(r.bubble) ? r.bubble : null;
  if (h(3) && bu) { const found = isObj(bu.last) && bu.last.found; const f = front(found ? 'climbingWall' : 'pixelTent') || [0, 0];
    const bo = named(g3, 'bo'); bo.at(f[0], 0, f[1] + 0.8); bo.face(Math.PI); H.moving.push(bo); H.alive.add(bo, 'person');
    const rad = [2.2, 3.0, 3.8, 4.6][Math.max(0, Math.min(3, +bu.wheel || 0))];
    const film = new THREE.Mesh(new THREE.SphereGeometry(rad, 48, 24), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { t: { value: 0 } },
      vertexShader: 'varying vec3 vN; varying vec3 vV; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: 'uniform float t; varying vec3 vN; varying vec3 vV; void main(){ float f = 1.0 - abs(dot(vN, vV)); vec3 sheen = 0.5 + 0.5 * cos(6.2831 * (f * 1.6 + t * 0.05 + vec3(0.0, 0.33, 0.67))); gl_FragColor = vec4(mix(vec3(0.93, 0.95, 0.98), sheen, 0.35 + 0.4 * f), 0.30 + 0.35 * pow(f, 2.0)); }' }));
    film.position.set(f[0], 0, f[1] + 0.8); film.scale.y = 0.72; film.renderOrder = 5; g3.add(film); H.moving.push({ tick: (t) => { film.material.uniforms.t.value = t; } }); }
  // 4. Go Viral!: the Big Board in the child's order (luna and the Brass Badgers are music)
  const g4 = G(4); const vi = isObj(r.viral) ? r.viral : null;
  if (h(4) && vi && Array.isArray(vi.order)) { vi.order.slice(0, 5).forEach((id, i) => { const kind = id === 'luna' || id === 'badgers' ? 'music' : A[id] ? A[id].kind : null; if (kind) try { ground.board.show(i, kind); } catch (e) { /* the slat stays */ } }); }
  // 5. Fake Out!: the Buzz Wall's screens are calm again
  const g5 = G(5); if (h(5)) try { ground.buzz.glow(0.35); } catch (e) { /* no glow */ }
  // 6. the finale: the stage lit and the drones in their ring over the Main Stage
  const g6 = G(6); if (h(6)) try { ground.stage.open(1); ground.stage.beams(1); ground.drones.fly(1); } catch (e) { /* the stage stays */ }
  // visitors walk the festival in every view
  try { const crowd = buildCrowd(R, crowdPlan(h(6) ? 160 : 110, { skip: ['tentSpur'] }), { THREE, scale: 1, band: '#3fe0d0', clear: [HOME.eye[0], HOME.eye[2], 0] }); H.moving.push(crowd); } catch (e) { /* the ground stays empty */ }
  void g5; void g6;
  return { groups }; }

// ---- the banners: their state, where they stand on the screen, and their names ------------------------------------------------------------------------
function styleBanners(H) { const nx = firstOpen();
  LEVELS.forEach((L, i) => { const b = H.ground.banners[L.key]; if (!b) return; b.g.visible = true;
    b.state(has(i) ? 'played' : i === nx ? 'next' : isOpen(i) ? 'open' : 'cream'); }); }
const V = new THREE.Vector3();
const clothAt = (b) => { b.cloth.updateMatrixWorld(true); return b.cloth.getWorldPosition(new THREE.Vector3()); };
function placeNames() { if (!home) return; const r = canvas.getBoundingClientRect(), vr = view.getBoundingClientRect();
  LEVELS.forEach((L, i) => { const b = home.ground.banners[L.key], e = home.names[i]; if (!b || !e) return; if (night) { e.hidden = true; return; } const top = b.top(); V.copy(top); const [x, y] = project(V.x, V.y + 0.15, V.z, r);
    const inside = x > vr.left + 20 && x < vr.right - 20 && y > vr.top + 70 && y < vr.bottom; e.hidden = !inside; e.style.left = `${Math.round(x - vr.left)}px`; e.style.top = `${Math.round(y - vr.top)}px`; }); }
// the point of a banner to press: the middle of its cloth, or, when the band or the edge of the picture hides that, the lowest point of the cloth that can be seen
function bannerScreen(i) { if (!home) return null; const b = home.ground.banners[LEVELS[i].key]; if (!b) return null; const c = clothAt(b), r = canvas.getBoundingClientRect(), top = b.top();
  let first = null;
  for (let k = 0; k <= 12; k++) { const t = k / 12, p = new THREE.Vector3().copy(c).lerp(top, t * 0.95), xy = project(p.x, p.y, p.z, r).map(Math.round); if (!first) first = xy;
    if (xy[0] < r.left + 6 || xy[0] > r.right - 6 || xy[1] < r.top + 6 || xy[1] > r.bottom - 8) continue;
    if (document.elementFromPoint(xy[0], xy[1]) !== canvas) continue;
    if (bannerAt({ clientX: xy[0], clientY: xy[1] }) === i) return xy; }
  return first; }

// ---- showing the home view, and coming back from a level ---------------------------------------------------------------------------------------------
function say(text, holdMs = 0) { clearTimeout(sayTimer); ui({ step: '', say: [text], tray: [], over: '' });
  if (holdMs) sayTimer = setTimeout(() => { if (playing < 0 && !busy) ui({ step: '', say: [florence(played)], tray: [], over: '' }); }, holdMs); }
function showHome(from = -1) { night = false; quiet(false, true);
  const r = rec(); played = readDone();
  app.classList.remove('asleep'); $('play').hidden = true; $('hold').replaceChildren();
  home = makeHome(r, played); setScene(home.s); styleBanners(home); showReset(); say(florence(played));
  try { ambience.set({ people: 140, evening: home.hour >= 19 ? 1 : home.hour >= 18 ? 0.5 : 0, bubble: false, stage: has(6) ? 'brass' : null }); } catch (e) { /* no sound */ }
  if (from >= 0 && from < N) glideTo(from); else finishShow(); }
// the camera glides for about three seconds to the level's place while its mark appears, and then glides back; nothing can be clicked meanwhile
const lerpN = (a, b, k) => a + (b - a) * k, mixV = (a, b, k) => a.map((v, j) => lerpN(v, b[j], k));
function glide(to, sec) { const s = home.s, from = { eye: [...s.eye], at: [...s.at], fov: s.fov };
  return tw(sec, (k) => { const e = ease(k); s.eye = mixV(from.eye, to.eye, e); s.at = mixV(from.at, to.at, e); s.fov = lerpN(from.fov, to.fov, e); fit(); }); }
const wait = (sec) => tw(sec, () => {});
let glides = 0;
async function glideTo(i) { busy = true; document.body.classList.add('ff-gliding'); const me = ++glides, T0 = performance.now(), H = home;
  const b = H.ground.banners[LEVELS[i].key], p = b ? clothAt(b) : new THREE.Vector3(...HOME.at);
  const dir = [HOME.eye[0] - HOME.at[0], HOME.eye[1] - HOME.at[1], HOME.eye[2] - HOME.at[2]], len = Math.hypot(...dir), k = 18 / len, at = [p.x, Math.max(1, p.y - 2), p.z];
  const g = H.marks.groups[i]; if (g) g.scale.set(1, 0.001, 1);
  await wait(0.5); if (me !== glides) return;
  await glide({ eye: [at[0] + dir[0] * k, at[1] + dir[1] * k, at[2] + dir[2] * k], at, fov: HOME.fov }, 1.1); if (me !== glides) return;
  chime(); await tw(0.8, (q) => { if (g) g.scale.set(1, Math.max(0.001, ease(q)), 1); }); if (g) g.scale.set(1, 1, 1); if (me !== glides) return;
  window.game.halfway = true; await holdForPicture(); window.game.halfway = false;
  await wait(0.2); if (me !== glides) return;
  await glide({ eye: [...HOME.eye], at: [...HOME.at], fov: HOME.fov }, 1.1); if (me !== glides) return;
  window.game.lastGlide = (performance.now() - T0) / 1000; finishShow(); }
const holdForPicture = () => new Promise((go) => { if (!window.game.hold) return go(); const w = () => { if (!window.game.hold) go(); else setTimeout(w, 100); }; w(); });
function finishShow() { busy = false; document.body.classList.remove('ff-gliding'); if (!home) return; for (const g of Object.values(home.marks.groups)) g.scale.set(1, 1, 1);
  styleBanners(home); say(florence(played)); guardUntil = performance.now() + 600; window.game.homeShown++; music(); }

// ---- the banners answer the mouse: a banner that can be played opens its level; one not open yet flaps and Florence says what comes first -----------------
const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
function bannerAt(e) { if (!home) return -1; const r = canvas.getBoundingClientRect(); ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ptr, cam);
  const hits = LEVELS.map((L) => home.ground.banners[L.key]).filter(Boolean).map((b) => b.hit); const h = ray.intersectObjects(hits, false)[0]; if (!h) return -1;
  return KEYS.indexOf(h.object.userData.who && h.object.userData.who.id); }
let over = -1;
view.addEventListener('pointermove', (e) => { if (!home || playing >= 0) return; if (e.target !== canvas) { view.classList.remove('ff-hand'); over = -1; return; } const i = busy ? -1 : bannerAt(e);
  view.classList.toggle('ff-hand', i >= 0 && (isOpen(i) || has(i))); if (i !== over && i >= 0) { try { snd.flutter(true); } catch (er) { /* no sound */ } } over = i; });
view.addEventListener('click', (e) => { if (!home || playing >= 0 || busy || performance.now() < guardUntil) return; if (e.target !== canvas) return; const i = bannerAt(e); if (i >= 0) clickBanner(i); });

// ---- a sheet over the home view: "My discoveries" and "Start a new game" (PART-2-PLAN.md section 9.2). While one is open nothing behind it can be pressed ------
function quiet(on, only = false) { busy = on; document.body.classList.toggle('ff-sheet', on); if (only || !home) return; if (on) { plainBanners(); clearTimeout(sayTimer); ui({ step: '', say: [], tray: [], over: '' }); } else { styleBanners(home); say(florence(played)); showReset(); guardUntil = performance.now() + 400; } }
// yellow is kept for what can be pressed, so the banners are plain cloth while none of them answers
const plainBanners = () => LEVELS.forEach((L) => { const b = home.ground.banners[L.key]; if (b) { b.g.visible = true; b.state('cream'); } });
const free = () => home && !night && playing < 0 && !busy;
function showFound() { if (!free()) return; const o = { id: 'fest', rewards: mine(), D, names: NAMES }; if (!m.everComplete()) { myDiscoveries(o); return; }   // before the mission is finished it is the book alone, which has its own cover
  quiet(true); myDiscoveries({ ...o, onDone: () => quiet(false) }); }
async function startAgain() { if (!free()) return; quiet(true); if (!await askReplay({ id: 'fest', D, keys: CLEARS, onReplay: newGame })) quiet(false); }
// a new attempt: the postcard, the badge and the stamp stay (../../explorer/record.js). It begins at the gate, without the title, the world map and the flight
function newGame() { quiet(false, true); night = false; played = readDone(); open(0, 'at=arrive-1', true); }
// the postcard carries the emblem the child chose
const mine = () => ({ ...REWARDS, picture: POSTCARDS[emblemOf(rec())] || POSTCARDS.kite });

// ---- the night scene (PART-2-PLAN.md section 9.1): the finished festival at 21:30, with no name, no banner that answers and no words in the band ------------
function nightScene() { playing = -1; ended = -1; clearInterval(watcher); frame = null; app.classList.remove('asleep'); $('play').hidden = true; $('hold').replaceChildren(); night = true; quiet(true, true);
  clearTimeout(sayTimer); ui({ step: '', say: [], tray: [], over: '' }); home = makeHome(rec(), LEVELS.map((L, i) => i)); setScene(home.s); plainBanners();
  try { ambience.set({ people: 140, evening: 1, bubble: false, stage: 'brass' }); } catch (e) { /* no sound */ } music(); }

// ---- the ending, in the shared order (PART-2-PLAN.md section 7). It goes on from the part that was reached ---------------------------------------------------
let ending = false, waiting = null; const until = (what) => new Promise((res) => { waiting = { what, res }; });
async function runEnding() { if (ending) return; ending = true; window.game.ending = true;
  await closing({ id: 'fest', D, steps: {
    creative: () => new Promise((go) => { openStudio(go); }),
    debrief: () => { const p = until('debriefed'); open(6, 'seg=debrief', true); return p; },
    questions: () => { const p = until('asked'); if (playing !== 6) open(6, 'seg=debrief&at=q1', true); return p; },
    reveal: () => new Promise((go) => { nightScene(); breath({ sec: 0.5 }); reveal({ ...mine(), stamped: m.stamped(), onDone: () => go() }); }),
    farewell: () => { const p = until('next'); night = false; quiet(false, true); open(6, 'seg=farewell', true); return p; } } });
  ending = false; window.game.toWorld = true; if (!QS.has('stay')) location.href = WORLD; }

// ---- the Festival Studio, and the three choices of a finished game (PART-2-PLAN.md sections 8.8 and 9.3) -------------------------------------------------------
// the studio's own leave button and the round corner button do the same: in the ending they go on to the debrief, and otherwise back to the three choices
let studioDone = null;
function openStudio(done) { night = false; quiet(false, true); studioDone = done; open(STUDIO); }
function leaveStudio() { const go = studioDone; studioDone = null; if (go) go(); }
function choices() { nightScene(); finishedChoices({ id: 'fest', D, keys: CLEARS, rewards: mine(), names: NAMES, onCreate: () => openStudio(choices), onReplay: newGame, onMap: () => showHome() }); }

// ---- clicking a banner -------------------------------------------------------------------------------------------------------------------------
const counts = { decisions: 0, banners: 0 };
function clickBanner(i) { if (playing >= 0 || busy || performance.now() < guardUntil || !home) return; const b = home.ground.banners[LEVELS[i].key]; counts.banners++;
  if (!isOpen(i) && !has(i)) { try { snd.flutter(); } catch (e) { /* no sound */ } if (b && b.flap) b.flap(); say(whyLocked(i, played), 3500); return; }
  counts.decisions++; try { snd.flutter(); } catch (e) { /* no sound */ } busy = true;
  setTimeout(() => { busy = false; openFinale(i) || open(i); }, 350); }
// the finale's banner: the light show while this attempt is not complete, the waiting ending when it was left, and afterwards the whole finale by itself
function openFinale(i) { if (i !== 6) return false; if (endingWaits('fest')) runEnding(); else open(6, m.isComplete() ? '' : 'seg=show'); return true; }

// ---- playing a level ------------------------------------------------------------------------------------------------------------------------
// The level's own page in a frame that fills the page. Its address carries ?next= with the words of its last button (the finale's is W42, which leads to
// the world map), and speed and fx from this page's address. whole: the opening of a new game, with its title screen, world map and flight, and no round
// map button until the festival appears.
function open(i, extra = '', whole = false) { playing = i; ended = -1; if (i === 0) begun = false; try { ambience.stop(); } catch (e) { /* no sound */ } home = null; $('names').replaceChildren();
  const q = new URLSearchParams(); q.set('next', i === 6 ? W.toWorld : W.goOn); for (const k of ['speed', 'fx', 'plain', 'fps', 'disc']) if (QS.has(k)) q.set(k, QS.get(k));
  frame = document.createElement('iframe'); frame.title = i === STUDIO ? W.title : LEVELS[i].name; const f = frame; f.addEventListener('load', () => hearPress(f));
  const qs = [q.toString(), extra].filter(Boolean).join('&'); frame.src = `${i === STUDIO ? '../levels/7-festival-studio/index.html' : page(i)}${qs ? `?${qs}` : ''}`; $('hold').replaceChildren(frame);
  $('play').classList.toggle('whole', whole || i === 0); $('play').hidden = false; app.classList.add('asleep'); setScene(empty); music();
  clearInterval(watcher); watcher = setInterval(watch, 250); }
// while the opening shows its title screen, the world map or the flight, the page has no controls; the round map button comes when the festival appears
function watch() { if (playing !== 0 || !frame) return; try { const ph = frame.contentWindow.fest && frame.contentWindow.fest.phase;
  $('play').classList.toggle('whole', !ph || ['boot', 'title', 'map', 'flight', 'land'].includes(ph)); } catch (e) { /* not yet loaded */ } }
function levelEnded(i) { if (i < 0) return; ended = i; const d = readDone(); if (!d.includes(i)) writeDone([...d, i].sort((a, b) => a - b)); else writeDone(d); played = readDone(); }
// back to the home view: the frame is taken away, and the home view shows what the level added
function leave() { if (playing === STUDIO) { leaveStudio(); return; } if (playing < 0 || ending) return; if (playing === 6 && endingWaits('fest')) { runEnding(); return; } const was = playing; playing = -1; clearInterval(watcher); frame = null; showHome(ended === was ? was : -1); music(); }
addEventListener('message', (e) => { if (!frame || e.source !== frame.contentWindow || !isObj(e.data) || !e.data.festivalFrenzy) return;
  if (playing === STUDIO) { if (e.data.festivalFrenzy === 'left') leaveStudio(); return; }
  const i = byPart(e.data.part); if (i !== playing) return; const what = e.data.festivalFrenzy;
  if (what === 'complete' && i === 6) { levelEnded(6); if (!m.isComplete()) m.complete(D); return; }   // the final challenge ends with the light show
  if (what === 'end' || what === 'next') levelEnded(i);
  if (ending) { if (waiting && waiting.what === what) { const w = waiting; waiting = null; w.res(); } return; }
  if (what === 'next') { if (e.data.part === 'show') { runEnding(); return; }
    if (i === 6) { window.game.toWorld = true; if (!QS.has('stay')) location.href = WORLD; return; }
    leave(); } });
// an empty scene that costs nothing to draw, behind a level while it is played
const empty = (() => { const s = newScene(10, {}); Object.assign(s, { eye: [0, 3, 10], at: [0, 3, 0], fov: 40, still: true }); return s; })();

// ---- music ------------------------------------------------------------------------------------------------------------------------------------------
let heard = false;
const tune = () => (playing < 0 || playing === STUDIO ? MUSIC.home : MUSIC.levels[playing]);
// how full the music is (docs/redesign/engagement/BUILD-PLAN.md, section 2.19): far off until the child's first press in the opening, then fuller as levels are finished,
// and at its fullest from the fourth finished level, in the ending and on a finished meadow. The opening is not counted as a level
let begun = false;
function fullness() { const n = played.filter((i) => i > 0).length; stage(ending || n >= 4 || (n === 0 && playing !== 0 && m.everComplete()) ? 3 : !begun && !n && (playing === 0 || !played.length) ? 0 : n >= 2 ? 2 : 1); }
const begins = () => { if (playing !== 0 || begun) return; begun = true; fullness(); };
// the voices of the meadow, on the meadow itself
let voices = null;
function crowdBed() { const on = heard && playing < 0 && !!home; if (on && !voices) voices = bed('crowd'); if (!on && voices) { voices.stop(); voices = null; } }
function music() { fullness(); crowdBed(); if (!heard) return; const m = tune(); if (m) playPiece(m.piece, m.vol); else stopMusic(); }
const first = () => { if (heard) return; heard = true; setTimeout(music, 50); };
addEventListener('pointerdown', first, true);
function hearPress(f) { try { f.contentWindow.addEventListener('pointerdown', first, true); f.contentWindow.addEventListener('pointerdown', begins, true); } catch (e) { /* the music starts on the next press on the home view */ } }
document.addEventListener('visibilitychange', () => hush(document.hidden));

// ---- what the play script reads ---------------------------------------------------------------------------------------------------------------------
const rectMid = (el) => { if (!el || !el.offsetParent) return null; const q = el.getBoundingClientRect(); if (!q.width) return null; return [Math.round(q.left + q.width / 2), Math.round(q.top + q.height / 2)]; };
window.game = { LEVELS, counts, homeShown: 0, hold: false, halfway: false, lastGlide: 0, toWorld: false, ending: false, mission: m, get night() { return night; },
  record: () => { try { return localStorage.getItem(record.KEY); } catch (e) { return 'cannot be read'; } },
  steps: () => { try { return localStorage.getItem(GAME_KEY); } catch (e) { return null; } },
  get played() { return [...played]; }, get playing() { return playing; }, get ended() { return ended; }, get busy() { return busy; },
  // true once a click on a banner would be heard: the home view is shown, nothing moves and the short guard after it appeared has passed
  get ready() { return !!home && playing < 0 && !busy && performance.now() >= guardUntil; },
  say: () => ($('say') ? $('say').innerText.replace(/\s+/g, ' ').trim() : ''),
  bannerState: () => (home ? LEVELS.map((L, i) => (has(i) ? 'played' : i === firstOpen() ? 'next' : isOpen(i) ? 'open' : 'cream')) : []),
  names: () => (home ? home.names.map((e) => (e.hidden ? null : (() => { const q = e.getBoundingClientRect(); return [Math.round(q.left), Math.round(q.top), Math.round(q.right), Math.round(q.bottom)]; })())) : []),
  targets: () => { const t = {}; if (home && playing < 0) LEVELS.forEach((L, i) => { t[`banner${i}`] = bannerScreen(i); });
    for (const b of document.querySelectorAll('#play .press-corner-btn')) { const m = rectMid(b); if (m) t.home = m; }
    for (const b of document.querySelectorAll('.view .press-corner-btn')) { const m = rectMid(b); if (m) t[W.world] = m; }
    for (const b of document.querySelectorAll('#corner .btn')) { const k = b.textContent.trim(), m = rectMid(b); if (m || !t[k]) t[k] = m; }
    return t; },
  music: () => ({ heard, on: musicOn(), now: musicNow(), want: tune() }), tune: () => ({ loudness: loudness(), playing: musicNow(), state: musicState(), voices: !!voices }),
  // the screen box of each banner's cloth (for the checks of the home view)
  bannerBoxes: () => { if (!home) return []; const r = canvas.getBoundingClientRect(); return LEVELS.map((L) => { const b = home.ground.banners[L.key]; if (!b) return null; b.cloth.updateMatrixWorld(true); const g = b.cloth.geometry; g.computeBoundingBox(); const bb = g.boundingBox, xs = [], ys = [];
    for (const x of [bb.min.x, bb.max.x]) for (const y of [bb.min.y, bb.max.y]) { const v = new THREE.Vector3(x, y, 0).applyMatrix4(b.cloth.matrixWorld); const [px, py] = project(v.x, v.y, v.z, r); xs.push(px); ys.push(py); }
    return { id: L.key, x0: Math.round(Math.min(...xs)), y0: Math.round(Math.min(...ys)), x1: Math.round(Math.max(...xs)), y1: Math.round(Math.max(...ys)) }; }); } };

// ---- the beginning -------------------------------------------------------------------------------------------------------------------------
// the ready-made record when levels 0 to n-1 are done (the finale brief's ready-made record), for ?map= and ?step=
const FIELDS = ['emblem', 'lineup', 'routes', 'bubble', 'viral', 'fake'];
function readyBefore(n) { record.clearAll(); for (let k = 0; k < Math.min(n, FIELDS.length); k++) record.writeField(FIELDS[k], JSON.parse(JSON.stringify(READY[FIELDS[k]]))); writeDone(Array.from({ length: n }, (_, k) => k)); }
const jump = QS.has('step') ? Math.floor(+QS.get('step')) : NaN, mapAt = QS.has('map') ? Math.floor(+QS.get('map')) : NaN;
if (jump >= 0 && jump < N) { readyBefore(jump); played = readDone(); setScene(empty); open(jump, QS.get('part') || (jump === 6 ? 'seg=show' : ''), jump === 0); }
else if (mapAt >= 0 && mapAt < N) { if (!QS.has('keep')) readyBefore(mapAt + 1); showHome(); }
else if (QS.get('finale') === '1') { played = readDone(); showHome(); setTimeout(() => { if (playing < 0) open(6, 'seg=show'); }, 1200); }
else begin();
// what the game does when it opens (PART-2-PLAN.md section 9.3)
async function begin() { played = readDone();
  // a child who finished the game before there were rewards gets the ending and the reveal. (everComplete() also goes by the list of finished steps, so the
  // question here is whether a finish has ever been written into the rewards)
  if (has(6) && !(m.rewards() || {}).once && !m.isComplete()) m.complete(D);
  if (QS.get('open') === 'create' && m.everComplete()) { openStudio(choices); return; }
  if (QS.get('open') === 'replay' && m.everComplete()) { nightScene(); const yes = await askReplay({ id: 'fest', D, keys: CLEARS, onReplay: newGame }); if (yes) return; played = readDone(); }
  if (endingWaits('fest') || (m.isComplete() && m.stage() === 'farewell')) { setScene(empty); runEnding(); return; }
  // a finished game, with nothing of a new attempt played yet, meets the three choices
  if (m.everComplete() && (m.isComplete() || (!played.length && !m.briefed()))) { choices(); return; }
  if (played.includes(0)) { showHome(); return; }
  // nothing of this attempt has been played: a later attempt begins at the gate; a first one after the offer of the introduction to a new player
  night = false; quiet(false, true); home = null; setScene(empty); if (m.attempt() > 1) { open(0, 'at=arrive-1', true); return; }
  document.body.classList.add('ff-sheet'); await offerStartHere({ name: W.title, then: location.href }); document.body.classList.remove('ff-sheet'); open(0, '', true); }
start();
