// Step 1 of Wildlife Detective: Night Cameras. Built from BRIEF.md in this folder, on the shared reserve (../../reserve/) and the level kit.
// In the lamp-lit Hide at night the child looks at Spotter's eight photographs on a screen, checks the ones that deserve it with a different kind of
// evidence, and pins an answer for each on the cork board. At dawn the child opens the shutter, goes to look at the real places, and the board sorts
// itself into two rows: "Spotter was very sure" and "Spotter was not sure". Florence is never wrong: she only says what each check showed.
// Every word on the screen is a placeholder from the brief; the few the brief did not give are listed in QUESTIONS.md.
import { $, ui, btn, says, setTray, setPlace, esc } from '../../../level-kit/shell.js';
import { THREE, newScene, setScene, start, QS, SPEED, cam, view, canvas, tw, wait, ease } from '../../../level-kit/stage.js';
import { beep, chime, jingle } from '../../../level-kit/sound.js';
import { buildReserve, reserveLook, applyLook, mixLook } from '../../reserve/reserve.js';
import { alive } from '../../reserve/alive.js';
import { ambience, voice } from '../../reserve/reserve-sound.js';
import { MINE, GUESS, sureHTML, rake, sunkenBranch } from '../../reserve/machines.js';
import * as A from '../../reserve/animals.js';
import { makePhotos, snapNow } from './photos.js';
import { desk, monitor, spotterBox, corkBoard, handle, web, reedStem, nestBank } from './props.js';
import { pages, point, ghost } from '../../../instruct/instruct.js';
import { glass as discGlass, found as discFound } from '../../../discovery/discovery.js';
import { DISCOVERIES } from '../../reserve/discoveries.js';
import { findingFlow } from '../../reserve/found-step.js';
import { checks as recChecks } from '../../reserve/findings.js';
import { pull } from '../../../engage/hand.js';
import { bright } from '../../reserve/engage.js';

const PART = '1-night-cameras', KEY = 'wildlife.v1', AT = QS.get('at'), NEXT = QS.get('next');
const FRAMED = (() => { try { return window.parent !== window; } catch (e) { return true; } })();
const tell = (what) => { try { if (FRAMED) window.parent.postMessage({ wildlife: what, part: PART }, '*'); } catch (e) { /* played by itself */ } };
setPlace({ number: 5, town: 'Wildlife Detective,', level: 'Night Cameras' });

// ---- the words of the brief, word for word (the ones marked * are this builder's placeholders, listed in QUESTIONS.md) --------------------------
const W = {
  start: 'Spotter looked through four hundred photographs from last night and picked out eight. It has written a name on each one and how sure it is. A name from Spotter is a guess. Click a photograph to look at it.',
  pick: 'Click a photograph to look at it.',
  open: (n) => `Photograph ${n}. Check it if you like, then give your answer.`,                                   // *
  guide: 'Open the field guide', compare: 'Compare with the Upper Riffle camera',
  agree: 'I agree with Spotter', other: 'I think it is something else', cannot: 'Nobody can tell from this picture', back: 'Back',
  guideSay: 'The field guide shows what it could be, at the same size against the same stick. Rest the pointer on a marked part to find it in the photograph.',   // *
  compareSay: 'The Upper Riffle picture is bright. This one is too dark to show a fish even if one were there.',
  otherSay: 'Which is it? Click the picture.',                                                                                 // *
  shutter: 'The best check of all is to go and look. It is nearly light. Open the shutter.', shutterName: 'The shutter',      // * (the name)
  window: 'Click a place to go and look. Go to as many as you like.',
  visitSay: (place) => `Look closely at ${place}.`, toHide: 'Back to the Hide',                                                  // *
  repin: 'Click the print to pin the new answer.', lookMore: 'Go and look at another place',                                     // *
  dawnSay: 'This is what we found at dawn.',                                                                                    // *
  ranger: 'Plenty of fish at the Upper Riffle. Not one in the pool, as far as we can see. And Ripple did not come to the pool last night.',
  map: 'Go to the reserve map', again: 'Look at the photographs again',
  veryRow: 'Spotter was very sure', notRow: 'Spotter was not sure', notChecked: 'Not checked at dawn', found: 'Found:', you: 'You:', spotter: 'Spotter:',
  twice: 'The repeat glides at twice the speed.',
  // the orientation on the first photograph (BACKLOG-PLAN.md 4.2; WORDS-BACKLOG.md N1 to N4)
  told: [['This is a photograph from last night. The Otter Holt camera took it, and the camera stands near the otters’ home.'],
    ['The violet dotted label is Spotter’s guess. The lamps show how sure Spotter is. A guess can be right or wrong.'],
    ['The field guide shows what the animal could be. Rest the pointer on a marked part of the guide to find it in the photograph.'],
    ['Now it is your turn. Pin your own answer on the photograph. It can be the same as Spotter’s, or different.']],
  // the river strip (N5 to N8) and its three parts, named as the places are named in this level
  stripAsk: 'Here is the river from the Upper Riffle to Kingfisher Pool. Click the part of the river where the cameras saw nothing alive.',
  poolYes: (branch) => (branch ? 'Yes. The cameras saw no animal alive in Kingfisher Pool. The “pike” was only a branch, and the other photograph was too dark to show a fish.'
    : 'Yes. The cameras saw no animal alive in Kingfisher Pool. Nobody went to look at the long dark shape, and the other photograph was too dark to show a fish.'),
  notHere: { riffle: 'These prints show animals living here, so this part of the river is not empty.', footbridge: 'The camera at the Footbridge saw an animal here, so this part of the river is not empty either.' },
  showPool: 'Let me show you the part with no animal alive in the photographs. It is Kingfisher Pool.',
  parts: { riffle: 'The Upper Riffle', footbridge: 'The Footbridge', pool: 'Kingfisher Pool' },
  // the finding step (F2) and the ranger's question (R2)
  foundA: 'Many fish live at the Upper Riffle, and the cameras saw nothing alive in Kingfisher Pool, where the camera is too dark to show a fish.',
  foundB: { 11: 'At the Footbridge you found a mink, and the “pike” in the pool was only a sunken branch.', 10: 'At the Footbridge you found a mink, but nobody went to look at the long dark shape in the pool.',
    '01': 'The “pike” in the pool was only a sunken branch, but nobody went to see which animal was at the Footbridge.', '00': 'Nobody went to see which animal was at the Footbridge, or to look at the long dark shape in the pool.' },
  foundU: 'We do not yet know whether the missing animals died or went somewhere else.',
  rangerQ: 'Perhaps a hunter is taking the fish. Ripple will show us whether the animals died or moved away. Let us follow her.', nextW: 'Next',                                                                                // *
};
// the eight photographs (BRIEF.md "The eight photographs"); thing names the answer, and place the place at dawn that shows the truth
const PH = [null,
  { n: 1, cam: 'Otter Holt camera', time: '22:14', label: 'Otter', lamps: 5, said: 'otter', truth: 'otter', place: null, guide: 'om', choices: ['mink', 'vole', 'rat'] },
  { n: 2, cam: 'Footbridge camera', time: '23:40', label: 'Otter', lamps: 2, said: 'otter', truth: 'mink', place: 'footbridge', guide: 'om', choices: ['mink', 'vole', 'rat'] },
  { n: 3, cam: 'Kingfisher Pool underwater camera', time: '01:05', nextTimes: ['02:05', '03:05'], label: 'Pike', lamps: 5, said: 'pike', truth: 'branch', place: 'jetty', guide: 'pb', choices: ['branch', 'trout', 'otter'] },
  { n: 4, cam: 'Upper Riffle underwater camera', time: '05:50 yesterday', label: 'Brown trout', lamps: 5, said: 'trout', truth: 'trout', place: 'riffle', guide: 'tp', choices: ['pike', 'branch', 'otter'] },
  { n: 5, cam: "Upper Riffle underwater camera's bank view", time: '06:02 yesterday', label: 'Kingfisher', lamps: 2, said: 'kingfisher', truth: 'kingfisher', place: 'riffle', guide: 'kd', choices: ['dragonfly', 'heron', 'coot'] },
  { n: 6, cam: 'Kingfisher Pool underwater camera', time: '12:00 yesterday', label: 'No animals', lamps: 4, said: 'none', truth: 'cannot', place: null, guide: 'tp', choices: ['pike', 'trout', 'branch'], compare: true },
  { n: 7, cam: 'Reedbeds camera', time: '20:30', label: 'Brown rat', lamps: 3, said: 'rat', truth: 'vole', place: 'reedbeds', guide: 'vr', choices: ['vole', 'mink', 'otter'] },
  { n: 8, cam: 'Kingfisher Bank camera', time: '06:30 yesterday', label: 'No animals', lamps: 5, said: 'none', truth: 'none', place: 'bank', guide: 'kd', choices: ['kingfisher', 'heron', 'dragonfly'] },
];
const NAME = { otter: 'An otter', mink: 'A mink', vole: 'A water vole', rat: 'A brown rat', pike: 'A pike', branch: 'A branch', trout: 'Brown trout', kingfisher: 'A kingfisher', dragonfly: 'A blue dragonfly', heron: 'A heron', coot: 'A coot', none: 'No animal', cannot: 'Nobody can tell' };
const lower = (t) => (t === 'trout' ? 'brown trout' : NAME[t][0].toLowerCase() + NAME[t].slice(1));
const PLACE = { footbridge: 'the Footbridge', jetty: "the angler's jetty", riffle: 'the Upper Riffle', reedbeds: 'the Reedbeds', bank: 'Kingfisher Bank' };
const RING_NAME = { footbridge: 'The Footbridge', jetty: "The angler's jetty", riffle: 'The Upper Riffle', reedbeds: 'The Reedbeds', bank: 'Kingfisher Bank' };
const AT_PLACE = { footbridge: 'At the Footbridge', jetty: 'At the jetty', riffle: 'At the Upper Riffle', reedbeds: 'At the Reedbeds', bank: 'At Kingfisher Bank' };
const VERY = [1, 3, 4, 6, 8], NOTSURE = [2, 5, 7];
const TIMES = ['', 'once', 'twice', 'three times', 'four times', 'five times', 'six times', 'seven times', 'eight times'];

// ---- the record --------------------------------------------------------------------------------------------------------------------------------
const readRecord = () => { try { const r = JSON.parse(localStorage.getItem(KEY)); return r && typeof r === 'object' && !Array.isArray(r) ? r : {}; } catch (e) { return {}; } };
const writePart = (part, value) => { try { localStorage.setItem(KEY, JSON.stringify({ ...readRecord(), [part]: value })); } catch (e) { /* the level still plays */ } };
// ?ready: the ready-made record of the opening's sample path (a colour and what the child found missing)
if (QS.has('ready')) { writePart('colour', readRecord().colour || 'coral'); if (!readRecord().quiet) writePart('quiet', ['kingfisher', 'otter', 'fish', 'heron']); }
const REC0 = readRecord(), COLOUR = MINE[REC0.colour] ? REC0.colour : 'turquoise', COL = MINE[COLOUR];
document.documentElement.style.setProperty('--mine', COL); document.documentElement.style.setProperty('--guess', GUESS);

// ---- the counts (DIRECTION.md section 11) ------------------------------------------------------------------------------------------------------
const counts = { moveOn: 0, decisions: 0, longestWait: 0, firstAction: null }, moveKinds = new Set(), decisionLog = [];
const moved = (kind) => { if (!moveKinds.has(kind)) { moveKinds.add(kind); counts.moveOn = moveKinds.size; } };
const decide = (what) => { counts.decisions++; decisionLog.push(what); };
const waited = (sec) => { counts.longestWait = Math.max(counts.longestWait, Math.round(sec * 10) / 10); };

// ---- the state of the child's work ------------------------------------------------------------------------------------------------------------
// ans[n] = { answer: 'agree' | 'else' | 'cannot', choice, checks: Set, pinned, clip (dawn photograph), was (the answer before the dawn) }
const ans = {}; for (let n = 1; n <= 8; n++) ans[n] = { answer: null, choice: null, checks: new Set(), pinned: false, clip: null };
const visited = new Set(), pending = new Set(); let step = 'loading', openN = 0, panel = null, tries = 0, seenResult = false;
const thingOf = (n) => { const a = ans[n]; return a.answer === 'agree' ? PH[n].said : a.answer === 'else' ? a.choice : a.answer === 'cannot' ? 'cannot' : null; };
// what is known about a photograph: its truth if its place was visited (or if the photograph itself shows it: 1 is clear, 6 is too dark)
const known = (n) => PH[n].place === null || visited.has(PH[n].place);
// Spotter's verdict for a photograph, from the wall's own data: 'g' right, 'p' wrong, 'f' nobody can tell, null not checked
const verdict = (n) => { if (!known(n)) return null; const t = PH[n].truth; if (t === 'cannot') return 'f'; return PH[n].said === t ? 'g' : 'p'; };
const answerWords = (n) => { const a = ans[n]; return a.answer === 'agree' ? 'I agree' : a.answer === 'cannot' ? 'Nobody can tell' : a.answer === 'else' ? NAME[a.choice] : ''; };
function saveRecord() { writePart('cameras', { photos: PH.slice(1).map((p) => ({ n: p.n, camera: p.cam, spotter: p.label, lamps: p.lamps, answer: ans[p.n].answer, choice: ans[p.n].choice, checks: [...ans[p.n].checks],
  visited: p.place ? visited.has(p.place) : false, truth: known(p.n) ? p.truth : null })), visited: [...visited],
  facts: { manyFishAtUpperRiffle: true, fishSeenAtKingfisherPool: false, kingfisherAtUpperRiffle: true, kingfisherAtItsBank: false } }); }

// =====================================================================================================================================================
// The reserve and the Hide
// =====================================================================================================================================================
const NIGHT = reserveLook('night'), DAWN = reserveLook('dawn-clear');
const s = newScene(60); s.minAspect = 2.46; s.still = true; cam.near = 0.15; s.bloom = 0.85;
const R = buildReserve(s, { weed: 'today', cleared: 'all', life: 'quiet', people: { ranger: 'hideRanger' } });
const H = R.buildings.hide, F = H.floor;
applyLook(s, NIGHT, { centre: [H.x, H.z], half: 40 }); H.shutter.set(0.12);

// The camera of the night watch: inside the Hide, at the height of a seated child on the back bench, looking east across a low desk to the long
// window. The furniture is placed from where it must appear on the screen (BRIEF.md: the screen about 620 by 400 pixels in the middle, the ranger at
// the left at least 260 pixels tall, the window at the right), worked out for a picture 1280 by 520 and then kept in the world.
const E = [H.inside.x0 + 0.62, F + 1.12, H.z + 0.55], FOV = 50, ASP = 1280 / 520;
const DESK = { eye: E, at: [E[0] + 4, E[1] - 0.4, E[2]], fov: FOV };
const basis = (() => { const f = new THREE.Vector3(...DESK.at).sub(new THREE.Vector3(...E)).normalize(), r = new THREE.Vector3().crossVectors(f, new THREE.Vector3(0, 1, 0)).normalize(), u = new THREE.Vector3().crossVectors(r, f); return { f, r, u }; })();
const tV = Math.tan(FOV * Math.PI / 360), tH = tV * ASP;
const worldAt = (px, py, d) => { const nx = px / 640 - 1, ny = 1 - py / 260; return new THREE.Vector3(...E).addScaledVector(basis.f, d).addScaledVector(basis.r, nx * tH * d).addScaledVector(basis.u, ny * tV * d); };
const faceE = (p) => Math.atan2(E[0] - p.x, E[2] - p.z);
const room = new THREE.Group(); s.g.add(room);
// the screen
// (the screen sits low, so that the strip of the window shows above it across the whole picture; when a photograph is open the camera leans in)
const mC = worldAt(640, 335, 1.45), mW = 440 / 1280 * 2 * tH * 1.45, mH = 236 / 520 * 2 * tV * 1.45, glassBottom = mC.y - mH / 2;
const railP = worldAt(640, 492, 1.2), deskTop = Math.min(glassBottom - 0.08, railP.y - 0.05);
const scr = monitor(room, [mC.x, glassBottom, mC.z], faceE(mC), mW, mH, glassBottom - deskTop);
const spot = spotterBox(room, [mC.x, glassBottom + mH + 0.075, mC.z - 0.02], faceE(mC)); spot.scale.setScalar(0.6);
// the desk under the screen and the board, and the rail of prints along its front edge
const dC = worldAt(820, 470, 1.4); desk(room, [dC.x, F, dC.z], faceE(dC) + Math.PI / 2, 2.6, 1.0, deskTop - F);
const railB = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.05, 1.4), new THREE.MeshLambertMaterial({ color: '#6e5238' })); railB.position.set(railP.x, deskTop + 0.03, railP.z); railB.rotation.y = faceE(railP) + Math.PI / 2 - Math.PI / 2; room.add(railB);
railB.rotation.y = Math.atan2(basis.r.x, basis.r.z) - Math.PI / 2;
// the cork board at the right of the screen
// (a thing at the side of a wide picture looks wider than it is, so the board is made narrower than the 250 pixels it should fill)
const bC = worldAt(1062, 335, 1.75), bW = 222 / 1280 * 2 * tH * 1.75, bH = 215 / 520 * 2 * tV * 1.75, boardBottom = bC.y - bH / 2;
const board = corkBoard(room, [bC.x, boardBottom, bC.z], faceE(bC), bW, bH, boardBottom - deskTop);
// the ranger on the window bench at the left, turned to the child, with the lantern on the bench beside her
// (the lantern stays where the reserve put it, on the sill beside her)
// (plan round 2, item 10 = first plan item 17) 0.5 further from the camera along the same line of sight (it was 3.35), so that she is whole in the picture
// (?rangerd=N tries another distance and ?rangerx=N another point across the picture, for checking the plan's condition: whole in the picture, head at most 24 percent)
// (repairs after the release of 9 December, repair 2) at the desk she is whole in the picture: first moved across the picture (rangerx 205, 220, 235,
// 250), then made a little smaller in the Hide only (scale 0.95, 0.90, 0.85), and last not drawn at the desk at all; ?rangerx=, ?rangerscale= and
// ?rangeroff try these steps. In the two close views (leaning in to the screen, and the cork board at the result) she is not drawn
const RQ = new URLSearchParams(location.search), RANGER_X = +RQ.get('rangerx') || 250, RANGER_SCALE = +RQ.get('rangerscale') || 0.85,   // (repair 2, tuned in pictures/rep-l1-3: cut by the top edge at 205 to 250 and at 0.95 and 0.90; whole at 250 and 0.85)
 RANGER_AT_DESK = !RQ.has('rangeroff');
const rP = worldAt(RANGER_X, 450, +RQ.get('rangerd') || 3.85); const ranger = R.people.ranger; ranger.position.set(rP.x, F, rP.z); ranger.rotation.y = faceE(rP) + 0.25; ranger.face('smile');   // at the far left, turned a little towards the screen, so that the wall beside her shows
const RANGER_HOME = { x: rP.x, z: rP.z, turn: faceE(rP) + 0.25, scale: RANGER_SCALE, draw: RANGER_AT_DESK };
ranger.scale.setScalar(RANGER_HOME.scale); ranger.visible = RANGER_HOME.draw;
// her fade: done on copies of her own materials, made once; transparent only while a fade runs. A shader material takes no opacity, so then she is
// only hidden and shown
let rMats = null, rFadeId = 0;
const rangerMats = () => { if (rMats) return rMats; rMats = []; rMats.shader = false;
  const one = (m) => { if (m.isShaderMaterial) rMats.shader = true; const c = m.clone(); c.onBeforeCompile = m.onBeforeCompile; if (m.customProgramCacheKey) c.customProgramCacheKey = m.customProgramCacheKey; c.userData.t0 = m.transparent; c.userData.o0 = m.opacity; rMats.push(c); return c; };
  ranger.traverse((o) => { if (o.isMesh && o.material) o.material = Array.isArray(o.material) ? o.material.map(one) : one(o.material); }); return rMats; };
const rangerSettle = () => { for (const m of rangerMats()) { m.opacity = m.userData.o0; if (m.transparent !== m.userData.t0) { m.transparent = m.userData.t0; m.needsUpdate = true; } } };
// at once: shown (where she is drawn) or hidden
const rangerNow = (on) => { rFadeId++; rangerSettle(); ranger.visible = !!on; };
// over 0.25 seconds; fading in at the desk only where she is drawn at the desk
async function rangerFade(on, sec = 0.25) { const id = ++rFadeId, mats = rangerMats();
  if (on && !RANGER_HOME.draw) { rangerSettle(); ranger.visible = false; return; }
  if (mats.shader) { rangerSettle(); ranger.visible = on; return; }
  if (!on && !ranger.visible) return;
  for (const m of mats) { if (!m.transparent) { m.transparent = true; m.needsUpdate = true; } m.opacity = on ? 0 : m.userData.o0; }
  ranger.visible = true;
  await tw(sec, (k) => { if (id !== rFadeId) return; for (const m of mats) m.opacity = m.userData.o0 * (on ? k : 1 - k); });
  if (id !== rFadeId) return; rangerSettle(); ranger.visible = on; }
// the Hide's front wall, below the long window, has the ranger's things on it: a map of the reserve, a shelf, and a small lamp
const WX = (H.inside.x1 ?? -24.35) - 0.03, wallAt = (px, py) => { const p = worldAt(px, py, 1), d = p.clone().sub(new THREE.Vector3(...E)); return new THREE.Vector3(...E).addScaledVector(d, (WX - E[0]) / d.x); };
{ const c = document.createElement('canvas'); c.width = 360; c.height = 240; const x = c.getContext('2d');
  x.fillStyle = '#efe3c4'; x.fillRect(0, 0, 360, 240); x.fillStyle = '#b9d38f'; [[40, 40, 90, 60], [220, 30, 110, 70], [60, 150, 120, 60], [250, 150, 80, 60]].forEach(([a, b, w, h]) => x.fillRect(a, b, w, h));
  x.strokeStyle = '#4f8fc0'; x.lineWidth = 18; x.lineCap = 'round'; x.beginPath(); x.moveTo(-10, 120); x.bezierCurveTo(90, 60, 170, 190, 250, 110); x.bezierCurveTo(300, 70, 330, 90, 380, 80); x.stroke();
  x.fillStyle = '#7fb2d8'; x.beginPath(); x.ellipse(175, 120, 46, 30, 0, 0, Math.PI * 2); x.fill();
  x.fillStyle = '#d9533e'; [[70, 95], [140, 150], [175, 85], [235, 140], [300, 70], [120, 60]].forEach(([a, b]) => { x.beginPath(); x.arc(a, b, 7, 0, Math.PI * 2); x.fill(); });
  x.strokeStyle = '#5b4026'; x.lineWidth = 10; x.strokeRect(5, 5, 350, 230);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; const mp = wallAt(1065, 168);
  const map = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.6), new THREE.MeshLambertMaterial({ map: tex })); map.position.copy(mp); map.rotation.y = -Math.PI / 2; room.add(map);
  const sh = wallAt(480, 200), wood = new THREE.MeshLambertMaterial({ color: '#7a5636' }), shelf = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.035, 0.7), wood); shelf.position.set(sh.x - 0.08, sh.y, sh.z); room.add(shelf);
  [['#c9873a', 0.1, -0.24], ['#6f9a5a', 0.13, -0.1], ['#c9873a', 0.08, 0.02]].forEach(([col, h, dz]) => { const j = new THREE.Mesh(new THREE.BoxGeometry(0.08, h, 0.08), new THREE.MeshLambertMaterial({ color: col, emissive: col, emissiveIntensity: 0.15 })); j.position.set(sh.x - 0.09, sh.y + 0.018 + h / 2, sh.z + dz); room.add(j); });
  [['#3d5a80', 0.05], ['#9c3b2f', 0.04], ['#e0c26a', 0.045]].forEach(([col, w], i) => { const b = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.15, w), new THREE.MeshLambertMaterial({ color: col })); b.position.set(sh.x - 0.09, sh.y + 0.093, sh.z + 0.14 + i * 0.055); room.add(b); });
  const lp = wallAt(830, 150), lamp = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.1, 0.08), new THREE.MeshBasicMaterial({ color: '#ffd9a0' })); lamp.position.set(lp.x - 0.06, lp.y, lp.z); room.add(lamp);
  const glow = new THREE.PointLight('#ffc77a', 1.6, 2.6, 1.8); glow.position.set(lp.x - 0.25, lp.y - 0.05, lp.z); room.add(glow); }
// the shutter's handle, on the inside of its bottom edge at the right of the picture
const hW = worldAt(1110, 228, 3.7), hk = handle(H.shutter.pivot, [-0.14, -(H.window.y1 - H.window.y0) + 0.12, hW.z - H.z], Math.PI / 2);
// a long measuring stick, a branch, a web and paw prints for the dawn
const branch = sunkenBranch(R.group, [R.buildings.jetty.end[0] + 2.4, -1.1, R.buildings.jetty.z + 0.4]); branch.scale.setScalar(0.85); branch.rotation.y = 1.1; branch.visible = false;
// at dawn the branch comes up green with weed and dripping, so that it can never be taken for a plank of the jetty
branch.traverse((o) => { if (o.isMesh) { o.material = o.material.clone(); o.material.color.lerp(new THREE.Color('#6f8f3a'), 0.65); } });
// (closing the open items, 9 December, item E) whether the branch has been lifted at the jetty (it answers a click only then), whether its answer runs,
// its dip now in radians, and the counts for window.wild.toyState
let branchUp = false, branchBusy = false, branchDip = 0; const branchCount = { acts: 0, sounds: 0 };
const NEST = nestBank(R.group), bankWeb = web(R.group, [NEST.hole[0] - 0.09, NEST.hole[1] - 0.02, NEST.hole[2]], Math.PI / 2, 0.24);
let pole = null;

// ---- the camera: this level places it itself, so that the paper overlays can follow it in the same picture --------------------------------
const CAM = { eye: [...DESK.eye], at: [...DESK.at], fov: FOV };
s.camera = (c) => { const min = s.minAspect; c.fov = c.aspect >= min ? CAM.fov : 2 * Math.atan(Math.tan(CAM.fov * Math.PI / 360) * min / c.aspect) * 180 / Math.PI;
  c.position.set(...CAM.eye); c.lookAt(...CAM.at); c.updateProjectionMatrix(); c.updateMatrixWorld(); layout(); };
const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
const bez = (a, c, b, k) => a.map((v, i) => (1 - k) * (1 - k) * v + 2 * (1 - k) * k * c[i] + k * k * b[i]);
let camBusy = false;
async function camGo(to, sec, via = null) { camBusy = true; const a = { eye: [...CAM.eye], at: [...CAM.at], fov: CAM.fov }; waited(sec);
  await tw(sec, (k) => { const e = ease(k); CAM.eye = via ? bez(a.eye, via, to.eye, e) : mix(a.eye, to.eye, e); CAM.at = mix(a.at, to.at, e); CAM.fov = a.fov + (to.fov - a.fov) * e; }); camBusy = false; }
const camSet = (v) => { CAM.eye = [...v.eye]; CAM.at = [...v.at]; CAM.fov = v.fov; };
// the view from the sill at dawn: wide enough for all five places, from the Upper Riffle and the Footbridge at the left to the Reedbeds at the right
const WINDOW = { eye: [H.window.x - 0.3, F + 1.5, H.z - 0.2], at: [H.window.x + 30, -3.4, H.z - 0.2 - 4.75], fov: 75 };
const OVER_DESK = [mC.x - 0.1, F + 2.35, (E[2] + mC.z) / 2 + 0.2];
// the result: close to the cork board, square to it
// leaning in to the screen while a photograph is open: the glass fills most of the picture
const SCREEN_VIEW = (() => { const c = new THREE.Vector3(mC.x, glassBottom + mH / 2, mC.z), n = new THREE.Vector3(E[0] - c.x, 0, E[2] - c.z).normalize(), d = Math.max(mH / (2 * tV) * 520 / 430, mW / (2 * tH) * 1280 / 1000), eye = c.clone().addScaledVector(n, d); eye.y += 0.02; return { eye: eye.toArray(), at: c.toArray(), fov: FOV }; })();
const leanIn = () => { if (!camBusy && CAM.eye[0] !== SCREEN_VIEW.eye[0]) { rangerFade(false); camGo(SCREEN_VIEW, 0.6); } };   // (repair 2) she fades out as the lean starts
const leanBack = () => camGo(DESK, 0.5);
const BOARD_VIEW = (() => { const n = new THREE.Vector3(E[0] - bC.x, 0, E[2] - bC.z).normalize(), d = 1.02, eye = bC.clone().addScaledVector(n, d); eye.y = bC.y + 0.02; return { eye: eye.toArray(), at: [bC.x, bC.y - 0.02, bC.z], fov: 44 }; })();

// =====================================================================================================================================================
// The paper and glass over the picture: the screen, the rail of prints, the cork board, the shutter's handle and the places at dawn
// =====================================================================================================================================================
const ov = document.createElement('div'); ov.id = 'ov'; $('view').append(ov);
const mk = (cls, parent = ov, tag = 'div') => { const e = document.createElement(tag); e.className = cls; parent.append(e); return e; };
const screen = mk('screen'), railEl = mk('rail'), boardEl = mk('board'), handleT = mk('handleT', ov, 'button'), ringsEl = mk('rings'), rangerSay = mk('rangerSay');
const SHUT = { want: null, at: -1, shake: [0, 0] };   // (engagement plan WD-1) how far the child's hand has the shutter open, and the tremble of the handle
handleT.innerHTML = `<i></i><span>${esc(W.shutterName)}</span>`; handleT.hidden = true; rangerSay.hidden = true;
const v3 = new THREE.Vector3();
const proj = (p) => { v3.copy(p).project(cam); return [(v3.x + 1) / 2 * view.clientWidth, (1 - v3.y) / 2 * view.clientHeight, v3.z]; };
const rectOf = (obj, x0, y0, x1, y1, z = 0) => { const pts = [[x0, y0], [x1, y0], [x0, y1], [x1, y1]].map(([x, y]) => proj(obj.localToWorld(new THREE.Vector3(x, y, z)))); const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  return { left: Math.min(...xs), top: Math.min(...ys), width: Math.max(...xs) - Math.min(...xs), height: Math.max(...ys) - Math.min(...ys), behind: pts.some((p) => p[2] > 1) }; };
const place = (el, r) => { el.style.left = `${r.left.toFixed(1)}px`; el.style.top = `${r.top.toFixed(1)}px`; el.style.width = `${r.width.toFixed(1)}px`; el.style.height = `${r.height.toFixed(1)}px`; };
const RING_AT = {};
function layout() { if (!view.clientWidth) return;
  place(screen, rectOf(scr, -mW / 2, 0, mW / 2, mH, -0.06));
  const rr = rectOf(scr, -mW / 2 - 0.02, 0, mW / 2 + 0.02, mH, -0.06); railEl.style.left = `${rr.left.toFixed(1)}px`; railEl.style.width = `${rr.width.toFixed(1)}px`; railEl.style.top = `${(rr.top + rr.height + 16).toFixed(1)}px`;
  railEl.classList.toggle('away', !['rail', 'loading'].includes(step)); ov.classList.toggle('out', ['opening', 'window', 'gliding', 'visit', 'returning'].includes(step));
  // the board follows the cork board in the picture; at the end it is laid out large over the picture, while the camera rests close to the cork
  if (step === 'result') boardEl.removeAttribute('style'); else { const r = rectOf(board, -bW / 2, 0, bW / 2, bH, 0.03), need = 300 - r.width;   // in a small window the prints spread a little past the cork, so that "Nobody can tell" never has to break inside a word
    if (need > 0) { const right = Math.min(need, view.clientWidth - 8 - (r.left + r.width)); r.width += need; r.left -= need - Math.max(0, right); } place(boardEl, r); }
  if (!handleT.hidden) { const p = proj(hk.localToWorld(new THREE.Vector3(0, 0, 0))), top = parseFloat(boardEl.style.top) || 1e9; handleT.style.left = `${(p[0] + SHUT.shake[0]).toFixed(1)}px`; handleT.style.top = `${(Math.min(p[1], top - 46) + SHUT.shake[1]).toFixed(1)}px`; }   // the ring stays clear of the cork wall
  for (const [k, el] of Object.entries(ringEls)) { const p = proj(RING_AT[k]), apart = Math.max(0, 70 - Math.abs(proj(RING_AT.riffle)[0] - proj(RING_AT.footbridge)[0])) / 2;   // the Upper Riffle and the Footbridge lie close together far off, so their rings are set a little apart
    if (k === 'riffle') { p[0] -= apart; p[1] -= 18; } if (k === 'footbridge') { p[0] += apart; p[1] += 18; } el.style.left = `${p[0].toFixed(1)}px`; el.style.top = `${p[1].toFixed(1)}px`; el.style.display = p[2] < 1 ? '' : 'none';
    el.classList.toggle('l', p[0] < 110); el.classList.toggle('r', p[0] > view.clientWidth - 110); }   // near an edge, the name sits on the inner side of its ring
  if (!rangerSay.hidden && rangerSay.dataset.follow) { const h = ranger.head.localToWorld(new THREE.Vector3(0, 0.6, 0)), p = proj(h); rangerSay.style.left = `${Math.max(12, Math.min(view.clientWidth - 360, p[0] - 40)).toFixed(1)}px`; rangerSay.style.top = `${Math.max(70, p[1] - rangerSay.offsetHeight - 10).toFixed(1)}px`; } }

// ---- the pictures, drawn once when the level loads ------------------------------------------------------------------------------------------
let P = null;
const thumb = (n) => P.photos[n].main;
function caption(n, time) { return `<span class="cap">${esc(PH[n].cam)}, ${esc(time || PH[n].time)}</span>`; }
const spotterLabel = (n) => `<div class="slabel"><b>${esc(W.spotter)} ${esc(PH[n].label)}.</b> ${sureHTML(PH[n].lamps)}</div>`;
const glass = (on) => { scr.setGlow(on ? 1 : 0.08); };

// =====================================================================================================================================================
// The rail of prints and the screen
// =====================================================================================================================================================
function drawRail() { railEl.replaceChildren(); for (let n = 1; n <= 8; n++) { const b = document.createElement('button'); b.className = 'print'; b.dataset.n = n; b.setAttribute('aria-label', `Photograph ${n}`);
  b.innerHTML = `<img alt="" src="${thumb(n)}"><b>${n}</b>`; b.style.visibility = ans[n].pinned ? 'hidden' : ''; b.classList.toggle('on', n === openN); if (!oriented && n !== 1) b.setAttribute('aria-disabled', 'true'); b.onclick = () => { if (!oriented && n !== 1) return; if (step === 'rail' || step === 'photo' || step === 'other') openPhoto(n); };
  b.onpointerenter = () => voice('chink'); railEl.append(b); } }
function openPhoto(n, o = {}) {
  if (counts.firstAction === null) counts.firstAction = Math.round(performance.now() / 100) / 10;
  openN = n; panel = o.panel || null; step = 'photo'; leanIn(); beep(1500, 0.025, 'square', 0.03); spot.setLamps(PH[n].lamps); glass(true); drawScreen(); drawRail(); drawBoard();
  const say = o.say || (ans[n].clip ? W.dawnSay : W.open(n)); bandPhoto(n, [say]); if (!oriented && n === 1) orient(); }
// (BACKLOG-PLAN.md 4.2, item 1) the first photograph is the orientation: four pages in Florence's band, the third one the child tries. Until it has been
// read, only photograph 1 can be opened from the rail (the other seven have no pages).
let oriented = false, guideRested = false, orienting = false;
async function orient() { if (orienting) return; orienting = true; const scr = () => screen.querySelector('.pane.photo') || screen;
  const guideOn = () => { panel = 'guide'; drawScreen(); const g = screen.querySelector('.pane.guide'); if (g) g.setAttribute('data-instruct-try', ''); };
  const guideOff = () => { if (openN === 1) { panel = null; drawScreen(); } };
  const r = await pages([
    { say: W.told[0], show: () => point(scr()), hide: () => point(null) },
    { say: W.told[1], show: () => point(screen.querySelector('.slabel')), hide: () => point(null) },
    { say: W.told[2], show: () => { guideRested = false; guideOn(); }, hide: () => { lightPart(null, false); },
      tryIt: { ready: () => guideRested, showMe: () => { const m = screen.querySelector('.gmark'); if (!m) return Promise.resolve(); return ghost([{ at: m, ms: 800, then: () => lightPart(m.dataset.k, true) }, { at: { x: m.getBoundingClientRect().left - 60, y: m.getBoundingClientRect().top - 40 }, ms: 500, after: 500 }]).then(() => lightPart(m.dataset.k, false)); } } },
    { say: W.told[3], show: () => { guideOff(); point(boardEl); }, hide: () => point(null) },
  ], { say: says, tray: (els) => setTray(els), button: btn, seen: 'wildlife.cameras.told' });
  oriented = true; orienting = false; drawRail(); if (r !== 'cancelled' && openN === 1 && step === 'photo') { panel = null; drawScreen(); bandPhoto(1, [W.open(1)]); } }
// with nothing open, the screen shows a dim wall of last night's many photographs, with Spotter's eight lit in violet among them
const PICKED = [3, 9, 14, 20, 26, 29, 33, 38];
function drawScreen() { const n = openN; if (!n) { screen.innerHTML = `<div class="idle">${Array.from({ length: 40 }, (_, i) => { const k = PICKED.indexOf(i); return k >= 0 ? `<img class="pick" alt="" src="${thumb(k + 1)}">` : `<i style="--d:${(i * 0.37) % 3}s"></i>`; }).join('')}</div>`; hookGuide(); return; }
  const p = PH[n], two = !!panel, main = `<figure class="pane photo"><img alt="" src="${P.photos[n].main}">${caption(n)}<div class="hl" id="hl"></div></figure>`;
  let second = '';
  // (repairs after the release of 9 December, repair 1) the marks are empty and placed in pixels by placeGuide; each label is a child of the figure,
  // never of its mark, and the lines are drawn in one svg
  if (panel === 'guide') { const g = P.guide[p.guide]; second = `<figure class="pane guide"><img alt="" src="${g.url}"><span class="cap paper">Field guide</span>${g.marks.map((m, i) => `<i class="gmark" data-k="${m.key}" data-i="${i}"></i>`).join('')}${g.marks.map((m, i) => `<b class="glabel" data-i="${i}">${esc(m.label)}</b>`).join('')}<svg class="glines" aria-hidden="true"></svg></figure>`; }
  if (panel === 'compare') second = `<figure class="pane next"><img alt="" src="${P.photos[4].main}">${caption(4)}</figure>`;
  if (panel === 'dawn' && ans[n].clip) second = `<figure class="pane next dawn"><img alt="" src="${ans[n].clip}"><span class="cap mine">${esc(AT_PLACE[p.place])}, 05:50</span></figure>`;
  screen.innerHTML = `<div class="panes${two ? ' two' : ''}">${main}${second}</div>${spotterLabel(n)}`;
  screen.querySelectorAll('.gmark').forEach((m) => { m.onpointerenter = () => lightPart(m.dataset.k, true); m.onpointerleave = () => lightPart(m.dataset.k, false); });
  screen.querySelectorAll('.pane img').forEach((im) => { im.parentElement.onpointerenter = () => voice('chink'); });
  hookGuide(); }
// ---- the field guide's labels (repairs after the release of 9 December, repair 1) ------------------------------------------------------------------
// The labels were placed once while the screen was still growing in the lean, and kept pixel distances that no longer fitted. Now everything is
// worked out in pixels of the figure's own box, from nothing stored, on every change of the figure's size (one ResizeObserver), on the picture's
// load and when the fonts are ready.
let guideRO = null, guideSized = 0, guideSize = '', guideFit = [], guideDim = null;
const scheduleGuide = () => requestAnimationFrame(placeGuide);
function hookGuide() { if (guideRO) { guideRO.disconnect(); guideRO = null; }
  const fig = screen.querySelector('.pane.guide'); if (!fig) return;
  // resting the pointer on a label does what resting it on its mark does; the label does not move
  fig.querySelectorAll('.glabel').forEach((lb) => { const gm = fig.querySelector(`.gmark[data-i="${lb.dataset.i}"]`); if (!gm) return; lb.onpointerenter = () => lightPart(gm.dataset.k, true); lb.onpointerleave = () => lightPart(gm.dataset.k, false); });
  fig.querySelectorAll('.gmark').forEach((gm) => { gm.addEventListener('pointerenter', () => peekLabel(gm, true)); gm.addEventListener('pointerleave', () => peekLabel(gm, false)); });
  guideSized = performance.now(); guideSize = '';
  guideRO = new ResizeObserver(() => { const k = `${fig.clientWidth}x${fig.clientHeight}`; if (k !== guideSize) { guideSize = k; guideSized = performance.now(); } scheduleGuide(); }); guideRO.observe(fig);
  const im = fig.querySelector('img'); if (im) im.addEventListener('load', scheduleGuide); if (document.fonts) document.fonts.ready.then(scheduleGuide); scheduleGuide(); }
// a label with no free place anywhere (class tuck) shows only while the pointer rests on its mark, centred 6 pixels above it, inside the figure
function peekLabel(gm, on) { const fig = gm.parentElement, lb = fig && fig.querySelector(`.glabel[data-i="${gm.dataset.i}"]`); if (!lb || !lb.classList.contains('tuck')) return;
  if (!on) { lb.classList.remove('peek'); return; } lb.classList.add('peek');
  const fw = fig.clientWidth, w = lb.offsetWidth, h = lb.offsetHeight, l = gm.offsetLeft + gm.offsetWidth / 2 - w / 2;
  lb.style.left = `${Math.round(Math.max(4, Math.min(fw - 4 - w, l)))}px`; lb.style.top = `${Math.round(Math.max(4, gm.offsetTop - 6 - h))}px`; }
function placeGuide() { const fig = screen.querySelector('.pane.guide'); if (!fig || !openN || panel !== 'guide') return;
  const g = P.guide[PH[openN].guide]; if (!g || !g.rows) return;
  const fw = fig.clientWidth, fh = fig.clientHeight; if (fw < 50) return;
  // the picture's drawn box inside the figure (what object-fit: cover draws), and one conversion from shares to pixels for everything
  const sc = Math.max(fw / 600, fh / 450), pw = 600 * sc, ph = 450 * sc, px0 = (fw - pw) / 2, py0 = (fh - ph) / 2;
  const box = (b) => { const l = px0 + b[0] * pw, t = py0 + b[1] * ph; return { l, t, r: l + b[2] * pw, b: t + b[3] * ph }; };
  const uni = (a, b) => ({ l: Math.min(a.l, b.l), t: Math.min(a.t, b.t), r: Math.max(a.r, b.r), b: Math.max(a.b, b.b) });
  const hit = (q, o, pad) => q.l < o.r + pad && o.l < q.r + pad && q.t < o.b + pad && o.t < q.b + pad;
  // 1. each mark's box in pixels
  const mb = g.marks.map((m) => box(m.box));
  fig.querySelectorAll('.gmark').forEach((el) => { const b = mb[+el.dataset.i]; if (!b) return; el.style.left = `${b.l}px`; el.style.top = `${b.t}px`; el.style.width = `${b.r - b.l}px`; el.style.height = `${b.b - b.t}px`; el.classList.add('set'); });
  // 2. each row's drawing, its measuring stick and the box round both, ordered from the top of the page down
  const rows = g.rows.map((r) => { const t = box(r.thing), b = r.bar ? box(r.bar) : null; return { t, b, u: b ? uni(t, b) : t }; });
  const order = rows.map((r, i) => i).sort((a, b) => rows[a].u.t - rows[b].u.t);
  // 3. what a label keeps off: drawings and sticks 10 pixels, marks 4, the caption 6, labels already placed 6, and 4 inside the figure's edge
  const cap = fig.querySelector('.cap'), capB = cap ? { l: cap.offsetLeft, t: cap.offsetTop, r: cap.offsetLeft + cap.offsetWidth, b: cap.offsetTop + cap.offsetHeight } : null;
  const fixed = [...rows.flatMap((r) => (r.b ? [[r.t, 10], [r.b, 10]] : [[r.t, 10]])), ...mb.map((b) => [b, 4]), ...(capB ? [[capB, 6]] : [])];
  const inside = (q) => q.l >= 4 && q.r <= fw - 4 && q.t >= 4 && q.b <= fh - 4;
  const placed = [], free = (q) => inside(q) && !fixed.some(([o, p]) => hit(q, o, p)) && !placed.some((o) => hit(q, o, 6));
  // 4. each label measured
  const L = [...fig.querySelectorAll('.glabel')].map((el) => { el.classList.remove('tuck', 'peek'); const i = +el.dataset.i, m = g.marks[i], b = mb[i];
    return { el, m, mark: b, row: rows[m.row] ? m.row : 0, mx: (b.l + b.r) / 2, my: (b.t + b.b) / 2, w: el.offsetWidth, h: el.offsetHeight, up: true, q: null, how: '' }; });
  // 5. each label's side of its row
  for (const ri of order) { const mine = L.filter((lb) => lb.row === ri); if (!mine.length) continue;
    if (mine.length === 1) { const t = rows[ri].t; mine[0].up = mine[0].my < (t.t + t.b) / 2; continue; }
    const s = [...mine].sort((a, b) => (Math.abs(a.my - b.my) <= 4 ? a.mx - b.mx : a.my - b.my)); s.forEach((lb, k) => { lb.up = k < s.length / 2; }); }
  // 6. the height of a label above or below its row
  const heightOf = (lb, up) => { const u = rows[lb.row].u; return up ? Math.floor(u.t - 10 - lb.h) : Math.ceil(u.b + 10); };
  // 7. straight over or under its mark, then sliding sideways 4 pixels at a time until both directions have left the figure
  const along = (lb, y) => { const x0 = Math.round(Math.max(4, Math.min(fw - 4 - lb.w, lb.mx - lb.w / 2)));
    for (let d = 0; ; d += 4) { if (d && x0 + d > fw - 4 - lb.w && x0 - d < 4) return null;
      for (const x of d ? [x0 + d, x0 - d] : [x0]) { const q = { l: x, t: y, r: x + lb.w, b: y + lb.h }; if (free(q)) return q; } } };
  // 8a. the same side, further from the row, 4 pixels at a time up to 40
  const outward = (lb, up) => { const y0 = heightOf(lb, up); for (let o = 4; o <= 40; o += 4) { const q = along(lb, up ? y0 - o : y0 + o); if (q) return q; } return null; };
  const seq = order.flatMap((ri) => [...L.filter((lb) => lb.row === ri && lb.up), ...L.filter((lb) => lb.row === ri && !lb.up)]);
  for (const lb of seq) { let q = along(lb, heightOf(lb, lb.up)), how = 'band';
    if (!q) { q = outward(lb, lb.up); how = 'out'; }
    if (!q) { q = along(lb, heightOf(lb, !lb.up)) || outward(lb, !lb.up); how = 'other'; }   // 8b. the other side of the same row
    if (!q) { let bd = Infinity; how = 'any';   // 8c. anywhere on the page, on a grid of 4 pixels, nearest the mark
      for (let y = 4; y + lb.h <= fh - 4; y += 4) for (let x = 4; x + lb.w <= fw - 4; x += 4) { const c = { l: x, t: y, r: x + lb.w, b: y + lb.h }; if (!free(c)) continue; const d = Math.hypot(x + lb.w / 2 - lb.mx, y + lb.h / 2 - lb.my); if (d < bd) { bd = d; q = c; } } }
    if (!q) { how = 'tuck'; lb.el.classList.add('tuck'); } else placed.push(q);   // 8d. nowhere is free: shown only under the pointer
    lb.q = q; lb.how = how; }
  // 9 and 10. whole pixels, shown, and one line from the label's edge that faces its mark to the nearest point of the mark's box
  const svg = fig.querySelector('svg.glines'); if (svg) { svg.setAttribute('width', fw); svg.setAttribute('height', fh); svg.setAttribute('viewBox', `0 0 ${fw} ${fh}`); svg.replaceChildren(); }
  for (const lb of L) { const el = lb.el; if (!lb.q) { el.style.visibility = ''; continue; }
    el.style.left = `${lb.q.l}px`; el.style.top = `${lb.q.t}px`; el.style.visibility = 'visible';
    const over = (lb.q.t + lb.q.b) / 2 < lb.my, sx = Math.max(lb.q.l + 6, Math.min(lb.q.r - 6, lb.mx)), sy = over ? lb.q.b : lb.q.t;
    const ex = Math.max(lb.mark.l, Math.min(lb.mark.r, sx)), ey = Math.max(lb.mark.t, Math.min(lb.mark.b, sy));
    if (svg) { const ln = document.createElementNS('http://www.w3.org/2000/svg', 'line'); ln.setAttribute('x1', sx); ln.setAttribute('y1', sy); ln.setAttribute('x2', ex.toFixed(1)); ln.setAttribute('y2', ey.toFixed(1)); svg.append(ln); } }
  // 11. what each label touches, counted afresh once every label is placed
  const shown = L.filter((lb) => lb.q);
  guideFit = L.map((lb) => ({ label: lb.m.label, how: lb.how, x: lb.q ? lb.q.l : null, y: lb.q ? lb.q.t : null, w: lb.w, h: lb.h,
    hits: lb.q ? (inside(lb.q) ? 0 : 1) + fixed.filter(([o, p]) => hit(lb.q, o, p)).length + shown.filter((o) => o !== lb && hit(lb.q, o.q, 6)).length : 0 }));
  guideDim = { fw, fh }; }
const restedParts = {};   // the marked parts of the field guide rested on, for each photograph
function lightPart(key, on) { if (on && key && step === 'photo' && panel === 'guide') { guideRested = true;
    // (Part 2, section 3.2) two different marked parts of the guide, rested on while the same photograph is open
    if (oriented) { const parts = restedParts[openN] || (restedParts[openN] = new Set()); parts.add(key); if (parts.size >= 2) discFound(DISCOVERIES, 'cameras.clues', { at: screen.querySelector(`.gmark[data-k="${key}"]`) || undefined }); } }
  const hl = $('hl'); if (!hl) return; const b = P.photos[openN].marks[key]; if (!on || !b) { hl.classList.remove('on'); return; }
  const img = screen.querySelector('.pane.photo img'), fig = img.parentElement, iw = img.clientWidth, ih = img.clientHeight, ox = img.offsetLeft, oy = img.offsetTop;
  hl.style.left = `${ox + b[0] * iw}px`; hl.style.top = `${oy + b[1] * ih}px`; hl.style.width = `${b[2] * iw}px`; hl.style.height = `${b[3] * ih}px`; hl.classList.add('on'); voice('plink'); void fig; }
// the band while a photograph is open: the checks above, the three answers below, each with a small picture
const ICON = {
  guide: '<svg viewBox="0 0 30 30"><path d="M4 6h9a3 3 0 0 1 3 3v15a3 3 0 0 0-3-3H4zM26 6h-9a3 3 0 0 0-3 3v15a3 3 0 0 1 3-3h9z"/></svg>',
  compare: '<svg viewBox="0 0 30 30"><rect x="2" y="8" width="12" height="14" rx="2"/><rect x="16" y="8" width="12" height="14" rx="2"/></svg>',
  agree: '<svg viewBox="0 0 30 30"><path d="M6 16l6 6 12-14"/></svg>', other: '<svg viewBox="0 0 30 30"><circle cx="15" cy="15" r="10"/><path d="M12 12a3 3 0 1 1 4 3v3M15 22v.5"/></svg>',
  cannot: '<svg viewBox="0 0 30 30"><rect x="4" y="7" width="22" height="16" rx="2"/><path d="M4 23l22-16"/></svg>',
};
const ibtn = (icon, label, cls, fn) => { const b = btn('', cls, fn); b.innerHTML = `${ICON[icon] || ''}<span>${esc(label)}</span>`; b.classList.add('ib'); return b; };
function bandPhoto(n, say) { const p = PH[n], checks = document.createElement('div'), answers = document.createElement('div'); checks.className = 'row checks'; answers.className = 'row answers';
  const used = (k) => ans[n].checks.has(k);
  const chk = (k, label) => { const b = ibtn(k, label, `check${used(k) ? ' used' : ''}${panel === k ? ' on' : ''}`, () => check(n, k)); return b; };
  checks.append(chk('guide', W.guide)); if (p.compare) checks.append(chk('compare', W.compare));
  if (ans[n].clip) checks.append(ibtn('compare', W.dawnSay.replace('.', ''), `check${panel === 'dawn' ? ' on' : ''}`, () => { panel = 'dawn'; drawScreen(); bandPhoto(n, [W.dawnSay]); }));
  answers.append(ibtn('agree', W.agree, 'sun', () => answer(n, 'agree')), ibtn('other', W.other, 'sun', () => otherChoices(n)), ibtn('cannot', W.cannot, 'sun', () => answer(n, 'cannot')));
  ui({ say, tray: [checks, answers], wide: true }); }
function check(n, k) { if (step !== 'photo' || openN !== n) return; if (!ans[n].checks.has(k)) { ans[n].checks.add(k); decide(`check ${k} on ${n}`); } panel = k; saveRecord();
  if (k === 'guide') voice('leaf'); else beep(1300, 0.03, 'square', 0.03);
  const say = k === 'guide' ? W.guideSay : W.compareSay; drawScreen(); bandPhoto(n, [say]); drawBoard(); }
function otherChoices(n) { if (step !== 'photo') return; step = 'other'; const row = document.createElement('div'); row.className = 'row choices';
  for (const t of PH[n].choices) { const b = btn('', 'sun choice', () => { if (step !== 'other') return; answer(n, 'else', t); }); b.innerHTML = `<img alt="" src="${P.icons[t]}"><span>${esc(NAME[t])}</span>`; row.append(b); }
  row.append(btn(W.back, '', () => { step = 'photo'; bandPhoto(n, [W.open(n)]); })); ui({ say: [W.otherSay], tray: [row], wide: true }); voice('leaf');
  if (ans[n].checks.size >= 1 || ans[n].clip) discFound(DISCOVERIES, 'cameras.species', { at: row }); }   // (Part 2, section 3.2) a check, and then the other animals it could be

// ---- answering and pinning ---------------------------------------------------------------------------------------------------------------------
async function answer(n, kind, choice = null) { const a = ans[n]; a.answer = kind; a.choice = choice;
  { const mine = thingOf(n); if (kind !== 'agree' && mine === PH[n].truth && mine !== PH[n].said && (a.checks.size || a.clip)) discFound(DISCOVERIES, 'cameras.repin', { at: screen }); } decide(`answer ${n} ${kind}${choice ? ' ' + choice : ''}`); const wasPinned = a.pinned; a.pinned = true; pending.delete(n); saveRecord();
  step = 'flying'; ui({ say: [], tray: [] }); await leanBack(); rangerFade(true); await flyToBoard(n);   // (repair 2) she fades in once the lean back has ended voice('pin');
  openN = 0; panel = null; glass(false); spot.setLamps(0); drawScreen(); drawRail(); drawBoard();
  const left = PH.slice(1).filter((p) => !ans[p.n].pinned);
  if (left.length) { step = 'rail'; ui({ say: [W.pick], tray: [] }); return; }
  if (!seenDawn) { shutterStep(); return; }
  afterWall(); void wasPinned; }
// the print flies from the screen to its place on the board
function flyToBoard(n) { const sr = screen.getBoundingClientRect(), slot = boardEl.querySelector(`[data-n="${n}"]`), vr = $('view').getBoundingClientRect(); if (!slot) return Promise.resolve();
  const tr = slot.getBoundingClientRect(), f = document.createElement('div'); f.className = 'flyer'; f.innerHTML = `<img alt="" src="${thumb(n)}">`; $('view').append(f);
  const a = { x: sr.left - vr.left + sr.width * 0.3, y: sr.top - vr.top + sr.height * 0.18, w: sr.width * 0.4, h: sr.width * 0.3 }, b = { x: tr.left - vr.left, y: tr.top - vr.top, w: tr.width, h: tr.width * 0.75 };
  slot.style.visibility = 'hidden';
  return tw(0.7, (k) => { const e = ease(k), lift = Math.sin(k * Math.PI) * 40; f.style.left = `${a.x + (b.x - a.x) * e}px`; f.style.top = `${a.y + (b.y - a.y) * e - lift}px`; f.style.width = `${a.w + (b.w - a.w) * e}px`; f.style.height = `${a.h + (b.h - a.h) * e}px`; f.style.transform = `rotate(${(1 - e) * -8 + Math.sin(k * 6) * 3}deg)`; })
    .then(() => { f.remove(); slot.style.visibility = ''; }); }

// =====================================================================================================================================================
// The cork board: pinned prints while the child works, and two rows at the end
// =====================================================================================================================================================
const MAG = '<svg class="mag" viewBox="0 0 20 20" aria-label="Checked"><circle cx="8" cy="8" r="5.5"/><path d="M12 12l6 6"/></svg>';
const MARK = { g: '✓', p: '✕', f: '–' };
function drawBoard() { boardEl.className = `board${step === 'result' ? ' full' : ''}`; boardEl.replaceChildren();
  if (step === 'result') { drawResult(); return; }
  for (let n = 1; n <= 8; n++) { const a = ans[n], b = document.createElement(a.pinned ? 'button' : 'div'); b.className = `pp${a.pinned ? ' on' : ' empty'}${pending.has(n) ? ' due' : ''}${openN === n ? ' open' : ''}`; b.dataset.n = n;
    if (a.pinned) { b.innerHTML = `<i class="pin"></i><img alt="" src="${thumb(n)}">${a.clip ? `<img class="clip" alt="" src="${a.clip}">` : ''}<span class="ans">${esc(answerWords(n))}</span>${a.checks.size ? MAG : ''}`;
      b.setAttribute('aria-label', `Photograph ${n}: ${answerWords(n)}`); b.onclick = () => { if (['rail', 'wall', 'photo'].includes(step)) openPhoto(n, { panel: a.clip ? 'dawn' : null }); }; b.onpointerenter = () => voice('chink'); }
    boardEl.append(b); } }
function sentence(group) { const v = group.map(verdict), r = v.filter((x) => x === 'g').length, w = v.filter((x) => x === 'p').length, c = v.filter((x) => x === 'f').length, u = v.filter((x) => x === null).length;
  const parts = []; if (r) parts.push(`right ${TIMES[r]}`); if (w) parts.push(`wrong ${TIMES[w]}`); if (c) parts.push(c === 1 ? 'once nobody can tell' : `${TIMES[c]} nobody can tell`);
  const list = parts.length > 1 ? `${parts.slice(0, -1).join(', ')}${parts.length > 2 ? ',' : ''} and ${parts[parts.length - 1]}` : parts[0] || '';
  const first = group === VERY ? `Spotter was very sure ${TIMES[group.length]}.` : `Spotter was not sure ${TIMES[group.length]}.`;
  return [first, list ? `It was ${list}.` : '', u ? `We did not check ${u === 1 ? 'one of them' : u === group.length ? 'them' : `${NUM[u]} of them`} at dawn.` : ''].filter(Boolean).join(' '); }
const NUM = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight'];
// the brief's last line is said only when the wall shows it: a very sure label that was wrong; otherwise a placeholder of this builder's (in QUESTIONS.md)
const resultWords = () => [sentence(VERY), sentence(NOTSURE), VERY.some((n) => verdict(n) === 'p') ? 'Being very sure did not make it right.' : 'We have not yet found out whether being very sure makes it right.'];
function drawResult() { const card = (n) => { const a = ans[n], v = verdict(n), p = PH[n], truth = known(n) ? (p.truth === 'cannot' ? W.cannot : NAME[p.truth]) : null;
    return `<div class="rc"><i class="pin"></i><div class="pics"><img alt="" src="${thumb(n)}">${a.clip ? `<img alt="" src="${a.clip}">` : ''}</div><div class="sl">${esc(p.label)}. ${sureHTML(p.lamps)}</div>
      <div class="tl">${truth ? `<b>${esc(W.found)}</b> ${esc(truth)}` : `<em>${esc(W.notChecked)}</em>`}${v ? `<i class="mk ${v}">${MARK[v]}</i>` : ''}</div><div class="yl"><b>${esc(W.you)}</b> ${esc(answerWords(n))}</div></div>`; };   // the mark is Spotter's, so it sits between Spotter's label and what was found, and the child's own answer comes after it
  boardEl.innerHTML = `<h4>${esc(W.veryRow)}</h4><div class="row5">${VERY.map(card).join('')}</div><h4>${esc(W.notRow)}</h4><div class="row3">${NOTSURE.map(card).join('')}<div class="rc note"><i class="pin"></i><b>The ranger</b><p>${esc(W.ranger)}</p></div></div>`; }

// =====================================================================================================================================================
// Dawn: the shutter, the window and the places
// =====================================================================================================================================================
let seenDawn = false; const ringEls = {};
// (engagement plan WD-1) the handle is pulled upwards, and the share of the pull is how far the shutter is open and how far the light has changed. A pull let go
// below half springs back; beyond half it finishes by itself. A plain click plays the three seconds as before
let hauling = null;
function dawnTo(e) { H.shutter.set(0.12 + 0.88 * e); applyLook(s, mixLook(NIGHT, DAWN, e), { centre: [H.x + 10, H.z - 4], half: 60 }); SHUT.at = e; }
function handleAt(e) { const k = H.shutter.k; H.shutter.set(0.12 + 0.88 * e); H.shutter.pivot.updateWorldMatrix(true, true); const p = proj(hk.localToWorld(new THREE.Vector3())); H.shutter.set(k); H.shutter.pivot.updateWorldMatrix(true, true); return p; }
function shutterStep() { step = 'shutter'; hk.setOn(true); handleT.hidden = false; layout(); ui({ say: [W.shutter], tray: [] });
  const r = handleT.querySelector('i').getBoundingClientRect(), a = [r.left + r.width / 2, r.top + r.height / 2], p0 = handleAt(0), p1 = handleAt(1), up = Math.max(160, Math.min(a[1] - 20, p0[1] - p1[1]));
  hauling = pull({ view: handleT, hit: () => true, from: a, to: [a[0], a[1] - up], onHint: (k) => { SHUT.shake = [0, -k * up]; }, onProgress: (k, { shake }) => { SHUT.want = k; SHUT.shake = shake; }, onDone: () => openShutter(true) }); }
handleT.onclick = () => openShutter();
// byHand: the shutter is already open and the light has already come
async function openShutter(byHand = false) { if (step !== 'shutter') return; if (hauling) hauling.stop(); hauling = null; SHUT.want = null; SHUT.shake = [0, 0]; if (byHand) { dawnTo(1); glass(false); } step = 'opening'; moved('shutter'); hk.setOn(false); handleT.hidden = true; ui({ say: [], tray: [] }); voice('creak'); beep(420, 0.06);
  seenDawn = true; ambience('dawn-clear', 'reedbeds', { weed: true }); const t = 3 / SPEED;
  const look = byHand ? null : tw(3, (k) => { dawnTo(ease(k)); if (k > 0.6) glass(false); });
  await wait(0.5); await camGo(WINDOW, 2.6, OVER_DESK); await look; void t; windowStep(); }
function windowStep(say = [W.window]) { step = 'window'; rangerNow(true); showRings(true); ui({ say, tray: [] }); }
// where each place is, for its ring, and the view of each visit
const B = R.buildings, J = B.jetty, bank = B.bank, nib = R.animals.nib, dart = R.animals.dart, flash = R.animals.flash, shoal = R.animals.troutRiffle;
const STICK = R.stick || null;
const C6V = () => { const c = R.cameras.C6, dx = 2 - c.x, dz = 39.6 - c.z, n = Math.hypot(dx, dz), u = [dx / n, dz / n], by = B.boardwalk.y; return { c, u, by, v: [c.x + u[0] * 1.35, by, c.z + u[1] * 1.35], dir: Math.atan2(dx, dz) }; };
// where the mink stops at the Footbridge: beside the stick, its nose at the start of the first band
function minkSpot() { const st = R.stick.position, d = R.stick.rotation.y, ax = [Math.cos(d), -Math.sin(d)], off = [Math.sin(d) * -0.35, Math.cos(d) * -0.35]; return [st.x - ax[0] * 0.79 + off[0], st.z - ax[1] * 0.79 + off[1]]; }
// the jetty visit's camera, as offsets from the jetty's end (plan round 1, item 10). The plan's start was eye (-1.2, 2.4, 4.6), aim (2.4, -0.4, 0.4); tuned
// by its rule (pictures r1-jetty-a and r1-jetty-b) so that the planks keep to the lower left, the branch is in the middle and the ranger is whole
const JEYE = [1.8, 2.6, 6.4], JAT = [2.4, 0.3, 0.4];
const VIS = {
  // side on to the measuring stick, so that both its bands and the mink beside them are seen at their true lengths
  footbridge: () => { const st = R.stick.position, mp = minkSpot(); return { ring: [st.x, st.y + 0.3, st.z], eye: [mp[0] + 1.15, st.y + 0.6, mp[1] + 0.55], at: [mp[0], st.y + 0.1, mp[1]], fov: 38 }; },   // close on the mink from the open side, with the stick's bands beside it
  // (plan round 1, item 10: the plan's starting camera, so the branch is the subject and the planks fill no more than the lower left; it was eye
  // [J.end[0] + 1.6, J.y + 1.3, J.z + 3.2], at [J.end[0] + 2.4, J.y + 0.3, J.z + 0.4], fov 40)
  // (?jeye=dx,dy,dz and ?jat=dx,dy,dz try other offsets from the jetty's end, for tuning by the plan's rule)
  jetty: () => { const o = (k, d) => { const q = QS.get(k); const v = q ? q.split(',').map(Number) : d; return v.length === 3 && v.every(Number.isFinite) ? v : d; }, e = o('jeye', JEYE), a = o('jat', JAT);
    return { ring: [J.end[0] + 0.4, 0.1, J.z + 0.2], eye: [J.end[0] + e[0], J.y + e[1], J.z + e[2]], at: [J.end[0] + a[0], J.y + a[1], J.z + a[2]], fov: 38 }; },
  riffle: () => { flash.updateMatrixWorld(true); const h = flash.getWorldPosition(new THREE.Vector3()); /* wherever the kingfisher sits now, on its own perch */ return { ring: [h.x - 0.5, 0.1, h.z + 0.3], eye: [h.x - 0.9, h.y + 0.0, h.z + 0.75], at: [h.x, h.y + 0.15, h.z], fov: 44 }; },
  // the same spot as photograph 7, on the boardwalk in front of the Reedbeds camera, now by daylight
  reedbeds: () => { const q = C6V(); return { ring: [q.v[0], q.by + 0.1, q.v[2]], eye: [q.v[0] - q.u[0] * 0.8, q.by + 0.8, q.v[2] - q.u[1] * 0.8], at: [q.v[0], q.by + 0.12, q.v[2]], fov: 38 }; },   // close above the boardwalk, where the reeds were cleared
  bank: () => { const hl = NEST.hole, pc = NEST.perch, at = [hl[0], hl[1] + 0.1, hl[2] - 0.12]; void pc; return { ring: [hl[0], hl[1], hl[2]], eye: [hl[0] - 1.5, at[1] + 0.12, at[2] + 0.4], at, fov: 38 }; },   // as photograph 8: the hole with its web in the middle, the bare perch above
};
function showRings(on) { ringsEl.replaceChildren(); for (const k of Object.keys(ringEls)) delete ringEls[k]; if (!on) return;
  for (const k of ['riffle', 'footbridge', 'jetty', 'bank', 'reedbeds']) { const v = VIS[k](); RING_AT[k] = new THREE.Vector3(...v.ring); const b = document.createElement('button'); b.className = `ring${visited.has(k) ? ' seen' : ''}${k === 'riffle' || k === 'bank' ? ' up' : ''}`; b.dataset.k = k;   // the Upper Riffle lies just behind the Footbridge and Kingfisher Bank just behind the jetty, so their names sit above their rings
    b.innerHTML = `<i></i><span>${esc(RING_NAME[k])}${visited.has(k) ? ' ✓' : ''}</span>`; b.onclick = () => visit(k); ringsEl.append(b); ringEls[k] = b; } layout(); }
let visitN = 0;
async function visit(k) { if (step !== 'window') return; step = 'gliding'; showRings(false); ui({ say: [], tray: [] }); decide(`visit ${k}`); const again = visited.has(k), me = ++visitN;
  const v = VIS[k](), sec = again ? 1 : 2; applyLook(s, DAWN, { centre: [v.at[0], v.at[2]], half: 30 });
  rangerNow(true);   // (repair 2) fully visible at once
  if (k === 'jetty') { ranger.scale.setScalar(1); ranger.position.set(J.end[0] - 0.45, J.y, J.z - 0.45); ranger.rotation.y = Math.PI / 2 + 0.35; ranger.sit(false); }   // at the end of the jetty, on its far side, turned to the water, at her full size
  await camGo(v, sec, [(CAM.eye[0] + v.eye[0]) / 2, Math.max(CAM.eye[1], v.eye[1]) + 3, (CAM.eye[2] + v.eye[2]) / 2]);
  step = 'visit'; visited.add(k); saveRecord();
  ambience('dawn-clear', { footbridge: 'footbridge', jetty: 'anglersJetty', riffle: 'upperRiffle', reedbeds: 'reedbeds', bank: 'oldBoatDock' }[k], { weed: true });
  ui({ say: [W.visitSay(PLACE[k]), again ? W.twice : ''].filter(Boolean), tray: [btn(W.toHide, 'sun', () => backToHide(k, v))] });
  await SCENES[k](); if (me === visitN && step === 'visit') snapClip(k, v); }
function snapClip(k, v) { if (CLIPS[k]) return; CLIPS[k] = snapNow(s.scene, CAM.eye, CAM.at, CAM.fov); }
const CLIPS = {};
async function backToHide(k, v) { if (step !== 'visit') return; snapClip(k, v); moved('back'); step = 'returning'; ui({ say: [], tray: [] }); resetScenes();
  applyLook(s, DAWN, { centre: [H.x + 10, H.z - 4], half: 60 }); ambience('dawn-clear', 'reedbeds', { weed: true });
  await camGo(DESK_DAWN, visited.size > 1 ? 1.2 : 2, [(CAM.eye[0] + DESK.eye[0]) / 2, CAM.eye[1] + 3, (CAM.eye[2] + DESK.eye[2]) / 2]);
  // the wall changes: each print of this place gets a small dawn photograph of the truth
  const ns = PH.slice(1).filter((p) => p.place === k).map((p) => p.n), diffs = [];
  for (const n of ns) { ans[n].clip = CLIPS[k]; if (thingOf(n) !== PH[n].truth) { pending.add(n); diffs.push(n); } }
  step = 'wall'; drawBoard(); for (const n of ns) { const el = boardEl.querySelector(`[data-n="${n}"] .clip`); if (el) el.classList.add('arrive'); } voice('pin'); saveRecord();
  const say = diffs.map((n) => differs(n, k)); afterWall(say); }
function differs(n, k) { const a = ans[n], t = PH[n].truth, at = AT_PLACE[k], found = t === 'none' ? 'no animal' : lower(t);
  const was = a.answer === 'agree' ? (PH[n].said === 'none' ? 'You agreed that there was no animal.' : `You agreed that this was ${lower(PH[n].said)}.`) : a.answer === 'cannot' ? 'You said that nobody can tell from this picture.' : `You said that this was ${lower(a.choice)}.`;
  return `${was} ${at} we found ${found}.`; }
// after the dawn: the board with the new photographs; when no print waits for a new answer, the board sorts itself into two rows
function afterWall(say = []) { if (pending.size) { step = 'wall'; drawBoard(); ui({ say: [...say, W.repin], tray: [btn(W.lookMore, '', lookAgain)] }); return; }
  result(say); }
async function lookAgain() { if (!['wall', 'result'].includes(step)) return; decide('go and look at another place');   // choosing to look at more places is a decision, like each visit step = 'gliding'; ui({ say: [], tray: [] }); rangerSay.hidden = true;
  const sec = tries > 0 || visited.size ? 1.3 : 2; await camGo(WINDOW, sec, OVER_DESK); windowStep(); }
const DESK_DAWN = { eye: [...DESK.eye], at: [...DESK.at], fov: FOV };

// ---- the five visits ----------------------------------------------------------------------------------------------------------------------------
const homeOf = new Map(); const keepHome = (o) => { if (o && !homeOf.has(o)) homeOf.set(o, { p: o.position.clone(), r: o.rotation.y, v: o.visible }); };
[dart, nib, flash, shoal].forEach(keepHome);
function resetScenes() { for (const [o, h] of homeOf) { o.position.copy(h.p); o.rotation.y = h.r; o.visible = h.v; } branch.visible = false; branchUp = false; branch.rotation.set(0, 1.1, 0); sunFill.visible = false; if (pole) { pole.removeFromParent(); pole = null; }
  if (fishInBill) { fishInBill.removeFromParent(); fishInBill = null; } if (stem) { stem.removeFromParent(); stem = null; }
  ranger.position.set(RANGER_HOME.x, F, RANGER_HOME.z); ranger.rotation.y = RANGER_HOME.turn; ranger.scale.setScalar(RANGER_HOME.scale); ranger.sit(true); ranger.face('smile'); rangerNow(RANGER_HOME.draw); }
let fishInBill = null, stem = null; const prints = [];
// (plan round 1, item 10) the lifted branch drips for 3 seconds: drops fall from the parts of it above the water, each leaving a small ring
function drips(obj, sec) { const pts = []; obj.updateMatrixWorld(true); obj.traverse((o) => { if (o.isMesh) { const p = o.getWorldPosition(new THREE.Vector3()); if (p.y > 0.2) pts.push(p); } });
  if (!pts.length) return Promise.resolve();
  const geo = new THREE.SphereGeometry(0.03, 6, 5), mat = new THREE.MeshBasicMaterial({ color: '#d8eef0', transparent: true, opacity: 0.85 }), live = []; let made = 0;
  return tw(sec, (k) => { const t = k * sec;
    while (made * 0.2 <= t && made * 0.2 < sec - 0.3) { const p = pts[(made * 7) % pts.length], d = new THREE.Mesh(geo, mat); d.position.set(p.x + ((made * 13) % 5 - 2) * 0.03, p.y - 0.04, p.z); d.userData.t0 = made * 0.2; d.userData.y0 = d.position.y; R.group.add(d); live.push(d); made++; }
    for (let i = live.length - 1; i >= 0; i--) { const d = live[i], a = t - d.userData.t0, y = d.userData.y0 - 4.9 * a * a; if (y > 0.02) { d.position.y = y; continue; } R.ring(d.position.x, d.position.z, 0.25); d.removeFromParent(); live.splice(i, 1); } })
    .then(() => { for (const d of live) d.removeFromParent(); geo.dispose(); mat.dispose(); }); }
const sunFill = new THREE.PointLight('#ffe2b8', 9, 5, 1.6); sunFill.visible = false; R.group.add(sunFill);
const SCENES = {
  // the mink slips along the stones beside the measuring stick, and is plainly half its first band long; small paw prints in the mud
  footbridge: async () => { const st = R.stick.position, d = R.stick.rotation.y, ax = [Math.cos(d), -Math.sin(d)], off = [Math.sin(d) * -0.35, Math.cos(d) * -0.35];
    if (!prints.length) for (let i = 0; i < 7; i++) { const q = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.01, 0.06), new THREE.MeshLambertMaterial({ color: '#3a2c20' })); q.position.set(st.x + ax[0] * (-1.4 + i * 0.32) + off[0] + (i % 2) * 0.05, st.y + 0.01, st.z + ax[1] * (-1.4 + i * 0.32) + off[1]); R.group.add(q); prints.push(q); }
    const mp = minkSpot(); sunFill.position.set(mp[0] + 0.5, st.y + 0.9, mp[1] + 0.45); sunFill.intensity = 6; sunFill.visible = true;   // a little early sun under the bridge, so that the dark mink reads against the grass
    dart.visible = true; dart.position.set(st.x - ax[0] * 1.6 + off[0], st.y, st.z - ax[1] * 1.6 + off[1]); await dart.goTo(st.x - ax[0] * 0.79 + off[0], st.z - ax[1] * 0.79 + off[1], 0.8); voice('patter'); dart.look(CAM.eye[0], CAM.eye[2]); },
  // the ranger hooks the dark shape with a pole and lifts the end of a mossy branch out of the water
  jetty: async () => { branch.visible = true; branch.rotation.set(0, 1.1, 0); pole = rake(R.group, [ranger.position.x + 0.35, J.y + 0.9, ranger.position.z - 0.1], { turn: 1.6 }); pole.rotation.z = -1.0; ranger.point(branch.position.x, 0, branch.position.z);
    await tw(1.5, (k) => { const e = ease(k); branch.rotation.x = -0.45 * e; branch.rotation.z = 0.3 * e; branch.position.y = -1.1 + 1.9 * e; pole.rotation.z = -1.0 + 0.35 * e; }); R.ring(branch.position.x, branch.position.z, 1.2); voice('plop'); drips(branch, 3); branchUp = true; },   // (closing the open items, item E) now it answers a click
  // trout flick over the stones, and the kingfisher dives from its branch and comes up with a fish
  riffle: async () => { flash.visible = true; shoal.position.set(flash.position.x - 0.3, -0.3, flash.position.z + 0.2); const h = flash.position.clone(), w = [h.x + 0.1, 0.0, h.z + 0.25];
    await wait(0.6); voice('kingfisher'); await tw(0.35, (k) => { flash.position.set(h.x + (w[0] - h.x) * k, h.y + (w[1] - h.y) * k * k, h.z + (w[2] - h.z) * k); flash.body.rotation.x = k * 1.2; });
    R.ring(w[0], w[2], 0.8); voice('plop'); fishInBill = A.trout(flash.head, [0, -0.02, 0.14], { turn: Math.PI / 2, scale: 0.4 });
    await tw(0.6, (k) => { flash.position.set(w[0] + (h.x - w[0]) * k, w[1] + (h.y - w[1]) * Math.sqrt(k), w[2] + (h.z - w[2]) * k); flash.body.rotation.x = 1.2 * (1 - k); }); flash.body.rotation.x = 0; voice('rise'); },
  // the water vole sits up on the boardwalk's edge and eats a reed
  reedbeds: async () => { const q = C6V(); sunFill.position.set(q.v[0] - q.u[0] * 0.3, q.by + 1.0, q.v[2] - q.u[1] * 0.3); sunFill.intensity = 4; sunFill.visible = true; nib.visible = true; nib.position.set(...q.v); nib.rotation.y = q.dir + Math.PI / 2 + 0.25; stem = reedStem(nib.head, [0, -0.08, 0.1]); await wait(0.4); await nib.act(); await nib.act(); },
  // the perch is empty and a spider's web hangs across the nest hole; only a faint wind
  bank: async () => { const hl = NEST.hole; sunFill.position.set(hl[0] - 0.9, hl[1] + 0.5, hl[2] + 0.3); sunFill.intensity = 5; sunFill.visible = true; await wait(1.2); },
};

// =====================================================================================================================================================
// The result: the board sorts itself into two rows, Florence reads it, and the ranger speaks
// =====================================================================================================================================================
async function result(say = []) { step = 'sorting'; ui({ say: [], tray: [] }); await rangerFade(false); await camGo(BOARD_VIEW, seenResult ? 0.8 : 1.6); step = 'result'; seenResult = true; drawBoard(); chime();
  boardEl.querySelectorAll('.rc').forEach((c, i) => { c.style.animationDelay = `${i * 0.08}s`; c.classList.add('in'); });
  ui({ say: [...say.filter(Boolean).slice(0, 1), ...resultWords()], tray: [btn(W.again, '', tryAgain), btn(W.nextW, 'sun', () => alive2())] });
  ranger.wave && ranger.wave(); voice('hello'); pile(true); saveRecord(); tell('end'); jingleOnce(); }
const closingTray = () => [btn(W.again, '', tryAgain), FRAMED && NEXT ? btn(NEXT, 'sun', () => { moved('map'); tell('next'); }) : btn(W.map, 'sun', () => { moved('map'); tell('next'); mapPressed = true; })];
// (BACKLOG-PLAN.md 4.2, item 2) "Where was anything alive?": the eight prints slide from the wall to a strip of the river, each to its camera's place,
// from the Upper Riffle on the left; the child clicks the part where the cameras saw nothing alive. It never blocks: after two other clicks Florence
// shows the pool.
const STRIP_AT = { 4: 0.08, 5: 0.17, 2: 0.33, 1: 0.5, 8: 0.58, 3: 0.72, 6: 0.81, 7: 0.95 };   // along the river, by each camera's row in reserve/layout.js
const STRIP_PART = { riffle: [0.02, 0.24], footbridge: [0.25, 0.42], pool: [0.65, 0.88] };
const PAW = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="15" r="5"/><circle cx="5.5" cy="9" r="2.4"/><circle cx="10" cy="5.5" r="2.4"/><circle cx="14" cy="5.5" r="2.4"/><circle cx="18.5" cy="9" r="2.4"/></svg>';
const LIVING = (t) => !!t && !['none', 'cannot', 'branch'].includes(t);
async function alive2() { if (step !== 'result') return; step = 'strip'; moved('strip'); ui({ say: [], tray: [] });
  const wrap = document.createElement('div'); wrap.className = 'rstrip'; wrap.style.setProperty('--mine', MINE[COLOUR] || '#16a3a3');
  wrap.innerHTML = `<svg class="rwater" viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 40 C 160 10, 300 80, 480 50 S 800 20, 1000 60 L 1000 100 C 820 80, 640 120, 480 95 S 160 70, 0 92 Z"/></svg>`;
  view.append(wrap); const W0 = wrap.clientWidth;
  const plates = {}; for (const [k, [a, b]] of Object.entries(STRIP_PART)) { const pl = btn(W.parts[k], 'sun rpart', () => pick(k)); pl.style.left = `${a * 100}%`; pl.style.width = `${(b - a) * 100}%`; pl.dataset.part = k; wrap.append(pl); plates[k] = pl; }
  const prints = {}; const br = boardEl.getBoundingClientRect(), wr = wrap.getBoundingClientRect();
  for (let n = 1; n <= 8; n++) { const e = document.createElement('div'); e.className = 'rprint'; const t = thingOf(n); e.innerHTML = `<img alt="" src="${thumb(n)}">${LIVING(t) ? `<i class="paw">${PAW}</i>` : ''}`; e.style.left = `${STRIP_AT[n] * 100}%`; wrap.append(e); prints[n] = e;
    const slot = boardEl.querySelector(`[data-n="${n}"]`), sr = (slot || boardEl).getBoundingClientRect(), er = e.getBoundingClientRect();
    e.animate([{ transform: `translate(${sr.left + sr.width / 2 - (er.left + er.width / 2)}px, ${sr.top + sr.height / 2 - (er.top + er.height / 2)}px) scale(0.8)` }, { transform: 'none' }], { duration: 900, delay: n * 70, easing: 'cubic-bezier(.3,.7,.3,1)', fill: 'backwards' }); }
  void br; void wr; void W0;
  boardEl.classList.add('dimmed'); says([W.stripAsk]);
  let others = 0, done = false; window.wild.strip = { asked: true, others: 0, chosen: null };
  const partPrints = (k) => Object.keys(STRIP_AT).map(Number).filter((n) => STRIP_AT[n] >= STRIP_PART[k][0] && STRIP_AT[n] <= STRIP_PART[k][1]).map((n) => prints[n]);
  const finish = async (words) => { if (done) return; done = true; for (const pl of Object.values(plates)) pl.setAttribute('aria-disabled', 'true'); plates.pool.classList.add('chosen'); point(partPrints('pool'));
    window.wild.strip.chosen = 'pool'; says(words); await new Promise((go) => setTray([btn(W.nextW, 'sun', go)])); point(null); wrap.remove(); await findingStep(); boardEl.classList.remove('dimmed'); };
  function pick(k) { if (done || step !== 'strip') return;
    if (k === 'pool') { chime(); finish([W.poolYes(seenBranch())]); return; }
    others++; window.wild.strip.others = others; beep(300, 0.08, 'sine', 0.05); point(partPrints(k)); plates[k].setAttribute('aria-disabled', 'true');
    if (others >= 2) { finish([W.showPool, W.poolYes(seenBranch())]); return; }
    says([W.notHere[k], W.stripAsk]); } }
const seenBranch = () => visited.has('jetty') || ans[3].clip != null;
async function findingStep() { step = 'finding'; saveRecord(); const rec = readRecord(), did = recChecks(rec), mink = did.mink ? 1 : 0, br = did.branch ? 1 : 0;
  await findingFlow({ part: 'cameras', rec, scene: { s, R, applyLook, reserveLook, wait: (sec) => wait(sec) }, say: says, tray: (els) => setTray(els), button: btn,
    colour: MINE[COLOUR] || '#16a3a3', from: boardEl, sayWords: [W.foundA, W.foundB[`${mink}${br}`], W.foundU], ranger: W.rangerQ });
  step = 'result'; ui({ say: resultWords(), tray: closingTray() }); }
let jingled = false, mapPressed = false; const jingleOnce = () => { if (!jingled) { jingled = true; setTimeout(() => { jingle(); bright(); }, 500); } };
async function tryAgain() { if (step !== 'result') return; tries++; decide('look at the photographs again'); rangerSay.hidden = true; step = 'gliding'; ui({ say: [], tray: [] }); await camGo(DESK_DAWN, 1); rangerFade(true);
  step = 'wall'; drawBoard(); ui({ say: [W.pick], tray: [btn(W.lookMore, '', lookAgain), FRAMED && NEXT ? btn(NEXT, 'sun', () => { moved('map'); tell('next'); }) : btn(W.map, 'sun', () => { moved('map'); tell('next'); mapPressed = true; })] }); }

// ---- the pile of evidence in the top right: four small pictures; the photograph fills in when this level is done (not a score, no numbers) ----
const evid = document.createElement('div'); evid.className = 'evid'; evid.setAttribute('role', 'img');
{ const pics = ['<rect x="4" y="6" width="22" height="18" rx="3"/><circle cx="15" cy="15" r="5"/>', '<ellipse cx="15" cy="19" rx="6" ry="5"/><circle cx="8" cy="10" r="2.6"/><circle cx="13" cy="7" r="2.6"/><circle cx="18" cy="7" r="2.6"/><circle cx="23" cy="10" r="2.6"/>', '<path d="M11 4h8M12 4v17a3 3 0 0 0 6 0V4"/><path d="M12 14h6"/>', '<path d="M4 8l7-3 8 3 7-3v18l-7 3-8-3-7 3z"/><path d="M11 5v18M19 8v18"/>'];
  evid.innerHTML = pics.map((d) => `<svg viewBox="0 0 30 30" aria-hidden="true">${d}</svg>`).join(''); const top = document.querySelector('.top'); if (top) top.insertBefore(evid, $('label')); }
const pile = (done) => { evid.classList.toggle('one', !!done); evid.setAttribute('aria-label', done ? 'Your evidence: the photographs' : 'Your evidence: none yet'); };
pile(false);

// =====================================================================================================================================================
// Aliveness, the frame, and the start
// =====================================================================================================================================================
// (repair 2) the box of the ranger's visible meshes in pixels of the picture; cut when she is at least partly in the picture and a side of the box is
// less than 8 pixels from an edge of the picture, or under the top bar's row of small pictures (the evidence pile)
function rangerBox() { const W = view.clientWidth, H = view.clientHeight, vr = view.getBoundingClientRect(); let l = Infinity, t = Infinity, r = -Infinity, b = -Infinity, any = false;
  const shown = (o) => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
  ranger.updateMatrixWorld(true); cam.updateMatrixWorld();
  ranger.traverse((o) => { if (!o.isMesh || !o.geometry || !shown(o)) return; if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); const bb = o.geometry.boundingBox;
    for (const x of [bb.min.x, bb.max.x]) for (const y of [bb.min.y, bb.max.y]) for (const z of [bb.min.z, bb.max.z]) { const p = proj(o.localToWorld(new THREE.Vector3(x, y, z))); if (p[2] > 1) continue; any = true; l = Math.min(l, p[0]); r = Math.max(r, p[0]); t = Math.min(t, p[1]); b = Math.max(b, p[1]); } });
  const visible = any && r > 0 && l < W && b > 0 && t < H;
  const ev = document.querySelector('.top .evid'), er = ev ? ev.getBoundingClientRect() : null, evb = er && er.width > 0 && getComputedStyle(ev).visibility !== 'hidden' ? { l: er.left - vr.left, r: er.right - vr.left, b: er.bottom - vr.top } : null;
  const underBar = !!(visible && evb && l < evb.r && r > evb.l && t < evb.b);
  const cut = visible && (l < 8 || t < 8 || r > W - 8 || b > H - 8 || underBar);
  const sl = screen.getBoundingClientRect().left - vr.left, R1 = (v) => Math.round(v);
  return { visible, cut, underBar, left: R1(l), top: R1(t), right: R1(r), bottom: R1(b), width: W, height: H, toScreen: R1(sl - r), rangerx: RANGER_X, scale: ranger.scale.x, drawnAtDesk: RANGER_HOME.draw }; }
const life = alive(s, R); life.add(spot);
board.act = () => { voice('chink'); boardEl.classList.remove('jig'); void boardEl.offsetWidth; boardEl.classList.add('jig'); return Promise.resolve(); }; life.add(board);
scr.act = () => { beep(1500, 0.02, 'square', 0.02); scr.setGlow(openN ? 1.25 : 0.6); setTimeout(() => glass(!!openN), 220); return Promise.resolve(); }; life.add(scr);
// (closing the open items, 9 December, item E) the lifted branch at the jetty at dawn is a toy, never a button (no outline, no yellow fill, no pointer
// hand). At a click, once per click and not again while it runs: a plop at the click and one more 0.3 seconds later; the branch dips 0.04 radians about
// the end that is held (the higher end of its long log), turning about a level line through that end square to the log, and comes back, as one smooth
// movement out and back over 0.6 seconds (the sine of the time); and the level's own drips (the code that makes the branch drip when it is lifted) are
// called for 0.6 seconds, so nothing new is drawn. It answers only while the jetty at dawn is on show and the branch is lifted.
branch.act = async () => { if (branchBusy || !branchUp || step !== 'visit' || !branch.visible) return; branchBusy = true; branchCount.acts++;
  branchCount.sounds++; voice('plop'); wait(0.3).then(() => { branchCount.sounds++; voice('plop'); });
  branch.updateMatrixWorld(true); const dir = new THREE.Vector3(Math.sin(0.6), 0, Math.cos(0.6)), e1 = branch.localToWorld(dir.clone().multiplyScalar(2.1)), e2 = branch.localToWorld(dir.clone().multiplyScalar(-2.1));   // the long log's two ends (reserve/machines.js sunkenBranch)
  const par = branch.parent, [hi, lo] = e1.y >= e2.y ? [e1, e2] : [e2, e1], hiP = par.worldToLocal(hi.clone()), loP = par.worldToLocal(lo.clone());
  const axis = new THREE.Vector3().subVectors(loP, hiP).cross(new THREE.Vector3(0, 1, 0)).normalize(); if (loP.clone().sub(hiP).applyAxisAngle(axis, 0.04).y > loP.y - hiP.y) axis.negate();   // turned so that the low end goes down
  const p0 = branch.position.clone(), q0 = branch.quaternion.clone(), qr = new THREE.Quaternion();
  drips(branch, 0.6);
  await tw(0.6, (k) => { if (!branchUp) return; branchDip = Math.sin(k * Math.PI) * 0.04; qr.setFromAxisAngle(axis, branchDip); branch.quaternion.copy(qr).multiply(q0); branch.position.copy(p0).sub(hiP).applyQuaternion(qr).add(hiP); });
  if (branchUp) { branch.position.copy(p0); branch.quaternion.copy(q0); } branchDip = 0; branchBusy = false; };
life.add(branch);
s.tick = (t, dt) => { R.tick(t, dt); spot.tick(t, dt); if (SHUT.want !== null && SHUT.want !== SHUT.at) dawnTo(SHUT.want); };
setScene(s); start();

window.wild = { get step() { return step; }, record: () => { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } }, counts, decisions: decisionLog,
  get open() { return openN; }, get panel() { return panel; },
  // (repair 1) each label's place and what it touches, the figure's size, the milliseconds since its size last changed, and how the page was laid out
  guideFit: () => ({ fw: guideDim && guideDim.fw, fh: guideDim && guideDim.fh, ms: Math.round(performance.now() - guideSized), page: P && openN && P.guide[PH[openN].guide] ? P.guide[PH[openN].guide].fit : null, labels: guideFit }),
  rangerBox, answers: () => Object.fromEntries(Object.entries(ans).map(([n, a]) => [n, { answer: a.answer, choice: a.choice, checks: [...a.checks], pinned: a.pinned, clip: !!a.clip }])),
  visited: () => [...visited], pending: () => [...pending], florence: () => $('say').innerText, verdicts: () => PH.slice(1).map((p) => verdict(p.n)), get ready() { return !!P; }, get mapPressed() { return mapPressed; },
  // every picture drawn at load, for checking them one by one
  pictures: () => { const o = {}; for (let n = 1; n <= 8; n++) { o[`p${n}`] = P.photos[n].main; P.photos[n].next.forEach((u, i) => { o[`p${n}-next${i + 1}`] = u; }); } for (const [k, g] of Object.entries(P.guide)) o[`guide-${k}`] = g.url; for (const [k, u] of Object.entries(P.icons)) o[`icon-${k}`] = u; return o; } };

// (closing the open items, 9 December, item G) the proof of the toys. window.wild.toys() lists each toy on show now with a point on it in pixels of the
// page that a real click reaches: the toy is the first thing the pointer's ray meets there, nearer than the water, and nothing on the page lies over the
// picture there. window.wild.toyState(name) gives how many times its act() has started, how many sounds that act() has called, and its moving value
const toyShown = (o) => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
const toyOwner = (o) => { for (let q = o; q; q = q.parent) if (q.look || q.act || q.userData?.animal || q.userData?.person) return q; return null; };
const toyBlocks = (h) => { const o = h.object; if (!o.isMesh || !toyShown(o)) return false; return [].concat(o.material || []).some((m) => m.visible !== false && !(m.transparent && m.opacity < 0.35)); };
function toyPoint(obj, scene) { if (!obj || !toyShown(obj)) return null; obj.updateMatrixWorld(true); cam.updateMatrixWorld(); const b = new THREE.Box3().setFromObject(obj); if (b.isEmpty()) return null;
  const cr = canvas.getBoundingClientRect(), pj = (v) => { const q = v.clone().project(cam); return [cr.left + (q.x + 1) / 2 * cr.width, cr.top + (1 - q.y) / 2 * cr.height, q.z]; };
  const cs = []; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const p = pj(new THREE.Vector3(x, y, z)); if (p[2] < 1) cs.push(p); } if (!cs.length) return null;
  const c = pj(b.getCenter(new THREE.Vector3())), x0 = Math.max(cr.left + 2, Math.min(...cs.map((p) => p[0]))), x1 = Math.min(cr.right - 2, Math.max(...cs.map((p) => p[0]))), y0 = Math.max(cr.top + 2, Math.min(...cs.map((p) => p[1]))), y1 = Math.min(cr.bottom - 2, Math.max(...cs.map((p) => p[1])));
  if (x1 < x0 || y1 < y0) return null;
  const pts = []; for (let i = 0; i <= 8; i++) for (let j = 0; j <= 8; j++) pts.push([x0 + (x1 - x0) * i / 8, y0 + (y1 - y0) * j / 8]); pts.sort((a, d) => Math.hypot(a[0] - c[0], a[1] - c[1]) - Math.hypot(d[0] - c[0], d[1] - c[1]));
  const rc = new THREE.Raycaster(), v2 = new THREE.Vector2(), ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), gp = new THREE.Vector3(), water = R.water && R.water.mesh;
  for (const [x, y] of pts) { if (document.elementFromPoint(x, y) !== canvas) continue; v2.set((x - cr.left) / cr.width * 2 - 1, -((y - cr.top) / cr.height) * 2 + 1); rc.setFromCamera(v2, cam);
    const own = rc.intersectObject(obj, true).find(toyBlocks); if (!own || toyOwner(own.object) !== obj) continue;   // as reserve/alive.js finds whose answer counts
    const first = rc.intersectObjects(scene.children, true).find(toyBlocks); if (!first || first.distance < own.distance - 1e-4) continue;
    const w = water ? rc.intersectObject(water, false)[0] : null, gd = w ? w.distance : rc.ray.intersectPlane(ground, gp) ? rc.ray.origin.distanceTo(gp) : Infinity; if (gd < own.distance) continue;
    return { x: Math.round(x), y: Math.round(y) }; } return null; }
const TOYS = { branch: { c: branchCount, on: () => branchUp && step === 'visit' && toyShown(branch), point: () => toyPoint(branch, s.scene), value: () => branchDip, rest: () => 0, amp: 0.04, sec: 0.6 } };
window.wild.toys = () => Object.entries(TOYS).filter(([, t]) => t.on()).map(([name, t]) => { const p = t.point(); return { name, x: p ? p.x : null, y: p ? p.y : null }; });
window.wild.toyState = (name) => { const t = TOYS[name]; if (!t) return null; return { acts: t.c.acts, sounds: t.c.sounds, value: +(+t.value()).toFixed(5), rest: +(+t.rest()).toFixed(5), amp: t.amp, sec: t.sec }; };

// ---- the sample answers of the brief, for ?at= ------------------------------------------------------------------------------------------------
const SAMPLE = { 1: ['agree'], 2: ['else', 'mink', ['guide']], 3: ['agree'], 4: ['agree'], 5: ['agree'], 6: ['cannot', null, ['compare']], 7: ['else', 'vole', ['guide']], 8: ['agree'] };
const fill = () => { for (const [n, [a, c, ch]] of Object.entries(SAMPLE)) { ans[n].answer = a; ans[n].choice = c || null; ans[n].pinned = true; (ch || []).forEach((k) => ans[n].checks.add(k)); } };

// the pictures are drawn on the first picture after the page has its size, then the level begins
requestAnimationFrame(() => requestAnimationFrame(async () => {
  P = makePhotos({ s, R, applyLook, NIGHT, DAWN, nest: NEST }); applyLook(s, NIGHT, { centre: [H.x, H.z], half: 40 }); ambience('night', 'hide', { weed: true });
  drawRail(); drawScreen(); drawBoard(); glass(false); discGlass(DISCOVERIES, { slip: 'right' });
  if (!AT) { step = 'rail'; ui({ say: [W.start], tray: [] }); return; }
  if (AT === 'photo') { const n = Math.min(8, Math.max(1, +QS.get('photo') || 2)); openPhoto(n); check(n, 'guide'); return; }   // ?photo=N opens another photograph's field guide (for the pictures of each guide page)
  oriented = true; fill(); drawRail(); drawBoard();
  if (AT === 'shutter') { shutterStep(); return; }
  seenDawn = true; H.shutter.set(1); applyLook(s, DAWN, { centre: [H.x + 10, H.z - 4], half: 60 });
  if (AT === 'window') { camSet(WINDOW); windowStep(); return; }
  if (AT.startsWith('visit-')) { camSet(WINDOW); windowStep(); visit(AT.slice(6)); return; }
  for (const k of ['jetty', 'footbridge', 'riffle']) { visited.add(k); }
  for (const [k, v] of [['jetty', 'jetty'], ['footbridge', 'footbridge'], ['riffle', 'riffle']]) CLIPS[k] = P.photos[k === 'jetty' ? 3 : k === 'footbridge' ? 2 : 4].next[0];
  for (let n = 1; n <= 8; n++) if (PH[n].place && visited.has(PH[n].place)) { ans[n].clip = CLIPS[PH[n].place]; if (thingOf(n) !== PH[n].truth) pending.add(n); }
  if (AT === 'wall') { step = 'wall'; drawBoard(); afterWall([differs(3, 'jetty')]); return; }
  if (AT === 'result') { ans[3].answer = 'else'; ans[3].choice = 'branch'; pending.clear(); result(); }
}));
