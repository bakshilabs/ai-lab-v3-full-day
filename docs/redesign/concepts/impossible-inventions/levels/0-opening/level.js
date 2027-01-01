// The opening of Impossible Inventions, "A hat for a fish" (levels/0-opening/BRIEF.md), built on the shared world files (../../../world/), the
// shared yard (../../yard/) and the level kit. Everything happens in ONE scene: the yard stands at the origin, and the world map is a group moved
// by OFF (route.js) so that the map's plot of Impossible Inventions lies under the yard. The yard is built only when the child presses the sign
// on the world map (never behind the title screen), and it takes the map's place as the Bubble Trike comes in under the spanner arch.
// Every sentence comes from the brief or ../../WORDS-WRITTEN.md (items 1, 2 and 41); none is missing.
// ?at=<step> opens one step (title, map, ride, arrive, arrive.1, arrive.2, pull, ideas, nobody, nobody.1, nobody.2, nobody.3, shed, mark, call);
// a play of the opening from the yard map opens it with ?at=ride. ?speed=N plays the animations faster, for checking only; ?next=<words> names the
// last button inside the joined game.
import { btn, says, setTray, setPlace, ui } from '../../../level-kit/shell.js';
import { THREE, newScene, setScene, start, QS, tw, wait, view, cam, project, drawSky, plate, SPEED } from '../../../level-kit/stage.js';
// the engagement pieces (docs/redesign/engagement/BUILD-PLAN.md, section 2.8: II-5 and the music)
import { unitFor } from '../../../engage/base.js';
import { makeBursts } from '../../../engage/burst.js';
import { pull as handPull } from '../../../engage/hand.js';
import { breath } from '../../yard/tune.js';
import { pages, point } from '../../../instruct/instruct.js';
import { glass } from '../../../discovery/discovery.js';
import { cornerButton, showTitle } from '../../../pressable/pressable.js';
import { buildWorld } from '../../../city-streets/journey/world.js';
import { worldState } from '../../../world/state.js';
import { chapterSigns, MAP2, SIGN_AT2 } from '../../../world/signs2.js';
import { arrive as arriveMap, mapLook } from '../../../world/arrive.js';
import { titleBeat } from '../../../world/title.js';
import { DISCOVERIES } from '../../yard/discoveries.js';
import * as record from '../../yard/record.js';
import { briefing } from '../../../explorer/briefing.js';
import { REWARDS } from '../../game/rewards-data.js';
import { alive } from '../../yard/alive.js';
import { clickLevel } from '../../yard/click.js';
import { sound, ambience } from '../../yard/yard-sound.js';
import { NOBODY } from '../../yard/popper.js';
import { buildYard, CAMERAS, SHEDS, TOWER } from '../../yard/yard.js';
import { HOURS } from '../../yard/layout.js';
import { lookAt } from '../../yard/look.js';
import { M, COL, PRESS_YELLOW, box, cyl, ball, group } from '../../yard/mats.js';
import { drawStamp, STAMPS } from '../../yard/parts.js';
import { OFF, PATH, TIMES, path, rideCam, drive } from './route.js';
import { trike as makeTrike } from './trike.js';
import { makeModel } from './models.js';

const PART = '0-opening', AT = QS.get('at') || 'title', NEXT = QS.get('next'), FRAMED = (() => { try { return window.parent !== window; } catch (e) { return true; } })();
const STEPS = ['title', 'map', 'ride', 'arrive', 'arrive.1', 'arrive.2', 'pull', 'ideas', 'nobody', 'nobody.1', 'nobody.2', 'nobody.3', 'shed', 'mark', 'call'];
const at = STEPS.includes(AT) ? AT : 'title', JOURNEY = ['title', 'map', 'ride'].includes(at);
setPlace({ number: 8, town: 'Impossible Inventions', level: 'A hat for a fish', label: '' });
document.body.classList.add('ii-opening');

// ---- the words: the brief's own, and WORDS-WRITTEN.md item 1 (the world map), item 2 (the shed is ready) and item 41 (the round map button) --------
const W = {
  game: 'Impossible Inventions', title: 'A hat for a fish',
  map: 'The festival is in full swing behind us, and there is a fair for inventors up by the rocket road with room for one more. Click the sign of Impossible Inventions to ride there.',
  ride: 'This is Juno. She built this trike herself.', skip: 'Skip the ride',
  fizz: 'Welcome to the Impossible Inventions Fair!', popper: 'This is Popper, the fair’s idea machine. Popper makes ideas for inventions, very fast.',
  pull: 'Pull the lever and see.',
  after1: 'Popper’s ticket says this keeps any fish stylish. Did anybody ask for that? Pull again.', after2: 'Another one, just as fast. Pull once more.',
  nobody1: 'Three ideas in a few seconds, and each one looks finished. But nobody asked for them.',
  nobody2: 'Popper has no eyes. It has never seen a fish, a snail or the moon.',
  nobody3: 'All Popper ever gets is a brief card, and the slot is empty.',
  find: 'Find my workshop', allDay: 'Popper could do this all day. Let us give it something real to work on.',
  junoShed: 'This shed is yours. It needs some paint!',
  shed: 'Every inventor at the fair has a colour and a maker’s mark. Yours will go on your shed, and on everything you build today.',
  ready: 'My shed is ready',
  junoCall: 'That is Pickle. He does that every morning.', call: 'Somebody in the yard has a real problem. That is the place to start a brief.',
  goMap: 'Go to the yard map', yardMap: 'Yard map',
};
const PAINTS = ['teal', 'coral', 'navy', 'plum', 'green'];

// ---- the state, the counts and what the play script reads ----------------------------------------------------------------------------------------
const ST = { step: at, phase: 'boot', pulls: 0, pulling: false, paint: null, stamp: null, painting: false, stamping: false, skipped: false, rideT0: 0, built: false, models: [], amb: false, readyBtn: null };
const C = { moveOn: 0, decisions: 0, pagePresses: 0, actions: 0, longestWait: 0, firstAction: null, ride: 0, t0: performance.now() };
const waited = (sec) => { C.longestWait = Math.max(C.longestWait, Math.round(sec * 10) / 10); };
const firstAct = () => { if (C.firstAction === null) C.firstAction = Math.round((performance.now() - C.t0) / 100) / 10; };
window.fair = { get step() { return ST.step; }, get phase() { return ST.phase; }, get yardBuilt() { return ST.built; }, record: () => record.read(), counts: C, targets: {}, state: ST, part: PART };
document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('[data-instruct]')) C.pagePresses++; }, true);
const tell = (what) => { try { if (FRAMED) window.parent.postMessage({ impossibleInventions: what, part: PART }, '*'); } catch (e) { /* played by itself */ } };
const seenRide = () => { try { return localStorage.getItem('inventions.ride.seen') === '1'; } catch (e) { return false; } };
const markRide = () => { try { localStorage.setItem('inventions.ride.seen', '1'); } catch (e) { /* the level still plays */ } };

// ---- the scene ------------------------------------------------------------------------------------------------------------------------------------
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k, mix3 = (p, q, k) => p.map((v, i) => v + (q[i] - v) * k);
const smooth = (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); }, ease = (k) => k * k * (3 - 2 * k);
const s = JOURNEY ? newScene(330, mapLook(null)) : newScene(40);
Object.assign(s, { still: true, minAspect: 1.7, bloom: 0.4, ao: 0.6 });
if (JOURNEY) { mapLook(s, { drawSky, THREE }); cam.far = 2400; }
const OPEN = CAMERAS.opening, SHEDCAM = { eye: [11.4, 1.35, 0.4], at: [11.15, 2.35, 6.6], fov: 52 };
// a step on the lane opens on the yard's camera (the map's camera is set below for the journey); the kit reads it as soon as the scene is shown
if (!JOURNEY) Object.assign(s, { eye: OPEN.eye.slice(), at: OPEN.at.slice(), fov: OPEN.fov });

// ---- the world map, moved so that the map's plot of Impossible Inventions lies under the yard ------------------------------------------------------
const shift = (p) => [p[0] + OFF[0], p[1], p[2] + OFF[1]];
const MAPV = { eye: shift(MAP2.eye), at: shift(MAP2.at), fov: MAP2.fov };
let wg = null, world = null, WS = null, signs = {}, dest = null, arr = null, title = null, arrived = false;
if (JOURNEY) {
  wg = new THREE.Group(); wg.position.set(OFF[0], 0, OFF[1]); s.g.add(wg);
  WS = worldState('inv');
  // the map lays plain ground under the yard's plot (squares 11 to 19 by -32 to -25), on which the yard stands once it is built
  const modelled = (ix, iz) => (ix >= 11 && ix <= 19 && iz >= -32 && iz <= -25 ? 'land' : null);
  world = buildWorld(wg, { done: WS.done, streets: true, modelled });
  const AT2 = Object.fromEntries(Object.entries(SIGN_AT2).map(([id, p]) => [id, shift(p)]));
  ({ signs, dest } = chapterSigns({ s, plate, state: WS, at: AT2 }));
  if (dest) dest.el.onclick = () => setOff();
  Object.assign(s, MAPV);
  { const c = s.sun.shadow.camera, half = 360, k = half / 62, x = -170 + OFF[0], z = 30 + OFF[1], d = mapLook(null).sun; s.sun.target.position.set(x, 0, z); s.sun.position.set(x + d[0] * k, d[1] * k, z + d[2] * k); Object.assign(c, { left: -half, right: half, top: half * 0.75, bottom: -half * 0.75, near: 1, far: 200 * k }); c.updateProjectionMatrix(); }
}
// the look of the map, kept so that the ride can move from it to the yard's morning
const lookNow = () => ({ sunC: s.sun.color.clone(), sunI: s.sun.intensity, hemiC: s.hemi.color.clone(), hemiG: s.hemi.groundColor.clone(), hemiI: s.hemi.intensity, fogC: s.scene.fog ? s.scene.fog.color.clone() : new THREE.Color('#dff1f7'), fogD: s.scene.fog ? s.scene.fog.density : 0.0003, bloom: s.bloom, ao: s.ao });
const MAPLOOK = lookNow(), MAPSKY = mapLook(null).skies[0], MAPDIR = new THREE.Vector3(...mapLook(null).sun).normalize();

// ---- the Bubble Trike, which waits at the gate of Festival Frenzy on the map ----------------------------------------------------------------------
const tk = makeTrike(s.g, s.g); const TOKEN = 5;
const placeTrike = (d) => { const p = path.at(d); tk.root.position.set(p.x, 0, p.z); tk.root.rotation.y = p.h; return p; };
placeTrike(0); if (JOURNEY) { tk.scale(TOKEN); tk.blow(true); }

// ---- the yard, built only when the ride begins (or at once for a step on the lane) ---------------------------------------------------------------
let yard = null, F = null, life = null, far = null, HZ = null, YLOOK = null, roller = null, paintCover = null, board = null;
const yardRoads = [], tins = [], stamps = [];
const E = OPEN.eye, DIR = new THREE.Vector2(OPEN.at[0] - E[0], OPEN.at[2] - E[2]).normalize();
const along = (d, side) => [E[0] + DIR.x * d - DIR.y * side, E[2] + DIR.y * d + DIR.x * side];
const toward = (q, p) => Math.atan2(p[0] - q[0], p[1] - q[1]);
const EYE2 = [E[0], E[2]];
// the five places on Popper's stand: [distance from the camera, side (negative is left), height of the shelf]
const SLOTS = [[4.0, -1.62, 0.74], [4.0, -2.56, 0.74], [4.0, -3.5, 0.74], [4.75, -2.05, 2.06], [4.75, -3.05, 2.06]];
function buildAll() {
  if (ST.built) return; ST.built = true;
  yard = buildYard(s, { hour: HOURS.opening, lever: 'press' }); F = yard.folk;
  const L = lookAt(HOURS.opening); YLOOK = { ...lookNow(), sky: L.sky, dir: new THREE.Vector3(...L.sun).normalize() };
  // the yard's far fields, the horizon and its roads out of the gate would lie over the map, so they wait until the map is gone
  for (const o of yard.root.children) { const g = o.geometry, p = g && g.parameters;
    if (o.isMesh && g.type === 'PlaneGeometry' && p.width >= 800) far = o;
    if (o.isMesh && g.type === 'BoxGeometry' && ((Math.abs(p.width - 44) < 0.01 && Math.abs(p.depth - 5.5) < 0.01) || (Math.abs(p.width - 6) < 0.01 && Math.abs(p.depth - 140) < 0.01))) yardRoads.push(o);
    if (o.isGroup && !HZ) { let hill = false; o.traverse((m) => { if (m.isMesh && m.geometry && m.geometry.type === 'SphereGeometry' && m.geometry.parameters.radius === 60) hill = true; }); if (hill) HZ = o; } }
  // the people of the opening's picture (as the yard's sample picture places them, yard/demo.js 'opening'), and the other inventors in the background
  const put = (p, x, y, z, a) => { p.at(x, y, z); p.face(a ?? toward([x, z], EYE2)); return p; };
  const pp = along(4.2, -0.5); put(yard.popper, pp[0], 0, pp[1]); yard.popper.face(toward(pp, EYE2) - 0.55); yard.popper.setHandle(false);
  const fp = along(4.6, 1.7); put(F.fizz, fp[0], 0, fp[1]).pose('fling');
  const jp = along(2.9, 1.9); put(F.juno, jp[0], 0, jp[1]).pose('lean'); F.juno.root.visible = false;
  // PROUD-PLAN round 2 item 5: the Soup Twins stand clear of the board of maker's marks, each turned to look at the child's door
  { const S = SHEDS.child, dx = S.x - 0.9, dz = S.z - S.d / 2 - 0.1; put(F.soupA, 7.9, 0, 5.2, toward([7.9, 5.2], [dx, dz])).pose('stand'); put(F.soupB, 7.1, 0, 5.6, toward([7.1, 5.6], [dx, dz])).pose('stand'); }
  yard.setClock('9:00');
  // Popper's stand: two red shelves to its left, with five places for the ideas (the level's own prop, like Crazy Brief's shelf)
  const RED = M('#b23a30', { shine: 30 }), CU = M(COL.copper, { shine: 80 });
  const lowA = along(4.0, -1.62), lowB = along(4.0, -3.5), mid = [(lowA[0] + lowB[0]) / 2, (lowA[1] + lowB[1]) / 2];
  const low = group(yard.root, mid[0], 0, mid[1], toward(mid, EYE2)); box(low, 0, 0.66, 0, 2.95, 0.08, 0.7, RED); box(low, 0, 0.74, 0.34, 2.95, 0.05, 0.04, CU); for (const x of [-1.4, 1.4]) box(low, x, 0, 0, 0.1, 0.66, 0.6, M('#8e2f27'));
  const hiA = along(4.75, -2.05), hiB = along(4.75, -3.05), hm = [(hiA[0] + hiB[0]) / 2, (hiA[1] + hiB[1]) / 2];
  const hi = group(yard.root, hm[0], 0, hm[1], toward(hm, EYE2)); box(hi, 0, 1.98, 0, 1.9, 0.08, 0.6, RED); box(hi, 0, 2.06, 0.29, 1.9, 0.05, 0.04, CU); for (const x of [-0.9, 0.9]) box(hi, x, 0, -0.1, 0.1, 1.98, 0.12, M('#8e2f27'));
  buildShedThings();
  life = alive(yard, { busy: () => ST.pulling || ST.painting || ST.stamping });
  life.add(tk.root, { click: () => { tk.blow(true); setTimeout(() => tk.blow(false), 1600); }, sound: 'pop' });
}

// ---- the shed's things: five tins on yellow plates, the board of six stamps, Juno's roller and the paint that the roller lays on the door ---------------
const DOOR = (() => { const S = SHEDS.child; return { x: S.x - 0.9, z: S.z - S.d / 2 - 0.1, w: 1.32, h: 2.36, y: 0.06 }; })();
const STAMP_TEX = {};
function stampTexture(name) { if (STAMP_TEX[name]) return STAMP_TEX[name]; const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); x.fillStyle = '#f4ecd8'; x.beginPath(); x.arc(64, 64, 62, 0, 7); x.fill(); drawStamp(x, name, 64, 64, 42, '#26355e');
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; STAMP_TEX[name] = t; return t; }
function buildShedThings() {
  const R = yard.root, toCam = (x, z) => Math.atan2(SHEDCAM.eye[0] - x, SHEDCAM.eye[2] - z);
  // the tins stand in a row on the ground in front of the shed, each on a yellow plate
  PAINTS.forEach((p, i) => { const x = DOOR.x + 1.55 - i * 0.78, z = DOOR.z - 1.15 - Math.abs(i - 2) * 0.1; const g = group(R, x, 0, z, toCam(x, z)); g.visible = false;
    const plateM = cyl(g, 0, 0, 0, 0.3, 0.32, 0.05, M(PRESS_YELLOW, { shine: 40, em: 0.06 })); const tin = group(g, 0, 0.05, 0);
    cyl(tin, 0, 0, 0, 0.17, 0.17, 0.3, M('#c9ced6', { shine: 90 })); cyl(tin, 0, 0.06, 0, 0.175, 0.175, 0.17, M(COL.paints[p], { shine: 20 })); cyl(tin, 0, 0.3, 0, 0.18, 0.18, 0.03, M('#9aa4b0', { shine: 90 }));
    cyl(tin, 0, 0.31, 0, 0.13, 0.13, 0.03, M(COL.paints[p], { shine: 80 })); const handle = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.012, 6, 16, Math.PI), M('#9aa4b0')); handle.position.y = 0.32; tin.add(handle);
    tins.push({ p, g, tin, plateM, lift: 0 }); });
  // the board of stamps beside the door, on its two legs; each stamp hangs on a yellow plate, its rubber face (the mark) turned to the camera
  const bx = DOOR.x - 1.85, bz = DOOR.z - 0.5; board = group(R, bx, 0, bz, toCam(bx, bz)); board.visible = false;
  for (const x of [-0.72, 0.72]) box(board, x, 0, -0.05, 0.08, 1.05, 0.08, M(COL.woodDark));
  box(board, 0, 0.95, -0.06, 1.7, 1.12, 0.06, M('#a6744a')); box(board, 0, 2.07, -0.06, 1.78, 0.06, 0.08, M(COL.woodDark));
  STAMPS.forEach((n, i) => { const c = i % 3, r = Math.floor(i / 3), g = group(board, -0.54 + c * 0.54, 1.75 - r * 0.52, 0);
    const pl = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.04, 28), M(PRESS_YELLOW, { shine: 40, em: 0.06 })); pl.rotation.x = Math.PI / 2; pl.castShadow = true; g.add(pl);
    const st = group(g, 0, 0, 0.04); const face = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.05, 24), [M('#3a3f4a'), new THREE.MeshPhongMaterial({ map: stampTexture(n), shininess: 10 }), M('#3a3f4a')]);
    face.rotation.x = Math.PI / 2; face.position.z = 0.03; st.add(face); const knob = cyl(st, 0, 0, 0, 0.06, 0.07, 0.16, M(COL.wood, { shine: 30 }), { rx: Math.PI / 2 }); knob.position.set(0, 0, -0.02);
    stamps.push({ n, g, st, pl, lift: 0, busy: false }); });
  // Juno's paint roller: a short pole and a roller, in the colour of the tin she dips it in
  roller = group(R); roller.visible = false; const pole = cyl(roller, 0, 0, 0, 0.025, 0.025, 1.1, M(COL.wood)); pole.rotation.z = 0.35;
  const rl = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.42, 14), M('#f2e6cc')); rl.rotation.z = Math.PI / 2; rl.position.set(-0.38, 1.05, 0); rl.castShadow = true; roller.add(rl); roller.userData.rl = rl;
  // the new paint on the door grows from the bottom as the roller goes up
  paintCover = new THREE.Mesh(new THREE.BoxGeometry(DOOR.w, 1, 0.03), M('#8c939c')); paintCover.visible = false; R.add(paintCover);
}

// ---- Florence's band, speech bubbles and the layer over the picture --------------------------------------------------------------------------------
const flo = (lines) => { says([].concat(lines).filter(Boolean)); };
const layer = document.createElement('div'); layer.id = 'ii'; view.append(layer);
const el = (tag, cls, html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
const toView = (v) => { const r = view.getBoundingClientRect(); const [x, y] = project(v.x, v.y, v.z, r); return [x - r.left, y - r.top]; };
const wpos = (o, dy = 0) => { const v = new THREE.Vector3(); o.getWorldPosition(v); v.y += dy; return v; };
let bub = null, bubAnchor = null;
function bubble(anchor, text) { closeBubble(); bub = el('div', 'ii-bub'); bub.textContent = text; layer.append(bub); bubAnchor = anchor; placeBubble(); return bub; }
function closeBubble() { if (bub) bub.remove(); bub = null; bubAnchor = null; }
function placeBubble() { if (!bub || !bubAnchor) return; const [x, y] = toView(bubAnchor()), w = bub.offsetWidth, h = bub.offsetHeight, vw = view.clientWidth;
  const left = Math.max(8, Math.min(vw - w - 8, x - w / 2)), top = Math.max(8, y - h - 14); bub.style.left = `${left}px`; bub.style.top = `${top}px`; bub.style.setProperty('--tail', `${Math.max(16, Math.min(w - 16, x - left))}px`); }
const head = (p, dy = 0.5) => () => wpos(p.head, dy);

// the lever: a round, empty button over Popper's yellow handle (the handle is the yellow; the button only takes the click and the turning outline)
const lever = el('button', 'ii-lever'); lever.setAttribute('aria-label', 'Popper’s lever'); lever.dataset.pressShine = 'no'; lever.hidden = true; layer.append(lever);
// BUILD-PLAN II-5: the lever is pulled down by its handle, half-way is enough, and it springs back when it is let go sooner. A plain click, or a press of the keyboard, pulls it by itself. After each pull a fresh hand waits
let leverHand = null, leverEnds = null; const canPull = () => !!yard && !lever.hidden && !lever.classList.contains('off') && !ST.pulling && !document.body.dataset.instruct && ['pull', 'ideas', 'found'].includes(ST.phase);
function leverEnd(i) { const key = `${view.clientWidth}x${view.clientHeight}`; if (!leverEnds || leverEnds.key !== key) { const P = yard.popper, r = view.getBoundingClientRect(), at = (k) => { P.pull(k).tick(lastT, 0); const [x, y] = toView(wpos(P.handle)); return [x + r.left, y + r.top]; }; leverEnds = { key, at: [at(0), at(1)] }; } return leverEnds.at[i]; }
function armLever() { if (leverHand) leverHand.stop(); leverEnds = null;
  leverHand = handPull({ view: lever, hit: canPull, from: () => leverEnd(0), to: () => leverEnd(1), enough: 0.5, autoSec: 0.25, next: () => nextThing() === lever,
    onHint: (k) => yard.popper.pull(k), onProgress: (k, i) => yard.popper.pull(k + i.shake[1] / 60), onDone: () => { armLever(); if (canPull()) pull({ byHand: true }); else yard.popper.pull(0); } }); }
lever.onclick = (e) => { if (!e.detail && leverHand) leverHand.auto(); };
// the tins and the stamps: round, empty buttons over the yellow plates in the picture
const tinBtns = PAINTS.map((p, i) => { const b = el('button', 'ii-pick tin'); b.setAttribute('aria-label', p); b.dataset.paint = p; b.dataset.pressShine = 'no'; b.hidden = true; b.onclick = () => choosePaint(p);
  b.onpointerenter = () => { if (tins[i]) tins[i].lift = 1; sound('tick', { toy: true, gain: 0.5 }); }; layer.append(b); return b; });
const stampBtns = STAMPS.map((n, i) => { const b = el('button', 'ii-pick stamp'); b.setAttribute('aria-label', n); b.dataset.stamp = n; b.dataset.pressShine = 'no'; b.hidden = true; b.onclick = () => chooseStamp(n);
  b.onpointerenter = () => { if (stamps[i]) stamps[i].lift = 1; sound('tick', { toy: true, gain: 0.5 }); }; layer.append(b); return b; });

// ---- every picture ------------------------------------------------------------------------------------------------------------------------------------
const bursts = makeBursts(THREE, s.scene);
let lastT = 0, jT = -1, going = false, worldOn = JOURNEY, lookK = -1, skyK = -1, chainT = 0;
const T_BOARD = TIMES.dive, T_RIDE = T_BOARD + TIMES.board, T_STOP = T_RIDE + TIMES.ride;
const C0 = rideCam(0);
s.tick = (t) => { const dt = lastT ? Math.min(0.1, t - lastT) : 0; lastT = t; bursts.tick(dt);
  if (world) world.tick(t); if (arr) arr.tick(t, dt);
  if (going && jT >= 0) rideStep(dt);
  let spd = 0; if (going && jT >= T_RIDE && jT < T_STOP) { const u = (jT - T_RIDE) / TIMES.ride, du = 0.002; spd = (drive(Math.min(1, u + du)) - drive(u)) * path.length / (du * TIMES.ride); }
  tk.tick(t, dt, spd);
  if (yard) { yard.tick(t, dt); for (const m of ST.models) m.tick(t, dt);
    for (const q of tins) { q.lift = Math.max(0, q.lift - dt * 2.5); q.tin.position.y = 0.05 + Math.sin(q.lift * Math.PI) * 0.08; }
    for (const q of stamps) { q.lift = Math.max(0, q.lift - dt * 2.5); if (!q.busy) q.st.position.z = 0.04 + Math.sin(q.lift * Math.PI) * 0.06; }
    crossers(t); }
  place(); };

// ---- the journey: the dive from the map, the ride and the settle on Fair Lane --------------------------------------------------------------------------
function setOff() { if (going || (title && !title.gone) || ST.phase !== 'map') return; if (arr && !arr.over) arr.finish(); going = true; C.moveOn++; firstAct(); ST.step = 'ride'; ST.phase = 'ride';
  if (dest) dest.el.classList.remove('tap'); for (const p of Object.values(signs)) p.hide = true; sound('bell', { gain: 0.7 });
  buildAll(); yard.root.visible = false; applyLook(0); jT = 0; ST.rideT0 = performance.now();
  flo([W.ride]); setTray(seenRide() ? [skipBtn()] : []); }
function skipBtn() { const b = btn(W.skip, 'sun small skip', skipRide); b.dataset.pressShine = 'no'; return b; }
// the look between the map's (k = 0) and the yard's morning (k = 1)
function applyLook(k) { if (!YLOOK) return; const A = MAPLOOK, B = YLOOK; s.sun.color.copy(A.sunC).lerp(B.sunC, k); s.sun.intensity = lerp(A.sunI, B.sunI, k); s.hemi.color.copy(A.hemiC).lerp(B.hemiC, k); s.hemi.groundColor.copy(A.hemiG).lerp(B.hemiG, k); s.hemi.intensity = lerp(A.hemiI, B.hemiI, k);
  if (s.scene.fog) { s.scene.fog.color.copy(A.fogC).lerp(B.fogC, k); s.scene.fog.density = lerp(A.fogD, B.fogD, k * k); } s.bloom = lerp(A.bloom, B.bloom, k); s.ao = lerp(A.ao, B.ao, k);
  if (Math.abs(k - skyK) > 0.05 || (k === 1 && skyK !== 1) || (k === 0 && skyK !== 0)) { skyK = k; const sky = MAPSKY.map((c, i) => '#' + new THREE.Color(c).lerp(new THREE.Color(YLOOK.sky[i]), k).getHexString()); drawSky(0, 0, [sky, sky, sky]); } }
function sunAround(cx, cz, half, k) { const d = MAPDIR.clone().lerp(YLOOK ? YLOOK.dir : MAPDIR, k).normalize(), sc = s.sun.shadow.camera;
  s.sun.target.position.set(cx, 0, cz); s.sun.target.updateMatrixWorld(); s.sun.position.set(cx + d.x * 120, d.y * 120, cz + d.z * 120);
  if (Math.abs(sc.right - half) > 0.5) { Object.assign(sc, { left: -half, right: half, top: half, bottom: -half, near: 1, far: 300 }); sc.updateProjectionMatrix(); } }
function showWorld(on) { worldOn = on; if (wg) wg.visible = on; if (far) far.visible = !on; if (HZ) HZ.visible = !on; for (const r of yardRoads) r.visible = !on; }
function rideStep(dt) { jT += dt * SPEED; const t = jT;
  if (t < T_BOARD) { const k = t / TIMES.dive, e = smooth(k); s.eye = mix3(MAPV.eye, C0.eye, e); s.at = mix3(MAPV.at, C0.at, smooth(clamp(k * 1.25))); s.fov = lerp(MAPV.fov, C0.fov, e);
    tk.scale(lerp(TOKEN, 1, smooth(clamp((k - 0.15) / 0.85)))); cam.near = lerp(4, 0.4, e); placeTrike(0); sunAround(lerp(MAPV.at[0], PATH[0][0], e), lerp(MAPV.at[2], PATH[0][1], e), lerp(330, 60, e), 0); }
  else if (t < T_STOP) { tk.scale(1); const u = clamp((t - T_RIDE) / TIMES.ride), R = rideCam(u); placeTrike(drive(u) * path.length); s.eye = R.eye; s.at = R.at; s.fov = R.fov; cam.near = u > 0.7 ? 0.15 : 0.4;
    // the yard appears ahead on the last road north; the map's small model of the fair gives way to it, and the light moves to the yard's morning
    if (u > 0.45 && !yard.root.visible) { yard.root.visible = true; if (world && world.marks.inv) world.marks.inv.visible = false; if (far) far.visible = false; if (HZ) HZ.visible = false; for (const r of yardRoads) r.visible = false; }
    const lk = smooth(clamp((u - 0.5) / 0.42)); if (Math.abs(lk - lookK) > 0.01) { lookK = lk; applyLook(lk); }
    sunAround(R.p.x, R.p.z, lerp(60, 40, smooth(clamp((u - 0.6) / 0.4))), lk);
    if (u > 0.84 && worldOn) showWorld(false);
    // the trike's ticking chain and the pop of its bubbles; the yard's morning fades in over the last third
    chainT -= dt; if (chainT <= 0) { chainT = 0.16; sound('tick', { gain: 0.7 }); if (Math.random() < 0.25) sound('pop', { gain: 0.35 }); }
    if (u > 0.66 && !ST.amb) { ST.amb = true; ambience('morning'); } }
  else if (t < T_STOP + TIMES.settle) { if (worldOn) showWorld(false); if (lookK < 1) { lookK = 1; applyLook(1); } placeTrike(path.length); const k = smooth((t - T_STOP) / TIMES.settle), R = rideCam(1);
    s.eye = mix3(R.eye, OPEN.eye, k); s.at = mix3(R.at, OPEN.at, k); s.fov = lerp(R.fov, OPEN.fov, k); sunAround(0, 0, 40, 1); cam.near = 0.1; }
  else { going = false; jT = -1; C.ride = Math.round((performance.now() - ST.rideT0) / 100) / 10; waited(C.ride); markRide(); toLane(); arrival(); } }
function skipRide() { if (ST.phase !== 'ride') return; C.moveOn++; firstAct(); ST.skipped = true; going = false; jT = -1; markRide(); toLane(); arrival(); }
// the picture of the lane as it is after the ride
function toLane() { buildAll(); yard.root.visible = true; showWorld(false); if (world && world.marks.inv) world.marks.inv.visible = false; if (lookK < 1) { lookK = 1; applyLook(1); }
  sunAround(0, 0, 40, 1); tk.scale(1); placeTrike(path.length); tk.blow(false); tk.juno.root.visible = false; F.juno.root.visible = true; Object.assign(s, { eye: OPEN.eye.slice(), at: OPEN.at.slice(), fov: OPEN.fov }); cam.near = 0.1; cam.far = 1200;
  if (!ST.amb) { ST.amb = true; ambience('morning'); } }

// ---- the arrival: a bubble pops on the camera, the title shows for three seconds, and the pages ---------------------------------------------------------
let cornerMade = false;
function corner() { if (cornerMade) return; cornerMade = true; if (!FRAMED) cornerButton({ into: view, icon: 'map', says: W.yardMap, label: W.yardMap, buttonClass: 'btn sun', map: () => { location.href = '../../game/index.html'; } }); glass(DISCOVERIES, { slip: 'top' }); }
async function arrival(o = {}) { ST.step = 'arrive'; ST.phase = 'arrive'; setTray([]); corner(); flo([]);
  await briefing({ id: 'inv', text: REWARDS.briefing });   // the shared mission card, once in each attempt (explorer/briefing.js); nothing else shows while it stands
  if (!o.quiet) { const pop = el('div', 'ii-pop'); layer.append(pop); sound('pop', { gain: 1 }); setTimeout(() => sound('pop', { gain: 0.6 }), 120); setTimeout(() => pop.remove(), 900); }
  showTitle(view, W.game, W.title); flo([]); await wait(o.quiet ? 0.2 : 3.0);
  await arrivePages(); toPull(); }
function arrivePages() {
  const list = [];
  if (ST.skipped) list.push({ say: [W.ride], show: () => point(() => ring(F.juno, 1.0, 96)), hide: () => point(null) });
  list.push({ say: [W.popper], show: () => { bubble(head(F.fizz, 0.95), W.fizz); point(() => ring(yard.popper.root, 1.5, 150)); }, hide: () => { point(null); closeBubble(); } });
  return pages(list, { say: (p) => flo(p), tray: setTray, button: btn, seen: 'inventions.opening.told' }); }
// a circle round a thing in the picture, for point()
function ring(obj, dy, r) { const vr = view.getBoundingClientRect(), [x, y] = toView(wpos(obj.root || obj, dy)); return { x: x + vr.left, y: y + vr.top, r }; }

// ---- the lever and the ideas for nobody ------------------------------------------------------------------------------------------------------------
function toPull() { ST.step = 'pull'; ST.phase = 'pull'; yard.popper.setHandle(true); lever.hidden = false; armLever(); flo([W.pull]); }
async function pull(o = {}) {
  if (ST.pulling || document.body.dataset.instruct) return; if (!['pull', 'ideas', 'found'].includes(ST.phase)) return;
  const n = ST.pulls++, P0 = yard.popper, t0 = performance.now(), fast = !!o.fast; if (!fast) { C.actions++; firstAct(); }
  ST.pulling = true;
  // the lever is down (pulled by the child's hand or by the plain click) and goes back up while Popper rattles
  // BUILD-PLAN II-5: on every later pull the steps lie over one another, so that the capsule is out in less than a second
  const later = n > 0, prev = ST.models[ST.models.length - 1]; let moved = null;
  if (!fast) { sound('rattle'); if (!o.byHand) await tw(0.25, (q) => P0.pull(ease(q))); P0.rattle(5); tw(0.25, (q) => P0.pull(1 - ease(q)));
    if (prev && prev.where === 'tray') moved = toStand(prev, false); await wait(later ? 0.15 : 0.5); }
  if (n >= NOBODY.length) { if (!fast) { P0.rattle(0.45); await wait(0.45); sound('rattle', { gain: 0.6 }); } ST.pulling = false; flo([W.allDay]); return; }
  // the idea before this one has hopped from the tray to its place on the stand; then Popper is quite still for one breath, and everything is quiet
  if (fast && prev && prev.where === 'tray') await toStand(prev, true);
  if (!fast) { P0.rattle(0); await breath({ sec: 0.3 }); await moved; }
  // the bell, and a capsule drops from the chute into the tray and opens by itself
  const trayAt = wpos(P0.tray, 0.08);
  if (!fast) { sound('bell', { gain: 0.8 }); P0.ring(); await capsule(trayAt, later); }
  const d = NOBODY[n], m = makeModel(yard.root, d.id); m.n = n; m.where = 'tray'; m.root.position.copy(trayAt); m.root.rotation.y = toward([trayAt.x, trayAt.z], EYE2); ST.models.push(m);
  life.add(m.root, { click: () => sound(m.trick(), { toy: true }) });
  m.tk = el('div', 'ii-ticket', `<b>${d.name}</b>${d.ticket ? `<span>${d.ticket}</span>` : ''}`); layer.append(m.tk);
  if (!fast) { await tw(later ? 0.25 : 0.35, (q) => m.root.scale.setScalar(Math.max(0.05, ease(q) * (1 + Math.sin(q * Math.PI) * 0.2)))); m.root.scale.setScalar(1); sound('pop', { gain: 0.6 }); }
  waited((performance.now() - t0) / 1000); window.fair.lastCapsule = Math.round(performance.now() - t0) / 1000; ST.pulling = false;
  if (n === 0) { ST.phase = 'ideas'; ST.step = 'ideas'; flo([W.after1]); }
  else if (n === 1) flo([W.after2]);
  else if (n === 2) { if (!o.noPages) await afterThree(fast); }
  else flo([W.nobody3]);
}
// a coral capsule drops from the chute into the tray and splits open
async function capsule(to, quick = false) { const from = wpos(yard.popper.tray, 0.45), cap = group(yard.root); const top = ball(cap, 0, 0.06, 0, 0.13, M(COL.coral, { shine: 90 }), { scale: [1, 0.7, 1] }), bot = ball(cap, 0, -0.04, 0, 0.13, M('#f2e6cc', { shine: 90 }), { scale: [1, 0.7, 1] });
  sound('pock'); bursts.burst('puff', from, { size: 'm', unit: unitFor(cam, from, view) }); await tw(quick ? 0.2 : 0.3, (q) => { cap.position.set(lerp(from.x, to.x, q), lerp(from.y, to.y + 0.12, q) + Math.sin(q * Math.PI) * 0.25, lerp(from.z, to.z, q)); cap.rotation.z = q * 5; });
  const open = tw(0.25, (q) => { top.position.y = 0.06 + q * 0.4; top.rotation.z = q * 1.2; bot.position.y = -0.04 - q * 0.05; top.scale.setScalar(1 - q * 0.9); bot.scale.setScalar(1 - q * 0.9); }).then(() => yard.root.remove(cap)); if (!quick) await open; }   // quick: the idea grows while the capsule is still opening
async function toStand(m, fast) { const sl = SLOTS[m.n], p = along(sl[0], sl[1]), from = m.root.position.clone(), y = sl[2]; m.where = 'stand';
  const ry = toward(p, EYE2); if (fast) { m.root.position.set(p[0], y, p[1]); m.root.rotation.y = ry; return; }
  await tw(0.4, (q) => { const e = ease(q); m.root.position.set(lerp(from.x, p[0], e), lerp(from.y, y, e) + Math.sin(q * Math.PI) * 0.45, lerp(from.z, p[1], e)); }); m.root.rotation.y = ry; sound('tick', { gain: 0.7 }); }
// after the third idea: Juno laughs and Ms Fizz applauds, the third idea joins the others, and three pages
async function afterThree(fast) { ST.phase = 'nobody'; ST.step = 'nobody'; lever.classList.add('off');
  if (!fast) { F.juno.cheer(1.4); sound('hm', { gain: 0.6 }); F.fizz.pose('clap'); for (let i = 0; i < 5; i++) setTimeout(() => sound('tick', { gain: 1 }), i * 160); await wait(1.0); }
  const last = ST.models[2]; if (last && last.where === 'tray') await toStand(last, fast); if (!fast) await wait(0.3); F.fizz.pose('fling');
  await nobodyPages(0); }
function nobodyPages(from = 0) {
  const list = [
    { say: [W.nobody1], show: () => {}, hide: () => {} },
    { say: [W.nobody2], show: () => point(() => ring(yard.popper.globe, 0.66, 82)), hide: () => point(null) },
    { say: [W.nobody3], show: () => point(() => ring(yard.popper.slot, 0.0, 46)), hide: () => point(null) },
  ].slice(from);
  return pages(list, { say: (p) => flo(p), tray: setTray, button: btn }).then(() => { ST.phase = 'found'; ST.step = 'nobody'; lever.classList.remove('off'); flo([W.nobody3]); setTray([btn(W.find, 'sun', findWorkshop)]); }); }

// ---- the shed: the camera turns, Juno walks in, the colour and the maker's mark ------------------------------------------------------------------------
const JUNO_SHED = [13.6, 4.4];   // PROUD-PLAN round 2 item 5 (was [13.35, 2.6])
async function findWorkshop(o = {}) { if (ST.phase !== 'found') return; if (!o.direct) C.moveOn++; ST.phase = 'turning'; ST.step = 'shed'; setTray([]); closeBubble(); lever.hidden = true; yard.popper.setHandle(false);
  const from = { eye: s.eye.slice(), at: s.at.slice(), fov: s.fov }, J = F.juno, j0 = J.root.position.clone(), j1 = JUNO_SHED;
  J.root.rotation.y = Math.atan2(j1[0] - j0.x, j1[1] - j0.z); J.pose('step'); tins.forEach((q) => { q.g.visible = true; q.g.scale.setScalar(0.01); });
  const T0 = performance.now();
  await tw(o.direct ? 0.01 : 2.0, (q) => { const e = smooth(q); s.eye = mix3(from.eye, SHEDCAM.eye, e); s.at = mix3(from.at, SHEDCAM.at, e); s.fov = lerp(from.fov, SHEDCAM.fov, e);
    J.at(lerp(j0.x, j1[0], ease(q)), 0, lerp(j0.z, j1[1], ease(q))); J.L.rotation.x = Math.sin(q * 26) * 0.5; J.R.rotation.x = -Math.sin(q * 26) * 0.5; tins.forEach((t, i) => t.g.scale.setScalar(clamp((q - 0.5 - i * 0.06) * 3, 0.01, 1))); });
  Object.assign(s, { eye: SHEDCAM.eye.slice(), at: SHEDCAM.at.slice(), fov: SHEDCAM.fov }); J.at(j1[0], 0, j1[1]);
  tins.forEach((t) => t.g.scale.setScalar(1)); J.pose('point'); J.face(Math.atan2(DOOR.x - j1[0], DOOR.z - j1[1])); waited((performance.now() - T0) / 1000);
  ST.phase = 'shed'; bubble(head(J, 0.5), W.junoShed); flo([W.shed]); refreshShed(); }
function refreshShed() { const on = ST.phase === 'shed' && !ST.painting && !ST.stamping; tinBtns.forEach((b) => { b.hidden = ST.phase !== 'shed'; b.classList.toggle('off', !on); });
  stampBtns.forEach((b) => { b.hidden = !(ST.phase === 'shed' && board.visible); b.classList.toggle('off', !on); });
  tinBtns.forEach((b) => b.classList.toggle('chosen', b.dataset.paint === ST.paint)); stampBtns.forEach((b) => b.classList.toggle('chosen', b.dataset.stamp === ST.stamp));
  const want = ST.phase === 'shed' && ST.paint && ST.stamp && !ST.painting && !ST.stamping;
  if (want && !ST.readyBtn) { ST.readyBtn = btn(W.ready, 'sun', () => shedDone()); setTray([ST.readyBtn]); } else if (!want && ST.readyBtn && ST.phase === 'shed') { ST.readyBtn = null; setTray([]); } }
async function choosePaint(p, o = {}) { if (ST.phase !== 'shed' || ST.painting || ST.stamping) return; if (!o.fast) { C.decisions++; firstAct(); } ST.painting = true; closeBubble(); refreshShed();
  const T0 = performance.now(), J = F.juno, j0 = J.root.position.clone(), spot = [DOOR.x + 1.05, DOOR.z - 0.75], hex = COL.paints[p];
  const tin = tins.find((q) => q.p === p); tin.lift = 1; sound('pock', { gain: 0.6 });
  if (!o.fast) { J.pose('step'); J.root.rotation.y = Math.atan2(spot[0] - j0.x, spot[1] - j0.z); await tw(0.55, (q) => { J.at(lerp(j0.x, spot[0], ease(q)), 0, lerp(j0.z, spot[1], ease(q))); J.L.rotation.x = Math.sin(q * 14) * 0.5; J.R.rotation.x = -Math.sin(q * 14) * 0.5; }); }
  // the roller: dipped in the colour, then rolled up the door in two seconds; the new colour grows behind it from the bottom
  roller.userData.rl.material = M(hex, { shine: 30 }); J.pose('hold'); J.face(Math.atan2(DOOR.x - spot[0], DOOR.z - spot[1]) + 0.25);
  const cover = paintCover; cover.material = M(hex, { shine: 20 }); cover.position.set(DOOR.x, DOOR.y, DOOR.z - 0.04); cover.scale.y = 0.001; cover.visible = true; roller.visible = !o.fast; yard.sheds.mark.visible = false;
  let sw = 0;
  await tw(o.fast ? 0.01 : 2.0, (q) => { const pass = q < 0.5 ? q * 2 : 1, back = q < 0.5 ? 0 : (q - 0.5) * 2, h = DOOR.h * pass, y = DOOR.y + (q < 0.5 ? h : DOOR.h * (1 - back * 0.6));
    cover.scale.y = Math.max(0.001, h); cover.position.y = DOOR.y + h / 2; roller.position.set(DOOR.x - 0.38 + Math.sin(q * 12) * 0.05, y - 1.05, DOOR.z - 0.2); roller.rotation.y = Math.PI;
    roller.userData.rl.rotation.x += 0.3; sw -= 1; if (sw < 0 && !o.fast) { sw = 14; sound('splat', { gain: 0.35 }); } });
  yard.setPaint(p); cover.visible = false; roller.visible = false; ST.paint = p;
  // the yard's setPaint shows the mark and the flag at once; they wait for the child's own stamp
  if (!ST.stamp) { yard.sheds.mark.visible = false; yard.sheds.flag.visible = false; } else { yard.setStamp(ST.stamp); yard.sheds.mark.visible = true; }
  if (!o.fast) await tw(0.5, (q) => { J.at(lerp(spot[0], JUNO_SHED[0], ease(q)), 0, lerp(spot[1], JUNO_SHED[1], ease(q))); });
  J.at(JUNO_SHED[0], 0, JUNO_SHED[1]); J.face(Math.atan2(DOOR.x - JUNO_SHED[0], DOOR.z - JUNO_SHED[1])); J.pose('point');
  if (!board.visible) { board.visible = true; board.scale.setScalar(0.01); if (!o.fast) { sound('clank', { gain: 0.5 }); await tw(0.35, (q) => board.scale.setScalar(Math.max(0.01, ease(q)))); } board.scale.setScalar(1); }
  waited((performance.now() - T0) / 1000); ST.painting = false; refreshShed(); }
async function chooseStamp(n, o = {}) { if (ST.phase !== 'shed' || ST.painting || ST.stamping || !board.visible) return; if (!o.fast) { C.decisions++; firstAct(); } ST.stamping = true; refreshShed();
  const T0 = performance.now(), q = stamps.find((x) => x.n === n), st = q.st; q.busy = true;
  const homeP = st.position.clone(), homeQ = st.quaternion.clone(), from = wpos(st), to = new THREE.Vector3(DOOR.x, DOOR.y + 1.35, DOOR.z - 0.22);
  // the stamp flies to the door, presses with a thump, and goes back to its plate
  if (!o.fast) { yard.root.attach(st); await tw(0.45, (k) => { const e = ease(k); st.position.set(lerp(from.x, to.x, e), lerp(from.y, to.y, e) + Math.sin(k * Math.PI) * 0.4, lerp(from.z, to.z, e)); st.rotation.set(0, 0, 0); });
    await tw(0.12, (k) => { st.position.z = to.z + k * 0.12; }); sound('bonk', { gain: 1 }); }
  yard.setStamp(n); ST.stamp = n; yard.sheds.mark.visible = !!ST.paint;
  if (!o.fast) { await tw(0.12, (k) => { st.position.z = to.z + 0.12 - k * 0.12; }); q.g.attach(st); const a = st.position.clone(), qa = st.quaternion.clone(); await tw(0.4, (k) => { st.position.lerpVectors(a, homeP, ease(k)); st.quaternion.slerpQuaternions(qa, homeQ, ease(k)); }); }
  st.position.copy(homeP); st.quaternion.copy(homeQ); q.busy = false;
  // the flag with the mark runs up the pole
  const fl = yard.sheds.flag; fl.visible = !!ST.paint; if (ST.paint && !o.fast) { sound('hoist', { gain: 0.8 }); await tw(0.9, (k) => { fl.position.y = lerp(0.3, 2.05, ease(k)); fl.rotation.y = Math.sin(k * 20) * 0.15 * (1 - k); }); sound('rattle', { gain: 0.35 }); }
  fl.position.y = 2.05; fl.rotation.y = 0;
  waited((performance.now() - T0) / 1000); ST.stamping = false; refreshShed(); }

// ---- the shed is ready; the call from the tower; the end ------------------------------------------------------------------------------------------------
async function shedDone(o = {}) { if (ST.phase !== 'shed' || !ST.paint || !ST.stamp) return; if (!o.fast) C.moveOn++; ST.phase = 'call'; ST.step = 'call'; ST.readyBtn = null; setTray([]); record.put('mark', { paint: ST.paint, stamp: ST.stamp });
  tinBtns.forEach((b) => { b.hidden = true; }); stampBtns.forEach((b) => { b.hidden = true; });
  // the plates are no longer yellow once nothing on them can be pressed
  for (const t of tins) t.plateM.material = M('#b9ab92'); for (const q of stamps) q.pl.material = M('#8e6a48'); closeBubble();
  if (!o.fast) await wait(0.6);
  sound('whimper', { gain: 1 }); setTimeout(() => sound('whimper', { gain: 0.8 }), 650);
  // PROUD-PLAN round 2 item 5: at the call she stands turned to the camera by three quarters, towards the tower, and looks at the tower
  const J = F.juno; J.pose('stand'); { const p = [J.root.position.x, J.root.position.z], toCam = toward(p, [SHEDCAM.eye[0], SHEDCAM.eye[2]]), toTow = toward(p, [TOWER.x, TOWER.face]); let d = toTow - toCam; d = Math.atan2(Math.sin(d), Math.cos(d)); J.face(toCam + Math.sign(d) * Math.min(Math.abs(d), Math.PI / 4)); }
  J.look(new THREE.Vector3(TOWER.x, 6, TOWER.face));
  if (!o.fast) await wait(0.9);
  bubble(head(J, 0.5), W.junoCall); flo([W.call]); tell('end');
  setTray([btn(NEXT || W.goMap, 'sun', () => { C.moveOn++; ST.phase = 'left'; tell('next'); if (!FRAMED) location.href = '../../game/index.html'; })]); }

// ---- the other inventors crossing the lane in the background ---------------------------------------------------------------------------------------
function crossers(t) { const go = (p, x0, z0, x1, z1, per, off) => { const q = (t / per + off) % 1, back = q > 0.5, k = back ? (1 - q) * 2 : q * 2, x = lerp(x0, x1, k), z = lerp(z0, z1, k);
    p.at(x, 0, z); p.root.rotation.y = back ? Math.atan2(x0 - x1, z0 - z1) : Math.atan2(x1 - x0, z1 - z0); p.L.rotation.x = Math.sin(t * 7) * 0.45; p.R.rotation.x = -Math.sin(t * 7) * 0.45; };
  go(F.inv2, 2.2, -2.5, 3.4, 8.5, 22, 0.1); go(F.inv4, 6.6, 8.0, 5.6, -1.5, 17, 0.55); }

// tickets that would lie over one another are moved apart: the higher one rises (or, at the top edge, the lower one drops) by the overlap and a small gap
function unlapTickets() { const tks = ST.models.map((m) => m.tk).filter((e) => !e.hidden); if (tks.length < 2) return;
  const box = (e) => { const l = parseFloat(e.style.left), t = parseFloat(e.style.top); return { e, l, t, r: l + e.offsetWidth, b: t + e.offsetHeight }; };
  for (let pass = 0; pass < 6; pass++) { let moved = false; const bs = tks.map(box).sort((a, c) => a.t - c.t);
    for (let i = 0; i < bs.length; i++) for (let j = i + 1; j < bs.length; j++) { const a = bs[i], c = bs[j]; if (!(a.l < c.r && a.r > c.l && a.t < c.b + 4 && a.b + 4 > c.t)) continue;
      const up = a.b + 6 - c.t; if (a.t - up >= 4) { a.t -= up; a.b -= up; a.e.style.top = `${a.t}px`; } else { const dn = a.b + 6 - c.t; c.t += dn; c.b += dn; c.e.style.top = `${c.t}px`; } moved = true; }
    if (!moved) break; } }
// ---- placing the layer over the picture, every picture --------------------------------------------------------------------------------------------------
const onLane = () => !['turning', 'shed', 'call', 'left'].includes(ST.phase);
function place() {
  placeBubble(); const T = window.fair.targets, vr = view.getBoundingClientRect(), mid = (e) => { const r = e.getBoundingClientRect(); return r.width ? [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)] : null; };
  if (yard) { const [hx, hy] = toView(wpos(yard.popper.handle)); lever.style.left = `${hx}px`; lever.style.top = `${hy}px`; T.lever = lever.hidden ? null : mid(lever);
    for (const m of ST.models) { const [x, y] = toView(wpos(m.root, m.size[1] + 0.08)); m.tk.style.left = `${x - m.tk.offsetWidth / 2}px`; m.tk.style.top = `${y - m.tk.offsetHeight}px`; m.tk.hidden = !onLane();
      const c = toView(wpos(m.root, m.size[1] * 0.45)); T[`model:${m.id}`] = [Math.round(c[0] + vr.left), Math.round(c[1] + vr.top)]; }
    unlapTickets();
    tins.forEach((q, i) => { const b = tinBtns[i], [x, y] = toView(wpos(q.g, 0.12)), [, y2] = toView(wpos(q.g, 0.5)); const d = Math.max(60, Math.abs(y - y2) * 2.3); Object.assign(b.style, { left: `${x}px`, top: `${y - d * 0.18}px`, width: `${d}px`, height: `${d}px` }); T[`tin:${q.p}`] = b.hidden ? null : mid(b); });
    stamps.forEach((q, i) => { const b = stampBtns[i], [x, y] = toView(wpos(q.g)), [x2] = toView(wpos(q.g).add(new THREE.Vector3(0.22, 0, 0))); const d = Math.max(56, Math.abs(x2 - x) * 2.2); Object.assign(b.style, { left: `${x}px`, top: `${y}px`, width: `${d}px`, height: `${d}px` }); T[`stamp:${q.n}`] = b.hidden ? null : mid(b); }); }
  if (dest) T.sign = dest.hide ? null : mid(dest.el);
}

// the boxes in pixels of the picture of the people and things the brief gives sizes for, for the play script's checks
window.fair.boxes = () => { if (!yard) return {}; const out = {}, things = { popper: yard.popper.root, fizz: F.fizz.root, juno: F.juno.root, trike: tk.root, door: yard.sheds.door.l, flag: yard.sheds.flag };
  ST.models.forEach((m) => { things[`model:${m.id}`] = m.root; });
  for (const [k, o] of Object.entries(things)) { if (!o.visible && k !== 'flag') continue; const b = new THREE.Box3().setFromObject(o); if (b.isEmpty()) continue; let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const [px, py] = toView(new THREE.Vector3(x, y, z)); x0 = Math.min(x0, px); y0 = Math.min(y0, py); x1 = Math.max(x1, px); y1 = Math.max(y1, py); }
    out[k] = { box: [Math.round(x0), Math.round(y0), Math.round(x1), Math.round(y1)], w: Math.round(x1 - x0), h: Math.round(y1 - y0) }; }
  out.view = [view.clientWidth, view.clientHeight]; return out; };

// ---- the one next press, marked with .ii-next for ../../yard/click.js --------------------------------------------------------------------------------
function nextThing() { if (document.body.dataset.instruct || ST.pulling) return null;
  if (ST.phase === 'map' && arrived && dest) return dest.el;
  if ((ST.phase === 'pull' || ST.phase === 'ideas') && !lever.hidden) return lever;
  return null; }
setInterval(() => { const n = nextThing(); for (const e of document.querySelectorAll('.ii-next')) if (e !== n) e.classList.remove('ii-next'); if (n) n.classList.add('ii-next');
  lever.classList.toggle('busy', ST.pulling); }, 120);
clickLevel({ press: '.ii-lever, .ii-pick', next: '.ii-next', notNext: '.skip', title: false, off: (e) => e.classList.contains('off') || e.classList.contains('busy') || e.hidden });

// ---- starting the level, or opening it at one step (?at=) ----------------------------------------------------------------------------------------------
setScene(s); start();
async function begin() {
  if (JOURNEY) {
    ST.phase = 'map'; ui({ say: [], tray: [] });
    arr = arriveMap({ THREE, scene: wg, world, signs: (id) => signs[id], state: WS, wait: at === 'title', note: () => sound('bell', { gain: 0.25 }), done: () => { arrived = true; if (dest) dest.el.classList.add('tap'); if (ST.phase === 'map') flo([W.map]); } });
    if (at === 'title') { ST.step = 'title'; title = titleBeat({ name: W.game, onStart: () => { C.moveOn++; firstAct(); ST.step = 'map'; tell('start'); arr.begin(); } }); return; }
    ST.step = 'map'; if (at === 'map') return;
    // ?at=ride: the play of the opening from the yard map starts with the ride
    arr.finish(); setOff(); C.moveOn--; return;
  }
  // a step on the lane: the yard at once, the trike at its stop, no ride
  buildAll(); toLane(); corner();
  if (at.startsWith('arrive')) { ST.skipped = at === 'arrive.1'; await arrival({ quiet: true }); return; }
  toPull(); if (at === 'pull') return;
  if (at === 'ideas') { await pull({ fast: true }); return; }
  await pull({ fast: true }); await pull({ fast: true }); await pull({ fast: true, noPages: true });
  ST.phase = 'nobody'; ST.step = 'nobody'; await toStand(ST.models[2], true); lever.classList.add('off');
  if (at.startsWith('nobody')) { const from = at === 'nobody' ? 0 : Math.max(0, +at.split('.')[1] - 1); await nobodyPages(from); return; }
  ST.phase = 'found'; await findWorkshop({ direct: true });
  if (at === 'shed') return;
  const R = record.READY.mark; await choosePaint(R.paint, { fast: true }); await chooseStamp(R.stamp, { fast: true });
  if (at === 'mark') return;
  await shedDone({ fast: true });
}
requestAnimationFrame(() => requestAnimationFrame(() => begin()));
