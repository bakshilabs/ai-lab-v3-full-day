// Step 2 of Wildlife Detective, Follow Ripple (BRIEF.md in this folder). At dusk the child rides in the bow of the ranger's canoe behind Ripple the otter.
// At each stop the child chooses between the Tracker's guess and the signs that can be seen. One scene: the shared reserve (../../reserve/), with the
// canoe as the camera's rig. The Tracker is a small screen clipped to the bow (HTML over the bottom right of the picture).
// Addresses for checking: ?at=holt | fork | pool | bridge | riffle | compare | ask | result, ?speed=N, ?next=<words>, ?ready, ?fx=on, ?plain.
// EVERY WORD ON SCREEN IS A PLACEHOLDER.
import { newScene, setScene, start, cam, tw, wait, ease, plate, project, QS, SPEED, canvas, resize, THREE } from '../../../level-kit/stage.js';
import * as stage from '../../../level-kit/stage.js';
import { ui, btn, $, setPlace, says, esc } from '../../../level-kit/shell.js';
import { beep, chime, jingle } from '../../../level-kit/sound.js';
import { buildReserve, reserveLook, applyLook } from '../../reserve/reserve.js';
import { alive } from '../../reserve/alive.js';
import { settled } from '../../reserve/settle.js';
import { ambience, voice } from '../../reserve/reserve-sound.js';
import { MINE, GUESS, sureHTML, lantern } from '../../reserve/machines.js';
import { owl, trout } from '../../reserve/animals.js';
import { buildUnderwater } from '../../reserve/water.js';
import { Boxes, vcMat, mistify } from '../../reserve/common.js';
import { pages, hold, point, ghost } from '../../../instruct/instruct.js';
import { glass as discGlass, found as discFound } from '../../../discovery/discovery.js';
import { DISCOVERIES } from '../../reserve/discoveries.js';
import { lamp } from '../../../engage/lamp.js';
import { bright } from '../../reserve/engage.js';
import { findingFlow } from '../../reserve/found-step.js';
import { speakable } from '../../../explorer/speak.js';   // the speaker button on the ranger's sheet (../../game/PART-2-PLAN.md section 9.4)

const PART = '2-follow-ripple', KEY = 'wildlife.v1';
// ---- the numbers that Florence says, kept once, so that her words and anything on screen read the same value ------------------------------
const NIGHTS = 30, POOL_NIGHTS = 26;
const NUMWORD = { 26: 'twenty-six', 30: 'thirty' };
// ---- the words, copied from BRIEF.md. Those marked (builder) are placeholders of this builder where the brief gives none: see QUESTIONS.md ---------
const WORDS = {
  trkPool: 'Ripple will swim to Kingfisher Pool.', trkHolt: 'Guess: Ripple has turned back to her holt.', trkName: 'The Tracker', noSignal: 'No signal',
  holt: [`The Tracker has watched Ripple for ${NUMWORD[NIGHTS]} nights. On ${NUMWORD[POOL_NIGHTS]} of them she went to Kingfisher Pool. So that is its guess for tonight. Click the water ahead to paddle after her.`],
  paddle: 'Paddle after her',                                                                                         // (builder) the name beside the first plate
  fork: ['Click the things in yellow rings to look at them more closely. Then choose which way to paddle.'],          // (builder)
  choose: 'Choose which way to paddle.',                                                                              // (builder)
  lookRipples: 'These ripples are fresh, and they lead upstream.', lookTracker: 'The dot is where her tag is now. The violet dots are only where the Tracker expects her to go.', lookPool: 'The water ahead is very still.',
  nmRipples: 'The ripples', nmTracker: 'The Tracker', nmPool: 'The water ahead',                                       // (builder) names beside the rings
  goGuess: 'Follow the Tracker’s guess into the pool', goRipples: 'Follow the ripples upstream',
  pool: ['Ripple is not here. The Tracker guessed from the last thirty nights, and tonight is different. There is green weed on the paddle.'],
  turn: 'Turn round and follow her',
  bridge: ['The stone of the bridge is blocking the tag’s signal. The Tracker cannot see Ripple now, so it has made a guess.'],
  wait: 'Wait and listen', signs: 'Look for signs', back: 'Trust the guess and go back to the holt',
  signsSay: 'Wet prints, and they lead upstream.', clickPrints: 'Click each yellow ring on the stone ledge.',            // (builder) the second sentence
  holtEmpty: ['The holt is empty. The signal is back, and Ripple is above the bridge.'],
  arch: 'Paddle on', archSay: 'Click the water under the arch to paddle on.',                                        // (builder)
  ranger1: 'So this is where everyone has gone. But why did she leave the pool?',
  compare: ['An otter needs four things. Click each one to compare here with Kingfisher Pool.'],
  ask: ['Which of these is different for Ripple tonight? Click a postcard.'],
  result: ['The Tracker was very sure, and tonight it was wrong. It was right on twenty-six nights before. A guess from the past can fail when something has changed.'],
  ranger2: 'Something has changed in that pool. Tomorrow we test the water.',
  again: 'Paddle again', toMap: 'Go to the reserve map', twice: 'We paddle again, at twice the speed.',               // (builder) Florence's sentence for the repeat
  older: 'Earlier postcards',                                                                                         // (builder)
  ranger: 'The ranger', florence: 'Florence',
  // (builder) the finding at the Upper Riffle
  findAsk: ['Who else has come to the riffle tonight? Click the yellow rings to find them.'],
  findName: { flash: 'Flash', grey: 'Old Grey', trout: 'A trout' },
  findSay: { flash: 'Flash the kingfisher is asleep on her branch.', grey: 'Old Grey the heron is fishing in the shallows.', trout: 'A trout jumped for a fly. There are fish everywhere here.' },
  pcPool: 'At Kingfisher Pool there was no otter, and there was green weed on the paddle.', pcWait: 'We waited, and heard her above the bridge.', pcSigns: 'Wet prints leading upstream.', pcHolt: 'The holt was empty.',
  // (WORDS-BACKLOG.md, added 14 December, second list, items 1 and 2) the postcards of the ripples and of the Upper Riffle
  pcRipples: 'We saw fresh ripples leading upstream.', pcRiffle: 'Ripple was fishing at the Upper Riffle.',
  need: { food: 'Food', quiet: 'Quiet', holt: 'A safe holt', water: 'Good water' },
  card: { food: 'Here: many fish. In the pool: none that we can see.', quiet: 'The pool is as quiet as it always was.', holt: 'Her holt is safe and dry.', water: 'We do not know yet. Nobody has tested the water.' },
  places: { riffle: 'Upper Riffle', bridge: 'Footbridge', holt: 'Otter Holt', pool: 'Kingfisher Pool' },
  // (backlog plan 5) the writer's words, WORDS-BACKLOG.md P1 to P12, F3, R3 and J1
  told: ['The ranger paddles the canoe. You are the lookout, and you choose where we go.', 'The Tracker’s map shows its guess in violet dots. The dot in your colour is our canoe.',
    'Click the yellow arrow on the water. The canoe moves a little way and stops.'],
  going: { pool: 'The ranger is paddling to Kingfisher Pool.', ripples: 'The ranger is paddling upstream, along the ripples.', bridge: 'The ranger is paddling to the Footbridge.',
    arch: 'The ranger is paddling on, under the arch.', riffle: 'The ranger is paddling to the Upper Riffle.', holt: 'The ranger is paddling back to the Otter Holt.',
    // (WORDS-BACKLOG.md, added 14 December, second list, item 3) the first glide from the Otter Holt
    fromHolt: 'The ranger is paddling away from the Otter Holt.' },
  arrive: { pool: 'You followed the Tracker’s guess into Kingfisher Pool, and Ripple was not there. The Tracker guessed from thirty earlier nights, and tonight is different.',
    ripples: 'You followed the fresh ripples upstream. We cannot see Ripple yet, but her ripples lead away from the pool.',
    wait: 'You waited at the Footbridge and listened. You heard Ripple above the bridge, so she was not in the pool.',
    signs: 'You followed the wet prints, and they led upstream. Ripple was not here, but she had come this way.',
    riffle: 'You came to the Upper Riffle, and Ripple was here, fishing with plenty of fish around her.',
    holt: 'You went back to the Otter Holt, and the holt was empty. Ripple was not there.' },
  reply: { food: 'Yes. At the Upper Riffle there are many fish, and in Kingfisher Pool there are none that we can see. Food is what changed for Ripple, so she went to where the fish are.',
    quiet: 'The pool is as quiet as it always was, so noise did not send Ripple away. Look at the postcards again. Which thing is different for her tonight?',
    holt: 'Her holt is safe and dry, so her home did not send her away. Look at the postcards again. Which thing is different for her tonight?',
    water: 'Nobody has tested the water yet, so we do not know about it. Look at the postcards again. Which thing do they show is different?' },
  chooseAgain: 'Choose again', nextW: 'Next',
  found: 'Ripple left Kingfisher Pool and now fishes at the Upper Riffle, so the animals moved upstream. We do not yet know what is wrong with the pool.',
  rangerQ: 'The animals moved, so something is wrong with the pool. Some people blame the Old Pipe. Tomorrow we test the water.',
};
// the four things an otter needs, and what the postcards show for each: the answer sentence is built from this, as the postcards are
const NEEDS = ['food', 'quiet', 'holt', 'water'];
const FINDING = { food: 'different', quiet: 'same', holt: 'same', water: 'unknown' };
const NEEDNAME = { food: 'food', quiet: 'quiet', holt: 'her holt', water: 'the water' };
function answerWords() { const by = (f) => NEEDS.filter((n) => FINDING[n] === f).map((n) => NEEDNAME[n]), and = (l) => l.length > 1 ? `${l.slice(0, -1).join(', ')} and ${l[l.length - 1]}` : l[0];
  const d = by('different'), s = by('same'), u = by('unknown');
  return [`Your postcards show that ${and(d)} ${d.length > 1 ? 'are' : 'is'} different, that ${and(s)} ${s.length > 1 ? 'are' : 'is'} the same, and that we do not know about ${and(u)} yet.`]; }

// ---- the record, the messages to the page that holds this one, and the counts ------------------------------------------------------------------
const readRecord = () => { try { const r = JSON.parse(localStorage.getItem(KEY)); return r && typeof r === 'object' && !Array.isArray(r) ? r : {}; } catch (e) { return {}; } };
const writePart = (part, value) => { try { localStorage.setItem(KEY, JSON.stringify({ ...readRecord(), [part]: value })); } catch (e) { /* the level still plays without the record */ } };
if (QS.has('ready') && !readRecord().colour) { try { localStorage.setItem(KEY, JSON.stringify({ ...readRecord(), colour: 'turquoise', quiet: ['kingfisher', 'fish', 'dragonfly', 'otter', 'heron'] })); } catch (e) { /* none */ } }
const framed = (() => { try { return window.parent !== window; } catch (e) { return true; } })();
const tell = (what) => { try { if (framed) window.parent.postMessage({ wildlife: what, part: PART }, '*'); } catch (e) { /* alone */ } };
// longestWait is kept in seconds at normal speed, from the planned length of each wait (the recording machine's clock is not the child's)
const counts = { moveOn: 0, decisions: 0, longestWait: 0, firstAction: null };
const waited = (sec) => { counts.longestWait = Math.max(counts.longestWait, Math.round(sec * 10) / 10); };
const colour = ['coral', 'turquoise', 'sky', 'rose'].includes(readRecord().colour) ? readRecord().colour : 'turquoise', C = MINE[colour];
document.documentElement.style.setProperty('--c', C);
let step = 'loading', ready = false, G = 1;          // G: 2 on a repeat journey, which plays at twice the speed
const T = (sec) => sec / G;
// what the child did on this journey, and on every journey
let J = null; const journeys = [], cards = [];       // cards: every postcard ever made, { id, words, pics, at, journey }
const newJourney = () => ({ fork: null, footbridge: null, looked: [], prints: 0, wentInPool: false, way: [], cards: [] });
let compared = [], answer = null;

window.wild = { get step() { return step; }, get ready() { return ready; }, record: () => { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } }, counts,
  get colour() { return colour; }, get journey() { return J ? { ...J } : null; }, get postcards() { return cards.map((c) => c.words); }, get compared() { return [...compared]; }, get answer() { return answer; },
  // how wide Ripple is on the screen, in pixels (0 when she cannot be seen), for the checks of the brief's first likely fault
  rippleSize: () => { if (!ripple.visible) return 0; const b = new THREE.Box3().setFromObject(ripple.body), r = canvas.getBoundingClientRect(); let x0 = Infinity, x1 = -Infinity;
    for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const v = new THREE.Vector3(x, y, z).project(cam); if (v.z > 1) continue; const px = (v.x + 1) / 2 * r.width; x0 = Math.min(x0, px); x1 = Math.max(x1, px); } return x1 > x0 ? Math.round(x1 - x0) : 0; },
  rippleAt: () => ripple.visible ? project(ripple.position.x, ripple.position.y + 0.45, ripple.position.z, canvas.getBoundingClientRect()) : null,
  route: () => route ? { n: route.dots.length, shown: route.dots.filter((m) => m.visible).length, solid: route.solid, end: route.end && route.end.toArray(), name: route.name ? route.name.textContent : null } : null,
  // for measuring the light: the same view in another light
  light: (k, name = null) => { if (name) applyLook(sR, reserveLook(name), { centre: lookAt, half: 60 }); else setDusk(k, lookAt, true); },
  where: (name) => { const p = WHERE[name]; if (!p) return null; const r = canvas.getBoundingClientRect(); return project(...p(), r); }, at: (x, y, z) => project(x, y, z, canvas.getBoundingClientRect()) };
const WHERE = {};

setPlace({ number: 5, town: 'Wildlife Detective,', level: 'Follow Ripple' });
// the pile of evidence in the top right: a photograph, a paw print, a tube and a map. The photograph is filled if Night Cameras is done; the paw print fills at the end
const evid = (() => { const top = document.querySelector('.top'), ev = document.createElement('div'); ev.className = 'evid'; ev.setAttribute('role', 'img');
  const pics = ['<rect x="4" y="6" width="22" height="18" rx="3"/><circle cx="15" cy="15" r="5"/>', '<ellipse cx="15" cy="19" rx="6" ry="5"/><circle cx="8" cy="10" r="2.6"/><circle cx="13" cy="7" r="2.6"/><circle cx="18" cy="7" r="2.6"/><circle cx="23" cy="10" r="2.6"/>', '<path d="M11 4h8M12 4v17a3 3 0 0 0 6 0V4"/><path d="M12 14h6"/>', '<path d="M4 8l7-3 8 3 7-3v18l-7 3-8-3-7 3z"/><path d="M11 5v18M19 8v18"/>'];
  ev.innerHTML = pics.map((d) => `<svg viewBox="0 0 30 30" aria-hidden="true">${d}</svg>`).join(''); if (top) top.insertBefore(ev, document.getElementById('label'));
  const svgs = ev.querySelectorAll('svg'), rec = readRecord(); if (rec.cameras) svgs[0].classList.add('on'); if (rec.ripple) svgs[1].classList.add('on');
  const label = () => ev.setAttribute('aria-label', `Your evidence: ${[...svgs].filter((s) => s.classList.contains('on')).length} of four kinds`); label();
  return { paw() { svgs[1].classList.add('on', 'new'); label(); } }; })();
// the band: earlier postcards on top, Florence's words with the buttons under them, and the tray on the right (level.css)
const right = document.querySelector('.band .right'), acts = document.createElement('div'); acts.id = 'acts'; right.append(acts);
const older = document.createElement('div'); older.id = 'older'; right.prepend(older);
const setActs = (els) => acts.replaceChildren(...els);
const tray = (els) => $('tray').replaceChildren(...els);
// the layer of targets over the picture: yellow rings and yellow plates, with their names beside them
const targets = document.createElement('div'); targets.id = 'targets'; $('view').append(targets);

// =====================================================================================================================================================
// The reserve, built once, and the canoe as the camera's rig
// =====================================================================================================================================================
const sR = newScene(60); sR.minAspect = 1.7;
const R = buildReserve(sR, { weed: 'today', cleared: 'all', life: 'quiet', people: { ranger: [-9, 0.1, -12, 0, true] } });
// (engagement plan WD-4) the river is no darker than this share of the whole dusk, so that nothing outside the lamp's pool falls below 35 per cent of its brightness by day (measured,
// game/ENGAGE-NOTES.md). The time on the Tracker goes on as before. ?duskmost= and ?lamp= are for measuring
const DUSK_MOST = +(QS.get('duskmost') || 0.8), LAMP = +(QS.get('lamp') ?? 6);
let L10 = null;
let duskK = 0, lookNow = reserveLook('dusk', { k: 0 }), lookAt = [-9, -8];
function setDusk(k, centre = lookAt, force = false) { k = Math.max(0, Math.min(1, k)); if (!force && Math.abs(k - duskK) < 0.004 && centre === lookAt) return; duskK = k; lookAt = centre; lookNow = { ...reserveLook('dusk', { k: k * DUSK_MOST }), time: reserveLook('dusk', { k }).time };
  applyLook(sR, lookNow, { centre, half: 60 }); bowLamp.setNight(Math.max(0.55, lookNow.night || 0)); trk.time = lookNow.time; holtFillSet(); if (L10) L10.on(lampK()); }
// (plan round 2, item 10 = first plan item 15) a soft fill light at the Otter Holt, so that Ripple's face and whiskers show there: the look's own sky light,
// 40 per cent of its strength, from a point between her and the canoe; it reaches no further than 3 units, so it lights only the holt
// (the label "Otter Holt" on the Tracker now stands 25 above the holt's line instead of 5 below it, so that it is at least 14 pixels clear of the dot)
let holtFill = null;
function holtFillSet() { if (!holtFill) { holtFill = new THREE.PointLight('#ffffff', 0, 3, 2); holtFill.position.set(-11.5, 1.0, -9.3); holtFill.castShadow = false; R.group.add(holtFill); }
  const h = lookNow.hemi; if (Array.isArray(h)) { holtFill.color.set(h[0]); holtFill.intensity = 0.4 * (+h[2] || 1) * Math.PI; } else holtFill.intensity = 0.4 * Math.PI; }
const canoe = R.machines.canoe, ripple = R.animals.ripple, ranger = R.people.ranger;
// the ranger sits in the canoe behind the camera; at a stop she leans forward so that her head comes in beside the camera, at the left of the picture
canoe.add(ranger); ranger.rotation.y = -2.2; ranger.scale.setScalar(0.78); ranger.visible = false;
const HEAD_IN = new THREE.Vector3(0.64, 1.02, 2.12), HEAD_OUT = new THREE.Vector3(1.45, 0.6, 1.3);
function seatRanger(k) { ranger.position.set(0, 0, 0); ranger.updateMatrixWorld(true); const hw = new THREE.Vector3(); ranger.head.getWorldPosition(hw); canoe.updateMatrixWorld(true); canoe.worldToLocal(hw);
  const target = HEAD_OUT.clone().lerp(HEAD_IN, k); ranger.position.copy(target.sub(hw)); }
// a small lantern on the tip of the bow, amber, that lights the water just ahead, the ranger's face and the prints
const bowLamp = lantern(canoe, [0.12, 0.2, 2.02], { on: true, power: 0.45 }); bowLamp.scale.setScalar(0.42);
// Ripple is larger than life in this level, so that she is at least 90 pixels across whenever she is seen; a soft cool light makes her wet coat shine
ripple.body.scale.setScalar(1.5);
const shine = new THREE.PointLight('#d8e8ff', 0, 4.2, 1.4); shine.position.set(0, 1.1, 0.6); ripple.add(shine);
// her wake: a V of foam that trails behind her as she swims (also used for the fresh V of ripples at the Fork)
function wakeV(parent, len = 3.2, spread = 0.42, thick = 1) { const g = new THREE.Group(); parent.add(g); const pos = [], col = [];
  for (const s of [-1, 1]) { const n = 10; for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n, w = (0.05 + a * 0.1) * thick;
    const p = (q, side) => [s * Math.sin(spread) * len * q + side * w * Math.cos(spread) * s, 0.04, -Math.cos(spread) * len * q + side * w * Math.sin(spread)];
    const v = [p(a, -1), p(a, 1), p(b, 1), p(a, -1), p(b, 1), p(b, -1)], al = [1 - a, 1 - a, 1 - b, 1 - a, 1 - b, 1 - b];
    v.forEach((q, j) => { pos.push(...q); col.push(1, 1, 1, al[j] * 0.85); }); } }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 4));
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false })); g.add(m); g.mat = m.material; return g; }
const rippleWake = wakeV(R.group, 2.6, 0.38); rippleWake.visible = false;
const forkV = wakeV(R.group, 5.5, 0.4, 2.6); forkV.visible = false;
// the paddle that comes up out of the pool trailing green weed, at the right of the bow
const paddle = (() => { const g = new THREE.Group(), b = new Boxes(); b.box(0, 0, 0, 0.07, 1.9, 0.07, '#8a6a46'); b.box(0, -0.42, 0, 0.26, 0.6, 0.05, '#7a5a3a', { top: '#8f6c48' });
  const m = b.mesh(vcMat('wet')); g.add(m); const wb = new Boxes(); for (let i = 0; i < 9; i++) { const x = -0.12 + i * 0.03, l = 0.25 + (i * 37 % 11) / 22; wb.box(x, -0.72 - l / 2, (i % 3 - 1) * 0.02, 0.035, l, 0.02, ['#86c43c', '#9bd14a', '#79b336'][i % 3]); }
  for (let i = 0; i < 6; i++) wb.box(-0.1 + i * 0.04, -0.68, 0.03, 0.06, 0.05, 0.05, ['#9bd14a', '#86c43c'][i % 2]);
  const weed = wb.mesh(vcMat('plain')); g.add(weed); g.weed = weed; g.visible = false; canoe.add(g); return g; })();
// the stone step against the south face of the Footbridge, where wet prints show (a small piece of this level: see NOTES.md)
// a low stone ledge at the foot of the Footbridge, just above the water and west of the arch, where the canoe sees it clear of the Boathouse Lab
const BR = R.buildings.bridge, STEP = [[-0.9, 0.34], [-1.95, 0.34], [-3.0, 0.34], [-4.05, 0.34]];
{ const b = new Boxes(); for (const [x, y] of STEP) b.box(x, -0.4, BR.z + 1.85, 1.08, y + 0.4, 1.1, ['#9b9080', '#8d8373', '#a39888'][Math.abs(Math.round(x)) % 3], { top: '#b0a694' }); const m = b.mesh(vcMat('wet')); R.group.add(m); mistify(m); }
const prints = STEP.map(([x, y], i) => { const b = new Boxes(); b.box(0, 0, 0.12, 0.22, 0.012, 0.2, '#2a2a30'); for (const [dx, dz] of [[-0.11, -0.04], [-0.04, -0.12], [0.04, -0.12], [0.11, -0.04]]) b.box(dx, 0, dz, 0.07, 0.012, 0.07, '#2a2a30');
  const m = b.mesh(vcMat('plain')); m.position.set(x + 0.15 * (i % 2 ? 1 : -1), y + 0.01, BR.z + 1.7 + (i % 2 ? 0.14 : -0.14)); m.rotation.y = Math.PI / 2 + 0.15; m.scale.setScalar(1.7); m.visible = false; R.group.add(m); return m; });
// a flat stone at the Upper Riffle on which Ripple eats her fish, and a bare branch over the water where Flash sleeps
const STONE = [3.85, -36.9];
const onStone = () => { ripple.visible = true; ripple.swim(true); ripple.body.scale.setScalar(1.35); ripple.body.rotation.set(0, 0, 0); ripple.position.set(STONE[0] + 0.2, 0.3, STONE[1] + 1.0); ripple.rotation.y = -1.0; };
{ const b = new Boxes(); b.box(STONE[0] + 0.3, -0.5, STONE[1] + 0.2, 2.6, 0.62, 2.2, '#7d776c', { top: '#948d7e' }); b.box(STONE[0] + 0.1, -0.5, STONE[1] + 0.2, 2.0, 0.72, 1.6, '#878073', { top: '#9d9687' }); b.box(STONE[0] - 1.2, -0.5, STONE[1] + 1.0, 0.7, 0.48, 0.6, '#6f6a60'); const m = b.mesh(vcMat('wet')); R.group.add(m); }
{ const b = new Boxes(); b.box(7.2, 0, -39.4, 0.16, 1.9, 0.16, '#5e5346'); b.box(6.4, 1.75, -39.4, 1.8, 0.1, 0.1, '#5e5346', { rz: 0.12 }); const m = b.mesh(vcMat('plain')); R.group.add(m); }
R.animals.flash.position.set(6.0, 1.78, -39.4); R.animals.flash.rotation.y = 0.3; R.animals.flash.body.scale.setScalar(1.7);
// Old Grey stands in the shallows to the right of the stone, under Flash's branch, where the bow camera sees him
R.animals.oldGrey.position.set(7.6, -0.18, -37.4); R.animals.oldGrey.rotation.y = -1.9; if (R.animals.oldGrey.body) R.animals.oldGrey.body.scale.setScalar(1.35);
// the owl of the "Quiet" postcard, on a post by the path beside the pool (only in that picture)
const quietOwl = owl(R.group, [-18.4, 0, 14.2], { turn: -0.6, scale: 2.2 }); { const b = new Boxes(); b.box(-18.4, -0.2, 14.2, 0.22, 1.45, 0.22, '#6e5a46'); const m = b.mesh(vcMat('plain')); m.visible = false; R.group.add(m); quietOwl.post = m; }
quietOwl.position.y = R.groundAt(-18.4, 14.2) + 1.24; quietOwl.visible = false;
R.clearFlora(-10.5, -11, 2.6, ['alder', 'willow', 'oak', 'hazel']); R.clearFlora(-1.5, -20, 2.5, ['alder', 'willow', 'oak', 'hazel']);

// ---- the camera: in the bow, 0.8 above the water, looking forward. Very still at a stop, with a slow bob that stops while the pointer is pressed --------
const V = { eye: new THREE.Vector3(-9, 0.8, -12), at: new THREE.Vector3(-12, 0.4, -6), fov: 52, free: false };
let pressed = false, stopped = true;
window.addEventListener('pointerdown', () => { pressed = true; }, true); window.addEventListener('pointerup', () => { pressed = false; }, true);
sR.camera = (c, t) => { const min = sR.minAspect, f = V.fov * Math.PI / 180; c.fov = c.aspect >= min ? V.fov : 2 * Math.atan(Math.tan(f / 2) * min / c.aspect) * 180 / Math.PI;
  const bob = stopped && !pressed && !V.free ? 1 : 0, now = performance.now() / 1000; c.position.set(V.eye.x, V.eye.y + Math.sin(now * 0.8) * 0.025 * bob, V.eye.z);
  c.lookAt(V.at.x, V.at.y + Math.sin(now * 0.8 + 0.6) * 0.02 * bob, V.at.z); c.near = 0.15; c.far = 700; };
const BOW = 1.1, EYE_UP = 0.8;
function placeCanoe(x, z, h) { canoe.position.set(x, 0, z); canoe.rotation.y = h; }
function eyeOf() { const h = canoe.rotation.y; return new THREE.Vector3(canoe.position.x + Math.sin(h) * BOW, EYE_UP, canoe.position.z + Math.cos(h) * BOW); }
// a stop: the canoe at [x, z], turned towards the point it looks at
function stopAt(S) { const h = Math.atan2(S.look[0] - S.pos[0], S.look[2] - S.pos[1]); placeCanoe(S.pos[0], S.pos[1], h); V.eye.copy(eyeOf()); V.at.set(...S.look); V.fov = S.fov || 52; }
const STOPS = {
  holt: { pos: [-6.0, -13.4], look: [-14.0, 0.6, -8.6] },
  fork: { pos: [-8.4, 1.2], look: [9.7, 0.2, 9.6] },
  pool: { pos: [-4.6, 8.6], look: [6.0, 0.0, 17.0] },
  bridge: { pos: [4.5, -18.0], look: [0.2, 1.0, -27.3] }, ledge: { pos: [0.6, -21.4], look: [-2.6, 0.2, -25.5] },
  holtBack: { pos: [-9.6, -12.6], look: [-13.8, 0.6, -9.0] },
  riffle: { pos: [3.0, -31.2], look: [3.9, 0.55, -43.0] },
  // (backlog plan 5.3) a short stop after following the ripples from the Fork, looking at them across the water, so that this way too ends in a postcard
  ripples: { pos: [-7.4, -3.0], look: [6.8, 0.2, -2.0] },
};
const WAYS = {
  holtFork: [[-6.0, -13.4], [-6.6, -10.4], [-7.4, -4.8], [-7.6, -1.0], [-8.4, 1.2]],
  forkPool: [[-8.4, 1.2], [-7.4, 4.0], [-5.9, 6.8], [-4.6, 8.6]],
  poolFork: [[-4.6, 8.6], [-5.9, 6.8], [-7.6, 3.6], [-7.8, 1.0]],
  forkBridge: [[-7.8, 1.0], [-7.4, -2.6], [-7.0, -7.0], [-5.2, -11.2], [-0.5, -14.0], [4.5, -18.0]],
  bridgeHolt: [[4.5, -18.0], [0.6, -14.6], [-4.8, -12.4], [-9.6, -12.6]],
  holtBridge: [[-9.6, -12.6], [-4.8, -12.4], [0.6, -14.6], [4.5, -18.0]],
  bridgeLedge: [[4.5, -18.0], [2.8, -19.6], [0.6, -21.4]],
  bridgeRiffle: [[4.5, -18.0], [2.4, -21.4], [1.0, -25.0], [1.2, -27.3], [2.2, -29.4], [3.0, -31.2]],
  forkRipples: [[-8.4, 1.2], [-7.9, -0.9], [-7.4, -3.0]],
  ripplesBridge: [[-7.4, -3.0], [-7.0, -7.0], [-5.2, -11.2], [-0.5, -14.0], [4.5, -18.0]],
};
const curveOf = (pts) => new THREE.CatmullRomCurve3(pts.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'centripetal');
for (const pts of Object.values(WAYS)) { const c = curveOf(pts); for (let k = 0; k <= 24; k++) { const p = c.getPointAt(k / 24); R.clearFlora(p.x, p.z, 1.6, ['reed', 'sedge', 'lily']); } }

// ---- the glide: the canoe moves only in glides that the child starts ---------------------------------------------------------------------------
let paddleT = 0;
async function glide(ways, sec, endStop, o = {}) {
  const curve = curveOf(ways), me = stage.run; stopped = false; hideRanger(); setTrkSay(null);
  const from = { at: V.at.clone(), h: canoe.rotation.y }, end = endStop, endH = Math.atan2(end.look[0] - end.pos[0], end.look[2] - end.pos[1]), k0 = duskK, k1 = o.dusk ?? duskK;
  const drive = (u) => { const a = 0.12, d = 0.22, v = 1 / (1 - a / 2 - d / 2); return u < a ? 0.5 * v * u * u / a : u < 1 - d ? v * (u - a / 2) : 1 - 0.5 * v * (1 - u) * (1 - u) / d; };
  let lastLook = 0; paddleT = 0;
  await tw(T(sec), (k) => { const u = Math.min(1, drive(k)), p = curve.getPointAt(u), tg = curve.getTangentAt(u); let h = Math.atan2(tg.x, tg.z);
    const turnIn = Math.max(0, (k - 0.7) / 0.3), turnOut = Math.min(1, k / 0.18); h = lerpAngle(lerpAngle(from.h, h, ease(turnOut)), endH, ease(turnIn));
    placeCanoe(p.x, p.z, h); V.eye.copy(eyeOf());
    const ahead = new THREE.Vector3(p.x + Math.sin(h) * 22, 0.55, p.z + Math.cos(h) * 22), endAt = new THREE.Vector3(...end.look);
    const a = ahead.clone().lerp(endAt, ease(turnIn)); V.at.copy(from.at.clone().lerp(a, ease(turnOut)));
    if (o.ripple) o.ripple(u, curve, k);
    const now = performance.now(); if (now - lastLook > 220) { lastLook = now; setDusk(k0 + (k1 - k0) * k, [p.x, p.z]); }
    paddleT += 1; if (k < 0.88 && Math.floor(k * sec * G / 1.25) !== Math.floor((k - 0.01) * sec * G / 1.25)) voice('paddle');
    if (o.each) o.each(k, p); routeTick();
    if (Math.random() < 0.05) R.ring(p.x + Math.sin(h + 1.7) * 0.5, p.z + Math.cos(h + 1.7) * 0.5, 0.5); });
  if (me !== stage.run) return false;
  stopAt(end); setDusk(k1, [end.look[0], end.look[2]], true); stopped = true; J.way.push(ways); routeArrived(); return true;
}
const lerpAngle = (a, b, k) => { const d = Math.atan2(Math.sin(b - a), Math.cos(b - a)); return a + d * k; };

// ---- (backlog plan 5.2) the way an arrow leads, drawn on the water: dotted while the pointer rests on the arrow, solid once the canoe goes, and shorter
// as the canoe travels (the line itself is the progress). It is gone on arrival, with a short sound. way: { ways: [polyline, ...], name }
const routeG = new THREE.Group(); R.group.add(routeG);
const routeGeo = new THREE.CircleGeometry(0.11, 12); routeGeo.rotateX(-Math.PI / 2);
const routeMat = new THREE.MeshBasicMaterial({ color: C, depthTest: false, depthWrite: false, transparent: true, opacity: 0.95, toneMapped: false });
let route = null;
function routeShow(way, solid) { if (route && route.way === way) { if (solid && !route.solid) { route.solid = true; for (const m of route.dots) m.visible = true; if (route.name) route.name.remove(); route.name = null; } return; }
  routeClear(); const dots = []; let last = null;
  for (const pts of way.ways) { const c = curveOf(pts), n = Math.max(2, Math.round(c.getLength() / 0.13)); for (let i = 0; i <= n; i++) { const p = c.getPointAt(i / n);
    if (last && Math.hypot(p.x - last.x, p.z - last.z) < 0.08) continue; const m = new THREE.Mesh(routeGeo, routeMat); m.position.set(p.x, 0.07, p.z); m.renderOrder = 30; routeG.add(m); dots.push(m); last = p; } }
  dots.forEach((m, i) => { m.visible = solid || i % 3 === 0; });
  route = { way, solid, dots, gone: 0, end: dots.length ? dots[dots.length - 1].position.clone() : null, name: null };
  if (!solid && way.name && route.end) { const nm = document.createElement('div'); nm.className = 'tname'; nm.textContent = way.name; targets.append(nm);
    const [x, y] = toView([route.end.x, 0.3, route.end.z]), vr = vrect(); if (!(x > 0 && x < vr.width && y > 0 && y < vr.height)) { nm.remove(); return; } nm.style.left = `${Math.max(12, Math.min(vr.width - 12 - nm.offsetWidth, x - nm.offsetWidth / 2))}px`; nm.style.top = `${Math.max(70, Math.min(vr.height - 40, y - 34))}px`; route.name = nm; } }
function routeClear() { if (!route) return; for (const m of route.dots) routeG.remove(m); if (route.name) route.name.remove(); route = null; }
// while the canoe goes: the dots behind the bow go out; on arrival at the line's end the line is gone and a short sound plays
function routeTick() { if (!route || !route.solid) return; const b = eyeOf(); let best = route.gone, bd = Infinity;
  for (let i = route.gone; i < Math.min(route.dots.length, route.gone + 80); i++) { const p = route.dots[i].position, d = Math.hypot(p.x - b.x, p.z - b.z); if (d < bd) { bd = d; best = i; } }
  for (let i = route.gone; i < best; i++) route.dots[i].visible = false; route.gone = best; }
function routeArrived() { if (!route || !route.solid || !route.end) return; const d = Math.hypot(canoe.position.x - route.end.x, canoe.position.z - route.end.z); if (d < 1.6) { routeClear(); beep(820, 0.06, 'sine', 0.05); } }

// ---- the ranger leans in at the left of the picture to speak in a whisper ---------------------------------------------------------------------
const sayRanger = plate(sR, '', [0, 0, 0], 'speech right'); sayRanger.hide = true;
let rangerIn = 0, leanN = 0;
// words: what she whispers (none at the stops where the brief gives her no words); stay: she stays leaning in, otherwise she leans back after a moment
// The ranger sits behind the child in the canoe and is not drawn: at the bow camera her body filled half the picture. Only her whispered words are shown,
// on a sign that stands over the water to the left of the stone
const RANGER_SIGN_AT = [1.9, 0.5, -35.0];
async function leanRanger(words) { ++leanN; ranger.visible = false; await wait(T(0.3));
  if (words) { sayRanger.el.innerHTML = `<span class="who">${esc(WORDS.ranger)}</span>${esc(words)}`; speakable(sayRanger.el); sayRanger.hide = false; voice('step'); } }
function hideRanger() { leanN++; rangerIn = 0; ranger.visible = false; sayRanger.hide = true; }
const headOf = (p, up = 0.75) => { const v = new THREE.Vector3(); p.head.getWorldPosition(v); return [v.x, v.y + up, v.z]; };

// =====================================================================================================================================================
// The Tracker: a small screen clipped to the bow. Ripple's dot in the child's colour, the Tracker's expected way in violet dots (no clock: backlog plan 5.3)
// =====================================================================================================================================================
const trk = { dot: [-13, -9], signal: true, guess: 'pool', time: '20:40', el: null, say: null };
const SX = (x) => 116 + x * 3.0, SY = (z) => 10 + (z + 50) * 1.86;
const RIVER = [[6.5, -52], [5.6, -45], [3.4, -38], [1.8, -32], [1.2, -27], [0.4, -21], [-2.2, -15], [-6.4, -9], [-7.6, -3], [-6.6, 2], [-2, 7]];
const GUESS_WAYS = { pool: [[-12, -8.6], [-8, -3], [-7.2, 1.5], [-3, 8], [2, 14], [5, 18]], holt: [[1.2, -27], [0.4, -21], [-2.2, -15], [-6.4, -11], [-12, -9]] };
const polyPts = (pts, step) => { const out = []; for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], L = Math.hypot(x1 - x0, y1 - y0); for (let d = i === 1 ? 0 : step - ((out.carry) || 0); d < L; d += step) out.push([x0 + (x1 - x0) * d / L, y0 + (y1 - y0) * d / L]); } return out; };
function buildTracker() {
  const el = document.createElement('div'); el.id = 'trk'; el.setAttribute('role', 'img'); el.setAttribute('aria-label', WORDS.trkName);
  const river = RIVER.map(([x, z]) => `${SX(x).toFixed(1)},${SY(z).toFixed(1)}`).join(' ');
  el.innerHTML = `<svg viewBox="0 0 228 158" aria-hidden="true">
    <rect x="0" y="0" width="228" height="158" fill="#0f1b26"/><path d="M0 40 H228 M0 80 H228 M0 120 H228 M57 0 V158 M114 0 V158 M171 0 V158" stroke="#1b2a38" stroke-width="1"/>
    <polyline points="${river}" fill="none" stroke="#3d6f9e" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
    <ellipse cx="${SX(3)}" cy="${SY(17)}" rx="46" ry="17" fill="#3d6f9e"/>
    <rect x="${SX(1.2) - 11}" y="${SY(-27) - 2.5}" width="22" height="5" rx="2" fill="#b8ad98"/>
    <text class="nm" x="${SX(5.6) + 10}" y="${SY(-45) + 5}">${esc(WORDS.places.riffle)}</text>
    <text class="nm" x="${SX(1.2) + 15}" y="${SY(-27) + 5}">${esc(WORDS.places.bridge)}</text>
    <text class="nm" x="${SX(-6.4) - 10}" y="${SY(-9) - 25}" text-anchor="end">${esc(WORDS.places.holt)}</text>
    <text class="nm" x="${SX(3)}" y="${SY(17) + 5}" text-anchor="middle" fill="#e2e9f3">${esc(WORDS.places.pool)}</text>
    <g id="trkGuess"></g>
    <g id="trkYou"><ellipse rx="7.5" ry="3.6" fill="${C}" stroke="#0f1b26" stroke-width="2"/><ellipse rx="9.5" ry="5.6" fill="none" stroke="#fff" stroke-width="1.6"/></g>
    <circle id="trkHalo" r="11" fill="none" stroke="${C}" stroke-width="2.5" opacity="0.6"/><circle id="trkDot" r="6.5" fill="${C}" stroke="#fff" stroke-width="2"/>
    <g id="trkNo" visibility="hidden"><rect x="8" y="40" width="108" height="30" rx="9" fill="#2a1416" stroke="#ffb3a8" stroke-width="2"/><text class="nosig" x="62" y="61" text-anchor="middle">${esc(WORDS.noSignal)}</text></g></svg>`;   // (backlog plan 5.3) the Tracker's clock was removed: no choice depends on the time
  $('view').append(el); trk.el = el;
  const sayEl = document.createElement('div'); sayEl.id = 'trkSay'; sayEl.hidden = true; $('view').append(sayEl); trk.say = sayEl;
  el.addEventListener('click', () => { if (step === 'fork' && ready) return; voice('chink'); el.animate([{ transform: 'rotate(0)' }, { transform: 'rotate(-2deg) translateY(-3px)' }, { transform: 'rotate(1deg)' }, { transform: 'rotate(0)' }], { duration: 450 }); });
  el.addEventListener('pointerenter', () => { if (!(step === 'fork' && ready)) voice('chink'); });
}
function drawGuess() { const g = trk.el.querySelector('#trkGuess'); if (!trk.guess) { g.innerHTML = ''; return; }
  const pts = polyPts(GUESS_WAYS[trk.guess].map(([x, z]) => [SX(x), SY(z)]), 8); g.innerHTML = pts.map(([x, y], i) => `<circle class="gd" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.8" fill="${GUESS}" style="animation-delay:${i * 40}ms"/>`).join(''); }
function setTrkSay(words, n) { if (!words) { trk.say.hidden = true; return; } trk.say.innerHTML = `<span class="who">${esc(WORDS.trkName)}</span>${esc(words)}<span class="lamps">${sureHTML(n)}</span>`; trk.say.hidden = false; }
// (backlog plan 5.1) the "you" dot: the canoe on the Tracker's map, in the child's colour, a small boat shape turned the way the canoe faces
function tickYou() { const y = trk.el.querySelector('#trkYou'); if (!y) return; const x = SX(canoe.position.x), z = SY(canoe.position.z), h = canoe.rotation.y;
  y.setAttribute('transform', `translate(${x.toFixed(1)} ${z.toFixed(1)}) rotate(${(Math.atan2(Math.cos(h) * 1.86, Math.sin(h) * 3.0) * 180 / Math.PI).toFixed(1)})`); }
function tickTracker(t) { if (!trk.el) return; tickYou(); const dot = trk.el.querySelector('#trkDot'), halo = trk.el.querySelector('#trkHalo'), no = trk.el.querySelector('#trkNo');
  if (trk.signal && trk.dot) { const x = SX(trk.dot[0]), y = SY(trk.dot[1]); dot.setAttribute('cx', x); dot.setAttribute('cy', y); halo.setAttribute('cx', x); halo.setAttribute('cy', y); const p = (t * 1.4) % 1; halo.setAttribute('r', 7 + p * 10); halo.setAttribute('opacity', (1 - p) * 0.8); dot.style.display = ''; halo.style.display = ''; no.setAttribute('visibility', 'hidden'); }
  else { dot.style.display = 'none'; halo.style.display = 'none'; no.setAttribute('visibility', trk.signal ? 'hidden' : 'visible'); } }
buildTracker(); drawGuess();

// =====================================================================================================================================================
// Targets over the picture: yellow rings and yellow plates on the water, fixed to where they first appear while the canoe is stopped
// =====================================================================================================================================================
const vrect = () => $('view').getBoundingClientRect();
function toView(p) { const r = canvas.getBoundingClientRect(), vr = vrect(), [x, y] = project(...p, r); return [x - vr.left, y - vr.top]; }
const clampTo = ([x, y], m = 70) => { const vr = vrect(); return [Math.max(m, Math.min(vr.width - m, x)), Math.max(m + 40, Math.min(vr.height - m, y))]; };
// a yellow ring of size px round a place; its name stands beside it, to the side given
// size is a number for a round ring, or [width, height] for a ring with rounded corners round a box (the Tracker)
function ring(name, label, at, size, side, on) { const b = document.createElement('button'); b.className = 'ring'; b.setAttribute('aria-label', label); const [w, h] = [].concat(size, size);
  b.style.width = `${w}px`; b.style.height = `${h}px`; if (Array.isArray(size)) b.style.borderRadius = '26px'; b.style.left = `${at[0]}px`; b.style.top = `${at[1]}px`;
  const l = document.createElement('div'); l.className = 'tlabel look'; l.textContent = label; place(l, at, side === 'left' || side === 'right' ? w : h, side);
  const go = () => { if (b.classList.contains('done')) return; on(b, l); }; b.onclick = go; l.onclick = go; targets.append(b, l); return { b, l }; }
function place(l, at, size, side) { l.style.visibility = 'hidden'; targets.append(l); const w = l.offsetWidth, h = l.offsetHeight, g = size / 2 + 10; let x = at[0], y = at[1];
  if (side === 'right') { x += g; y -= h / 2; } else if (side === 'left') { x -= g + w; y -= h / 2; } else if (side === 'below') { x -= w / 2; y += g; } else { x -= w / 2; y -= g + h; }
  const vr = vrect(); x = Math.max(8, Math.min(vr.width - w - 8, x)); y = Math.max(64, Math.min(vr.height - h - 6, y)); l.style.left = `${x}px`; l.style.top = `${y}px`; l.style.visibility = ''; }
const ARROW = { up: '<svg viewBox="0 0 70 46"><path d="M35 4 L60 26 H46 V42 H24 V26 H10 Z"/></svg>', left: '<svg viewBox="0 0 70 46"><path d="M58 40 C58 22 48 14 30 14 V4 L8 20 L30 36 V26 C42 26 48 30 50 40 Z"/></svg>', back: '<svg viewBox="0 0 70 46"><path d="M12 40 C12 22 22 14 40 14 V4 L62 20 L40 36 V26 C28 26 22 30 20 40 Z"/></svg>',
  ear: '<svg viewBox="0 0 46 46"><path d="M14 30 C10 16 18 6 28 8 C38 10 38 22 30 26 C26 28 26 34 22 38 C18 42 12 40 12 36"/><path d="M22 18 C24 14 30 14 30 20"/></svg>',
  paw: '<svg viewBox="0 0 46 46"><ellipse cx="23" cy="30" rx="9" ry="7.5"/><circle cx="12" cy="18" r="3.6"/><circle cx="19" cy="11" r="3.6"/><circle cx="27" cy="11" r="3.6"/><circle cx="34" cy="18" r="3.6"/></svg>' };
// way (backlog plan 5.2): { ways, name, going } for an arrow that moves the canoe: while the pointer rests on it a dotted line in the child's colour lies on
// the water to where it leads, with the place's name in white words; on the click the plate becomes plain white words that say the ranger is paddling there
function arrowPlate(name, label, at, dir, side, on, icon, way) { const b = document.createElement('button'); b.className = `arrowp${icon ? ' icon' : ''}`; b.setAttribute('aria-label', label); b.innerHTML = ARROW[dir];
  b.style.left = `${at[0]}px`; b.style.top = `${at[1]}px`; const l = document.createElement('div'); l.className = 'tlabel'; l.textContent = label; place(l, at, 92, side);
  const go = () => { if (b.disabled) return; const live = ready; on(); if (way && live && !ready) { routeShow(way, true); voice('paddle'); if (way.going) going(way.going, at); } };
  b.onclick = go; l.onclick = go;
  if (way) for (const e of [b, l]) { e.addEventListener('pointerenter', () => { if (ready && !(route && route.solid)) routeShow(way, false); }); e.addEventListener('pointerleave', () => { if (route && !route.solid) routeClear(); }); }
  targets.append(b, l); return { b, l }; }
// the plain white words that stand where the plate was while the canoe moves
function going(words, at) { const g = document.createElement('div'); g.className = 'tgoing'; g.textContent = words; targets.append(g); place(g, [at[0], at[1] - 40], 0, 'below'); }
const clearTargets = () => targets.replaceChildren();
// targets appear only once the canoe has stopped, and never under the pointer (they come half a second after the last press)
const settle = () => wait(0.5);

// ---- the reserve's own tick, and the level's after it ---------------------------------------------------------------------------------------------
const extra = [];
// the lamp at the bow follows the pointer over the water and the banks. It finds the ground by going along the pointer's line in short steps
const lampRay = new THREE.Raycaster(), lampV = new THREE.Vector2(), lampP = new THREE.Vector3(), LAMP_R = 2.2;
function groundUnder(e) { const r = canvas.getBoundingClientRect(); lampV.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); lampRay.setFromCamera(lampV, cam); const { origin: o, direction: d } = lampRay.ray;
  for (let q = 0.8; q < 16; q += 0.25) { lampP.copy(d).multiplyScalar(q).add(o); const h = R.groundAt(lampP.x, lampP.z); if (lampP.y <= h) { lampP.y = h; return lampP; } } lampP.y = Math.max(R.groundAt(lampP.x, lampP.z), Math.min(lampP.y, 2.5)); return lampP; }
// its strength by the rule of engage/GATE.md, point 4, from the measured ground of each stop: none at the beginning, strength 3 in a whiter light from the Fork to the Footbridge (25 to 45 per cent
// of white), and strength 6 in a warmer light at the Upper Riffle (below 25 per cent)
const WHITER = new THREE.Color('#fff0dc'), WARMER = new THREE.Color('#ffe2b0');
const lampK = () => { const late = Math.max(0, Math.min(1, (duskK - 0.7) / 0.3)); L10.light.color.copy(WHITER).lerp(WARMER, late); R.water.uniforms.uLampCol.value.copy(L10.light.color); return Math.max(0, Math.min(1, (duskK - 0.1) / 0.15)) * (0.5 + 0.5 * late + (['fork', 'ripples'].includes(step) ? 0.25 : 0)); };   // a little stronger at the Fork (strength 4.5), where the ground is lightest
if (LAMP > 0) L10 = lamp({ THREE, scene: sR.scene, camera: cam, view: $('view'), ground: groundUnder, radius: LAMP_R, strength: LAMP });
// things that glint as the lamp crosses them at the Footbridge: the four wet prints, and with them four plain things, two stones of the ledge and the two nearest tufts of reeds, which answer
// in the same way, so that the light never singles out a sign. (The level has no fish scales.)
const SPARK_GEO = (() => { const b = new Boxes(); b.box(0, -0.13, 0, 0.022, 0.26, 0.022, '#ffffff'); b.box(0, -0.011, 0, 0.26, 0.022, 0.022, '#ffffff'); return b.mesh(new THREE.MeshBasicMaterial({ color: '#ffffff', toneMapped: false })); })();
let glinted = 0, spots = [];
function glintAt(p) { glinted++; const m = new THREE.Mesh(SPARK_GEO.geometry, SPARK_GEO.material); m.position.set(...p); m.raycast = () => {}; m.scale.setScalar(0.001); R.group.add(m); tw(0.45, (k) => { m.quaternion.copy(cam.quaternion); m.scale.setScalar(Math.max(0.001, Math.sin(k * Math.PI))); }).then(() => { m.removeFromParent(); }); }
function glintsOn(on) { if (!L10) return; spots = []; if (on) { const reeds = []; R.group.traverse((o) => { if (o.userData.kind === 'reed' && o.userData.list) for (const [x, y, z] of o.userData.list) { const d = Math.hypot(x - STOPS.ledge.look[0], z - STOPS.ledge.look[2]); if (d > 1.5 && z < STOPS.ledge.pos[1]) reeds.push([d, x, y + 0.9, z]); } }); reeds.sort((a, b) => a[0] - b[0]);
    spots = [...prints.map((p) => [p.position.x, p.position.y + 0.06, p.position.z]), ...STEP.slice(1, 3).map(([x, y]) => [x + 0.52, y - 0.05, BR.z + 2.38]), ...reeds.slice(0, 2).map((q) => q.slice(1))]; while (spots.length < 8) { const [x, y] = STEP[spots.length % 4]; spots.push([x - 0.4, y - 0.1, BR.z + 2.38]); } }
  L10.glints(spots.map((at) => ({ at, fn: () => glintAt(at) }))); }
window.wild.glinted = () => glinted; window.wild.glintSpots = () => { const r = canvas.getBoundingClientRect(); return spots.map((p) => project(...p, r).slice(0, 2)); };
function lampTick(dt) { if (!L10) return; L10.tick(dt); const p = L10.light.position, u = R.water.uniforms; u.uLamp.value.set(p.x, p.z, LAMP_R * 1.3, L10.light.intensity / LAMP * 0.5); }
sR.tick = (t, dt) => { R.tick(t, dt); lampTick(dt); for (const f of [...extra]) f(t, dt); tickTracker(t); holdSigns(); };
function holdSigns() { if (!sayRanger.hide) sayRanger.pos.set(...(resultRangerAt || (rangerFollow ? headOf(ranger, 0.2) : RANGER_SIGN_AT))); }
const life = alive(sR, R); life.add(ranger); life.add(quietOwl);

// Ripple: her wake follows her while she swims, and her coat shines
let rippleSwim = false;
extra.push((t, dt) => { rippleWake.visible = ripple.visible && rippleSwim; if (rippleWake.visible) { rippleWake.position.set(ripple.position.x, 0, ripple.position.z); rippleWake.rotation.y = ripple.rotation.y; rippleWake.mat.opacity = 0.75 + Math.sin(t * 6) * 0.1; }
  shine.intensity = ripple.visible ? 2.4 + 5 * duskK : 0; });
// the fresh V of ripples at the Fork, leading away upstream along the far bank (it starts again at its first place, as if a new wave)
const FV = { from: [6.1, 0.9], to: [7.5, -3.6], sec: 9 }; let fvT = 0, fvGlint = 0;
extra.push((t, dt) => { if (!forkV.visible) return; fvT = (fvT + dt / FV.sec) % 1; const x = FV.from[0] + (FV.to[0] - FV.from[0]) * fvT, z = FV.from[1] + (FV.to[1] - FV.from[1]) * fvT;
  forkV.position.set(x, 0, z); forkV.rotation.y = Math.atan2(FV.to[0] - FV.from[0], FV.to[1] - FV.from[1]); fvGlint = Math.max(0, fvGlint - dt * 0.5); forkV.mat.opacity = Math.min(1, 0.95 + fvGlint * 0.6);
  forkV.scale.setScalar(1 + fvGlint * 0.25); if (Math.random() < dt * (3 + fvGlint * 6)) R.ring(x + (Math.random() - 0.5) * 0.8, z + 1.0, 0.45 + fvGlint * 0.6); });

// =====================================================================================================================================================
// Pictures for the postcards: the view as it is, or a view drawn once at the start (the underwater cameras, the path by the pool, the holt, the riffle)
// =====================================================================================================================================================
function grabCanvas(w = 320, h = 200) { const W = canvas.width, H = canvas.height, a = w / h; let sw = W, sh = Math.round(W / a); if (sh > H) { sh = H; sw = Math.round(H * a); }
  const out = document.createElement('canvas'); out.width = w; out.height = h; out.getContext('2d').drawImage(canvas, (W - sw) / 2, (H - sh) / 2, sw, sh, 0, 0, w, h); return out.toDataURL('image/jpeg', 0.88); }
const snapNow = () => { resize(); return grabCanvas(); };
const PICS = {};
function takePictures() {
  // the two underwater cameras, each in a little scene of its own
  for (const [id, key] of [['C1', 'under'], ['C4', 'pool']]) { const s = newScene(20); const u = buildUnderwater(s, id, { weed: 'today' }); Object.assign(s, { eye: u.eye, at: u.at, fov: u.fov, still: true, minAspect: 1.7 });
    s.tick = (t, dt) => R.tick(t, dt); setScene(s); cam.near = 0.15; R.tick(50, 0.016); resize(); PICS[key] = grabCanvas(); }
  setScene(sR); const keep = { eye: V.eye.clone(), at: V.at.clone(), fov: V.fov }, vis = ripple.visible; ripple.visible = false;
  const shot = (eye, at, k, fov = 50) => { setDusk(k, [at[0], at[2]], true); V.eye.set(...eye); V.at.set(...at); V.fov = fov; R.tick(60, 0.016); return snapNow(); };
  quietOwl.visible = true; quietOwl.post.visible = true; PICS.quiet = shot([-23.2, 2.3, 7.6], [-14.5, 0.7, 20], 0.55); quietOwl.visible = false; quietOwl.post.visible = false;
  PICS.holt = shot([-10.4, 1.5, -6.4], [-14.6, 0.7, -9.3], 0.3);
  PICS.riffle = shot([2.4, 2.2, -35.4], [4.6, -0.4, -42], 0.8);
  ripple.visible = vis; V.eye.copy(keep.eye); V.at.copy(keep.at); V.fov = keep.fov;
}

// ---- postcards ----------------------------------------------------------------------------------------------------------------------------------
function postcardEl(c, cls = '') { const f = document.createElement('figure'); f.className = `pc ${cls}`; f.setAttribute('aria-label', c.words);
  f.innerHTML = `<div class="pics">${c.pics.map((p) => `<img src="${p}" alt="" draggable="false">`).join('')}</div><figcaption>${esc(c.words)}</figcaption>`;
  f.addEventListener('pointerenter', () => voice('chink')); return f; }
function makeCard(id, words, pics, at) { const c = { id, words, pics, at, journey: journeys.length }; cards.push(c); J.cards.push(c); beep(720, 0.06); voice('pin'); return c; }
// the postcards of this journey stand in the tray; those of earlier journeys in a row at the top of the band
function showJourneyCards() { tray(J.cards.map((c) => postcardEl(c))); }
function showOlder() { const old = cards.filter((c) => c.journey < journeys.length); if (!old.length) { older.replaceChildren(); return; }
  const lab = document.createElement('span'); lab.className = 'olab'; lab.textContent = WORDS.older; older.replaceChildren(lab, ...old.map((c) => postcardEl(c, 'mini'))); }

// =====================================================================================================================================================
// The level, step by step
// =====================================================================================================================================================
// 1. At the Otter Holt, 20:40
async function atHolt(direct) {
  step = 'holt'; ready = false; clearTargets(); J = newJourney(); journeys.push(J); showOlder(); tray([]); setActs([]);
  stopAt(STOPS.holt); setDusk(0, [STOPS.holt.look[0], STOPS.holt.look[2]], true); stopped = true; hideRanger(); nudged = 0; routeClear();
  ambience('dusk', 'otterHolt', { weed: true });
  trk.guess = 'pool'; trk.signal = true; trk.dot = [-13.4, -9.2]; drawGuess(); trk.el.hidden = false; setTrkSay(null);
  // Ripple slides out of the dark doorway in the roots, shakes, chirps, and swims off downstream; the light of her tag shows on her back
  const door = [-14.0, -9.2]; ripple.visible = true; ripple.body.scale.setScalar(1.5); ripple.swim(true); ripple.position.set(door[0], 0, door[1]); ripple.rotation.y = 1.1; rippleSwim = false;
  if (G > 1) says([WORDS.twice]); else says([]);
  await wait(T(0.6));
  await ripple.goTo(-12.3, -8.7, 0.9 * G); rippleSwim = true;
  await shake(); trk.dot = [-12.3, -8.7];
  setTrkSay(WORDS.trkPool, 5);
  await tw(T(1.6), (k) => { const e = ease(k); ripple.position.set(-12.3 + (WAITAT[0] - 0.6 + 12.3) * e, 0, -8.7 + (WAITAT[1] + 8.7) * e); ripple.rotation.y = 0.7; trk.dot = [ripple.position.x, ripple.position.z]; });
  // she waits ahead, circling slowly, while the child reads
  rippleWait = true;
  const meH = stage.run;
  if (G === 1 && !toldOnce) { toldOnce = true; await tellRole(); if (meH !== stage.run) return; }
  says(WORDS.holt); await settle();
  const vr = vrect(), at = [vr.width * 0.47, vr.height * 0.74];
  arrowPlate('paddle', WORDS.paddle, at, 'up', 'right', () => goFork(), false, { ways: [holtWay()], going: WORDS.going.fromHolt }); WHERE.paddle = () => [0, 0, 0];
  step = 'holt'; ready = true; if (counts.firstAction == null) counts.firstAction = Math.round(performance.now() / 100) / 10;
}
let rippleWait = false, waitA = -Math.PI / 2; const WAITAT = [-9.8, -10.2];
// (backlog plan 5.1) the child's role, said and shown before the first paddle: three pages, the last of which the child tries (one live arrow moves the
// canoe one boat's length and stops). The pages show on the first journey of each visit; "Skip the instructions" shows once they were read before.
let toldOnce = false, nudged = 0;
const holtWay = () => nudged ? [[canoe.position.x, canoe.position.z], ...WAYS.holtFork.slice(2)] : WAYS.holtFork;
const NUDGE = (() => { const c = curveOf(WAYS.holtFork); return c.getPointAt(1.7 / c.getLength()); })();
async function nudge(back) { const a = [canoe.position.x, canoe.position.z], b = back ? STOPS.holt.pos : [NUDGE.x, NUDGE.z]; voice('paddle'); stopped = false;
  await tw(T(1.1), (k) => { const e = ease(k); placeCanoe(a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e, canoe.rotation.y); V.eye.copy(eyeOf()); }); stopped = true; }
function paddleSpot() { const p = paddle.localToWorld(new THREE.Vector3(0, 0.45, 0)), [x, y] = project(p.x, p.y, p.z, canvas.getBoundingClientRect()); return { x, y, r: 62 }; }
async function tellRole() { let tryPlate = null;
  const showTry = () => { if (tryPlate || nudged) return; const vr = vrect(), at = [vr.width * 0.47, vr.height * 0.74], pl = arrowPlate('try', WORDS.paddle, at, 'up', 'right', async () => {
      if (nudged || step !== 'told') return; nudged = 1; tryPlate = null; clearTargets(); await nudge(false); }, false, null);
    pl.b.dataset.instructTry = ''; pl.l.dataset.instructTry = ''; tryPlate = pl; };
  const hideTry = () => { if (tryPlate) { tryPlate.b.remove(); tryPlate.l.remove(); tryPlate = null; } };
  step = 'told'; ready = true;
  await pages([
    { say: [WORDS.told[0]], show: () => { paddle.visible = true; paddle.weed.visible = false; paddle.position.set(-0.65, 0.55, 2.1); paddle.rotation.set(-0.15, 0.4, 0.2); point(paddleSpot); },
      hide: () => { point(null); paddle.visible = false; paddle.weed.visible = true; } },
    { say: [WORDS.told[1]], show: () => point(trk.el), hide: () => point(null) },
    { say: [WORDS.told[2]], show: showTry, hide: hideTry,
      tryIt: { ready: () => nudged === 1, showMe: async () => { const t = tryPlate; if (!t) return; await ghost([{ at: t.b, press: true, then: () => { t.b.classList.add('gone-soft'); t.l.classList.add('gone-soft'); } }]);
        await nudge(false); await wait(0.5); await nudge(true); t.b.classList.remove('gone-soft'); t.l.classList.remove('gone-soft'); } } },
  ], { say: says, tray: setActs, button: btn, seen: 'wildlife.ripple.told' });
  hideTry(); point(null); ready = false; step = 'holt'; }
extra.push((t, dt) => { if (!rippleWait) return; waitA += dt * 0.45; ripple.position.set(WAITAT[0] + Math.sin(waitA) * 0.6, 0, WAITAT[1] + Math.cos(waitA) * 0.35); ripple.rotation.y = waitA + Math.PI / 2; trk.dot = [ripple.position.x, ripple.position.z]; });
const shake = async () => { voice('otter'); await tw(T(0.8), (k) => { ripple.body.rotation.z = Math.sin(k * Math.PI * 6) * 0.35 * (1 - k); }); ripple.body.rotation.z = 0; };

// Ripple swims ahead of the canoe during a glide, at about the given distance along the way; porpoise makes her rise and dip
const swimAhead = (lead, o = {}) => (u, curve, k) => { rippleWait = false; const L = curve.getLength(), q = Math.min(1, u + lead / L), p = curve.getPointAt(q), tg = curve.getTangentAt(q), side = Math.sin(k * 7) * 0.4;
  ripple.position.set(p.x + tg.z * side, o.porpoise ? Math.max(-0.35, Math.sin(k * 26) * 0.22) : 0, p.z - tg.x * side); ripple.rotation.y = Math.atan2(tg.x, tg.z); rippleSwim = true;
  ripple.body.rotation.x = o.porpoise ? Math.cos(k * 26) * 0.35 : 0; if (o.porpoise && Math.sin(k * 26) < -0.95) R.ring(ripple.position.x, ripple.position.z, 0.6);
  if (o.vanish && k > o.vanish) ripple.visible = false; trk.dot = [ripple.position.x, ripple.position.z]; };

async function goFork() { if (step !== 'holt' || !ready) return; ready = false; counts.moveOn++; beep(600, 0.08); clearTargets(); says([]); step = 'toFork'; waited(7);
  // the Tracker's dot runs on ahead with her; near the Fork she turns away upstream along the far bank, out of sight
  const ok = await glide(holtWay(), 7, STOPS.fork, { dusk: 0.25, ripple: swimAhead(6.5, { vanish: 0.72 }) }); if (!ok) return;
  ripple.visible = false; rippleSwim = false; await atFork(); }

// 2. Stop 1, the Fork, 20:50
const FORKSTATE = { looked: new Set() };
async function atFork() {
  step = 'fork'; ready = false; clearTargets(); FORKSTATE.looked = new Set(); stopAt(STOPS.fork); setDusk(0.25, [STOPS.fork.look[0], STOPS.fork.look[2]], true);
  ambience('dusk', 'fork', { weed: true }); forkV.visible = true; fvT = 0;
  trk.signal = true; trk.dot = [2.4, 1.0]; trk.guess = 'pool'; drawGuess(); setTrkSay(WORDS.trkPool, 5);
  // the dot has turned and moves upstream, while the violet dots still run on into the pool
  forkDot = true;
  PICS.forkPool = snapNow();
  says(WORDS.fork); await settle();
  const vr = vrect(), tr = trk.el.getBoundingClientRect();
  const rAt = clampTo(toView([6.8, 0.2, -1.3])), pAt = clampTo(toView([4.0, 0.1, 12.0]));
  // the ring round the water ahead keeps clear of the Tracker's speech bubble, whose place depends on the width of the window
  const bub = document.getElementById('trkSay'); if (bub && !bub.hidden) { const br = bub.getBoundingClientRect(); pAt[0] = Math.min(pAt[0], br.left - vr.left - 66); }
  ring('lookRipples', WORDS.nmRipples, rAt, 120, 'above', (b) => look('ripples', b));
  ring('lookPool', WORDS.nmPool, pAt, 100, 'above', (b) => look('pool', b));
  ring('lookTracker', WORDS.nmTracker, [tr.left - vr.left + tr.width / 2, tr.top - vr.top + tr.height / 2], [tr.width + 22, tr.height + 22], 'left', (b) => look('tracker', b));
  ready = true;
}
let forkDot = false;
extra.push((t, dt) => { if (!forkDot || !trk.dot) return; const x = trk.dot[0] + (4.0 - trk.dot[0]) * dt * 0.05, z = Math.max(-16, trk.dot[1] - dt * 0.7); trk.dot = [x, z]; });
function look(what, b) { if (!['fork', 'forkChoose'].includes(step) || !ready) return; if (FORKSTATE.looked.has(what)) return; FORKSTATE.looked.add(what); J.looked.push(what); counts.decisions++;
  b.classList.add('done'); beep(560 + FORKSTATE.looked.size * 60, 0.07);
  if (what === 'ripples') { fvGlint = 1.6; voice('plink'); says([WORDS.lookRipples, WORDS.choose]); discFound(DISCOVERIES, 'ripple.signs', { at: b }); }
  if (what === 'tracker') { trk.el.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.06)' }, { transform: 'scale(1)' }], { duration: 700, iterations: 2 }); trk.el.querySelectorAll('.gd').forEach((d, i) => d.animate([{ opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }], { duration: 500, delay: i * 25 })); says([WORDS.lookTracker, WORDS.choose]); }
  if (what === 'pool') { voice('rustle'); says([WORDS.lookPool, WORDS.choose]); }
  if (step === 'fork') { step = 'forkChoose'; setTimeout(showForkChoice, 500 / SPEED); } }
function showForkChoice() { if (step !== 'forkChoose') return; const vr = vrect();
  arrowPlate('goGuess', WORDS.goGuess, clampTo([vr.width * 0.44, vr.height * 0.7]), 'up', 'below', () => chooseFork('guess'), false, { ways: [WAYS.forkPool], name: WORDS.places.pool, going: WORDS.going.pool });
  arrowPlate('goRipples', WORDS.goRipples, clampTo([vr.width * 0.2, vr.height * 0.66], 60), 'left', 'below', () => chooseFork('ripples'), false, { ways: [WAYS.forkRipples], name: WORDS.nmRipples, going: WORDS.going.ripples }); }
async function chooseFork(way) { if (step !== 'forkChoose' || !ready) return; ready = false; counts.decisions++; J.fork = way; beep(way === 'guess' ? 500 : 640, 0.1); clearTargets(); says([]); forkDot = false;
  // (backlog plan 2) the discoveries of this level: both the Tracker and the signs looked at before choosing; the signs followed after looking at them
  const mid = () => { const r = vrect(); return [r.left + r.width / 2, r.top + r.height * 0.6]; };
  if (J.looked.includes('tracker') && J.looked.includes('ripples')) discFound(DISCOVERIES, 'ripple.compare', { at: mid() });
  if (way === 'ripples' && J.looked.includes('ripples')) discFound(DISCOVERIES, 'ripple.revise', { at: mid() });
  if (way === 'ripples') { step = 'toRipples'; waited(3.5); const ok = await glide(WAYS.forkRipples, 3.5, STOPS.ripples, { dusk: 0.3 }); if (!ok) return; await atRipples(); return; }
  if (way === 'guess') { step = 'toPool'; J.wentInPool = true; waited(7); setTrkSay(null);
    const ok = await glide(WAYS.forkPool, 7, STOPS.pool, { dusk: 0.375, each: () => { forkV.visible = false; } }); if (!ok) return; await atPool(); }
  else { step = 'toBridge'; forkV.visible = false; waited(8); await toBridge(WAYS.forkBridge, 8); } }

// (backlog plan 5.3) after following the ripples: the canoe stops on the way upstream, a postcard of the ripples is made, and the arrival sentence is held
async function atRipples() { step = 'ripples'; ready = false; clearTargets(); stopAt(STOPS.ripples); setDusk(0.3, [STOPS.ripples.look[0], STOPS.ripples.look[2]], true); stopped = true; forkV.visible = true; fvGlint = 1.2;
  ambience('dusk', 'fork', { weed: true }); trk.signal = true; trk.dot = [3.0, -6.0]; trk.guess = 'pool'; drawGuess(); setTrkSay(null); const me = stage.run;
  await wait(T(0.6)); if (me !== stage.run) return;
  makeCard('ripples', WORDS.pcRipples, [snapNow()], [6.8, 2.4, -2.0]); showJourneyCards();
  await hold([WORDS.arrive.ripples], HOLD); if (me !== stage.run) return;
  await settle(); const vr = vrect();
  arrowPlate('onRipples', WORDS.goRipples, clampTo([vr.width * 0.36, vr.height * 0.7]), 'up', 'below', () => goOnRipples(), false, { ways: [WAYS.ripplesBridge], name: WORDS.places.bridge, going: WORDS.going.bridge });
  ready = true; }
async function goOnRipples() { if (step !== 'ripples' || !ready) return; ready = false; counts.moveOn++; beep(600, 0.08); clearTargets(); says([]); forkV.visible = false; waited(6); await toBridge(WAYS.ripplesBridge, 6); }
// the band's "Next" for a sentence held after an arrival (shared instruction module: no sentence the child needs is replaced by a timer)
const HOLD = { say: says, tray: setActs, button: btn, next: WORDS.nextW };

// the edge of Kingfisher Pool: nothing rings, nothing calls; the paddle comes up trailing green weed
async function atPool() {
  step = 'pool'; ready = false; clearTargets(); stopAt(STOPS.pool); setDusk(0.375, [STOPS.pool.look[0], STOPS.pool.look[2]], true); stopped = true; ambience('dusk', 'kingfisherPool', { weed: true }); trk.dot = [4.6, -18]; trk.guess = 'pool'; drawGuess();
  paddle.visible = true; const me = stage.run;
  await tw(T(1.4), (k) => { const e = ease(k); paddle.position.set(-0.75 + 0.1 * e, -1.6 + 2.15 * e, 2.1); paddle.rotation.set(-0.35 + 0.2 * e, 0.4, 0.35 - 0.15 * e); });
  if (me !== stage.run) return; voice('glug'); R.ring(canoe.position.x - 0.9, canoe.position.z + 2.0, 0.7);
  await wait(T(0.4));
  const c = makeCard('pool', WORDS.pcPool, [snapNow()], [-4.6, 2.2, 10.4]); PICS.paddle = c.pics[0]; showJourneyCards();
  // (backlog plan 5.3) the arrival ends with what the child followed, held with "Next"; the present sentence about the weed stays before it
  await hold([...WORDS.pool, WORDS.arrive.pool], HOLD); if (me !== stage.run) return;
  await settle(); const vr = vrect();
  arrowPlate('turn', WORDS.turn, clampTo([vr.width * 0.36, vr.height * 0.76]), 'back', 'right', () => turnFromPool(), false, { ways: [WAYS.poolFork, WAYS.forkBridge], name: WORDS.places.bridge, going: WORDS.going.bridge }); ready = true;
}
async function turnFromPool() { if (step !== 'pool' || !ready) return; ready = false; counts.moveOn++; beep(600, 0.08); clearTargets(); says([]); step = 'toBridge';
  paddle.visible = false; waited(4); const g0 = G; G = G * 2;   // back at twice the speed, and on upstream
  const ok = await glide(WAYS.poolFork, 4, { pos: WAYS.poolFork[WAYS.poolFork.length - 1], look: [-6, 0.5, -10] }, { dusk: 0.42 }); G = g0; if (!ok) return; waited(8); await toBridge(WAYS.forkBridge, 8); }
async function toBridge(ways, sec) { step = 'toBridge';
  // Ripple porpoises ahead of the canoe upstream, and goes under the arch before the canoe stops
  ripple.visible = true; const ok = await glide(ways, sec, STOPS.bridge, { dusk: 0.625, ripple: swimAhead(7, { porpoise: true, vanish: 0.8 }), each: (k) => { if (k > 0.75) { ripple.visible = false; } } });
  if (!ok) return; ripple.visible = false; rippleSwim = false; ripple.position.set(1.8, 0, -31); await atBridge(); }

// 3. Stop 2, the Footbridge, 21:05
async function atBridge() {
  step = 'bridge'; ready = false; clearTargets(); glintsOn(true); stopAt(STOPS.bridge); setDusk(0.625, [STOPS.bridge.look[0], STOPS.bridge.look[2]], true); ambience('dusk', 'footbridge', { weed: true });
  for (const p of prints) p.visible = false; J.prints = 0;
  trk.signal = false; trk.guess = null; drawGuess(); setTrkSay(null); says(WORDS.bridge);
  const me = stage.run; await wait(T(2)); if (me !== stage.run) return;
  trk.guess = 'holt'; drawGuess(); setTrkSay(WORDS.trkHolt, 3); beep(380, 0.08);
  await settle(); const vr = vrect();
  arrowPlate('wait', WORDS.wait, clampTo([vr.width * 0.24, vr.height * 0.7]), 'ear', 'below', () => chooseBridge('wait'), true);
  arrowPlate('signs', WORDS.signs, clampTo([vr.width * 0.45, vr.height * 0.7]), 'paw', 'below', () => chooseBridge('signs'), true);
  arrowPlate('back', WORDS.back, clampTo([vr.width * 0.66, vr.height * 0.7]), 'back', 'below', () => chooseBridge('holt'), false, { ways: [WAYS.bridgeHolt], name: WORDS.places.holt, going: WORDS.going.holt });
  step = 'bridge'; ready = true;
}
async function chooseBridge(what) { if (step !== 'bridge' || !ready) return; ready = false; counts.decisions++; J.footbridge = what; beep(560, 0.1); clearTargets(); const me = stage.run;
  if (J.wentInPool && (what === 'wait' || what === 'signs')) { const r = vrect(); discFound(DISCOVERIES, 'ripple.revise', { at: [r.left + r.width / 2, r.top + r.height * 0.6] }); }
  if (what === 'wait') { step = 'bridgeWait'; says([]); waited(6); ambience('dusk', 'footbridge', { weed: true });
    await tw(T(6), (k) => { const p = new THREE.Vector3(...STOPS.bridge.pos.map((v, i) => v)); canoe.position.z = STOPS.bridge.pos[1] - k * 0.6; V.eye.copy(eyeOf()); });
    if (me !== stage.run) return; voice('otter'); for (let i = 0; i < 3; i++) setTimeout(() => R.ring(1.2 + (i - 1) * 0.6, -27.6 - i * 0.4, 1.1 + i * 0.3), i * 380 / SPEED);
    await wait(T(0.8)); trk.signal = true; trk.dot = [2.0, -34]; trk.guess = null; drawGuess(); setTrkSay(null); beep(700, 0.08);
    says([]); makeCard('wait', WORDS.pcWait, [snapNow()], [1.2, 3.6, -25.4]); showJourneyCards(); await hold([WORDS.arrive.wait], HOLD); if (me !== stage.run) return; await afterBridge(); }
  if (what === 'signs') { step = 'toLedge'; says([]); waited(2.5);
    // the canoe drifts close to the ledge, so that each print can be seen and clicked
    const ok = await glide(WAYS.bridgeLedge, 2.5, STOPS.ledge, { dusk: 0.64 }); if (!ok) return;
    step = 'bridgeSigns'; says([WORDS.clickPrints]); await settle();
    STEP.forEach(([x, y], i) => { const at = clampTo(toView([x, y + 0.05, BR.z + 1.7]), 40); ring(`print${i}`, `${i + 1}`, at, 70, i % 2 ? 'below' : 'above', (b, l) => clickPrint(i, b, l)); });
    targets.querySelectorAll('.tlabel.look').forEach((l) => l.remove()); ready = true; }
  if (what === 'holt') { step = 'toHolt'; says([]); setTrkSay(null); waited(5);
    const ok = await glide(WAYS.bridgeHolt, 5, STOPS.holtBack, { dusk: 0.66 }); if (!ok) return;
    step = 'holtBack'; ambience('dusk', 'otterHolt', { weed: true }); await wait(T(0.6)); trk.signal = true; trk.dot = [2.2, -34]; trk.guess = null; drawGuess(); beep(700, 0.08);
    makeCard('holt', WORDS.pcHolt, [snapNow()], [-12.6, 2.4, -9.6]); showJourneyCards();
    await hold([...WORDS.holtEmpty, WORDS.arrive.holt], HOLD); if (me !== stage.run) return;
    await settle(); const vr = vrect(); arrowPlate('turn', WORDS.turn, clampTo([vr.width * 0.5, vr.height * 0.74]), 'back', 'right', () => backFromHolt(), false, { ways: [WAYS.holtBridge], name: WORDS.places.bridge, going: WORDS.going.bridge }); ready = true; } }
async function clickPrint(i, b, l) { if (step !== 'bridgeSigns' || !ready || prints[i].visible) return; b.classList.add('done'); prints[i].visible = true; J.prints++; voice('step'); beep(500 + J.prints * 70, 0.06);
  if (J.prints === STEP.length) { ready = false; const me = stage.run; discFound(DISCOVERIES, 'ripple.signs', { at: b }); await wait(T(0.6)); clearTargets(); makeCard('signs', WORDS.pcSigns, [snapNow()], [-2.4, 3.0, BR.z + 1.7]); showJourneyCards();
    await hold([WORDS.arrive.signs], HOLD); if (me !== stage.run) return; await afterBridge(); } }
async function backFromHolt() { if (step !== 'holtBack' || !ready) return; ready = false; counts.moveOn++; clearTargets(); says([]); const g0 = G; G = G * 2; waited(2.5);
  const ok = await glide(WAYS.holtBridge, 5, STOPS.bridge, { dusk: 0.68 }); G = g0; if (!ok) return; step = 'afterBridge'; await afterBridge(); }
// after any of the three: a yellow plate on the water under the arch takes the canoe on
async function afterBridge() { step = 'afterBridge'; ready = false; await settle(); const vr = vrect(); says([WORDS.archSay]);
  // the plate sits on the water towards the arch, kept clear of the Tracker in the bottom right
  const at = clampTo(toView([1.0, 0.05, -26.2])); arrowPlate('arch', WORDS.arch, [Math.min(at[0], vr.width * 0.64), Math.min(Math.max(at[1], vr.height * 0.6), vr.height * 0.7)], 'up', 'below', () => goRiffle(), false, { ways: [archWay()], name: WORDS.places.riffle, going: WORDS.going.arch }); ready = true; }
function archWay() { const from = [canoe.position.x, canoe.position.z]; return Math.hypot(from[0] - 4.5, from[1] + 18) > 1 ? [from, [1.0, -24.6], ...WAYS.bridgeRiffle.slice(3)] : WAYS.bridgeRiffle; }
async function goRiffle() { if (step !== 'afterBridge' || !ready) return; ready = false; counts.moveOn++; beep(600, 0.08); clearTargets(); glintsOn(false); says([]); step = 'toRiffle'; waited(8);
  ripple.visible = true; trk.signal = true;
  const way = archWay();
  const ok = await glide(way, 8, STOPS.riffle, { dusk: 1, ripple: swimAhead(6, { porpoise: true }) }); if (!ok) return; await atRiffle(); }

// 4. Stop 3, the Upper Riffle, 21:20: the moment of wonder
let riffleLife = false;
async function atRiffle() {
  step = 'riffle'; ready = false; clearTargets(); stopAt(STOPS.riffle); setDusk(1, [STOPS.riffle.look[0], STOPS.riffle.look[2]], true); ambience('dusk', 'upperRiffle', { weed: true });
  trk.signal = true; trk.guess = null; drawGuess(); trk.dot = [3.6, -36]; setTrkSay(null); riffleLife = true;
  // Ripple dives two units from the bow and comes up with a fish, very close, eats it on a stone, and looks straight at the child
  const me = stage.run; ripple.visible = true; rippleSwim = true; ripple.body.scale.setScalar(1.6); ripple.position.set(3.5, 0, -35.6); ripple.rotation.y = -2.6; ripple.body.rotation.x = 0;
  await wait(T(0.8)); if (me !== stage.run) return; R.ring(3.5, -35.6, 1.2); const fish = await ripple.catchFish(); if (me !== stage.run) return;
  rippleSwim = false; onStone(); R.ring(STONE[0], STONE[1] - 0.4, 1.0); voice('otter');
  const eye = eyeOf(); ripple.look(eye.x, eye.z);
  tw(T(2.6), (k) => { if (fish) fish.scale.setScalar(Math.max(0.01, 1 - k)); }).then(() => { if (fish) fish.visible = false; ripple.look(eye.x, eye.z); });
  await wait(T(1.2)); if (me !== stage.run) return;
  makeCard('riffle', WORDS.pcRiffle, [snapNow()], [STONE[0], 2.4, STONE[1]]); showJourneyCards();
  await hold([WORDS.arrive.riffle], HOLD); if (me !== stage.run) return;
  await rangerSide(WORDS.ranger1); if (me !== stage.run) return;
  await findStep(); if (me !== stage.run) return;
  await compareStep();
}
// trout flick everywhere at the riffle; rises and splashes
const flickers = Array.from({ length: 4 }, () => { const f = trout(R.group, [0, -2, 0], { scale: 2.2 }); f.visible = false; return f; });
let flickT = 0;
extra.push((t, dt) => { if (!riffleLife) return; flickT -= dt; if (flickT < 0) { flickT = 0.7 + Math.random() * 1.3; const f = flickers.find((q) => !q.jumping); if (f) { const x = 1.5 + Math.random() * 5, z = -37.5 - Math.random() * 8; f.jumping = 0; f.home = [x, z, Math.random() * 6.28]; f.visible = true; voice('rise'); R.ring(x, z, 0.8); } }
  for (const f of flickers) { if (f.jumping == null) continue; f.jumping += dt * 1.6; const k = f.jumping; if (k >= 1) { f.visible = false; f.jumping = null; R.ring(f.home[0] + 0.4, f.home[1], 0.6); continue; }
    f.position.set(f.home[0] + k * 0.8 * Math.cos(f.home[2]), Math.sin(k * Math.PI) * 0.7 - 0.05, f.home[1] + k * 0.8 * Math.sin(f.home[2])); f.rotation.set(Math.cos(k * Math.PI) * 0.9, -f.home[2] + Math.PI / 2, 0); } });
// (the review's recommendation) three trout that are always there: they swim at the top of the water on both sides of the stone, and each in turn leaps
const NEAR_FISH = [[1.9, -35.3], [0.5, -37.3], [4.75, -35.2]].map(([x, z], i) => { const f = trout(R.group, [x, -2, z], { scale: 1.7 }); f.visible = false; return { f, x, z, i, n: -1 }; });
extra.push((t) => { for (const q of NEAR_FISH) { q.f.visible = riffleLife; if (!riffleLife) continue; const a = t * 0.55 + q.i * 2.1, c = (t + q.i * 1.3) / 3.9, k = (c % 1) * 3.9 / 0.9, up = k < 1 ? Math.sin(k * Math.PI) * 0.42 : 0, n = Math.floor(c);
  q.f.position.set(q.x + Math.cos(a) * 0.3, 0.02 + up, q.z + Math.sin(a) * 0.18); q.f.rotation.set(k < 1 ? -Math.cos(k * Math.PI) * 0.7 : 0, Math.atan2(-Math.sin(a) * 0.3, Math.cos(a) * 0.18), 0); if (n !== q.n) { if (q.n >= 0) R.ring(q.f.position.x, q.f.position.z, 0.6); q.n = n; } } });
const riseAt = (x, z) => { const f = flickers.find((q) => q.jumping == null) || flickers[0]; f.jumping = 0; f.home = [x - 0.4, z, 0]; f.visible = true; voice('rise'); R.ring(x, z, 1.0); };

// While the ranger whispers, the camera cuts to a short view from beside the canoe: she sits in the stern, turns to the child and speaks, with
// Ripple on her stone beyond. Then the camera cuts back to the bow. Her words stand on a sign by her head.
let rangerFollow = false;
async function rangerSide(words) { const me = stage.run, id = ++leanN;
  ranger.visible = true; ranger.scale.setScalar(0.78); ranger.rotation.set(0, 0, 0); ranger.position.set(0, 0.02, -1.05); ranger.sit(true, 0.32); ranger.face('smile');
  const c = canoe.position, h = canoe.rotation.y, f = [Math.sin(h), Math.cos(h)], rt = [-Math.cos(h), Math.sin(h)];
  V.free = true; stopped = false; rangerLamp.intensity = 5;
  // from the water ahead and to the right of the canoe, looking back at her face in the lantern light
  V.eye.set(c.x + rt[0] * 2.6 + f[0] * 1.8, 1.3, c.z + rt[1] * 2.6 + f[1] * 1.8); V.at.set(c.x - f[0] * 0.7, 0.75, c.z - f[1] * 0.7); V.fov = 50;
  await wait(T(0.4)); if (me !== stage.run || id !== leanN) return;
  ranger.look(V.eye.x, V.eye.z);
  rangerFollow = true; sayRanger.el.innerHTML = `<span class="who">${esc(WORDS.ranger)}</span>${esc(words)}`; speakable(sayRanger.el); sayRanger.hide = false; voice('step');
  ranger.point(STONE[0], 0.6, STONE[1]);
  // (backlog plan 5.3) her words stay until the child's next press, instead of leaving after 4.2 seconds
  await hold([], { say: () => {}, tray: setActs, button: btn, next: WORDS.nextW }); if (me !== stage.run || id !== leanN) return;
  // back to the bow; the words stay on their sign beside the stone
  rangerFollow = false; ranger.visible = false; rangerLamp.intensity = 0; V.free = false; stopAt(STOPS.riffle); stopped = true; }
// a warm light from the canoe's lantern on the ranger's face in the side view, and a cool light over the shallows where Old Grey and Flash are
const rangerLamp = new THREE.PointLight('#ffc98a', 0, 3.2, 1.5); rangerLamp.position.set(0.4, 1.3, -0.3); canoe.add(rangerLamp);
const shallowsLight = new THREE.PointLight('#bcd2ff', 0, 7, 1.4); shallowsLight.position.set(6.6, 3.2, -37.0); R.group.add(shallowsLight);
extra.push(() => { shallowsLight.intensity = riffleLife ? 7 : 0; });

// One more thing to find at the riffle: who else has come here tonight. Three rings: Flash on her branch, Old Grey in the shallows and a trout
// that rises by the stone. Each one answers when it is found. Finding them is looking, not a choice: it does not count as a decision.
const FIND = { flash: () => [R.animals.flash.position.x, R.animals.flash.position.y + 0.3, R.animals.flash.position.z], grey: () => [R.animals.oldGrey.position.x, 1.7, R.animals.oldGrey.position.z], trout: () => [1.3, 0.2, -36.6] };
let foundOnce = false;
async function findStep() { if (foundOnce) return; step = 'find'; ready = false; sayRanger.hide = true; says(WORDS.findAsk); await settle();
  const found = new Set(), sizes = { flash: 84, grey: 110, trout: 96 }, sides = { flash: 'above', grey: 'below', trout: 'above' };
  const done = new Promise((resolve) => { for (const k of Object.keys(FIND)) ring(`find-${k}`, WORDS.findName[k], clampTo(toView(FIND[k]())), sizes[k], sides[k], (b) => {
    if (step !== 'find' || !ready || found.has(k)) return; found.add(k); b.classList.add('done'); beep(600 + found.size * 70, 0.07);
    if (k === 'flash' && R.animals.flash.act) R.animals.flash.act(); if (k === 'grey' && R.animals.oldGrey.act) R.animals.oldGrey.act(); if (k === 'trout') riseAt(1.3, -36.6);
    says([WORDS.findSay[k]]); if (found.size === 3) { ready = false; resolve(k); } }); });
  // a trout keeps rising at the same place, so that the child can see where to look
  const keep = setInterval(() => { if (step === 'find' && !found.has('trout')) riseAt(1.3, -36.6); }, 2600 / SPEED);
  ready = true; const last = await done; clearInterval(keep);
  // (backlog plan 12.3) the last thing found stays in words until the child presses "Next" (it was replaced after 1.6 seconds)
  await hold([WORDS.findSay[last]], HOLD); clearTargets(); foundOnce = true; }

// 5. What changed for Ripple? Four yellow plates in the band; each makes a postcard
const NEED_ICON = { food: '<svg viewBox="0 0 58 50"><path d="M6 25 C16 12 34 12 44 25 C34 38 16 38 6 25 Z"/><path d="M44 25 L54 16 V34 Z"/><circle cx="16" cy="23" r="2"/></svg>',
  quiet: '<svg viewBox="0 0 58 50"><path d="M10 20 H20 L32 10 V40 L20 30 H10 Z"/><path d="M40 18 L52 32 M52 18 L40 32"/></svg>',
  holt: '<svg viewBox="0 0 58 50"><path d="M6 44 H52"/><path d="M14 44 C14 24 20 14 29 14 C38 14 44 24 44 44"/><path d="M24 44 C24 34 26 30 29 30 C32 30 34 34 34 44"/><path d="M29 14 V4 M22 8 L29 14 L36 8"/></svg>',
  water: '<svg viewBox="0 0 58 50"><path d="M29 4 C29 4 14 22 14 32 C14 40 21 46 29 46 C37 46 44 40 44 32 C44 22 29 4 29 4 Z"/><path d="M22 32 C22 37 25 40 29 40"/></svg>' };
async function compareStep() {
  step = 'compare'; ready = false; tray([]);
  if (compared.length === NEEDS.length) { await askStep(); return; }
  says(WORDS.compare); await settle();
  const wrap = document.createElement('div'); wrap.className = 'cmps'; tray([wrap]);
  const slot = {}; for (const n of NEEDS) { const done = compared.includes(n); if (done) { wrap.append(slot[n] = postcardEl(needCard(n))); continue; }
    const b = document.createElement('button'); b.className = 'cmp'; b.innerHTML = `${NEED_ICON[n]}<span>${esc(WORDS.need[n])}</span>`; b.setAttribute('aria-label', WORDS.need[n]);
    b.onclick = () => { if (step !== 'compare' || !ready || compared.includes(n)) return; compared.push(n); counts.decisions++; const c = needCard(n); cards.push(c); J.cards.push(c); voice('pin'); beep(620 + compared.length * 50, 0.06);
      const pc = postcardEl(c); b.replaceWith(pc); slot[n] = pc; if (compared.length === NEEDS.length) { ready = false; setTimeout(() => askStep(), 900 / SPEED); } };
    wrap.append(slot[n] = b); }
  ready = true;
}
function needCard(n) { const pics = n === 'food' ? [PICS.under, PICS.pool] : n === 'quiet' ? [PICS.quiet] : n === 'holt' ? [PICS.holt] : [PICS.riffle, J.wentInPool || PICS.paddle ? PICS.paddle : PICS.forkPool];
  return { id: n, words: WORDS.card[n], pics, at: [6.2, 2.4, -37.5], journey: journeys.length - (journeys.length ? 1 : 0), need: n }; }
async function askStep() { step = 'ask'; ready = false; says(WORDS.ask); await settle();
  const wrap = document.createElement('div'); wrap.className = 'cmps';
  for (const n of NEEDS) { const b = document.createElement('button'); b.className = 'pcask'; b.setAttribute('aria-label', `${WORDS.need[n]}: ${WORDS.card[n]}`); b.append(postcardEl(needCard(n)));
    b.onclick = () => chooseAnswer(n, b); wrap.append(b); }
  tray([wrap]); ready = true; }
// (backlog plan 5.3, item 4) each answer gets its own reply from the record, with the card it rests on beside it; "Choose again" goes back to the four
// postcards, and the result comes only on the press of "Next"
async function chooseAnswer(n, b) { if (step !== 'ask' || !ready) return; ready = false; answer = n; counts.decisions++; beep(660, 0.1); voice('pin');
  const card = postcardEl(needCard(n)); card.classList.add('chosen'); tray([card]); says([WORDS.reply[n]]); step = 'answered';
  setActs([btn(WORDS.chooseAgain, '', () => { if (step !== 'answered') return; setActs([]); answer = null; askStep(); }), btn(WORDS.nextW, 'sun', () => { if (step !== 'answered') return; setActs([]); resultStep(); })]); ready = true; }

// 6. The result: the camera rises once, and two lines glow on the water all the way down
const lines = new THREE.Group(); R.group.add(lines);
const TRUE_WAY = [[-12.6, -8.4], [-9.6, -4.2], [-7.4, -0.8], [-3.0, -1.2], [1.6, -4.0], [4.0, -10.0], [3.4, -16.0], [1.4, -21.5], [1.2, -27.3], [1.8, -31.0], [3.4, -35.6]];
// the lines are drawn over the trees (no depth test), so that the whole way can be seen from above
const lineMat = (colour, k) => new THREE.MeshBasicMaterial({ color: new THREE.Color(colour).multiplyScalar(k), toneMapped: false, depthTest: false, depthWrite: false, transparent: true });
function ribbon(pts, width, colour, y, glowK, order = 20) { const c = curveOf(pts), L = c.getLength(), n = Math.max(2, Math.round(L / 0.8)), g = new THREE.Group(), mat = lineMat(colour, glowK);
  for (let i = 0; i < n; i++) { const a = c.getPointAt(i / n), b = c.getPointAt((i + 1) / n), m = new THREE.Mesh(new THREE.BoxGeometry(width, 0.05, a.distanceTo(b) + 0.06), mat); m.position.set((a.x + b.x) / 2, y, (a.z + b.z) / 2); m.rotation.y = Math.atan2(b.x - a.x, b.z - a.z); m.userData.k = i / n; m.renderOrder = order; g.add(m); }
  lines.add(g); return g; }
function dots(pts, colour, y) { const c = curveOf(pts), L = c.getLength(), n = Math.round(L / 1.6), g = new THREE.Group(), mat = lineMat(colour, 1.6), geo = new THREE.CylinderGeometry(0.62, 0.62, 0.06, 16);
  for (let i = 0; i <= n; i++) { const p = c.getPointAt(i / n), m = new THREE.Mesh(geo, mat); m.position.set(p.x, y, p.z); m.userData.k = i / n; m.renderOrder = 21; g.add(m); } lines.add(g); return g; }
// a soft light over the whole reserve for the result, so that the river and the lines read at night
const resultLight = new THREE.HemisphereLight('#b9c8ff', '#2a3350', 0); sR.scene ? sR.scene.add(resultLight) : R.group.add(resultLight);
const floats = [];
// the result looks west across the river from high over the east bank, so that the river runs across the picture: the pool on the left, the riffle on the right
const RESULT_VIEW = { eye: new THREE.Vector3(30, 42, -9), at: new THREE.Vector3(-2, 0, -9), fov: 40 };
// where each postcard floats on the result, in pixels from the place it was made: above the river or below it, so that no two cover each other or a line
const FLOAT_SIDE = { pool: [0, -240], wait: [-20, -240], signs: [-20, -240], holt: [0, 50], food: [90, -250], quiet: [90, -250], water: [90, -250] };
async function resultStep() {
  step = 'result'; ready = false; clearTargets(); hideRanger(); setTrkSay(null); trk.el.hidden = true; riffleLife = false; tray([]); setActs([]);
  lines.clear(); for (const f of floats) f.remove(); floats.length = 0;
  const guess = dots(GUESS_WAYS.pool.slice(0, -1).concat([[3, 14], [6, 19]]), GUESS, 0.16), truth = ribbon(TRUE_WAY, 1.5, C, 0.14, 1.6, 22);
  const own = J.way.map((w) => ribbon(w, 0.34, '#ffffff', 0.18, 1.2, 19));
  tw(T(3), (k) => { resultLight.intensity = 1.4 * ease(k); });
  for (const g of [guess, truth, ...own]) g.children.forEach((m) => { m.visible = false; });
  // the camera rises slowly, once, to 25 units above the riffle and looks south down the darkening river
  V.free = true; stopped = false; const a = { eye: V.eye.clone(), at: V.at.clone(), fov: V.fov }, to = RESULT_VIEW;
  waited(4.5); const me = stage.run;
  await tw(T(4.5), (k) => { const e = ease(k); V.eye.lerpVectors(a.eye, to.eye, e); V.at.lerpVectors(a.at, to.at, e); V.fov = a.fov + (to.fov - a.fov) * e;
    for (const g of [guess, truth, ...own]) g.children.forEach((m) => { m.visible = m.userData.k <= Math.min(1, k * 1.4); }); });
  if (me !== stage.run) return; stopped = true; setDusk(1, [0, -10], true);
  for (const g of [guess, truth, ...own]) g.children.forEach((m) => { m.visible = true; });
  // the postcards float at the places they were made: the stops of this journey and the answer
  const show = J.cards.filter((c) => c.id !== 'food' && c.id !== 'quiet' && c.id !== 'holt' && c.id !== 'water'); if (answer) show.push(needCard(answer));
  for (const c of show) { const el = postcardEl(c, 'float'); targets.append(el); floats.push(el); el.pos = c.at; el.side = FLOAT_SIDE[c.id] || [120, 0]; }
  placeFloats(); extra.includes(placeFloats) || extra.push(placeFloats);
  // the ranger's words stand over the canoe at the riffle
  sayRanger.el.innerHTML = `<span class="who">${esc(WORDS.ranger)}</span>${esc(WORDS.ranger2)}`; speakable(sayRanger.el); sayRanger.hide = false; resultRangerAt = [19, 2, 8];
  // under the picture: the Tracker's label, then the plain evidence beside it, and only then a cross
  const card = document.createElement('div'); card.className = 'tres';
  card.innerHTML = `<div class="lab"><b>${esc(WORDS.trkName)}:</b> ${esc(WORDS.trkPool)}<span class="lamps">${sureHTML(5)}</span></div><div class="ev">${evidenceSvg()}</div><div class="mk" role="img" aria-label="cross">✕</div>`;
  tray([card]); says(WORDS.result); jingle(); bright();
  // the evidence has fully arrived before the cross appears, whatever the speed (8 Dec 2026: no race with a fixed wait)
  await wait(T(0.9)); const ev = card.querySelector('.ev'); ev.classList.add('in'); await Promise.all([wait(T(0.9)), settled(ev)]); card.querySelector('.mk').classList.add('in'); beep(300, 0.12);
  writeRecord(); evid.paw(); tell('end');
  await wait(0.6);
  setActs([btn(WORDS.again, '', paddleAgain), btn(WORDS.nextW, 'sun', finding)]); ready = true;
}
// (backlog plan 1.5) what we found: card 5 comes up from the result, is put in the case file, and the ranger says the next question
async function finding() { if (step !== 'result' || !ready) return; ready = false; step = 'finding'; setActs([]); const me = stage.run;
  const rangerWas = sayRanger.hide; sayRanger.hide = true;   // the finding step's own ranger bubble must not sit over this one
  await findingFlow({ part: 'ripple', rec: readRecord(), scene: { s: sR, R, applyLook, reserveLook, wait: (sec) => wait(sec) }, say: says, tray: setActs, button: btn,
    colour: C, from: $('tray'), sayWords: [WORDS.found], ranger: WORDS.rangerQ });
  if (me !== stage.run) return; sayRanger.hide = rangerWas; step = 'result'; says(WORDS.result); const next = QS.get('next');
  setActs([btn(WORDS.again, '', paddleAgain), btn(next || WORDS.toMap, 'sun', goOn)]); ready = true; }
let resultRangerAt = null;
function placeFloats() { const vr = vrect(); for (const el of floats) { const [x, y] = toView(el.pos), w = el.offsetWidth, h = el.offsetHeight; let cx = x + el.side[0], cy = y + el.side[1] + h / 2;
    cx = Math.max(w / 2 + 8, Math.min(vr.width - w / 2 - 8, cx)); cy = Math.max(h / 2 + 66, Math.min(vr.height - h / 2 - 8, cy)); el.style.left = `${cx}px`; el.style.top = `${cy}px`; }
  if (step === 'result' && resultRangerAt) sayRanger.pos.set(...resultRangerAt);
  // (plan round 2, item 10 = first plan item 15) the ranger's speech card, with its tail (12 pixels), stays at least 16 pixels clear of the band under the picture
  const el = sayRanger.el; if (!(step === 'result' && resultRangerAt) || sayRanger.hide) { if (el.style.marginTop) el.style.marginTop = ''; return; }
  const r = el.getBoundingClientRect(), cur = parseFloat(el.style.marginTop) || 0, natural = r.bottom + 12 - cur, m = Math.min(0, (vr.bottom - 16) - natural);
  if (Math.abs(m - cur) > 0.5) el.style.marginTop = `${Math.round(m)}px`; }
function evidenceSvg() { const s = (x) => 60 + (x + 8) * 2.6, t = (z) => 6 + (z + 50) * 1.2; const riv = RIVER.map(([x, z]) => `${s(x).toFixed(1)},${t(z).toFixed(1)}`).join(' '), way = TRUE_WAY.map(([x, z]) => `${s(x).toFixed(1)},${t(z).toFixed(1)}`).join(' ');
  return `<svg viewBox="0 0 150 96" role="img" aria-label="${esc(WORDS.places.riffle)}"><polyline points="${riv}" fill="none" stroke="#3d6f9e" stroke-width="6" stroke-linecap="round"/><ellipse cx="${s(3)}" cy="${t(17)}" rx="24" ry="8" fill="#3d6f9e"/>
    <polyline points="${way}" fill="none" stroke="${C}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${s(3.4)}" cy="${t(-35.6)}" r="6" fill="${C}" stroke="#fff" stroke-width="2"/>
    <text class="nm" x="${s(3.4) - 10}" y="${t(-35.6) + 5}" text-anchor="end">${esc(WORDS.places.riffle)}</text></svg>`; }
function writeRecord() { const tries = journeys.map((j) => ({ fork: j.fork, footbridge: j.footbridge, wentInPool: j.wentInPool, looked: [...j.looked] }));
  writePart('ripple', { fork: J.fork, footbridge: J.footbridge, looked: [...J.looked], wentInPool: J.wentInPool, postcards: cards.map((c) => c.words), compared: [...compared], answer, tries, journeys: journeys.length }); }

// trying again: back to the Otter Holt at twice the speed, with every earlier postcard kept in a row at the top of the band
async function paddleAgain() { if (step !== 'result' || !ready) return; ready = false; beep(520, 0.08); setActs([]); tray([]); V.free = false; lines.clear(); for (const f of floats) f.remove(); floats.length = 0;
  sayRanger.hide = true; resultRangerAt = null; resultLight.intensity = 0; G = 2; trk.el.hidden = false; for (const p of prints) p.visible = false; ripple.swim(true); ripple.body.rotation.set(0, 0, 0); answer = null; await atHolt(); }
function goOn() { if (step !== 'result' || !ready) return; ready = false; counts.moveOn++; beep(660, 0.1); step = 'done'; tell('next'); }

// =====================================================================================================================================================
// Start: draw the postcard pictures, then open at the Otter Holt (or the step that ?at= asks for)
// =====================================================================================================================================================
setScene(sR); start(); takePictures(); setScene(sR);
discGlass(DISCOVERIES, { slip: 'right' });
const AT = QS.get('at');
(async () => {
  if (!AT || AT === 'holt') { await atHolt(); }
  else { J = newJourney(); journeys.push(J); ripple.visible = false; G = 1;
    if (AT === 'fork') { await atFork(); }
    else if (AT === 'pool') { J.fork = 'guess'; J.wentInPool = true; J.way.push(WAYS.holtFork, WAYS.forkPool); await atPool(); }
    else if (AT === 'bridge') { J.fork = 'ripples'; J.way.push(WAYS.holtFork, WAYS.forkBridge); await atBridge(); }
    else { J.fork = 'guess'; J.wentInPool = true; J.footbridge = 'signs'; J.looked = ['ripples', 'tracker']; J.way.push(WAYS.holtFork, WAYS.forkPool, WAYS.poolFork, WAYS.forkBridge, WAYS.bridgeRiffle);
      stopAt(STOPS.pool); setDusk(0.375, [6, 17], true); paddle.visible = true; paddle.position.set(-0.65, 0.55, 2.1); paddle.rotation.set(-0.15, 0.4, 0.2); resize(); makeCard('pool', WORDS.pcPool, [grabCanvas()], [-4.6, 2.2, 10.4]); PICS.paddle = J.cards[0].pics[0]; paddle.visible = false;
      stopAt(STOPS.bridge); setDusk(0.625, [-1, -27], true); for (const p of prints) p.visible = true; resize(); makeCard('signs', WORDS.pcSigns, [grabCanvas()], [-5.2, 3.2, BR.z + 1.7]);
      if (AT === 'riffle') { await atRiffle(); }
      else { stopAt(STOPS.riffle); setDusk(1, [4, -43], true); onStone(); riffleLife = true; resize(); makeCard('riffle', WORDS.pcRiffle, [grabCanvas()], [STONE[0], 2.4, STONE[1]]);
        if (AT === 'compare') { await leanRanger(WORDS.ranger1); await compareStep(); }
        else if (AT === 'ask') { compared = [...NEEDS]; for (const n of NEEDS) cards.push(needCard(n)); await askStep(); }
        else { compared = [...NEEDS]; for (const n of NEEDS) cards.push(needCard(n)); answer = 'food'; await resultStep(); } } } }
})();
requestAnimationFrame(() => requestAnimationFrame(() => $('duskveil')?.classList.add('gone')));
// the sounds of the reserve begin only after the child's first press (reserve-sound.js)
