// Battery Boss, step 3 of Power City (levels/3-battery-boss/BRIEF.md), built on the shared city (../../city/) and the level kit.
// Inside the Jar Hall at 15:00 the child hangs three big jobs under the eight windows of tomorrow. The pale tide tubes show the Forecaster's
// guessed day at once; "Run the day" plays the real day, in which the evening is colder, and the bright real levels rise beside the pale ones.
// Every number comes from sums.js; every word on the screen is a placeholder from the brief (the few the brief only gives as examples, and
// the choices made where it is silent, are listed in QUESTIONS.md).
import { $, ui, btn, says, setPlace, esc, setTray } from '../../../level-kit/shell.js';
import { THREE, newScene, setScene, start, hitBox, QS, cam, view, canvas, tw, wait, renderer } from '../../../level-kit/stage.js';
import { pages, point, ghost } from '../../../instruct/instruct.js';
import { glass, found } from '../../../discovery/discovery.js';
import { DISCOVERIES, cleanLess } from '../../city/discoveries.js';
import { speakable } from '../../../explorer/speak.js';   // reading aloud, started by the child (Part 2)
import { beep, chime, jingle } from '../../../level-kit/sound.js';
import { heldBreath, bright } from '../../city/tune.js';   // the engagement round (docs/redesign/engagement/BUILD-PLAN.md, 2.19, MU-b and MU-c)
import { buildCity, CAMERAS, COLOURS, PLACES } from '../../city/city.js';
import { person } from '../../city/people.js';
import { U } from '../../city/mats.js';
import * as S from './sums.js';

const PART = '3-battery-boss', LEVEL = 3, NEXT = QS.get('next'), FRAMED = window.parent !== window;
setPlace({ number: 6, town: 'Power City,', level: 'Battery Boss', label: '' });

// ---- the record powercity.v1 -----------------------------------------------------------------------------------------------------------------
const REC = 'powercity.v1';
const readRec = () => { try { const r = JSON.parse(localStorage.getItem(REC) || '{}'); return r && typeof r === 'object' && !Array.isArray(r) ? r : {}; } catch (e) { return {}; } };
const writeRec = (fn) => { try { const r = readRec(); fn(r); localStorage.setItem(REC, JSON.stringify(r)); } catch (e) { /* the level still plays */ } };
const R0 = readRec(), CNAME = typeof R0.colour === 'string' ? R0.colour : 'mint';
const COL = COLOURS[CNAME] || (/^#[0-9a-f]{6}$/i.test(CNAME) ? CNAME : COLOURS.mint);
const FIT = R0.demand && R0.demand.fit === 'loose' ? 'loose' : 'close';
document.documentElement.style.setProperty('--child', COL);

// ---- the words of the brief ---------------------------------------------------------------------------------------------------------------
const W = {
  s1a: 'This is the Jar Hall. These ten jars are the city\'s battery. They fill when the sun and wind give more than the city uses, and they empty when the city needs more.',
  // backlog plan section 6 (WORDS-BACKLOG.md W8 to W21): the practice "Try the jars first", the plan's pages and the one sentence of the run
  s1b: 'You decide when the three big jobs happen. Move one now: drag a plate to another hook, or click the plate and then a hook.',   // W15
  p1: 'This is the Jar Hall. The ten jars are the city’s battery. Try them first. This practice does not count.',   // W8
  p2: 'In the middle of the day, the sun and wind give more than the city uses. Click the window “12:00 to 15:00”.',   // W9
  p2done: 'The jars filled up and saved the light. They are full now, so the rest spilled away and was wasted.',   // W10
  p3: 'In the evening, the city uses more than the sun and wind give. Click the window “18:00 to 21:00”.',   // W11
  p3done: 'The jars gave the saved light back to the city.',   // W12
  p4: 'What happens if the evening goes on and the jars run out? Click the evening window once more to see.',   // W13
  // W14: form A when this device has not played the opening (it carries the one "fossil fuel" sentence), form B when it has
  p4aA: 'The jars are empty and the city needs more light, so the Old Engine starts. It burns oil, which is a fossil fuel.',
  p4aB: 'The jars are empty and the city needs more light, so the Old Engine starts. It burns oil to make light.',
  p4b: 'Burning oil puts pollution into the air. A good plan keeps the Old Engine off.',
  p5done: 'The pale tubes are the Forecaster’s guess of how full the jars will be at the end of each part of the day. They changed because you moved the job.',   // W16
  aim: 'A good day wastes no light and does not need the Old Engine. Hang the three jobs, then press “Run the day”.',   // W17
  running: 'The real day is running. Watch the jars.',   // W20
  putBack: 'Put the jobs back',   // W21
  missDrop: 'The plate did not reach a hook, so it went back to where it was. That is fine. You can try again, or try another plan.',
  missHook: 'No plate was chosen yet, so nothing moved. Click a plate first, and then click the hook where you want it.',
  jobNow: { trams: 'The trams are charging.', glasshouses: 'The glasshouses are lit.', water: 'The water tower is filling.' },
  jarsN: (n) => `${n} ${n === 1 ? 'jar' : 'jars'}`,
  runPart: (i, d, wasted, engine, evening) => {
    if (engine > 0) return evening ? `The cold evening is using more than the best guess. The jars run out before it ends, so the Old Engine has to make ${W.jarsN(engine)}.` : `The city is using more than the jars hold. They run out, so the Old Engine has to make ${W.jarsN(engine)}.`;
    if (wasted > 0) return `The sun and wind are giving more than the jars can hold, so ${W.jarsN(wasted)} of light ${wasted === 1 ? 'is' : 'are'} wasted.`;
    if (d > 0) return 'The sun and wind are giving more than the city uses, so the jars are filling.';
    if (d < 0) return evening ? 'The cold evening is using more than the best guess, so the jars are emptying fast.' : 'The city is using more than the sun and wind give, so the jars are emptying.';
    return 'The sun and wind give just what the city uses, so the jars stay the same.'; },
  fillName: 'Sun and wind fill', emptyName: 'The city empties', notSure: 'not sure',
  jobs: { trams: 'Charge the trams', glasshouses: 'Light the glasshouses', water: 'Pump the water tower' },
  // the part names in "At the end of ... the jars would hold 7." (the brief gives the afternoon as its example; QUESTIONS.md)
  partName: ['the first part of the night', 'the second part of the night', 'the early morning', 'the morning', 'the middle of the day', 'the afternoon', 'the evening', 'the late night'],
  tubeRead: (i, n) => `At ${(i + 1) * 3}:00 the jars would hold ${n}.`,
  sparkRead: (n) => `Here the jars would be full, and ${n} ${n === 1 ? 'jar' : 'jars'} of sunlight would be wasted.`,
  puffRead: (n) => `Here the jars would be empty, and the Old Engine would have to make ${n} ${n === 1 ? 'jar' : 'jars'}.`,
  eveningRead: 'The Forecaster is not sure about the evening. It may be colder, and the city may empty up to 10 jars.',
  runB: 'Run the day',
  noWaste: 'No light was wasted.', waste: (n) => `${n} ${n === 1 ? 'jar of light was' : 'jars of light were'} wasted.`,
  noEngine: 'The Old Engine was not needed.', engine: (n) => `The Old Engine made ${n} ${n === 1 ? 'jar' : 'jars'}, and pollution with it.`,
  short: (n) => `The evening was colder than the Forecaster's best guess. It was still inside its 'not sure' band. Your plan worked on the guessed day and was ${n} ${n === 1 ? 'jar' : 'jars'} short on the real day.`,
  shortBoth: 'The evening was colder than the Forecaster\'s best guess. It was still inside its \'not sure\' band.',
  covered: 'The evening was colder than the best guess, and your jars were full enough to cover it.',
  changeB: 'Change the plan', keepB: 'Keep this plan',
  hint: 'The Forecaster is not sure about the evening. How could the jars be fuller before it comes?',
  kept: (h) => `The trams will charge at ${S.AT(h.trams)}, the glasshouses will be lit at ${S.AT(h.glasshouses)} and the water tower will fill at ${S.AT(h.water)}.`,
  mapB: 'Back to the city map',
};

// ---- the counts (BUILDER-RULES.md, "Proof by a real mouse") -----------------------------------------------------------------------------------
const T0 = performance.now(), C = { moveOn: 0, decisions: 0, longestWait: 0, firstAction: null }; let busyAt = 0;
const acted = () => { if (C.firstAction == null) C.firstAction = +((performance.now() - T0) / 1000).toFixed(1); };
const busy = (on) => { if (on) busyAt = performance.now(); else if (busyAt) { C.longestWait = Math.max(C.longestWait, +((performance.now() - busyAt) / 1000).toFixed(1)); busyAt = 0; } };
const decide = (what) => { C.decisions++; pc.log.push(what); };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

// ---- the scene: the shared city, from inside the Jar Hall -------------------------------------------------------------------------------------
const s = newScene(60);
const EYE = CAMERAS.jarHall.eye, JH = PLACES.jarHall, JAR_Z = JH.z2 - 1.9, GLASS_Z = JH.z2 - 0.1, DJ = JAR_Z - EYE[2];
const JAR_UP = (5.66 - EYE[1]) / DJ, JAR_DN = (EYE[1] - 0.06) / DJ;   // the top and the foot of the jars, as tangents from the eye
const city = buildCity(s, { hour: 15, colour: COL, jars: S.START, lit: 1, trams: 'still', walkers: true, people: ['amara'], centre: [30, -2], shadowHalf: 46 });
const snd = city.snd;
city.light('trams', 0.25, true); city.light('glasshouses', 0.12, true); city.setShafts(1);
// The camera stands where the director put it and looks straight south, as an architect's camera does, so that the jars stand upright; its
// picture is shifted so that the jars sit under the row of the eight windows, and it is scaled so that the jars always fit (QUESTIONS.md).
let LY = null;
s.camera = (c) => { const W2 = view.clientWidth, H = view.clientHeight; if (!LY || LY.W !== W2 || LY.H !== H) layout();
  const f = LY.f, cy = LY.cy, Hc = Math.max(cy, H - cy); c.position.set(...EYE); c.lookAt(EYE[0], EYE[1], EYE[2] + 10);
  c.fov = 2 * Math.atan(Hc / f) * 180 / Math.PI; c.aspect = W2 / (2 * Hc); c.setViewOffset(W2, 2 * Hc, 0, Hc - cy, W2, H); };
Object.assign(s, { eye: EYE, at: [EYE[0], EYE[1], EYE[2] + 10], fov: 55, still: true, bloom: 0.7, ao: 0.75 });
const toEye = (x, z) => Math.atan2(EYE[0] - x, EYE[2] - z);
const worldX = (sx, d) => EYE[0] - (sx - LY.W / 2) * d / LY.f;   // the x in the world that stands at the picture's x, at a depth d in front of the eye
const tmpV = new THREE.Vector3();
function screenToWorld(sx, sy, z) { tmpV.set(sx / view.clientWidth * 2 - 1, -(sy / view.clientHeight * 2 - 1), 0.5).unproject(cam).sub(cam.position).normalize(); const k = (z - cam.position.z) / tmpV.z; return cam.position.clone().addScaledVector(tmpV, k); }

// ---- the people: Amara at the right, the Forecaster at the left, two hall keepers in copper aprons ------------------------------------------
const AM = city.people.amara, F = city.forecaster;
F.eyeOn(0.55);
const KEEPERS = [{ k: 0.98, skin: '#d9a679', hair: '#2a1d14', style: 'short', shirt: '#e9dcc4', apron: '#b8683a', legs: '#3a3446', shoes: '#3a2418', cap: '#7a3a1c' },
  { k: 0.95, skin: '#f2cba4', hair: '#9a3e26', style: 'bun', shirt: '#dfe7ef', apron: '#c47a44', legs: '#2c3a55', shoes: '#3a2418' }].map((o) => person(s.g, o));
function placePeople() {
  // Amara stands 175 pixels in from the right edge, so that the edge no longer cuts her. (Repair, 7 Dec 2026: an earlier edit had joined the line that
  // places her to the end of this comment, so she was never placed at all and stood wherever the shared city first put her; that, and not the
  // distance, was why she "vanished".)
  const dA = 3.4, xA = worldX(LY.W - 175, dA);
  AM.at(xA, 0.06, EYE[2] + dA).face(toEye(xA, EYE[2] + dA) - 0.3).pose('hold'); AM.look([EYE[0], EYE[1] + 0.3, EYE[2]]);
  const dF = 5.6, xF = worldX(LY.narrow ? 84 : 112, dF); F.root.position.set(xF, 0.06, EYE[2] + dF); F.root.rotation.y = toEye(xF, EYE[2] + dF) + 0.2;
  KEEPERS.forEach((p, i) => { const d = 6.5 + i * 0.5, z = EYE[2] + d, a = worldX(LY.W * (i ? 0.6 : 0.27), d), b = worldX(LY.W * (i ? 0.73 : 0.4), d);
    if (!p.placed) { p.at(i ? b : a, 0.06, z); p.placed = true; } p.walk(i ? [[b, z], [a, z]] : [[a, z], [b, z]], 0.35, true); });
}

// ---- small lights of the hall: sparks from the tops of full jars, dust in the shafts of sun, and beads climbing the water tower ---------------
const soft = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 2, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.45, 'rgba(255,255,255,.5)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
const sprite = (col, add = true) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: soft, color: col, transparent: true, opacity: 0, depthWrite: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending })); s.g.add(sp); return sp; };
const jarX = (k) => JH.x1 + 0.7 + (k + 0.5) * (JH.w - 1.4) / 10;
const SPARKS = Array.from({ length: 160 }, () => ({ sp: sprite('#ffffff'), life: 0, v: new THREE.Vector3() }));
let sparkN = 0;
function emitSpark() { const p = SPARKS[sparkN++ % SPARKS.length], k = Math.floor(Math.random() * 10); p.sp.position.set(jarX(k) + (Math.random() - 0.5) * 0.6, 5.7, JAR_Z + (Math.random() - 0.5) * 0.6);
  p.v.set((Math.random() - 0.5) * 1.6, 1.6 + Math.random() * 1.6, -0.3 - Math.random() * 0.8); p.life = 1; p.sp.material.color.copy(U.uChild.value).multiplyScalar(2.2); }
function playSparks(dt) { for (const p of SPARKS) { if (p.life <= 0) { if (p.sp.material.opacity) p.sp.material.opacity = 0; continue; } p.life -= dt * 0.9; p.v.y -= dt * 3.2; p.sp.position.addScaledVector(p.v, dt);
  p.sp.material.opacity = Math.max(0, p.life); p.sp.scale.setScalar(0.12 + 0.16 * p.life); } }
const DUST = Array.from({ length: 110 }, (_, i) => { const sp = sprite('#ffe9c8'); const r = (n) => Math.abs(Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1;
  sp.userData = { home: new THREE.Vector3(22.5 + r(1) * 15, 0.8 + r(2) * 9, JH.z1 + 2 + r(3) * 9.5), off: new THREE.Vector3(), ph: r(4) * 6, sz: 0.07 + r(5) * 0.08 }; return sp; });
let pointerW = null, pointerT = 0;
function playDust(t, dt, k) { for (const sp of DUST) { const u = sp.userData; const o = u.off; o.multiplyScalar(Math.pow(0.35, dt));
  if (pointerW && t - pointerT < 1.5) { const dx = u.home.x + o.x - pointerW.x, dy = u.home.y + o.y - pointerW.y, d = Math.hypot(dx, dy); if (d < 1.8) { const f = (1.8 - d) * dt * 2.2; o.x += (dx / (d + 0.01)) * f - dy * f * 0.8; o.y += (dy / (d + 0.01)) * f + dx * f * 0.8; } }
  sp.position.set(u.home.x + o.x + Math.sin(t * 0.21 + u.ph) * 0.35, u.home.y + o.y + Math.sin(t * 0.17 + u.ph * 2) * 0.3, u.home.z + Math.cos(t * 0.13 + u.ph) * 0.3);
  sp.scale.setScalar(u.sz * (0.85 + 0.15 * Math.sin(t * 2 + u.ph))); sp.material.opacity = k * (0.35 + 0.25 * Math.sin(t * 0.7 + u.ph)); } }
// long shafts of afternoon sun from the tall glass wall across the dusty air of the hall, stronger than the city's own (which stay too),
// each a pair of crossed glowing slabs, so that they read from the low camera; they fade with the sun as the day passes
const BEAM_MAT = new THREE.ShaderMaterial({ uniforms: { uK: { value: 1 }, uT: U.uTime }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  vertexShader: 'varying vec2 vU; void main() { vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: 'uniform float uK; uniform float uT; varying vec2 vU; void main() { float a = smoothstep(0.0, 0.5, vU.x) * smoothstep(1.0, 0.5, vU.x); a *= smoothstep(0.0, 0.18, vU.y) * smoothstep(1.0, 0.55, vU.y); a *= 0.075 * uK * (0.85 + 0.15 * sin(uT * 0.5 + vU.y * 4.0)); gl_FragColor = vec4(vec3(1.0, 0.82, 0.55) * a, a); }' });
const BEAMS = new THREE.Group(); s.g.add(BEAMS);
for (let k = 0; k < 7; k++) { const x0 = JH.x1 + 2.2 + k * 2.4, from = new THREE.Vector3(x0, 8.6 + (k % 3) * 1.1, GLASS_Z - 0.2), dir = new THREE.Vector3(0.55, -0.42, -1).normalize(), len = 13.5, to = from.clone().addScaledVector(dir, len);
  for (const r of [0, Math.PI / 2]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.9 + (k % 2) * 0.5, len), BEAM_MAT); m.position.copy(from).lerp(to, 0.5); m.lookAt(to); m.rotateX(Math.PI / 2); m.rotateY(r + k * 0.2); BEAMS.add(m); } }
const TOWER = [PLACES.waterTower.x, PLACES.waterTower.z];
const CLIMB = Array.from({ length: 26 }, (_, i) => { const sp = sprite('#ffffff'); sp.userData = { ph: i / 26 }; return sp; });
let climbK = 0, climbWant = 0;
function playClimb(t, dt) { climbK += (climbWant - climbK) * Math.min(1, dt * 3); for (const sp of CLIMB) { const ph = (t * 0.45 + sp.userData.ph) % 1; sp.position.set(TOWER[0] - 2.4 + Math.sin(ph * 9) * 0.15, 0.5 + ph * 17.5, TOWER[1] - 2.4);
  sp.material.color.copy(U.uChild.value).multiplyScalar(2.4); sp.material.opacity = climbK * (0.55 + 0.45 * Math.sin(ph * Math.PI)); sp.scale.setScalar(0.9); } }

// ---- the row of the eight windows of the day, the cards, hooks and tubes under them, and the three plates ------------------------------------
const OV = document.createElement('div'); OV.id = 'ov'; view.append(OV);
const el = (cls, html = '', tag = 'div') => { const e = document.createElement(tag); e.className = cls; if (html) e.innerHTML = html; OV.append(e); return e; };
const SKIES = [['#0f1640', '#2a3a7a'], ['#3e4590', '#f6a9bf'], ['#7fb8ea', '#ffe2c4'], ['#3f93e0', '#b4dcf7'], ['#5a9fe0', '#ffd6a0'], ['#4a3f8f', '#ff965a'], ['#1c2558', '#57488a'], ['#0b1130', '#1d2752']];
function skySvg(i) { const [a, b] = SKIES[i], id = `sk${i}`; let s2 = `<svg viewBox="0 0 120 30" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>
  <radialGradient id="${id}h"><stop offset="0" stop-color="#fff6e0" stop-opacity=".9"/><stop offset="1" stop-color="#fff6e0" stop-opacity="0"/></radialGradient></defs><rect width="120" height="30" fill="url(#${id})"/>`;
  const star = (x, y) => `<circle cx="${x}" cy="${y}" r=".9" fill="#fff"/>`, sun = (x, y, r = 5) => `<circle cx="${x}" cy="${y}" r="${r * 2.4}" fill="url(#${id}h)"/><circle cx="${x}" cy="${y}" r="${r}" fill="#fff3d6"/>`;
  const moon = (x, y) => `<path d="M${x} ${y - 5}a5 5 0 1 0 4 8a4 4 0 0 1-4-8z" fill="#eef0ff"/>`;
  if (i === 0 || i === 6 || i === 7) s2 += [[10, 6], [24, 12], [40, 5], [58, 9], [76, 4], [94, 10], [110, 6], [86, 15]].slice(0, i === 6 ? 4 : 8).map(([x, y]) => star(x, y)).join('');
  if (i === 0) s2 += '<g stroke="#bcd2ff" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".9"><path d="M14 18q14-5 28 0t28 0"/><path d="M40 23q14-5 28 0t28 0"/></g>';
  if (i === 1) s2 += sun(62, 25, 5); if (i === 2) s2 += sun(26, 15, 4.5); if (i === 3) s2 += sun(60, 8, 4.5); if (i === 4) s2 += sun(92, 11, 4.5); if (i === 5) s2 += sun(96, 25, 5.5);
  if (i === 6 || i === 7) s2 += moon(i === 6 ? 28 : 96, 11);
  const lit = i === 0 || i >= 5 || i === 1;
  s2 += `<path d="M0 30V24h8v-4h7v6h6v-9h8v9h7v-5h9v5h6v-8h7v8h8v-3h9v3h7v-6h8v6h7v-4h9v4h8v6z" fill="${i === 3 || i === 2 || i === 4 ? '#5a4b52' : '#1b1730'}"/>`;
  if (lit) s2 += [[18, 21], [24, 23], [50, 24], [70, 22], [92, 25], [104, 25]].map(([x, y]) => `<rect x="${x}" y="${y}" width="2" height="2" fill="#ffb469"/>`).join('');
  return s2 + '</svg>'; }
const ICON_FILL = (c) => `<svg viewBox="0 0 22 22"><circle cx="9" cy="9" r="4.6" fill="#fff3d6" stroke="#1f2a44" stroke-width="1.6"/><g stroke="#1f2a44" stroke-width="1.6" stroke-linecap="round"><path d="M9 1.6v2M9 14.4v2M1.6 9h2M14.4 9h2M3.8 3.8l1.4 1.4M12.8 12.8l1.2 1.2M3.8 14.2l1.4-1.4"/></g><path d="M8 18.5q5-2.6 12-.6M11 15q4-2 9.6-.4" fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/></svg>`;
const ICON_EMPTY = '<svg viewBox="0 0 22 22"><path d="M3 11 11 4l8 7v8H3z" fill="#ffb469" stroke="#1f2a44" stroke-width="1.6" stroke-linejoin="round"/><rect x="6.5" y="12" width="3.5" height="3.5" fill="#fff6d8" stroke="#1f2a44" stroke-width="1.2"/><rect x="12" y="12" width="3.5" height="7" fill="#7a4a2a" stroke="#1f2a44" stroke-width="1.2"/></svg>';
const SPARK_SVG = '<svg viewBox="0 0 14 14"><path d="M7 0l1.6 5.4L14 7l-5.4 1.6L7 14l-1.6-5.4L0 7l5.4-1.6z" fill="currentColor"/></svg>';
const PUFF_SVG = '<svg viewBox="0 0 14 14"><path d="M3.5 11a3 3 0 0 1 .3-6 3.6 3.6 0 0 1 6.7-.2A3 3 0 0 1 10.5 11z" fill="currentColor"/></svg>';

// the names of the two stacks, once, in the middle of the top line
const LEGEND = document.createElement('div'); LEGEND.className = 'legend'; LEGEND.innerHTML = `<span>${ICON_FILL(COL)}${esc(W.fillName)}</span><span>${ICON_EMPTY}${esc(W.emptyName)}</span>`;
document.querySelector('.top').insertBefore(LEGEND, $('label'));

const BEAM = el('beam');
const COLS = [];
for (let i = 0; i < 8; i++) {
  const panel = el('panel', `${skySvg(i)}<b>${esc(S.HOURS(i))}</b>`); panel.dataset.i = i;
  const chainA = el('chain'), chainB = el('chain');
  const pip = (n, cls, lo = 99) => `<span class="pips ${cls}">${Array.from({ length: 10 }, (_, k) => `<i class="${k < n ? 'on' : ''}"></i>`).join('')}</span>`;
  const card = el('card2', `<span class="stk">${pip(S.FILL[i], 'f')}<span class="n">${ICON_FILL(COL)}${S.FILL[i]}</span></span><span class="stk se">${pip(S.EMPTY[i], 'e')}<span class="n">${ICON_EMPTY}${S.EMPTY[i]}</span></span>`); card.dataset.i = i;
  if (i === S.NOT_SURE) { card.classList.add('sway'); const [lo, hi] = S.BAND[FIT]; const band = document.createElement('i'); band.className = 'softband'; band.style.bottom = `${(lo - 1) * 4 - 3}px`; band.style.height = `${(hi - lo + 1) * 4 + 5}px`; card.querySelector('.se').prepend(band); }
  const hook = el('hook', '', 'button'); hook.dataset.i = i; hook.setAttribute('aria-label', `The hook for ${S.HOURS(i)}`);
  const tube = el('tube', '<i class="pf"></i><i class="rf"></i><i class="ticks"></i><i class="shine"></i>'); tube.dataset.i = i; tube.style.position = 'absolute';
  const spk = el('sprk'), puf = el('puf'); spk.dataset.i = i; puf.dataset.i = i;
  COLS.push({ panel, chainA, chainB, card, hook, tube, pf: tube.querySelector('.pf'), rf: tube.querySelector('.rf'), spk, puf });
}
const NS = el('ns'); NS.textContent = W.notSure; NS.addEventListener('click', () => { if (clickRead(W.eveningRead)) looked(NS); });
const PLATE_SVG = {
  trams: '<svg viewBox="0 0 60 60"><path d="M22 9l8-5 8 5" fill="none" stroke="#1f2a44" stroke-width="2"/><rect x="15" y="9" width="30" height="27" rx="6" fill="#3a7fc2" stroke="#1f2a44" stroke-width="2.2"/><rect x="19" y="13" width="22" height="10" rx="2" fill="#d8f2ff" stroke="#1f2a44" stroke-width="1.6"/><circle cx="21" cy="30" r="2.2" fill="#fff3d6" stroke="#1f2a44" stroke-width="1.2"/><circle cx="39" cy="30" r="2.2" fill="#fff3d6" stroke="#1f2a44" stroke-width="1.2"/><rect x="26" y="27" width="8" height="3" fill="#1f2a44"/>',
  glasshouses: '<svg viewBox="0 0 60 60"><path d="M11 36V20l19-12 19 12v16z" fill="#ffc8e2" stroke="#1f2a44" stroke-width="2.2" stroke-linejoin="round"/><path d="M30 8v28M20 14v22M40 14v22M11 27h38" stroke="#1f2a44" stroke-width="1.4"/><path d="M15 34q3-5 6 0M37 34q3-5 6 0" fill="#4f8a3a" stroke="#1f2a44" stroke-width="1"/>',
  water: '<svg viewBox="0 0 60 60"><rect x="18" y="6" width="24" height="16" rx="3" fill="#6fa8c8" stroke="#1f2a44" stroke-width="2.2"/><path d="M18 11h24" stroke="#1f2a44" stroke-width="1.2"/><path d="M21 22l-3 15M39 22l3 15M24 22l1 15M36 22l-1 15M20 30h20" stroke="#1f2a44" stroke-width="2" fill="none"/><path d="M30 26q-3 4 0 6q3-2 0-6z" fill="#d8f2ff" stroke="#1f2a44" stroke-width="1"/>',
};
const jarRow = (n) => { let out = ''; const w = 6.4, gap = 2, x0 = 30 - (n * w + (n - 1) * gap) / 2; for (let k = 0; k < n; k++) out += `<rect x="${(x0 + k * (w + gap)).toFixed(1)}" y="41" width="${w}" height="11" rx="2" fill="${COL}" stroke="#1f2a44" stroke-width="1.5"/><rect x="${(x0 + k * (w + gap) - 0.6).toFixed(1)}" y="39.5" width="${w + 1.2}" height="2.4" rx="1" fill="#a8592c" stroke="#1f2a44" stroke-width=".8"/>`; return out; };
const PLATES = {}, NAMES = {};
for (const j of S.JOBS) { const b = el('job', `${PLATE_SVG[j]}${jarRow(S.SIZE[j])}</svg>`, 'button'); b.dataset.job = j; b.setAttribute('aria-label', W.jobs[j]); PLATES[j] = b;
  const n = el('jname'); n.textContent = W.jobs[j]; NAMES[j] = n; }

// ---- the layout of everything over the picture, worked out from the size of the picture ------------------------------------------------------
function layout() {
  const W2 = view.clientWidth, H = view.clientHeight; if (!W2 || !H) return; const narrow = W2 < 1100;
  const Cw = W2 / 8, top = H < 470 ? 64 : 70, panelH = 56, strip = 22, cardH = 50, tubeW = 26, tubeH = 120, plateD = narrow ? 58 : 62, hookD = narrow ? 56 : 58;
  const cols = [];
  for (let i = 0; i < 8; i++) { const x0 = i * Cw, tubeX = x0 + Cw - 8 - tubeW, leftX = x0 + 6, leftW = tubeX - 6 - leftX, cardY = top + panelH + strip;
    cols.push({ x0, panel: { x: x0 + 4, y: top, w: Cw - 8, h: panelH }, card: { x: leftX, y: cardY, w: leftW, h: cardH }, tube: { x: tubeX, y: cardY, w: tubeW, h: tubeH },
      hook: { cx: leftX + leftW / 2, cy: cardY + cardH + 8 + plateD / 2 }, nameY: cardY + cardH + 8 + plateD + 4, spkY: top + panelH + 1, pufY: cardY + tubeH + 3 }); }
  const jarTop = cols[0].hook.cy + plateD / 2 - 18, jarBot = H - 8;
  let f = (jarBot - jarTop) / (JAR_UP + JAR_DN); f = Math.min(f, 0.93 * W2 / (2 * (JH.w / 2 - 0.7 + 0.1) / DJ));
  LY = { W: W2, H, Cw, cols, f, cy: jarTop + f * JAR_UP, plateD, hookD, top, narrow };
  BEAM.style.cssText = `transform: translate(0px, ${top - 5}px); width: ${W2}px;`;
  cols.forEach((c, i) => { const K = COLS[i]; const pos = (e, x, y, w, h) => { e.style.left = `${x}px`; e.style.top = `${y}px`; if (w != null) e.style.width = `${w}px`; if (h != null) e.style.height = `${h}px`; };
    pos(K.panel, c.panel.x, c.panel.y, c.panel.w, c.panel.h); pos(K.card, c.card.x, c.card.y, c.card.w, c.card.h); pos(K.tube, c.tube.x, c.tube.y, c.tube.w, c.tube.h);
    pos(K.chainA, c.card.x + c.card.w / 2 - 1.5, top + panelH, null, strip); pos(K.chainB, c.tube.x + c.tube.w / 2 - 1.5, top + panelH, null, strip);
    pos(K.hook, c.hook.cx - hookD / 2, c.hook.cy - hookD / 2, hookD, hookD);
    K.spk.style.left = 'auto'; pos(K.spk, c.tube.x + c.tube.w + 2, c.spkY); K.spk.style.transform = 'translateX(-100%)';
    pos(K.puf, c.tube.x + c.tube.w + 4, c.pufY); K.puf.style.transform = 'translateX(-100%)'; K.puf.style.flexDirection = 'column'; K.puf.style.alignItems = 'flex-end';
    if (i === S.NOT_SURE) { pos(NS, c.card.x + c.card.w / 2, c.spkY); NS.style.marginLeft = '-32px'; } });
  for (const j of S.JOBS) placePlate(j, true);
  placePeople();
}
function placePlate(j, now = false) { const c = LY.cols[H[j]], d = LY.plateD, b = PLATES[j], n = NAMES[j];
  b.classList.toggle('glide', !now); b.style.left = `${c.hook.cx - d / 2}px`; b.style.top = `${c.hook.cy - d / 2}px`; b.style.width = b.style.height = `${d}px`; b.style.transform = '';
  n.style.left = `${c.hook.cx}px`; n.style.top = `${c.nameY}px`; n.style.transform = 'translateX(-50%)'; n.style.maxWidth = `${Math.max(86, LY.cols[0].card.w + 8)}px`; }

// ---- the plan on the hooks, and the pale guessed day it gives ---------------------------------------------------------------------------------
const H = { ...S.START_HOOKS }; let G = S.guessDay(H), shownReal = null;
function drawGuess(first = false) {
  const before = G.level.slice(); G = S.guessDay(H); const changed = [];
  COLS.forEach((K, i) => { K.pf.style.height = `${G.level[i] * 10}%`; if (G.level[i] !== before[i]) changed.push(i); });
  drawBadges();
  if (!first && changed.length) { changed.forEach((i, n) => setTimeout(() => { beep(392 * Math.pow(2, G.level[i] / 10), 0.16, 'sine', 0.05); COLS[i].tube.classList.remove('ring'); void COLS[i].tube.offsetWidth; COLS[i].tube.classList.add('ring'); }, n * 85));
    let most = changed[0]; for (const i of changed) if (Math.abs(G.level[i] - before[i]) > Math.abs(G.level[most] - before[most])) most = i; keeperLooks(most); }
}
let lastReal = null;   // the real day of the last run, whose marks stay pale until the next run (backlog plan 6.4 point 4)
function drawBadges() {
  COLS.forEach((K, i) => { const real = shownReal && shownReal.upTo >= i ? shownReal.R : null, last = !real && lastReal ? lastReal : null;
    let sp = ''; if (G.wasted[i]) sp += `<i class="g" title="">${SPARK_SVG}${G.wasted[i]}</i>`; if (real && real.wasted[i]) sp += `<i class="r">${SPARK_SVG}${real.wasted[i]}</i>`; if (last && last.wasted[i]) sp += `<i class="r last">${SPARK_SVG}${last.wasted[i]}</i>`; if (K.spk.dataset.v !== sp) { K.spk.innerHTML = sp; K.spk.dataset.v = sp; }
    let pu = ''; if (G.engine[i]) pu += `<i class="g">${PUFF_SVG}${G.engine[i]}</i>`; if (real && real.engine[i]) pu += `<i class="r">${PUFF_SVG}${real.engine[i]}</i>`; if (last && last.engine[i]) pu += `<i class="r last">${PUFF_SVG}${last.engine[i]}</i>`; if (K.puf.dataset.v !== pu) { K.puf.innerHTML = pu; K.puf.dataset.v = pu; } });
}
function keeperLooks(i) { const c = LY.cols[i]; const p = screenToWorld(c.tube.x + c.tube.w / 2, c.tube.y + c.tube.h / 2, GLASS_Z); const kp = KEEPERS[c.tube.x < LY.W / 2 ? 1 : 0];
  kp.look([p.x, p.y, p.z]); clearTimeout(kp.lookT); kp.lookT = setTimeout(() => kp.look(null), 2600); }

// ---- Florence's words: the step's own words, and a reading while the pointer rests on a tube, a spark, a puff or the evening card -------------
// (backlog plan 6.4 point 1) a reading opened by a click stays until another is opened or a plate is moved; under the pointer it is a toy, as before
let baseSay = [W.aim], readT = 0, stuckText = null, runWords = [];
const readsOn = () => step === 'hang' || step === 'result' || step === 'choose';
const setBase = (ps) => { baseSay = [].concat(ps); stuckText = null; clearTimeout(readT); says(baseSay); };
const read = (text) => { if (!readsOn()) return; clearTimeout(readT); says([text]); };
const unread = () => { if (!readsOn()) return; clearTimeout(readT); readT = setTimeout(() => says(stuckText ? [stuckText] : baseSay), 1400); };
const clickRead = (text) => { if (!readsOn() || !text) return false; stuckText = text; clearTimeout(readT); says([text]); return true; };
const unstick = () => { if (stuckText) { stuckText = null; says(baseSay); } };
COLS.forEach((K, i) => {
  K.tube.addEventListener('pointerenter', () => read(W.tubeRead(i, G.level[i]))); K.tube.addEventListener('pointerleave', unread);
  K.spk.addEventListener('pointerenter', () => { if (G.wasted[i]) read(W.sparkRead(G.wasted[i])); }); K.spk.addEventListener('pointerleave', unread);
  K.puf.addEventListener('pointerenter', () => { if (G.engine[i]) read(W.puffRead(G.engine[i])); }); K.puf.addEventListener('pointerleave', unread);
  if (i === S.NOT_SURE) { for (const e of [K.card, NS]) { e.addEventListener('pointerenter', () => read(W.eveningRead)); e.addEventListener('pointerleave', unread); } }
  // the toys of the row: a panel brightens and chimes, a card ruffles, a tube rings at the pitch of its level, a spark or a puff pops
  K.panel.addEventListener('click', () => { if (PR.on) { prClick(i); return; } nudge(K.panel, 'flash', 520); beep(523 * Math.pow(2, i / 12), 0.2, 'sine', 0.05); clickRead(runWords[i]); });
  K.card.addEventListener('click', () => { nudge(K.card, 'ruffle', 470); snd.rustle(); if (i === S.NOT_SURE && clickRead(W.eveningRead)) looked(K.card); });
  K.tube.addEventListener('click', () => { nudge(K.tube, 'ring', 460); snd.chime((shownReal && shownReal.upTo >= i ? shownReal.R.level[i] : G.level[i]) / 10); clickRead(W.tubeRead(i, G.level[i])); });
  K.spk.addEventListener('click', () => { nudge(K.spk, 'lift', 300); snd.sparkle(); if (G.wasted[i] && clickRead(W.sparkRead(G.wasted[i]))) looked(K.spk); });
  K.puf.addEventListener('click', () => { nudge(K.puf, 'lift', 300); snd.puff(); if (G.engine[i] && clickRead(W.puffRead(G.engine[i]))) looked(K.puf); });
});
const nudge = (e, cls, ms) => { e.classList.remove(cls); void e.offsetWidth; e.classList.add(cls); setTimeout(() => e.classList.remove(cls), ms); };

// ---- moving the plates: drag a plate to an empty hook, or click a plate and then a hook ------------------------------------------------------
let step = 'hang', hangOn = true, picked = null, dragging = null;
const emptyHooks = (except) => { const used = new Set(S.JOBS.filter((j) => j !== except).map((j) => H[j])); return [0, 1, 2, 3, 4, 5, 6, 7].filter((i) => !used.has(i)); };
function drawHooks() { const free = new Set(emptyHooks(dragging || picked)), aim = picked || dragging;
  COLS.forEach((K, i) => { K.hook.classList.toggle('off', !hangOn); K.hook.classList.toggle('target', hangOn && !!aim && free.has(i) && H[aim] !== i); K.hook.disabled = !hangOn; });
  for (const j of S.JOBS) { PLATES[j].classList.toggle('off', !hangOn); PLATES[j].classList.toggle('sel', picked === j); PLATES[j].classList.toggle('nod', hangOn && C.decisions === 0 && !picked && !dragging); } }
// the kit's beep is the recorded note, played at the pitch asked for: it is the "note" of a plate hung (BRIEF.md, "Sounds")
function moveTo(j, i, how) { if (baseSay[0] === W.missDrop || baseSay[0] === W.missHook) setBase([W.s1b]); if (H[j] === i) { placePlate(j); return; } const from = H[j]; H[j] = i; picked = null; if (baseSay[0] === W.missDrop || baseSay[0] === W.missHook) setBase([W.s1b]); decide(`${j} from ${S.AT(from)} to ${S.AT(i)} (${how})`); acted();
  placePlate(j); snd.tick(); setTimeout(() => beep(660, 0.12, 'triangle', 0.07), 60); drawGuess(); drawHooks(); nudge(NAMES[j], 'lift', 300); unstick();
  if (PR.page5 && !PR.moved) { PR.moved = true; says([W.p5done]); } }
for (const j of S.JOBS) {
  const b = PLATES[j];
  b.addEventListener('pointerdown', (e) => { if (!hangOn) { if (step !== 'run') { nudge(b, 'lift', 300); snd.click(); } return; } e.preventDefault(); acted(); b.setPointerCapture(e.pointerId);
    const x0 = e.clientX, y0 = e.clientY, r = b.getBoundingClientRect(), vr = view.getBoundingClientRect(), gx = x0 - r.left, gy = y0 - r.top; let moved = false;
    const mv = (ev) => { if (!moved && Math.hypot(ev.clientX - x0, ev.clientY - y0) > 7) { moved = true; dragging = j; picked = null; b.classList.remove('glide'); b.classList.add('drag'); drawHooks(); snd.click(); }
      if (!moved) return; b.style.left = `${ev.clientX - vr.left - gx}px`; b.style.top = `${ev.clientY - vr.top - gy}px`; const n = nearHook(ev.clientX - vr.left, ev.clientY - vr.top, j); COLS.forEach((K, i) => K.hook.classList.toggle('near', i === n)); };
    const up = (ev) => { b.removeEventListener('pointermove', mv); b.removeEventListener('pointerup', up); b.removeEventListener('pointercancel', up); COLS.forEach((K) => K.hook.classList.remove('near'));
      if (!moved) { picked = picked === j ? null : j; snd.click(); beep(picked ? 620 : 420, 0.08); drawHooks(); return; }
      b.classList.remove('drag'); dragging = null; const n = ev.type === 'pointerup' && hangOn ? nearHook(ev.clientX - vr.left, ev.clientY - vr.top, j) : -1;
      if (n >= 0) moveTo(j, n, 'drag'); else { placePlate(j); if (hangOn) { setBase([W.missDrop]); beep(300, 0.1); } drawHooks(); } };
    b.addEventListener('pointermove', mv); b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up); });
}
// the nearest empty hook within 60 pixels of the pointer, or -1
function nearHook(x, y, j) { let best = -1, bd = 60; for (const i of emptyHooks(j)) { const c = LY.cols[i].hook, d = Math.hypot(c.cx - x, c.cy - y); if (d < bd) { bd = d; best = i; } } return best; }
COLS.forEach((K, i) => K.hook.addEventListener('click', () => { if (!hangOn) return; acted();
  if (!picked) { setBase([W.missHook]); beep(300, 0.1); nudge(K.hook, 'lift', 300); return; } if (!emptyHooks(picked).includes(i)) return; moveTo(picked, i, 'click'); }));

// ---- the band ---------------------------------------------------------------------------------------------------------------------------------
const CLOCK = document.createElement('div'); CLOCK.className = 'clockbox'; CLOCK.innerHTML = '<b>0:00</b>'; const dClock = CLOCK.querySelector('b');
const tries = [];
function thumbSvg(t) { const w = 100, h = 46, dx = w / 8; let out = `<svg class="thumb" viewBox="0 0 ${w} ${h}" role="img" aria-label="An earlier try">`;
  t.guess.forEach((g, i) => { const x = i * dx + 2, r = t.real[i], hh = h - 8; out += `<rect x="${x}" y="2" width="${dx - 4}" height="${hh}" rx="3" fill="#20384a" stroke="#1f2a44" stroke-width="1"/>`;
    out += `<rect x="${x + 1}" y="${2 + hh * (1 - g / 10)}" width="${(dx - 6) / 2}" height="${hh * g / 10}" fill="#f4f1e8"/><rect x="${x + 1 + (dx - 6) / 2}" y="${2 + hh * (1 - r / 10)}" width="${(dx - 6) / 2}" height="${hh * r / 10}" fill="${COL}"/>`;
    if (t.engine[i]) out += `<circle cx="${x + (dx - 4) / 2}" cy="${h - 3}" r="2.6" fill="#6e6253"/>`; if (t.wasted[i]) out += `<circle cx="${x + (dx - 4) / 2}" cy="3" r="2.4" fill="${COL}" stroke="#1f2a44" stroke-width=".6"/>`; });
  return out + '</svg>'; }
function thumbsEl() { const d = document.createElement('div'); d.className = 'thumbs'; d.innerHTML = tries.slice(-2).map(thumbSvg).join(''); d.querySelectorAll('.thumb').forEach((t) => t.addEventListener('click', () => { nudge(t, 'lift', 300); snd.click(); })); return d; }
let runBtn = null;
// (backlog plan 6.4 point 5) a small yellow button puts the three jobs back on their starting hooks; it is never the next press
function putBack() { if (step !== 'hang') return; acted(); snd.click(); let moved = false; for (const j of S.JOBS) if (H[j] !== S.START_HOOKS[j]) { H[j] = S.START_HOOKS[j]; moved = true; placePlate(j); }
  picked = null; if (moved) { decide('put the jobs back'); drawGuess(); } drawHooks(); unstick(); }
function hangStep(sayWords) { step = 'hang'; hangOn = true; picked = null; drawHooks(); runBtn = btn(W.runB, 'sun big', runDay);
  const back = btn(W.putBack, 'putback', putBack); back.dataset.press = 'quiet';
  setBase(sayWords); ui({ say: baseSay, tray: tries.length ? [thumbsEl(), back, runBtn] : [back, runBtn] }); }

// ---- the real day ------------------------------------------------------------------------------------------------------------------------------
let hour = 15, runHour = null, engineWant = 0, engineK = 0, sparking = false, lastSparkSnd = 0, shaftK = 1;
function jobsAt(i) { return S.JOBS.filter((j) => H[j] === i); }
function showJob(j, on) { PLATES[j].classList.toggle('active', on);
  if (j === 'trams') { city.light('trams', on ? 1 : 0.25); if (on) for (const t of city.trams) t.ring(); }
  if (j === 'glasshouses') city.light('glasshouses', on ? 1 : 0.12);
  if (j === 'water') { city.flow('water', on ? 8 : 0); climbWant = on ? 1 : 0; } }
function clearReal() { shownReal = null; COLS.forEach((K) => { K.rf.style.transition = 'none'; K.rf.style.height = '0%'; K.panel.classList.remove('now'); }); drawBadges(); }
async function runDay() {
  if (step !== 'hang') return; step = 'run'; C.moveOn++; acted(); busy(true); hangOn = false; picked = null; drawHooks(); lastReal = null; clearReal(); runWords = [];
  const R = S.realDay(H), per = tries.length ? 0.7 : 1.4; snd.tick();
  baseSay = [W.running]; stuckText = null; ui({ say: baseSay, tray: [CLOCK] }); await heldBreath();
  hour = 0; city.setJars(S.START); let prev = S.START; snd.jarTone(prev / 10); shownReal = { R, upTo: -1 };
  for (let i = 0; i < S.PARTS; i++) {
    COLS.forEach((K, k) => K.panel.classList.toggle('now', k === i)); const js = jobsAt(i); for (const j of js) showJob(j, true);
    let job = 0; for (const j of js) job += S.SIZE[j]; const delta = S.FILL[i] - S.REAL_EMPTY[i] - job; let coughed = false;
    { const ev = S.REAL_EMPTY[i] > S.EMPTY[i]; runWords[i] = js.map((j) => W.jobNow[j]).concat(W.runPart(i, delta, R.wasted[i], R.engine[i], ev)).join(' '); }
    city.flow('jars', delta < 0 ? Math.min(10, -delta * 1.4) : 0); city.flow('ridge', S.FILL[i] > 3 ? S.FILL[i] : 2); snd.tinkle(Math.abs(delta) * 0.8);
    COLS[i].rf.style.transition = 'none';
    await tw(per, (k) => { runHour = 3 * i + 3 * k; const raw = prev + delta * k, v = clamp(raw, 0, 10); city.setJars(v); COLS[i].rf.style.height = `${v * 10}%`; snd.jarTone(v / 10);
      sparking = raw > 10.05; if (raw < -0.05) { engineWant = 1; if (!coughed) { coughed = true; snd.cough(); snd.engine(true); city.flow('engine', 6, 'engine'); picShow(true); } } });
    for (const j of js) showJob(j, false); sparking = false;
    if (!coughed) { engineWant = 0; city.flow('engine', 0); snd.engine(false); picShow(false); }
    prev = R.level[i]; city.setJars(prev); COLS[i].rf.style.height = `${prev * 10}%`; shownReal.upTo = i; drawBadges();
    if (R.wasted[i]) snd.sparkle(); if (R.engine[i]) snd.puff(); beep(392 * Math.pow(2, prev / 10), 0.12, 'triangle', 0.045);
  }
  COLS.forEach((K) => K.panel.classList.remove('now')); engineWant = 0; city.flow('engine', 0); city.flow('jars', 0); snd.engine(false); picShow(false); snd.tinkle(0); snd.jarTone(null); runHour = null; hour = 23.99;
  const t = { jobs: { ...H }, guess: S.guessDay(H).level, real: R.level, wasted: R.wasted, engine: R.engine, totalWasted: R.totalWasted, totalEngine: R.totalEngine, end: R.end };
  tries.push(t); writeRec((r) => { r.battery = { ...(r.battery || {}), tries: tries.map(slim) }; });
  await wait(0.45); busy(false); resultStep(R);
}
const slim = (t) => ({ jobs: t.jobs, wasted: t.totalWasted, engine: t.totalEngine, end: t.end, guess: t.guess, real: t.real });
function glideHour(to, sec) { const from = hour; return tw(sec, (k) => { hour = from + (to - from) * k * k * (3 - 2 * k); }); }

// ---- the result, and keep or change ------------------------------------------------------------------------------------------------------------
const MARKS = { g: '✓', f: '–', p: '✕' }, MNAME = { g: 'good', f: 'some', p: 'a lot' };
let lastR = null, hintGiven = false;
function florenceAfter(R) { const G2 = S.guessDay(H); if (R.totalEngine === 0) return W.covered; return G2.totalEngine === 0 ? W.short(R.totalEngine) : W.shortBoth; }
function resultStep(R) { step = 'result'; lastR = R;
  const rows = [R.totalWasted === 0 ? { text: W.noWaste, mark: 'g' } : { text: W.waste(R.totalWasted), mark: R.totalWasted <= 2 ? 'f' : 'p' },
    R.totalEngine === 0 ? { text: W.noEngine, mark: 'g' } : { text: W.engine(R.totalEngine), mark: R.totalEngine === 1 ? 'f' : 'p' }];
  const paper = document.createElement('div'); paper.className = 'paper';
  paper.innerHTML = rows.map((r, i) => `<div class="res" style="--i:${i}"><span>${esc(r.text)}</span><i class="mark ${r.mark}" aria-label="${MNAME[r.mark]}">${MARKS[r.mark]}</i></div>`).join('');
  resBand(true); setBase([florenceAfter(R)]); ui({ say: baseSay, tray: [paper] }); speakable(paper); chime(); if (rows.every((r) => r.mark === 'g')) bright();   // (MU-c) the best plan only
  Promise.all([delay(1700), animsDone(paper)]).then(() => { if (step !== 'result') return; step = 'choose'; paper.classList.add('done');
    found(DISCOVERIES, 'battery.run', { at: paper });
    // battery.clean: no jars from the Old Engine, or fewer than an earlier try (the reason's form B, from the copy of the ledger cleanLess)
    const before = tries.slice(0, -1).map((t) => t.totalEngine), jarsAt = pc.where('jar', 4);
    if (R.totalEngine === 0) found(DISCOVERIES, 'battery.clean', { at: jarsAt }); else if (before.length && R.totalEngine < Math.max(...before)) found(cleanLess, 'battery.clean', { at: jarsAt });
    const col = document.createElement('div'); col.className = 'col';
    col.append(btn(W.changeB, 'sun', changePlan), btn(W.keepB, 'sun', keepPlan)); ui({ say: baseSay, tray: [paper, col] }); }); }
// proud test round 1 (timing on a slow machine): the buttons come when the result rows have finished arriving AND at least the usual time has
// passed, not after a fixed wait alone. Endless animations are not waited for; 8 seconds is only a safety limit.
function animsDone(el, cap = 8) { return Promise.race([Promise.all(el.getAnimations({ subtree: true }).filter((a) => !a.effect || a.effect.getTiming().iterations !== Infinity).map((a) => a.finished.catch(() => {}))), new Promise((r) => setTimeout(r, cap * 1000))]); }
function delay(ms) { return new Promise((r) => setTimeout(r, ms)); }
const resBand = (on) => document.querySelector('.band').classList.toggle('res', on);
async function changePlan() { if (step !== 'choose') return; step = 'between'; decide('change the plan'); acted(); beep(520, 0.08); resBand(false);
  const short = lastR && lastR.totalEngine > 0, words = short && !hintGiven ? [W.hint] : [W.s1b]; if (short && !hintGiven) hintGiven = true;
  lastReal = shownReal ? shownReal.R : lastR; setBase(words); ui({ say: baseSay, tray: [thumbsEl()] }); clearReal(); city.setJars(S.START);
  await Promise.all([glideHour(15, 1.0), wait(0.5)]); hangStep(words); }
function keepPlan() { if (step !== 'choose') return; step = 'end'; decide('keep this plan'); acted(); jingle(); resBand(false);
  const R = lastR; writeRec((r) => { r.battery = { jobs: { ...H }, wasted: R.totalWasted, engine: R.totalEngine, end: R.end, tries: tries.map(slim) }; const d = Array.isArray(r.done) ? r.done : []; if (!d.includes(LEVEL)) d.push(LEVEL); r.done = d; });
  try { if (FRAMED) window.parent.postMessage({ powerCity: 'end', part: PART, level: LEVEL }, '*'); } catch (e) { /* played by itself */ }
  setBase([W.kept(H)]); ui({ say: baseSay, tray: [] }); city.setJars(R.end); glideHour(15, 1.6);
  setTimeout(() => { ui({ say: baseSay, tray: [btn(NEXT || W.mapB, 'sun', () => { C.moveOn++; acted(); try { if (FRAMED) window.parent.postMessage({ powerCity: 'next', part: PART, level: LEVEL }, '*'); else location.reload(); } catch (e) { location.reload(); } })] }); }, 700); }

// ---- the practice "Try the jars first" and the plan's pages (backlog plan section 6.2), in the shared instruction pattern -------------------------------
// The practice shows only the windows of the day (the class "practice" on the layer hides the numbers, tubes, hooks, plates and marks); the great
// jars hold 6. Three runs of pages: the practice (pages 1 to 4), the Old Engine (4a and 4b, with its round picture), and the plan (5 and 6). Page 7
// is the hanging step's own standing sentence, with "Run the day". A returning child's "Skip the instructions" goes straight to page 7.
const OPENED = Array.isArray(R0.done) && R0.done.includes(0);   // this device has played the opening, so W14 form B (WORDS-BACKLOG.md, "to check" 1)
const PR = { on: false, want: -1, did: [false, false, false, false], busy: false, page5: false, moved: false };
const IO = { say: says, tray: (els) => setTray(els), button: btn };
let prJars = 6;
function jarsTo(to, sec) { const from = prJars; prJars = to; return tw(sec, (k) => { const v = from + (to - from) * k * k * (3 - 2 * k); city.setJars(v); snd.jarTone(v / 10); }).then(() => snd.jarTone(null)); }
function practiceBoard(on) { OV.classList.toggle('practice', on); document.body.classList.toggle('bb-practice', on);
  COLS.forEach((K) => { K.spk.classList.remove('pshow'); K.puf.classList.remove('pshow'); K.spk.innerHTML = ''; K.puf.innerHTML = ''; K.spk.dataset.v = ''; K.puf.dataset.v = ''; }); }
function tryOn(i) { PR.want = i; COLS.forEach((K, k) => { K.panel.classList.toggle('ptry', k === i); if (k === i) K.panel.dataset.instructTry = ''; else delete K.panel.dataset.instructTry; }); }
function tryOff() { PR.want = -1; COLS.forEach((K) => { K.panel.classList.remove('ptry'); delete K.panel.dataset.instructTry; delete K.panel.dataset.press; K.panel.classList.remove('pc-next'); }); }   // (the shared watcher leaves its last mark on a thing that stops matching)
// the three things the child does in the practice: each is the same change whether the child clicks or "Show me" plays it
async function prAct(n) {
  if (PR.busy || PR.did[n]) return; PR.busy = true; tryOff(); snd.click(); acted();
  if (n === 1) { glideHour(13.5, 1.0); city.flow('ridge', 8); snd.tinkle(4); await jarsTo(10, 2); city.flow('ridge', 2); snd.tinkle(0);
    sparking = true; await wait(1.3); sparking = false; snd.sparkle(); COLS[4].spk.innerHTML = `<i class="r">${SPARK_SVG}2</i>`; COLS[4].spk.classList.add('pshow'); says([W.p2done]); }
  if (n === 2) { glideHour(19.5, 1.0); city.flow('jars', 8); snd.tinkle(4); await jarsTo(4, 2); city.flow('jars', 0); snd.tinkle(0); says([W.p3done]); }
  if (n === 3) { city.flow('jars', 8); await jarsTo(0, 1.6); city.flow('jars', 0);
    engineWant = 1; snd.cough(); snd.engine(true); city.flow('engine', 6, 'engine'); picShow(true);
    COLS[6].puf.innerHTML = `<i class="r">${PUFF_SVG}2</i>`; COLS[6].puf.classList.add('pshow'); snd.puff(); }
  PR.did[n] = true; PR.busy = false; }
function prClick(i) { if (PR.want === i) { const n = PR.want === 4 ? 1 : PR.did[2] ? 3 : 2; prAct(n); } else { nudge(COLS[i].panel, 'flash', 520); beep(300, 0.1); } }
const until = (fn) => new Promise((r) => { const t = setInterval(() => { if (fn()) { clearInterval(t); r(); } }, 100); });
const demo = (i, n) => ghost([{ at: COLS[i].panel, press: true, then: () => prAct(n) }]).then(() => until(() => PR.did[n]));
function engineOff() { engineWant = 0; city.flow('engine', 0); snd.engine(false); picShow(false); }
// back to the full board: jars at 2, the jobs on their starting hooks, 15:00
function fullBoard() { PR.on = false; tryOff(); engineOff(); city.flow('jars', 0); city.flow('ridge', 2); sparking = false; practiceBoard(false);
  for (const j of S.JOBS) H[j] = S.START_HOOKS[j]; prJars = S.START; city.setJars(S.START); glideHour(15, 1.0); for (const j of S.JOBS) placePlate(j, true); drawGuess(true); }
async function practice() {
  step = 'practice'; hangOn = false; drawHooks(); PR.on = true; practiceBoard(true); city.setJars(6); prJars = 6; ui({ say: [], tray: [] });
  const a = await pages([
    { say: [W.p1] },
    { say: [W.p2], show: () => { if (PR.did[1]) says([W.p2done]); else tryOn(4); }, hide: tryOff, tryIt: { ready: () => PR.did[1], showMe: () => demo(4, 1) } },
    { say: [W.p3], show: () => { if (PR.did[2]) says([W.p3done]); else tryOn(6); }, hide: tryOff, tryIt: { ready: () => PR.did[2], showMe: () => demo(6, 2) } },
    { say: [W.p4], show: () => { if (!PR.did[3]) tryOn(6); }, hide: tryOff, tryIt: { ready: () => PR.did[3], showMe: () => demo(6, 3) } },
  ], { ...IO, seen: 'powercity.battery.practice', last: 'Next' });
  if (a !== 'skipped') {
    if (!PR.did[3]) await prAct(3);   // (the run can only end after page 4 was done or shown)
    await pages([{ say: [OPENED ? W.p4aB : W.p4aA], show: () => picShow(true) }, { say: [W.p4b], show: () => picShow(true) }], { ...IO, seen: 'powercity.battery.engine', last: 'Next' });
  }
  fullBoard(); hangOn = true; step = 'hang'; drawHooks();
  if (a !== 'skipped') {
    const plateTry = (on) => { for (const j of S.JOBS) { if (on) PLATES[j].dataset.instructTry = ''; else delete PLATES[j].dataset.instructTry; } COLS.forEach((K) => { if (on) K.hook.dataset.instructTry = ''; else delete K.hook.dataset.instructTry; }); };
    baseSay = [W.s1b];
    await pages([
      { say: [W.s1b], show: () => { PR.page5 = true; plateTry(true); if (PR.moved) says([W.p5done]); }, hide: () => { PR.page5 = false; plateTry(false); },
        tryIt: { ready: () => PR.moved, showMe: () => ghost([{ at: PLATES.water, press: true, then: () => { if (!PR.moved) { picked = 'water'; drawHooks(); } } }, { at: COLS[3].hook, press: true, then: () => { if (!PR.moved && H.water !== 3) moveTo('water', 3, 'show me'); } }]).then(() => until(() => PR.moved)) } },
      { say: [W.eveningRead], show: () => point(COLS[S.NOT_SURE].card, { pad: 6 }), hide: () => point(null) },
    ], { ...IO, seen: 'powercity.battery.plan', last: 'Next' });
  }
  hangStep([W.aim]);
}

// ---- the round picture of the Old Engine (backlog plan 6.2 page 4 and 6.4 point 3), drawn by the same renderer as Blackout Challenge's pictures --------
const EPIC = el('epic', '<canvas width="240" height="240"></canvas>'); const EPCV = EPIC.querySelector('canvas'); EPIC.hidden = true;
EPIC.addEventListener('click', () => { nudge(EPIC, 'lift', 300); snd.puff(); });
const EH = PLACES.engineHouse, eCam = new THREE.PerspectiveCamera(34, 1, 0.5, 600); let picOn = false;
eCam.position.set(EH.x - 13, 25, EH.z + 23); eCam.lookAt(EH.x - 2.5, 13.5, EH.z - 2);
function picShow(on) { if (on === picOn) return; picOn = on; EPIC.hidden = !on; if (on) nudge(EPIC, 'pop', 400); }
const vp4 = new THREE.Vector4(), sc4 = new THREE.Vector4();
function shoot(scene, camera, cv) { const r = renderer, pr = r.getPixelRatio(), w = Math.min(view.clientWidth, Math.round(cv.width / pr)), h = w;
  r.getViewport(vp4); r.getScissor(sc4); const scOn = r.getScissorTest(); r.setRenderTarget(null); r.setViewport(0, 0, w, h); r.setScissor(0, 0, w, h); r.setScissorTest(true);
  camera.aspect = 1; camera.updateProjectionMatrix(); r.render(scene, camera);
  const src = r.domElement; cv.getContext('2d').drawImage(src, 0, src.height - h * pr, w * pr, h * pr, 0, 0, cv.width, cv.height);
  r.setViewport(vp4); r.setScissor(sc4); r.setScissorTest(scOn); }
// the discovery ledger's calls are added here (backlog plan section 2)
// battery.look (BACKLOG-PLAN section 2.2): the first click on a spill mark, a puff mark or the evening's "not sure" card while hanging the jobs
function looked(at) { found(DISCOVERIES, 'battery.look', { at }); }

// ---- toys: everything the child sees answers the pointer (DIRECTION.md section 10) --------------------------------------------------------------
for (const p of KEEPERS) hitBox(s, p.root, 0, 0, 0, 0.9, 2.1, 0.9, () => true, () => { p.poke([EYE[0], EYE[1], EYE[2]]); snd.hello(); });
const ray = new THREE.Raycaster(), v2 = new THREE.Vector2(); let lastHover = 0;
canvas.addEventListener('pointermove', (e) => { const now = performance.now(); if (now - lastHover < 50) return; lastHover = now; const r = canvas.getBoundingClientRect(); v2.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(v2, cam);
  const k = (JH.z1 + 7 - ray.ray.origin.z) / ray.ray.direction.z; pointerW = ray.ray.origin.clone().addScaledVector(ray.ray.direction, k); pointerT = now / 1000;
  for (const p of KEEPERS) { const box = p.root.children.length && ray.intersectObject(p.root, true).length; if (box && !p.looking) { p.looking = true; p.look([EYE[0], EYE[1], EYE[2]]); setTimeout(() => { p.looking = false; p.look(null); }, 1800); } } });
LEGEND.addEventListener('click', () => { nudge(LEGEND, 'wig', 420); snd.tick(); }); LEGEND.addEventListener('pointerenter', () => nudge(LEGEND, 'wig', 420));
$('flo').addEventListener('click', () => { nudge($('flo'), 'hop', 520); snd.hello(); }); $('flo').addEventListener('pointerenter', () => nudge($('flo'), 'lean', 420));
$('say').addEventListener('click', () => { nudge($('say'), 'lift', 300); snd.click(); });
CLOCK.addEventListener('click', () => { nudge(CLOCK, 'shake', 420); snd.tick(); }); CLOCK.addEventListener('pointerenter', () => nudge(CLOCK, 'lift', 300));
BEAM.style.pointerEvents = 'none';

// ---- every picture -----------------------------------------------------------------------------------------------------------------------------
let frames = 0, lastSet = -1;
s.tick = (t, dt) => {
  const h = runHour != null ? runHour : hour;
  if (Math.abs(h - lastSet) > 0.004) { city.setHour(Math.min(h, 23.99)); lastSet = h; const sk = sm(7.2, 8.6, h) * (1 - sm(17.0, 18.4, h)); if (Math.abs(sk - shaftK) > 0.01) { shaftK = sk; city.setShafts(sk); BEAM_MAT.uniforms.uK.value = sk; BEAMS.visible = sk > 0.01; }
    const mins = Math.min(1439, Math.floor(h * 60 + 1e-6)), txt = `${Math.floor(mins / 60)}:${String(mins % 60).padStart(2, '0')}`; if (dClock.textContent !== txt) dClock.textContent = txt; }
  engineK += (engineWant - engineK) * Math.min(1, dt * 2.5); city.setEngine(engineK);
  if (sparking) { for (let k = 0; k < 3; k++) emitSpark(); if (t - lastSparkSnd > 0.28) { lastSparkSnd = t; snd.sparkle(); } }
  city.tick(t, dt); for (const p of KEEPERS) p.tick(t, dt); playSparks(dt); playDust(t, dt, 0.25 + 0.75 * shaftK); playClimb(t, dt);
  if (picOn) shoot(s.scene, eCam, EPCV);
  if (++frames === 8) { $('fade').classList.add('gone'); pc.ready = true; }
};

// ---- for the play script: where things are, and what has happened (it never calls the level's functions) ---------------------------------------
const pc = window.pc = { ready: false, log: [], counts: C, get step() { return step; }, hooks: () => ({ ...H }), guess: () => G.level.slice(), real: () => (lastR ? lastR.level.slice() : null), get jars() { return city.jarCount; },
  record: () => { try { return localStorage.getItem(REC) || ''; } catch (e) { return ''; } }, tries: () => tries.length,
  where: (name, k = 0) => { const T = { amara: AM.root, forecaster: F.root, keeper: KEEPERS[k] && KEEPERS[k].root, jar: city.jars[k] && city.jars[k].root }; const o = T[name]; if (!o) return null; const r = canvas.getBoundingClientRect(); o.getWorldPosition(tmpV);
    tmpV.y += name === 'jar' ? 3.2 : name === 'forecaster' ? 2.4 : 1.55; tmpV.project(cam); return [r.left + (tmpV.x + 1) / 2 * r.width, r.top + (1 - tmpV.y) / 2 * r.height]; } };

// ---- start ---------------------------------------------------------------------------------------------------------------------------------------
setScene(s); start(); layout(); drawGuess(true);
glass(DISCOVERIES);   // Florence's discovery glass, once at the start (BACKLOG-PLAN section 2.1)
// for checking only: ?epic=x,y,z,ax,ay,az shows the round picture of the Old Engine, running, from that camera (offsets from the engine house)
if (QS.has('epic')) { const v = QS.get('epic').split(',').map(Number); if (v.length === 6) { eCam.position.set(EH.x + v[0], v[1], EH.z + v[2]); eCam.lookAt(EH.x + v[3], v[4], EH.z + v[5]); }
  engineWant = 1; city.flow('engine', 6, 'engine'); picShow(true); } else practice();
new ResizeObserver(() => layout()).observe(view);
