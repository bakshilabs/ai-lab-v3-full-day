// Grid Balancer, step 4 of Power City (levels/4-grid-balancer/BRIEF.md), built on the shared city (../../city/) and the level kit.
// On the Grid Hall's balcony from golden hour into night, the child keeps a great brass balance level, live, with the jar tap and three things
// that can wait. First with no forecast, then with the Forecaster's pale ribbon showing what is coming. The balance's pen draws a line on a
// paper roll, and the lines hang across the top of the picture. Every number comes from sums.js; every word on the screen is a placeholder
// from the brief, and the few that the brief does not give are listed in QUESTIONS.md.
import { $, ui, btn, says, setPlace, esc, setTray } from '../../../level-kit/shell.js';
import { pages, point, ghost } from '../../../instruct/instruct.js';
import { glass, found } from '../../../discovery/discovery.js';
import { DISCOVERIES } from '../../city/discoveries.js';
import { speakable } from '../../../explorer/speak.js';   // reading aloud, started by the child (Part 2)
import { THREE, newScene, setScene, start, hitBox, QS, cam, view, canvas, SPEED, tw } from '../../../level-kit/stage.js';
import { beep, chime, jingle } from '../../../level-kit/sound.js';
import { turn } from '../../../engage/hand.js';   // the engagement round (docs/redesign/engagement/BUILD-PLAN.md, 2.6, PC-3): the tap's handle can be turned by hand
import { heldBreath, layer, bright } from '../../city/tune.js';
import { buildCity, COLOURS, PLACES } from '../../city/city.js';
import { U } from '../../city/mats.js';
import * as S from './sums.js';

const PART = '4-grid-balancer', LEVEL = 4, NEXT = QS.get('next'), FRAMED = window.parent !== window;
setPlace({ number: 6, town: 'Power City,', level: 'Grid Balancer', label: '' });

// ---- the record powercity.v1 ---------------------------------------------------------------------------------------------------------------
const REC = 'powercity.v1';
const readRec = () => { try { const r = JSON.parse(localStorage.getItem(REC) || '{}'); return r && typeof r === 'object' && !Array.isArray(r) ? r : {}; } catch (e) { return {}; } };
const writeRec = (fn) => { try { const r = readRec(); fn(r); localStorage.setItem(REC, JSON.stringify(r)); } catch (e) { /* the level still plays */ } };
const R0 = readRec(), CNAME = typeof R0.colour === 'string' ? R0.colour : 'mint';
const COL = COLOURS[CNAME] || (/^#[0-9a-f]{6}$/i.test(CNAME) ? CNAME : COLOURS.mint), AMB = '#ffb469';
document.documentElement.style.setProperty('--child', COL);

// ---- the words of the brief --------------------------------------------------------------------------------------------------------------------
const W = {
  // backlog plan section 7 (words W22 to W41 and W56 in game/WORDS-BACKLOG.md): the worked example, the aim, the forecast pages and the parade page
  p1: 'The balance shows the whole city. The left is the power being made now, and the right is the power being used now. Keep it level.',
  p2: 'Made is heavier, so light is spilling away. Switch on the glasshouse lamps to use some of it.',
  p3: 'That is nearer. Now save the rest: turn the tap to “Fill the jars”.',
  p3done: 'It is level. The jars are saving the spare light for later.',
  p4: 'Now the sun goes down.',
  p4done: 'More is being used than made, so the lights dim. Click any yellow thing to make something wait, or to pour light back from the jars.',
  p4level: 'The balance is level again.',
  p5: 'The glasshouse plants need their lamps for 3 hours this evening. Each of these three leaves is one hour.',
  p6: 'The real evening runs from 17:00 to 23:00, with no forecast this time. Keep the balance level, and give the plants their 3 hours.',
  startB: 'Start the evening',
  p7: 'This row of cards is the Forecaster’s forecast, one card for each hour. The dark mark shows the hour it is now.',
  p8: 'A card that says “not sure” may turn out differently. Look at the 20:00 card.',
  p9: 'Look one card ahead and get ready before a change comes, for example by filling the jars before the sun sets.',
  paradeP: 'This is a different evening. There is a parade at 20:00 and 21:00, and the cards show it.',
  real20: 'At 20:00 no gust came.',
  eveNo: 'Keep the balance level, and light the plants’ lamps when there is light to spare.',
  eveFc: 'Keep the balance level, light the plants’ lamps when there is light to spare, and look one card ahead.',
  stateW: { level: 'Made and Used match, so the city is steady.', under: 'More is being used than made, so the lights dim.', over: 'More is being made than used, so light spills away.' },
  pause: 'Pause', carryOn: 'Carry on',
  made: 'Made', used: 'Used', now: 'Now', waiting: 'Waiting',
  tap: { pour: 'Pour from the jars', rest: 'Leave the jars', fill: 'Fill the jars' },
  thing: { wheel: 'The Big Wheel\'s lights', signs: 'The shop signs', lamps: 'The glasshouse lamps' },
  // what Florence says when the child clicks before the evening begins: the brief gives the lamps; the rest follow its pattern (QUESTIONS.md)
  on: { lamps: 'The glasshouse lamps are on. They use 2.', wheel: 'The Big Wheel\'s lights are on. They use 1.', signs: 'The shop signs are on. They use 1.' },
  off: { lamps: 'The glasshouse lamps are waiting.', wheel: 'The Big Wheel\'s lights are waiting.', signs: 'The shop signs are waiting.' },
  tapSay: { fill: 'The tap is at \'Fill the jars\'. It uses 2.', pour: 'The tap is at \'Pour from the jars\'. It adds 2 to Made.', rest: 'The tap is at “Leave the jars”. The jars stay as they are.' },
  full: 'The jars are full, so the tap went back to “Leave the jars”.', empty: 'The jars are empty, so the tap went back to “Leave the jars”.',
  cards: { first: ['17:00.', '18:00. The sun is getting low.', '19:00. The sun sets. People are cooking.', '20:00. A gust of wind may come. Not sure.', '21:00. The wind picks up a little.', '22:00. People go to bed.'],
    parade: ['17:00.', '18:00. The sun is getting low.', '19:00. The sun sets. People are cooking.', '20:00. A gust of wind may come. Not sure.', '21:00.', '22:00. People go to bed.'] },
  levelRes: (n) => `The balance was level for ${n} of the 6 hours.`,
  lampRes: (n) => `The glasshouse lamps were on for ${n} ${n === 1 ? 'hour' : 'hours'}. The plants need 3.`,
  after1: 'Each change was a surprise. Now try the same evening with the Forecaster\'s ribbon.',
  playFc: 'Play the evening with the forecast',
  better: 'With the ribbon you were ready before each change came.', gust: 'At 20:00 the gust did not come. The ribbon said it was not sure.',
  same: 'The two evenings came out the same. The ribbon shows the next two hours. Try getting ready one card early.',
  again: 'Play this evening again', other: 'Try another evening', parade: 'Try the parade evening', keep: 'Keep my steadiest evening',
  kept: 'Your steadiest line will hang round the balcony.', mapB: 'Back to the city map',
  noFc: 'With no forecast', withFc: 'With the forecast', jarsN: (n) => `Jars: ${n} of 10`,
};

// ---- the counts (BUILDER-RULES.md, "Proof by a real mouse") ----------------------------------------------------------------------------------
const T0 = performance.now(), C = { moveOn: 0, decisions: 0, longestWait: 0, firstAction: null }; let busyAt = 0;
const acted = () => { if (C.firstAction == null) C.firstAction = +((performance.now() - T0) / 1000).toFixed(1); };
const busy = (on) => { if (on) busyAt = performance.now(); else if (busyAt) { C.longestWait = Math.max(C.longestWait, +((performance.now() - busyAt) / 1000).toFixed(1)); busyAt = 0; } };
const decide = (what) => { C.decisions++; pc.log.push(what); };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// ---- the scene: the shared city from the Grid Hall's balcony ----------------------------------------------------------------------------------
// The camera stands on the balcony 13.5 up and looks down over the city, towards the Big Wheel, the glasshouses and Neon Row (QUESTIONS.md, 1).
const EYE = [4.5, 13.5, -0.8], YAW = 36 * Math.PI / 180, AT = [EYE[0] + Math.sin(YAW) * 31.7, 3.5, EYE[2] + Math.cos(YAW) * 31.7];
const s = newScene(100);
const city = buildCity(s, { hour: 17, colour: COL, jars: S.JARS_START, lit: 0.85, trams: 'run', walkers: true, hide: ['gridHall'], people: ['amara', 'parentA', 'parentB', 'olderChild', 'youngerChild', 'nell'], centre: [20, 14], shadowHalf: 62, bloomMax: 0.6, winMax: 0.6 });
const snd = city.snd;
Object.assign(s, { eye: EYE, at: AT, fov: 55, still: true, minAspect: 2.3 });
s.scene.add(cam);
const toEye = (x, z) => Math.atan2(EYE[0] - x, EYE[2] - z);
// the family on Canal Square by the Big Wheel, waving up at the balcony; Nell at the door of the nearest glasshouse
// the family stand on the far side of Eco Road, across from Canal Square (director, 7 Dec 2026), where the plates, rings and tags never cover them
// the family stand on their own balcony in the foreground, beside the rail, with their lit window behind them (director, 7 Dec 2026)
const FAM = city.family; FAM.forEach((p) => { p.stop(); p.look(null); });
if (city.people.nell) city.people.nell.at(33.2, 0, 7.2).face(toEye(33.2, 7.2) + 0.5);
const AM = city.people.amara, F = city.forecaster;

// ---- the foreground: the rail, the balance, Amara and the Forecaster, built in pixels and held by the camera ---------------------------------
// Everything in the front of the picture hangs from the camera, so that it stands where the brief puts it at every size, and never moves.
// A group built in pixel units is placed at a depth D in front of the eye and scaled so that one unit is one pixel of the picture.
const FG = new THREE.Group(); cam.add(FG);
const D = 2.2; let L = null;   // L: the layout in pixels, worked out from the size of the picture
const brass = new THREE.MeshPhongMaterial({ color: '#c8963e', specular: '#ffe2a8', shininess: 70, emissive: '#3a2408', emissiveIntensity: 0.25 });
const brassDk = new THREE.MeshPhongMaterial({ color: '#8a5a24', specular: '#d8a868', shininess: 40, emissive: '#1a0e04', emissiveIntensity: 0.25 });
const copper = new THREE.MeshPhongMaterial({ color: '#b8683a', specular: '#ffc89a', shininess: 50, emissive: '#2a1206', emissiveIntensity: 0.3 });
const stone = new THREE.MeshLambertMaterial({ color: '#e2c08c', emissive: '#2a1c0c', emissiveIntensity: 0.25 });
const glowMat = (hex, k) => new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(k) });
const bx = (g, x, y, z, w, h, d, m) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); g.add(o); return o; };
const cy = (g, x, y, z, r, h, m, seg = 20) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg), m); o.position.set(x, y, z); g.add(o); return o; };
// a group at a place in the picture (sx, sy in pixels), in pixel units
function pxGroup(parent) { const g = new THREE.Group(); parent.add(g); return g; }
function placePx(g, sx, sy, depth = D) { const th = Math.tan(cam.fov * Math.PI / 360), ppu = L.H / (2 * depth * th);
  g.position.set((sx / L.W * 2 - 1) * depth * th * cam.aspect, (1 - sy / L.H * 2) * depth * th, -depth); g.scale.setScalar(1 / ppu); }

// the rail of the balcony along the bottom of the picture: a copper rail on stone posts
const RAIL = pxGroup(FG);
// the balance: a brass post on the rail, a beam that tilts, two pans on hangers, a pointer over a scale with two notches, and the tap's handle
const BAL = pxGroup(FG), BEAM = new THREE.Group(), POINTER = new THREE.Group(), HANDLE = new THREE.Group(), PANS = [new THREE.Group(), new THREE.Group()];
BAL.add(BEAM, POINTER, HANDLE, ...PANS);
const HALF = 260, HANG = 74, DISH = 60;
// PROUD-PLAN round 2, item 5.3: the beam, the arc of the scale and its tick marks are brass that does not shine
const brassMatt = new THREE.MeshLambertMaterial({ color: '#9a6f2e', emissive: '#2a1a06', emissiveIntensity: 0.3 });
bx(BEAM, 0, 0, 0, HALF * 2, 15, 16, brassMatt); for (const sx of [-1, 1]) { cy(BEAM, sx * HALF, 0, 0, 11, 22, brassDk).rotation.x = Math.PI / 2; bx(BEAM, sx * HALF * 0.5, 0, 9, HALF * 0.9, 4, 2, brassDk); }
const HUB_O = cy(BEAM, 0, 0, 0, 16, 26, brassDk), HUB_I = cy(BEAM, 0, 0, 0, 7, 30, brass); HUB_O.rotation.x = Math.PI / 2; HUB_I.rotation.x = Math.PI / 2;
// the pointer stands up from the pivot over an arc of brass with two notches; between them the arc shows the child's colour
const PSTEM = bx(POINTER, 0, 40, 10, 5, 80, 4, brassDk); const tip = new THREE.Mesh(new THREE.ConeGeometry(7, 16, 4), brassDk); tip.position.set(0, 86, 10); POINTER.add(tip);
// PROUD-PLAN item 21: when the balance is level only the hub and the pointer glow, in the child's colour, at no more than 1.6 times full
// brightness, with a soft halo no wider than the hub's own width on each side (hub 32 wide, so the halo is at most 96 across). The beam and pans stay brass.
const levelGlow = new THREE.MeshBasicMaterial({ color: new THREE.Color(COL) });
const HUB_HALO = new THREE.Sprite(new THREE.SpriteMaterial({ map: (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 10, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,.8)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })(), color: new THREE.Color(COL), transparent: true, opacity: 0, depthWrite: false }));
HUB_HALO.scale.set(96, 96, 1); HUB_HALO.position.set(0, 0, -10); BEAM.add(HUB_HALO);
const HUB_MATS = [[HUB_O, brassDk], [HUB_I, brass], [PSTEM, brassDk], [tip, brassDk]];
function hubGlow(on, t) { for (const [m, base] of HUB_MATS) m.material = on ? levelGlow : base; if (on) levelGlow.color.set(COL).multiplyScalar(1.3 + 0.3 * Math.sin(t * 4)); HUB_HALO.material.opacity = on ? 0.55 : 0; }
const TILT = 4.6 * Math.PI / 180, NOTCH = TILT * 1.0;   // the beam tilts 4.6 degrees for each jar of difference; the notches stand at one jar
const SCALE = new THREE.Group(); BAL.add(SCALE);
{ const arc = new THREE.Mesh(new THREE.RingGeometry(66, 98, 40, 1, Math.PI / 2 - 0.42, 0.84), brassMatt); SCALE.add(arc);
  const band = new THREE.Mesh(new THREE.RingGeometry(70, 94, 20, 1, Math.PI / 2 - NOTCH, NOTCH * 2), glowMat(COL, 1.6)); band.position.z = 1; SCALE.add(band); SCALE.userData.band = band;
  for (const a of [-NOTCH, NOTCH]) { const n = bx(SCALE, -Math.sin(a) * 84, Math.cos(a) * 84, 2, 5, 34, 3, glowMat('#e6d6ae', 0.6));  /* item 21, round 2 item 5.3: the notches are pale, not glowing */ n.rotation.z = a; }
  for (let k = -4; k <= 4; k++) { if (Math.abs(k) <= 1) continue; const a = k * TILT; const t = bx(SCALE, -Math.sin(a) * 92, Math.cos(a) * 92, 2, 3, 12, 2, brassMatt); t.rotation.z = a; } }
// the two pans: a dish on four hanging rods, with glowing balls, one for each jar on that side
const BALLS = [[], []], ballGeo = new THREE.SphereGeometry(11, 18, 12);
const ballMat = [new THREE.MeshPhongMaterial({ color: COL, emissive: COL, emissiveIntensity: 1.1, shininess: 80 }), new THREE.MeshPhongMaterial({ color: AMB, emissive: AMB, emissiveIntensity: 1.0, shininess: 80 })];
const SLOTS = []; for (const [n, y] of [[4, 0], [3, 1], [2, 2], [1, 3]]) for (let k = 0; k < n; k++) SLOTS.push([(k - (n - 1) / 2) * 23, 11 + y * 19, (y % 2) * 4]); SLOTS.push([-34, 30, -8], [34, 30, -8]);
PANS.forEach((P, i) => { cy(P, 0, 0, 0, DISH, 8, brass, 32); cy(P, 0, -6, 0, DISH * 0.75, 6, brassDk, 32); bx(P, 0, HANG / 2, 0, 3, HANG, 3, brassDk);
  for (const a of [-1, 1]) { const r = bx(P, a * DISH * 0.48, HANG / 2, 0, 2.4, HANG + 6, 2.4, brassDk); r.rotation.z = -a * 0.36; }
  for (let k = 0; k < SLOTS.length; k++) { const b = new THREE.Mesh(ballGeo, ballMat[i]); b.position.set(...SLOTS[k]); b.visible = false; P.add(b); BALLS[i].push(b); } });
// the post, its foot on the rail, and the tap's handle in front of the foot
const POST = new THREE.Group(); BAL.add(POST);
// the tap's handle: a brass lever that leans towards the plate that is chosen
bx(HANDLE, 0, 30, 6, 9, 60, 9, brass); const knob = new THREE.Mesh(new THREE.SphereGeometry(13, 16, 12), copper); knob.position.set(0, 64, 6); HANDLE.add(knob); cy(HANDLE, 0, 0, 0, 14, 16, brassDk).rotation.x = Math.PI / 2;

function buildRail() { RAIL.clear(); POST.clear(); const w = L.W + 400, y = 0;
  bx(RAIL, 0, y, 0, w, 16, 22, copper); bx(RAIL, 0, y - 12, -4, w, 8, 18, brassDk);
  for (let x = -w / 2; x < w / 2; x += 64) bx(RAIL, x, y - 70, -10, 20, 120, 20, stone);
  bx(RAIL, 0, y - 136, -10, w, 24, 34, stone);
  // the post of the balance goes from its pivot down to the rail
  const h = (L.railY - L.beamY) / L.bs; bx(POST, 0, -h / 2, -6, 14, h, 12, brass); bx(POST, 0, -h + 8, -6, 70, 14, 30, brassDk); cy(POST, 0, -h + 18, -6, 20, 10, brass, 24); }

// Amara at the right of the balance with her lantern, and the Forecaster at the left, both standing behind the rail
const PEOPLE = pxGroup(FG);
AM.root.parent.remove(AM.root); PEOPLE.add(AM.root); AM.stop(); AM.pose('hold');
F.root.parent.remove(F.root); PEOPLE.add(F.root); F.eyeOn(0);
// the family's home: a brick wall with a big warm window, a little balcony floor and its railing; the window flickers with the homes
const HOME = new THREE.Group(); PEOPLE.add(HOME);
const brick = new THREE.MeshLambertMaterial({ color: '#8a4a32', emissive: '#2a120a', emissiveIntensity: 0.4 }), frameM = new THREE.MeshLambertMaterial({ color: '#f1e4c8', emissive: '#3a2e1a', emissiveIntensity: 0.3 });
const winM = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffd27a') });
FAM.forEach((p) => { p.root.parent.remove(p.root); PEOPLE.add(p.root); });
function buildHome(w, h) { HOME.clear(); const wy = h * 0.7, ww = w * 0.62, wh = h * 0.42; bx(HOME, 0, h / 2, -70, w + 40, h, 10, brick); bx(HOME, 0, wy, -64, ww + 14, wh + 14, 6, frameM);
  const g = bx(HOME, 0, wy, -60, ww, wh, 4, winM); g.userData.win = true; bx(HOME, 0, wy, -57, 5, wh, 3, frameM); bx(HOME, 0, wy, -57, ww, 5, 3, frameM);
  bx(HOME, 0, 4, -20, w + 40, 8, 90, stone); for (let x = -w / 2 - 14; x <= w / 2 + 16; x += 22) bx(HOME, x, 14, 30, 5, 22, 5, brassDk); bx(HOME, 0, 26, 30, w + 36, 6, 8, copper); }
function placePeople() { const am = (L.narrow ? 140 : 152) / 2.05, fc = (L.narrow ? 180 : 196) / 3.9;
  // both stand on the people's own layer (no depth offset), so that they land exactly where the layout puts them, at the two edges
  AM.root.scale.setScalar(am); AM.root.position.set(L.amX - L.W / 2, L.H / 2 - (L.railY + 26), 0); AM.root.rotation.y = -0.45; // her feet stand just below the rail
  F.root.scale.setScalar(fc); F.root.position.set(L.fcX - L.W / 2, L.H / 2 - (L.railY + 34), 0); F.root.rotation.y = 0.5;
  // the family's balcony: between the glasshouse ring (and its Waiting tag) and the furthest the Made pan can swing, standing just above the rail
  cam.updateMatrixWorld(); const lx = toScreen(RING_AT.lamps)[0], left = lx + (L.narrow ? 64 : 70) / 2 + 24, right = L.c - (HALF + DISH) * L.bs - 14; // the Made pan is furthest left when the beam is level
  const mid = (left + right) / 2, span = Math.max(120, right - left), floorY = L.railY - 14, fs = L.narrow ? 70 : 76;
  HOME.position.set(mid - L.W / 2, L.H / 2 - floorY, -30); buildHome(span + 20, 176); L.homeX = [mid - span / 2, mid + span / 2];
  // a grown-up at each end and the two children in the middle, so the window shows above the children's heads
  [0, 3, 2, 1].forEach((k, i) => { const p = FAM[k]; if (!p) return; p.root.scale.setScalar(fs); p.root.userData.side = i < 2 ? 1 : -1; p.root.position.set(mid - span / 2 + span * (i + 0.5) / 4 - L.W / 2, L.H / 2 - floorY, k < 2 ? -14 : 10); p.face(0); }); } // the children stand a step in front of the grown-ups

// ---- the things over the picture: three yellow rings in the city, the tap's three plates, the gauge, the names, the paper and the ribbon ------
const OV = document.createElement('div'); OV.id = 'ov'; view.append(OV);
const el = (cls, html = '', tag = 'div', parent = OV) => { const e = document.createElement(tag); e.className = cls; if (html) e.innerHTML = html; parent.append(e); return e; };
// the places in the city where the rings stand: the hub of the Big Wheel, the nearest sign of Neon Row that the picture shows, and the nearest glasshouse
const GL = PLACES.glasshouses;
const RING_AT = { wheel: [PLACES.bigWheel.x, 8.8, PLACES.bigWheel.z + 0.9], lamps: [GL.x1 + 6, 4.6, GL.z1 + 2.1], signs: null };
const SIGNS = [0, 1, 2, 3].map((k) => [-3.43, 3.85, 24 + 6 * k]);
const LEAF = '<svg viewBox="0 0 20 20"><path d="M3 17C3 8 9 3 17 3c0 9-5 14-14 14z" fill="currentColor" stroke="#1f2a44" stroke-width="1.6" stroke-linejoin="round"/><path d="M4 16 13 7" stroke="#1f2a44" stroke-width="1.3"/></svg>';
const RINGS = {}, RNAMES = {}, WAITS = {};
for (const n of ['wheel', 'lamps', 'signs']) { const b = el('ring', '', 'button'); b.dataset.thing = n; b.setAttribute('aria-label', W.thing[n]); RINGS[n] = b;
  const nm = el('rname'); nm.textContent = W.thing[n]; RNAMES[n] = nm; const w = el('wtag', `<i></i><span>${esc(W.waiting)}</span>`); WAITS[n] = w; }
const LEAVES = el('leaves', [0, 1, 2].map(() => `<i>${LEAF}</i>`).join(''));
const PLATES = {}; for (const t of ['pour', 'rest', 'fill']) { const b = el('tapb', esc(W.tap[t]), 'button'); b.dataset.tap = t; PLATES[t] = b; }
// (PC-3) the round end of the tap's handle is a yellow button while the tap can be moved; it is turned round the hub, or clicked to go to the next of the three places. The plates below do the same by a click
const KNOB = el('tapk', '', 'button'); KNOB.tabIndex = -1; KNOB.setAttribute('aria-hidden', 'true'); KNOB.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 16h24M10 9l-7 7 7 7M22 9l7 7-7 7"/></svg>';   // the grip mark: it goes both ways
const GAUGE = el('gauge', `<span class="gt">${'<i></i>'.repeat(10)}<em></em></span><b></b>`); const gFill = GAUGE.querySelector('em'), gNum = GAUGE.querySelector('b');
const PNAME = [el('pname'), el('pname')]; PNAME[0].textContent = W.made; PNAME[1].textContent = W.used;
const PAPER = el('paper', '', 'canvas'); const pctx = PAPER.getContext('2d');
const RIB = el('ribbon'), NOWM = el('nowm', `<b>${esc(W.now)}</b>`);
const STATE = el('stline');   // (backlog plan section 7.1, point 4) the state of the balance, in one fixed place under the hub
const HUNG = el('hung');

function layout() {
  const Wv = view.clientWidth, Hv = view.clientHeight; if (!Wv || !Hv) return; const narrow = Wv < 1100;
  const railY = Hv - 112, beamY = railY - (narrow ? 190 : 198), c = Math.round(Wv * (narrow ? 0.54 : 0.55));
  L = { W: Wv, H: Hv, narrow, railY, beamY, c, paperY: railY - 4, paperH: 40, ribY: railY + 40, amX: Wv - (narrow ? 100 : 108), fcX: narrow ? 96 : 104, nowX: c, plateY: railY - 4 - 68 };  // PROUD-PLAN item 19: the plates (56 high) stand wholly above the roll with 12 pixels clear
  cam.aspect = Wv / Hv; s.eye = EYE; // the stage has already fitted the camera; read its angle of view
  // below 1280 wide the whole balance is drawn smaller in proportion, so that the family's balcony fits beside it
  L.bs = Math.min(1, Wv / 1280);
  placePx(RAIL, Wv / 2, railY); placePx(BAL, c, beamY, D - 0.1); BAL.scale.multiplyScalar(L.bs); placePx(PEOPLE, Wv / 2, Hv / 2, D + 0.6); buildRail(); placePeople();
  HANDLE.position.set(0, (-(L.plateY - beamY) + 2) / L.bs, 14); SCALE.position.set(0, 0, -4);
  // the three plates of the tap, in a row above the rail: pour under the Made side, rest in the middle, fill under the Used side
  const pw = narrow ? 112 : 122, gap = narrow ? 8 : 10;
  ['pour', 'rest', 'fill'].forEach((t, i) => { const b = PLATES[t]; b.style.width = `${pw}px`; b.style.left = `${c + (i - 1) * (pw + gap) - pw / 2}px`; b.style.top = `${L.plateY}px`; });
  GAUGE.style.left = `${c}px`; GAUGE.style.top = `${beamY + 16}px`; STATE.style.left = `${c}px`; STATE.style.top = `${L.plateY - 29}px`;   // (PC-3) a little lower than before, between the plates and the round end of the handle, which would cover it
 
  PAPER.width = Wv * 2; PAPER.height = L.paperH * 2; PAPER.style.cssText = `left:0;top:${L.paperY}px;width:${Wv}px;height:${L.paperH}px`;
  // PROUD-PLAN item 19: the cards lie on a strip of pale paper from the Forecaster's slot to 8 pixels short of the "now" line
  // (backlog plan section 7.3) the six cards stand in one fixed row from the Forecaster's slot to the right edge of the picture, one slot each
  // (14 Dec 2026) the strip of cards is 72 pixels high (it was 52), so that every word on a card is at least 14 pixels; the rail and the balance stand
  // 20 pixels higher to make that room
  L.ribX = L.fcX + 40; L.ribW = Wv - L.ribX - 6; L.slot = L.ribW / S.HOURS;
  RIB.style.left = `${L.ribX}px`; RIB.style.top = `${L.ribY}px`; RIB.style.width = `${L.ribW}px`;
  nowAt = -2; placeNow();
  ringsLayout(); placeNames(); hungLayout(); drawPaper();
}
const tmpV = new THREE.Vector3();
function toScreen(p) { tmpV.set(...p).project(cam); return [(tmpV.x + 1) / 2 * L.W, (1 - tmpV.y) / 2 * L.H]; }
function ringsLayout() { cam.updateMatrixWorld(); cam.updateProjectionMatrix();
  // the nearest sign that stays clear of Amara at the right edge (and of the Used pan)
  const okSign = (p) => { const q = toScreen(p); return q[0] < L.W - 130 && q[0] > L.c + 300 && q[1] > 60; };
  RING_AT.signs = SIGNS.find(okSign) || SIGNS.find((p) => { const q = toScreen(p); return q[0] < L.W - 70 && q[0] > 0; }) || SIGNS[1];
  const R = L.narrow ? 64 : 70;
  for (const n of ['wheel', 'lamps', 'signs']) { const [x, y] = toScreen(RING_AT[n]); const b = RINGS[n]; b.style.width = b.style.height = `${R}px`; b.style.left = `${x - R / 2}px`; b.style.top = `${y - R / 2}px`;
    // names: the wheel's to the right of its ring; the glasshouse's (its leaves sit to the right) and the signs' above their rings
    const nm = RNAMES[n], right = false, above = true; // every name sits above its ring, clear of the pans that swing below nm.style.transform = above ? 'translateX(-50%)' : '';
    nm.style.top = above ? `${y - R / 2 - 30}px` : `${y - 13}px`; nm.style.left = above ? `${Math.max(nm.offsetWidth / 2 + 6, x)}px` : right ? `${x + R / 2 + 6}px` : 'auto'; nm.style.right = right || above ? 'auto' : `${L.W - (x - R / 2 - 6)}px`;
    // the Big Wheel's Waiting tag hangs at the left of its ring, out of the way of the Made pan; the others hang below their rings
    const w = WAITS[n]; if (n === 'wheel') { w.style.left = `${x - R / 2 - 72}px`; w.style.top = `${y - 16}px`; } else { w.style.left = `${x - 34}px`; w.style.top = `${y + R / 2 + 2}px`; } RINGS[n].dataset.x = x; RINGS[n].dataset.y = y; }
  const [lx, ly] = toScreen(RING_AT.lamps); LEAVES.style.left = `${Math.max(6, lx - 43)}px`; LEAVES.style.top = `${ly - R / 2 - 64}px`; // the leaves sit above the glasshouse's name, clear of the family's balcony
  const o = OV.getBoundingClientRect(); KEEPOUT.length = 0;
  // every ring's name stays whole inside the picture and slides sideways off any other ring, tag or row of leaves
  const rel = (e) => { const b = e.getBoundingClientRect(); return { l: b.left - o.left, r: b.right - o.left, t: b.top - o.top, b: b.bottom - o.top }; };
  for (const n of Object.keys(RNAMES)) { const nm = RNAMES[n]; let b = rel(nm), dx = 0;
    const others = Object.keys(RINGS).filter((m) => m !== n).flatMap((m) => [RINGS[m], WAITS[m]]).concat(n === 'lamps' ? [] : [LEAVES]).map(rel);
    for (let pass = 0; pass < 3; pass++) { for (const q of others) if (b.l + dx < q.r + 4 && b.r + dx > q.l - 4 && b.t < q.b && b.b > q.t) dx = (b.l + b.r) / 2 + dx < (q.l + q.r) / 2 ? q.l - 6 - b.r : q.r + 6 - b.l;
      if (b.r + dx > L.W - 6) dx = L.W - 6 - b.r; if (b.l + dx < 6) dx = 6 - b.l; }
    if (dx) nm.style.left = `${parseFloat(nm.style.left) + dx}px`; }
  KEEPOUT.push({ l: 0, r: L.W, t: L.paperY, b: L.H }); // the paper roll and the rail
  if (L.homeX) KEEPOUT.push({ l: L.homeX[0] - 10, r: L.homeX[1] + 10, t: L.railY - 14 - 200, b: L.railY }); // the family's balcony
  for (const e of [...Object.values(RINGS), ...Object.values(RNAMES), ...Object.values(WAITS), ...Object.values(PLATES), LEAVES, document.querySelector('.top .chip'), $('label')].filter(Boolean)) { const b = e.getBoundingClientRect(); KEEPOUT.push({ l: b.left - o.left, r: b.right - o.left, t: b.top - o.top, b: b.bottom - o.top }); } }
const KEEPOUT = [];
const DEV_HOLD = QS.has('fc') && QS.has('hold');   // for checking only, see ?fc= at the end of the file

// ---- the evening: the run, the things, the tap and the jars -----------------------------------------------------------------------------------
let step = 'hold', R = S.newRun('first'), ev = 'first', ribbon = false, runN = 0, clockOn = false, lastHour = -1;
const runs = [];   // every evening played: { ev, ribbon, line (72 points), fine (for drawing), level, lamps, wasted }
let fine = [];     // the pen's line, a point every 0.2 seconds of the evening: [t, diff]
let shown = { made: 0, used: 0, angle: 0, vel: 0 }, levelNow = false, levelSince = 0, state = 'level';
// exDrop: during the worked example (backlog plan section 7.2, page 4) the sun goes down and Made falls by this much; paused: the "Pause" button
let exDrop = 0, paused = false;
const sidesNow = () => { const sd = S.sides(ev, clockOn ? R.t : 0, R.things, R.tap); if (exDrop) { sd.made -= exDrop; sd.diff -= exDrop; } return sd; };
const canChange = () => step === 'example' || ((step === 'hold' || step === 'starting' || step === 'run') && !paused);
// balance.sides (BACKLOG-PLAN section 2.2): two flags, one for each side; set when a press in a real evening (not the worked example) brings the
// balance nearer to level from a tilt of 2 or more on that side
const sidesSeen = { made: false, used: false };
function sidesCheck(d0) { if (!['run', 'hold', 'starting'].includes(step)) return; const d1 = sidesNow().diff; if (Math.abs(d1) >= Math.abs(d0)) return;
  if (d0 >= 2) sidesSeen.made = true; if (d0 <= -2) sidesSeen.used = true; if (sidesSeen.made && sidesSeen.used) found(DISCOVERIES, 'balance.sides', { at: hubAt() }); }
// balance.actions (game/PART-2-PLAN.md section 3): within one real evening the tap turned to "Pour from the jars" or "Fill the jars", and one of the
// three things made to wait or come back; awarded at the second of the two kinds. startRun() begins a new count for each evening
const kindsSeen = { tap: false, thing: false };
function actionSeen(kind, el) { if (!['run', 'hold', 'starting'].includes(step)) return; kindsSeen[kind] = true; if (kindsSeen.tap && kindsSeen.thing) found(DISCOVERIES, 'balance.actions', { at: el }); }
const hubAt = () => { const r = OV.getBoundingClientRect(); return [r.left + L.c, r.top + L.beamY]; };
function thingClick(n) { acted(); if (!canChange()) { nudge(RINGS[n], 'lift', 300); snd.click(); return; }
  const d0 = sidesNow().diff; R.things[n] = !R.things[n]; sidesCheck(d0); actionSeen('thing', RINGS[n]); decide(`${n} ${R.things[n] ? 'on' : 'off'} at ${clockText()}`); showThings(); const on = R.things[n];
  if (on) { snd.click(); setTimeout(() => snd.lightOn(), 90); } else snd.lightsOut();
}
function tapClick(t) { acted(); if (!canChange()) { nudge(PLATES[t], 'lift', 300); snd.click(); return; }
  if (t === 'fill' && R.jars >= S.JARS_MAX - 1e-6) { R.tap = 'rest'; showTap(); clunk('full'); return; }
  if (t === 'pour' && R.jars <= 1e-6) { R.tap = 'rest'; showTap(); clunk('empty'); return; }
  if (R.tap === t) { nudge(PLATES[t], 'lift', 300); snd.tick(); return; }
  const d0 = sidesNow().diff; R.tap = t; sidesCheck(d0); if (t !== 'rest') actionSeen('tap', PLATES[t]); decide(`tap ${t} at ${clockText()}`); showTap(); snd.tick(); beep(t === 'rest' ? 440 : t === 'fill' ? 520 : 360, 0.14, 'triangle', 0.06);
  // (section 7.3, point 6) the evening's own sentence comes back when the tap is next moved after a clunk
  if (step === 'run' && (baseSay[0] === W.full || baseSay[0] === W.empty)) setBase([eveSay()]);
  if (t === 'fill') fillDone(); }
function clunk(why) { snd.click(); beep(150, 0.18, 'square', 0.05); nudge(PLATES.rest, 'clunk', 500); setBase([why === 'full' ? W.full : W.empty]); }
for (const n of Object.keys(RINGS)) RINGS[n].addEventListener('click', () => thingClick(n));
for (const t of Object.keys(PLATES)) PLATES[t].addEventListener('click', () => tapClick(t));
function showThings() { for (const n of Object.keys(RINGS)) { const on = R.things[n]; RINGS[n].classList.toggle('on', on); WAITS[n].classList.toggle('gone', on); RNAMES[n].classList.toggle('on', on); }
  city.light('wheel', R.things.wheel ? 1 : 0.05); city.wheel.spin(R.things.wheel ? 0.22 : 0.05); city.light('shops', R.things.signs ? 1 : 0.06); city.light('glasshouses', R.things.lamps ? 1 : 0.05);
  city.flow('wheel', R.things.wheel ? 4 : 0); city.flow('shops', R.things.signs ? 4 : 0); city.flow('glasshouses', R.things.lamps ? 6 : 0); }
function showTap() { for (const t of Object.keys(PLATES)) PLATES[t].classList.toggle('chosen', R.tap === t); handleWant = R.tap === 'pour' ? 0.55 : R.tap === 'fill' ? -0.55 : 0;
  city.flow('jars', R.tap === 'pour' ? 7 : 0); handSync(); }
let handleWant = 0;
// (PC-3) the handle follows the hand round its hub, settles on the nearest of its three places, and then says the same as a click on that plate. Degrees, 0 at the top, clockwise; they are the handle's own three leans
const TAPS = ['pour', 'rest', 'fill'], LEAN = 0.55 * 180 / Math.PI, STOPS = [-LEAN, 0, LEAN]; let wheelT = null, inHand = false;
const hubPage = () => { const r = OV.getBoundingClientRect(); return [r.left + L.c, r.top + L.plateY - 2]; };
const knobFree = (e) => e.target === KNOB && canChange() && document.body.dataset.instruct !== 'on';
function makeWheel() { if (wheelT) wheelT.stop(); inHand = false; wheelT = turn({ view: OV, hit: knobFree, centre: () => hubPage(), stops: STOPS, at: STOPS[TAPS.indexOf(R.tap)], next: () => false,
  onAngle: (deg, { held }) => { if (held) { inHand = true; KNOB.classList.add('held'); acted(); } else KNOB.classList.remove('held'); inHand = true; HANDLE.rotation.z = -clamp((deg + 540) % 360 - 180, -62, 62) * Math.PI / 180; },
  onStop: (at, i) => { const t = TAPS[i]; inHand = false; if (t !== R.tap) tapClick(t); if (R.tap !== t) makeWheel(); } }); }
// the tap was moved by a plate, by Florence's example or by itself: the next turn starts from where the handle now is
function handSync() { if (wheelT && !KNOB.classList.contains('held') && Math.abs(wheelT.k() - STOPS[TAPS.indexOf(R.tap)]) > 1) makeWheel(); }
function placeKnob() { const q = knob.getWorldPosition(tmpV).project(cam); KNOB.style.transform = `translate(${((q.x + 1) / 2 * L.W - 24).toFixed(1)}px, ${((1 - q.y) / 2 * L.H - 24).toFixed(1)}px)`; }
const clockText = () => { const m = Math.min(359, Math.floor((clockOn ? R.t : 0) / S.HOUR_S * 60)); return `${S.FIRST_HOUR + Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`; };

// ---- Florence's words ---------------------------------------------------------------------------------------------------------------------------
let baseSay = [W.p1];
const eveSay = () => (ribbon ? W.eveFc : W.eveNo);
const setBase = (ps) => { baseSay = [].concat(ps); says(baseSay); };

// ---- the band ----------------------------------------------------------------------------------------------------------------------------------
const CLOCK = document.createElement('div'); CLOCK.className = 'clockbox'; CLOCK.innerHTML = '<b>17:00</b>'; const dClock = CLOCK.querySelector('b');
// (section 7.1, point 6) the yellow "Pause" button in the band during an evening; it is never the next press (notNext in index.html)
const PAUSE = btn(W.pause, 'sun pause', () => togglePause());
function togglePause() { if (step !== 'run') return; acted(); paused = !paused; PAUSE.textContent = paused ? W.carryOn : W.pause; document.body.classList.toggle('gb-paused', paused); snd.tick(); }
function runBand() { paused = false; PAUSE.textContent = W.pause; document.body.classList.remove('gb-paused'); ui({ say: baseSay, tray: [PAUSE, CLOCK] }); }

// ---- the paper roll on the rail, the pen, and the ribbon ----------------------------------------------------------------------------------------
const RUN_S = S.HOURS * S.HOUR_S;
const yOf = (d, h) => h / 2 - clamp(d, -5, 5) * (h / 2 - 5) / 5;
// (backlog plan section 7.3, main session's brief) the paper stands still and its hour marks stand with the fixed cards: the mark of each hour is
// at the left edge of that hour's card, and the pen travels along the paper from 17:00 to 23:00 instead of the paper sliding under a still pen
const penX = (tt) => L.ribX + tt / S.HOUR_S * L.slot;
function drawPaper() { if (!L) return; const k = 2, Wd = L.W, h = L.paperH, x = pctx; x.setTransform(k, 0, 0, k, 0, 0); x.clearRect(0, 0, Wd, h);
  const t = clockOn ? R.t : 0, rollW = 30, px0 = penX(t);
  // the roll at the left, and the paper from it to the right edge
  x.fillStyle = '#fbf6ea'; x.fillRect(rollW, 3, Wd - rollW, h - 6); x.strokeStyle = 'rgba(90,70,40,.35)'; x.lineWidth = 1; x.strokeRect(rollW + 0.5, 3.5, Wd - rollW - 1, h - 7);
  // the two printed lines of the notches, and the hours printed in figures at the cards' edges
  x.strokeStyle = 'rgba(70,110,140,.55)'; x.setLineDash([5, 4]); for (const d of [-1, 1]) { const y = yOf(d, h); x.beginPath(); x.moveTo(rollW, y); x.lineTo(Wd, y); x.stroke(); } x.setLineDash([]);
  x.fillStyle = 'rgba(40,52,80,.75)'; x.font = '700 14px system-ui, sans-serif'; x.textBaseline = 'middle';
  for (let i = 0; i <= S.HOURS; i++) { const hx = penX(i * S.HOUR_S); if (hx > Wd - 2) continue; x.fillRect(hx, h - 9, 1.5, 6);
    // PROUD-PLAN round 2, item 5.2: the hour's figures step over the pen and are never under it
    const label = `${S.FIRST_HOUR + i}:00`, tw = x.measureText(label).width; let lx = hx + 4; if (lx + tw > Wd - 2) continue;
    if (lx < px0 + 8 && lx + tw > px0 - 8) lx = hx > px0 ? px0 + 8 : px0 - 8 - tw;
    x.fillText(label, lx, 12); }
  // the line the pen has drawn, in the child's colour, from the start of the evening up to now
  if (fine.length > 1) { x.lineJoin = 'round'; x.lineCap = 'round'; for (const [wd, col] of [[5, 'rgba(31,42,68,.85)'], [2.6, COL]]) { x.strokeStyle = col; x.lineWidth = wd; x.beginPath(); fine.forEach(([ft, d], i) => { const px = penX(ft), py = yOf(d, h); if (i) x.lineTo(px, py); else x.moveTo(px, py); }); x.stroke(); } }
  const g = x.createLinearGradient(0, 0, rollW, 0); g.addColorStop(0, '#cbbd9c'); g.addColorStop(0.5, '#fffaf0'); g.addColorStop(1, '#e8dcc0'); x.fillStyle = g; x.fillRect(0, 0, rollW, h); x.strokeStyle = '#8a6a3a'; x.strokeRect(0.5, 0.5, rollW - 1, h - 1);
  // the pen, where the evening is now
  const py = yOf(shown.made - shown.used, h); x.strokeStyle = '#6a4a1e'; x.lineWidth = 3; x.beginPath(); x.moveTo(px0, -2); x.lineTo(px0, py - 7); x.stroke();
  x.fillStyle = '#c8963e'; x.strokeStyle = '#3a2408'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(px0 - 6, py - 9); x.lineTo(px0 + 6, py - 9); x.lineTo(px0, py + 1); x.closePath(); x.fill(); x.stroke(); }
// the ribbon: one pale card for each hour, moving from the Forecaster towards Now
const CARDS = [];
function makeRibbon() { RIB.innerHTML = ''; CARDS.length = 0; const E = S.EVENINGS[ev];
  for (let i = 0; i < S.HOURS; i++) { const c = el('rcard', `${tiltSvg(S.cardTilt(ev, i), i === E.notSure)}<span>${esc(W.cards[ev][i])}</span>`, 'div', RIB); if (i === E.notSure) c.classList.add('unsure'); CARDS.push(c);
    c.addEventListener('pointerenter', () => { nudge(c, 'lift', 300); snd.rustle(); }); c.addEventListener('click', () => { nudge(c, 'curl', 500); snd.rustle(); }); } placeCards(); }
function tiltSvg(d, unsure) { const a = clamp(d, -5, 5) * 4.6, c = unsure ? '#9aa3b4' : '#7a8396';
  return `<svg class="tilt" viewBox="0 0 44 34" aria-hidden="true"><path d="M22 30V12M12 31h20" stroke="${c}" stroke-width="2.4" fill="none" stroke-linecap="round"/><g transform="rotate(${-a} 22 12)"><path d="M4 12h36" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/><path d="M4 12v6M40 12v6" stroke="${c}" stroke-width="1.4"/><path d="M-1 18h10l-2 4H1zM35 18h10l-2 4h-6z" fill="${c}"/></g></svg>`; }
// (backlog plan section 7.3) the cards never slide: each stands in its own slot; placeCards only says which card is "now" and which are past.
// The dark "Now" marker steps from card to card at the start of each hour; cards whose hour has passed are paler, the cards to come stay whole.
const hourNow = () => Math.min(S.HOURS - 1, Math.floor((clockOn ? R.t : 0) / S.HOUR_S));
function placeCards() { if (!L) return; const cur = hourNow(), cw = Math.min(L.narrow ? 172 : 186, L.slot - 15);   /* the card's content width: its border and padding take 11 more pixels, and 4 are left between cards */
  CARDS.forEach((c, i) => { const left = `${(i * L.slot + 4).toFixed(1)}px`, wd = `${cw.toFixed(1)}px`; if (c.style.left !== left) c.style.left = left; if (c.style.width !== wd) c.style.width = wd;
    c.style.transform = ''; c.style.opacity = ''; c.classList.toggle('past', i < cur); c.classList.toggle('now', i === cur); });
  placeNow(); }
let nowAt = -2;
function placeNow() { if (!L) return; const at = ribbon ? hourNow() : -1; if (at === nowAt && at >= 0) return; nowAt = at;
  NOWM.classList.toggle('oncard', at >= 0);
  if (at >= 0) { NOWM.style.left = `${(L.ribX + at * L.slot + 2).toFixed(1)}px`; NOWM.style.top = `${L.ribY - 20}px`; }
  else { NOWM.style.left = `${penX(clockOn ? R.t : 0).toFixed(1)}px`; NOWM.style.top = `${L.ribY - 2}px`; } }

// ---- the lines that hang across the top of the picture --------------------------------------------------------------------------------------------
function lineCanvas(run, w, h) { const cv = document.createElement('canvas'), k = 2; cv.width = w * k; cv.height = h * k; cv.style.width = `${w}px`; cv.style.height = `${h}px`; const x = cv.getContext('2d'); x.scale(k, k);
  x.fillStyle = '#fbf6ea'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(70,110,140,.55)'; x.setLineDash([5, 4]); for (const d of [-1, 1]) { const y = yOf(d, h); x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); } x.setLineDash([]);
  x.fillStyle = 'rgba(40,52,80,.6)'; for (let i = 0; i <= S.HOURS; i++) x.fillRect(i * w / S.HOURS, h - 6, 1.2, 6);
  x.lineJoin = 'round'; x.lineCap = 'round'; for (const [wd, col] of [[4.4, 'rgba(31,42,68,.85)'], [2.2, COL]]) { x.strokeStyle = col; x.lineWidth = wd; x.beginPath(); run.fine.forEach(([ft, d], i) => { const px = ft / RUN_S * w, py = yOf(d, h); if (i) x.lineTo(px, py); else x.moveTo(px, py); }); x.stroke(); }
  return cv; }
// the last two evenings hang large across the sky at the top right (clear of the place chip at the top left); older ones hang small beside them
function hungLayout() { if (!L) return; HUNG.innerHTML = ''; const kept = runs.find((r) => r.kept), big = kept ? [kept] : runs.slice(-2), small = runs.filter((r) => !big.includes(r)); const top = 16, colW = Math.round(Math.min(520, L.W - 620)), lh = L.narrow ? 34 : 40, left = L.W - colW - 16;
  big.forEach((run, k) => { const d = document.createElement('div'); d.className = 'hline'; if (run.kept) d.classList.add('kept');
    d.style.left = `${left}px`; d.style.top = `${top + k * (lh + 32)}px`; d.style.width = `${colW}px`;
    d.innerHTML = `<span class="hname">${esc(run.ribbon ? W.withFc : W.noFc)}</span>`; d.append(lineCanvas(run, colW - 8, lh)); HUNG.append(d);
    d.addEventListener('click', () => { nudge(d, 'curl', 500); snd.rustle(); }); });
  small.forEach((run, k) => { const d = document.createElement('div'); d.className = 'hmini'; d.style.left = `${left - 70}px`; d.style.top = `${top + k * 28}px`; d.append(lineCanvas(run, 54, 20)); HUNG.append(d);
    d.addEventListener('click', () => { nudge(d, 'curl', 500); snd.rustle(); }); }); }

// ---- the run ----------------------------------------------------------------------------------------------------------------------------------------
function resetRun(evName, withRibbon) { ev = evName; ribbon = withRibbon; R = S.newRun(ev); fine = []; clockOn = false; lastHour = -1; state = 'level'; exDrop = 0;
  showThings(); showTap(); city.setJars(R.jars, true); dClock.textContent = '17:00'; city.setHour(17); lastSetHour = 17;
  RIB.classList.toggle('on', ribbon); NOWM.classList.toggle('on', true); if (ribbon) makeRibbon(); else { RIB.innerHTML = ''; CARDS.length = 0; } F.eyeOn(ribbon ? 1 : 0); nowAt = -2; placeNow(); drawPaper(); }
function startRun(evName, withRibbon) { busy(false); kindsSeen.tap = kindsSeen.thing = false; resetRun(evName, withRibbon); runN++; resBand(false);
  setBase([eveSay()]); runBand(); step = 'run'; clockOn = true; lastHour = 0; heldBreath(); F.print && F.print(0.6, 1.2); snd.tick(); }
// (section 7.3, point 6) Florence's sentence no longer changes with the hour; on the first evening with the forecast, once 20:00 has passed,
// the 20:00 card carries a second, bright line of what really happened (point 5), and it stays for the rest of the evening
function hourChanged(i) { if (i === 0) return; if (ribbon && ev === 'first' && i >= S.EVENINGS.first.notSure + 1) realLine(); snd.tick(); }
function realLine() { const c = CARDS[S.EVENINGS.first.notSure]; if (!c || c.querySelector('.real')) return; const e = document.createElement('b'); e.className = 'real'; e.textContent = W.real20; c.append(e); }
// (2.19) two parts are added to the music while the balance is level. As it tips, the shaker goes first, and the pulse goes too when it is far from level; both come back when it is level again
const beat = { shaker: null, pulse: null };
function beatOn(name, on) { if (beat[name] === on) return; beat[name] = on; layer(name, on); }
function gridMusic(diff, lv) { if (step !== 'run' || !clockOn) { if (step !== 'run') { beatOn('shaker', null); beatOn('pulse', null); } return; } beatOn('shaker', lv); beatOn('pulse', lv || Math.abs(diff) < 2.5); }
function endRun() { step = 'ending'; busy(true); clockOn = true; snd.tinkle(0);
  const run = { ev, ribbon, line: R.line.slice(0, RUN_S), fine: fine.slice(), level: S.levelHours(R), lamps: S.lampHours(R), wasted: Math.floor(R.wasted + 1e-6), dip20: R.levelS[3] < S.LEVEL_S && dip20, kept: false };
  runs.push(run); writeRec((r) => { r.balance = { ...(r.balance || {}), runs: runs.map(slim) }; });
  // the paper roll lifts and hangs across the top of the picture; then the two sentences arrive
  const lift = lineCanvas(run, Math.round(L.ribW), L.paperH); lift.className = 'flying'; lift.style.left = `${Math.round(L.ribX)}px`; lift.style.top = `${L.paperY}px`; OV.append(lift); snd.rustle();
  fine = []; drawPaper(); requestAnimationFrame(() => { lift.style.transform = `translate(${Math.round(L.W - L.ribX - L.ribW * 0.9 - 16)}px, ${-(L.paperY - 20)}px) scale(.9)`; lift.style.opacity = '0.2'; });
  // proud test round 1 (timing on a slow machine): the result waits for the roll's flight itself to end, as well as the usual 1.3 seconds
  const flown = new Promise((r) => { lift.addEventListener('transitionend', (e) => { if (e.propertyName === 'transform') r(); }); setTimeout(r, 6000); });
  Promise.all([delay(1300), flown]).then(() => { lift.remove(); hungLayout(); chime(); resultStep(run); }); }
// the result rows: wait for their own arrival as well as the usual time; endless animations are not waited for, 8 seconds is only a safety limit
function animsDone(el, cap = 8) { return Promise.race([Promise.all(el.getAnimations({ subtree: true }).filter((a) => !a.effect || a.effect.getTiming().iterations !== Infinity).map((a) => a.finished.catch(() => {}))), new Promise((r) => setTimeout(r, cap * 1000))]); }
function delay(ms) { return new Promise((r) => setTimeout(r, ms)); }
const slim = (r) => ({ evening: r.ev, ribbon: r.ribbon, line: r.line, level: r.level, lamps: r.lamps, wasted: r.wasted, kept: r.kept });
let dip20 = false;
const MARKS = { g: '✓', f: '–' };
function resultStep(run) { step = 'result'; busy(false); if (run.level === 6 && run.lamps >= S.PLANTS_NEED) bright();   // (MU-c) the best evening only
  const rows = [{ text: W.levelRes(run.level), mark: run.level === 6 ? 'g' : 'f' }, { text: W.lampRes(run.lamps), mark: run.lamps >= S.PLANTS_NEED ? 'g' : 'f' }];
  const paper = document.createElement('div'); paper.className = 'respaper';
  paper.innerHTML = rows.map((r, i) => `<div class="res" style="--i:${i}"><span>${esc(r.text)}</span><i class="mark ${r.mark}" aria-label="${r.mark === 'g' ? 'good' : 'some'}">${MARKS[r.mark]}</i></div>`).join('');
  let words; if (runs.length === 1) words = [W.after1]; else { const first = runs[0]; words = [run.level > first.level ? W.better : W.same]; if (run.ev === 'first' && run.ribbon && run.dip20) words.push(W.gust); }
  // the buttons are laid out with the result but stay hidden until the two sentences have arrived, so that Florence's words are not drawn twice
  const col = document.createElement('div'); col.className = 'col'; col.style.visibility = 'hidden';
  // the path (director, 7 Dec 2026): no forecast, then with the forecast, then the parade evening; only then can the child keep an evening.
  // One button is the next step (it has the turning outline); "Play this evening again" is always there as a second button. Both are yellow,
  // because everything that can be pressed is yellow (owner, 7 Dec 2026; proud test round 1).
  const again = btn(W.again, 'sun', () => go(() => startRun(ev, run.ribbon), true));
  const hadFc = runs.some((r) => r.ribbon), hadParade = runs.some((r) => r.ev === 'parade');
  if (!hadFc) col.append(btn(W.playFc, 'sun', () => go(() => forecastPages())), again);
  else if (!hadParade) col.append(btn(W.parade, 'sun', () => go(() => paradePage())), again);
  else col.append(btn(W.keep, 'sun', keepSteadiest), again, btn(W.other, 'sun', () => go(() => startRun(ev === 'first' ? 'parade' : 'first', true), true)));
  setBase(words); resBand(true); ui({ say: baseSay, tray: [paper, col] }); speakable(paper);
  Promise.all([delay(1700), animsDone(paper)]).then(() => { if (step !== 'result') return; step = 'choose'; paper.classList.add('done');
    if (run.level >= 5 && run.lamps >= S.PLANTS_NEED) found(DISCOVERIES, 'balance.both', { at: paper });
    col.style.visibility = 'visible'; col.querySelectorAll('.btn').forEach((b) => { b.style.animation = 'none'; void b.offsetWidth; b.style.animation = ''; }); snd.tick(); }); }
function go(fn, decision = false) { if (step !== 'choose') return; step = 'between'; acted(); if (decision) decide('play another evening'); else C.moveOn++; beep(520, 0.08); fn(); }
const resBand = (on) => document.querySelector('.band').classList.toggle('res', on);
function keepSteadiest() { if (step !== 'choose') return; step = 'end'; C.moveOn++; acted(); jingle(); resBand(false);
  let best = 0; runs.forEach((r, i) => { const b = runs[best]; if (r.level > b.level || (r.level === b.level && r.lamps >= b.lamps)) best = i; }); runs.forEach((r, i) => { r.kept = i === best; });
  writeRec((r) => { r.balance = { runs: runs.map(slim), kept: best }; const d = Array.isArray(r.done) ? r.done : []; if (!d.includes(LEVEL)) d.push(LEVEL); r.done = d; });
  try { if (FRAMED) window.parent.postMessage({ powerCity: 'end', part: PART, level: LEVEL }, '*'); } catch (e) { /* played by itself */ }
  hungLayout(); OV.classList.add('fin'); RIB.classList.remove('on'); NOWM.classList.remove('on'); /* PROUD-PLAN round 2, item 5.4: the strip goes */ setBase([W.kept]); ui({ say: baseSay, tray: [] }); city.light('square', 1); city.light('wheel', 1); city.light('shops', 1); city.wheel.spin(0.2);
  for (const p of FAM) { p.face(0); p.cheer(3); }
  setTimeout(() => { ui({ say: baseSay, tray: [btn(NEXT || W.mapB, 'sun', () => { C.moveOn++; acted(); try { if (FRAMED) window.parent.postMessage({ powerCity: 'next', part: PART, level: LEVEL }, '*'); else location.reload(); } catch (e) { location.reload(); } })] }); }, 700); }

// ---- the balance and the city follow the numbers, every picture -----------------------------------------------------------------------------------
let lastSetHour = 17, homesK = 1, sparkAcc = 0, lastPen = -1, lastCreak = 0, wasLevel = true, tickAcc = 0;
const SPARKS = [], soft = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 2, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.4, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
const SPK = pxGroup(FG); for (let k = 0; k < 140; k++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: soft, color: new THREE.Color(COL).multiplyScalar(2.4), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); sp.userData = { life: 0, v: new THREE.Vector3() }; SPK.add(sp); SPARKS.push(sp); }
let spN = 0; const emitSpark = () => { const sp = SPARKS[spN++ % SPARKS.length]; sp.position.set((Math.random() - 0.5) * L.W * 0.7, L.H / 2 + 10, 0); sp.userData.v.set((Math.random() - 0.5) * 120, -60 - Math.random() * 80, 0); sp.userData.life = 1; };
// yellow means clickable: the rings and the tap plates are yellow only while the evening can be changed
let activeShown = null;
function setActive(on) { if (on === activeShown) return; activeShown = on; for (const b of [...Object.values(RINGS), ...Object.values(PLATES), KNOB]) { b.classList.toggle('off', !on); b.setAttribute('aria-disabled', on ? 'false' : 'true'); } }
function tick(t, dt) {
  if (!L) return; const sdt = dt * SPEED; setActive(canChange() || step === 'pages');
  if (step === 'run' && clockOn && !DEV_HOLD && !paused) { S.step(R, sdt); const i = Math.min(S.HOURS - 1, Math.floor(R.t / S.HOUR_S)); if (i !== lastHour) { lastHour = i; hourChanged(i); }
    if (R.clunk) { const why = R.clunk; R.clunk = null; showTap(); clunk(why); }
    if (i === 3 && R.diff <= -2) dip20 = true; if (i === 0) dip20 = false;
    if (fine.length === 0 || R.t - fine[fine.length - 1][0] >= 0.2) fine.push([+R.t.toFixed(2), +R.diff.toFixed(2)]);
    const h = S.FIRST_HOUR + R.t / S.HOUR_S; if (Math.abs(h - lastSetHour) > 0.01) { city.setHour(Math.min(23.99, h)); lastSetHour = h; }
    dClock.textContent = clockText();
    tickAcc += sdt; if (ribbon && tickAcc > 1) { tickAcc = 0; snd.tick(); }
    if (R.t >= RUN_S) endRun(); }
  // the numbers on the two pans arrive smoothly
  // the worked example (section 7.2): the clock is still, but the tap fills or pours the jars as it would
  if (step === 'example' && R.tap !== 'rest') { R.jars = clamp(R.jars + (R.tap === 'fill' ? 2 : -2) * sdt / S.HOUR_S, 0, S.JARS_MAX); if (R.jars <= 0 || R.jars >= S.JARS_MAX) { R.tap = 'rest'; showTap(); } }
  const sd = ['run', 'hold', 'starting', 'example', 'pages'].includes(step) ? sidesNow() : { made: shown.made, used: shown.used, diff: shown.made - shown.used };
  shown.made += (sd.made - shown.made) * Math.min(1, dt * 6); shown.used += (sd.used - shown.used) * Math.min(1, dt * 6);
  const diff = shown.made - shown.used, want = clamp(diff, -5, 5) * TILT; shown.vel += (want - shown.angle) * dt * 60 - shown.vel * dt * 9; shown.angle += shown.vel * dt;
  if (Math.abs(shown.vel) > 0.06 && t - lastCreak > 0.5) { lastCreak = t; beep(130 + Math.random() * 40, 0.12, 'sawtooth', 0.012); }
  BEAM.rotation.z = shown.angle; POINTER.rotation.z = shown.angle;
  PANS.forEach((P, i) => { const sx = i ? 1 : -1; P.position.set(sx * HALF * Math.cos(shown.angle), sx * HALF * Math.sin(shown.angle) - HANG, 0); const n = Math.round(i ? shown.used : shown.made); BALLS[i].forEach((b, k) => { b.visible = k < n; }); });
  ballMat[0].emissiveIntensity = 0.9 + 0.25 * Math.sin(t * 3); ballMat[1].emissiveIntensity = 0.85 + 0.2 * Math.sin(t * 2.4 + 1);
  if (!wheelT) makeWheel(); if (!inHand) HANDLE.rotation.z += (handleWant - HANDLE.rotation.z) * Math.min(1, dt * 10); placeKnob();
  // level, too much used, or too much made
  const lv = S.isLevel(sd.diff), st = lv ? 'level' : sd.diff < 0 ? 'under' : 'over';
  // the family react to the balance: pleased when it comes level, looking up at their flickering windows when it is not
  gridMusic(sd.diff, lv);
  if (st !== state) { const live = step === 'run' || step === 'hold' || step === 'starting' || step === 'example';
    if (st === 'level' && live) { beep(1046, 0.45, 'sine', 0.04); for (const p of FAM) { p.face(0); p.cheer(1.4); } }
    if (st !== 'level' && live) for (const [i, p] of FAM.entries()) p.face((p.root.userData.side || 1) * 0.35); // they half turn towards their flickering window, faces still to be seen
    if (st === 'under') snd.lightsOut(); state = st; }
  // (section 7.1, point 4) the one state line under the hub, in white words; it changes only when the state changes
  const stw = ['run', 'hold', 'starting', 'example', 'pages'].includes(step) ? W.stateW[st] : ''; if (STATE.textContent !== stw) STATE.textContent = stw;
  SCALE.userData.band.material.color.set(COL).multiplyScalar(0.6); hubGlow(lv, t);  // item 21: the arc no longer glows; only the hub and the pointer do
  const flick = Math.max(0, Math.sin(t * 13) * Math.sin(t * 5.3)), canFlick = step !== 'end' && step !== 'result' && step !== 'choose';
  const dim = !canFlick ? 1 : st === 'under' ? 0.4 + 0.25 * flick : st === 'over' ? 0.75 + 0.25 * Math.max(0, Math.sin(t * 17) * Math.sin(t * 7.1)) + 0.15 * flick : 1; homesK += (dim - homesK) * Math.min(1, dt * 8);
  for (const d of ['homes', 'school', 'bakery']) city.light(d, homesK * (0.4 + 0.6 * U.uLampK.value + 0.4), true);
  winM.color.setRGB(1, 0.82, 0.48).multiplyScalar(0.25 + 1.05 * homesK * homesK); // the family's own window dims and flickers with the homes
  city.light('square', lv || step === 'end' ? 1 : 0.55);
  if (st === 'over' && (step === 'run' || step === 'hold' || step === 'example')) { sparkAcc += dt * 26 * Math.min(3, sd.diff - 1); while (sparkAcc > 1) { sparkAcc--; emitSpark(); } if (t - lastPen > 0.3) { lastPen = t; snd.sparkle(); } }
  for (const sp of SPARKS) { const u = sp.userData; if (u.life <= 0) { if (sp.material.opacity) sp.material.opacity = 0; continue; } u.life -= dt * 0.7; u.v.y -= dt * 220; sp.position.addScaledVector(u.v, dt); sp.material.opacity = Math.max(0, u.life); sp.scale.setScalar(8 + 10 * u.life); }
  // beads: in from the ridge and the terraces as the sun and wind make, and out to the city
  if (Math.floor(t * 2) !== Math.floor((t - dt) * 2)) { const b = S.base(ev, clockOn ? R.t : 0), sun = clamp((19 - (S.FIRST_HOUR + (clockOn ? R.t : 0) / S.HOUR_S)) / 2, 0, 1);
    city.flow('ridge', Math.round(b.made * (1 - 0.5 * sun))); city.flow('terraces', Math.round(b.made * 0.5 * sun)); city.flow('homes', 6); city.flow('trams', 3); city.flow('water', 3); city.flow('hospital', 3); city.flow('square', lv ? 4 : 2);
    snd.tinkle(Math.min(1, (shown.made + shown.used) / 20)); snd.jarTone(R.jars / 10); }
  // the jars: the gauge beside the tap and the great jars of the Jar Hall
  const jr = R.jars; gFill.style.width = `${jr * 10}%`; const jt = String(Math.round(jr)); if (gNum.textContent !== W.jarsN(jt)) gNum.textContent = W.jarsN(jt); if (Math.abs(city.jarCount - jr) > 0.05) city.setJars(jr);
  // (backlog plan section 7.1, point 3) the names stand still (placeNames(), in layout()) and carry the number of jars on their pans as a figure
  for (const [i, nm] of PNAME.entries()) { const n = Math.round(i ? shown.used : shown.made), txt = `${i ? W.used : W.made} ${n}`; if (nm.textContent !== txt) nm.textContent = txt; }
  if (ribbon) placeCards(); else placeNow(); drawPaper();
  city.tick(t, dt);
  // the leaves beside the glasshouse ring fill as the plants are given their hours
  const lh = S.lampHours(R) + (R.things.lamps && R.lampS[Math.min(5, Math.floor(R.t / S.HOUR_S))] < S.LEVEL_S && clockOn ? 0 : 0); LEAVES.querySelectorAll('i').forEach((e, k) => e.classList.toggle('on', k < lh));
}
// each name stands at one fixed place above its own end of the beam, clear of the highest that end reaches when the beam tips its furthest (5 jars)
function placeNames() { if (!L) return; BAL.updateMatrixWorld(true); cam.updateMatrixWorld(); const rise = HALF * Math.sin(5 * TILT) + 26;
  PNAME.forEach((nm, i) => { tmpV.set((i ? 1 : -1) * HALF, rise, 0); BAL.localToWorld(tmpV); tmpV.project(cam); const px = (tmpV.x + 1) / 2 * L.W, py = (1 - tmpV.y) / 2 * L.H;
    nm.style.left = `${px.toFixed(1)}px`; nm.style.top = `${(py - nm.offsetHeight).toFixed(1)}px`; }); }

// ---- toys: everything the child sees answers the pointer (DIRECTION.md section 10) ------------------------------------------------------------------
const nudge = (e, cls, ms) => { e.classList.remove(cls); void e.offsetWidth; e.classList.add(cls); setTimeout(() => e.classList.remove(cls), ms); };
PANS.forEach((P, i) => hitBox(s, P, 0, -10, 0, DISH * 2.2, 90, 60, () => true, () => { snd.chime(i ? 0.75 : 0.55); P.userData.kick = 1; shown.vel += (i ? -1 : 1) * 0.08; }));
hitBox(s, BEAM, 0, -12, 0, HALF * 2, 24, 30, () => true, () => { shown.vel += 0.06; beep(160, 0.2, 'sawtooth', 0.02); });
hitBox(s, SCALE, 0, 60, 0, 200, 50, 20, () => true, () => { shown.vel -= 0.05; snd.tick(); });
PAPER.addEventListener('click', () => { nudge(PAPER, 'curl', 500); snd.rustle(); }); PAPER.addEventListener('pointerenter', () => nudge(PAPER, 'lift', 300));
GAUGE.addEventListener('click', () => { nudge(GAUGE, 'lift', 300); snd.chime(R.jars / 10); }); GAUGE.addEventListener('pointerenter', () => nudge(GAUGE, 'lift', 300));
for (const n of PNAME) { n.addEventListener('click', () => { nudge(n, 'wig', 420); snd.tick(); }); n.addEventListener('pointerenter', () => nudge(n, 'wig', 420)); }
for (const n of Object.values(RNAMES)) { n.addEventListener('click', () => { nudge(n, 'wig', 420); snd.tick(); }); }
for (const n of Object.values(WAITS)) { n.addEventListener('click', () => { nudge(n, 'swing', 700); snd.rustle(); }); n.addEventListener('pointerenter', () => nudge(n, 'swing', 700)); }
LEAVES.addEventListener('click', () => { nudge(LEAVES, 'wig', 420); snd.rustle(); });
NOWM.addEventListener('click', () => { nudge(NOWM, 'lift', 300); snd.tick(); });
$('flo').addEventListener('click', () => { nudge($('flo'), 'hop', 520); snd.hello(); }); $('flo').addEventListener('pointerenter', () => nudge($('flo'), 'lean', 420));
$('say').addEventListener('click', () => { nudge($('say'), 'lift', 300); snd.click(); });
CLOCK.addEventListener('click', () => { nudge(CLOCK, 'shake', 420); snd.tick(); });

// ---- every picture ----------------------------------------------------------------------------------------------------------------------------------
let frames = 0, sized = '';
s.tick = (t, dt) => { const key = `${view.clientWidth}x${view.clientHeight}x${cam.fov.toFixed(3)}`; if (key !== sized && view.clientWidth) { sized = key; layout(); }
  tick(t, dt); if (++frames === 8) { $('fade').classList.add('gone'); pc.ready = true; } };

// ---- for the play script: what has happened and where things are (it never calls the level's functions) ---------------------------------------------
const pc = window.pc = { ready: false, log: [], counts: C, get step() { return step; }, hub: () => hubPage(),
  state: () => { const sd = sidesNow(); return { t: +R.t.toFixed(2), clock: clockOn, hour: S.FIRST_HOUR + Math.min(5, Math.floor(R.t / S.HOUR_S)), made: sd.made, used: sd.used, diff: sd.diff, jars: +R.jars.toFixed(2), tap: R.tap, things: { ...R.things }, ev, ribbon, levelHours: S.levelHours(R), lampHours: S.lampHours(R) }; },
  runs: () => runs.map(slim), record: () => { try { return localStorage.getItem(REC) || ''; } catch (e) { return ''; } }, say: () => baseSay.join(' '),
  where: (name, k = 0) => { const r = canvas.getBoundingClientRect(); const T = { amara: [AM.root, 1.7], forecaster: [F.root, 2.5], family: [FAM[k] && FAM[k].root, 1.55], panL: [PANS[0], 30], panR: [PANS[1], 30], nell: [city.people.nell && city.people.nell.root, 1.2] }; const o = T[name];
    if (!o || !o[0]) return null; o[0].getWorldPosition(tmpV); const up = new THREE.Vector3(0, o[1], 0); if (name.startsWith('pan')) { o[0].localToWorld(up); tmpV.copy(up); } else { const q = new THREE.Vector3(); o[0].getWorldScale(q); tmpV.y += o[1] * q.y; } tmpV.project(cam); return [r.left + (tmpV.x + 1) / 2 * r.width, r.top + (1 - tmpV.y) / 2 * r.height]; },
  world: (p) => { const r = canvas.getBoundingClientRect(); tmpV.set(...p).project(cam); return [r.left + (tmpV.x + 1) / 2 * r.width, r.top + (1 - tmpV.y) / 2 * r.height]; } };

// ---- the worked example, the aim and the forecast pages (backlog plan sections 7.2 and 9.4; shared instruction pages, concepts/instruct/) ----------
// The words change only when the child presses "Next", or does what the words asked; the evening never starts by itself.
const IO = { say: (ps) => setBase(ps), tray: (els) => setTray(els), button: btn };
const tryOn = (els) => { if (els.some((e) => e.matches('.tapb'))) KNOB.dataset.instructTry = ''; else delete KNOB.dataset.instructTry; for (const e of [...Object.values(RINGS), ...Object.values(PLATES)]) { if (els.includes(e)) e.dataset.instructTry = ''; else delete e.dataset.instructTry; } };
const EX = { dropped: false, dropping: false, levelSaid: false };
function sunDown() { if (EX.dropped || EX.dropping) return; EX.dropping = true; snd.tick();
  // (page 4) the light of the scene sinks a little and Made falls from 8 to 4 over two seconds
  tw(2, (k) => { exDrop = 4 * k; city.setHour(17 + 1.6 * k); lastSetHour = 17 + 1.6 * k; }).then(() => { exDrop = 4; EX.dropping = false; EX.dropped = true;
    if (step === 'example' && exPage === 4) { setBase([W.p4done]); watchLevel(); } }); }
let exPage = 0;
function watchLevel() { const t = setInterval(() => { if (step !== 'example' || exPage !== 4) { clearInterval(t); return; }
  if (S.isLevel(sidesNow().diff)) { clearInterval(t); EX.levelSaid = true; setBase([W.p4level]); } }, 150); }
function fillDone() { if (step === 'example' && exPage === 3 && R.tap === 'fill' && baseSay[0] !== W.p3done) setBase([W.p3done]); }
async function workedExample() { step = 'example';
  const leaves = () => point(LEAVES), unpoint = () => point(null);
  const list = [
    { say: [W.p1], show: () => { exPage = 1; tryOn([]); } },
    { say: [W.p2], show: () => { exPage = 2; tryOn([RINGS.lamps]); }, hide: () => tryOn([]),
      tryIt: { ready: () => R.things.lamps, showMe: () => ghost([{ at: RINGS.lamps, press: true, then: () => { if (!R.things.lamps) thingClick('lamps'); } }]) } },
    { say: [W.p3], show: () => { exPage = 3; tryOn([PLATES.fill]); if (R.tap === 'fill') setBase([W.p3done]); }, hide: () => tryOn([]),
      tryIt: { ready: () => { fillDone(); return R.tap === 'fill'; }, showMe: () => ghost([{ at: PLATES.fill, press: true, then: () => { if (R.tap !== 'fill') tapClick('fill'); } }]) } },
    { say: [W.p4], show: () => { exPage = 4; tryOn([...Object.values(RINGS), ...Object.values(PLATES)]); if (EX.dropped) { setBase([EX.levelSaid || S.isLevel(sidesNow().diff) ? W.p4level : W.p4done]); watchLevel(); } else sunDown(); }, hide: () => tryOn([]),
      tryIt: { ready: () => EX.dropped && S.isLevel(sidesNow().diff), showMe: () => ghost([{ at: PLATES.pour, press: true, then: () => { if (R.tap !== 'pour') tapClick('pour'); } }]) } },
    { say: [W.p5], show: () => { exPage = 5; leaves(); }, hide: unpoint },
  ];
  // a run has at most five pages: the aim (page 6) is its own run, with the button that starts the evening
  const r = await pages(list, { ...IO, seen: 'powercity.balance.example', last: 'Next' });
  if (r === 'cancelled') return;
  exPage = 6; await pages([{ say: [W.p6] }], { ...IO, last: W.startB });
  exDrop = 0; startRun('first', false); }
async function forecastPages() { resBand(false); resetRun('first', true); step = 'pages';
  const r = await pages([
    { say: [W.p7] },
    { say: [W.p8], show: () => point(CARDS[S.EVENINGS.first.notSure]), hide: () => point(null) },
    { say: [W.p9] },
  ], { ...IO, seen: 'powercity.balance.forecast', last: W.startB });
  if (r === 'skipped') await pages([{ say: [W.p9] }], { ...IO, last: W.startB });
  if (r === 'cancelled') return; startRun('first', true); }
async function paradePage() { resBand(false); resetRun('parade', true); step = 'pages';
  const r = await pages([{ say: [W.paradeP] }], { ...IO, last: W.startB }); if (r === 'cancelled') return; startRun('parade', true); }

// ---- start ----------------------------------------------------------------------------------------------------------------------------------------
setScene(s); start(); resetRun('first', false); step = 'example'; NOWM.classList.add('on');
glass(DISCOVERIES);   // Florence's discovery glass, once at the start (BACKLOG-PLAN section 2.1)
ui({ say: [], tray: [] });
if (!QS.has('fc')) workedExample();
// for checking only (backlog plan section 7.4): ?fc=19.5 starts the evening with the forecast and runs it on to 19:30; &hold keeps the clock still
// there; &ev=parade chooses the parade evening. It plays the evening's own sums, as the clock would.
if (QS.has('fc')) { startRun(QS.get('ev') || 'first', true); const to = clamp((+QS.get('fc') - S.FIRST_HOUR) * S.HOUR_S, 0, RUN_S - 0.01);
  while (R.t < to) { S.step(R, 0.05); const i = Math.min(S.HOURS - 1, Math.floor(R.t / S.HOUR_S)); if (i !== lastHour) { lastHour = i; hourChanged(i); } } dClock.textContent = clockText(); }
