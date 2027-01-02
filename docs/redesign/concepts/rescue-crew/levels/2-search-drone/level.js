// Search Drone, level 2 of Rescue Crew (BRIEF.md), built on the shared valley (../../valley/), the level kit and the shared modules (instruct,
// discovery, pressable). The child flies Scout over Larch Wood to its five marks, looks low in the heat picture and the camera picture, takes
// photographs, and sends the sled team; the family is found at Heron Hut, and the result is seen from high above with the sled's real tracks.
// Every sentence comes from BRIEF.md or ../../WORDS-WRITTEN.md (W numbers); sentences made from the brief's own patterns, and the ones that are
// missing, are listed in ../../game/NEW-WORDS.md. Every time and outcome comes from ../../valley/day.js (search).
import { $, btn, says, setTray, setPlace } from '../../../level-kit/shell.js';
import { THREE, setScene, start, QS, tw, cam, view, SPEED, ease } from '../../../level-kit/stage.js';
import { beep, chime, jingle } from '../../../level-kit/sound.js';
import { pages, hold, point, ghost } from '../../../instruct/instruct.js';
import { glass, found } from '../../../discovery/discovery.js';
import { cornerButton } from '../../../pressable/pressable.js';
import { DISCOVERIES } from '../../valley/discoveries.js';
import * as record from '../../valley/record.js';
import { search, SEARCH, clock, hm } from '../../valley/day.js';
import { note, slip, sourceCard, photo, portrait, lamps } from '../../valley/cards.js';
import { speakable } from '../../../explorer/speak.js';
import { clickLevel, instructOff } from '../../valley/click.js';
import { SOUND } from '../../valley/valley-sound.js';
import { alive } from '../../valley/alive.js';
import { heightAt } from '../../valley/layout.js';
import { heldBreath, bright, hushed, opened } from '../../valley/tune.js';
import { slow } from '../../../engage/breath.js';
import { reduced, unitFor } from '../../../engage/base.js';
import { makeScene, MARKS, START, FOOT } from './scene.js';

const PART = '2-search-drone', AT = QS.get('at'), NEXT = QS.get('next'), FRAMED = window.parent !== window;
setPlace({ number: 11, town: 'Rescue Crew', level: 'Search Drone', label: '' });
const H = heightAt, V3 = (x, y, z) => new THREE.Vector3(x, y, z), clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// ---- the words: the brief's own, and the writer's (W numbers in ../../WORDS-WRITTEN.md) ------------------------------------------------------
const W = {
  p1: 'Grandma Bea and two children went walking early and have not come back to their car. They will be sheltering somewhere.',
  p2: 'Scout has flown over once and left five marks.',
  p3: 'Scout has printed a slip. Click it to read it.',
  slip: 'Send the sled team to mark 1, the allotments.', slipSure: '3 people. Very sure.',
  source: 'From Scout’s heat camera, 9:50. Scout saw one large warm shape and three upright shapes.',
  commander: 'You are the commander. You can let the sled team go, look first with Scout, or send the team somewhere else.',
  go: 'Go ahead', look: 'Look first', change: 'Change it',
  changeSay: 'Click the mark you want to send the team to. You have not looked at any of them yet.',
  fly: 'Click a yellow ring and Scout will fly there. Each flight uses one cell of the battery.',
  empty: 'Scout flies to the marks. Click a yellow ring.',
  footCap: 'Three sets of footprints, one large and two small, going west.',
  foot: 'Scout’s heat camera cannot see footprints. Your eyes can. Fresh snow has covered them beyond the brook, but they were going west.',
  nudge: 'Did you see the tracks in the snow by the car park, in the camera picture?',
  compareBtn: 'Compare the two ways',
  compare: 'The pale blue line is Scout’s order: most sure first. The cream line is where the footprints lead.',
  low1: 'Hold the mouse button down on the ring to bring Scout lower.', low2: 'You can also click Go lower.',
  // PROUD-PLAN item 24, from WORDS-WRITTEN.md "Proud test, round 1": in the band from the moment Scout is low until the child chooses
  lowLook: 'You can look at both pictures, the heat picture and the camera picture. Then decide what the sled team should do.',
  goLower: 'Go lower', photo: 'Take a photograph', heatPic: 'Heat picture', camPic: 'Camera picture',
  send: 'Send the sled team here', nobody: 'Nobody needs help here', checked: 'Checked',
  jas: 'We are fine! We saw a grandma and two children walking towards Heron Hut at about 8 o’clock.',
  // what each mark says on its sign (BRIEF.md, "The five marks")
  sign: { 1: '3 people. Very sure.', 2: '3 people. Fairly sure.', 3: 'Something warm. Not sure.', 4: '2 people. Very sure.', 5: 'Something warm. Not sure.' },
  // what a trip found and what it cost: the brief gives 1 and 2; 4 and 5 follow its pattern (NEW-WORDS)
  trip: { 1: 'The team found three scarecrows and a warm compost heap. Scout was very sure, and it was not so. That trip took 20 minutes.', 2: 'The team found three deer. That trip took 40 minutes.',
    4: 'The team found Jas and Ravi with their sledge. That trip took 20 minutes.', 5: 'The team found warm water steaming out of a pipe, with a heron standing beside it. That trip took 20 minutes.' },
  family: (t) => `There they are. Grandma Bea, Tobi and Lila are warm and well. The sled team reached them at ${t}.`,
  // a photograph's line of words: the brief gives mark 1 in the camera picture; the rest are made from its descriptions (NEW-WORDS)
  cap: { cam: { 1: 'Mark 1: three scarecrows and a compost heap.', 2: 'Mark 2: three deer under the firs.', 3: 'Mark 3: three pairs of boots and a sledge by the door, and Grandma Bea at the window.', 4: 'Mark 4: Jas and Ravi with their sledge.', 5: 'Mark 5: warm water steaming out of a pipe, and a heron.' },
    heat: { 1: 'Mark 1: one big round glow and no person shapes.', 2: 'Mark 2: three long glows on four legs.', 3: 'Mark 3: a soft glow at the chimney and a faint glow behind one window.', 4: 'Mark 4: two bright upright glows.', 5: 'Mark 5: a long warm streak.' } },
  wasted: (n) => (n === 1 ? 'The sled team made 1 trip that was not needed.' : `The sled team made ${n} trips that were not needed.`),   // NEW-WORDS for 0 and 2
  reached: (t) => `The family were reached at ${t}.`,
  where: { 1: 'the scarecrows', 2: 'the deer', 4: 'Jas and Ravi', 5: 'the warm drain' },
  result: (r) => { const w = r.trips.filter((t) => t.wasted).map((t) => W.where[t.mark]); const t = clock(r.family);
    if (!w.length) return `The team went straight to the hut. ${W.reached(t)}`;                                                    // NEW-WORDS
    if (w.length === 1) return `The team went to ${w[0]} first, and then to the hut. ${W.reached(t)}`;
    return `The team went to ${w.slice(0, -1).join(', then to ')} first, then to ${w[w.length - 1]}, and then to the hut. ${W.reached(t)}`; },   // NEW-WORDS
  markLine: 'Sled in the right places',
  w5: 'The things with a dashed ring round them are worth another look, and you do not have to do anything about them.',
  inspect: { 1: 'Scout was very sure about the allotments. The heap was warm and the scarecrows were shaped like people.',
    3: 'Scout was not sure about the hut. The snow on the roof hid most of the warmth. The boots by the door were something only you could notice.',
    4: 'Scout was very sure about Sledging Hill, and it was right. Jas and Ravi did not need help, and they knew where the family had gone.' },
  tryAgain: 'Fly the search again', finish: 'Finish', playAgain: 'Play again',
  again: 'Let us go back to ten o’clock. The marks are as Scout left them. This time Scout flies twice as fast.',
  endTick: 'Scout found five warm things in a few minutes. You found out which one was the family, and the sled team went straight there.',
  endOther: 'The family are home. Scout’s marks sent the team to the wrong place first. You can come back and fly the search again at any time.',
  noon: 'It is nearly noon. Captain Ife wants you at the Snow Table.',
  mapWords: 'Valley map',                                                                                                           // W1
  battery: (n) => `Battery cells: ${n} of 4`,                                                                                       // W12
};
const LAMPS = { 1: 3, 2: 2, 3: 1, 4: 3, 5: 1 };

// ---- the counts (BUILDER-RULES.md section 8) ------------------------------------------------------------------------------------------------
const T0 = performance.now(), C = { moveOn: 0, decisions: 0, pages: 0, longestWait: 0, firstAction: null }; let busyAt = 0;
const acted = () => { if (C.firstAction == null) C.firstAction = +((performance.now() - T0) / 1000).toFixed(1); };
const busy = (on) => { if (on) busyAt = performance.now(); else if (busyAt) { C.longestWait = Math.max(C.longestWait, +((performance.now() - busyAt) / 1000).toFixed(1)); busyAt = 0; } };
const decide = () => { C.decisions++; acted(); };
document.addEventListener('click', (e) => { if (e.target.closest('[data-instruct]')) C.pages++; }, true);

// ---- the scene ---------------------------------------------------------------------------------------------------------------------------
const X = makeScene(), { s, V, P } = X;
const life = alive(s, V); life.add(X.scout.root, 'scout');
SOUND.ambience('wood');
const C0 = { eye: X.CAM.eye.clone(), at: X.CAM.at.clone(), fov: X.CAM.fov };   // the low look at the car park where the level opens
const FOOTMID = [(FOOT.from[0] + FOOT.to[0]) / 2, (FOOT.from[1] + FOOT.to[1]) / 2];
const FOOTCAM = { eye: V3(FOOTMID[0] + 1.2, H(...FOOTMID) + 4.6, FOOTMID[1] + 4.2), at: V3(FOOTMID[0] - 0.4, H(...FOOTMID), FOOTMID[1] + 0.6), fov: 46 };

// ---- the state of the search --------------------------------------------------------------------------------------------------------------
const ST = {
  step: 'start', steps: [], at: 0, hover: null, low: false, lowK: 0, holding: null, lowing: false, demo: false, cam: 'anim', busy: false,
  runFlights: 0, flights: [], photos: {}, photoList: [], pins: [], footprints: false, everFoot: false, compare: false, checked: new Set(),
  nudged: false, lowSeen: false, jas: false, evidence: false, answer: null, tries: [], showing: -1, w5said: false, clockM: SEARCH.start,
  firstDone: record.has('search') && !!record.get('search').first, firstAnswer: record.has('search') ? record.get('search').firstAnswer : null, tripPics: [], roundN: 0,
};
const R = () => search(ST.steps);
const fast = () => ST.tries.length > 0;

// ---- the layer over the picture ----------------------------------------------------------------------------------------------------------
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined && text !== null) e.textContent = text; return e; };
const layer = el('div', 'sd-layer'); layer.id = 'sd'; view.append(layer);
const left = el('div', 'sd-left'); $('say').before(left);
const setLeft = (els) => left.replaceChildren(...els);
const say = (ps) => { says(ps); };
const HOLD = { say: (ps) => { junoHide(); say(ps); }, tray: (els) => setTray(els), button: (l, c, f) => btn(l, c, f) };
const PAGEOPTS = (seen, extra = {}) => ({ say: (ps) => say(ps), tray: (els) => setTray(els), button: (l, c, f) => btn(l, c, f), seen, ...extra });

// Juno: a round portrait at the lower left of the picture, the clock on her tablet, and her bubble
const juno = el('div', 'sd-juno'); juno.append(portrait('juno', 120)); const tablet = el('div', 'sd-tablet'); const tabT = el('span', 'sd-time', clock(SEARCH.start)); tablet.append(tabT); juno.append(tablet); layer.append(juno);
const junoB = el('div', 'rc-paper sd-junob'); junoB.hidden = true; layer.append(junoB); let junoAt = 0;
function junoSay(words) { SOUND.radio(); junoB.replaceChildren(el('span', '', words)); junoB.hidden = false; junoAt = performance.now(); juno.classList.add('talk'); setTimeout(() => juno.classList.remove('talk'), 900); }
function junoHide() { junoB.hidden = true; }
document.addEventListener('pointerdown', (e) => { if (document.body.dataset.instruct || performance.now() - junoAt < 400 || e.target.closest('.band')) return; junoHide(); }, true);
const setClock = (m) => { ST.clockM = m; tabT.textContent = clock(m); };

// Scout's battery at the upper right: four cells and plain words, no plate (W12)
const batt = el('div', 'sd-batt'); const cellsEl = el('div', 'sd-cells'); for (let i = 0; i < 4; i++) cellsEl.append(el('i')); const battW = el('span', 'rc-on-picture sd-battw'); batt.append(cellsEl, battW); batt.hidden = true; layer.append(batt);
function drawBattery(n) { [...cellsEl.children].forEach((c, i) => c.classList.toggle('on', i < n)); battW.textContent = W.battery(n); }

// the picture switch at the top: two yellow buttons, the one in use pressed in
const sw = el('div', 'sd-switch'); const heatB = btn(W.heatPic, 'sun small sd-still sd-sw', () => setPicture(true)), camB = btn(W.camPic, 'sun small sd-still sd-sw in', () => setPicture(false)); sw.append(heatB, camB); sw.hidden = true; layer.append(sw);
const photoB = btn(W.photo, 'sun sd-photo', () => takePhoto()); photoB.hidden = true; layer.append(photoB);
function setPicture(heat) { if (ST.step === 'result' || ST.step === 'mark') return; acted(); if (X.heat !== heat) { X.setHeat(heat); SOUND.click(); } heatB.classList.toggle('in', heat); camB.classList.toggle('in', !heat); }

// the five marks: a yellow ring at the base of each column, a sign at its top, and an arrow at the edge when the mark is out of the picture
const rings = {}, signs = {}, arrows = {}, flagBs = {};
const ARROW = '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 4 L34 22 H25 V36 H15 V22 H6 Z" fill="#1d2433"/></svg>';
for (const n of [1, 2, 3, 4, 5]) {
  const r = el('button', 'sd-ring sd-still'); r.type = 'button'; r.setAttribute('aria-label', `${n}. ${W.sign[n]}`); r.append(el('i')); r.hidden = true; layer.append(r); rings[n] = r;
  r.addEventListener('pointerdown', (e) => ringDown(n, e)); r.addEventListener('click', () => ringClick(n));
  const g = el('div', 'sd-sign rc-on-picture'); g.append(el('b', '', String(n)), lamps(LAMPS[n], W.sign[n])); g.hidden = true; layer.append(g); signs[n] = g;
  const a = el('button', 'sd-arrow sd-still'); a.type = 'button'; a.innerHTML = ARROW; a.append(el('span', '', String(n))); a.setAttribute('aria-label', `${n}. ${W.sign[n]}`); a.hidden = true; a.addEventListener('click', () => ringClick(n)); layer.append(a); arrows[n] = a;
  const f = el('button', 'sd-flagb'); f.type = 'button'; f.append(el('i', 'sd-plate'), el('span', 'rc-on-picture', `${W.checked} ✓`)); f.setAttribute('aria-label', W.checked); f.hidden = true; f.addEventListener('click', () => flagClick(n)); layer.append(f); flagBs[n] = f;
}
const lowerB = btn(W.goLower, 'sun small sd-lower', () => goLower()); lowerB.hidden = true; layer.append(lowerB);
const holdRing = el('div', 'sd-hold'); holdRing.hidden = true; layer.append(holdRing);
// the footprints by the car park, with a thin dotted yellow ring
const footB = el('button', 'sd-foot'); footB.type = 'button'; footB.setAttribute('aria-label', W.footCap); footB.hidden = true; footB.addEventListener('click', () => footClick()); layer.append(footB);
// the two buttons that decide at a mark, one above the other at the right of the picture
const decideW = el('div', 'sd-decide'); const sendB = btn(W.send, 'sun sd-still', () => sendTeam()), nobodyB = btn(W.nobody, 'sun sd-still', () => nobody()); decideW.append(sendB, nobodyB); decideW.hidden = true; layer.append(decideW);
// Scout's slip, which hangs at the right of the picture on a yellow plate
const slipW = el('button', 'sd-slipw sd-next'); slipW.type = 'button'; slipW.append(slip({ words: W.slip, lamps: 3, sure: W.slipSure })); slipW.hidden = true; slipW.addEventListener('click', () => openSlip()); layer.append(slipW);
// while the slip prints (its clip-path animation, level.css sd-print), the part not yet shown does not take clicks; a click anywhere on the slip's
// place opens it all the same, so that a quick click on a slip that is still printing is never lost
view.addEventListener('click', (e) => { if (ST.step !== 'slip' || slipW.hidden || e.target.closest('.sd-slipw')) return; const q = slipW.getBoundingClientRect();
  if (e.clientX >= q.left && e.clientX <= q.right && e.clientY >= q.top && e.clientY <= q.bottom) { e.stopPropagation(); openSlip(); } }, true);
// the round picture of the sled team's trip, at the upper left
const round = el('div', 'sd-round'); const roundC = el('canvas'); roundC.width = roundC.height = 400; round.append(roundC); round.hidden = true; layer.append(round); const roundX = roundC.getContext('2d');
// the pinned photographs at the left edge
const pinsW = el('div', 'sd-pins'); layer.append(pinsW);
// "Compare the two ways", in its fixed place at the left of the band
const compareB = btn(W.compareBtn, 'sun sd-still sd-cmp', () => toggleCompare());
// the result: the stops along the tracks, two cards of facts, the mark
const stopsW = el('div', 'sd-stops'); stopsW.hidden = true; layer.append(stopsW);
const facts = el('div', 'sd-facts'); facts.hidden = true; layer.append(facts);
const markRow = el('div', 'sd-mark rc-on-picture'); markRow.hidden = true; layer.append(markRow);
const overlay = el('div', 'sd-overlay'); overlay.hidden = true; layer.append(overlay);
const flash = el('div', 'sd-flash'); layer.append(flash);
const anchor = el('div', 'sd-anchor'); layer.append(anchor);

// ---- projection and placing the things over the picture, every frame ---------------------------------------------------------------------
const proj = (v) => { const p = v.clone().project(cam); return [(p.x + 1) / 2 * view.clientWidth, (1 - p.y) / 2 * view.clientHeight, p.z]; };
const baseOf = (n) => V3(MARKS[n].base[0], MARKS[n].ground + 0.15, MARKS[n].base[1]);
const flagAt = (n) => V3(MARKS[n].base[0] + 1.3, MARKS[n].ground + 1.6, MARKS[n].base[1] + 0.4);
const RINGS_ON = ['fly', 'over', 'low', 'change', 'start'];
// a mark hidden behind a hill or a building shows as an arrow at the edge, like a mark out of the picture (the wood's trees do not hide a ring)
const ray = new THREE.Raycaster(), occluded = {}; let blockers = null, occT = 0;
function occlusion() { if (!blockers) { blockers = []; V.root.traverse((o) => { if (o.isMesh && !o.isInstancedMesh && o.material && !o.material.transparent && o.visible) { let p = o, ok = true; while (p) { if (p === X.scout.root) ok = false; p = p.parent; } if (ok) blockers.push(o); } }); }
  for (const n of [1, 2, 3, 4, 5]) { const to = baseOf(n).add(V3(0, 1.4, 0)), d = to.clone().sub(cam.position), L = d.length(); ray.set(cam.position, d.normalize()); ray.far = L - 1.2; occluded[n] = ray.intersectObjects(blockers, false).length > 0; } }
function place() {
  const w = view.clientWidth, h = view.clientHeight, on = RINGS_ON.includes(ST.step) || ST.step === 'flying', arrowsAt = [];
  if (on && ++occT % 8 === 1) occlusion();
  for (const n of [1, 2, 3, 4, 5]) {
    const hideHere = ST.low && n === ST.at, [x, y, z] = proj(baseOf(n)), inView = z < 1 && x > 44 && x < w - 44 && y > 44 && y < h - 30 && !(occluded[n] && !(n === ST.at && ST.step === 'over'));
    const r = rings[n]; r.hidden = !on || hideHere || !inView; if (!r.hidden) { r.style.left = `${Math.round(x - 40)}px`; r.style.top = `${Math.round(y - 40)}px`; }
    const lit = !ST.checked.has(n), [sx, sy, sz] = proj(baseOf(n).add(V3(0, 7.2, 0)));
    X.setColumn(n, lit && !(n === ST.at && ST.lowK > 0.15));   // the column of the mark under Scout fades as Scout comes down, so that it never hides the thing
    signs[n].hidden = !on || hideHere || !lit || sz >= 1 || sx < 0 || sx > w || sy < 0 || sy > h - 60; if (!signs[n].hidden) { const g = signs[n], gw = g.offsetWidth, gh = g.offsetHeight;
      // each label stays whole, 12 pixels inside the picture, clear of the map button at the top left and of Juno's portrait (PROUD-PLAN item 23)
      const gx = clamp(sx, 12 + gw / 2, w - 12 - gw / 2); let gy = Math.max(sy, 12 + gh); if (gx - gw / 2 < 76) gy = Math.max(gy, 76 + gh); if (gx - gw / 2 < 232 && gy > h - 144) gy = h - 144;
      // round 2 item 11: a label also keeps 10 pixels clear of "Heat picture", "Camera picture", the battery line and "Go lower"; when it would touch one,
      // it stands under its ring and not above it
      { const L0 = layer.getBoundingClientRect(), hits = (yy) => [heatB, camB, battW, lowerB].some((e) => { if (e.hidden || e.closest('[hidden]')) return false; const q = e.getBoundingClientRect(); if (q.width < 2) return false;
          const l = q.left - L0.left - 10, r = q.right - L0.left + 10, t = q.top - L0.top - 10, bt = q.bottom - L0.top + 10; return gx + gw / 2 > l && gx - gw / 2 < r && yy > t && yy - gh < bt; });
        if (hits(gy)) gy = Math.min(y + 40 + 6 + gh, h - 12); }
      g.style.left = `${Math.round(gx)}px`; g.style.top = `${Math.round(gy)}px`; }
    arrows[n].hidden = !on || hideHere || inView; if (!arrows[n].hidden) { const v = baseOf(n).applyMatrix4(cam.matrixWorldInverse), ang = Math.atan2(v.x, -v.z); arrowsAt.push([n, ang]); }
    const f = flagBs[n], fon = ST.checked.has(n) && (on || ['result', 'mark', 'inspect'].includes(ST.step)) && !hideHere, [fx, fy, fz] = proj(flagAt(n));
    f.hidden = !fon || fz >= 1 || fx < 20 || fx > w - 20 || fy < 20 || fy > h - 20; if (!f.hidden) { f.style.left = `${Math.round(fx - 30)}px`; f.style.top = `${Math.round(fy - 30)}px`; }
  }
  // the arrows stand along the bottom of the picture, in the order of their direction, never on top of one another
  arrowsAt.sort((a, b) => a[1] - b[1]); const x0 = 270, x1 = w - 300, xs = arrowsAt.map(([, ang]) => w / 2 + clamp(ang / 2.2, -1, 1) * (w / 2 - 300));
  for (let i = 0; i < xs.length; i++) xs[i] = Math.max(xs[i], x0, i ? xs[i - 1] + 76 : -1e9);
  for (let i = xs.length - 1; i >= 0; i--) xs[i] = Math.min(xs[i], i === xs.length - 1 ? x1 : xs[i + 1] - 76);
  arrowsAt.forEach(([n, ang], i) => { const a = arrows[n]; a.style.left = `${Math.round(xs[i] - 32)}px`; a.style.top = `${h - 84}px`; a.firstChild.style.transform = `rotate(${(ang * 180 / Math.PI).toFixed(0)}deg)`; });
  // "Go lower" beside the ring under Scout
  if (!lowerB.hidden && ST.at) { const [x, y] = proj(baseOf(ST.at)); lowerB.style.left = `${Math.round(clamp(x + 52, 10, w - 170))}px`; lowerB.style.top = `${Math.round(clamp(y - 24, 60, h - 70))}px`; }
  // the footprints' ring
  const fOn = ['fly', 'over', 'low'].includes(ST.step) && !ST.footprints && !(ST.low && true); const [px, py, pz] = proj(V3(FOOTMID[0], H(...FOOTMID) + 0.1, FOOTMID[1]));
  footB.hidden = !fOn || pz >= 1 || px < 40 || px > w - 40 || py < 40 || py > h - 30; if (!footB.hidden) { footB.style.left = `${Math.round(px - 46)}px`; footB.style.top = `${Math.round(py - 30)}px`; }
  // the stops of the result
  for (const st of stopsW.children) { const n = +st.dataset.n, t = X.tripStand[n], [x, y] = proj(V3(t[0], H(t[0], t[1]) + 1.2, t[1])); st.style.left = `${Math.round(x - 60)}px`; st.style.top = `${Math.round(y - 110 - (+st.dataset.k || 0) * 0)}px`; }
}

// ---- every picture ---------------------------------------------------------------------------------------------------------------------------
let humT = 0;
// time can run slower for a moment: rate is 1, or less while it does. paced(sec, fn) is tw() on that time
let rate = 1, paceRun = []; const setRate = (r) => { rate = r; };
const atPace = (sec, fn) => new Promise((res) => paceRun.push({ t: 0, sec, fn, res }));
function paced(d) { for (const q of [...paceRun]) { q.t += d; const k = Math.min(1, q.t / q.sec); q.fn(k); if (k >= 1) { paceRun.splice(paceRun.indexOf(q), 1); q.res(); } } }
// going lower blows the snow away: while Scout comes down a ring of snow runs outwards along the ground from the point under it every 0.4 seconds,
// wider each time, and the trees within 4 units of that point sway (the plan says 2, and no tree of this valley stands so near to a mark). The last part of the way down is still, so that the air is clear at the bottom
const blow = { in: 0, n: 0, sway: 0, trees: [], at: null, mark: 0 };
function blowSnow(t, d) { const on = (ST.holding || ST.lowing) && !ST.low && ST.at && ST.lowK < 0.72;
  if (on) { const m = MARKS[ST.at].base; blow.in -= d; blow.at = V3(m[0], H(m[0], m[1]) + 0.1, m[1]);
    if (blow.mark !== ST.at) { blow.mark = ST.at; blow.trees = V.trees.near(m[0], m[1], 4); blow.in = 0; }
    if (blow.in <= 0) { blow.in += 0.4; blow.n++; life.bursts.ring('snow', blow.at, { colour: ['#9cc4e6', '#b9d7ee', '#7fb0da'], radius: 0.5 + 1.5 * clamp(ST.lowK / 0.7, 0, 1), sec: 0.4, unit: unitFor(cam, blow.at, view) }); } }
  const want = on && !reduced() ? 1 : 0; blow.sway += clamp(want - blow.sway, -d / 0.3, d / 0.3);
  if (blow.trees.length) { const a = 5 * Math.PI / 180 * blow.sway; blow.trees.forEach((tr, i) => V.trees.lean(tr, Math.sin(t * 7 + i * 1.7) * a, Math.cos(t * 6 + i) * a)); if (!on && blow.sway <= 0) { blow.trees.forEach((tr) => V.trees.lean(tr, 0, 0)); blow.trees = []; } }
  if (!on && !blow.trees.length) blow.mark = 0; }
s.tick = (t, dt) => {
  V.tick(t, dt * rate, cam.position); X.tick(t, dt * rate); paced(dt * SPEED * rate); blowSnow(t, dt * SPEED);
  // the hold: the ring round the pointer fills in 1.5 seconds and Scout comes down while the button is held, and only then
  if (ST.holding) { ST.lowK = Math.min(1, ST.lowK + dt * SPEED / 1.5); holdRing.style.setProperty('--k', ST.lowK.toFixed(3)); holdAt(); if (ST.lowK >= 1) becomeLow(); }
  else if (!ST.low && !ST.lowing && !ST.demo && ST.lowK > 0 && ST.step === 'over') ST.lowK = Math.max(0, ST.lowK - dt * SPEED / 0.5);
  if (ST.cam === 'hover' && ST.hover) { const k = ease(ST.lowK), fc = X.flyCam(ST.hover.pos, ST.hover.dir), lc = X.lowCam(ST.at); X.setCam(X.mix(fc, lc, k));
    const low = lc.eye.clone().add(V3(-ST.hover.dir[0] * 1.5, 1.6, -ST.hover.dir[1] * 1.5)); X.setScout(ST.hover.pos.clone().lerp(low, k), ST.hover.dir); }
  if (ST.roundN) X.renderRound(roundX, 400, ST.roundCam || X.roundCam(ST.roundN));
  if (ST.step === 'flying' && t - humT > 0.7) { humT = t; SOUND.hum('toy'); }
  s.camera(cam); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); place();
};

// ---- the lines drawn on the land: the footprints' way, Scout's order, the sled's tracks ---------------------------------------------------------
// the lines are drawn over the trees, as on a map, so that they can be followed through the wood
function landLine(pts, colour, { dash = 0.9, gap = 0.6, width = 0.5, lift = 0.35, opacity = 1, glow = 1, over = true } = {}) {
  const g = new THREE.Group(), m = new THREE.MeshBasicMaterial({ color: new THREE.Color(colour).multiplyScalar(glow), transparent: true, opacity: over ? Math.min(opacity, 0.92) : opacity, depthWrite: false, depthTest: !over }); g.renderOrder = over ? 20 : 0;
  for (let i = 0; i < pts.length - 1; i++) { const [ax, az] = pts[i], [bx, bz] = pts[i + 1], L = Math.hypot(bx - ax, bz - az), step = dash + gap, a = Math.atan2(bx - ax, bz - az);
    for (let d = 0; d < L; d += step) { const d1 = Math.min(L, d + dash), mx = ax + (bx - ax) * (d + d1) / 2 / L, mz = az + (bz - az) * (d + d1) / 2 / L;
      const b = new THREE.Mesh(new THREE.BoxGeometry(width, 0.08, d1 - d), m); b.position.set(mx, H(mx, mz) + lift, mz); b.rotation.y = a; b.castShadow = false; b.renderOrder = g.renderOrder; g.add(b); } }
  V.root.add(g); return g; }
const along = (a, b, n = 12) => Array.from({ length: n + 1 }, (_, i) => [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]);
const CPX = [X.V.places.carPark.x + 1.4, X.V.places.carPark.z + 2.6];
let footLine = null, scoutLine = null, cmpFoot = null, tracks = [], faint = null;
const clearGroup = (g) => { if (g) g.removeFromParent(); return null; };

// ---- step 1: the opening at the car park ----------------------------------------------------------------------------------------------------------
async function opening() {
  ST.step = 'start'; ST.cam = 'anim'; const ground = V3(START.scout[0], H(...START.scout) + 0.6, START.scout[1]), high = X.startHigh();
  X.setScout(ground, START.dir); X.setCam(C0); P.kofi.pose('stand');
  // Kofi pats Trundle, Maple sniffs the snow, and Scout lifts off; the camera rises with Scout in three seconds
  setTimeout(() => { P.kofi.look && P.kofi.look(V.trundle.root.position.toArray()); V.trundle.poke && V.trundle.poke(); SOUND.beep2('toy'); }, 400);
  setTimeout(() => { V.maple.poke && V.maple.poke(); SOUND.hum('toy'); }, 900);
  const lift = tw(1.2, () => {}).then(() => tw(3, (k) => { const e = ease(k), p = ground.clone().lerp(high.pos, e); X.setScout(p, START.dir); X.setCam(X.mix(C0, X.flyCam(p, START.dir), e)); })).then(() => { ST.hover = high; ST.at = 0; });
  const r = await pages([
    { say: [W.p1] },
    { say: [W.p2], show: () => setTimeout(() => point(markEls()), 50), hide: () => point(null) },
    { say: [W.p3], show: () => { slipW.hidden = false; setTimeout(() => point(slipW), 50); }, hide: () => point(null) },
  ], { ...PAGEOPTS('rescuecrew.search.start'), say: (ps) => (ps && (ps[0] === W.p1 || ps[0] === W.p2) ? (says([]), junoSay(ps[0])) : (junoHide(), say(ps))) });
  await lift;
  if (r === 'cancelled') return;
  junoHide(); slipStep();
}
const markEls = () => [1, 2, 3, 4, 5].map((n) => (!rings[n].hidden ? rings[n] : arrows[n])).filter((e) => !e.hidden);
function slipStep() { ST.step = 'slip'; slipW.hidden = false; slipW.classList.add('sd-next'); say([W.p3]); setTray([]); }

// ---- step 2: the first answer ----------------------------------------------------------------------------------------------------------------------
const PICS = {
  go: '<svg viewBox="0 0 48 32" aria-hidden="true"><rect x="4" y="18" width="30" height="6" rx="2" fill="#c8743f"/><rect x="2" y="25" width="36" height="3" rx="1.5" fill="#1d2433"/><rect x="30" y="8" width="14" height="12" rx="3" fill="#2a6a5a"/><path d="M38 4 l6 6 l-6 6" stroke="#1d2433" stroke-width="3" fill="none"/></svg>',
  look: '<svg viewBox="0 0 48 32" aria-hidden="true"><rect x="12" y="8" width="24" height="12" rx="4" fill="#3d5fa8"/><rect x="4" y="6" width="10" height="3" rx="1.5" fill="#1d2433"/><rect x="34" y="6" width="10" height="3" rx="1.5" fill="#1d2433"/><circle cx="24" cy="24" r="5" fill="#1d2433"/><circle cx="24" cy="24" r="2" fill="#9fd4ff"/></svg>',
  change: '<svg viewBox="0 0 48 32" aria-hidden="true"><circle cx="13" cy="16" r="9" fill="none" stroke="#1d2433" stroke-width="3"/><path d="M24 16 H40 M34 10 l6 6 l-6 6" stroke="#1d2433" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>',
};
function openSlip() { if (ST.step !== 'slip') return; acted(); ST.step = 'slip-open'; slipW.classList.remove('sd-next'); slipW.hidden = true; SOUND.rustle();
  const box = el('div', 'sd-slipopen'), big = slip({ words: W.slip, lamps: 3, sure: W.slipSure }); big.classList.add('big');
  const src = el('div', 'rc-paper rc-source sd-source', W.source);
  const row = el('div', 'sd-answers'); for (const k of ['go', 'look', 'change']) { const b = btn('', 'sun sd-answer sd-still', () => answer(k)); b.dataset.answer = k; b.innerHTML = `${PICS[k]}<span>${W[k]}</span>`; row.append(b); }
  box.append(big, src, row); overlay.replaceChildren(box); overlay.className = 'sd-overlay sd-ov-slip'; overlay.hidden = false; say([W.commander]); }
async function answer(k) { if (ST.step !== 'slip-open') return; decide(); ST.answer = k; overlay.hidden = true; slipW.hidden = true; SOUND.click();
  if (k === 'go') { ST.steps.push({ go: true }); ST.step = 'first-trip'; await tripRound(1); setClock(R().clock); SOUND.knock(); await hold([W.trip[1]], HOLD); hideRound(); flyStep(); }
  else if (k === 'look') flyStep();
  else { ST.step = 'change'; layer.classList.add('sd-pulse'); say([W.changeSay]); } }
async function changeTo(n) { if (ST.step !== 'change') return; decide(); layer.classList.remove('sd-pulse'); ST.steps.push({ change: n }); ST.step = 'first-trip';
  if (n === 3) { await familyRound(); return; }
  await tripRound(n); setClock(R().clock); SOUND.knock(); await hold([W.trip[n]], HOLD); hideRound(); flyStep(); }
function flyStep() { ST.step = ST.at ? 'over' : 'fly'; sw.hidden = false; batt.hidden = false; drawBattery(R().cellsLeft); say([W.fly]); setTray([]); if (ST.at) overUI(); }

// ---- step 3: flying ------------------------------------------------------------------------------------------------------------------------------
function ringClick(n) { if (ST.step === 'change') { changeTo(n); return; } if (ST.holdUsed) { ST.holdUsed = false; return; } if (n === ST.at && !ST.low) return; flyTo(n); }
async function flyTo(n) {
  if (!['fly', 'over', 'low'].includes(ST.step) || ST.busy || document.body.dataset.instruct) return;
  if (n === ST.at && !ST.low) return;
  decide(); junoHide(); hideRound(); ST.busy = true; busy(true); const wasLow = ST.low || ST.lowK > 0; ST.step = 'flying'; lowUI(false); lowerB.hidden = true;
  if (wasLow) { const k0 = ST.lowK; ST.low = false; await tw(0.8, (k) => { ST.lowK = k0 * (1 - ease(k)); }); } ST.low = false; ST.lowK = 0;
  if (n === ST.at) { ST.step = 'over'; ST.busy = false; busy(false); overUI(); return; }   // from low over the same mark: Scout rises again and stays
  const before = R().cellsLeft; ST.steps.push({ fly: n }); ST.runFlights++; ST.flights.push(n); const r = R();
  if (before === 0) { SOUND.radio(); drawBattery(0); await tw(0.6, () => {}); SOUND.clunk(); }   // Juno swaps the battery: 20 minutes (NEW-WORDS: no sentence)
  drawBattery(r.cellsLeft);
  const from = [X.STATE.pos.x, X.STATE.pos.z], to = X.hoverFor(n, from), path = X.flightPath(to), sec = clamp(3 + path.L / 12, 4, 7) / (fast() ? 2 : 1);
  ST.cam = 'anim'; SOUND.whirr('toy');
  await tw(sec, (k) => { const p = X.flyPose(path, to, k); X.setScout(p.pos, p.dir); X.setCam(X.flyCam(p.pos, p.dir)); });
  ST.hover = to; ST.at = n; ST.cam = 'hover'; setClock(r.clock); SOUND.chirp(); ST.busy = false; busy(false); ST.step = 'over'; overUI();
  if (!ST.lowSeen) { ST.lowSeen = true; await lowPages(); return; }
  if (ST.runFlights >= 2 && !ST.footprints && !ST.nudged) nudge();
}
function overUI() { lowerB.hidden = false; lowUI(false); }
// Juno says once that the tracks are there, and the camera looks back at them for two seconds
async function nudge() { ST.nudged = true; junoSay(W.nudge); const c0 = X.lowCam(ST.at), f = X.flyCam(ST.hover.pos, ST.hover.dir), back = { eye: f.eye.clone().add(V3(0, 6, 0)), at: V3(FOOTMID[0], H(...FOOTMID), FOOTMID[1]), fov: 44 }; void c0;
  ST.cam = 'anim'; await tw(0.8, (k) => X.setCam(X.mix(f, back, ease(k)))); await tw(2, () => {}); await tw(0.8, (k) => X.setCam(X.mix(back, f, ease(k)))); if (ST.step === 'over' || ST.step === 'low') ST.cam = 'hover'; }
// a click on empty land: Juno's kind word
view.addEventListener('click', (e) => { if (document.body.dataset.instruct || e.target !== $('c')) return; if (!['fly', 'over', 'low'].includes(ST.step) || ST.holding || ST.holdUsed) return; beep(330, 0.05); junoSay(W.empty); });

// ---- step 4: the footprints ------------------------------------------------------------------------------------------------------------------------
function footClick() { if (!['fly', 'over', 'low'].includes(ST.step) || ST.busy || ST.footprints || document.body.dataset.instruct) return; decide();
  if (X.heat) setPicture(false);
  ST.footprints = true; ST.everFoot = true; ST.evidence = true; ST.steps.push({ photo: 'footprints' }); SOUND.camera(); camFlash();
  const pic = X.snap(FOOTCAM); const pin = addPin({ kind: 'foot', pic, words: W.footCap });
  footLine = clearGroup(footLine); footLine = landLine(along(FOOT.from, FOOT.brook, 6), '#f4e6c0', { dash: 0.5, gap: 0.4, width: 0.22, lift: 0.12, glow: 1.2, over: false });
  say([W.foot]); setLeft([compareB]); void pin; }

// ---- "Compare the two ways": one click shows both lines, a second click takes them away ---------------------------------------------------------------
function toggleCompare() { if (!['fly', 'over', 'low'].includes(ST.step)) return; decide(); ST.compare = !ST.compare; compareB.classList.toggle('in', ST.compare); SOUND.click();
  if (ST.compare) { const way = [CPX, ...SEARCH.scoutOrder.map((n) => MARKS[n].base)]; scoutLine = landLine(way.flatMap((p, i) => (i ? along(way[i - 1], p, 10).slice(1) : [p])), '#9fd4ff', { dash: 1.2, gap: 1.0, width: 1.0, lift: 0.5, glow: 1.5 });
    cmpFoot = landLine(along(FOOT.from, [FOOT.from[0] - 24, FOOT.from[1] + 1.2], 20), '#f4e6c0', { dash: 3, gap: 0.01, width: 1.0, lift: 0.45, glow: 1.2 });
    say([W.compare]); const pin = ST.pins.find((p) => p.kind === 'foot'); if (pin) found(DISCOVERIES, 'search.twoways', { at: pin.el }); }
  else { scoutLine = clearGroup(scoutLine); cmpFoot = clearGroup(cmpFoot); } }

// ---- step 5: the low look: hold on the ring, or click "Go lower" ---------------------------------------------------------------------------------------
const tryOK = (e) => !instructOff(e);
function ringDown(n, e) { if (n !== ST.at || ST.step !== 'over' || ST.low || ST.lowing || ST.busy || !tryOK(rings[n])) return; e.preventDefault(); acted();
  ST.holding = { x: e.clientX, y: e.clientY }; ST.holdUsed = true; holdAt(); holdRing.hidden = false; SOUND.hum(); }
// the ring that fills stays round the yellow ring of the place, so that it covers neither the button nor the pointer (engagement review C)
function holdAt() { const q = rings[ST.at]; if (!q) return; const r = q.getBoundingClientRect(), v = view.getBoundingClientRect(); holdRing.style.left = `${r.left + r.width / 2 - v.left - 40}px`; holdRing.style.top = `${r.top + r.height / 2 - v.top - 40}px`; }
addEventListener('pointerup', () => { if (ST.holdUsed) setTimeout(() => { ST.holdUsed = false; }, 50); if (!ST.holding) return; ST.holding = null; holdRing.hidden = true; if (!ST.low) { beep(330, 0.06, 'sine', 0.05); } });
async function goLower() { if (ST.step !== 'over' || ST.low || ST.lowing || ST.busy || !tryOK(lowerB)) return; acted(); ST.lowing = true; lowerB.hidden = true; const k0 = ST.lowK; SOUND.hum();
  await tw(1.5, (k) => { ST.lowK = k0 + (1 - k0) * k; }); ST.lowing = false; becomeLow(); }
function becomeLow() { if (ST.low) return; ST.low = true; life.bursts.clear(); blow.sway = 0; ST.lowK = 1; ST.holding = null; holdRing.hidden = true; ST.step = 'low'; lowerB.hidden = true; SOUND.chirp('toy'); lowUI(true); if (!document.body.dataset.instruct) say([W.lowLook]);
  if (ST.at === 4) showJas(); }
function lowUI(on) { photoB.hidden = !on; decideW.hidden = !on; if (on) { photoB.classList.toggle('sd-next', !ST.photos[ST.at]); nobodyB.hidden = ST.checked.has(ST.at); } }
// the run of one tryIt page at the first mark (rescuecrew.search.low): "Show me" dips Scout and lifts it again, never leaving it low
async function lowPages() {
  const mark = (on) => { for (const e of [rings[ST.at], lowerB]) { if (on) e.dataset.instructTry = ''; else delete e.dataset.instructTry; } rings[ST.at].classList.toggle('sd-next', on); };
  const r = await pages([{ say: [W.low1, W.low2], show: () => mark(true), hide: () => mark(false),
    tryIt: { ready: () => ST.low, showMe: async () => { const ring = rings[ST.at]; let dip = null; await ghost([{ at: ring, ms: 700, after: 0, then: () => { dip = demoDip(); } }, { at: ring, ms: 20, hold: 1500, after: 100 }]); await dip; } } }], PAGEOPTS('rescuecrew.search.low'));
  mark(false); if (r === 'cancelled') return; say(ST.low ? [W.lowLook] : [W.fly]); setTray([]); }
// the drawn pointer holds on the ring: the ring round it fills, Scout dips, and Scout rises again when the pointer lets go
async function demoDip() { if (ST.low || ST.step !== 'over') return; ST.demo = true; const ring = rings[ST.at]; const r = ring.getBoundingClientRect(), v = view.getBoundingClientRect(); holdRing.style.left = `${r.left - v.left}px`; holdRing.style.top = `${r.top - v.top}px`; holdRing.hidden = false;
  await tw(1.6, (k) => { ST.lowK = 0.6 * k; holdRing.style.setProperty('--k', k.toFixed(3)); }); holdRing.hidden = true; await tw(0.8, (k) => { ST.lowK = 0.6 * (1 - ease(k)); }); ST.lowK = 0; ST.demo = false; }

// ---- photographs, pinned at the left edge ------------------------------------------------------------------------------------------------------
function camFlash() { flash.classList.remove('on'); void flash.offsetWidth; flash.classList.add('on'); }
function takePhoto() { if (ST.step !== 'low') return; decide(); const n = ST.at, heat = X.heat; SOUND.camera(); camFlash();
  const pic = X.snap(); ST.photos[n] = true; if (!ST.photoList.includes(n)) ST.photoList.push(n); ST.steps.push({ photo: n }); photoB.classList.remove('sd-next');
  const pin = addPin({ kind: 'mark', n, heat, pic, words: W.cap[heat ? 'heat' : 'cam'][n] });
  if (!heat && (n === 1 || n === 4)) found(DISCOVERIES, 'search.verysure', { at: pin.el });
  if (!heat && n === 3) ST.evidence = true; }
function addPin(p) { const w = el('div', 'sd-pin'); w.dataset.i = ST.pins.length;
  if (p.kind === 'jas') { const t = el('div', 'rc-paper sd-pinnote'); t.append(portrait('jas', 40)); w.append(t); } else w.append(photo({ picture: p.pic }));
  const cap = el('div', 'sd-pincap rc-on-picture', p.words); w.append(cap); pinsW.append(w); p.el = w; ST.pins.push(p);
  pinsW.querySelectorAll('.sd-pin.new').forEach((e) => e.classList.remove('new')); w.classList.add('new'); w.addEventListener('click', () => { if (w.classList.contains('open')) inspect(p); });
  SOUND.rustle(); return p; }
function showJas() { if (ST.jas) return; ST.jas = true; ST.evidence = true; P.jas.wave && P.jas.wave(1); P.ravi.wave && P.ravi.wave(1); SOUND.radio(); setTimeout(() => SOUND.laugh('toy'), 300);
  const b = el('div', 'sd-jasb'); b.append(note({ who: 'jas', words: W.jas })); layer.append(b);
  const p = addPin({ kind: 'jas', n: 4, words: W.jas }); p.el.classList.remove('new'); setTimeout(() => b.remove(), 6000 / SPEED); }

// ---- step 6: deciding at a mark ------------------------------------------------------------------------------------------------------------------
function nobody() { if (ST.step !== 'low') return; decide(); const n = ST.at; ST.checked.add(n); X.flags[n].root.visible = true; X.setColumn(n, false); SOUND.flap(); nobodyB.hidden = true; }
function flagClick(n) { if (['result', 'mark'].includes(ST.step)) { inspect({ kind: 'flag', n }); return; } if (!['fly', 'over', 'low'].includes(ST.step) || document.body.dataset.instruct) return;
  decide(); ST.checked.delete(n); X.flags[n].root.visible = false; X.setColumn(n, true); SOUND.flap(); if (ST.low && ST.at === n) nobodyB.hidden = false; }
async function sendTeam() { if (ST.step !== 'low') return; decide(); const n = ST.at; ST.steps.push({ send: true }); lowUI(false);
  if (n === 3) { await familyHere(); return; }
  ST.step = 'trip'; await tripRound(n); setClock(R().clock); SOUND.knock(); say([W.trip[n]]); ST.step = 'low'; lowUI(true); }
// the round picture: the sled team crosses the fields and arrives, in 5 seconds, seen from a camera of its own
async function tripRound(n) { busy(true); heldBreath(); X.teamHome(); round.hidden = false; round.classList.remove('shut'); ST.roundN = n; ST.roundCam = null; SOUND.purr(); SOUND.scrape();
  await tw(4, (k) => { X.placeTeam(n, ease(k)); if (k > 0.5 && !ST.woofed) { ST.woofed = true; SOUND.woof(); } }); ST.woofed = false; SOUND.crunch();
  P.kofi.pose('point'); if (n === 1) SOUND.laugh('toy'); await tw(1, () => {});
  ST.tripPics.push({ n, pic: X.snap(X.roundCam(n)) }); ST.roundN = 0; P.kofi.pose('stand'); X.teamHome(); busy(false); }
function hideRound() { round.hidden = true; ST.roundN = 0; }

// ---- step 7: the family ------------------------------------------------------------------------------------------------------------------------
const famSpots = () => ({ door: X.hutAt(1.7, 0.96), bea: X.hutAt(2.5, 1.9), tobi: X.hutAt(2.9, -0.5), lila: X.hutAt(2.4, -1.1) });
// the camera that sees the door, the sled team and the family together, a little higher than the low look at the hut
const famCam = () => { const e = X.hutAt(5.1, -0.9), a = X.hutAt(2.4, 0.6); return { eye: V3(e[0], H(...e) + 6.0, e[1]), at: V3(a[0], H(...a) + 0.8, a[1]), fov: 54 }; };
// RC-2: the meeting is seen from the height of a child, from the side of the sled's way, 3 units from Maple and half a unit above the snow, looking at the
// door. ?family=above, or a change of the word here, puts back the view from above
const CHILD_VIEW = (QS.get('family') || 'child') === 'child';
// the camera stands 0.5 above the snow and 3 from the place where Maple lands, on the side from which the door, both children and Maple are all seen
const FAM_AT = (QS.get('cam') || '4.9,-2.7').split(',').map(Number), FAM_LOOK = (QS.get('look') || '2.7,0.2').split(',').map(Number);
const lowFam = () => { const e = X.hutAt(...FAM_AT), a = X.hutAt(...FAM_LOOK); return { eye: V3(e[0], H(...e) + 0.5, e[1]), at: V3(a[0], H(...a) + 0.95, a[1]), fov: 46 }; };
// engagement review C, Rescue Crew, number 1: while the low camera is used, the picture's own buttons, the caption of the mark and the battery are away, and so is the one tree that
// filled the right of the picture. The buttons and the words come back when Florence speaks; the tree comes back when the whole wood lies below the camera again
let famTree = null, famHid = null; const clearFam = (on) => { if (on) { famHid = [sw, batt, pinsW, decideW, photoB].filter((e) => e.style.visibility !== 'hidden'); for (const e of famHid) e.style.visibility = 'hidden'; } else if (famHid) { for (const e of famHid) e.style.visibility = ''; famHid = null; } };
const hideTree = () => { if (famTree) return; const near = V.trees.near(...X.hutAt(5.37, 1.68), 1).filter((q) => !q.out); if (!near.length) return; famTree = V.trees.asGroup(near[0], V.root); famTree.g.visible = false; }, treeBack = () => { if (famTree) famTree.back(); famTree = null; };
async function familyPlay(t0, inRound = false) {
  if (CHILD_VIEW) hideTree(); if (CHILD_VIEW && !inRound) clearFam(true);
  // the sled comes through the trees, Maple runs ahead, the door opens, Tobi and Lila run out to Maple, Grandma Bea shakes Kofi's hand, and
  // everyone climbs on to Trundle's sled under blankets: 8 seconds
  X.teamHome(); SOUND.purr(); SOUND.scrape();
  const from = { eye: X.CAM.eye.clone(), at: X.CAM.at.clone(), fov: X.CAM.fov }, at = X.placeTeam(3, 1), fc = CHILD_VIEW ? lowFam() : famCam(); void at; if (!inRound) ST.cam = 'anim'; else ST.roundCam = fc;
  await tw(3.2, (k) => { X.placeTeam(3, ease(k)); if (!inRound) X.setCam(X.mix(from, fc, ease(Math.min(1, k * 1.6)))); }); SOUND.woof(); const S = famSpots();
  await tw(1, (k) => { X.door.rotation.y = -1.7 * ease(k); }); SOUND.creak();
  X.setBeaWave(false); X.setFamOut(true);
  const a = Math.atan2(...[X.tripStand[3][0] - S.bea[0], X.tripStand[3][1] - S.bea[1]]);
  // everything is hushed, and time runs at half its speed for a moment as Maple leaps to meet the children; the tune waits until they have reached her
  hushed(); setTimeout(() => { slow(setRate, { rate: 0.5, sec: 0.8 }); }, 900 / SPEED);
  const mp = V.maple.root.position.clone(), to = X.hutAt(3.7, 0.1), ma = Math.atan2(to[0] - mp.x, to[1] - mp.z);
  const leap = (async () => { await atPace(0.9, () => {}); V.maple.poke(); await atPace(0.55, (k) => { const x = mp.x + (to[0] - mp.x) * k, z = mp.z + (to[1] - mp.z) * k; V.maple.at(x, H(x, z) + Math.sin(k * Math.PI) * (reduced() ? 0 : 0.3), z).face(ma); V.maple.root.rotation.x = reduced() ? 0 : -Math.cos(k * Math.PI) * 0.35; }); V.maple.root.rotation.x = 0; V.maple.wagNow(); })();
  await atPace(1.6, (k) => { const e = ease(k), f = (p, q) => [p[0] + (q[0] - p[0]) * e, p[1] + (q[1] - p[1]) * e];
    X.putW(P.tobi, ...f(S.door, S.tobi), a); X.putW(P.lila, ...f(S.door, S.lila), a); X.putW(P.bea, ...f(S.door, S.bea), a); });
  await leap; SOUND.laugh(); chime(); opened(); P.tobi.smile && P.tobi.smile(4); P.lila.smile && P.lila.smile(4); P.bea.smile && P.bea.smile(4); P.bea.pose('arms'); setClock(t0);
  await tw(1.2, () => {});
  const sl = V.trundle.root.position, up = famCam(); await tw(1, (k) => { const e = ease(k); if (CHILD_VIEW && !inRound) X.setCam(X.mix(fc, up, e));   /* and as they climb on to the sled the view rises to where it was before, so that everybody is seen while Florence speaks */ for (const [who, dx] of [[P.tobi, -0.3], [P.lila, 0.3], [P.bea, 0]]) { const p = who.root.position; who.at(p.x + (sl.x + dx - p.x) * e * 0.5, p.y, p.z + (sl.z - 1.2 - p.z) * e * 0.5); } });
  for (const who of [P.tobi, P.lila, P.bea]) who.pose('sit');
}
async function familyHere() { ST.step = 'family'; busy(true); ST.roundN = 0; const r = R();
  await familyPlay(r.family); setClock(r.family); busy(false); clearFam(false); reached(r); await hold([W.family(clock(r.family))], HOLD); result(true); }
async function familyRound() { ST.step = 'family'; busy(true); round.hidden = false; ST.roundN = 3; ST.roundCam = famCam(); const r = R();
  await familyPlay(r.family, true); setClock(r.family); ST.tripPics.push({ n: 3, pic: X.snap(famCam()) }); ST.roundN = 0; busy(false); reached(r); await hold([W.family(clock(r.family))], HOLD); hideRound(); result(true); }
function reached(r) {
  if (r.trips[0] && r.trips[0].mark === 3 && ST.evidence) { const h = X.hutAt(0, 0), [x, y] = proj(V3(h[0], H(h[0], h[1]) + 2, h[1])), v = view.getBoundingClientRect(); found(DISCOVERIES, 'search.human', { at: [v.left + clamp(x, 0, v.width), v.top + clamp(y, 0, v.height)] }); }
  if (!ST.tripPics.some((p) => p.n === 3)) ST.tripPics.push({ n: 3, pic: X.snap(famCam()) }); }

// ---- step 8: the result, evidence first ---------------------------------------------------------------------------------------------------------
const arrive = (t) => (t.mark === 3 ? t.back : t.back - SEARCH.marks[t.mark].trip / 2);
function drawTracks(res, faintToo) { tracks.forEach(clearGroup); tracks = []; faint = clearGroup(faint); const col = record.colour();
  const hex = typeof col === 'string' ? col : (col && (col.hex || col.main || col.colour)) || '#2ec4b6';
  for (const t of res.r.trips) tracks.push(landLine(along(CPX, X.tripStand[t.mark], 16), hex, { dash: 2.2, gap: 0.01, width: 1.5, lift: 0.6, glow: 1.25 }));
  if (faintToo && ST.tries[0] && ST.tries[0] !== res) { const g = new THREE.Group(); for (const t of ST.tries[0].r.trips) { const l = landLine(along([CPX[0] + 1.2, CPX[1] + 1.2], [X.tripStand[t.mark][0] + 1.2, X.tripStand[t.mark][1] + 1.2], 16), '#ffffff', { dash: 0.8, gap: 0.9, width: 0.45, lift: 0.4, opacity: 0.55 }); g.add(l); } V.root.add(g); faint = g; } }
function drawStops(res) { stopsW.replaceChildren(); res.r.trips.forEach((t, i) => { const st = el('div', 'sd-stop'); st.dataset.n = t.mark; st.dataset.k = i; const pic = (res.pics.find((p) => p.n === t.mark) || {}).pic;
  const ph = photo({ picture: pic }); ph.classList.add('sd-stoppic'); const tm = el('span', 'sd-stoptime rc-on-picture', clock(arrive(t))); st.append(ph, tm); stopsW.append(st);
  ph.addEventListener('click', () => { if (['mark'].includes(ST.step)) inspect({ kind: 'stop', n: t.mark, pic }); }); }); stopsW.hidden = false; }
async function result(first) {
  ST.step = 'result'; const r = R(); busy(false); junoHide(); hideRound(); lowUI(false); lowerB.hidden = true; sw.hidden = true; batt.hidden = true; setLeft([]); setTray([]);
  if (X.heat) setPicture(false); scoutLine = clearGroup(scoutLine); cmpFoot = clearGroup(cmpFoot); ST.compare = false; compareB.classList.remove('in');
  const res = { r, answer: ST.answer, flights: [...ST.flights], photos: [...ST.photoList], pics: [...ST.tripPics] }; ST.tries.push(res); ST.showing = ST.tries.length - 1;
  // the camera rises in three seconds until the whole wood and its fields lie below
  ST.cam = 'anim'; const from = { eye: X.CAM.eye.clone(), at: X.CAM.at.clone(), fov: X.CAM.fov }; await tw(3, (k) => X.setCam(X.mix(from, X.OVER, ease(k)))); treeBack();
  drawTracks(res, true); SOUND.scrape(); drawStops(res);
  facts.replaceChildren(el('div', 'rc-fact', W.wasted(r.wasted)), el('div', 'rc-fact', W.reached(clock(r.family)))); facts.hidden = false; speakable(facts);
  if (first) writeRecord(res);
  for (const p of ST.pins) { p.el.classList.add('open'); p.el.classList.remove('new'); }
  await hold([W.result(r)], HOLD);
  showMark(res); }
function showMark(res) { ST.step = 'mark'; const sym = { tick: '✓', dash: '–', cross: '✕' }[res.r.mark];
  markRow.replaceChildren(el('span', '', W.markLine), el('i', `mark ${({ tick: 'g', dash: 'f', cross: 'p' })[res.r.mark]}`, sym)); markRow.hidden = false;
  if (res.r.mark === 'tick') { chime(); bright(); } else SOUND.knock();
  [...stopsW.children].forEach((st) => { const t = res.r.trips[+st.dataset.k]; st.classList.toggle('sd-another', res.r.mark !== 'tick' && t.wasted); st.querySelector('.sd-stoppic').classList.add('rc-openable'); });
  const ringed = !!stopsW.querySelector('.sd-another'); if (ringed) ST.w5said = true; say(ringed ? [W.w5] : [W.result(res.r)]); // the band never grows (PROUD-PLAN item 2)
  const again = btn(W.tryAgain, `sun ${res.r.mark === 'tick' ? 'sd-still' : ''}`, () => tryAgain()), fin = btn(W.finish, `sun ${res.r.mark === 'tick' ? '' : 'sd-still'}`, () => finish());
  setTray([again, fin]); drawTries(); }
function drawTries() { if (ST.tries.length < 2) { setLeft([]); return; } setLeft(ST.tries.map((t, i) => { const b = btn('', 'sun small sd-still sd-trybtn', () => { acted(); showTry(i); }); b.setAttribute('aria-label', `${i + 1}`); b.innerHTML = tracksPic(t); if (i === ST.showing) b.classList.add('in'); return b; })); }
function tracksPic(t) { const map = ([x, z]) => [((x + 60) / 62 * 40 + 2).toFixed(1), ((z - 2) / 40 * 32 + 2).toFixed(1)]; const [cx, cz] = map(CPX);
  let s2 = '<svg viewBox="0 0 44 36" aria-hidden="true"><rect width="44" height="36" rx="3" fill="#eef3fb"/>'; for (const tr of t.r.trips) { const [x, z] = map(X.tripStand[tr.mark]); s2 += `<line x1="${cx}" y1="${cz}" x2="${x}" y2="${z}" stroke="${tr.wasted ? '#c84a3a' : '#2f9a4c'}" stroke-width="2.4" stroke-linecap="round"/><circle cx="${x}" cy="${z}" r="2.6" fill="#1d2433"/>`; }
  return `${s2}<circle cx="${cx}" cy="${cz}" r="2.6" fill="#3d5fa8"/></svg>`; }
function showTry(i) { if (ST.step !== 'mark') return; ST.showing = i; const res = ST.tries[i]; drawTracks(res, i > 0); drawStops(res);
  facts.replaceChildren(el('div', 'rc-fact', W.wasted(res.r.wasted)), el('div', 'rc-fact', W.reached(clock(res.r.family)))); speakable(facts); showMark(res); }

// ---- step 9: looking closer: Scout's mark beside what was really there -----------------------------------------------------------------------------
function inspect(p) { if (!['mark', 'result'].includes(ST.step)) return; acted(); const prev = ST.step; ST.step = 'inspect'; SOUND.camera('toy');
  const big = el('div', 'sd-insp'), n = p.n; let there;
  if (p.kind === 'foot') { there = photo({ picture: p.pic, words: p.words }); big.append(there); }
  else { const mk = slip({ words: `${n}`, lamps: LAMPS[n], sure: W.sign[n] }); mk.classList.add('sd-insp-mark');
    if (p.kind === 'jas') there = note({ who: 'jas', words: W.jas });
    else { const pic = p.pic || (ST.pins.find((q) => q.kind === 'mark' && q.n === n && !q.heat) || {}).pic || (ST.tries[ST.showing].pics.find((q) => q.n === n) || {}).pic || X.snap(X.lowCam(n));
      there = photo({ picture: pic, words: p.words || W.cap.cam[n] }); if (p.kind === 'flag') there.append(el('div', 'sd-insp-flag', `${W.checked} ✓`)); }
    const join = el('i', 'sd-join'); big.append(mk, join, there); }
  there.classList.add('sd-insp-there'); overlay.replaceChildren(big); overlay.className = 'sd-overlay sd-ov-insp'; overlay.hidden = false;
  const keep = $('say').innerHTML; if (n && W.inspect[n]) say([W.inspect[n]]);
  const close = () => { overlay.hidden = true; overlay.removeEventListener('click', close); ST.step = prev === 'inspect' ? 'mark' : prev; $('say').innerHTML = keep; };
  setTimeout(() => overlay.addEventListener('click', close), 150); }

function writeRecord(res) { const one = { reachedAt: clock(res.r.family), wasted: res.r.wasted, mark: res.r.mark }; const firstNow = !ST.firstDone; ST.firstDone = true;
  const cur = firstNow ? null : record.get('search'); if (firstNow) ST.firstAnswer = res.answer;
  record.put('search', { firstAnswer: firstNow ? res.answer : (cur && cur.firstAnswer) || res.answer, footprints: ST.everFoot || !!(cur && cur.footprints), flights: res.flights, photographs: res.photos,
    trips: res.r.trips.map((t) => t.mark), first: firstNow ? one : (cur && cur.first) || one, last: one, tries: ST.tries.length });
  record.daybookSet('search', [{ time: clock(SEARCH.start), answer: res.answer, about: 'scout' }, ...res.r.trips.map((t) => ({ time: clock(arrive(t)), answer: null, about: t.place }))]); }

// ---- step 10: flying the search again ----------------------------------------------------------------------------------------------------------------
async function tryAgain() { if (ST.step !== 'mark') return; decide(); ST.step = 'again'; setTray([]); setLeft([]); markRow.hidden = true; facts.hidden = true;
  const from = ST.clockM, to = SEARCH.start; tw(2, (k) => setClock(Math.round(from + (to - from) * k))); SOUND.creak();
  await hold([W.again], HOLD);
  // the run starts again: the marks as Scout left them, the team and the family back where they were
  stopsW.hidden = true; stopsW.replaceChildren(); tracks.forEach(clearGroup); tracks = []; faint = clearGroup(faint); footLine = clearGroup(footLine);
  pinsW.replaceChildren(); ST.pins = []; for (const n of ST.checked) { X.flags[n].root.visible = false; X.setColumn(n, true); } ST.checked.clear();
  Object.assign(ST, { steps: [], at: 0, low: false, lowK: 0, runFlights: 0, flights: [], photos: {}, photoList: [], footprints: false, compare: false, jas: false, evidence: false, answer: null, tripPics: [] });
  X.door.rotation.y = 0; X.setFamOut(false); X.familyIn(); X.setBeaWave(true); X.teamHome(); X.sledgers();
  const high = X.startHigh(); ST.cam = 'anim'; const fromC = { eye: X.CAM.eye.clone(), at: X.CAM.at.clone(), fov: X.CAM.fov }; X.setScout(high.pos, high.dir);
  await tw(1.6, (k) => X.setCam(X.mix(fromC, X.flyCam(high.pos, high.dir), ease(k)))); ST.hover = high; setClock(SEARCH.start); slipStep(); }

// ---- step 11: the end ----------------------------------------------------------------------------------------------------------------------------------
async function finish() { if (ST.step !== 'mark') return; C.moveOn++; acted(); ST.step = 'end'; setTray([]); setLeft([]); markRow.hidden = true; facts.hidden = true; stopsW.hidden = true; pinsW.replaceChildren();
  tracks.forEach(clearGroup); faint = clearGroup(faint); ST.cam = 'anim'; const fromC = { eye: X.CAM.eye.clone(), at: X.CAM.at.clone(), fov: X.CAM.fov };
  // at the car park, low: the sled arrives, Grandma Bea, Tobi and Lila get into their car, which Bo has dug out, and Tobi waves at Scout
  X.bo(); X.setScout(V3(START.hover[0] - 3, H(...START.hover) + 5, START.hover[1] - 2), [-1, 0]); X.setFamOut(true); X.door.rotation.y = 0;
  const car = V.beaCar.position, cp = X.V.places.carPark; X.putW(P.bea, car.x + 1.4, car.z + 0.6, -1.4); X.putW(P.tobi, car.x + 1.8, car.z - 0.6, 2.4); X.putW(P.lila, car.x + 2.2, car.z + 1.1, -1.8);
  for (const who of [P.bea, P.tobi, P.lila]) who.pose('stand'); X.putW(P.bo, car.x - 1.2, car.z - 1.8, 0.6);
  const endC = { eye: V3(car.x + 4.8, H(car.x + 4.8, car.z + 4.6) + 2.4, car.z + 4.6), at: V3(car.x + 1.2, H(car.x, car.z) + 0.9, car.z + 0.2), fov: 48 };
  await tw(1.8, (k) => X.setCam(X.mix(fromC, endC, ease(k)))); X.teamHome(); SOUND.scrape(); P.tobi.wave && P.tobi.wave(2); P.tobi.look && P.tobi.look(X.scout.root.position.toArray()); jingle(); void cp;
  try { if (FRAMED) window.parent.postMessage({ rescueCrew: 'end', part: PART }, '*'); } catch (e) { /* played by itself */ }
  const last = ST.tries[ST.tries.length - 1];
  await hold([last && last.r.mark === 'tick' ? W.endTick : W.endOther], HOLD);
  await hold([W.noon], HOLD);
  setTray([btn(NEXT || W.playAgain, 'sun', () => { C.moveOn++; acted(); try { if (FRAMED) window.parent.postMessage({ rescueCrew: 'next', part: PART }, '*'); else location.href = location.pathname; } catch (e) { location.href = location.pathname; } })]); }

// ---- the round map button, the discovery glass, what can be pressed ---------------------------------------------------------------------------------
if (!FRAMED) cornerButton({ into: view, icon: 'map', says: W.mapWords, label: W.mapWords, buttonClass: 'btn sun', map: () => { location.href = '../../game/index.html'; } });
glass(DISCOVERIES, { slip: 'top' });
clickLevel({ press: '.sd-ring, .sd-arrow, .sd-foot, .sd-flagb, .sd-slipw, .sd-pin.open, .sd-stoppic.rc-openable', next: '.sd-next', notNext: '.sd-still', title: ['Rescue Crew', 'Search Drone'] });

// ---- what a play script may read ---------------------------------------------------------------------------------------------------------------------
const centre = (e) => { if (!e || e.hidden) return null; const r = e.getBoundingClientRect(); if (r.width < 2) return null; return [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)]; };
const byText = (sel, t) => [...document.querySelectorAll(sel)].find((b) => b.textContent.trim() === t);
const targets = new Proxy({}, { get(o, key) { const [a, b] = String(key).split(':');
  if (a === 'ring') return centre(rings[b]); if (a === 'arrow') return centre(arrows[b]); if (a === 'mark') return centre(rings[b]) || centre(arrows[b]);
  if (a === 'foot') return centre(footB); if (a === 'slip') return centre(slipW); if (a === 'answer') return centre(overlay.querySelector(`[data-answer="${b}"]`)); if (a === 'lower') return centre(lowerB);
  if (a === 'photo') return centre(photoB); if (a === 'send') return centre(sendB); if (a === 'nobody') return centre(nobodyB); if (a === 'flag') return centre(flagBs[b]);
  if (a === 'heat') return centre(heatB); if (a === 'camera') return centre(camB); if (a === 'compare') return centre(compareB); if (a === 'stop') return centre(stopsW.querySelector(`.sd-stop[data-n="${b}"] .sd-stoppic`));
  if (a === 'pin') return centre(ST.pins[+b] && ST.pins[+b].el); if (a === 'pinkind') { const p = ST.pins.find((q) => q.kind === b || `${q.kind}${q.n}` === b); return centre(p && p.el); }
  if (a === 'overlay') return centre(overlay); if (a === 'land') { const v = view.getBoundingClientRect(); return [Math.round(v.left + v.width * 0.62), Math.round(v.top + v.height * 0.82)]; }
  if (a === 'text') return centre(byText('button', b)); return null; } });
window.rescue = { get step() { return ST.step; }, counts: C, targets, state: ST, part: PART, record: () => record.get('search'), clock: () => clock(ST.clockM),
  florence: () => $('say').innerText, juno: () => (junoB.hidden ? '' : junoB.innerText), facts: () => [...facts.querySelectorAll('.rc-fact')].map((f) => f.textContent),
  lowK: () => ST.lowK, treesBy: () => Object.fromEntries(Object.entries(MARKS).map(([n, m]) => [n, [2, 3, 4, 5].map((r) => V.trees.near(m.base[0], m.base[1], r).length)])), blown: () => ({ rings: blow.n, trees: blow.trees.length, sway: blow.sway }), rate: () => rate, scoutY: () => X.STATE.pos.y, pins: () => ST.pins.map((p) => p.words), battery: () => battW.textContent,
  last: () => { const t = ST.tries[ST.tries.length - 1]; return t ? { trips: t.r.trips.map((x) => x.mark), reached: clock(t.r.family), wasted: t.r.wasted, mark: t.r.mark } : null; } };

// ---- the start, and the address of each step (?at=) for single pictures --------------------------------------------------------------------------------------
setScene(s); start();
const sleep = (sec) => new Promise((r) => setTimeout(r, sec * 1000));
const press = async (sel) => { for (let i = 0; i < 40; i++) { const b = document.querySelector(sel); if (b) { b.click(); return; } await sleep(0.1); } };
// for ?at= only: Scout jumps to a mark at once
function jumpTo(n) { const to = X.hoverFor(n, [X.STATE.pos.x, X.STATE.pos.z]); ST.steps.push({ fly: n }); ST.runFlights++; ST.flights.push(n); X.setScout(to.pos, to.dir); ST.hover = to; ST.at = n; ST.cam = 'hover'; ST.step = 'over'; ST.lowSeen = true; setClock(R().clock); drawBattery(R().cellsLeft); overUI(); }
function jumpLow(n, heat = false) { jumpTo(n); ST.lowK = 1; becomeLow(); if (heat) setPicture(true); }
async function jump(at) {
  await sleep(0.6);
  if (at.startsWith('start')) { opening(); const k = +at.split('-')[1] || 1; for (let i = 1; i < k; i++) { await sleep(0.3); await press('[data-instruct="next"]'); } return; }
  const high = X.startHigh(); X.setScout(high.pos, high.dir); ST.hover = high; ST.cam = 'anim'; X.setCam(X.flyCam(high.pos, high.dir));
  if (at === 'slip') { slipStep(); return; }
  if (at === 'slip-open') { slipStep(); openSlip(); return; }
  if (at === 'first-trip') { slipStep(); openSlip(); answer('go'); return; }
  ST.answer = 'look'; flyStep();
  if (at === 'fly') return;
  if (at === 'footprints' || at === 'compare') { footClick(); if (at === 'compare') toggleCompare(); return; }
  if (at === 'low-try') { jumpTo(1); ST.lowSeen = false; lowPages(); return; }
  const m = /^(low|heat)-(\d)$/.exec(at); if (m) { jumpLow(+m[2], m[1] === 'heat'); return; }
  if (at === 'decide') { jumpLow(2); return; }
  ST.steps.push({ photo: 'footprints' }); ST.footprints = true; ST.evidence = true;
  jumpLow(3); takePhoto();
  if (at === 'family') { sendTeam(); return; }
  ST.steps.push({ send: true }); const r = R(); setClock(r.family); X.setFamOut(true); reached(r); const p = result(true);
  await sleep(3.6); if (at === 'result') return;
  await press('[data-instruct="hold"]'); await p; await sleep(0.4);
  if (at === 'mark') return;
  if (at === 'inspect') { inspect(ST.pins.find((q) => q.n === 3)); return; }
  if (at === 'again') { tryAgain(); return; }
  if (at === 'end') { finish(); }
}
if (AT) jump(AT); else setTimeout(() => opening(), 300);
