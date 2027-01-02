// Demand Detective, step 1 of Power City (levels/1-demand-detective/BRIEF.md), built on the shared city (../../city/) and the level kit.
// The child drags the hour along a rail and Lantern Street replays yesterday; each hour lights a lantern at the height of that hour's use.
// Then the child pins flags on the three busy times, finds who is using the power, and gives the Forecaster two past days to learn from.
// Everything in the street is set from the hour as a smooth function: nothing is made or removed while the bead moves.
// Every word on the screen is a placeholder from the brief; the words the brief only gives as examples are listed in QUESTIONS.md.
import { $, ui, btn, says, setStep, setTray, setPlace, esc } from '../../../level-kit/shell.js';
import { THREE, newScene, setScene, start, hitBox, QS, cam, view, canvas, tw, wait } from '../../../level-kit/stage.js';
import { beep, chime, jingle } from '../../../level-kit/sound.js';
import { reduced } from '../../../engage/base.js';   // the engagement round (docs/redesign/engagement/BUILD-PLAN.md, 2.6, PC-7): the guess stands in the street during the test
import { sfx } from '../../../engage/sound.js';
import { heldBreath, bright } from '../../city/tune.js';
import { pages, hold } from '../../../instruct/instruct.js';
import { glass, found } from '../../../discovery/discovery.js';
import { DISCOVERIES } from '../../city/discoveries.js';
import { speakable } from '../../../explorer/speak.js';   // reading aloud, started by the child (Part 2)
import { buildCity, CAMERAS, COLOURS } from '../../city/city.js';
import { citizen } from '../../city/people.js';
import { tram } from '../../city/things.js';
import { U } from '../../city/mats.js';

const PART = '1-demand-detective', AT = QS.get('at'), NEXT = QS.get('next'), FRAMED = window.parent !== window;
setPlace({ number: 6, town: 'Power City,', level: 'Demand Detective', label: '' });

// ---- the numbers of the brief ------------------------------------------------------------------------------------------------------------
// yesterday, a Thursday and a school day: the use of power in each hour, 0 to 10
const Y = [2, 2, 2, 2, 2, 3, 5, 8, 8, 5, 4, 4, 5, 4, 4, 7, 8, 7, 9, 10, 9, 7, 4, 3];
// last Friday: yesterday's numbers, with 7 at 15:00 and 9 at 20:00 (the same as yesterday)
const FRI = Y.slice(); FRI[15] = 7; FRI[20] = 9;
const DAYS = {
  monday: { name: 'Monday, a school day', short: 'Monday', school: true, v: [2, 2, 2, 2, 2, 3, 5, 8, 7, 5, 4, 4, 5, 4, 4, 7, 7, 7, 9, 9, 9, 7, 4, 3] },
  thursday: { name: 'Thursday, a school day', short: 'Thursday', school: true, v: Y },
  sunday: { name: 'Sunday', short: 'Sunday', school: false, v: [2, 2, 2, 2, 2, 2, 2, 3, 4, 5, 7, 6, 6, 5, 5, 3, 5, 6, 8, 9, 9, 7, 4, 3] },
  parade: { name: 'Saturday, the night of the Lantern Parade', short: 'Saturday', school: false, v: [2, 2, 2, 2, 2, 2, 3, 5, 5, 4, 4, 4, 4, 4, 4, 4, 5, 4, 6, 10, 10, 10, 10, 5] },
};
const ORDER = ['monday', 'thursday', 'sunday', 'parade'];
// the three busy times, and which places use the most then (either of two is accepted)
const BUSY = [{ hours: [7, 8], best: ['homes', 'trams'] }, { hours: [15, 16, 17], best: ['trams', 'school'] }, { hours: [18, 19, 20], best: ['homes'] }];
const periodOf = (h) => BUSY.findIndex((b) => b.hours.includes(h));
// the share of each place in each busy hour, drawn as a small lantern beside the place (QUESTIONS.md)
const SHARE = { 7: { school: 0, homes: 4, trams: 4, bakery: 1 }, 8: { school: 2, homes: 3, trams: 3, bakery: 1 }, 15: { school: 3, homes: 1, trams: 3, bakery: 1 }, 16: { school: 3, homes: 2, trams: 3, bakery: 1 },
  17: { school: 3, homes: 2, trams: 3, bakery: 1 }, 18: { school: 0, homes: 6, trams: 2, bakery: 1 }, 19: { school: 0, homes: 7, trams: 2, bakery: 1 }, 20: { school: 0, homes: 7, trams: 1, bakery: 1 } };

// ---- the words of the brief ---------------------------------------------------------------------------------------------------------------
const W = {
  s1T: 'Drag the day', s1p: ['This is Lantern Street. Yesterday is saved in these lanterns.'], s1: ['Drag the yellow bead along the rail to move through the day. A lantern rises higher when the street uses more power.'],
  s1b: ['Look at what the people are doing when the lanterns are high.', 'Drag the yellow bead along the rail to move through the day.'],
  lit: (n) => `Lanterns lit: ${n} of 24`,
  s2T: 'Three busy times', s2: ['That is the shape of a school day. Three times of day are busier than the rest. Click a lantern at each busy time to pin a flag on it.'],
  again2: 'Click a lantern at each busy time to pin a flag on it.',
  low: ['That lantern hangs lower than its neighbours. Look for the highest ones.'],
  flags: (n) => `Flags: ${n} of 3`,
  s3T: 'Who is using the power?', ask: (h) => `It is ${h}:00. Which place is using the most power now? Click it.`,
  s4T: 'Days for the Forecaster', s4p: ['Tomorrow is Friday, a school day. The Forecaster guesses tomorrow from days it has already seen.'], s4: ['Give it two days to learn from. Drag two cards onto its tray, or click a card and then the tray.'],
  missed: ['That card went back. Drop it on the yellow tray on the Forecaster, or click a card and then the tray.'],
  pickFirst: ['Click a card first, and then the tray.'],
  tray: "The Forecaster's tray",
  s5T: 'The guess', s5: ['This pale string is the Forecaster\'s guess for a Friday.'], testB: 'Test the guess on a real Friday',
  s6T: 'The test', s6: ['Last Friday was kept secret from the Forecaster. Here is what really happened on it.'],
  s7T: 'The result', s7: ['The Forecaster did not make a mistake in its sums. It can only learn from the days it is given.'],
  s8T: 'Keep or change', tryB: 'Try other days', keepB: 'Keep these days',
  keptClose: ['The Forecaster is ready for tomorrow. It knows the shape of a school day.'],
  keptLoose: ['You have kept these days. The Forecaster\'s guess for tomorrow will be loose. You can come back and change them.'],
  mapB: 'Back to the city map', earlier: 'Days you tried before',
  r: {
    mClose: 'The guess was close at 7:00.', mLow: 'The guess was too low at 7:00, because Sunday has no school and people get up later.',
    aClose: 'The guess was close at 15:00.', aLow: 'The guess was too low at 15:00, because Sunday has no school.',
    eClose: 'The guess was close in the evening.', eHigh: 'The guess was far too high in the evening, because the parade happens only once a year.',
  },
};
const PLACE_NAME = { school: 'The school', homes: 'The homes', trams: 'The tram stop', bakery: 'The bakery' };
// what Florence says when a place is clicked at a busy hour: the picture there, in words (QUESTIONS.md lists the ones the brief only gives as examples)
function placeWords(place, h) {
  const p = periodOf(h);
  if (p === 0) return {
    homes: `Yes. At ${h}:00 people are getting up. Kettles and showers are on, and the trams are full.`,
    trams: `Yes. At ${h}:00 people are getting up. Kettles and showers are on, and the trams are full.`,
    school: h === 7 ? 'The school is still closed at 7:00. Its windows are dark. Try another place.' : 'The school is only just opening at 8:00. Its lights have just come on. Try another place.',
    bakery: `The bakery has been open since 5:00, and its oven uses only a little. Try another place.` }[place];
  if (p === 1) return {
    trams: `Yes. At ${h}:00 school is out. The children are going home, and the trams are full again.`,
    school: `Yes. At ${h}:00 school is out. The children are going home, and the trams are full again.`,
    homes: `Most homes are still empty at ${h}:00. Only a few windows are lit. Try another place.`,
    bakery: `The bakery is quiet at ${h}:00. Try another place.` }[place];
  return {
    homes: `Yes. At ${h}:00 everyone is at home. Ovens, lights and televisions are on in every home.`,
    trams: `The trams are quieter at ${h}:00. Most people are already at home. Try another place.`,
    school: `The school is closed at ${h}:00. Its windows are dark. Try another place.`,
    bakery: `The bakery is closing for the day. Try another place.` }[place];
}

// ---- the record powercity.v1 -----------------------------------------------------------------------------------------------------------------
const REC = 'powercity.v1';
const readRec = () => { try { const r = JSON.parse(localStorage.getItem(REC) || '{}'); return r && typeof r === 'object' && !Array.isArray(r) ? r : {}; } catch (e) { return {}; } };
const writeRec = (fn) => { try { const r = readRec(); fn(r); localStorage.setItem(REC, JSON.stringify(r)); } catch (e) { /* the level still plays */ } };
const R0 = readRec(), CNAME = typeof R0.colour === 'string' ? R0.colour : 'mint';
const COL = COLOURS[CNAME] || (/^#[0-9a-f]{6}$/i.test(CNAME) ? CNAME : COLOURS.mint);

// ---- the counts (BUILDER-RULES.md, "Proof by a real mouse") -----------------------------------------------------------------------------------
const T0 = performance.now(), C = { moveOn: 0, decisions: 0, longestWait: 0, firstAction: null }; let busyAt = 0;
const acted = () => { if (C.firstAction == null) C.firstAction = +((performance.now() - T0) / 1000).toFixed(1); };
const busy = (on) => { if (on) busyAt = performance.now(); else if (busyAt) { C.longestWait = Math.max(C.longestWait, +((performance.now() - busyAt) / 1000).toFixed(1)); busyAt = 0; } };
const decide = (what) => { C.decisions++; pc.log.push(what); };

// ---- the scene: the shared city, from the brief's camera ------------------------------------------------------------------------------------
const s = newScene(60);
const CAM = CAMERAS.lanternStreet;   // eye [-21, 3, 31], looking north at the three fronts, field of view 38 (settled by the director)
const city = buildCity(s, { hour: 6, colour: COL, hide: ['lanternSouth', 'lanternQuarter'], trams: 'none', walkers: false, people: ['amara', 'jonas', 'rivera'], lit: 1, jars: 6, centre: [-21, 21], shadowHalf: 42, bloomMax: 0.5, winMax: 0.55, nearKerbLamps: false });  // PROUD-PLAN item 16: no lamps on the near (south) kerb of Lantern Street in this level
const snd = city.snd;
// The picture always shows the same width of the street, so that the 24 lanterns span it from edge to edge at every window size and
// stand exactly over the hours of the rail. At 1280 by 720 this is the director's field of view of 38.
const REF_A = 1280 / 520, HF = Math.atan(Math.tan(CAM.fov * Math.PI / 360) * REF_A);
Object.assign(s, { eye: CAM.eye, at: CAM.at, fov: CAM.fov, still: true, bloom: 0.62, ao: 0.75,
  camera: (c) => { const A = Math.max(0.6, view.clientWidth / Math.max(1, view.clientHeight)); c.fov = 2 * Math.atan(Math.tan(HF) / A) * 180 / Math.PI; c.position.set(...CAM.eye); c.lookAt(...CAM.at); } });
const toEye = (x, z) => Math.atan2(CAM.eye[0] - x, CAM.eye[2] - z);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const childC = () => U.uChild.value;

// ---- the people ---------------------------------------------------------------------------------------------------------------------------------
const P = city.people, F = city.forecaster, AM = P.amara;
const FC0 = [-29.4, 0, 19.0], AM0 = [-26.8, 0, 20.8];
AM.at(...AM0).face(toEye(AM0[0], AM0[2]) + 0.2); AM.look(CAM.eye);
F.root.position.set(...FC0); F.root.rotation.y = 0.5; F.eyeOn(0.2);
P.jonas.at(-11.6, 0, 15.4).face(0.05).pose('hold'); P.rivera.at(-29.0, 0, 15.7).face(0.25);
// Jonas's tray of bread, in his hands from 5:00
const loafTray = new THREE.Group(); { const m = (c) => new THREE.MeshLambertMaterial({ color: c }); const t = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.05, 0.4), m('#6a4428')); loafTray.add(t);
  for (let k = 0; k < 3; k++) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.12, 0.3), m(k === 1 ? '#c98a3e' : '#d9a35e')); l.position.set(-0.19 + k * 0.19, 0.08, 0); loafTray.add(l); } }
loafTray.position.set(0, -0.72, 0.18); P.jonas.arms[1].add(loafTray);

// The street's own people, each following a timetable through yesterday: keys are [hour, x, z, shown]. A key's "shown" holds until the next key.
const DOOR = [-22.9, 14.3], Q = [[-19.4, 17.4], [-18.3, 17.5], [-17.2, 17.4], [-22.4, 16.1], [-23.4, 16.2], [-16.2, 17.5]];
const crowd = [];
function timed(p, keys, k = 1) { const c = { p, keys, sw: 0, lx: null, lz: null }; crowd.push(c); return c; }
for (let i = 0; i < 6; i++) { const B = i < 3 ? 7.03 : 8.03, q = Q[i];
  timed(citizen(s.g, 40 + i), [[0, DOOR[0], DOOR[1], 0], [6.2 + 0.08 * i, DOOR[0], DOOR[1], 1], [6.42 + 0.08 * i, q[0], q[1], 1], [B, q[0], q[1], 1], [B + 0.02, q[0], 18.1, 0],
    [17.05 + 0.015 * i, q[0], 18.1, 1], [17.26 + 0.03 * i, DOOR[0], DOOR[1], 0]]); }
for (let i = 0; i < 5; i++) { const gate = [-29.6 + (i % 2) * 0.4, 15.4], out = i < 3 ? [[15.32 + 0.03 * i, -38, 15.6 + 0.2 * i, 0]] : [[15.28 + 0.03 * i, Q[i - 2][0], Q[i - 2][1], 1], [16.03, Q[i - 2][0], Q[i - 2][1], 1], [16.05, Q[i - 2][0], 18.1, 0]];
  timed(citizen(s.g, 60 + i, { k: 0.7 }), [[0, -7.6, 15.7, 0], [7.85 + 0.07 * i, -7.6, 15.6 + 0.3 * (i % 2), 1], [8.22 + 0.07 * i, gate[0], gate[1], 1], [8.26 + 0.07 * i, gate[0], 14.2, 0],
    [15.0 + 0.025 * i, gate[0], 14.3, 1], [15.06 + 0.025 * i, gate[0] + (i % 2 ? 0.7 : -0.7), 15.6, 1], ...out]); }
for (let i = 0; i < 3; i++) timed(citizen(s.g, 80 + i), [[0, -35, 15.9, 0], [11.5 + 0.06 * i, -35, 15.9, 1], [11.85 + 0.06 * i, -14.4 - 0.95 * i, 16.0, 1], [12.25 + 0.12 * i, -14.4 - 0.95 * i, 16.0, 1], [12.55 + 0.12 * i, -7.4, 16.0, 0]]);
timed(citizen(s.g, 90), [[0, -35, 15.9, 0], [9.4, -35, 15.9, 1], [10.1, -7.4, 15.9, 0], [13.2, -7.4, 15.9, 1], [13.9, -35, 15.9, 0], [19.1, -35, 16.1, 1], [19.8, -7.4, 16.1, 0]]);
timed(citizen(s.g, 91), [[0, -7.4, 16.4, 0], [10.4, -7.4, 16.4, 1], [11.1, -35, 16.4, 0], [14.1, -35, 16.4, 1], [14.8, -7.4, 16.4, 0], [20.0, -7.4, 16.3, 1], [20.7, -35, 16.3, 0]]);
function playCrowd(h, dt, t) {
  for (const c of crowd) { const k = c.keys; let a = k[0], b = k[0];
    if (h >= k[k.length - 1][0]) { a = b = k[k.length - 1]; } else for (let i = 0; i < k.length - 1; i++) if (h >= k[i][0] && h < k[i + 1][0]) { a = k[i]; b = k[i + 1]; break; }
    const f = b[0] > a[0] ? (h - a[0]) / (b[0] - a[0]) : 0, x = a[1] + (b[1] - a[1]) * f, z = a[2] + (b[2] - a[2]) * f, shown = !!a[3];
    c.p.root.visible = shown; c.p.tick(t, dt); if (!shown) { c.lx = null; continue; }
    const moving = a[1] !== b[1] || a[2] !== b[2], d = c.lx == null ? 0 : Math.hypot(x - c.lx, z - c.lz);
    c.p.root.position.set(x, 0, z); c.p.root.rotation.y = moving ? Math.atan2(b[1] - a[1], b[2] - a[2]) : toEye(x, z);
    if (moving && d > 0.0001) { c.sw += Math.min(d, 1.5) * 2.6; const sw = Math.sin(c.sw) * 0.55; c.p.legs[0].rotation.x = sw; c.p.legs[1].rotation.x = -sw; c.p.arms[0].rotation.x = -sw * 0.7; c.p.arms[1].rotation.x = sw * 0.7; }
    c.lx = x; c.lz = z; } }

// a cat asleep on the school's railing in the night, which hops down and walks away at dawn
const cat = new THREE.Group(); { const m = new THREE.MeshLambertMaterial({ color: '#3a3440' }), b = (w, h, d, x, y, z) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.castShadow = true; cat.add(o); return o; };
  b(0.46, 0.22, 0.22, 0, 0.13, 0); const hd = b(0.2, 0.18, 0.2, 0.27, 0.24, 0); for (const s2 of [-1, 1]) { const e = b(0.05, 0.08, 0.05, 0.3, 0.36, s2 * 0.06); e.rotation.z = 0.2; }
  const tail = b(0.32, 0.05, 0.05, -0.36, 0.2, 0); tail.geometry.translate(-0.12, 0, 0); cat.userData.tail = tail; cat.userData.head = hd;
  for (const s2 of [-1, 1]) { const eye = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.035, 0.04), new THREE.MeshBasicMaterial({ color: '#d8e86a' })); eye.position.set(0.37, 0.26, s2 * 0.05); cat.add(eye); } }
s.g.add(cat);
function playCat(h, t) { cat.visible = h < 5.55; if (!cat.visible) return; const k = sm(5.3, 5.55, h); cat.position.set(-24.6 + k * 2.4, 1.32 * (1 - sm(5.32, 5.42, h)), 14.95); cat.rotation.y = k > 0 ? 0 : -0.9;
  cat.userData.tail.rotation.y = Math.sin(t * 1.4) * 0.5; cat.userData.head.rotation.y = Math.sin(t * 0.37) * 0.3; }

// two trams, which pass along the rails at set times and stop at the tram stop
const TRAMS = [0, 1].map(() => { const t = tram(s.g); t.lit(1); t.root.position.set(-90, 0, 18); return { t, wasAt: false }; });
const PASS = [7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22];
let rollK = -1;
function playTrams(h, dt, t) { let moving = 0;
  TRAMS.forEach((tr, k) => { let x = null;
    for (const H of PASS) { if (H % 2 !== k) continue; const m = (h - H) * 60; if (m < -7 || m > 14) continue;
      x = m < 0 ? -18 - 36 * Math.pow(-m / 7, 2) : m <= 4 ? -18 : -18 + 44 * Math.pow((m - 4) / 10, 2);
      const at = m >= 0 && m <= 4; if (at && !tr.wasAt) { tr.t.ring(); if (live.hourMoved) snd.bell(); } tr.wasAt = at; if (!at) moving++; }
    tr.t.root.visible = x != null; if (x != null) tr.t.root.position.set(x, 0, 18); else tr.wasAt = false; tr.t.tick(t, dt); });
  const rk = moving && live.hourMoved ? 0.6 : 0; if (rk !== rollK) { rollK = rk; snd.roll(rk); } }

// ---- small lights of the street: one window at night, televisions in the evening, two lamps, kettles and cooking steam ---------------------
const soft = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 2, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.5, 'rgba(255,255,255,.45)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); return t; })();
const quad = (x, y, z, w, h, col) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0, depthWrite: false })); m.position.set(x, y, z); s.g.add(m); return m; };
const oneWindow = quad(-13.0, 4.62, 13.87, 0.96, 1.76, new THREE.Color('#ffb469').multiplyScalar(1.9));
const tvs = [[-22.0, 4.62], [-20.0, 1.62], [-11.0, 4.62]].map(([x, y]) => quad(x, y, 13.88, 0.96, 1.76, new THREE.Color('#5f8dff').multiplyScalar(1.6)));
const lampGlow = [[-28, 4.4, 15.6], [-12, 4.4, 15.6]].map((p) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: soft, color: '#ffc98a', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); sp.position.set(...p); sp.scale.set(2.4, 2.4, 1); s.g.add(sp); return sp; });
const STEAM_AT = [[-20.4, 4.0, 14.6], [-20.4, 7.0, 14.6], [-21.4, 4.0, 14.6], [-11.2, 3.6, 14.4]];
const steam = Array.from({ length: 28 }, (_, i) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: soft, color: '#ffffff', transparent: true, opacity: 0, depthWrite: false })); sp.userData = { e: i % STEAM_AT.length, ph: (i * 0.137) % 1 }; s.g.add(sp); return sp; });
// PROUD-PLAN round 2, item 6 (round 1, item 18): people in the windows of the homes, as head and shoulders, dark warm shapes half a pane wide against
// the amber light. Panes from the homes' own grid (bays 2 wide, floors 3 high, the grid the televisions use), on the tall house, the bakery's homes
// and the corner house, none with a television. Three are home in the morning (6:30 to 8:30), all eight in the evening (18:00 to 21:30).
// They are toys: under the pointer one turns, a click makes it wave with the level's "hello". No ring, and they never change the game.
const WIN_PEOPLE = [[-19, 7.62], [-17, 7.62], [-13, 7.62], [-11, 7.62], [-19, 4.62], [-35, 4.62], [-17, 1.62], [-35, 1.62]], MORNING = [4, 2, 6], WAVERS = [1, 5];
const PERSON = new THREE.MeshBasicMaterial({ color: '#3a2a22', transparent: true, opacity: 0 });
const winPeople = WIN_PEOPLE.map(([x, y], i) => {
  const back = quad(x, y, 13.875, 0.96, 1.76, new THREE.Color('#ffb469').multiplyScalar(1.5));   // the lit pane behind the person
  const g = new THREE.Group(); g.position.set(x + (i % 2 ? 0.12 : -0.12), y - 0.88, 13.89); s.g.add(g);
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.36, 0.04), PERSON); body.position.y = 0.18; g.add(body);
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.3, 0.04), PERSON); head.position.y = 0.53; g.add(head);
  const arm = new THREE.Group(); arm.position.set(0.22, 0.32, 0); const fore = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.34, 0.04), PERSON); fore.position.y = 0.17; arm.add(fore); arm.visible = false; g.add(arm);
  const p = { g, back, arm, k: 0, turn: 0, wave: -10, lift: -10, ph: i * 1.37 };
  hitBox(s, g, 0, 0.35, 0, 0.6, 0.8, 0.3, () => g.visible, () => { p.wave = performance.now() / 1000; snd.hello(); });
  return p; });
let hoverPerson = null;
function playWindowPeople(h, t) {
  const morning = sm(6.5, 6.65, h) * (1 - sm(8.35, 8.5, h)), evening = sm(18.0, 18.15, h) * (1 - sm(21.35, 21.5, h)), now = performance.now() / 1000;
  winPeople.forEach((p, i) => { const k = Math.max(evening, MORNING.includes(i) ? morning : 0); p.k = k; p.g.visible = k > 0.01; p.back.material.opacity = k * 0.9;
    if (!p.g.visible) return;
    p.g.scale.setScalar(0.6 + 0.4 * k); p.g.rotation.z = Math.sin(t * 0.9 + p.ph) * 0.06;
    p.turn += ((p === hoverPerson ? 0.9 : 0) - p.turn) * 0.15; p.g.rotation.y = p.turn;
    // two of them lift an arm now and then; any of them waves after a click
    if (WAVERS.includes(i) && Math.sin(t * 0.35 + p.ph) > 0.93) p.lift = now;
    const wv = now - p.wave, lf = now - p.lift; p.arm.visible = wv < 1.6 || lf < 1.2;
    if (wv < 1.6) p.arm.rotation.z = 0.3 + Math.sin(wv * 14) * 0.5; else if (lf < 1.2) p.arm.rotation.z = 0.2; });
  PERSON.opacity = Math.max(...winPeople.map((p) => p.k)); }
function playLights(h, t) {
  playWindowPeople(h, t);
  oneWindow.material.opacity = 1 - sm(5.5, 6.2, h) + sm(23.0, 23.6, h);
  const tvK = sm(18.2, 18.6, h) * (1 - sm(21.2, 21.8, h)); tvs.forEach((m, i) => { m.material.opacity = tvK * (0.55 + 0.35 * Math.sin(t * (7 + i * 3)) * Math.sin(t * (2.3 + i))); });
  const lampK = 1 - sm(6.0, 6.6, h) + sm(20.0, 20.6, h); lampGlow.forEach((sp, i) => { sp.material.opacity = clamp(lampK, 0, 1) * (0.3 + 0.03 * Math.sin(t * 3 + i)); });   // (proud plan item 9) 0.3, it was 0.55
  const kettle = sm(6.0, 6.4, h) * (1 - sm(8.4, 9.0, h)), cook = sm(17.8, 18.3, h) * (1 - sm(20.4, 21.0, h)), night = U.uNight.value;
  for (const sp of steam) { const u = sp.userData, e = STEAM_AT[u.e], k = u.e === 3 ? Math.max(cook, sm(4.95, 5.2, h) * (1 - sm(7, 8, h)) * 0.7) : Math.max(kettle, cook * 0.8), ph = (t * 0.32 + u.ph) % 1;
    sp.position.set(e[0] + Math.sin(ph * 5 + u.ph * 9) * 0.25, e[1] + ph * 1.9, e[2] + 0.2); sp.scale.setScalar(0.35 + ph * 0.9); sp.material.opacity = k * (1 - ph) * ph * 2.2 * (0.55 - night * 0.25); } }

// ---- yesterday on the street: every part of the picture is a smooth function of the hour -----------------------------------------------------
const homesK = (h) => h < 5.6 ? 0.02 : h < 7.5 ? 0.02 + 0.83 * sm(5.6, 7.2, h) : h < 9.5 ? 0.85 - 0.73 * sm(7.6, 9.3, h) : h < 15 ? 0.12 : h < 18.5 ? 0.12 + 0.88 * sm(15.2, 18.4, h) : h < 21 ? 1 : 1 - 0.97 * sm(21, 23.6, h);
const schoolK = (h) => sm(7.8, 8.3, h) * (1 - sm(15.1, 17.2, h)), bakeryK = (h) => sm(4.9, 5.05, h) * (1 - sm(19.0, 19.4, h));
const useAt = (h) => { const i = Math.floor(h), f = h - i; return Y[i] + (Y[(i + 1) % 24] - Y[i]) * sm(0.6, 1, f); };
const live = { hourMoved: false, lastHum: -1, lastFlow: -1, lastSet: -1, bellDone: -1 };
let hour = 6;
function street(h, dt, t) {
  if (Math.abs(h - live.lastSet) > 0.0015) { city.setHour(Math.min(h, 23.99)); live.lastSet = h; }
  city.light('homes', homesK(h), true); city.light('school', schoolK(h), true); city.light('bakery', bakeryK(h), true);
  const use = useAt(h), n = Math.round(use); if (n !== live.lastFlow) { live.lastFlow = n; city.flow('homes', n); }
  if (Math.abs(use - live.lastHum) > 0.15) { live.lastHum = use; snd.hum(0.15 + 0.85 * use / 10); }
  P.jonas.root.visible = h >= 4.95 && h < 19.3; loafTray.visible = (h >= 4.95 && h < 7.6) || (h >= 11.5 && h < 12.7);
  P.rivera.root.visible = h >= 7.7 && h < 15.8;
  // the school bell rings once at 15:00 when the bead passes it
  const day = Math.floor(h * 4); if (h >= 15 && h < 15.25 && live.bellDone !== 15 && live.hourMoved) { live.bellDone = 15; snd.bell(); setTimeout(() => snd.bell(), 420); } if (h < 14.9 || h > 15.4) live.bellDone = -1;
  playCrowd(h, dt, t); playCat(h, t); playTrams(h, dt, t); playLights(h, t);
  const mins = Math.min(1439, Math.floor(h * 60 + 1e-6)), hh = Math.floor(mins / 60), mm = mins % 60; const txt = `${hh}:${String(mm).padStart(2, '0')}`; if (dClock.textContent !== txt) dClock.textContent = txt; void day;
}

// ---- the lanterns ---------------------------------------------------------------------------------------------------------------------------------
// The string hangs over the near half of the street, nearer than the street lamps, so that nothing stands between the child and a lantern.
// Their places are worked out from the picture (layout()), so that lantern i hangs right over hour i of the rail at every window size.
const LZ = 22.2, PZ = 21.5, S_LOW = 186, S_TOP = 84, S_WIRE = 50;
const LANT = [], PALE = [], BRK = [];
const wireMat = new THREE.MeshBasicMaterial({ color: '#2a2230' });
const wire = new THREE.Mesh(new THREE.BoxGeometry(1, 0.025, 0.025), wireMat); s.g.add(wire);
const paperOff = new THREE.Color('#d9cbaa'), capMat = new THREE.MeshLambertMaterial({ color: '#8a4a2a' });
function lanternGroup(mat, pale) {
  const g = new THREE.Group(), body = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.3, 12), mat); g.add(body);
  const bulge = new THREE.Mesh(new THREE.CylinderGeometry(0.175, 0.175, 0.16, 12), mat); g.add(bulge);
  for (const y of [0.17, -0.17]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.05, 10), pale ? mat : capMat); c.position.y = y; g.add(c); }
  const tassel = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.12, 0.03), pale ? mat : capMat); tassel.position.y = -0.25; g.add(tassel);
  const cord = new THREE.Mesh(new THREE.BoxGeometry(0.012, 1, 0.012), pale ? mat : wireMat); cord.geometry.translate(0, 0.5, 0); cord.position.y = 0.19; g.add(cord);
  return { g, body, cord };
}
// (PC-7) the dashed edge of a pale lantern while the day is tested: twelve short white dashes round its outline, each on a slightly larger dark one. One shape for all of them
const DASH = (() => { const W2 = 0.235, H2 = 0.27, pts = []; const side = (x0, y0, x1, y1, n) => { for (let k = 0; k < n; k++) { const f = (k + 0.5) / n; pts.push([x0 + (x1 - x0) * f, y0 + (y1 - y0) * f, Math.atan2(y1 - y0, x1 - x0)]); } };
  side(-W2, H2, W2, H2, 3); side(W2, H2, W2, -H2, 3); side(W2, -H2, -W2, -H2, 3); side(-W2, -H2, -W2, H2, 3);
  const make = (l, h) => { const one = new THREE.PlaneGeometry(l, h), all = [], idx = []; pts.forEach(([x, y, a], n) => { const g = one.clone().rotateZ(a).translate(x, y, 0), p = g.attributes.position; for (let k = 0; k < p.count; k++) all.push(p.getX(k), p.getY(k), p.getZ(k)); for (const q of g.index.array) idx.push(q + n * p.count); });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(all, 3)); g.setIndex(idx); return g; };
  return { light: make(0.1, 0.034), dark: make(0.125, 0.06) }; })();
for (let i = 0; i < 24; i++) {
  const mat = new THREE.MeshBasicMaterial({ color: paperOff.clone() }), L = lanternGroup(mat, false); s.g.add(L.g);
  // the flag in the child's colour, on a short pole above the lantern
  const flag = new THREE.Group(); const pole = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.42, 0.02), wireMat); pole.position.y = 0.21; flag.add(pole);
  const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(0.26, -0.08); sh.lineTo(0, -0.16); sh.lineTo(0, 0); const cloth = new THREE.Mesh(new THREE.ShapeGeometry(sh), new THREE.MeshBasicMaterial({ color: childC().clone().multiplyScalar(1.5), side: THREE.DoubleSide })); cloth.position.set(0.01, 0.42, 0.01); flag.add(cloth);
  flag.position.y = 0.2; flag.visible = false; L.g.add(flag);
  LANT.push({ ...L, mat, flag, cloth, h: 0, want: 0, k: 0, kWant: 0, swing: 0, x: 0, low: 0, unit: 0.1, wireY: 5 });
  // proud test round 1: the guess is pale paper (DIRECTION section 2), a cool paper-white that stays apart from the cream walls; the slate-blue
  // of round 3 read as a dark shadow behind the bright lanterns, not as a pale guess
  const pm = new THREE.MeshBasicMaterial({ color: '#dde4f2', transparent: true, opacity: 0.0, depthWrite: false });
  const PL = lanternGroup(pm, true); s.g.add(PL.g);
  const dashM = ['#ffffff', '#1f2a44'].map((c) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0, depthWrite: false })), dashG = new THREE.Group(); [DASH.light, DASH.dark].forEach((g, k) => { const m = new THREE.Mesh(g, dashM[k]); m.position.z = 0.19 - k * 0.005; m.renderOrder = 2 - k; dashG.add(m); }); PL.g.add(dashG);
  PALE.push({ ...PL, mat: pm, dashM, dashG, dash: 0, dashWant: 0, stay: false, lean: 0, h: 0, want: 0, op: 0, opWant: 0, x: 0, low: 0, unit: 0.1 });
  // the bracket that joins a pale lantern and a bright one when they are 2 or more apart
  // (proud plan item 9) it is drawn in white with a thin dark edge, so that it shows against the wall (it was dark blue)
  const bm = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, depthWrite: false }), em = new THREE.MeshBasicMaterial({ color: '#1f2a44', transparent: true, opacity: 0, depthWrite: false });
  const edge = (m, w, h, ty = 0) => { const g = new THREE.BoxGeometry(w, h, 0.02); if (ty) g.translate(0, ty, 0); const e = new THREE.Mesh(g, em); e.position.z = -0.02; e.renderOrder = -1; m.add(e); };
  const br = new THREE.Group(), bar = new THREE.Mesh(new THREE.BoxGeometry(0.075, 1, 0.03), bm); bar.geometry.translate(0, 0.5, 0); edge(bar, 0.115, 1, 0.5); br.add(bar);
  const t1 = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.07, 0.03), bm); edge(t1, 0.28, 0.11); const t2 = t1.clone(); br.add(t1, t2); s.g.add(br); BRK.push({ g: br, bar, t1, t2, mat: bm, edgeMat: em, on: false, op: 0 });
}
const tmpV = new THREE.Vector3();
function hitPlane(sx, sy, z) { const w = view.clientWidth, h = view.clientHeight; tmpV.set(sx / w * 2 - 1, -(sy / h * 2 - 1), 0.5).unproject(cam).sub(cam.position).normalize(); const k = (z - cam.position.z) / tmpV.z; return cam.position.clone().addScaledVector(tmpV, k); }
const railX = (u) => view.clientWidth * (0.015 + 0.97 * u);
let laidW = 0, laidH = 0;
function layout() {
  const w = view.clientWidth, h = view.clientHeight; if (!w || !h) return; laidW = w; laidH = h; cam.updateMatrixWorld();
  for (let i = 0; i < 24; i++) { const sx = railX((i + 0.5) / 24), a = hitPlane(sx, S_LOW, LZ), b = hitPlane(sx, S_TOP, LZ), wy = hitPlane(sx, S_WIRE, LZ).y;
    Object.assign(LANT[i], { x: a.x, low: a.y, unit: (b.y - a.y) / 10, wireY: wy });
    // (proud plan item 9) each pale lantern hangs half-way between its own bright lantern and the next one (about 26 pixels at 1280 wide; it was 13),
    // so that it is seen whole in a gap
    const half = (railX((i + 1.5) / 24) - sx) / 2;
    const pa = hitPlane(sx + half, S_LOW, PZ), pb = hitPlane(sx + half, S_TOP, PZ); Object.assign(PALE[i], { x: pa.x, low: pa.y, unit: (pb.y - pa.y) / 10, wireY: hitPlane(sx + half, S_WIRE, PZ).y }); }
  const l = hitPlane(0, S_WIRE, LZ), r = hitPlane(w, S_WIRE, LZ); wire.scale.x = r.x - l.x + 2; wire.position.set((l.x + r.x) / 2, l.y, LZ);
}
const NOTE0 = 330;
let lastNote = 0; const note = (n) => { const now = performance.now(); if (now - lastNote < 55) return; lastNote = now; beep(NOTE0 * Math.pow(2, n / 8), 0.12, 'triangle', 0.06); };
function playLanterns(t, dt) {
  const night = U.uNight.value;
  for (let i = 0; i < 24; i++) { const L = LANT[i];
    L.h += (L.want - L.h) * Math.min(1, dt * 5); L.k += (L.kWant - L.k) * Math.min(1, dt * 4); L.swing *= Math.pow(0.15, dt);
    L.g.visible = L.show !== false; const y = L.low + L.h * L.unit; L.g.position.set(L.x, y, LZ); L.g.rotation.z = Math.sin(t * 5 + i) * 0.35 * L.swing + Math.sin(t * 0.9 + i * 0.7) * 0.03;
    L.cord.scale.y = Math.max(0.01, L.wireY - y - 0.19);
    L.mat.color.copy(paperOff).multiplyScalar(0.92 - 0.55 * night).lerp(tmpC.copy(childC()).multiplyScalar(1.45), L.k);   // proud test round 1: 2.3 burnt the lanterns white in the glow; 1.45 keeps the child's colour
    const Pl = PALE[i]; Pl.h += (Pl.want - Pl.h) * Math.min(1, dt * 3.5); Pl.op += (Pl.opWant - Pl.op) * Math.min(1, dt * 3); Pl.mat.opacity = 0.6 * Pl.op; Pl.g.visible = Pl.op > 0.01;
    const py = Pl.low + Pl.h * Pl.unit; Pl.g.position.set(Pl.x, py, PZ); Pl.dash += (Pl.dashWant - Pl.dash) * Math.min(1, dt * 5); Pl.dashG.visible = Pl.dash > 0.02; for (const m of Pl.dashM) m.opacity = Pl.dash * Pl.op; Pl.lean += ((Pl.stay && !reduced() ? 1 : 0) - Pl.lean) * Math.min(1, dt * 4);
    Pl.g.rotation.z = Math.sin(t * 0.8 + i) * 0.025 * (1 - Pl.lean) + Math.sin(t * 3.4 + i * 0.9) * 6 * Math.PI / 180 * Pl.lean; Pl.cord.scale.y = Math.max(0.01, Pl.wireY - py - 0.19);
    const Bk = BRK[i]; Bk.op += ((Bk.on ? 1 : 0) - Bk.op) * Math.min(1, dt * 4); Bk.mat.opacity = Bk.op; Bk.edgeMat.opacity = Bk.op; Bk.g.visible = Bk.op > 0.01;
    if (Bk.g.visible) { const ya = y, yb = L.low + Pl.h * L.unit, lo = Math.min(ya, yb), hi = Math.max(ya, yb);
      Bk.g.position.set(L.x + 0.27, lo, LZ - 0.05); Bk.bar.scale.y = Math.max(0.01, hi - lo); Bk.t1.position.set(-0.05, 0, 0); Bk.t2.position.set(-0.05, hi - lo, 0); } }
}
const tmpC = new THREE.Color();

// ---- everything that lies over the picture: rings, signs, the four places, the tray ---------------------------------------------------------------
const OV = document.createElement('div'); OV.id = 'ov'; view.append(OV);
const marks = [];
function mark(el, at, show = true) { OV.append(el); const m = { el, at, show }; marks.push(m); return m; }
const projV = new THREE.Vector3();
function placeMarks() { const w = view.clientWidth, h = view.clientHeight;
  for (const m of marks) { if (!m.show) { if (m.el.style.display !== 'none') m.el.style.display = 'none'; continue; } const at = typeof m.at === 'function' ? m.at() : m.at; projV.set(at[0], at[1], at[2]).project(cam);
    m.el.style.display = ''; m.el.style.transform = `translate(${((projV.x + 1) / 2 * w).toFixed(1)}px, ${((1 - projV.y) / 2 * h).toFixed(1)}px)`; } }
// the hour signs under every third lantern, and the rings round the lanterns
const SIGNS = []; for (let i = 0; i < 24; i += 3) { const el = document.createElement('div'); el.className = 'hsign'; el.textContent = `${i}:00`; el.style.marginLeft = '-22px'; el.style.marginTop = '20px'; SIGNS.push(mark(el, () => [LANT[i].x, LANT[i].low - 0.02, LZ])); }
const RINGS = LANT.map((L, i) => { const el = document.createElement('div'); el.className = 'lring'; el.addEventListener('click', (e) => { e.stopPropagation(); lanternClicked(i); }); return mark(el, () => [L.x, L.g.position.y, LZ], false); });
// the four places: a ring, the name beside it, and the place's own small lantern
const PLACES4 = { school: [-28.4, 2.7, 14.4], homes: [-23.6, 2.7, 14.2], trams: [-19.4, 3.25, 17.2], bakery: [-13.2, 2.7, 14.2] };
const PL = {}; for (const [k, at] of Object.entries(PLACES4)) {
  const ring = document.createElement('div'); ring.className = 'pring'; ring.setAttribute('role', 'button'); ring.setAttribute('aria-label', PLACE_NAME[k]); ring.addEventListener('click', () => placeClicked(k));
  const tag = document.createElement('div'); tag.className = 'ptag'; tag.textContent = PLACE_NAME[k];
  const share = document.createElement('div'); share.className = 'share';
  PL[k] = { ring: mark(ring, at, false), tag: mark(tag, at, false), share: mark(share, at, false), el: share }; }
function drawShare(k, n) { const top = 6, len = 14 + n * 9.5; PL[k].el.innerHTML = `<svg viewBox="0 0 34 120"><line x1="17" y1="0" x2="17" y2="${top + len}" stroke="#1f2a44" stroke-width="2"/>
  <rect x="7" y="${top + len}" width="20" height="24" rx="6" fill="${COL}" stroke="#1f2a44" stroke-width="2.5"/><rect x="10" y="${top + len - 3}" width="14" height="4" fill="#8a4a2a"/><rect x="10" y="${top + len + 23}" width="14" height="4" fill="#8a4a2a"/></svg>`; }
// the Forecaster's tray
const TRAY = document.createElement('div'); TRAY.className = 'trayplate'; TRAY.innerHTML = '<div class="slot"></div><div class="slot"></div>'; TRAY.setAttribute('role', 'button'); TRAY.setAttribute('aria-label', W.tray);
TRAY.addEventListener('click', () => trayClicked());
const trayAt = () => { const p = F.root.position; return [p.x + 0.45, 1.5, p.z + 0.62]; };
const trayMark = mark(TRAY, trayAt, false); const ttag = document.createElement('div'); ttag.className = 'ttag'; ttag.textContent = W.tray; const ttagMark = mark(ttag, trayAt, false);

// ---- the rail and the bead ------------------------------------------------------------------------------------------------------------------------------
const RAIL = document.createElement('div'); RAIL.id = 'rail'; RAIL.innerHTML = `<div class="track"></div>${Array.from({ length: 25 }, (_, i) => `<i class="tk${i % 3 === 0 ? ' big' : ''}" style="left:${(i / 24 * 100).toFixed(3)}%"></i>`).join('')}<button id="bead" aria-label="The hour"></button>`;
view.append(RAIL); const BEAD = $('bead');
const SUN = '<svg viewBox="0 0 34 34"><circle cx="17" cy="17" r="7" fill="#fff3c4" stroke="#1f2a44" stroke-width="2.5"/><g stroke="#1f2a44" stroke-width="2.5" stroke-linecap="round"><path d="M17 3v4M17 27v4M3 17h4M27 17h4M7 7l3 3M24 24l3 3M7 27l3-3M24 10l3-3"/></g></svg>';
const MOON = '<svg viewBox="0 0 34 34"><path d="M21 5a12 12 0 1 0 8 19A10 10 0 0 1 21 5z" fill="#eef0ff" stroke="#1f2a44" stroke-width="2.5" stroke-linejoin="round"/></svg>';
let railOn = true, beadIcon = '';
function drawBead() { BEAD.style.left = `${(hour / 24 * 100).toFixed(3)}%`; const ic = hour >= 6 && hour < 18.6 ? SUN : MOON; if (ic !== beadIcon) { beadIcon = ic; BEAD.innerHTML = ic; } }
const hourFromX = (cx) => { const r = RAIL.getBoundingClientRect(); return clamp((cx - r.left) / r.width * 24, 0, 23.999); };
let dragging = false, railGlide = 0;
function moveTo(h) { const a = hour; hour = clamp(h, 0, 23.999); live.hourMoved = true; if (lighting) lightBetween(a, hour); drawBead(); }
RAIL.addEventListener('pointerdown', (e) => { if (!railOn) return; e.preventDefault(); acted(); snd.click();
  if (e.target === BEAD) { dragging = true; BEAD.classList.add('held'); RAIL.setPointerCapture(e.pointerId); return; }
  // a click on the rail: the bead slides there, passing every hour on the way
  const to = hourFromX(e.clientX), from = hour, id = ++railGlide; tw(0.45, (k) => { if (id !== railGlide || dragging) return; moveTo(from + (to - from) * k * k * (3 - 2 * k)); }); });
RAIL.addEventListener('pointermove', (e) => { if (dragging && railOn) moveTo(hourFromX(e.clientX)); });
const endDrag = () => { if (!dragging) return; dragging = false; BEAD.classList.remove('held'); };
RAIL.addEventListener('pointerup', endDrag); RAIL.addEventListener('pointercancel', endDrag);
function setRail(on) { railOn = on; RAIL.classList.toggle('off', !on); BEAD.disabled = !on; if (!on) endDrag(); }

// ---- the band: the clock and the counter ------------------------------------------------------------------------------------------------------------
const CLOCK = document.createElement('div'); CLOCK.className = 'clockbox'; CLOCK.innerHTML = '<b>6:00</b><span></span>'; const dClock = CLOCK.querySelector('b'), dCount = CLOCK.querySelector('span');

// ---- the shared instruction pattern (backlog plan section 9.1): pages that turn only when the child presses ------------------------------------------
const IO = { say: says, tray: (els) => setTray(els), button: btn };
const showPages = (list, seen, last) => pages(list.map((say) => ({ say })), { ...IO, seen, last });

// ---- step 1: drag the day -------------------------------------------------------------------------------------------------------------------------------
let step = 'drag', lighting = false, litN = 0, hintGiven = false; const litH = new Array(24).fill(false);
function lightBetween(a, b) { const lo = Math.floor(Math.min(a, b)), hi = Math.floor(Math.max(a, b)); const order = []; for (let i = lo; i <= hi; i++) order.push(i); if (b < a) order.reverse(); for (const i of order) lightLantern(i); }
function lightLantern(i) { if (litH[i]) return; litH[i] = true; litN++; const L = LANT[i]; L.want = Y[i]; L.kWant = 1; L.swing = 0.6; note(Y[i]); dCount.textContent = W.lit(litN);
  if (litN === 10 && !hintGiven) { hintGiven = true; says([...W.s1, W.s1b[0]]); }
  if (litN === 24) { lighting = false; setTray([CLOCK, btn('Next', 'sun', () => { if (step !== 'drag') return; acted(); flagsStep(true); })]); } }
async function dragStep() { step = 'drag'; setRail(false); ui({ step: W.s1T, say: [], tray: [] });
  await showPages([W.s1p], 'powercity.demand.street', 'Next');
  lighting = true; setRail(true); dCount.textContent = W.lit(litN); ui({ step: W.s1T, say: hintGiven ? [...W.s1, W.s1b[0]] : W.s1, tray: [CLOCK] }); }

// ---- steps 2 and 3: three busy times, and who is using the power -------------------------------------------------------------------------------------
const flagAt = [null, null, null], answered = [false, false, false]; let asking = -1, askHour = 0;
const flagsN = () => flagAt.filter((v) => v != null).length;
function flagsStep(first, sayWords) { step = 'flags'; setRail(true); lighting = false; for (const k in PL) for (const m of [PL[k].ring]) m.show = false;
  RINGS.forEach((m) => { m.show = true; }); dCount.textContent = W.flags(flagsN()); ui({ step: W.s2T, say: sayWords || W.s2, tray: [CLOCK] }); }
function glideHour(to, sec = 0.8) { const from = hour, id = ++railGlide; return tw(sec, (k) => { if (id !== railGlide) return; hour = from + (to - from) * k * k * (3 - 2 * k); live.hourMoved = true; drawBead(); }); }
function lanternClicked(i) {
  if (step !== 'flags') { swingToy(i); return; } acted();
  const p = periodOf(i); if (p < 0) { LANT[i].swing = 1; snd.rustle(); beep(260, 0.1); says(W.low); return; }
  clearPlaces(); const old = flagAt[p]; if (old != null) LANT[old].flag.visible = false; flagAt[p] = i; LANT[i].flag.visible = true; LANT[i].swing = 0.8; decide(`flag ${i}`); note(10);
  dCount.textContent = W.flags(flagsN()); glideHour(i + 0.25);
  if (!answered[p]) askStep(p, i); else says([W.again2]);
}
function askStep(p, h) { step = 'ask'; asking = p; askHour = h; RINGS.forEach((m) => { m.show = false; }); setRail(false);
  for (const k in PL) { PL[k].ring.show = true; PL[k].tag.show = true; PL[k].share.show = false; }
  ui({ step: W.s3T, say: [W.ask(h)], tray: [CLOCK] }); }
function placeClicked(k) { if (step !== 'ask') return; acted(); decide(`place ${k} at ${askHour}`);
  const n = (SHARE[askHour] || {})[k] ?? 0; drawShare(k, n); PL[k].share.show = true; note(n); snd.lightOn();
  const right = BUSY[asking].best.includes(k), words = placeWords(k, askHour);
  if (!right) { says([words]); return; }
  answered[asking] = true; asking = -1; for (const q in PL) PL[q].ring.show = false; chime();
  if (answered.every(Boolean)) { found(DISCOVERIES, 'demand.busy', { at: PL[k].ring.el }); step = 'between'; hold([words], IO).then(() => { for (const q in PL) { PL[q].tag.show = false; PL[q].share.show = false; } cardsStep(); }); return; }
  // the names and small lanterns stay until the next flag, so the child can still compare by looking
  setTimeout(() => { if (step === 'ask' || step === 'flags') return; }, 0);
  flagsStep(false, [words, W.again2]); for (const q in PL) PL[q].tag.show = true; }
// when the child pins the next flag, the earlier names and small lanterns go
const clearPlaces = () => { for (const q in PL) { PL[q].tag.show = false; PL[q].share.show = false; PL[q].ring.show = false; } };

// ---- steps 4 to 8: the days for the Forecaster, the guess, the test, the result, keep or change ------------------------------------------------------------
let onTray = [], picked = null, cardsOn = false, guessV = null; const tries = [];
function miniSvg(v, w = 132, h = 46, pale = null) { const dx = w / 24; let out = `<svg viewBox="0 0 ${w} ${h}"><line x1="0" y1="4" x2="${w}" y2="4" stroke="#1f2a44" stroke-width="1.2"/>`;
  const yOf = (n) => h - 8 - n * (h - 16) / 10;
  if (pale) pale.forEach((n, i) => { const x = dx * (i + 0.5) + 1.6, y = yOf(n); out += `<rect x="${(x - 2.1).toFixed(1)}" y="${(y - 3).toFixed(1)}" width="4.2" height="6" rx="1.6" fill="#ffffff" stroke="#9aa0ad" stroke-width="1"/>`; });
  v.forEach((n, i) => { const x = dx * (i + 0.5), y = yOf(n); out += `<line x1="${x.toFixed(1)}" y1="4" x2="${x.toFixed(1)}" y2="${(y - 3).toFixed(1)}" stroke="#1f2a44" stroke-width=".7"/><rect x="${(x - 2.1).toFixed(1)}" y="${(y - 3).toFixed(1)}" width="4.2" height="6" rx="1.6" fill="${pale ? COL : '#1f2a44'}" stroke="#1f2a44" stroke-width=".8"/>`; });
  return out + '</svg>'; }
const CARDS = {}; const CARDROW = document.createElement('div'); CARDROW.className = 'cards';
for (const key of ORDER) { const d = DAYS[key], b = document.createElement('button'); b.className = 'day'; b.dataset.day = key; b.innerHTML = `${miniSvg(d.v)}<span>${esc(d.name)}</span>`; b.addEventListener('pointerdown', (e) => cardDown(e, b, key)); b.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectCard(key); } }); CARDS[key] = b; CARDROW.append(b); }
async function cardsStep() { step = 'cards'; cardsOn = false; onTray = []; picked = null; setRail(false); for (const k of ORDER) CARDS[k].classList.remove('used', 'sel', 'drag', 'back');
  TRAY.classList.remove('off'); for (let i = 0; i < 24; i++) { PALE[i].opWant = 0; PALE[i].dashWant = 0; PALE[i].stay = false; BRK[i].on = false; }
  if (!cardsStep.told) { ui({ step: W.s4T, say: [], tray: [] }); await showPages([W.s4p], 'powercity.demand.cards', 'Next'); cardsStep.told = true; if (step !== 'cards') return; }
  cardsOn = true; drawTray(); ui({ step: W.s4T, say: W.s4, tray: [CARDROW] });
  if (!cardsStep.wheeled) { cardsStep.wheeled = true; busy(true); trayMark.show = false; ttagMark.show = false;
    // Amara wheels the Forecaster a step forward, and its eye lights
    const f0 = F.root.position.clone(), a0 = AM.root.position.clone(); AM.look(null); AM.pose('hold');
    tw(1.3, (k) => { const e = k * k * (3 - 2 * k); F.root.position.set(f0.x + 0.9 * e, 0, f0.z + 0.9 * e); AM.root.position.set(a0.x + 0.9 * e, 0, a0.z + 0.9 * e); F.root.rotation.y = 0.5 - 0.15 * e; }).then(() => {
      AM.pose('stand'); AM.look(CAM.eye); F.eyeOn(1); snd.tick(); trayMark.show = true; ttagMark.show = true; busy(false); }); }
  else { trayMark.show = true; ttagMark.show = true; } }
function drawTray() { const sl = TRAY.querySelectorAll('.slot'); sl.forEach((el, i) => { const k = onTray[i]; el.classList.toggle('full', !!k); el.textContent = k ? DAYS[k].short : ''; }); TRAY.classList.toggle('glow', !!picked);
  CARDROW.classList.toggle('off', !cardsOn); }  // PROUD-PLAN item 17: a card that cannot be pressed is pale paper, not a button
function selectCard(key) { if (!cardsOn || onTray.includes(key)) return; acted(); picked = picked === key ? null : key; for (const k of ORDER) CARDS[k].classList.toggle('sel', k === picked); drawTray(); beep(picked ? 620 : 420, 0.08); }
function trayClicked() { if (!cardsOn) return; acted(); if (!picked) { says(W.pickFirst); beep(300, 0.1); return; } const k = picked; picked = null; CARDS[k].classList.remove('sel'); placeCard(k); }
function placeCard(key) { if (!cardsOn || onTray.includes(key) || onTray.length >= 2) return; onTray.push(key); decide(`card ${key}`); CARDS[key].classList.add('used'); CARDS[key].classList.remove('sel'); drawTray(); note(7); snd.tick();
  if (onTray.length === 2) guessStep(); else says(W.s4); }
function cardDown(e, el, key) {
  if (!cardsOn || el.classList.contains('used')) return; e.preventDefault(); acted(); el.setPointerCapture(e.pointerId); const x0 = e.clientX, y0 = e.clientY; let moved = false;
  const mv = (ev) => { const dx = ev.clientX - x0, dy = ev.clientY - y0; if (!moved && Math.hypot(dx, dy) > 8) { moved = true; el.classList.add('drag'); TRAY.classList.add('glow'); } if (moved) el.style.transform = `translate(${dx}px, ${dy}px) rotate(-3deg)`; };
  const up = (ev) => { el.removeEventListener('pointermove', mv); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up);
    if (!moved) { selectCard(key); return; }
    el.classList.remove('drag'); TRAY.classList.toggle('glow', !!picked); const r = TRAY.getBoundingClientRect(), cx = ev.clientX, cy = ev.clientY;
    const near = ev.type === 'pointerup' && cardsOn && cx > r.left - 60 && cx < r.right + 60 && cy > r.top - 60 && cy < r.bottom + 60;
    if (near) { el.style.transform = ''; if (picked === key) picked = null; placeCard(key); return; }
    el.classList.add('back'); el.style.transform = ''; setTimeout(() => el.classList.remove('back'), 420); says(W.missed); beep(300, 0.1); };
  el.addEventListener('pointermove', mv); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
}
const avg2 = (a, b) => DAYS[a].v.map((n, i) => (n + DAYS[b].v[i]) / 2);
async function guessStep() { step = 'guess'; cardsOn = false; TRAY.classList.add('off'); drawTray(); busy(true);
  const pair = onTray.slice(); guessV = avg2(pair[0], pair[1]);
  ui({ step: W.s5T, say: W.s5, tray: [CARDROW] }); F.print(0.9, 1.3); snd.tick(); setTimeout(() => snd.tick(), 500);
  await wait(1.2); for (let i = 0; i < 24; i++) { PALE[i].want = guessV[i]; PALE[i].opWant = 1; } snd.sparkle(); await wait(1.0);
  busy(false); const go = btn(W.testB, 'sun big', () => testStep(pair)); ui({ step: W.s5T, say: [...W.s5, ...W.s6], tray: [go] }); }
// (PC-7) an hour of the real day has come. Where the guess was close, by the level's own measure, a clink sounds and its pale copy goes; where it was not, the copy stays and swings, with the bracket that shows the distance
function meetGuess(i) { const P0 = PALE[i]; if (Math.abs(guessV[i] - FRI[i]) >= 2) { BRK[i].on = true; P0.stay = true; P0.dashWant = 1; } else { sfx('clink', { gain: 0.6 }); P0.opWant = 0; } }
async function testStep(pair) { if (step !== 'guess') return; step = 'test'; C.moveOn++; acted(); busy(true); F.tear();
  ui({ step: W.s6T, say: [...W.s5, ...W.s6], tray: [CLOCK] }); dCount.textContent = DAYS[pair[0]].short + ' and ' + DAYS[pair[1]].short;
  for (let i = 0; i < 24; i++) { LANT[i].want = 0; LANT[i].kWant = 0; BRK[i].on = false; PALE[i].dashWant = 0; PALE[i].stay = false; } snd.lightsOut(); heldBreath(); await glideHour(0, 0.7);
  // the real Friday's lanterns appear one by one as its hours pass, so that nothing stands beside the pale guess until it is tested
  for (let i = 0; i < 24; i++) { LANT[i].show = false; LANT[i].h = 0; }
  const dur = tries.length ? 4 : 8; let done = -1; tries.push(pair.slice()); writeRec((r) => { r.demand = { ...(r.demand || {}), tries: tries.map((p) => p.slice()) }; });
  await tw(dur, (k) => { hour = k * 23.999; live.hourMoved = true; drawBead(); const i = Math.floor(hour); while (done < i) { done++; LANT[done].show = true; LANT[done].want = FRI[done]; LANT[done].kWant = 1; LANT[done].swing = 0.5; note(FRI[done]); meetGuess(done); } });
  while (done < 23) { done++; LANT[done].show = true; LANT[done].want = FRI[done]; LANT[done].kWant = 1; meetGuess(done); }
  await wait(0.6); busy(false); resultStep(pair); }
function resultsOf(pair) { const g = avg2(pair[0], pair[1]); const m = FRI[7] - g[7], a = FRI[15] - g[15], e = Math.max(...[18, 19, 20, 21, 22].map((h) => g[h] - FRI[h]));
  return [m >= 2 ? { text: W.r.mLow, mark: 'f' } : { text: W.r.mClose, mark: 'g' }, a >= 2 ? { text: W.r.aLow, mark: 'f' } : { text: W.r.aClose, mark: 'g' }, e >= 2 ? { text: W.r.eHigh, mark: 'p' } : { text: W.r.eClose, mark: 'g' }]; }
const MARKS = { g: '✓', f: '–', p: '✕' };
// proud test round 1 (timing on a slow machine): the buttons come when the result rows have finished arriving AND at least the usual time has
// passed, not after a fixed wait alone. Endless animations (the waiting effects) are not waited for; 8 seconds is only a safety limit.
const animsDone = (el, cap = 8) => Promise.race([Promise.all(el.getAnimations({ subtree: true }).filter((a) => !a.effect || a.effect.getTiming().iterations !== Infinity).map((a) => a.finished.catch(() => {}))), new Promise((r) => setTimeout(r, cap * 1000))]);
const delay = (ms) => new Promise((r) => setTimeout(r, ms));
function resultStep(pair) { step = 'result'; const rows = resultsOf(pair), paper = document.createElement('div'); paper.className = 'paper';
  paper.innerHTML = rows.map((r, i) => `<div class="res" style="--i:${i}"><span>${esc(r.text)}</span><i class="mark ${r.mark}" aria-label="${r.mark === 'g' ? 'close' : r.mark === 'f' ? 'too low' : 'far too high'}">${MARKS[r.mark]}</i></div>`).join('');
  resBand(true); ui({ step: W.s7T, say: W.s7, tray: [paper] }); speakable(paper); chime(); if (rows.every((r) => r.mark === 'g')) bright();   // (MU-c) the whole day close
  Promise.all([delay(1500), animsDone(paper)]).then(() => { if (step !== 'result') return; step = 'keep';
    paper.classList.add('done'); found(DISCOVERIES, 'demand.test', { at: paper }); if (rows.every((r) => r.mark === 'g')) found(DISCOVERIES, 'demand.fit', { at: lanternAt(12) });
    const col = document.createElement('div'); col.className = 'col'; col.append(btn(W.keepB, 'sun', () => keep(pair)), btn(W.tryB, 'sun', () => tryOther(pair)));
    ui({ step: W.s8T, say: W.s7, tray: [paper, col] }); }); }
// while the result is shown, Florence's words take a narrower column so that the three rows and the two buttons fit in the band
// the place on the page of lantern i of the real Friday's string, for the award of demand.fit (BACKLOG-PLAN section 2.2)
function lanternAt(i) { const r = canvas.getBoundingClientRect(), L = LANT[i]; projV.set(L.x, L.g.position.y, LZ).project(cam); return [r.left + (projV.x + 1) / 2 * r.width, r.top + (1 - projV.y) / 2 * r.height]; }
function resBand(on) { document.querySelector('.band').classList.toggle('res', on); }
function tryOther(pair) { if (step !== 'keep') return; decide('try other days'); acted(); beep(520, 0.08); resBand(false); showEarlier(); cardsStep(); }
function showEarlier() { const el = $('first'); const shown = tries.slice(-2).reverse(); const more = tries.length - shown.length;
  el.innerHTML = `<b>${esc(W.earlier)}</b>${shown.map((p) => `<span class="try">${miniSvg(FRI, 96, 36, avg2(p[0], p[1]))}<span>${esc(DAYS[p[0]].short)} and ${esc(DAYS[p[1]].short)}</span></span>`).join('')}${more > 0 ? `<small>and ${more} more before</small>` : ''}`; el.hidden = false; }
function keep(pair) { if (step !== 'keep') return; step = 'end'; decide('keep these days'); acted(); jingle();
  const fit = DAYS[pair[0]].school && DAYS[pair[1]].school ? 'close' : 'loose';
  writeRec((r) => { r.demand = { flags: flagAt.slice(), days: pair.map((k) => DAYS[k].name), fit, tries: tries.map((p) => p.slice()) }; const d = Array.isArray(r.done) ? r.done : []; if (!d.includes(1)) d.push(1); r.done = d; });
  try { if (FRAMED) window.parent.postMessage({ powerCity: 'end', part: PART }, '*'); } catch (e) { /* played by itself */ }
  resBand(false); ui({ step: W.s8T, say: fit === 'close' ? W.keptClose : W.keptLoose, tray: [] });
  for (let i = 0; i < 24; i++) LANT[i].swing = 0.4;
  setTimeout(() => { ui({ step: W.s8T, say: fit === 'close' ? W.keptClose : W.keptLoose, tray: [btn(NEXT || W.mapB, 'sun', () => { C.moveOn++; acted(); try { if (FRAMED) window.parent.postMessage({ powerCity: 'next', part: PART }, '*'); else location.reload(); } catch (e) { location.reload(); } })] }); }, 700); }

// ---- toys: everything the child sees answers the pointer (DIRECTION.md section 10) ----------------------------------------------------------------------
function swingToy(i) { LANT[i].swing = 1; snd.rustle(); }
for (let i = 0; i < 24; i++) { const hb = hitBox(s, LANT[i].g, 0, -0.4, 0, 0.62, 0.8, 0.5, () => true, () => lanternClicked(i)); LANT[i].hit = hb.mesh; }
for (const c of crowd) { const hb = hitBox(s, c.p.root, 0, 0, 0, 0.9, 2.0, 0.9, () => c.p.root.visible, () => { c.p.poke([CAM.eye[0], CAM.eye[1], CAM.eye[2]]); snd.hello(); }); void hb; }
hitBox(s, cat, 0, 0, 0, 0.9, 0.6, 0.6, () => cat.visible, () => { cat.userData.head.rotation.x = 0.4; setTimeout(() => { cat.userData.head.rotation.x = 0; }, 400); beep(880, 0.1, 'triangle', 0.05); setTimeout(() => beep(660, 0.14, 'triangle', 0.05), 110); });
for (const tr of TRAMS) hitBox(s, tr.t.root, 0, 0, 0, 9.4, 3.4, 2.8, () => tr.t.root.visible, () => { tr.t.ring(); snd.bell(); });
hitBox(s, loafTray, 0, -0.2, 0, 0.8, 0.5, 0.6, () => loafTray.visible, () => { P.jonas.poke([CAM.eye[0], CAM.eye[1], CAM.eye[2]]); snd.hello(); });
// the band answers too: Florence hops and says hello, the clock box ticks, and her words give a small nudge. None of them looks like a button
const nudge = (el, cls, ms) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); setTimeout(() => el.classList.remove(cls), ms); };
$('flo').addEventListener('click', () => { nudge($('flo'), 'hop', 520); snd.hello(); });
$('flo').addEventListener('pointerenter', () => nudge($('flo'), 'lean', 420));
CLOCK.addEventListener('click', () => { nudge(CLOCK, 'shake', 420); snd.tick(); });
CLOCK.addEventListener('pointerenter', () => nudge(CLOCK, 'lift', 300));
$('say').addEventListener('click', () => { nudge($('say'), 'lift', 300); snd.click(); });
// the lanterns sway a little when the pointer passes over them
const ray = new THREE.Raycaster(), v2 = new THREE.Vector2(); let lastHover = 0;
canvas.addEventListener('pointermove', (e) => { const now = performance.now(); if (now - lastHover < 60) return; lastHover = now; const r = canvas.getBoundingClientRect(); v2.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(v2, cam);
  for (let i = 0; i < 24; i++) if (ray.intersectObject(LANT[i].hit, false).length) { if (LANT[i].swing < 0.3) { LANT[i].swing = 0.45; snd.rustle(); } break; }
  // a person in a window turns under the pointer (PROUD-PLAN round 2, item 6)
  hoverPerson = winPeople.find((p) => p.g.visible && ray.intersectObject(p.g, true).length) || null; });

// ---- every picture -----------------------------------------------------------------------------------------------------------------------------------------
let frames = 0;
s.tick = (t, dt) => {
  if (view.clientWidth !== laidW || view.clientHeight !== laidH) layout();
  street(hour, dt, t); city.tick(t, dt); playLanterns(t, dt); placeMarks();
  if (++frames === 8) { $('fade').classList.add('gone'); pc.ready = true; }
};

// ---- for the play script: where things are on the page, and what has happened (it never calls the level's functions) ---------------------------------------
const pc = window.pc = { ready: false, log: [], counts: C, get step() { return step; }, get hour() { return hour; }, get lit() { return litN; },
  lantern: (i) => { const r = canvas.getBoundingClientRect(), L = LANT[i]; projV.set(L.x, L.g.position.y, LZ).project(cam); return [r.left + (projV.x + 1) / 2 * r.width, r.top + (1 - projV.y) / 2 * r.height]; },
  record: () => { try { return localStorage.getItem(REC) || ''; } catch (e) { return ''; } }, tries: () => tries.map((p) => p.slice()), flags: () => flagAt.slice(),
  where: (name, k = 0) => { const T = { amara: AM.root, forecaster: F.root, jonas: P.jonas.root, rivera: P.rivera.root, crowd: crowd[k] && crowd[k].p.root, tram: (TRAMS.find((t) => t.t.root.visible) || {}).t && TRAMS.find((t) => t.t.root.visible).t.root }; const o = T[name];
    if (!o || !o.visible) return null; const r = canvas.getBoundingClientRect(); o.getWorldPosition(projV); projV.y += name === 'tram' ? 1.7 : name === 'forecaster' ? 1.4 : 1.0; projV.project(cam); return [r.left + (projV.x + 1) / 2 * r.width, r.top + (1 - projV.y) / 2 * r.height]; },
  heights: () => LANT.map((L) => +L.h.toFixed(2)), pale: () => PALE.map((p) => +(p.h * p.op).toFixed(2)), brackets: () => BRK.map((b, i) => (b.on ? i : -1)).filter((i) => i >= 0) };

// ---- start -------------------------------------------------------------------------------------------------------------------------------------------------
setScene(s); start(); drawBead(); city.setHour(hour); layout();
glass(DISCOVERIES);   // Florence's discovery glass, once at the start (BACKLOG-PLAN section 2.1)
if (AT === 'flags' || AT === 'cards' || AT === 'result') {
  for (let i = 0; i < 24; i++) { litH[i] = true; LANT[i].want = LANT[i].h = Y[i]; LANT[i].kWant = LANT[i].k = 1; } litN = 24;
  if (AT === 'flags') flagsStep(true);
  else { [7, 16, 19].forEach((h, p) => { flagAt[p] = h; answered[p] = true; LANT[h].flag.visible = true; }); hour = 19.25; drawBead(); cardsStep.wheeled = true; F.root.position.set(FC0[0] + 0.9, 0, FC0[2] + 0.9); AM.root.position.set(AM0[0] + 0.9, 0, AM0[2] + 0.9); F.eyeOn(1);
    if (AT === 'cards') cardsStep();
    else { const pair = (QS.get('pair') || 'thursday,sunday').split(',').filter((k) => DAYS[k]).slice(0, 2); onTray = pair; guessV = avg2(pair[0], pair[1]); for (let i = 0; i < 24; i++) { PALE[i].want = PALE[i].h = guessV[i]; PALE[i].opWant = PALE[i].op = 1; LANT[i].want = LANT[i].h = FRI[i]; if (Math.abs(guessV[i] - FRI[i]) >= 2) BRK[i].on = true; } tries.push(pair); hour = 23.99; drawBead(); resultStep(pair); } }
} else dragStep();
