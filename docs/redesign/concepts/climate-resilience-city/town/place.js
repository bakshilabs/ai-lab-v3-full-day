// The Lantern Room put together: the room, the Twin and its water, the three people round it, and the real town alive in the windows. sample.js and drag-sample.js each ask for one light and one view.
//   makePlace({ light: 'day' | 'dusk' | 'storm', view: 'room' | 'drag', step, rail: false })
import * as stage from '../../level-kit/stage.js';
import { lookOn, setLook } from '../../careers-chapter/shell/look.js';
import { alive } from '../../careers-chapter/shell/alive.js';
import { holding } from '../../careers-chapter/shell/feel.js';
import { THREE } from './mats.js';
import { LIGHTS } from './sky.js';
import { VIEWS, setLens } from './layout-screen.js';
import { makeReal } from './real.js'; import { makeRoom } from './room.js'; import { makeTwin } from './twin.js'; import { makeWater } from './water-look.js'; import { person } from './folk.js'; import { makeStaffs } from './staff.js'; import { makeRail } from './rail.js';
import { storm, rangeAt, depthAt, STEPS } from './water-model.js'; import { PLACES, KEY, HOUSE, W, H, at, ground, drains } from './layout.js';
import * as sound from './town-sound.js';
export { stage, THREE };
export function makePlace({ light = 'day', view = 'room', step = 42, rail: withRail = false, pattern = 'long', wet = 'damp', onStep = null, onRest = null, onStaff = null } = {}) { const L = LIGHTS[light], V = VIEWS[view], look = lookOn(stage, {}), scene = new THREE.Scene(); let sway = 0;
  const lensOf = (cam, near, far) => setLens(V, cam, Math.max(2, stage.view.clientWidth), Math.max(2, stage.view.clientHeight), near, far);
  const s = { scene, eye: V.eye, at: [0, 0, 0], fov: 40, picks: [], plates: [], still: true, camera(cam, t) { sway = Math.sin(t * 0.33) * 0.009; cam.position.set(V.eye[0] + sway, V.eye[1] + Math.sin(t * 0.27) * 0.004, V.eye[2]); cam.rotation.set(0, 0, 0); lensOf(cam, 0.3, 60); } };
  const real = makeReal(stage, light, lensOf), room = makeRoom(s, light, real, stage.renderer), twin = makeTwin(scene, light), water = makeWater(twin.group, twin); water.bright(L.twin * (light === 'day' ? 1.15 : 0.92)); water.u.air.value.set(L.room);
  setLook(s, { ...L.look, focus: [0, 0.75, view === 'room' ? -0.4 : 0], range: 3.4, blur: view === 'room' ? 4 : 5, maxBlur: 7, ao: 0.9, aoRadius: 0.32, shade: light === 'day' ? '#5b6780' : '#2c2f4a' });
  const host = document.createElement('div'); host.className = 'cl-over'; stage.view.append(host);
  const people = { marisol: person('marisol', scene, [-1.98, 0, -0.55], 0.8), kwesi: person('kwesi', scene, [-0.25, 0, -1.5], 0.08), cedric: person('cedric', scene, [2.12, 0, -1.0], -0.72) }, all = Object.values(people);
  const S = storm({ pattern, ground: wet }), staffs = makeStaffs(stage, twin, host), S2 = { step, last: -1, vol: 0, flow: 0, rainT: 0, rain: 0, wake: null, sp: 0 }, heard = sound.storm(), air = sound.air(light); let railO = null; const lat = [], pend = [], seen = [];
  addEventListener('pointerdown', () => { if (!S2.wake) { S2.wake = true; heard.wake(); } });
  const rangeOf = (x, y) => rangeAt(S, x, y, S2.step);
  if (withRail) { railO = makeRail(stage, twin, { host, onTen(k, back) { heard.tick(k, back); }, onStep(v) { S2.step = v; if (onStep) onStep(v); }, onRest(v) { if (onRest) onRest(v); } }); railO.set(step); railO.setRain(S.rain); }
  // the pointer over the Twin: the lamp looks there, the people look there, and a clicked square dips. On the drag page a click also brings up a depth staff
  const ray = new THREE.Raycaster(), v2 = new THREE.Vector2(), hot = new THREE.Vector3(), eyeTo = new THREE.Vector3(); let over = null, idleT = 0, ring = 0;
  const pinUnder = (e) => { const r = stage.canvas.getBoundingClientRect(); v2.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(v2, stage.cam); return twin.pinAt(ray.ray); };
  stage.canvas.addEventListener('pointermove', (e) => { if (holding()) return; const p = pinUnder(e); if (p && (!over || p.x !== over.x || p.y !== over.y)) twin.dip(p.x, p.y, 0.0022); over = p; if (p) { hot.set(twin.gx(p.x), twin.topOf(p.x, p.y), twin.gz(p.y)); idleT = 0; } });
  const press = (p) => { const house = withRail && Object.keys(HOUSE).find((k) => HOUSE[k][0] === p.x && HOUSE[k][1] === p.y); if (house) p = { x: KEY[house].at[0], y: KEY[house].at[1] }; twin.dip(p.x, p.y, 0.011); water.ring(p.x, p.y, 0.001); ring = 0.001; sound.play(water.depth(p.x, p.y) > 0.01 ? 'climate-drip' : 'climate-pin', { h: ground[at(p.x, p.y)] / 4 }); if (withRail) { const old = staffs.live.find((q) => q.x === p.x && q.y === p.y); if (old && onStaff && staffs.focus !== old) { staffs.focus = old; onStaff(old); return; } if (old) { staffs.lower(p.x, p.y); sound.play('climate-down'); staffs.focus = staffs.live[staffs.live.length - 1] || null; if (onStaff) onStaff(staffs.focus); return; } const st = staffs.raise(p.x, p.y), r = rangeOf(p.x, p.y); heard.staff(r.low, r.high); staffs.focus = st; people.marisol.lookAt([twin.gx(p.x), 1, twin.gz(p.y)]); if (onStaff) onStaff(st); } };
  stage.canvas.addEventListener('click', (e) => { if (holding()) return; const p = pinUnder(e); if (p) press(p); });
  const toys = alive(stage, [...room.toys, { thing: twin.head, name: 'lamp', material: 'metal', move: () => {}, sound: () => sound.play('climate-lamp'), click: () => twin.nod() }, ...all.map((p) => ({ thing: p.group, name: p.name, material: 'cloth', move: () => {}, click() { if (p.name === 'marisol') p.face('smile'); p.wave(); }, hover() { p.lookAt([V.eye[0], V.eye[1] - 0.2, V.eye[2]]); idleT = -1.4; } }))]);
  // the time from a move of the mouse to the picture in which the water has answered it (for the measurement in README.md)
  addEventListener('pointermove', (e) => { if (railO && railO.held && pend.length < 200) pend.push(e.timeStamp); }, true);
  const spin = () => drains.reduce((a, _, i) => [a[0] + water.drains[i * 4 + 1], a[1] + water.drains[i * 4 + 2]], [0, 0]); let frames = 0, fpsT = performance.now(), fps = 0;
  s.tick = (t, dt) => { if (railO) railO.tick(t, dt); const moved = S2.last < 0 ? 0 : S2.step - S2.last, run = S.runs[1]; if (moved !== 0 || S2.last < 0) { S2.vol = water.show(run, S2.step); if (staffs.list.length) staffs.show(rangeOf); if (pend.length) { const from = pend[0]; pend.length = 0; requestAnimationFrame((now) => { lat.push(now - from); }); } } S2.last = S2.step;
    if (staffs.list.some((q) => q.lo === null)) staffs.show(rangeOf); const sp = Math.min(1, Math.abs(moved) / Math.max(dt, 0.004) / 26); S2.sp += (sp - S2.sp) * (1 - Math.exp(-dt * 11)); const quiet = 1 - S2.sp; S2.flow += dt * quiet + moved * 0.16; S2.rainT += dt * quiet + moved * 0.12; const mm = S.rain[Math.min(STEPS - 1, Math.floor(S2.step))], want = mm > 0 ? 0.24 + 0.76 * Math.min(1, mm / 32) ** 0.7 : 0; S2.rain += (want - S2.rain) * (1 - Math.exp(-dt * 13));
    if (ring > 0) { ring += dt * 1.5; if (ring > 1) ring = 0; water.u.focus.value.z = ring; } water.clock({ time: t, flow: S2.flow, rainT: S2.rainT, rain: S2.rain }); const level = Math.min(1, S2.vol / 26);
    idleT += dt; if (railO && (railO.held || railO.playing || Math.abs(moved) > 0)) { eyeTo.set(railO.handle.position.x * 0.82, 0.7, 0.35); idleT = 0; } else if (over && idleT < 5) eyeTo.copy(hot); else eyeTo.set(Math.sin(t * 0.21) * 0.6, 0.7, Math.cos(t * 0.17) * 0.35); twin.look(eyeTo);
    if (idleT >= 0) all.forEach((p, i) => { const other = Math.sin(t * 0.19 + i * 2.1) > 0.72 && idleT > 4; p.lookAt(other ? (i === 0 ? [2.1, 1.7, -1] : [-1.95, 1.7, -0.55]) : [eyeTo.x, eyeTo.y, eyeTo.z]); });
    twin.tick(t, dt, level, S2.rain); staffs.tick(dt); all.forEach((p) => p.tick(t, dt)); real.tick(t, dt); room.tick(t, dt, real.flashing); const [dr, lk] = spin(); heard.set({ rain: S2.rain, depth: Math.min(1, depthAt(run, ...PLACES.bakery.at, S2.step) / 0.4), speed: S2.sp, water: level, drains: Math.min(1, dr / 9), locked: Math.min(1, lk / 4) }); air.rain(S2.rain);
    real.draw(stage.renderer); frames++; const n = performance.now(); if (n - fpsT > 1000) { fps = frames * 1000 / (n - fpsT); seen.push(Math.round(fps)); frames = 0; fpsT = n; } };
  const flash = (near = 1) => { real.flash(); setTimeout(() => sound.play('thunder', { near }), near > 0.6 ? 1000 : 4000); };
  stage.setScene(s); stage.start();
  return { s, look, real, room, twin, water, people, staffs, rail: railO, toys, S, state: S2, flash, press, rangeOf, latency: lat, get fps() { return seen; }, set(v) { S2.step = v; if (railO) railO.set(v); }, host,
    // where a square of the Twin is on the page, for the scripts that use the real mouse
    square(x, y) { const r = stage.canvas.getBoundingClientRect(); return stage.project(twin.gx(x), twin.clickTop(x, y), twin.gz(y) - twin.PITCH * 0.28, r); } }; }
export const ready = async (P, frames = 20) => { if (document.fonts && document.fonts.ready) await document.fonts.ready; for (let i = 0; i < frames; i++) await new Promise((r) => requestAnimationFrame(r)); window.climate = P; window.ready = true; };
