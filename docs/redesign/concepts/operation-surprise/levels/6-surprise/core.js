// The closing's core (BRIEF.md): the Sun Room at 18:10, at night, seen from the end of the long table at a child's eye height, close to the faces.
// The house, the people round the table, Turbo under it, the Nook lamp in the library seen through the open bookcase; the still pictures of the
// child's own afternoon for the Mission Debrief (drawn from the same house with a second renderer); the confetti; bubbles; sounds; the toys.
// level.js runs the steps.
import '../../../level-kit/shell.js';
import { says, setTray, btn } from '../../../level-kit/shell.js';
import { newScene, setScene, start, QS, SPEED, cam, view, THREE, renderer, canvas, wait, tw, ease, glide } from '../../../level-kit/stage.js';
import { buildHouse } from '../../house/house.js';
import { buildFolk, faceSVG } from '../../house/folk.js';
import { HOURS, PARTY, H, toWorld } from '../../house/layout.js';
import { makeHat } from '../../house/hat.js';
import { bubble, makeSaid, NOOK_FACE } from '../../house/said.js';
import { makeAlive } from '../../house/alive.js';
import { sound, ambience } from '../../house/house-sound.js';
import { P } from '../../house/parts.js';
import { load } from '../../house/record.js';

export { THREE, view, cam, QS, SPEED, says, setTray, btn, canvas, wait, tw, ease, glide, faceSVG, NOOK_FACE, H };
export const AT = QS.get('at') || '';
export const NEXT_WORDS = QS.get('next') || '';
const colourName = (() => { try { return QS.get('colour') || load().colour || 'teal'; } catch (e) { return 'teal'; } })();
export const COLOUR = PARTY[colourName] ? colourName : 'teal';
export const PARTY_HEX = PARTY[COLOUR];
export const W = (e, s, y = 0) => P(e, s, y);
export const el = (tag, cls, html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
export const esc = (t) => String(t ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const V3 = (e, s, y) => { const [x, , z] = toWorld(e, s); return new THREE.Vector3(x, y, z); };

// ---- the scene: the Sun Room dressed for the party, at night ------------------------------------------------------------------------------------
export const s = newScene(40);
export const house = buildHouse(s, { hour: HOURS.party, open: 'none', colour: COLOUR });
// The camera stands on the garden side of the long table, at a child's eye height, and looks north across the table and the cake at Dad, so that the
// faces behind the table are close and the open bookcase into the library, with its Nook lamp, is at the back (QUESTIONS.md, "The closing", item 1).
const EYE_Y = H.f0 + 1.45;
export const CAM = { eye: V3(26.55, 33.7, H.f0 + 1.75).toArray(), at: V3(26.2, 29.4, H.f0 + 1.55).toArray(), fov: 44 };
// the last moment: the camera turns, in 4 seconds, towards the Sun Room's garden door, which stands open on the blue night
// PROUD-PLAN round 2, item 2c (tuned inside the plan's limits: the eye moved 0.6 towards Teddy, fov 40): composed afresh, from beside the table, looking out through the open garden door at the ship's light (world `at`)
// ?doorfov= and ?dooreye=dE,dH,dS are for checking the plan's tuning only
export const CAM_DOOR = (() => { const d = (QS.get('dooreye') || '0,0,0').split(',').map(Number); return { eye: V3(29.6 + 0.56 + d[0], 31.2 - 0.22 + d[2], H.f0 + 1.45 + d[1]).toArray(), at: [13, 2.6, -9.3], fov: +QS.get('doorfov') || 40 }; })();
Object.assign(s, { eye: [...CAM.eye], at: [...CAM.at], fov: CAM.fov, still: true, minAspect: 1.7 });
export const folk = buildFolk(house.root, { colour: COLOUR });
// PROUD-PLAN item 1e: at the party Juno holds her clipboard lower, below her chin, so that her eyes and mouth can be seen
{ const jp = folk.juno.pose; folk.juno.pose = (name) => { jp(name); if (name === 'clip') { const a = folk.juno.arms[1]; a.rotation.x = -0.55; a.rotation.z = 0.35; } return folk.juno; }; }
export const hat = makeHat(view, { colour: COLOUR, n: 0 });
export const alive = makeAlive(house, folk, { sound });
export const said = makeSaid(view);
export const dev = house.devices;
if (house.van) house.van.visible = false;
s.viewH = view.clientHeight;
house.dress({ bunting: true, balloons: true, plates: true, lanterns: true, cake: 10, candles: true });
// PROUD-PLAN round 2, item 2a: one warm lamp near the camera for every step from the cheer onwards (off until then). ?lamp= is for checking only.
export const warmLamp = new THREE.PointLight('#ffb070', 0, 14, +QS.get('decay') || 1); warmLamp.castShadow = false; warmLamp.position.copy(V3(26.5, 33.2, H.f0 + 2.4)); s.scene.add(warmLamp);
export const WARM = +QS.get('lamp') || 2.2;
for (const th of Object.values(house.threads || {})) th.set(false);
// the bookcase stands open, so that the library and its Nook lamp can be seen at the back
try { if (house.slideBookcase) house.slideBookcase(1, 0); } catch (e) { /* the bookcase is a nicety */ }
const vis = (o3) => { let p = o3; while (p) { if (!p.visible) return false; p = p.parent; } return true; };

// ---- the people round the table, in paper hats (BRIEF.md, "Round the table") ------------------------------------------------------------------
export const eyeV = () => new THREE.Vector3(...s.eye);
export const faceCam = (f) => Math.atan2(cam.position.x - f.root.position.x, cam.position.z - f.root.position.z);
export function place(id, e, sv, o = {}) { const p = folk[id]; p.show().atPlan(e, sv, 0, o.dy || 0); p.face(o.face == null ? Math.atan2(s.eye[0] - p.root.position.x, s.eye[2] - p.root.position.z) : o.face);
  if (o.pose) p.pose(o.pose); if (o.expr) p.expr(o.expr); if (o.big) p.root.scale.setScalar(o.big); if (o.head) p.bigHead(o.head); p.hat(true); p.look(eyeV()); p.home = [e, sv, o.dy || 0]; return p; }
// where everybody stands: [id, east, south, options]. Everybody stands behind the table (its north side, south 29.3 to 29.9) facing the camera, with
// Dad in the middle behind the cake, Juno at his left and Teddy on a chair at his right; the cousins and Mr Okoro stand at the two ends of the table.
export const SEATS = [
  ['dad', 26.75, 29.5, { pose: 'stand', expr: 'laugh', big: 1.08 }],
  ['juno', 24.35, 29.85, { pose: 'clip', expr: 'grin', big: 1.04 }],
  ['teddy', 27.95, 29.95, { pose: 'up', expr: 'laugh', dy: 0.48 }],
  ['mum', 29.05, 29.35, { pose: 'stand', expr: 'smile' }],
  ['granny', 30.1, 29.7, { pose: 'stand', expr: 'smile' }],
  ['ravi', 23.2, 29.35, { pose: 'stand', expr: 'grin' }],
  ['mabel', 22.1, 29.7, { pose: 'stand', expr: 'smile' }],
  ['pia', 21.3, 31.3, { pose: 'up', expr: 'giggle' }],
  ['leo', 30.2, 31.3, { pose: 'stand', expr: 'grin' }],
  ['okoro', 20.4, 30.3, { pose: 'stand', expr: 'smile' }],
];
for (const [id, e, sv, o] of SEATS) place(id, e, sv, o);
export const chair = (() => { const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: '#efe6d6', roughness: 0.7 }), seat = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.06, 0.5), m);
  seat.position.y = 0.45; seat.castShadow = true; g.add(seat); for (const [x, z] of [[-0.21, -0.21], [0.21, -0.21], [-0.21, 0.21], [0.21, 0.21]]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.45, 0.05), m); l.position.set(x, 0.22, z); g.add(l); }
  const back = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.55, 0.05), m); back.position.set(0, 0.75, 0.23); g.add(back); g.position.copy(V3(27.95, 29.95, H.f0)); g.rotation.y = Math.PI; house.root.add(g); return g; })();
folk.turbo.show().atPlan(27.4, 32.5, 0, 0).face(Math.atan2(s.eye[0] - folk.turbo.root.position.x, s.eye[2] - folk.turbo.root.position.z) - 0.5).hat(true);
// the Nook lamp in the library, which looks in through the open bookcase
export const libLamp = (house.devices && house.lampOf && house.lampOf.library) || (house.lampOf || {}).library || (dev.lampOf || {}).library || null;
export const nookLamps = (dev && dev.nookLamps) || house.nookLamps || [];
export const libraryLamp = (() => { const all = [...nookLamps]; return all.find((L) => L.room === 'library') || libLamp; })();
house.lookAt = V3(26, 31, H.f0 + 1.5);
export const heightPx = (id) => { const p = folk[id]; if (!vis(p.root)) return 0; const a = scr(p.headTop(), 400), b = scr(p.feet(), 400); return a && b ? Math.round(Math.abs(a[1] - b[1])) : 0; };

// ---- projection ----------------------------------------------------------------------------------------------------------------------------
export function scr(p, margin = 0) { if (!p) return null; const v = p.clone().project(cam); if (v.z > 1 || v.z < -1) return null; const x = (v.x + 1) / 2 * view.clientWidth, y = (1 - v.y) / 2 * view.clientHeight;
  if (x < -margin || y < -margin || x > view.clientWidth + margin || y > view.clientHeight + margin) return null; return [x, y]; }
export const pageOf = (q) => { const r = view.getBoundingClientRect(); return [r.left + q[0], r.top + q[1]]; };
export const lampPoint = () => { const L = libraryLamp; if (!L) return null; const v = new THREE.Vector3(); L.root.getWorldPosition(v); return scr(v, 40); };

// ---- the far light on the horizon, beyond the river: a ship moving slowly along (step 6) ------------------------------------------------------
export const ship = (() => { const g = new THREE.Group(), m = new THREE.MeshBasicMaterial({ color: '#ffe8a8', toneMapped: false, fog: false });
  const dot = new THREE.Mesh(new THREE.SphereGeometry(0.5, 10, 8), m); g.add(dot); const halo = new THREE.Mesh(new THREE.SphereGeometry(1.4, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffcf70', transparent: true, opacity: 0.25, toneMapped: false, fog: false })); g.add(halo);
  const red = new THREE.Mesh(new THREE.SphereGeometry(0.3, 8, 6), new THREE.MeshBasicMaterial({ color: '#ff6a5a', toneMapped: false, fog: false })); red.position.set(1.6, 0.2, 0); g.add(red);
  g.position.copy(V3(84, 26.5, 7)); g.scale.setScalar(1.5); g.visible = false; s.scene.add(g); return g; })();

// ---- the still pictures of the child's own afternoon (the Mission Debrief's evidence) ---------------------------------------------------------
// A second renderer draws the same house from another camera into a picture, once, before the level's own scene begins to move.
const stillCanvas = document.createElement('canvas');
let R2 = null;
const r2 = () => { if (R2) return R2; R2 = new THREE.WebGLRenderer({ canvas: stillCanvas, antialias: true, preserveDrawingBuffer: true }); R2.outputColorSpace = THREE.SRGBColorSpace;
  R2.toneMapping = renderer.toneMapping; R2.toneMappingExposure = renderer.toneMappingExposure * 1.55; R2.shadowMap.enabled = true; R2.shadowMap.type = THREE.PCFSoftShadowMap; R2.setPixelRatio(1); return R2; };
export function still(eye, at, { fov = 34, w = 520, h = 300, q = 0.86 } = {}) { try { const R = r2(); R.setSize(w, h, false); const c = new THREE.PerspectiveCamera(fov, w / h, 0.1, 400); c.position.copy(eye); c.lookAt(at);
  R.render(s.scene, c); return stillCanvas.toDataURL('image/jpeg', q); } catch (e) { return ''; } }
export { V3 };

// ---- the confetti: Nook's clue cards torn into small pieces in the child's colour and pink, falling in front of the people for 5 seconds --------
export function confetti(sec = 5, from = null) { const c = el('canvas', 'os6-confetti'); view.append(c); const W2 = view.clientWidth, H2 = view.clientHeight; c.width = W2; c.height = H2; const x = c.getContext('2d');
  const cols = [PARTY_HEX, '#ff9cc6', '#ff6fae', '#fdf2e2', PARTY_HEX, '#f7b8d2'], bits = [];
  const [fx, fy] = from || [W2 * 0.5, H2 * 0.3];
  for (let i = 0; i < 260; i++) bits.push({ x: fx + (Math.random() - 0.5) * W2 * 0.5, y: fy + (Math.random() - 0.5) * 60, vx: (Math.random() - 0.5) * 320, vy: -120 - Math.random() * 260, r: Math.random() * 6, vr: (Math.random() - 0.5) * 8,
    w: 7 + Math.random() * 9, h: 4 + Math.random() * 6, c: cols[i % cols.length], sw: Math.random() * 6 });
  return tw(sec, (k) => { const t = k * sec; x.clearRect(0, 0, W2, H2); for (const b of bits) { const yy = b.y + b.vy * t + 160 * t * t, xx = b.x + b.vx * t * (1 - k * 0.5) + Math.sin(t * 3 + b.sw) * 18; if (yy > H2 + 20) continue;
      x.save(); x.translate(xx, yy); x.rotate(b.r + b.vr * t); x.scale(1, Math.abs(Math.cos(t * 4 + b.sw))); x.fillStyle = b.c; x.globalAlpha = k > 0.85 ? (1 - k) / 0.15 : 1; x.fillRect(-b.w / 2, -b.h / 2, b.w, b.h); x.restore(); }
    if (k >= 1) c.remove(); }); }

// ---- sound --------------------------------------------------------------------------------------------------------------------------------
export function snd(name, ...a) { try { if (sound[name]) sound[name](...a); } catch (e) { /* sound is a nicety */ } }
let AC = null; const ac = () => { try { return AC || (AC = new (window.AudioContext || window.webkitAudioContext)()); } catch (e) { return null; } };
export function tone(f, at = 0, d = 0.2, v = 0.06, type = 'sine', slide = 0) { const c = ac(); if (!c) return; const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + at;
  o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.linearRampToValueAtTime(f + slide, t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0008, t + d); o.connect(g).connect(c.destination); o.start(t); o.stop(t + d + 0.05); }
let tune = null;
export const SFX = {
  blow: () => { const c = ac(); if (!c) return; const n = c.createBufferSource(), b = c.createBuffer(1, c.sampleRate * 0.9, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.sin(i / d.length * Math.PI) * 0.5;
    n.buffer = b; const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 900; const g = c.createGain(); g.gain.value = 0.18; n.connect(f).connect(g).connect(c.destination); n.start(); },
  cheer: () => { snd('popper'); for (let i = 0; i < 14; i++) tone(480 + Math.random() * 520, 0.15 + i * 0.07, 0.2, 0.04, 'triangle', 120); },
  laugh: () => { for (let i = 0; i < 6; i++) tone(300 - i * 12, i * 0.12, 0.09, 0.06, 'triangle'); },
  paper: () => { const c = ac(); if (!c) return; const n = c.createBufferSource(), b = c.createBuffer(1, c.sampleRate * 0.35, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 2) * 0.6;
    n.buffer = b; const f = c.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 1800; const g = c.createGain(); g.gain.value = 0.12; n.connect(f).connect(g).connect(c.destination); n.start(); },
  click: () => { tone(2400, 0, 0.05, 0.06, 'square'); tone(1600, 0.05, 0.08, 0.04, 'triangle'); },
  bell: () => { tone(1568, 0, 1.4, 0.07, 'sine'); tone(2350, 0, 0.9, 0.03, 'sine'); tone(3136, 0.01, 0.5, 0.015, 'sine'); },
  nook: () => { tone(660, 0, 0.16, 0.05); tone(784, 0.14, 0.16, 0.05); tone(988, 0.28, 0.22, 0.05); },
  tear: () => { for (let i = 0; i < 10; i++) { const c = ac(); if (!c) return; const n = c.createBufferSource(), b = c.createBuffer(1, c.sampleRate * 0.12, c.sampleRate), d = b.getChannelData(0); for (let j = 0; j < d.length; j++) d[j] = (Math.random() * 2 - 1) * 0.5;
    n.buffer = b; const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 2500 + Math.random() * 1500; const g = c.createGain(); g.gain.value = 0.07; n.connect(f).connect(g).connect(c.destination); n.start(c.currentTime + i * 0.09); } },
  flutter: () => { for (let i = 0; i < 5; i++) tone(1200 - i * 90, i * 0.06, 0.06, 0.02, 'triangle'); },
  horn: () => { tone(98, 0, 1.3, 0.09, 'sawtooth'); tone(147, 0, 1.3, 0.05, 'sine'); tone(98, 1.7, 1.6, 0.09, 'sawtooth'); tone(147, 1.7, 1.6, 0.05, 'sine'); },
  // the party music: from the old record player (with a crackle) or from Nook's lamp (clean), according to the kept run of Surprise Countdown
  music(on, from = 'player') { if (tune) { clearInterval(tune); tune = null; } if (!on) return; const n = [392, 392, 440, 392, 523, 494, 392, 392, 440, 392, 587, 523]; let i = 0;
    tune = setInterval(() => { tone(n[i % n.length], 0, 0.34, from === 'player' ? 0.03 : 0.035, from === 'player' ? 'triangle' : 'sine'); if (from === 'player' && Math.random() < 0.5) tone(5000 + Math.random() * 2000, 0.1, 0.02, 0.008, 'square'); i++; }, 420); },
};

// ---- bubbles above heads, one at a time --------------------------------------------------------------------------------------------------------
let bub = null;
export function speak(who, text, at) { hush(); const where = at || (() => { if (who === 'nook') return lampPoint(); const f = folk[who]; if (!f || !vis(f.root)) return null; const v = f.headTop(); v.y += 0.12; return scr(v, 40); }); bub = bubble(view, { who, text, at: where }); return bub; }
export function hush() { if (bub) { bub.remove(); bub = null; } }

// ---- the toys: everything a child sees answers the pointer (house/alive.js); a click on empty floor gives a small pale ring and a soft tap ---------
const ray = new THREE.Raycaster(), v2 = new THREE.Vector2(); let hovT = 0;
export const toyOff = { on: false };
const toyAt = (e) => { const r = canvas.getBoundingClientRect(); v2.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(v2, cam); const hit = ray.intersectObjects(alive.toys, true).find((h) => vis(h.object)); return hit ? hit.object : null; };
canvas.addEventListener('pointermove', (e) => { if (toyOff.on) return; const now = performance.now(); if (now - hovT < 90) return; hovT = now; alive.hover(toyAt(e)); });
canvas.addEventListener('click', (e) => { if (toyOff.on) return; if (alive.poke(toyAt(e))) return;
  const r = view.getBoundingClientRect(), ring = el('div', 'os6-tap'); ring.style.left = `${e.clientX - r.left}px`; ring.style.top = `${e.clientY - r.top}px`; view.append(ring); setTimeout(() => ring.remove(), 600); snd('pat'); });

// ---- the tick ---------------------------------------------------------------------------------------------------------------------------
export const tickers = [];
let frames = 0;
s.tick = (t, dt) => {
  house.tick(t, dt); folk.tick(t, dt); s.viewH = view.clientHeight;
  for (const x of Object.values(dev)) if (x && x.ring) x.ring.visible = false;
  for (const f of tickers) f(t, Math.min(dt, 0.1));
  if (++frames === 30) window.ready = true;
};
export function go() { setScene(s); start(); try { ambience('evening'); } catch (e) { /* sound is a nicety */ } }
window.os6 = { folk, house, s, cam, THREE, heightPx, scr, W, V3, glide };
