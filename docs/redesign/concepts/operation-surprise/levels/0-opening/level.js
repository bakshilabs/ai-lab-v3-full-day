// Operation Surprise, level 0: the opening, "We just won't tell Nook" (BRIEF.md). It is built on the shared world files (../../../world/), the
// journey's world map (../../../city-streets/journey/world.js), the game's shared house (../../house/) and the level kit.
// Everything happens in ONE scene: the house stands at the origin, and the world map is a group turned half a turn and moved (route.js) so that
// the map's plot of Operation Surprise lies under the house. The house is built only when the child presses the sign on the world map (never
// behind the title), and it takes the map's place as the bakery's van turns into Lantern Lane.
// Every sentence comes from the brief or ../../WORDS-WRITTEN.md (W1, W2, W3, W13, W14 and W15); the two words on the test plates are listed in
// ../../game/NEW-WORDS.md.
//   ?at= title map ride arrive told-1 told-2 told-3 colour colour-chosen clue vision-1 vision-2 vision-3 look test test-door test-gate glass end
//   ?speed=N plays the animations faster (for checking only); ?next=<words> names the last button inside the joined game;
//   ?journey=off (with no ?at=) begins on the porch without the title, the map and the ride, and writes the record: a replay (game/PART-2-PLAN.md, section 4);
//   ?record=ready|none never writes to the device; ?disc is read by the discovery module.
import '../../../level-kit/shell.js';
import { btn, says, setTray, setPlace, ui } from '../../../level-kit/shell.js';
import { THREE, newScene, setScene, start, QS, tw, wait, view, cam, drawSky, plate, SPEED } from '../../../level-kit/stage.js';
import { beep, jingle } from '../../../level-kit/sound.js';
import { pages, hold, point, ghost } from '../../../instruct/instruct.js';
import { glass } from '../../../discovery/discovery.js';
import { cornerButton } from '../../../pressable/pressable.js';
import { buildWorld } from '../../../city-streets/journey/world.js';
import { worldState } from '../../../world/state.js';
import { chapterSigns, MAP2, SIGN_AT2 } from '../../../world/signs2.js';
import { arrive as arriveMap, mapLook } from '../../../world/arrive.js';
import { titleBeat } from '../../../world/title.js';
import { DISCOVERIES } from '../../house/discoveries.js';
import { buildHouse } from '../../house/house.js';
import { buildFolk } from '../../house/folk.js';
import { HOURS, PARTY } from '../../house/layout.js';
import { makeHat } from '../../house/hat.js';
import { makeVision } from '../../house/vision.js';
import { makeSaid, bubble } from '../../house/said.js';
import { makeAlive } from '../../house/alive.js';
import { sound, ambience } from '../../house/house-sound.js';
import { heldBreath } from '../../house/tune.js';
import { CARDS, PALE } from '../../house/nook.js';
import { load, save } from '../../house/record.js';
import { REWARDS } from '../../game/rewards-data.js';
import { briefing } from '../../../explorer/briefing.js';
import { MAP_ROT, MAP_POS, toScene3, STOP, OPEN, BAKERY, TIMES, path, drive, rideCam } from './route.js';
import { basket, bunting, bicycle, balloons, walkie, bakery, COLOURS } from './props.js';

const PART = '0-opening', RAW_AT = QS.get('at'), NEXT = QS.get('next'), FRAMED = (() => { try { return window.parent !== window; } catch (e) { return true; } })();
const STEPS = ['title', 'map', 'ride', 'arrive', 'told-1', 'told-2', 'told-3', 'colour', 'colour-chosen', 'clue', 'vision-1', 'vision-2', 'vision-3', 'look', 'test', 'test-door', 'test-gate', 'glass', 'end'];
// the title shows only on a new game: a game part-way through on this device starts on the world map
const begun = (() => { const r = load(); return !!(r.colour || r.opening); })();
let at = STEPS.includes(RAW_AT) ? RAW_AT : 'title'; if (!RAW_AT && begun) at = 'map';
const PORCH = !RAW_AT && QS.get('journey') === 'off'; if (PORCH) at = 'arrive';
const JOURNEY = ['title', 'map', 'ride'].includes(at), WRITE = !RAW_AT || JOURNEY;
// a step after the first clue opens quickly: the clue lands at once
const FAST = !JOURNEY && !['arrive', 'told-1', 'told-2', 'told-3', 'colour', 'colour-chosen', 'clue'].includes(at);
// what the record keeps for each device card opened (the brief's ready-made value names Peep and the gate)
const REC_NAME = { peep: 'peep', porchLamp: 'lamp', doormat: 'doormat', gateSensor: 'gate', letterbox: 'letterbox' };
setPlace({ number: 9, town: 'Operation Surprise', level: 'We just won’t tell Nook', label: '' });
document.body.classList.add('o0');

// ---- the words: the brief's own, and WORDS-WRITTEN.md W1, W2, W3, W13, W14 and W15 -----------------------------------------------------------
const W = {
  game: 'Operation Surprise', sign: 'Ride to Florence’s house',
  map: 'Click the sign for Operation Surprise. The bakery’s van will take you to my house.',                                    // W1
  skip: 'Skip the ride',                                                                                                         // W2
  houseMap: 'Back to the map of the house',                                                                                      // W3
  ride1: 'Today you are riding in the Honeycrumb Bakery’s van. It will take us through Eco Town to my house.',                   // W13
  ride2: 'The birthday cake is in a tall white box inside this van. It is a secret. Keep it in mind.',
  arrive: 'Here we are at my house. The cake is safe in its box, so now we can get ready.',   // WORDS-WRITTEN.md, "Proud test, round 1", P2 (PROUD-PLAN item 5c)
  dad1: 'Anything I should know, Nook?', nook: 'Rain at four o’clock. The milk is running low. Have a lovely day!', dad2: 'Thanks, Nook.',
  told1: 'That is Dad. It is his birthday today.',
  told2: 'And that voice is Nook, the helper of my house. Nook tells the family anything it thinks is useful.',
  told3: 'I am in on the secret, and I will not tell.',
  plan: 'Surprise party. Six o’clock. In the old Sun Room. Nook must not find out, or Nook will tell Dad. So here is the plan: we just won’t tell Nook.',
  colourAsk: 'First, choose the party’s colour. Click a roll of bunting.',
  colourIs: (name) => `${name} is now the colour of the party. Click another roll if you want to change it. Press “Next” when you are happy.`,   // W14
  granny: 'Good choice. I shall start on the hats.',
  nobody: 'But nobody told it!',
  vis1: 'Nobody told Nook. Peep saw.',
  vis2: 'I built this house, so I can show you what each thing in it can sense. Press Sensor Vision.',
  vis3: 'Click anything with a ring to see what it senses and what it keeps.',
  after2: 'Each thing senses something different. Teddy has a second bunch of balloons in the van. Which way should he bring them in?',
  which: 'Front door or garden gate?', door: 'Front door', gate: 'Garden gate',
  door2: 'Peep saw balloons again. Nook already holds that clue, so nothing new was added. Still, Peep saw.',
  gate2: 'The gate only knows that something moved. That tells Nook nothing about a party, so the hat did not change.',
  other: 'Try the other way', next: 'Next',
  juno1: 'So it is not about telling. It is about what the house can see.', juno2: 'Operation Surprise starts now. First job: the cake.',
  glass: 'This is my discovery glass. It fills a little each time you find out something about how the house works. Every discovery is kept in a book on the map of the house.',   // W15
  end: 'The cake is still cold in the van. Let us find a way to bring it in.', start: 'Start Operation Surprise',
};
const NAMES = { coral: 'Coral', teal: 'Teal', violet: 'Violet', green: 'Leaf green' };
const RING_ORDER = ['peep', 'porchLamp', 'doormat', 'gateSensor', 'letterbox'];

// ---- the state, the counts and what the play script reads -----------------------------------------------------------------------------------
const rec0 = load();
const ST = { step: at, phase: 'boot', colour: rec0.colour || null, built: false, looked: [], second: null, tried: new Set(), visionByChild: false, busy: false, skipped: false, amb: false, slowBlink: false, waiting: false };
const C = { moveOn: 0, pages: 0, decisions: 0, longestWait: 0, firstAction: null, ride: 0, t0: null, cam: { maxTurn: 0 } };
const waited = (sec) => { C.longestWait = Math.max(C.longestWait, Math.round(sec * 10) / 10); };
const firstAct = () => { if (C.firstAction === null && C.t0 !== null) C.firstAction = Math.round((performance.now() - C.t0) / 100) / 10; };
document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-instruct="next"], [data-instruct="last"], [data-instruct="hold"], [data-o0="next"]'); if (b) { C.pages++; firstAct(); } }, true);
const tell = (what) => { try { if (FRAMED) window.parent.postMessage({ operationSurprise: what, part: PART }, '*'); } catch (e) { /* played by itself */ } };
const seenRide = () => { try { return localStorage.getItem('opsurprise.ride.seen') === '1'; } catch (e) { return false; } };
const markRide = () => { try { localStorage.setItem('opsurprise.ride.seen', '1'); } catch (e) { /* the level still plays */ } };
const snd = (name, ...a) => { try { if (sound[name]) sound[name](...a); } catch (e) { /* sound is a nicety */ } };
const record = () => { const r = load(); return { colour: r.colour, opening: r.opening }; };
window.surprise = { get step() { return ST.step; }, get phase() { return ST.phase; }, record, counts: C, part: PART, targets: {}, state: ST, get built() { return ST.built; } };

// ---- the scene ------------------------------------------------------------------------------------------------------------------------------
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k, mix3 = (p, q, k) => p.map((v, i) => v + (q[i] - v) * k);
const smooth = (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); }, ease = (k) => k * k * (3 - 2 * k);
const s = JOURNEY ? newScene(330, mapLook(null)) : newScene(60);
Object.assign(s, { still: true, minAspect: 1.7, bloom: 0.4, ao: 0.6 });
if (JOURNEY) { mapLook(s, { drawSky, THREE }); cam.far = 2400; }
if (!JOURNEY) Object.assign(s, { eye: OPEN.eye.slice(), at: OPEN.at.slice(), fov: OPEN.fov });
s.viewH = view.clientHeight;

// ---- the world map, turned and moved so that the map's plot of Operation Surprise lies under the house ------------------------------------------
const MAPV = { eye: toScene3(MAP2.eye), at: toScene3(MAP2.at), fov: MAP2.fov };
const MAPDIR = (() => { const d = mapLook(null).sun; return new THREE.Vector3(-d[0], d[1], -d[2]).normalize(); })();
let wg = null, world = null, WS = null, signs = {}, dest = null, arr = null, title = null, arrived = false, shop = null;
let HLOOK = null, lookK = -1, skyK = -1;
if (JOURNEY) {
  wg = new THREE.Group(); wg.rotation.y = MAP_ROT; wg.position.set(MAP_POS[0], 0, MAP_POS[1]); s.g.add(wg);
  WS = worldState('surp');
  // the map lays plain ground under the plot of Operation Surprise (squares -17 to -9 by 9 to 15), where the house stands once it is built
  const modelled = (ix, iz) => (ix >= -17 && ix <= -9 && iz >= 9 && iz <= 15 ? 'land' : null);
  world = buildWorld(wg, { done: WS.done, streets: true, modelled });
  const AT2 = Object.fromEntries(Object.entries(SIGN_AT2).map(([id, p]) => [id, toScene3(p)]));
  ({ signs, dest } = chapterSigns({ s, plate, state: WS, at: AT2 }));
  if (dest) { const em = dest.el.querySelector('em'); if (em) em.textContent = W.sign; dest.el.onclick = () => setOff(); }
  Object.assign(s, MAPV);
  sunAround(-58, 81, 360, 0, true);
  shop = bakery(s.g, BAKERY[0], BAKERY[1], 0);
}
function lookNow() { return { sunC: s.sun.color.clone(), sunI: s.sun.intensity, hemiC: s.hemi.color.clone(), hemiG: s.hemi.groundColor.clone(), hemiI: s.hemi.intensity,
  fogC: s.scene.fog ? s.scene.fog.color.clone() : new THREE.Color('#dff1f7'), fogD: s.scene.fog ? s.scene.fog.density : 0.0003, bloom: s.bloom, ao: s.ao }; }
const MAPLOOK = lookNow(), MAPSKY = mapLook(null).skies[0];
function applyLook(k) { if (!HLOOK) return; const A = MAPLOOK, B = HLOOK; s.sun.color.copy(A.sunC).lerp(B.sunC, k); s.sun.intensity = lerp(A.sunI, B.sunI, k);
  s.hemi.color.copy(A.hemiC).lerp(B.hemiC, k); s.hemi.groundColor.copy(A.hemiG).lerp(B.hemiG, k); s.hemi.intensity = lerp(A.hemiI, B.hemiI, k);
  if (s.scene.fog) { s.scene.fog.color.copy(A.fogC).lerp(B.fogC, k); s.scene.fog.density = lerp(A.fogD, B.fogD, k * k); } s.bloom = lerp(A.bloom, B.bloom, k); s.ao = lerp(A.ao, B.ao, k);
  if (Math.abs(k - skyK) > 0.05 || (k === 1 && skyK !== 1) || (k === 0 && skyK !== 0)) { skyK = k; const sky = MAPSKY.map((c, i) => '#' + new THREE.Color(c).lerp(new THREE.Color(HLOOK.sky[i]), k).getHexString()); drawSky(0, 0, [sky, sky, sky]); } }
// the sun and its shadow camera round a place: the map's direction (k = 0) or the house's morning (k = 1)
function sunAround(cx, cz, half, k, big = false) { const d = MAPDIR.clone().lerp(HLOOK ? HLOOK.dir : MAPDIR, k).normalize(), sc = s.sun.shadow.camera, far = big ? 140 : 120, kk = big ? half / 62 : 1;
  s.sun.target.position.set(cx, 0, cz); s.sun.target.updateMatrixWorld(); s.sun.position.set(cx + d.x * far * kk, d.y * far * kk, cz + d.z * far * kk);
  if (Math.abs(sc.right - half) > 0.5) { Object.assign(sc, { left: -half, right: half, top: big ? half * 0.75 : half, bottom: big ? -half * 0.75 : -half, near: 1, far: big ? 200 * kk : 300 }); sc.updateProjectionMatrix(); } }

// ---- the van: a copy of the house's van that rides from the map to the drive (the house's own van is hidden) -------------------------------------
let van = null, vanBody = null, TOKEN = 5;
function makeVan(src) { const v = src.clone(true); v.rotation.set(0, 0, 0); v.position.set(0, 0, 0); s.g.add(v);
  v.visible = true;   // PROUD-PLAN round 4, item 8: the house's own van is hidden just before this copy is made, and the copy was hidden with it, so the copy is shown here
  // the door of the cold cupboard is closed for the ride, and the van keeps its own wheels to turn
  for (const c of v.children) if (c.isGroup && Math.abs(c.rotation.y + 1.6) < 0.01) c.rotation.y = 0;
  v.userData.wheels = v.children.filter((c) => c.isMesh && c.geometry && c.geometry.type === 'CylinderGeometry' && Math.abs(c.rotation.z - Math.PI / 2) < 0.01);
  v.userData.toy = 'van'; return v; }
const placeVan = (d) => { const p = path.at(d); van.position.set(p.x, 0, p.z); van.rotation.y = p.h + Math.PI / 2; return p; };

// ---- the house, the people and the things of the opening, built at the press on the sign (or at once for a step on the porch) ----------------------
let house = null, folk = null, hat = null, vision = null, said = null, alive = null, dev = null, bk = null, lapBunting = null, bikes = [], bunch = null, bunch2 = null, talkie = null;
let colourKey = ST.colour || 'teal';
function buildAll() {
  if (ST.built) return; ST.built = true;
  const keep = JOURNEY ? lookNow() : null;
  house = buildHouse(s, { hour: HOURS.opening, open: 'none', colour: colourKey });
  // the house's morning (its sky is the one house/sky.js gives for 10:00), kept so that the ride can move from the map's light to it; then the
  // map's light is put back
  HLOOK = { ...lookNow(), sky: ['#5b9de0', '#a8d2f1', '#fbe2bd'], dir: s.sun.position.clone().normalize() };
  if (JOURNEY) { s.sun.color.copy(keep.sunC); s.sun.intensity = keep.sunI; s.hemi.color.copy(keep.hemiC); s.hemi.groundColor.copy(keep.hemiG); s.hemi.intensity = keep.hemiI;
    if (s.scene.fog) { s.scene.fog.color.copy(keep.fogC); s.scene.fog.density = keep.fogD; } drawSky(0, 0, [MAPSKY, MAPSKY, MAPSKY]); skyK = 0; }
  dev = house.devices; folk = buildFolk(house.root, { colour: colourKey }); house.van.visible = false;
  van = makeVan(house.van); placeVan(0); if (JOURNEY) van.scale.setScalar(TOKEN);
  said = makeSaid(view); alive = makeAlive(house, folk, { sound });
  hat = makeHat(view, { colour: colourKey, n: 0 }); hat.el.style.display = 'none';
  vision = makeVision(house, s, { into: view, onCard: () => {}, onWake: (id, on) => { refreshRings(); if (on && rings[id] && !rings[id].hidden) vision.pop(rings[id]); } }); vision.el.style.display = 'none'; vision.button.dataset.instructTry = ''; vision.button.dataset.pressShine = 'no';
  vision.button.addEventListener('click', () => { if (vision.on) { ST.visionByChild = true; snd('visionOn'); } else snd('visionOff'); refreshRings(); });
  // the people of the porch (house/demo.js 'opening'), and Dad and Mum with their bicycles in front of the house
  const F = folk;
  F.granny.show().atPlan(24.95, 7.75, 0, 0.2).face(Math.PI / 2).pose('sit').expr('smile'); knit(true);
  F.juno.show().atPlan(27.1, 7.95, 0, 0.02).face(faceCam(F.juno)).pose('clip').expr('smile');
  F.teddy.show().atPlan(28.35, 7.85, 0, 0.02).face(faceCam(F.teddy)).pose('stand').expr('grin');
  F.dad.show().at(2.5, 0.05, 13.1).face(Math.PI / 2).pose('hold').expr('smile');
  F.mum.show().at(3.3, 0.05, 12.95).face(Math.PI / 2).pose('hold').expr('smile');
  bikes = [bicycle(house.root, '#2f5fa8'), bicycle(house.root, '#b0507a')]; placeBikes();
  // Granny Wren's basket on a stool at her right hand, the bunting she lets run out, and Teddy's balloons
  bk = basket(house.root, -0.82, 12.62, 0.3); bk.root.rotation.y = 0.12;
  for (const r of bk.rolls) r.roll.userData.toy = 'basket';
  lapBunting = bunting(house.root, [-1.62, 1.28, 12.95], [-1.05, 0.62, 14.05], PARTY[colourKey], 11, 0.22); lapBunting.set(0);
  bunch = balloons(F.teddy.arms[0].hand, PARTY[colourKey]); bunch.root.position.set(0, -0.1, 0.05); bunch.root.visible = false;
  for (const m of bunch.root.children) m.userData.toy = 'balloon';
  bunch2 = balloons(van, PARTY[colourKey]); bunch2.root.position.set(-0.4, 0.5, -1.4); bunch2.root.scale.setScalar(0.8);
  talkie = walkie(F.juno.arms[0].hand); talkie.root.position.set(0, -0.2, 0.08); talkie.root.visible = false;
  // the roll Granny Wren holds up, between her two hands
  heldRoll = new THREE.Group(); F.granny.arms[0].hand.add(heldRoll); heldRoll.position.set(0.3, -0.1, 0.06);
  const hr = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.3, 20), new THREE.MeshLambertMaterial({ color: PARTY[colourKey] })); hr.rotation.z = Math.PI / 2; hr.castShadow = true; heldRoll.add(hr); heldRoll.visible = false;
  // the opening's own toy: the basket (the van becomes one when it has stopped)
  bk.root.userData.toy = 'jar';
}
let heldRoll = null;
const faceCam = (p) => Math.atan2(OPEN.eye[0] - p.root.position.x, OPEN.eye[2] - p.root.position.z);
function knit(on) { const g = folk.granny; if (!on) return; g.arms[0].rotation.set(-0.95, 0, 0.35); g.arms[1].rotation.set(-0.95, 0, -0.35); }
// each bicycle stands at its rider's left side, pointing the same way (the side away from the van)
function placeBikes() { const F = folk; [[F.dad, bikes[0]], [F.mum, bikes[1]]].forEach(([p, b]) => { const r = p.root, a = r.rotation.y; b.root.position.set(r.position.x - Math.cos(a) * 0.45, 0, r.position.z + Math.sin(a) * 0.45); b.root.rotation.y = a; }); }
// the porch step is higher than the drive
const groundY = (x, z) => (Math.abs(x) < 2.4 && z > 11.9 && z < 13.8 ? 0.32 : z <= 11.9 && Math.abs(x) < 2.4 ? 0.3 : 0.05);

// ---- the layer over the picture: things that can be pressed and plain white words ------------------------------------------------------------------
const layer = document.createElement('div'); layer.className = 'o0-layer'; view.append(layer);
const el = (tag, cls, html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
let tracked = [];
function track(e, where, o = {}) { const t = { el: e, where, dx: o.dx || 0, dy: o.dy || 0, edge: o.edge || 0 }; tracked.push(t); if (!e.parentNode) layer.append(e); placeT(t); return e; }
function untrack(e) { tracked = tracked.filter((t) => t.el !== e); e.remove(); }
function scr(p) { if (!p) return null; const v = p.clone().project(cam); if (v.z > 1) return null; return [(v.x + 1) / 2 * view.clientWidth, (1 - v.y) / 2 * view.clientHeight]; }
const toPage = (q) => { const r = view.getBoundingClientRect(); return [r.left + q[0], r.top + q[1]]; };
function placeT(t) { let q = scr(t.where()); if (!q) { t.el.style.display = 'none'; return; } t.el.style.display = '';
  if (t.edge) q = [clamp(q[0], t.edge, view.clientWidth - t.edge), clamp(q[1], t.edge + 60, view.clientHeight - t.edge)];
  t.el.style.left = `${q[0] + t.dx}px`; t.el.style.top = `${q[1] + t.dy}px`; }
const wp = (o, dy = 0) => { const v = new THREE.Vector3(); o.getWorldPosition(v); v.y += dy; return v; };
const devAt = (id) => () => (dev && dev[id] ? dev[id].anchor.clone() : null);
// a ring for point(), wholly inside the picture (page pixels)
function ringAt(where, r) { const v = typeof where === 'function' ? where() : where, q = scr(v); if (!q) return null; const vw = view.clientWidth, vh = view.clientHeight, m = r + 6;
  return { ...((p) => ({ x: p[0], y: p[1] }))(toPage([clamp(q[0], m, vw - m), clamp(q[1], m, vh - m)])), r }; }
const headOf = (id, dy = 0.08) => () => { const p = folk[id]; return p && p.root.visible ? scr(p.headTop().add(new THREE.Vector3(0, dy, 0))) : null; };

// one bubble at a time, above its speaker's head (Nook's under the porch lamp)
let bub = null;
function speak(who, text, ms = 0) { hush(); const anchor = who === 'nook' ? nookAt : headOf(who); const b = bubble(view, { who, text, at: anchor }); bub = b; b.who = who;
  if (who === 'nook') nookB = b; if (ms) setTimeout(() => { if (bub === b) hush(); }, ms / SPEED); return b; }
function hush() { if (bub) bub.remove(); bub = null; nookB = null; }
let nookB = null;
const nookAt = () => { const q = scr(new THREE.Vector3(-1.4, 2.62, 12.9)); if (!q) return null; const h = nookB ? nookB.el.offsetHeight : 80; return [Math.max(170, q[0] - 60), q[1] + h + 24]; };

// the rolls of bunting: round, empty buttons over the yellow plates (the plate is the yellow), and each roll's name under it in white words
const rollBtns = {}, rollNames = {};
function makeRollButtons() { for (const r of bk.rolls) { const b = el('button', 'o0-roll'); b.type = 'button'; b.setAttribute('aria-label', NAMES[r.key]); b.dataset.pressShine = 'no'; b.dataset.pressOwn = ''; b.dataset.roll = r.key;
    b.onclick = () => chooseColour(r.key); b.onpointerenter = () => { r.lift = 1; snd('tick'); };
    track(b, () => wp(r.g, 0.16)); rollBtns[r.key] = b;
    const n = el('div', `o0-name os-tell${COLOURS.indexOf(r.key) % 2 ? ' low' : ''}`); n.textContent = NAMES[r.key]; track(n, () => wp(r.g, -0.02)); rollNames[r.key] = n; } }   // PROUD-PLAN item 5d: every other name a row lower
function dropRollButtons() { for (const k of COLOURS) { if (rollBtns[k]) untrack(rollBtns[k]); if (rollNames[k]) untrack(rollNames[k]); } }

// the rings on the devices while Sensor Vision is on (the house's own 3D rings are hidden; these can be pressed); the gate sensor stands outside
// the picture to the right, so its ring stands at the right edge, level with it
const rings = {};
function makeRings() { for (const id of RING_ORDER) { const b = el('button', `o0-ring${id === 'letterbox' ? ' grey' : ''}`); b.type = 'button'; b.dataset.ring = id; b.dataset.pressShine = 'no';
    b.setAttribute('aria-label', id); b.onclick = () => openCard(id); b.hidden = true; track(b, devAt(id), { edge: id === 'gateSensor' ? 44 : 0 }); rings[id] = b; } }
function refreshRings() { const on = vision && vision.on && ['look', 'test', 'test-door', 'test-gate'].includes(ST.step) && !ST.busy; for (const [id, b] of Object.entries(rings)) { b.hidden = !on || !vision.awake(id); b.classList.toggle('done', ST.looked.includes(id)); }   // OS-5: each ring comes with the wave
  markNext(); }

// ---- every picture --------------------------------------------------------------------------------------------------------------------------
let lastT = 0, jT = -1, going = false, worldOn = JOURNEY, humT = 0, rayT = 0;
const T_RIDE = TIMES.dive, T_STOP = TIMES.dive + TIMES.ride, C0 = rideCam(0), DIR0 = new THREE.Vector3();
let lastHead = null;
s.tick = (t) => { const dt = lastT ? Math.min(0.1, t - lastT) : 0; lastT = t; s.viewH = view.clientHeight;
  if (world) world.tick(t); if (arr) arr.tick(t, dt);
  if (going && jT >= 0) rideStep(dt);
  if (shop) shop.wave(t, ST.phase === 'ride' && van && van.position.distanceTo(new THREE.Vector3(BAKERY[0], 0, BAKERY[1])) < 46);
  if (house) { house.tick(t, dt); folk.tick(t, dt);
    if (dev) for (const d of Object.values(dev)) if (d.ring) d.ring.visible = false;
    if (ST.slowBlink && dev && dev.porchLamp) dev.porchLamp.lamp.blink((1 - Math.cos(t * 1.6)) / 2);
    if (bk) for (const r of bk.rolls) { r.lift = Math.max(0, r.lift - dt * 2.5); if (!r.held) r.roll.position.y = 0.035 + Math.sin(r.lift * Math.PI) * 0.06; }
    for (const f of tickers) f(t, dt); }
  // the camera's turn in degrees a second, measured for the play script (rule: never more than 40)
  if (going) { cam.getWorldDirection(DIR0); const h = Math.atan2(DIR0.x, DIR0.z); if (lastHead !== null && dt > 0) { let d = h - lastHead; d -= Math.PI * 2 * Math.round(d / (Math.PI * 2)); C.cam.maxTurn = Math.max(C.cam.maxTurn, Math.round(Math.abs(d) * 180 / Math.PI / dt)); } lastHead = h; }
  for (const tr of tracked) placeT(tr); publish(); };
const tickers = [];

// ---- the journey: the dive from the map, and the ride --------------------------------------------------------------------------------------------
function setOff() { if (going || (title && !title.gone) || ST.phase !== 'map') return; if (arr && !arr.over) arr.finish(); going = true; C.moveOn++; ST.step = 'ride'; ST.phase = 'ride';
  if (dest) dest.el.classList.remove('tap'); for (const p of Object.values(signs)) p.hide = true; snd('bell');
  buildAll(); house.root.visible = false; applyLook(0); jT = 0; ST.rideT0 = performance.now();
  says([W.ride1]); setTray(seenRide() ? [skipBtn()] : []);
  setTimeout(() => { if (ST.phase === 'ride') says([W.ride2]); }, 6000 / SPEED); }
function skipBtn() { const b = btn(W.skip, 'sun small skip', skipRide); b.dataset.pressShine = 'no'; b.dataset.pressOwn = ''; return b; }
function showWorld(on) { worldOn = on; if (wg) wg.visible = on; if (shop) shop.root.visible = on; }
function rideStep(dt) { jT += dt * SPEED; const t = jT;
  if (t < T_RIDE) { const k = t / TIMES.dive, e = smooth(k); s.eye = mix3(MAPV.eye, C0.eye, e); s.at = mix3(MAPV.at, C0.at, smooth(clamp(k * 1.25))); s.fov = lerp(MAPV.fov, C0.fov, e);
    van.scale.setScalar(lerp(TOKEN, 1, smooth(clamp((k - 0.15) / 0.85)))); cam.near = lerp(4, 0.4, e); placeVan(0);
    sunAround(lerp(MAPV.at[0], C0.p.x, e), lerp(MAPV.at[2], C0.p.z, e), lerp(330, 60, e), 0); }
  else if (t < T_STOP) { van.scale.setScalar(1); const u = clamp((t - T_RIDE) / TIMES.ride), Rc = rideCam(u); const before = van.position.clone(); placeVan(drive(u) * path.length);
    for (const w of van.userData.wheels) w.rotation.x -= before.distanceTo(van.position) / 0.48;
    s.eye = Rc.eye; s.at = Rc.at; s.fov = Rc.fov; cam.near = u > 0.7 ? 0.12 : 0.4;
    // the house appears on its plot half-way through the ride (its garden waits); the map's small model of the house gives way to it
    if (u > 0.5 && !house.root.visible) { house.root.visible = true; house.garden.visible = false; if (world && world.marks && world.marks.surp) world.marks.surp.visible = false; }
    if (u > 0.89 && worldOn) { showWorld(false); house.garden.visible = true; }
    const lk = smooth(clamp((u - 0.6) / 0.35)); if (Math.abs(lk - lookK) > 0.01) { lookK = lk; applyLook(lk); }
    sunAround(Rc.p.x, Rc.p.z, lerp(60, 34, smooth(clamp((u - 0.6) / 0.4))), lk);
    humT -= dt; if (humT <= 0) { humT = 0.55; snd('motor'); }
    if (u > 0.66 && !ST.amb) { ST.amb = true; ambience('morning'); } }
  else { going = false; jT = -1; C.ride = Math.round((performance.now() - ST.rideT0) / 100) / 10; waited(C.ride); markRide(); toPorch(); arrival(); } }
function skipRide() { if (ST.phase !== 'ride') return; C.moveOn++; ST.skipped = true; going = false; jT = -1; markRide(); toPorch(); arrival(); }
// the picture of the porch as it is after the ride
function toPorch() { buildAll(); house.root.visible = true; house.garden.visible = true; showWorld(false); if (world && world.marks && world.marks.surp) world.marks.surp.visible = false;
  if (lookK < 1) { lookK = 1; applyLook(1); } sunAround(2, 14, 20, 1); van.scale.setScalar(1); placeVan(path.length); van.userData.toy = 'pan';
  Object.assign(s, { eye: OPEN.eye.slice(), at: OPEN.at.slice(), fov: OPEN.fov }); cam.near = 0.1; cam.far = 1200;
  if (!ST.amb) { ST.amb = true; ambience('morning'); } }

// ---- the arrival: the round map button and the discovery glass appear, and Dad leaves ----------------------------------------------------------------
let cornerMade = false;
function corner() { if (cornerMade) return; cornerMade = true;
  if (!FRAMED) cornerButton({ into: view, icon: 'map', says: W.houseMap, label: W.houseMap, buttonClass: 'btn sun', map: () => { location.href = '../../game/index.html'; } });
  glass(DISCOVERIES, { slip: 'top' }); hat.el.style.display = ''; }
async function arrival(o = {}) { ST.step = 'arrive'; ST.phase = 'arrive'; setTray([]); corner();
  // the mission briefing card over the porch: nothing moves on until its button is pressed (it returns at once when this attempt has had it)
  ui({ say: [] }); await briefing({ id: 'surp', text: REWARDS.briefing }); if (ST.phase !== 'arrive') return; C.t0 = performance.now();
  // Florence's own sentence for the arrival (PROUD-PLAN item 5c), while Dad's scene plays
  says([W.arrive]);
  await dadScene(o); if (ST.phase !== 'arrive') return; await toldPages(0); }

// Dad and Mum leave on their bicycles: Dad asks Nook, Nook answers from the porch lamp, Dad thanks it; 9 seconds, then the said slip
const DAD_LINES = [{ who: 'dad', text: W.dad1 }, { who: 'nook', text: W.nook }, { who: 'dad', text: W.dad2 }];
const DAD_GONE = [0.6, 17.8];
// where Dad leaves the picture (the drive, at the right of the brick path), for the pointing ring once he has gone
const DAD_EXIT = new THREE.Vector3(1.5, 1.0, 15.2);
const dadSeen = () => { if (!folk.dad.root.visible) return null; const v = wp(folk.dad.root, 1.1); return scr(v) ? v : null; };
async function dadScene(o = {}) { const F = folk, T0 = performance.now();
  if (o.fast) { goneDad(); return; }
  F.dad.face(faceCam(F.dad) - 0.5); F.dad.arms[0].rotation.set(-1.3, 0, 0.4); F.dad.look(new THREE.Vector3(-1.4, 3.0, 12.9)); speak('dad', W.dad1); await wait(2.6);
  F.dad.arms[0].rotation.set(0, 0, 0.07); snd('nook'); F.juno.look(new THREE.Vector3(-1.4, 3.0, 12.9)); F.teddy.look(new THREE.Vector3(-1.4, 3.0, 12.9)); speak('nook', W.nook); await wait(3.6);
  F.dad.look(null); speak('dad', W.dad2); F.dad.expr('grin'); await wait(1.2);
  // they wheel the bicycles down the drive towards the gate, ring their bells and ride away; Mum looks back and winks
  F.juno.look(null); F.teddy.look(null); hush(); snd('bell');
  const from = [[F.dad.root.position.x, F.dad.root.position.z], [F.mum.root.position.x, F.mum.root.position.z]], to = [DAD_GONE, [2.1, 18.2]];
  [F.dad, F.mum].forEach((p, i) => { p.face(Math.atan2(to[i][0] - from[i][0], to[i][1] - from[i][1])); });
  let rang = false;
  await tw(1.6, (q) => { [F.dad, F.mum].forEach((p, i) => { const k = q; p.at(lerp(from[i][0], to[i][0], k), 0.05, lerp(from[i][1], to[i][1], k)); p.legs[0].rotation.x = Math.sin(q * 30) * 0.5; p.legs[1].rotation.x = -Math.sin(q * 30) * 0.5; });
    placeBikes(); bikes.forEach((b) => b.roll(0.05)); if (q > 0.45 && !rang) { rang = true; snd('bell'); F.mum.face(faceCam(F.mum)).expr('giggle'); } });
  F.mum.expr('smile'); waited((performance.now() - T0) / 1000); goneDad();
  said.show(DAD_LINES, { keep: true }); }
function goneDad() { const F = folk; for (const p of [F.dad, F.mum]) p.show(false); for (const b of bikes) b.root.visible = false; }

// ---- the first run of instruction pages ---------------------------------------------------------------------------------------------------------
const P = (o) => ({ say: says, tray: (els) => setTray(els), button: btn, ...o });
async function toldPages(from = 0) { ST.phase = 'told'; ST.step = 'told-1'; folk.juno.face(faceCam(folk.juno));
  const list = [
    { say: [W.told1], show: () => { ST.step = 'told-1'; said.show(DAD_LINES, { keep: true }); point(() => ringAt(dadSeen() || DAD_EXIT.clone(), 70)); }, hide: () => { said.hide(); point(null); } },
    { say: [W.told2], show: () => { ST.step = 'told-2'; ST.slowBlink = true; F().juno.look(new THREE.Vector3(-1.4, 3.0, 12.9)); point(() => ringAt(new THREE.Vector3(-1.4, 2.85, 12.9), 58)); }, hide: () => { ST.slowBlink = false; F().juno.look(null); point(null); } },
    { say: [W.told3], show: () => { ST.step = 'told-3'; F().juno.face(faceCam(F().juno)).expr('grin').look(new THREE.Vector3(...OPEN.eye)); speak('juno', W.plan); }, hide: () => { F().juno.look(null).expr('smile'); } },
  ];
  const r = pages(list, P({ seen: 'opsurprise.opening.told' }));
  for (let i = 0; i < from; i++) { await wait(0.05); const n = document.querySelector('[data-instruct="next"]'); if (n) n.click(); }
  const how = await r; if (how === 'cancelled') return;
  // the first run has ended (or was skipped): Juno's bubble with the plan stays open, and the colour is chosen
  if (!bub || bub.who !== 'juno') { F().juno.face(faceCam(F().juno)).look(new THREE.Vector3(...OPEN.eye)); speak('juno', W.plan); }
  colourStep(); }
const F = () => folk;

// ---- the colour ------------------------------------------------------------------------------------------------------------------------------
let holdP = null;
function colourStep() { ST.step = 'colour'; ST.phase = 'colour'; says([W.colourAsk]); setTray([]); makeRollButtons(); markNext(); }
async function chooseColour(key, o = {}) { if (ST.phase !== 'colour' || ST.busy) return; if (!o.fast) { C.decisions++; firstAct(); }
  ST.colour = key; colourKey = key; ST.step = 'colour-chosen'; ST.busy = true;
  if (bub && bub.who === 'juno') { hush(); F().juno.look(null); }
  beep(660, 0.08); const hex = PARTY[key];
  // Granny Wren takes the roll from the basket, holds it up and lets the bunting run out across her lap
  for (const r of bk.rolls) { r.held = r.key === key; r.roll.visible = !r.held; }
  heldRoll.children[0].material.color.set(hex); heldRoll.visible = true;
  const g = F().granny; g.pose('sit'); g.arms[0].rotation.set(-1.75, 0, 0.25); g.arms[1].rotation.set(-1.75, 0, -0.25); g.expr('grin'); g.look(wp(heldRoll));
  lapBunting.colour(hex); setColourEverywhere(key);
  Object.values(rollBtns).forEach((b) => b.classList.toggle('on', b.dataset.roll === key));
  says([W.colourIs(NAMES[key])]);
  if (!holdP) { holdP = hold([W.colourIs(NAMES[key])], P({})); holdP.then(() => colourDone({ fast: FAST })); }
  if (!o.fast) { lapBunting.set(0); await tw(0.9, (q) => lapBunting.set(ease(q))); } lapBunting.set(1);
  ST.busy = false; markNext(); }
function setColourEverywhere(key) { const hex = PARTY[key]; if (bunch) bunch.colour(hex); if (bunch2) bunch2.colour(hex);
  for (const p of folk.all) p.props.hat.children[0].material = new THREE.MeshLambertMaterial({ color: hex });
  // the hat takes the colour too: it is drawn once with its colour, so it is drawn again
  const n = hat.n, shown = hat.el.style.display; hat.el.remove(); hat = makeHat(view, { colour: key, n }); hat.el.style.display = shown; }
async function colourDone(o = {}) { if (ST.phase !== 'colour') return; ST.phase = 'clue'; holdP = null; dropRollButtons();
  for (const r of bk.rolls) r.plate.material = new THREE.MeshLambertMaterial({ color: '#cbbd9e' });
  if (WRITE) { const r = load(); r.colour = ST.colour; save(r); }
  heldRoll.visible = false; F().granny.look(null); knit(true); F().granny.expr('smile'); if (!o.fast) { speak('granny', W.granny); says([W.colourIs(NAMES[ST.colour])]); await wait(2.4); hush(); }
  await clue(o); }

// ---- the first clue: Teddy runs in with balloons, Peep blinks, a pink card flies to the hat --------------------------------------------------------
const BALLOON_PIC = () => `<svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true"><path d="M14 30 L20 39 M26 28 L20 39 M20 26 L20 39" stroke="#8a7a6a" stroke-width="1.4" fill="none"/>${[[14, 13], [26, 12], [20, 18]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="8.4" fill="${PARTY[colourKey]}" stroke="#fff" stroke-width="1.2"/>`).join('')}</svg>`;
const TEDDY_HOME = [1.35, 13.15];
async function walk(p, to, sec, o = {}) { const from = [p.root.position.x, p.root.position.z]; p.face(Math.atan2(to[0] - from[0], to[1] - from[1])); p.pose(o.run ? 'run' : 'stand');
  let ft = 0; await tw(sec, (q) => { const k = o.ease ? ease(q) : q, x = lerp(from[0], to[0], k), z = lerp(from[1], to[1], k); p.at(x, groundY(x, z) + (p.kid ? 0.02 : 0), z); const sw = Math.sin(q * sec * (o.run ? 16 : 10)); p.legs[0].rotation.x = sw * 0.6; p.legs[1].rotation.x = -sw * 0.6; p.arms[1].rotation.x = -sw * 0.5;
    ft += 1; if (o.run && ft % 9 === 0) snd('tiptoe'); }); p.legs[0].rotation.x = 0; p.legs[1].rotation.x = 0; p.pose('stand'); }
async function blinkPeep() { const lid = dev.peep.cam.lid, y0 = lid.userData.y0 ?? (lid.userData.y0 = lid.position.y), s0 = lid.userData.s0 ?? (lid.userData.s0 = lid.scale.y); snd('eyelid');
  await tw(0.18, (q) => { lid.scale.y = s0 * (1 + q * 5); lid.position.y = y0 - q * 0.11; }); await tw(0.22, (q) => { lid.scale.y = s0 * (6 - q * 5); lid.position.y = y0 - 0.11 + q * 0.11; }); lid.scale.y = s0; lid.position.y = y0; }
const peepPage = () => { const q = scr(dev.peep.anchor.clone()); return q ? toPage(q) : null; };
const CLUE = () => ({ device: (CARDS['door-balloons'] || {}).device || 'Peep, the doorbell camera', text: (CARDS['door-balloons'] || {}).text || 'Balloons came in at the front door.', pic: BALLOON_PIC() });
async function clue(o = {}) { ST.step = 'clue'; ST.phase = 'clue'; const T = folk.teddy, T0 = performance.now(); bunch.root.visible = true; bunch.colour(PARTY[colourKey]);
  if (!o.fast) {
    // Teddy runs in from the right, straight through the front door, shouting nothing at all
    T.at(6.8, 0.3, 12.9); T.expr('grin'); await walk(T, [0.45, 12.75], 1.5, { run: true }); blinkPeep(); house.threads.peep && house.threads.peep.set(true);
    const card = hat.card({ from: peepPage() || undefined, ...CLUE() }); snd('clueRun'); walk(T, [0.1, 10.6], 0.5, { run: true });
    await card; snd('tock'); if (house.threads.peep) house.threads.peep.set(false); house.setShelf(1);
    // Juno, then Teddy comes back out and looks at his balloons and then at Peep
    F().juno.face(faceCam(F().juno)).expr('o'); speak('juno', W.nobody);
    await walk(T, TEDDY_HOME, 0.9, { run: true }); T.face(faceCam(T)).look(wp(bunch.root, 1.0)); await wait(0.9); T.look(dev.peep.anchor.clone()).expr('o');
    waited((performance.now() - T0) / 1000); await wait(0.4);
  } else { T.at(TEDDY_HOME[0], 0.32, TEDDY_HOME[1]).face(faceCam(T)).look(dev.peep.anchor.clone()).expr('o'); hat.card({ ...CLUE(), instant: true }); house.setShelf(1); speak('juno', W.nobody); }
  await visionPages(0, o); }

// ---- the second run of instruction pages: Sensor Vision ---------------------------------------------------------------------------------------
async function visionPages(from = 0, o = {}) { ST.phase = 'vision';
  const list = [
    { say: [W.vis1], show: () => { ST.step = 'vision-1'; hat.open(CLUE()); if (!bub || bub.who !== 'juno') speak('juno', W.nobody); point(() => ringAt(dev.peep.anchor.clone(), 50)); },
      hide: () => { hat.close(); hush(); point(null); } },
    { say: [W.vis2], show: () => { ST.step = 'vision-2'; vision.el.style.display = ''; vision.button.classList.add('next'); },
      hide: () => { vision.button.classList.remove('next'); },
      tryIt: { ready: () => ST.visionByChild,
        showMe: async () => { await ghost([{ at: vision.button, press: true, then: () => { vision.set(true); snd('visionOn'); } }]); await wait(3); vision.set(false); snd('visionOff'); } } },
    { say: [W.vis3], show: () => { ST.step = 'vision-3'; vision.el.style.display = ''; if (!vision.on) { vision.set(true); snd('visionOn'); } point([() => ringAt(dev.peep.anchor.clone(), 46), () => ringAt(dev.doormat.anchor.clone(), 56)]); }, hide: () => point(null) },
  ];
  const r = pages(list, P({ seen: 'opsurprise.opening.vision' }));
  for (let i = 0; i < from; i++) { await wait(0.05); if (i === 1) ST.visionByChild = true; await wait(0.2); const n = document.querySelector('[data-instruct="next"]'); if (n) n.click(); }
  const how = await r; if (how === 'cancelled') return;
  hush(); hat.close(); vision.el.style.display = ''; vision.button.classList.remove('next'); if (!vision.on) { vision.set(true); snd('visionOn'); }
  lookStep(); }

// ---- looking at the devices ---------------------------------------------------------------------------------------------------------------
let seenNow = new Set();
function lookStep() { ST.step = 'look'; ST.phase = 'look'; says([W.vis3]); setTray([]); if (!Object.keys(rings).length) makeRings(); refreshRings(); }
function openCard(id, o = {}) { if (!['look', 'test'].includes(ST.phase) || ST.busy) return; if (!vision.on) { vision.set(true); }
  if (!o.fast) { C.decisions++; firstAct(); } snd('tick'); vision.card(id); if (!ST.looked.includes(REC_NAME[id])) ST.looked.push(REC_NAME[id]); seenNow.add(id);
  if (rings[id]) rings[id].classList.add('done');
  if (ST.phase === 'look' && seenNow.size >= 2) testStep(); refreshRings(); }

// ---- the small test: which way for the second bunch of balloons ---------------------------------------------------------------------------------
const plates = {};
const PLATE_AT = { door: () => new THREE.Vector3(0.1, 0.34, 12.62), gate: () => (dev ? dev.gateSensor.anchor.clone().setY(0.05) : null) };
function testStep() { ST.phase = 'test'; ST.step = 'test'; says([W.after2]); speak('juno', W.which);
  for (const way of ['door', 'gate']) { if (plates[way]) continue; const b = el('button', 'o0-plate'); b.type = 'button'; b.dataset.way = way; b.dataset.pressShine = 'no'; b.dataset.pressOwn = '';
    b.innerHTML = `<i aria-hidden="true"></i><span class="os-tell">${way === 'door' ? W.door : W.gate}</span>`; b.onclick = () => chooseWay(way); track(b, PLATE_AT[way], { edge: way === 'gate' ? 80 : 0 }); plates[way] = b; }
  for (const b of Object.values(plates)) b.hidden = false; markNext(); }
async function chooseWay(way, o = {}) { if (ST.busy || !['test', 'tested'].includes(ST.phase)) return; if (!o.again && !o.fast) { C.decisions++; firstAct(); }
  ST.busy = true; ST.phase = 'tested'; ST.step = `test-${way}`; if (!ST.second) ST.second = way; ST.tried.add(way); hush(); vision.close(); refreshRings(); if (!o.fast) heldBreath();
  for (const b of Object.values(plates)) b.hidden = true; setTray([]);
  const T = folk.teddy, T0 = performance.now();
  if (!o.fast) {
    // Teddy fetches the second bunch from the van and goes that way: about five seconds
    bunch.root.visible = false; await walk(T, [2.5, 14.7], 1.1, { run: true }); bunch2.root.visible = false; bunch.root.visible = true; snd('squeak');
    if (way === 'door') { await walk(T, [0.45, 12.75], 1.5, { run: true }); blinkPeep(); fadeCard(); await walk(T, [0.1, 10.6], 0.5, { run: true }); await wait(0.6); await walk(T, TEDDY_HOME, 0.9, { run: true }); }
    else { await walk(T, [3.6, 12.75], 0.6, { run: true }); await walk(T, [9.5, 12.75], 1.6, { run: true }); pulseGate(); const pale = PALE['gate-moved'] || { device: 'The gate sensor', text: 'Something moved at the garden gate.' }; snd('clueRun');
      await hat.card({ from: gatePage(), device: pale.device, text: pale.text, pale: true }); setTimeout(() => snd('flutter'), 2600 / SPEED); await walk(T, [3.6, 12.75], 0.9, { run: true }); await walk(T, TEDDY_HOME, 0.5, { run: true }); }
    T.face(faceCam(T)); bunch2.root.visible = true; waited((performance.now() - T0) / 1000);
  } else if (way === 'gate') { const pale = PALE['gate-moved'] || {}; hat.card({ device: pale.device, text: pale.text, pale: true, instant: true }); }
  ST.busy = false; says([way === 'door' ? W.door2 : W.gate2]); vision.on && refreshRings();
  const other = way === 'door' ? 'gate' : 'door', tryB = btn(W.other, 'sun o0-mid', () => { if (ST.busy) return; chooseWay(other, { again: true }); }); tryB.dataset.o0 = 'other';
  const nextB = btn(W.next, 'sun', () => { if (ST.busy) return; mission(); }); nextB.dataset.o0 = 'next';
  setTray([tryB, nextB]); markNext(); }
const gatePage = () => { const q = scr(dev.gateSensor.anchor.clone()); return q ? toPage([clamp(q[0], 30, view.clientWidth - 30), clamp(q[1], 90, view.clientHeight - 30)]) : undefined; };
// a pink card starts along the thread from Peep and fades: Nook already holds that clue
function fadeCard() { const p = peepPage(); if (!p) return; const r = view.getBoundingClientRect(), f = el('div', 'os-flying'); f.innerHTML = '<svg width="30" height="20" viewBox="0 0 30 20" aria-hidden="true"><path d="M2 10 Q15 -2 28 10 Q15 22 2 10Z" fill="#fff" stroke="#8a2f60" stroke-width="1.6"/><circle cx="15" cy="10" r="4.6" fill="#8a2f60"/></svg>'; view.append(f);
  const [x0, y0] = [p[0] - r.left - 22, p[1] - r.top - 15], [tx, ty] = hat.target(), x1 = x0 + (tx - r.left - 22 - x0) * 0.35, y1 = y0 - 90; snd('clueRun');
  if (house.threads.peep) house.threads.peep.set(true);
  f.animate([{ transform: `translate(${x0}px, ${y0}px)`, opacity: 1 }, { transform: `translate(${x1}px, ${y1}px)`, opacity: 0 }], { duration: 1400 / SPEED, easing: 'ease-out', fill: 'forwards' }).finished.then(() => { f.remove(); if (house.threads.peep) house.threads.peep.set(vision.on); }).catch(() => f.remove()); }
function pulseGate() { const r = rings.gateSensor; if (r) { r.classList.remove('pulse'); void r.offsetWidth; r.classList.add('pulse'); } snd('hum'); }

// ---- the mission: the walkie-talkie, the salute, the discovery glass, and the start -------------------------------------------------------------
async function mission(o = {}) { if (ST.phase !== 'tested' && !o.direct) return; ST.phase = 'mission'; ST.step = 'glass'; setTray([]); vision.close(); if (vision.on) { vision.set(false); snd('visionOff'); } refreshRings();
  for (const b of Object.values(plates)) b.hidden = true; hush(); hat.close();
  const J = F().juno; J.face(faceCam(J)).look(new THREE.Vector3(...OPEN.eye)).expr('grin');
  if (!o.fast) { J.pose('point'); talkie.root.visible = true; snd('tick'); await wait(0.8); talkie.root.visible = false; snd('pat'); J.pose('salute'); speak('juno', W.juno1); await wait(3.0); speak('juno', W.juno2); await wait(2.8); hush(); }
  else J.pose('salute');
  said.show([{ who: 'juno', text: W.juno1 }, { who: 'juno', text: W.juno2 }], { keep: true });
  // the discovery glass: Florence says what it is for; a teal pointing ring stands round it
  // PROUD-PLAN item 5e: the ring is centred on the glass itself and kept small enough to stay clear of Florence's words
  const g = document.querySelector('.disc-glass'); point(g ? () => { const q = (g.querySelector('svg') || g).getBoundingClientRect(), w = document.querySelector('#say p'), cx = q.left + q.width / 2, cy = q.top + q.height / 2;
    const room = w ? w.getBoundingClientRect().left - cx - 4 : 40, d = Math.max(30, Math.min(2 * room, Math.max(q.width, q.height) + 8)); return { x: cx, y: cy, w: d, h: d }; } : null);
  await hold([W.glass], P({})); point(null); said.hide(); J.pose('clip').look(null);
  endStep(); }
function endStep() { ST.phase = 'end'; ST.step = 'end'; says([W.end]); tell('end'); jingle();
  if (WRITE) { const r = load(); if (ST.colour) r.colour = ST.colour; if (!r.opening) r.opening = { looked: ST.looked.slice(), second: ST.second || 'door', both: ST.tried.size >= 2 }; save(r); }
  const b = btn(NEXT || W.start, 'sun', () => { C.moveOn++; ST.phase = 'left'; tell('next'); if (!FRAMED) location.href = '../../game/index.html'; }); b.dataset.o0 = 'start'; setTray([b]); markNext(); }

// ---- the most likely next press: the class "next" on one thing (the kit gives it the turning outline) ----------------------------------------------
function markNext() { let n = null;
  if (ST.phase === 'look') { const order = RING_ORDER.filter((id) => !ST.looked.includes(id) && rings[id] && !rings[id].hidden).sort((a, b) => doorDist(a) - doorDist(b)); if (seenNow.size < 2 && order.length) n = rings[order[0]]; }
  if (ST.phase === 'tested') { const two = ST.tried.size >= 2; n = document.querySelector(two ? '[data-o0="next"]' : '[data-o0="other"]'); }
  for (const e of document.querySelectorAll('.o0-ring.next, .o0-roll.next, .o0-plate.next, [data-o0].next')) if (e !== n) e.classList.remove('next');
  if (n) n.classList.add('next'); }
const DOOR = new THREE.Vector3(0, 1.2, 12.0);
const doorDist = (id) => dev[id].anchor.distanceTo(DOOR);

// ---- toys: everything in the picture answers the mouse ------------------------------------------------------------------------------------------
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
function hit(e) { if (!house) return null; const r = view.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(ndc, cam);
  const h = ray.intersectObjects([house.root, van].filter(Boolean), true).find((x) => x.object.visible && !x.object.isPoints); return h ? h.object : null; }
view.addEventListener('pointermove', (e) => { if (e.target.tagName !== 'CANVAS') return; const now = performance.now(); if (now - rayT < 90) return; rayT = now; const o = hit(e); if (alive) alive.hover(o); });
view.addEventListener('click', (e) => { if (e.target.tagName !== 'CANVAS' || !alive) return; const o = hit(e); if (!o) return; if (!alive.poke(o)) beep(440 + Math.random() * 200, 0.04); });

// ---- what the play script reads: the places of the things it presses, in page pixels -----------------------------------------------------------------
function publish() { const T = window.surprise.targets, mid = (e) => { if (!e || e.hidden || e.style.display === 'none') return null; const r = e.getBoundingClientRect(); return r.width ? [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)] : null; };
  if (dest) T.sign = dest.hide ? null : mid(dest.el);
  for (const k of COLOURS) T[`roll:${k}`] = mid(rollBtns[k] && rollBtns[k].isConnected ? rollBtns[k] : null);
  for (const id of RING_ORDER) T[`ring:${id}`] = mid(rings[id]);
  for (const w of ['door', 'gate']) T[`plate:${w}`] = mid(plates[w]);
  T.vision = vision && vision.el.style.display !== 'none' ? mid(vision.button) : null; }
// the boxes in pixels of the people the brief gives sizes for, for the play script's checks
window.surprise.boxes = () => { if (!folk) return {}; const out = {}; for (const id of ['juno', 'teddy', 'granny']) { const o = folk[id].root; if (!o.visible) continue; const b = new THREE.Box3().setFromObject(o); let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const q = scr(new THREE.Vector3(x, y, z)); if (!q) continue; x0 = Math.min(x0, q[0]); y0 = Math.min(y0, q[1]); x1 = Math.max(x1, q[0]); y1 = Math.max(y1, q[1]); }
    out[id] = { box: [Math.round(x0), Math.round(y0), Math.round(x1), Math.round(y1)], h: Math.round(y1 - y0) }; } out.view = [view.clientWidth, view.clientHeight]; return out; };

// ---- starting the level, or opening it at one step (?at=) --------------------------------------------------------------------------------------------
setScene(s); start();
async function begin() {
  if (JOURNEY) {
    ST.phase = 'map'; ui({ say: [], tray: [] });
    arr = arriveMap({ THREE, scene: wg, world, signs: (id) => signs[id], state: WS, wait: at === 'title', note: () => snd('bell'),
      done: () => { arrived = true; if (dest) dest.el.classList.add('tap'); if (ST.phase === 'map') says([W.map]); } });
    if (at === 'title') { ST.step = 'title'; ST.phase = 'title'; title = titleBeat({ name: W.game, onStart: () => { C.moveOn++; ST.step = 'map'; ST.phase = 'map'; tell('start'); arr.begin(); } }); return; }
    ST.step = 'map'; if (at === 'map') return;
    arr.finish(); setOff(); C.moveOn--; return;
  }
  // a step on the porch: the house at once, the van at its stop, no ride
  buildAll(); toPorch(); corner(); C.t0 = performance.now();
  if (at === 'arrive') { await arrival({}); return; }
  await dadScene({ fast: true });
  if (at.startsWith('told')) { await toldPages(+at.split('-')[1] - 1); return; }
  speak('juno', W.plan);
  if (at === 'colour') { colourStep(); return; }
  colourStep(); await chooseColour(ST.colour || 'teal', { fast: true });
  if (at === 'colour-chosen') return;
  // the press on "Next" at the colour; colourDone() then plays the clue (at once for a later step)
  const hb = document.querySelector('[data-instruct="hold"]'); if (hb) hb.click();
}
async function waitFor(f, sec = 30) { const t0 = performance.now(); while (!f() && performance.now() - t0 < sec * 1000) await new Promise((r) => setTimeout(r, 60)); }
// the steps after the colour are reached by pressing through, so that "Back" and every count work as in a play
async function jumpLater() {
  if (!['vision-1', 'vision-2', 'vision-3', 'look', 'test', 'test-door', 'test-gate', 'glass', 'end'].includes(at)) return;
  await waitFor(() => ST.phase === 'vision');
  const k = at === 'vision-2' ? 1 : at === 'vision-3' ? 2 : at === 'vision-1' ? 0 : 3;
  for (let i = 0; i < k; i++) { await wait(0.1); if (i === 1) { ST.visionByChild = true; vision.set(true, true); } await waitFor(() => document.querySelector('[data-instruct="next"], [data-instruct="last"]'), 3); const n = document.querySelector('[data-instruct="next"], [data-instruct="last"]'); if (n) n.click(); }
  if (k < 3) return;
  await waitFor(() => ST.phase === 'look'); if (at === 'look') return;
  openCard('peep', { fast: true }); openCard('gateSensor', { fast: true }); if (at === 'test') return;
  if (at === 'test-door' || at === 'test-gate') { await chooseWay(at === 'test-door' ? 'door' : 'gate', { fast: true }); return; }
  await chooseWay('gate', { fast: true }); await mission({ fast: true, direct: true });
  if (at === 'end') { const h = document.querySelector('[data-instruct="hold"]'); if (h) h.click(); }
}
requestAnimationFrame(() => requestAnimationFrame(() => { begin(); jumpLater(); }));
