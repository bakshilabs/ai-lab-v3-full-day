// Step 0 of Wildlife Detective, The Quiet River (the opening): the world map, the boat ride down Alder Brook in the dawn mist, the colour at Brook Landing,
// and at the angler's jetty the pool this morning against the ranger's photograph from last spring (BRIEF.md in this folder).
// Two scenes: the world map (worldmap.js) and the reserve (../../reserve/). The photograph is the reserve itself, drawn once at the start from the jetty's
// own camera in the clear light of 'dawn-bright', with the carpet of weed taken away and five living things put back (see NOTES.md).
// Addresses for checking: ?at=ride | landing | jetty | result, ?speed=N, ?next=<words>, ?ready, ?fx=on, ?plain. EVERY WORD ON SCREEN IS A PLACEHOLDER.
import { newScene, setScene, start, cam, tw, wait, ease, plate, hitBox, project, QS, SPEED, canvas, resize, THREE } from '../../../level-kit/stage.js';
import * as stage from '../../../level-kit/stage.js';
import { ui, btn, $, setPlace, says } from '../../../level-kit/shell.js';
import { beep, chime, jingle } from '../../../level-kit/sound.js';
import { buildReserve, reserveLook, applyLook, LOOKS } from '../../reserve/reserve.js';
import { alive } from '../../reserve/alive.js';
import { settled, frames } from '../../reserve/settle.js';
import { ambience, voice } from '../../reserve/reserve-sound.js';
import { MINE, lantern } from '../../reserve/machines.js';
import { kingfisher, otter, otterTricks, heron, dragonfly, deer, frog } from '../../reserve/animals.js';
import { Boxes, vcMat, mistify } from '../../reserve/common.js';
import { buildMap } from './worldmap.js';
import { bright } from '../../reserve/engage.js';
import { titleBeat } from '../../../world/title.js';
import { findingFlow } from '../../reserve/found-step.js';
import { briefing } from '../../../explorer/briefing.js';   // the mission briefing card (../../game/PART-2-PLAN.md section 4)
import { speakable } from '../../../explorer/speak.js';
import { REWARDS } from '../../game/rewards-data.js';
import { boatHum, hollow, farBird } from './sounds.js';

const PART = '0-the-quiet-river', KEY = 'wildlife.v1';
// ---- the words, copied from BRIEF.md (map, the notebook names and the evidence pill are placeholders of this builder: QUESTIONS.md) ------------
const WORDS = {
  map: ['This is the world map. Riverbend Reserve is here on the river, and its ranger has asked for your help.'],   // S-map-say of ../../game/PART-2-WORDS-WRITTEN.md
  travel: 'Travel to Riverbend Reserve', done: 'Finished', next: 'Next', you: 'Your family', skipRide: 'Skip the ride',   // (skipRide: the writer's T1)
  ranger1: 'Thank you for coming. Our river has gone quiet, and I cannot work out why.',
  colour: ['Hello, detective. Choose a colour. Everything you find out for yourself will be marked in it.'],
  angler: 'I have fished this pool for forty years. For two weeks I have caught nothing at all.',
  find: ['This is the pool last spring. Look at the pool now. Click each thing in the photograph that is not here this morning.'],
  dragonfly: 'The dragonfly is still here. Not everything has gone.',
  ranger2: 'We have three machines that watch the river for us. They guess well, and they guess fast. A detective checks. Shall we begin with the cameras?',
  again: 'Look again', toMap: 'Go to the reserve map',
  // the finding step (BACKLOG-PLAN.md 1.5 and 1.6; WORDS-BACKLOG.md F1 and R1) and "Next" (SHARED-WORDS-BACKLOG.md item 11)
  found: ['The angler has caught no fish in the pool for two weeks, but he still catches them above the bridge. So fish are alive in the river. We do not yet know which animals have gone, or where.'],
  rangerQ: 'Thank you. Now we must find out which animals have gone from the river, and where they have gone.', nextW: 'Next',
  names: { coral: 'Coral', turquoise: 'Turquoise', sky: 'Sky blue', rose: 'Rose' },
  things: { kingfisher: 'the kingfisher', otter: 'the otter', fish: 'the fish', heron: 'the heron' },
  photoLabel: 'The ranger’s photograph of the pool last spring',
};
const NUM = ['No things are', 'One thing is', 'Two things are', 'Three things are', 'Four things are'];
// the sentence of the result, built from the same list of outlines that stands in the scene, in the order of the brief
const MISSING = ['kingfisher', 'otter', 'fish', 'heron'];
function resultWords(found, sawFly) { const list = MISSING.filter((k) => found.includes(k)).map((k) => WORDS.things[k]);
  const joined = list.length > 1 ? `${list.slice(0, -1).join(', ')} and ${list[list.length - 1]}` : list[0] || '';
  return [`${NUM[list.length]} missing: ${joined}.${sawFly ? ` ${WORDS.dragonfly.split('. ')[0]}.` : ''}`]; }
const COLOURS = ['coral', 'turquoise', 'sky', 'rose'];

// ---- the record, the messages to the page that holds this one, and the counts ------------------------------------------------------------------
const readRecord = () => { try { const r = JSON.parse(localStorage.getItem(KEY)); return r && typeof r === 'object' && !Array.isArray(r) ? r : {}; } catch (e) { return {}; } };
const writePart = (part, value) => { try { localStorage.setItem(KEY, JSON.stringify({ ...readRecord(), [part]: value })); } catch (e) { /* the level still plays without the record */ } };
const framed = (() => { try { return window.parent !== window; } catch (e) { return true; } })();
const tell = (what) => { try { if (framed) window.parent.postMessage({ wildlife: what, part: PART }, '*'); } catch (e) { /* alone */ } };
// longestWait is kept in seconds at normal speed, from the planned length of each wait (the recording machine's clock is not the child's)
const counts = { moveOn: 0, decisions: 0, longestWait: 0, firstAction: null };
const waited = (sec) => { counts.longestWait = Math.max(counts.longestWait, Math.round(sec * 10) / 10); };
const T = { dive: 2, ride: 8.5, rise: 1.5, lift: 0.9, pause: 1.1, walk: 5, show: 1.2 };     // seconds at normal speed: dive + ride + rise = the 12 seconds of the ride
let PHOTO = null, step = 'loading', colour = readRecord().colour || 'turquoise', found = [], sawFly = false, ready = false;
window.wild = { get title() { return titleB; }, get arrived() { return arrivedOn; }, get step() { return step; }, get ready() { return ready; }, record: () => { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } }, counts,
  get colour() { return colour; }, get found() { return [...found]; }, get photo() { return PHOTO ? { url: PHOTO.url, at: PHOTO.at } : null; },
  // for the play script and the checks: where a named thing is on the page, in pixels
  where: (name) => { const p = WHERE[name]; if (!p) return null; const r = canvas.getBoundingClientRect(); return project(...p(), r); }, at: (x, y, z) => project(x, y, z, canvas.getBoundingClientRect()) };
const WHERE = {};

setPlace({ number: 5, town: 'Wildlife Detective,', level: 'The Quiet River' });
// the pile of evidence in the top right: four small pictures that fill in as levels 1 to 4 are done. In the opening all four are still empty
{ const top = document.querySelector('.top'), ev = document.createElement('div'); ev.className = 'evid'; ev.setAttribute('role', 'img'); ev.setAttribute('aria-label', 'Your evidence: none yet');
  const pics = ['<rect x="4" y="6" width="22" height="18" rx="3"/><circle cx="15" cy="15" r="5"/>', '<ellipse cx="15" cy="19" rx="6" ry="5"/><circle cx="8" cy="10" r="2.6"/><circle cx="13" cy="7" r="2.6"/><circle cx="18" cy="7" r="2.6"/><circle cx="23" cy="10" r="2.6"/>', '<path d="M11 4h8M12 4v17a3 3 0 0 0 6 0V4"/><path d="M12 14h6"/>', '<path d="M4 8l7-3 8 3 7-3v18l-7 3-8-3-7 3z"/><path d="M11 5v18M19 8v18"/>'];
  ev.innerHTML = pics.map((d) => `<svg viewBox="0 0 30 30" aria-hidden="true">${d}</svg>`).join(''); if (top) top.insertBefore(ev, document.getElementById('label')); }
// the band holds Florence, her words and the photograph; the buttons stand under her words (level.css)
const acts = document.createElement('div'); acts.id = 'acts'; document.querySelector('.band .right').append(acts);
const setActs = (els) => acts.replaceChildren(...els);
// a veil of mist over the picture, for the moment the map turns into the reserve
const veil = document.createElement('div'); veil.id = 'mistveil'; $('view').append(veil);
// the dotted outlines in the scene stand in a layer of their own over the picture
const marks = document.createElement('div'); marks.id = 'marks'; $('view').append(marks);

// =====================================================================================================================================================
// The reserve, built once
// =====================================================================================================================================================
const sR = newScene(60); Object.assign(sR, { minAspect: 1.7, still: true, eye: [-17, 2.3, 8.5], at: [-6, -0.5, 22], fov: 56 });
const R = buildReserve(sR, { weed: 'today', cleared: 'all', life: 'quiet', people: { ranger: 'landing', angler: [-14.4, 0.76, 10.15, -0.45, true], family: [-41.2, 0.69, 0.5, 2.3] } });
const MIST = reserveLook('dawn-mist'), SPRING = reserveLook('dawn-bright');
const look = (L, centre) => applyLook(sR, L, { centre, half: 60 });
// the ride's own light (PROUD-PLAN round 2 item 7, first plan item 14): the dawn mist with its sky light and its sun 30 per cent stronger and the glow of
// 'dawn-clear', so that the mist glows pale gold. RIDE_LIFT is the number of further 10 per cent steps the brightness rule needed (three at most);
// ?ridelift=N tries another number for the checks
const RIDE_LIFT = 3;
// (repairs after the release of 9 December, repair 4) the values the ride's tuning rules ended on. Each has a checking address that tries another value:
//   deerZ  ?deerz=     the deer's z: from -1.4 towards the brook, 0.3 at a time, to 1.0 at most, never on to water (the walk below stops before water)
//   deerScale ?deerscale=  1, then 1.15, then 1.3
//   frogOff ?frogoff=  the frog's lily from the middle of the brook: 1.7, then 1.4, then 1.2
//   frogScale ?frogscale=  1.6, then 2.0, then 2.4 (the pad's radius grows by the same share: 0.42, 0.53, 0.63)
//   duckScale ?duckscale=  1, then 1.25, then 1.5, set when the ride begins
//   wayClear ?wayclear=  the clearing of trees along the way for x below wayFrom (?waycut=): 1.2, then 2.4, then 3.2; wayFrom -48, or -52 if a tree
//                        leaves the landing's picture
//   gold ?ridegold=1   paler, more golden air under the trees (the mist 1.3 times as thick in '#ffe9d2', the sky light's ground colour '#a89a86')
// Measured: at the start deer 93 px, frog 38 px on a 95 px pad, ducks 42 and 39 px. With deerZ 1.0 asked (the walk stops at 0.4, the next step is
// water), deerScale 1.15, frogOff 1.4 and duckScale 1.5: deer 105 px, frog 38 px, ducks 64 and 59 px, and the mean brightness 80 to 94. These are the last
// rungs of the ladders, because only one more round of pictures could be taken (NOTES.md)
// (closing the open items, 9 December, C2 and C3) the deer stands on the south bank (the right of the picture, clear of the mast):
//   deerBank ?deerbank=north  puts it back on the north bank as before, for comparison (deerZ is used for the north bank only)
//   deerIn   ?deerin=         how far in from the south bank's water edge it stands: 0.6, then 1.2
//   flyScale ?flyscale=       the dragonfly that keeps pace: 2.0, then 1.7
//   flyUp    ?flyup=          its height: 2.0, then 2.3
//   flyAhead ?flyahead=       how far ahead of the child's eye it flies: 5.0, then 6.0
// (C2, rung 2 of "if it is not met") the deer was 114 px tall at -93 at scale 1.3 on the south bank, so its scale is 1.45, and no larger
const RIDE_FIX = { deerZ: 1.0, deerScale: 1.45, frogOff: 1.2, frogScale: 2.0, duckScale: 1.5, wayClear: 3.2, wayFrom: -48, gold: true,
  deerBank: 'south', deerIn: 0.6, flyScale: 2.0, flyUp: 2.0, flyAhead: 5.0 };
const rideQ = (k, d) => (QS.has(k) ? +QS.get(k) : d);
const RIDE = { deerBank: QS.has('deerbank') ? QS.get('deerbank') : RIDE_FIX.deerBank, deerIn: rideQ('deerin', RIDE_FIX.deerIn),
  flyScale: rideQ('flyscale', RIDE_FIX.flyScale), flyUp: rideQ('flyup', RIDE_FIX.flyUp), flyAhead: rideQ('flyahead', RIDE_FIX.flyAhead),
  deerZ: QS.has('deerz') ? +QS.get('deerz') : RIDE_FIX.deerZ, deerScale: QS.has('deerscale') ? +QS.get('deerscale') : RIDE_FIX.deerScale,
  frogOff: QS.has('frogoff') ? +QS.get('frogoff') : RIDE_FIX.frogOff, frogScale: QS.has('frogscale') ? +QS.get('frogscale') : RIDE_FIX.frogScale,
  duckScale: QS.has('duckscale') ? +QS.get('duckscale') : RIDE_FIX.duckScale, wayClear: QS.has('wayclear') ? +QS.get('wayclear') : RIDE_FIX.wayClear,
  wayFrom: QS.has('waycut') ? +QS.get('waycut') : RIDE_FIX.wayFrom, gold: QS.has('ridegold') ? QS.get('ridegold') === '1' : RIDE_FIX.gold };
const rideLook = () => { const n = Math.max(0, Math.min(3, QS.has('ridelift') ? +QS.get('ridelift') : RIDE_LIFT)), f = 1.3 * Math.pow(1.1, n);
  const L = { ...MIST, hemi: [MIST.hemi[0], RIDE.gold ? '#a89a86' : MIST.hemi[1], MIST.hemi[2] * f], sunPow: MIST.sunPow * f, glow: LOOKS['dawn-clear'].glow };
  if (RIDE.gold) L.mist = [MIST.mist[0] * 1.3, MIST.mist[1], '#ffe9d2'];
  return L; };
// the sun's shadows follow the camera: only the square they cover moves, the light itself stays as the look set it
const shadowAt = (cx, cz) => { const d = new THREE.Vector3(...MIST.sunDir).normalize(); sR.sun.target.position.set(cx, 0, cz); sR.sun.target.updateMatrixWorld(); sR.sun.position.set(cx + d.x * 120, Math.max(8, d.y * 120), cz + d.z * 120); };
look(MIST, [-40, 3]);
const ranger = R.people.ranger, angler = R.people.angler, fam = R.people.family, boat = R.machines.boat;
// the ranger's lantern hangs from her left hand (amber light)
ranger.arms[0].rotation.x = -0.35; const lamp = lantern(ranger.arms[0], [0, -0.98, 0.1], { on: true, power: 1.2 }); lamp.scale.setScalar(0.75);
// the ducks paddle at the side of the brook, out of the boat's way
if (R.animals.ducks) { R.animals.ducks[0].position.set(-51, 0, 0.7); R.animals.ducks[1].position.set(-49.4, 0, 0.5); }
// the perching post in the pool, where the kingfisher sat last spring: a plain weathered post (see NOTES.md: it could move into the reserve)
// Where last spring's five living things were. Each is placed so that, seen from the jetty, it stands clear of the angler and the ranger
// and at least 60 pixels from every other one in the photograph (worked out from the jetty's camera).
const SPOT = { kingfisher: [-11.4, 13.8], otter: [-12.3, 19.1], heron: [-12.7, 23.2], dragonfly: [-9.9, 0.8, 10.6] };
const POST = SPOT.kingfisher, postTop = 1.25;
{ const b = new Boxes(); b.box(POST[0], -1.2, POST[1], 0.2, 1.2 + postTop, 0.2, '#6e5a46', { top: '#857059' }); b.box(POST[0] + 0.05, postTop - 0.25, POST[1], 0.34, 0.07, 0.07, '#6e5a46', { rz: 0.3 }); const m = b.mesh(vcMat('wet')); R.group.add(m); mistify(m); }
// the deer on the south bank of the brook (the right of the picture, closing the open items C2) and the frog further down the same bank, for the ride
// (C2) on the south bank: start at z 3.0, in the brook, step z up by 0.3 while there is water, to 9.0 at most, then add RIDE.deerIn. If no land is found
// by z 9.0, the deer stays on the north bank as before and window.wild.ride.fix.deerFallback says so.
// (repair 4, the north bank) the deer moves from z -1.4 towards the brook 0.3 at a time, up to RIDE.deerZ (1.0 at most), and never on to a point where
// there is water; the plants round it are cleared so that no reed or grass stands in front of it, and the clearing moves with it
const DEER_SOUTH = (() => { if (RIDE.deerBank !== 'south') return null; let z = 3.0; while (R.layout.waterAt(-86, z) > 0 && z < 9.0 - 1e-6) z = Math.round((z + 0.3) * 10) / 10;
  return R.layout.waterAt(-86, z) > 0 ? null : Math.round((z + RIDE.deerIn) * 100) / 100; })();
const DEER_FALLBACK = RIDE.deerBank === 'south' && DEER_SOUTH == null;
const DEER_ON_SOUTH = DEER_SOUTH != null;
const DEER_Z = DEER_ON_SOUTH ? DEER_SOUTH : (() => { const want = Math.min(1.0, RIDE.deerZ); let z = -1.4; while (z + 0.3 <= want + 1e-6 && R.layout.waterAt(-86, z + 0.3) <= 0) z = Math.round((z + 0.3) * 10) / 10; return z; })();
R.clearFlora(-86, DEER_Z, 1.8, ['reed', 'sedge', 'fern', 'grass', 'flowers']);
// (C2) on the south bank also the ground between the deer and the boat as it comes, and any trunk on the deer
if (DEER_ON_SOUTH) { R.clearFlora(-88, DEER_Z - 0.5, 1.5, ['reed', 'sedge', 'fern', 'grass', 'flowers']); R.clearFlora(-86, DEER_Z, 1.5, ['alder', 'willow', 'oak', 'hazel']); }
const rideDeer = deer(R.group, [-86, R.groundAt(-86, DEER_Z), DEER_Z], { turn: DEER_ON_SOUTH ? Math.PI - 0.25 : 0.25 }), rideFrog = frog(R.group, [-67.5, R.groundAt(-67.5, 5.6), 5.6], { turn: Math.PI - 0.2, scale: RIDE.frogScale });
rideDeer.scale.setScalar(RIDE.deerScale);
rideFrog.onRing = (x, z, k) => R.ring(x, z, k);
// ---- the ride's near things (first plan item 14): the frog on a lily beside the boat's way, two clumps of reeds that brush past the bow,
// and a dragonfly that keeps pace with the boat for 3 seconds. They are placed from WAY, which is defined with the cameras below.
const RIDE_NEAR = { frogX: -67.5, frogOff: RIDE.frogOff, reeds: [-95.5, -57.5], reedOff: -1.15, flyFrom: 0.42 };
let rideLily = null, rideReeds = [], rideFly = null;
// how far short of each sight the boat is when it happens (units along x): the deer's lift is at its highest about 6 units ahead of the bow
const RIDE_SIGHT = { deer: 12, frog: 7, duck: 14, duckX: -51, duckSpeed: 2.5 };
const DUCK_FROM = (i) => [RIDE_SIGHT.duckX + i * 0.7, 0, 0.6 - i * 0.5], DUCK_TO = (i) => [RIDE_SIGHT.duckX + 0.4 + i * 0.7, 0, 5.0 - i * 0.4];
function placeRideNear() {
  const at = (x) => { let best = 0, d = 1e9; for (let k = 0; k <= 400; k++) { const p = WAY.getPointAt(k / 400); if (Math.abs(p.x - x) < d) { d = Math.abs(p.x - x); best = k / 400; } } return best; };
  const sideAt = (u, off) => { const p = WAY.getPointAt(u), t = WAY.getTangentAt(u), h = Math.atan2(t.x, t.z), sd = [Math.cos(h), -Math.sin(h)]; return [p.x - sd[0] * off, p.z - sd[1] * off, h]; };
  // the frog's lily: a flat pad on the water on the camera's side of the way, RIDE_NEAR.frogOff from the middle of the brook (within 4 units)
  const [lx, lz] = sideAt(at(RIDE_NEAR.frogX), RIDE_NEAR.frogOff);
  // (repair 4) the pad grows by the same share as the frog: radius 0.42 at the frog's scale 1.6
  { const pr = 0.42 * RIDE.frogScale / 1.6, g = new THREE.Group(), pad = new THREE.Mesh(new THREE.CylinderGeometry(pr, pr, 0.03, 14, 1, false, 0.5, Math.PI * 2 - 0.6), new THREE.MeshLambertMaterial({ color: '#5a9a44' }));
    const flower = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.08, 0.1), new THREE.MeshLambertMaterial({ color: '#f6f1ee' })); flower.position.set(0.22, 0.05, -0.12);
    g.add(pad, flower); pad.position.y = 0.02; pad.receiveShadow = true; g.position.set(lx, 0.02, lz); R.group.add(g); mistify(g); rideLily = g; }
  rideFrog.position.set(lx, 0.06, lz); rideFrog.rotation.y = Math.atan2(-(lx - WAY.getPointAt(at(RIDE_NEAR.frogX)).x), -(lz - WAY.getPointAt(at(RIDE_NEAR.frogX)).z));
  // reeds that brush past the bow, twice: a clump just beside the boat's side, tall enough to sweep through the lower part of the picture
  for (const x of RIDE_NEAR.reeds) { const [rx, rz, h] = sideAt(at(x), RIDE_NEAR.reedOff), g = new THREE.Group(), b = new Boxes();
    for (let i = 0; i < 11; i++) { const a = i * 2.4, r = 0.08 + (i % 4) * 0.07, ht = 1.5 + ((i * 37) % 7) * 0.12; b.box(Math.cos(a) * r, ht / 2 - 0.2, Math.sin(a) * r, 0.04, ht, 0.04, '#6a8c4c', { top: '#7d9c58' });
      if (i % 3 === 0) b.box(Math.cos(a) * r, ht - 0.2 + 0.12, Math.sin(a) * r, 0.07, 0.22, 0.07, '#7a5a3a'); }
    const m = b.mesh(vcMat('plain')); g.add(m); g.position.set(rx, 0, rz); g.rotation.y = h; R.group.add(g); mistify(g); g.userData.lean = 0; rideReeds.push(g); }
  // (C3) a small bright thing over the water ahead: scale 2.0 (it was 4.0)
  rideFly = dragonfly(R.group, [lx, 1.6, lz], { scale: RIDE.flyScale }); rideFly.visible = false; rideFly.busy = true;
}
// the dragonfly that darts past the jetty when the child clicks the one in the photograph
const fly = dragonfly(R.group, [-11.4, 1.5, 12.0], { scale: 4.0 }); fly.visible = false;
// the five living things of last spring, which stand only in the photograph
const heronY = Math.max(-0.2, R.groundAt(SPOT.heron[0], SPOT.heron[1]) - 0.1);
const spring = { kingfisher: kingfisher(R.group, [POST[0], postTop, POST[1]], { turn: -0.9, scale: 4.2 }), otter: otterTricks(otter(R.group, [SPOT.otter[0], 0, SPOT.otter[1]], { turn: -2.4, swim: true, scale: 2.8 })),
  heron: heron(R.group, [SPOT.heron[0], heronY, SPOT.heron[1]], { turn: 2.0, scale: 2.2 }), dragonfly: dragonfly(R.group, SPOT.dragonfly, { scale: 4.4 }) };
const RINGS = [[-13.5, 13.9], [-11.9, 14.7], [-13.0, 15.2]];
// a small silver fish leaping out of the middle ring, so that the rings read as fish in the photograph
{ const b = new Boxes(), [fx, fz] = RINGS[1]; b.box(0, 0, 0, 0.16, 0.2, 0.62, '#c9d3d8', { top: '#e6eef0' }); b.box(0, 0.02, -0.4, 0.06, 0.26, 0.2, '#9fb0b8'); b.box(0, 0.13, 0.05, 0.05, 0.08, 0.2, '#9fb0b8');
  const m = b.mesh(vcMat('wet')); m.position.set(fx, 0.45, fz); m.rotation.set(-0.6, 0.9, 0); R.group.add(m); spring.fish = m; }
spring.otter.swim(true); for (const a of Object.values(spring)) a.visible = false;
// where each thing was last spring: the world point of its outline in the scene, and the point of its target in the photograph
const PLACE = { kingfisher: [POST[0], postTop + 0.02, POST[1]], otter: [SPOT.otter[0], 0.05, SPOT.otter[1]], fish: [0, 0, 0], heron: [SPOT.heron[0], heronY + 0.1, SPOT.heron[1]], dragonfly: SPOT.dragonfly };
const PHOTO_AT = { kingfisher: [POST[0], postTop + 0.4, POST[1]], otter: [SPOT.otter[0], 0.45, SPOT.otter[1]], fish: [0, 0, 0], heron: [SPOT.heron[0], heronY + 1.5, SPOT.heron[1]], dragonfly: SPOT.dragonfly };
// for the fish, the outline is three rings round the middle of the three rises
PLACE.fish = [RINGS.reduce((s, r) => s + r[0], 0) / 3, 0.05, RINGS.reduce((s, r) => s + r[1], 0) / 3]; PHOTO_AT.fish = PLACE.fish;

// ---- the cameras --------------------------------------------------------------------------------------------------------------------------------
const LANDING = { eye: [-41.4, 2.1, 7.6], at: [-38.6, 1.9, 1.0], fov: 44 };
const JETTY = { eye: [-19.2, 4.1, 8.4], at: [-4.0, -0.6, 19.0], fov: 46 };
// the ride follows Alder Brook from the edge of Robot Farm's fields to the stage at Brook Landing (layout.js WATERWAYS.brook)
const WAY = new THREE.CatmullRomCurve3([[-114, 2.5], [-102, 2.0], [-92, 2.3], [-80, 4.0], [-70, 3.0], [-61, 1.7], [-53, 2.4], [-46.5, 3.9], [-41.5, 4.75], [-38.5, 4.95]].map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'centripetal');
// the child sits in the middle of the boat, behind the mast, a little to one side of it, so that the blunt bow is at the bottom of the picture
const BOW = { ahead: -0.9, side: -0.85, up: 1.7 };
// the camera in the bow at the share u of the way: it looks ahead along the brook, a little down at the water
function bowView(u) { const p = WAY.getPointAt(Math.min(1, u)), a = WAY.getPointAt(Math.min(1, u + 0.12)), t = WAY.getTangentAt(Math.min(1, u)), h = Math.atan2(t.x, t.z);
  const f = [Math.sin(h), Math.cos(h)], sd = [Math.cos(h), -Math.sin(h)];
  return { boat: [p.x, p.z, h], eye: [p.x + f[0] * BOW.ahead + sd[0] * BOW.side, BOW.up, p.z + f[1] * BOW.ahead + sd[1] * BOW.side], at: [a.x + f[0] * 6, 0.42, a.z + f[1] * 6], fov: 58 }; }
// the way to the jetty: the camera walks with the ranger along the bank, over the plank bridge, and out on to the jetty
const WALK_EYE = new THREE.CatmullRomCurve3([LANDING.eye, [-34.5, 2.3, 5.4], [-27.2, 2.45, 4.2], [-24.5, 2.4, 8.2], JETTY.eye].map((p) => new THREE.Vector3(...p)));
const WALK_AT = new THREE.CatmullRomCurve3([LANDING.at, [-27, 1.6, 1.2], [-24, 1.4, 8.6], [-12, 0.6, 15], JETTY.at].map((p) => new THREE.Vector3(...p)));
const RANGER_WAY = [[-33.5, 0.15, 1.6], [-28.6, 0.15, 0.8], [-27.2, 0.74, 0.0], [-27.2, 0.74, 5.6], [-24.4, 0.15, 8.6], [-22.4, 0.76, 9.0], [-12.3, 0.76, 9.25]];
for (const c of [WALK_EYE, WALK_AT]) for (let k = 0; k <= 30; k++) { const p = c.getPointAt(k / 30); R.clearFlora(p.x, p.z, c === WALK_EYE ? 2.6 : 1.4, ['alder', 'willow', 'oak', 'hazel']); }
// (repair 4, step 2 of the ladder for the dark green) a wider strip of sky over the brook: the radius is RIDE.wayClear for every point of the way
// whose x is less than RIDE.wayFrom, and 1.2 from there to the landing
for (let k = 0; k <= 40; k++) { const p = WAY.getPointAt(k / 40); R.clearFlora(p.x, p.z, p.x < RIDE.wayFrom ? RIDE.wayClear : 1.2, ['alder', 'willow', 'oak', 'hazel']); }
R.clearFlora(-14, 12, 2.4, ['reed', 'sedge']);
placeRideNear();
// (repairs after the release of 9 December, repair 5) the ride's toys: each clump of reeds leans 0.4 and springs back in 0.5 seconds with a rustle of
// leaves; the frog's lily pad dips 0.03 with one ring and a plop; the dragonfly that keeps pace darts 0.3 to the side and back with a buzz. None of them
// is a button: no outline, no yellow, no pointer hand. (How long the pad's dip and the dragonfly's dart take is not given: 0.4 seconds, QUESTIONS.md.)
// (closing the open items F) the pad's dip takes 0.4 seconds; the dragonfly's dart takes 0.4 seconds and is 0.6 to the side, because at 5 units from the
// eye a dart of 0.3 is under 30 pixels.
const TOY_SEC = 0.4;
// (closing the open items G) each toy counts how often its act() has started and its own calls of voice(), for window.wild.toyState(name)
const TOY = { 'reeds-1': { acts: 0, sounds: 0 }, 'reeds-2': { acts: 0, sounds: 0 }, lily: { acts: 0, sounds: 0 }, dragonfly: { acts: 0, sounds: 0 } };
const toyVoice = (name, v) => { TOY[name].sounds++; TOY[name].t0 = performance.now(); voice(v); };
const leanReed = (g) => { const v = g.userData.lean + g.userData.poke; g.rotation.z = -v * Math.sign(RIDE_NEAR.reedOff); g.rotation.x = v * 0.4; };
for (const [i, g] of rideReeds.entries()) { const name = `reeds-${i + 1}`; g.userData.poke = 0; g.userData.toy = name;
  g.act = async () => { if (g.userData.busy) return; g.userData.busy = true; TOY[name].acts++; toyVoice(name, 'leaf');
  await tw(0.5, (k) => { g.userData.poke = Math.sin(k * Math.PI) * 0.4; leanReed(g); }); g.userData.poke = 0; leanReed(g); g.userData.busy = false; }; }
const LILY_Y0 = rideLily ? rideLily.position.y : 0;
if (rideLily) { const g = rideLily, y0 = LILY_Y0; g.act = async () => { if (g.userData.busy) return; g.userData.busy = true; TOY.lily.acts++; toyVoice('lily', 'plop'); R.ring(g.position.x, g.position.z, 0.9);
  await tw(TOY_SEC, (k) => { g.position.y = y0 - Math.sin(k * Math.PI) * 0.03; }); g.position.y = y0; g.userData.busy = false; }; }
let flyPoke = 0, flyPoking = false;
if (rideFly) rideFly.act = async () => { if (flyPoking) return; flyPoking = true; TOY.dragonfly.acts++; toyVoice('dragonfly', 'buzz'); await tw(TOY_SEC, (k) => { flyPoke = Math.sin(k * Math.PI) * 0.6; }); flyPoke = 0; flyPoking = false; };
// (C3) where the dragonfly that keeps pace stands, t seconds after it appears, for the boat's heading h: ahead over the water, higher than the frog and
// the ducks. While the ride is held by ?ridex= this is called again on every frame, so that its dart can be seen there too.
function placeFly(h, t) { const sd = [Math.cos(h), -Math.sin(h)], f = [Math.sin(h), Math.cos(h)];
  const ahead = RIDE.flyAhead + Math.sin(t * 2.1) * 0.25, side = 0.6 + Math.sin(t * 1.3) * 0.2 + (t > 3 ? (t - 3) * 3 : 0) + flyPoke;
  rideFly.position.set(sR.eye[0] + f[0] * ahead - sd[0] * side, RIDE.flyUp + Math.sin(t * 5.3) * 0.06 + (t > 3 ? (t - 3) * 1.2 : 0), sR.eye[2] + f[1] * ahead - sd[1] * side); rideFly.rotation.y = h + Math.PI + Math.sin(t * 3) * 0.15; }
const setCam = (v) => { sR.eye = [...v.eye]; sR.at = [...v.at]; sR.fov = v.fov; };
const setBoat = (x, z, h) => { boat.position.set(x, 0, z); boat.rotation.y = h; };

// =====================================================================================================================================================
// The photograph of last spring: the reserve itself, drawn once from the jetty's camera
// =====================================================================================================================================================
function takePhoto() {
  setScene(sR); cam.near = 0.15; cam.far = 700; setCam(JETTY);
  look(SPRING, [-10, 16]); R.weed.setSize('none'); R.water.setLife('full');
  for (const p of [ranger, angler, fam]) p.visible = false; fly.visible = false; rideDeer.visible = false;
  for (const a of Object.values(spring)) a.visible = true;
  R.tick(100, 0.016); for (const [x, z] of RINGS) R.ring(x, z, 1.8); R.tick(100.8, 0.016);
  // the dragonfly wanders round SPOT.dragonfly as the reserve ticks, so its ring and outline follow where it really is in the photograph
  { const d = spring.dragonfly.getWorldPosition(new THREE.Vector3()); PHOTO_AT.dragonfly = [d.x, d.y, d.z]; PLACE.dragonfly = [d.x, d.y, d.z]; }
  resize();                                                                  // draws the picture at once
  const W = canvas.width, H = canvas.height, w = Math.min(W, Math.round(H * 1.75)), x0 = Math.round((W - w) / 2), out = document.createElement('canvas'); out.width = 840; out.height = 480;
  out.getContext('2d').drawImage(canvas, x0, 0, w, H, 0, 0, 840, 480);
  const r = canvas.getBoundingClientRect(), at = {};
  for (const [k, p] of Object.entries(PHOTO_AT)) { const [px, py] = project(...p, r), fx = ((px - r.left) / r.width * W - x0) / w, fy = (py - r.top) / r.height; at[k] = [Math.round(fx * 1000) / 10, Math.round(fy * 1000) / 10]; }
  PHOTO = { url: out.toDataURL('image/jpeg', 0.9), at, tex: new THREE.CanvasTexture(out) }; PHOTO.tex.colorSpace = THREE.SRGBColorSpace;
  // back to this morning
  look(MIST, [-40, 3]); R.weed.setSize('today'); R.water.setLife('quiet');
  for (const p of [ranger, angler, fam]) p.visible = true; rideDeer.visible = true; for (const a of Object.values(spring)) a.visible = false;
}

// =====================================================================================================================================================
// The things the ranger holds and the notebooks on the stage
// =====================================================================================================================================================
// the framed photograph that the ranger holds up at the jetty (its picture is the photograph itself)
let frame = null;
function makeFrame() { const g = new THREE.Group(), wood = new THREE.MeshLambertMaterial({ color: '#7a5a3c' }); g.add(new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.56, 0.04), wood));
  const pic = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 0.44), new THREE.MeshBasicMaterial({ map: PHOTO.tex })); pic.position.z = 0.025; g.add(pic);
  g.position.set(0, -0.78, 0.22); g.rotation.x = Math.PI / 2 - 0.15; g.visible = false; ranger.arms[1].add(g); return g; }
// four notebooks on the stage, each on a yellow plate, with its colour's name beside it
const NB = COLOURS.map((c, i) => { const x = -40.8 + i * 1.28, z = 2.45, y = R.buildings.landing.stage[1];
  const g = new THREE.Group(); g.position.set(x, y, z); R.group.add(g);
  const plateM = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.04, 0.98), new THREE.MeshLambertMaterial({ color: '#ffdf3d', emissive: '#6a5200', emissiveIntensity: 0.5 })); plateM.position.y = 0.02; g.add(plateM);
  const book = new THREE.Group(); book.position.y = 0.04; g.add(book); const cover = new THREE.MeshLambertMaterial({ color: MINE[c] });
  const b1 = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.1, 0.68), cover); b1.position.y = 0.05; book.add(b1);
  const pages = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.07, 0.64), new THREE.MeshLambertMaterial({ color: '#f6f1e4' })); pages.position.set(0.03, 0.05, 0); book.add(pages);
  const band = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.105, 0.05), new THREE.MeshLambertMaterial({ color: '#2a2f3c' })); band.position.set(0, 0.05, 0.22); book.add(band);
  book.rotation.y = 0.25 - i * 0.12; mistify(g);
  const name = plate(sR, WORDS.names[c], [x, y + 0.02, z + 0.62], 'nb'); name.el.style.setProperty('--c', MINE[c]); name.hide = true; name.el.style.display = 'none';
  name.el.addEventListener('click', () => { if (step === 'colour' && ready) choose(i); });
  name.el.addEventListener('pointerenter', () => { nbHover = i; }); name.el.addEventListener('pointerleave', () => { if (nbHover === i) nbHover = -1; });
  const pick = hitBox(sR, R.group, x, y - 0.05, z, 1.2, 0.5, 1.2, () => step === 'colour' && ready, () => choose(i));
  WHERE[c] = () => [x, y + 0.1, z];
  return { c, g, book, plateM, name, pick, lift: 0 }; });
let nbHover = -1;

// ---- the speech signs ------------------------------------------------------------------------------------------------------------------------------
const sayRanger = plate(sR, WORDS.ranger1, [0, 0, 0], 'speech'), sayAngler = plate(sR, WORDS.angler, [0, 0, 0], 'speech left');
sayRanger.hide = true; sayAngler.hide = true;
// (backlog first pass) a sign is drawn hidden until the stage has placed it, so that it never shows for one frame in the corner when the scene arrives
sayRanger.el.style.display = 'none'; sayAngler.el.style.display = 'none';
const headOf = (p, up = 0.75) => { const v = new THREE.Vector3(); p.head.getWorldPosition(v); return [v.x, v.y + up, v.z]; };
WHERE.ranger = () => headOf(ranger, -0.7); WHERE.angler = () => headOf(angler, -0.6); WHERE.post = () => [POST[0], postTop - 0.3, POST[1]]; WHERE.water = () => [-8, 0, 16];

// =====================================================================================================================================================
// The world map
// =====================================================================================================================================================
// (backlog plan 3) a new game opens with the title beat over the clouded map; after "Start" the clouds part and the towns arrive one by one.
// A child who opens the level again sees the arrival at once, without the title. ?notitle leaves the title out, for checking.
const NEWGAME = !readRecord().quiet && !QS.has('notitle');
let arrivedOn = false, titleB = null;
const MAP = buildMap({ words: WORDS, onGo: () => travel(), wait: NEWGAME, note: (f) => beep(f, 0.12), arrived: () => { arrivedOn = true; if (step === 'map') mapWords(); } });
const life = alive(sR, R); for (const a of [rideDeer, rideFrog, fly, ...rideReeds, rideLily, rideFly]) if (a) life.add(a);
let boatSound = null, birdT = 0;

// ---- the reserve's own tick, and the level's after it ---------------------------------------------------------------------------------------------
const extra = [];
sR.tick = (t, dt) => { R.tick(t, dt); for (const f of [...extra]) f(t, dt); placeMarks(); };

function showMap() {
  step = 'map'; setScene(MAP.s); cam.near = 2; cam.far = 2600; ui({ say: [], tray: [] }); setActs([]);
  if (NEWGAME) titleB = titleBeat({ name: 'Wildlife Detective', onStart: () => { counts.firstAction = Math.round(performance.now() / 100) / 10; MAP.arr.begin(); } });
  else counts.firstAction = Math.round(performance.now() / 100) / 10;
  ready = true; if (arrivedOn) mapWords();
}
// Florence's words and the button come when this game's sign has popped at the end of the arrival
function mapWords() { ui({ say: WORDS.map, tray: [] }); setActs([btn(WORDS.travel, 'sun big', travel)]); }

async function travel() {
  if (step !== 'map' || (titleB && !titleB.gone)) return; if (!arrivedOn) MAP.arr.finish(); step = 'dive'; ready = false; counts.moveOn++; beep(660, 0.1); setActs([]); ui({ say: [], tray: [] });
  waited(T.dive + T.ride + T.rise);
  boatSound = boatHum(); boatSound.start();
  // (backlog plan 3.2, place 1) the light of the map moves to the brook as the dive begins, eased over the first half second
  await Promise.all([tw(0.5, (k) => MAP.sunMix(k * k * (3 - 2 * k))), tw(T.dive, (k) => { MAP.setDive(k); veil.style.opacity = String(Math.max(0, (k - 0.45) / 0.55)); })]);
  ride();
}

// ---- the ride ---------------------------------------------------------------------------------------------------------------------------------------
async function ride(direct) {
  step = 'ride'; setScene(sR); cam.near = 0.15; cam.far = 700; look(rideLook(), [-75, 3]);
  ambience('dawn-mist', 'brookLanding', { weed: true });
  const v0 = bowView(0); setCam(v0); setBoat(...v0.boat); fam.visible = false;
  R.animals.ducks?.forEach((d) => d.scale.setScalar(RIDE.duckScale));   // (repair 4) the ducks' size, set when the ride begins
  // (backlog plan 3.2, place 2) the mist veil stays closed while the reserve draws two settled frames; only then does the ride's clock start and the veil open
  if (!direct) { veil.style.transition = 'none'; veil.style.opacity = '1'; await frames(2); await settled(veil); }
  veil.style.transition = 'opacity 1.4s ease'; requestAnimationFrame(() => { veil.style.opacity = '0'; });
  let deerDone = false, frogDone = false, duckDone = false, oarT = 0, oarSide = 1, flyT = -1;
  // the boat pulls away gently, glides at one speed, and slows to the stage
  const drive = (u) => { const a = 0.08, d = 0.3, v = 1 / (1 - a / 2 - d / 2); return u < a ? 0.5 * v * u * u / a : u < 1 - d ? v * (u - a / 2) : 1 - 0.5 * v * (1 - u) * (1 - u) / d; };
  let lastK = 0;
  // ?ridex=<x> stops the ride where the boat reaches x, for the pictures of the sights
  const HOLD = QS.has('ridex') ? +QS.get('ridex') : null;
  const frame = (k) => { const u = drive(k), v = bowView(u); setCam(v); setBoat(...v.boat); if (boatSound) boatSound.speed(k < 0.92 ? 1 : (1 - k) / 0.08);
    const x = v.boat[0], dk = Math.max(0, k - lastK); lastK = k;
    // each sight happens when it is near and in front: the deer lifts its head when the boat is RIDE_SIGHT.deer short of it, and so on
    if (!deerDone && x > rideDeer.position.x - RIDE_SIGHT.deer) { deerDone = k; if (HOLD == null) { rideDeer.look(sR.eye[0], sR.eye[2]); rideDeer.act(); } }
    if (!frogDone && x > rideFrog.position.x - RIDE_SIGHT.frog) { frogDone = k; if (HOLD == null) rideFrog.act(); }
    // the ducks cross the brook in front of the bow, from the north bank to the south, within 6 units of it
    if (!duckDone && x > RIDE_SIGHT.duckX - RIDE_SIGHT.duck) { duckDone = k; if (HOLD == null) { R.animals.ducks?.forEach((d, i) => { d.position.set(...DUCK_FROM(i)); d.goTo(DUCK_TO(i)[0], DUCK_TO(i)[2], RIDE_SIGHT.duckSpeed); }); voice('quack'); } }
    // rings on the water where the oar would dip: one every 1.3 seconds of the ride, on alternate sides of the boat
    oarT += dk * T.ride; if (k < 0.9 && oarT > 1.3) { oarT = 0; oarSide = -oarSide; const h = v.boat[2], sd = [Math.cos(h), -Math.sin(h)], f = [Math.sin(h), Math.cos(h)];
      R.ring(v.boat[0] + sd[0] * 0.95 * oarSide - f[0] * 0.6, v.boat[1] + sd[1] * 0.95 * oarSide - f[1] * 0.6, 0.6); }
    // the reeds lean away as the bow brushes them, and spring back
    for (const g of rideReeds) { const d = Math.hypot(g.position.x - v.boat[0], g.position.z - v.boat[1]), want = d < 2.2 ? (1 - d / 2.2) * 0.55 : 0; g.userData.lean += (want - g.userData.lean) * 0.25; leanReed(g); }
    // the dragonfly keeps pace with the boat for 3 seconds, just ahead of the bow and to one side
    if (flyT < 0 && k > RIDE_NEAR.flyFrom) { flyT = 0; rideFly.visible = true; voice('buzz'); }
    if (flyT >= 0 && rideFly.visible) { flyT += dk * T.ride; lastFly = [v.boat[2], flyT]; placeFly(v.boat[2], flyT);
      if (flyT > 3.6) rideFly.visible = false; }
    shadowAt(x + 16, 3); };
  let lastFly = null;
  if (HOLD != null) { const steps = 900; let kEnd = 0; for (let i = 0; i <= steps; i++) { const k = i / steps; if (bowView(drive(k)).boat[0] >= HOLD) break; frame(k); kEnd = k; }
    // (closing the open items G) while the ride is held, the dragonfly keeps its place and can still dart when clicked
    if (lastFly && rideFly.visible) { const [h, t] = lastFly; extra.push(() => { if (step === 'ride' && rideFly.visible) placeFly(h, t); }); }
    // the sights are posed as they stand at that moment of the ride (seconds since each began)
    const since = (k0) => (k0 === false ? -1 : (kEnd - k0) * T.ride);
    { const e = since(deerDone); if (e >= 0 && e < 1.2) { rideDeer.look(sR.eye[0], sR.eye[2]); rideDeer.head.parent.rotation.x = -Math.sin(e / 1.2 * Math.PI) * 0.4; } }
    { const e = since(duckDone); if (e >= 0) R.animals.ducks?.forEach((d, i) => { const a = new THREE.Vector3(...DUCK_FROM(i)), b = new THREE.Vector3(...DUCK_TO(i)), q = Math.min(1, e * RIDE_SIGHT.duckSpeed / a.distanceTo(b)); d.position.lerpVectors(a, b, q); d.rotation.y = Math.atan2(b.x - a.x, b.z - a.z); }); }
    { const e = since(frogDone); if (e >= 0 && e < 0.55) { const f = rideFrog.position.clone(), dd = new THREE.Vector3(Math.sin(rideFrog.rotation.y), 0, Math.cos(rideFrog.rotation.y)).multiplyScalar(0.8 * 1.6 / 1.6); rideFrog.position.addScaledVector(dd, e / 0.55); rideFrog.position.y = f.y + Math.sin(e / 0.55 * Math.PI) * 0.35; } }
    return; }
  // (backlog plan 3, T1) a child who has seen the ride before can skip it; the boat is then at the stage and the landing follows as usual
  let seenRide = false; try { seenRide = !!localStorage.getItem('wildlife.ride.seen'); } catch (e) { /* none */ }
  let skipped = false, skipNow = null; const skipP = new Promise((r) => { skipNow = r; });
  if (seenRide && !direct) setActs([btn(WORDS.skipRide, '', () => { if (skipped || step !== 'ride') return; skipped = true; beep(600, 0.08); skipNow(); })]);
  await Promise.race([tw(T.ride, (k) => { if (!skipped) frame(k); }), skipP]);
  if (skipped) frame(1); setActs([]); try { localStorage.setItem('wildlife.ride.seen', '1'); } catch (e) { /* none */ }
  if (rideFly) rideFly.visible = false;
  if (boatSound) { boatSound.stop(); boatSound = null; }
  await landing(false);
}

// ---- the landing: the camera rises from the bow, the family steps out, and the ranger greets them --------------------------------------------------
async function landing(direct) {
  step = 'landing'; look(MIST, [-39, 2]);
  const end = bowView(1); setBoat(...end.boat);
  fam.visible = true; const famTo = fam.position.clone(), famFrom = new THREE.Vector3(-39.0, 0.4, 4.9);
  if (direct) setCam(LANDING);
  else { const a = { eye: [...sR.eye], at: [...sR.at], fov: sR.fov };
    await tw(T.rise, (k) => { const e = ease(k); sR.eye = a.eye.map((v, i) => v + (LANDING.eye[i] - v) * e); sR.at = a.at.map((v, i) => v + (LANDING.at[i] - v) * e); sR.fov = a.fov + (LANDING.fov - a.fov) * e;
      const h = Math.min(1, k * 1.25); fam.position.lerpVectors(famFrom, famTo, ease(h)); fam.position.y += Math.sin(h * Math.PI) * 0.55; }); }
  fam.position.copy(famTo);
  ranger.look(LANDING.eye[0], LANDING.eye[2]); ranger.face('smile'); fam.look(-38, 1.2);
  // (Part 2, section 4) the mission briefing over the landing, once in an attempt, before the ranger's first words; nothing else is said or can be pressed meanwhile
  ui({ say: [], tray: [] }); setActs([]); step = 'brief'; if (direct) await frames(2); await briefing({ id: 'wild', text: REWARDS.briefing }); step = 'landing';
  sayRanger.el.textContent = WORDS.ranger1; speakable(sayRanger.el); speakable(sayAngler.el); sayRanger.hide = false; extra.push(holdSigns);
  ui({ say: WORDS.colour, tray: [] }); setActs([]);
  for (const n of NB) n.name.hide = false;
  step = 'colour'; ready = true;
}
// the speech signs follow the heads of the people who speak
// on the jetty the ranger stands near the left edge, so her sign reaches out to the right of her head, over the water, instead of centred on it
function holdSigns() { const side = step === 'find' || step === 'result'; sayRanger.el.classList.toggle('right', side);
  if (!sayRanger.hide) sayRanger.pos.set(...headOf(ranger, 0.62)); if (!sayAngler.hide) sayAngler.pos.set(...headOf(angler, 0.55));
  // a sign never slides up under the title chip: if its top would be higher than 72 pixels, it is let down by the difference
  const r = canvas.getBoundingClientRect(), vr = $('view').getBoundingClientRect();
  for (const s of [sayRanger, sayAngler]) { if (s.hide) continue; const y = project(s.pos.x, s.pos.y, s.pos.z, r)[1] - vr.top, top = y - s.el.offsetHeight - 12; s.el.style.marginTop = top < 72 ? `${Math.round(72 - top)}px` : '0px'; } }
// the notebook under the pointer lifts a little and its plate brightens
extra.push((t, dt) => { for (const [i, n] of NB.entries()) { const on = step === 'colour' && ready && (nbHover === i || hovered(n.pick));
  n.lift += ((on ? 1 : 0) - n.lift) * Math.min(1, dt * 10); if (!n.chosen) { n.book.position.y = 0.04 + n.lift * 0.12; n.book.rotation.z = Math.sin(t * 6) * 0.04 * n.lift; } n.plateM.material.emissiveIntensity = 0.5 + n.lift * 0.6; n.name.el.classList.toggle('hot', on); } });
const hovered = (p) => stage.hover === p;

async function choose(i) {
  if (step !== 'colour' || !ready) return; ready = false; step = 'chosen'; counts.decisions++;
  const n = NB[i]; colour = n.c; writePart('colour', colour); beep(520 + i * 70, 0.1); n.chosen = true;
  for (const m of NB) m.name.hide = true; ui({ say: [], tray: [] });
  // the notebook lifts into the child's hand: up towards the camera and out of the bottom of the picture
  const from = n.book.getWorldPosition(new THREE.Vector3()), to = new THREE.Vector3(...sR.eye).add(new THREE.Vector3(...sR.at).sub(new THREE.Vector3(...sR.eye)).normalize().multiplyScalar(1.1)).add(new THREE.Vector3(0, -0.55, 0));
  n.g.remove(n.book); R.group.add(n.book); n.book.position.copy(from);
  tw(T.lift, (k) => { const e = ease(k); n.book.position.lerpVectors(from, to, e); n.book.position.y += Math.sin(k * Math.PI) * 0.4; n.book.rotation.x = -e * 1.1; if (k >= 1) n.book.visible = false; });
  n.plateM.visible = false;
  // a pennant of that colour runs up the boat's little mast
  boat.flag.material = boat.flag.material.clone(); boat.flag.material.color.set(MINE[colour]); boat.flag.material.emissive = new THREE.Color(MINE[colour]).multiplyScalar(0.25);
  const fy = boat.flag.position.y; voice('rope'); await tw(1.2, (k) => { boat.flag.position.y = 0.45 + (fy - 0.45) * ease(k); });
  await wait(T.pause);
  waited(T.lift + T.pause + T.walk + T.show);
  await walkToJetty(false);
}

// ---- the walk to the jetty -------------------------------------------------------------------------------------------------------------------------------
async function walkToJetty(direct) {
  step = 'walk'; sayRanger.hide = true; ui({ say: [], tray: [] }); setActs([]); ambience('dawn-mist', 'anglersJetty', { weed: true });
  const RW = RANGER_WAY, lens = []; let L = 0; for (let k = 1; k < RW.length; k++) { const l = Math.hypot(RW[k][0] - RW[k - 1][0], RW[k][2] - RW[k - 1][2]); lens.push(l); L += l; }
  const rangerAt = (u) => { let d = u * L; for (let k = 0; k < lens.length; k++) { if (d <= lens[k] || k === lens.length - 1) { const f = Math.min(1, d / lens[k]), a = RW[k], b = RW[k + 1]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f, Math.atan2(b[0] - a[0], b[2] - a[2])]; } d -= lens[k]; } };
  if (!direct) {
    let wt = 0; const legs = ranger.children[0]?.children?.filter((c) => c.isGroup).slice(0, 2) || [];
    await tw(T.walk, (k) => { const e = ease(k), pE = WALK_EYE.getPointAt(e), pA = WALK_AT.getPointAt(e); sR.eye = [pE.x, pE.y, pE.z]; sR.at = [pA.x, pA.y, pA.z]; sR.fov = LANDING.fov + (JETTY.fov - LANDING.fov) * e;
      const r = rangerAt(Math.min(1, ease(Math.min(1, k * 1.08)))); ranger.position.set(r[0], r[1], r[2]); ranger.rotation.y = r[3]; wt += 0.12; legs.forEach((l, i) => (l.rotation.x = Math.sin(wt * 3 + i * Math.PI) * 0.45 * (k < 0.92 ? 1 : 0)));
      shadowAt(pA.x, pA.z); });
    legs.forEach((l) => (l.rotation.x = 0));
  }
  const rEnd = RW[RW.length - 1]; ranger.position.set(rEnd[0], rEnd[1], rEnd[2]); setCam(JETTY); look(MIST, [-10, 15]);
  ranger.rotation.y = Math.atan2(JETTY.eye[0] - rEnd[0], JETTY.eye[2] - rEnd[2]) + 0.35;
  await jetty(direct);
}

// ---- the jetty: the angler's words, the photograph, and finding what is missing ---------------------------------------------------------------------------
let photoEl = null; const targets = {};
async function jetty(direct) {
  step = 'jetty'; fam.visible = false;
  angler.look(JETTY.eye[0], JETTY.eye[2]); angler.face('thought'); sayAngler.pos.set(...headOf(angler, 0.55)); sayAngler.hide = false; extra.includes(holdSigns) || extra.push(holdSigns);
  // the ranger holds up the framed photograph, taken from this very spot
  if (!frame) frame = makeFrame(); frame.visible = true; ranger.face('smile'); ranger.look(JETTY.eye[0], JETTY.eye[2]);
  if (!direct) await tw(0.8, (k) => { ranger.arms[1].rotation.x = -ease(k) * 1.75; }); else ranger.arms[1].rotation.x = -1.75;
  if (!direct) await wait(0.4);
  buildPhoto(); ui({ say: WORDS.find, tray: [photoEl] }); setActs([]);
  if (!direct) await wait(0.6);
  step = 'find'; ready = true;
  birdT = setInterval(() => { if (step === 'find' || step === 'result') farBird(); }, 9000 / SPEED);
}
function buildPhoto() {
  photoEl = document.createElement('figure'); photoEl.className = 'photo'; photoEl.setAttribute('aria-label', WORDS.photoLabel);
  const img = document.createElement('img'); img.src = PHOTO.url; img.alt = WORDS.photoLabel; img.draggable = false; photoEl.append(img);
  for (const k of ['kingfisher', 'otter', 'fish', 'heron', 'dragonfly']) { const b = document.createElement('button'); b.className = 'pt'; b.dataset.k = k; b.dataset.pressShine = 'no'; b.setAttribute('aria-label', k === 'fish' ? 'The rings of the fish' : `The ${k}`);
    b.style.left = `${PHOTO.at[k][0]}%`; b.style.top = `${PHOTO.at[k][1]}%`; b.onclick = () => clickPhoto(k); photoEl.append(b); targets[k] = b; }
  photoEl.addEventListener('animationend', () => photoEl.classList.add('in'), { once: true });
}

// ---- the dotted outlines in the scene ------------------------------------------------------------------------------------------------------------------------
const SHAPES = {
  kingfisher: { w: 1.1, svg: '<path d="M22 70 C22 48 36 36 52 36 C60 36 66 40 70 46 L96 44 L72 54 C72 66 62 76 48 78 L38 92 L36 78 C28 76 22 74 22 70 Z"/><circle cx="60" cy="46" r="2.5"/>', foot: 0.95 },
  otter: { w: 1.6, svg: '<path d="M18 74 C20 48 36 34 50 34 C64 34 80 48 82 74"/><circle cx="30" cy="38" r="6"/><circle cx="70" cy="38" r="6"/><circle cx="41" cy="52" r="2.5"/><circle cx="59" cy="52" r="2.5"/><path d="M6 78 Q50 70 94 78"/>', foot: 0.82 },
  fish: { w: 2.8, flat: true, svg: '<ellipse cx="22" cy="40" rx="17" ry="8"/><ellipse cx="22" cy="40" rx="8" ry="3.6"/><ellipse cx="74" cy="34" rx="20" ry="9"/><ellipse cx="74" cy="34" rx="9" ry="4"/><ellipse cx="46" cy="72" rx="18" ry="8"/><ellipse cx="46" cy="72" rx="8" ry="3.6"/>', foot: 0.5 },
  heron: { w: 2.2, svg: '<path d="M50 96 L52 66 M58 96 L56 66"/><path d="M38 64 C34 50 44 40 56 42 C66 44 68 56 62 64 Z"/><path d="M58 44 C60 30 52 22 54 12 L60 8 L84 12 L62 16 C60 22 66 32 64 44"/>', foot: 0.97 },
};
const outlines = {};
function addOutline(k) { const el = document.createElement('div'); el.className = `mark ${k}`; el.style.setProperty('--c', MINE[colour]);
  el.innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true">${SHAPES[k].svg}</svg>`; marks.append(el); outlines[k] = el; requestAnimationFrame(() => el.classList.add('in')); }
function placeMarks() { if (!Object.keys(outlines).length) return; const r = canvas.getBoundingClientRect(), vr = $('view').getBoundingClientRect(), right = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 0);
  for (const [k, el] of Object.entries(outlines)) { const p = PLACE[k], [x, y] = project(...p, r), q = project(p[0] + right.x * SHAPES[k].w, p[1], p[2] + right.z * SHAPES[k].w, r), size = Math.max(66, Math.hypot(q[0] - x, q[1] - y) * 1.15);
    el.style.width = `${size}px`; el.style.height = `${size * (SHAPES[k].flat ? 0.62 : 1)}px`; el.style.left = `${x - vr.left}px`; el.style.top = `${y - vr.top}px`; el.style.setProperty('--foot', SHAPES[k].foot); } }

function clickPhoto(k) {
  if (step !== 'find' && step !== 'result') return; const b = targets[k]; if (!b || b.classList.contains('done')) return;
  counts.decisions++; b.classList.add('done'); b.style.setProperty('--c', MINE[colour]);
  if (k === 'dragonfly') { sawFly = true; dart(); voice('buzz'); beep(880, 0.08);
    says(step === 'find' ? [...WORDS.find, WORDS.dragonfly] : resultWords(found, sawFly)); order.push(k); writePart('quiet', [...order]); return; }
  found.push(k); order.push(k); writePart('quiet', [...order]);
  addOutline(k); const p = PLACE[k]; R.mist.part(p[0], p[2], 7); hollow(found.length);   // no ring on the water: the quiet pool has none
  // the result waits for the last outline to finish drawing itself as well as for the pause (8 Dec 2026: no race with a fixed wait)
  if (found.length === MISSING.length && step === 'find') { step = 'result'; ready = false; const last = outlines[k];
    Promise.all([new Promise((r) => setTimeout(r, 800 / SPEED)), frames(2).then(() => settled(last))]).then(result); }
}
const order = [];
// a real dragonfly darts past the jetty and then stays, hovering over the lilies
async function dart() { if (fly.visible) { fly.act(); return; } fly.visible = true; fly.busy = true; const c = fly.position.clone(), from = new THREE.Vector3(-17.2, 2.4, 11.6);
  await tw(0.9, (k) => { const e = ease(k); fly.position.set(from.x + (c.x - from.x) * e, from.y + (c.y - from.y) * e + Math.sin(k * Math.PI * 3) * 0.15, from.z + (c.z - from.z) * e); fly.rotation.y = Math.atan2(c.x - from.x, c.z - from.z); });
  fly.busy = false; }

function result() {
  step = 'result'; ready = true; jingle(); bright();
  sayAngler.hide = true; sayRanger.el.textContent = WORDS.ranger2; speakable(sayRanger.el); sayRanger.hide = false; ranger.face('smile'); ranger.arms[1].rotation.x = -0.3; if (frame) frame.visible = false;
  says(resultWords(found, sawFly));
  const next = QS.get('next');
  // (BACKLOG-PLAN.md 1.5) the result is held with "Next"; the finding step follows, then the ranger's question, then the closing button as before
  setTimeout(() => { if (step === 'result') setActs([btn(WORDS.again, '', lookAgain), btn(WORDS.nextW, 'sun', finding)]); }, 500 / SPEED);
  tell('end');
}
async function finding() { if (step !== 'result') return; step = 'finding'; beep(660, 0.1); const next = QS.get('next');
  sayRanger.hide = true;
  await findingFlow({ part: 'quiet', rec: readRecord(), scene: { s: sR, R, applyLook, reserveLook, wait: (sec) => wait(sec) }, say: says, tray: setActs, button: btn,
    colour: MINE[colour], from: sayAngler.el || null, sayWords: WORDS.found, ranger: WORDS.rangerQ });
  step = 'result'; says(resultWords(found, sawFly)); setActs([btn(WORDS.again, '', lookAgain), btn(next || WORDS.toMap, 'sun', goOn)]); }
function lookAgain() { if (step !== 'result') return; counts.decisions += 0; beep(440, 0.08);
  for (const el of Object.values(outlines)) el.remove(); for (const k of Object.keys(outlines)) delete outlines[k];
  for (const b of Object.values(targets)) { b.classList.remove('done'); b.style.removeProperty('--c'); }
  found = []; sawFly = false; order.length = 0; writePart('quiet', []);
  sayRanger.hide = true; sayAngler.pos.set(...headOf(angler, 0.55)); sayAngler.hide = false; if (frame) frame.visible = true; ranger.arms[1].rotation.x = -1.75;
  says(WORDS.find); setActs([]); step = 'find'; ready = true; }
function goOn() { if (step !== 'result') return; counts.moveOn++; beep(660, 0.1); step = 'done'; tell('next'); }

// =====================================================================================================================================================
// Start: take the photograph, then open the map (or the step that ?at= asks for)
// =====================================================================================================================================================
// for the checks of the ride: where the boat is and how tall, in pixels, each sight stands in the picture (null when it is behind the camera)
function pxBox(o) { if (!o || !o.visible) return null; o.updateMatrixWorld(true); const b = new THREE.Box3(); o.traverseVisible((m) => { if (m.isMesh) { m.geometry.computeBoundingBox(); b.union(m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld)); } });
  if (b.isEmpty()) return null; const r = canvas.getBoundingClientRect(); let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (let i = 0; i < 8; i++) { const v = new THREE.Vector3(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).project(cam); if (v.z > 1) return null; const x = (v.x + 1) / 2 * r.width, y = (1 - v.y) / 2 * r.height; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  const d = new THREE.Vector3(); b.getCenter(d); return { x0: Math.round(x0), y0: Math.round(y0), x1: Math.round(x1), y1: Math.round(y1), h: Math.round(y1 - y0), w: Math.round(x1 - x0), dist: Math.round(d.distanceTo(cam.position) * 10) / 10 }; }
Object.defineProperty(window.wild, 'ride', { get: () => step !== 'ride' ? null : { x: Math.round(boat.position.x * 10) / 10, deer: pxBox(rideDeer), frog: pxBox(rideFrog), lily: pxBox(rideLily), ducks: (R.animals.ducks || []).slice(0, 2).map(pxBox), fly: pxBox(rideFly), reeds: rideReeds.map(pxBox),
  fix: { ...RIDE, deerZ: DEER_Z, deerOnSouth: DEER_ON_SOUTH, deerFallback: DEER_FALLBACK, lift: QS.has('ridelift') ? +QS.get('ridelift') : RIDE_LIFT } } });
// (closing the open items G) the proof of the toys. toys(): each toy on show now, with a point on it in pixels of the page that a real click reaches
// (the same choice as reserve/alive.js makes: the nearest of the things that answer, the trees and reeds, the water and the ground). toyState(name):
// how often its act() has started, its calls of voice(), and the moving quantity now, at rest, how far it is meant to go and how long it takes.
const toyObj = (name) => (name === 'lily' ? rideLily : name === 'dragonfly' ? rideFly : rideReeds[+name.split('-')[1] - 1]) || null;
const TOY_SPEC = { 'reeds-1': [0.4, 0.5], 'reeds-2': [0.4, 0.5], lily: [0.03, TOY_SEC], dragonfly: [0.6, TOY_SEC] };
const toyValue = (name) => { if (name === 'lily') return [rideLily ? rideLily.position.y : 0, LILY_Y0]; if (name === 'dragonfly') return [flyPoke, 0]; const g = toyObj(name); return [g ? g.userData.poke : 0, 0]; };
const toyRay = new THREE.Raycaster(), toyNdc = new THREE.Vector2(), toyPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), toyP = new THREE.Vector3();
const FLORA_BEND = new Set(['reed', 'grass', 'flowers', 'sedge', 'marram', 'fern']), FLORA_TREE = new Set(['alder', 'willow', 'oak', 'hazel']);
const ownerOf = (o) => { let q = o; while (q) { if (q.look || q.act || q.userData?.animal || q.userData?.person) return q; q = q.parent; } return null; };
function clickTarget(x, y) { const r = canvas.getBoundingClientRect(); toyNdc.set(x / r.width * 2 - 1, -(y / r.height) * 2 + 1); toyRay.setFromCamera(toyNdc, cam);
  let best = null, bd = Infinity; const flora = [];
  R.group.traverse((q) => { if (q.isInstancedMesh && q.userData.kind && (FLORA_BEND.has(q.userData.kind) || FLORA_TREE.has(q.userData.kind))) flora.push(q);
    if (!(q.look || q.act) || !q.parent || !q.visible) return; const h = toyRay.intersectObject(q, true)[0]; if (h && h.distance < bd) { bd = h.distance; best = ownerOf(h.object) || q; } });
  let other = Infinity; for (const m of flora) { const h = toyRay.intersectObject(m, false)[0]; if (h) other = Math.min(other, h.distance); }
  const wm = R.water?.mesh, hw = wm ? toyRay.intersectObject(wm, false)[0] : null; if (hw) other = Math.min(other, hw.distance);
  else if (toyRay.ray.intersectPlane(toyPlane, toyP)) other = Math.min(other, toyRay.ray.origin.distanceTo(toyP));
  return bd <= other ? best : null; }
function toyPoint(name) { const o = toyObj(name); if (!o || !o.visible || step !== 'ride') return null; const b = pxBox(o); if (!b) return null;
  const r = canvas.getBoundingClientRect(), x0 = Math.max(2, b.x0), x1 = Math.min(r.width - 2, b.x1), y0 = Math.max(2, b.y0), y1 = Math.min(r.height - 2, b.y1); if (x1 <= x0 || y1 <= y0) return null;
  const N = 11, pts = []; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) pts.push([x0 + (x1 - x0) * (i + 0.5) / N, y0 + (y1 - y0) * (j + 0.5) / N]);
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2; pts.sort((a, c) => Math.hypot(a[0] - cx, a[1] - cy) - Math.hypot(c[0] - cx, c[1] - cy));
  for (const [x, y] of pts) { const px = Math.round(r.left + x), py = Math.round(r.top + y); if (document.elementFromPoint(px, py) !== canvas) continue; if (clickTarget(px - r.left, py - r.top) === o) return { name, x: px, y: py }; }
  return null; }
window.wild.toys = () => Object.keys(TOY).map(toyPoint).filter(Boolean);
// since: milliseconds since the toy's act() last started; frameAge: milliseconds since the picture was last drawn (the value is the one of that picture)
let lastTickAt = performance.now(); extra.push(() => { lastTickAt = performance.now(); });
window.wild.toyState = (name) => { if (!TOY[name]) return null; const [value, rest] = toyValue(name), [amp, sec] = TOY_SPEC[name], now = performance.now();
  return { acts: TOY[name].acts, sounds: TOY[name].sounds, value, rest, amp, sec, since: TOY[name].t0 ? Math.round(now - TOY[name].t0) : null, frameAge: Math.round(now - lastTickAt) }; };
start();
// the band keeps the height of its tallest step from the jetty on (level.css), and the photograph is taken from the jetty's camera with that band
takePhoto();
const AT = QS.get('at');
if (AT === 'ride') { veil.style.opacity = '0'; ride(true); }
else if (AT === 'landing') { veil.style.opacity = '0'; setScene(sR); cam.near = 0.15; cam.far = 700; setBoat(...bowView(1).boat); landing(true); }
else if (AT === 'jetty' || AT === 'result') { veil.style.opacity = '0'; setScene(sR); cam.near = 0.15; cam.far = 700; setBoat(...bowView(1).boat); writePart('colour', colour);
  boat.flag.material = boat.flag.material.clone(); boat.flag.material.color.set(MINE[colour]);
  walkToJetty(true).then(() => { if (AT === 'result') for (const k of ['kingfisher', 'fish', 'dragonfly', 'otter', 'heron']) clickPhoto(k); }); }
else showMap();
requestAnimationFrame(() => requestAnimationFrame(() => $('dawnveil')?.classList.add('gone')));
// the sounds of the reserve begin only after the child's first press (reserve-sound.js); the map has no sound of its own
