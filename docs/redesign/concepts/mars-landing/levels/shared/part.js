// What the pages of parts 2 to 8 have in common: the counts and the record of BUILDER-RULES.md, one "Next", the small drawings, a person or Beady at a share of the picture, a
// person's words, and the stage with its toys. It has no sentence, no colour and no camera of its own; everything it shows comes from ../../basin/ and the shared modules.
import { $, btn, says, setTray, setPlace } from '../../../level-kit/shell.js';
import { setScene, start, cam, canvas, view, QS, SPEED, THREE } from '../../../level-kit/stage.js';
import { cornerButton } from '../../../pressable/pressable.js';
import { onWall, camera } from '../../basin/layout.js';
import { crew, settle } from '../../basin/folk.js';
import * as M from '../../basin/machines.js';
import { upright } from '../../basin/ship.js';
import { alive } from '../../basin/alive.js';
import { save, record, colour } from '../../basin/record.js';
import { CROSS as SHELL } from '../../../mars-chapter/shell/figures.js';
export { $, btn, says, setTray, cam, canvas, view, QS, SPEED, THREE, M };
export const KEEP = QS.get('record') !== 'none', C0 = colour().hex, V3 = (a) => new THREE.Vector3(...a);
export const html = (cls, s = '') => { const e = document.createElement('div'); e.className = cls; e.innerHTML = s; return e; };
export const layer = html('layer'); view.append(layer); setPlace({ number: 14, town: '', level: '', label: '' });
export const pct = (e, r) => { Object.assign(e.style, Object.fromEntries(Object.entries(r).map(([k, v]) => [k, `${v}%`]))); return e; };

// ---- the state, the record and the counts ----
export function part(key, R, state = {}) { const K = { moveOn: 0, decisions: 0, nexts: 0, longestWait: 0, firstAction: null, failed: 0 }, T0 = performance.now(), st = { busy: false, ...state }; let busyAt = 0, last = false; const after = [];
  const post = (what) => { try { parent.postMessage({ marsLanding: what, part: key }, '*'); } catch (e) { /* alone */ } };
  const B = window.basin = { step: '', went: [], times: [], counts: K, state: st, record: () => (KEEP ? record() : { [key]: R }) };
  document.addEventListener('pointerdown', () => { if (K.firstAction === null) K.firstAction = Math.round((performance.now() - T0) / 100) / 10; }, { capture: true, once: true });
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-instruct]'); if (b && ['next', 'last', 'hold'].includes(b.dataset.instruct)) K.nexts++; if (b && b.dataset.instruct === 'last') last = true; }, true);
  return { B, K, st, R, post, step(n) { B.step = n; B.went.push(n); }, keep() { if (KEEP) save(key, JSON.parse(JSON.stringify(R))); }, isDone: () => last, onBusy: (f) => after.push(f),
    busy(on) { if (on && !st.busy) busyAt = performance.now(); if (!on && st.busy) K.longestWait = Math.max(K.longestWait, Math.round((performance.now() - busyAt) / 100) / 10); st.busy = on; layer.classList.toggle('busy', on); for (const f of after) f(on); },
    next: (label = 'Next', { first = [] } = {}) => new Promise((go) => { const b = btn(label, 'sun ins-next', () => { setTray([]); go(); }); b.dataset.instruct = 'hold'; setTray([...first, b]); }),
    seen(name, since) { B.times.push([name, Math.round(performance.now() - since)]); } }; }

// ---- small drawings ----
export const canv = (w, h, f = () => {}) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; };
export const MARKPIC = Object.fromEntries([true, false].map((s) => [s, canv(80, 80, (x) => M.DRAW.mark(x, 40, 40, 36, s)).toDataURL()]));
export const TICK = '<svg class="m" viewBox="0 0 26 26" aria-label="tick"><circle cx="13" cy="13" r="11.5" fill="#127f7b" stroke="#fff" stroke-width="2.4"/><path d="M7.4 13.6l3.8 3.9 7.4-8.6" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>', DASH = '<svg class="m" viewBox="0 0 26 26" aria-label="dash"><rect x="1.6" y="4.6" width="22.8" height="16.8" rx="8.4" fill="#4a5570" stroke="#fff" stroke-width="2.4"/><path d="M8 13h10" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/></svg>', /* a failed try: the chapter's own mark, a cross in a plain ring (lost() of ../../../mars-chapter/shell/figures.js). On a dark screen the same shape is drawn in white */ CROSS = SHELL.replace('<svg ', '<svg class="m lost" ').replace(/fill="#[0-9a-f]+"/i, 'fill="none"').replace(/stroke="#[0-9a-f]+"/gi, 'stroke="#fff"'), INKCROSS = SHELL.replace('<svg ', '<svg class="m lost" ');
export const LENS = '<svg class="lens" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8.6" fill="#fff" stroke="#1f2a44" stroke-width="1.8"/><circle cx="10" cy="10" r="5.6" fill="#2fa3a8"/><circle cx="10" cy="10" r="3" fill="#0c1626"/></svg>';
export const lamps = (n) => `<span class="lamps">${[0, 1, 2].map((i) => `<i${i < n ? ' class="on"' : ''}></i>`).join('')}</span>`;

// ---- people and Beady, placed at shares of the picture of a camera C ----
export function placer(S, C, ticks, things) { const E = V3(C.eye), F = V3(C.at).sub(E).normalize(), T = Math.tan(C.fov * Math.PI / 360), at = (u, v, d) => { const a = V3(onWall(C, u, v, C.eye[2] - 1)).sub(E); return a.multiplyScalar(d / a.dot(F)).add(E); };
  return { at, T, E, F,
    person(name, { u, v, hh, d, pose = 'stand', look, face = 0, helmet = false, parent = S.g, flat = false }) { const Q = crew(parent, name, { colour: C0, helmet }), k = Q.k, sc = hh * 2 * T * d / (0.54 * k), h = at(u, v, d); Q.root.scale.setScalar(sc); Q.pose(pose); Q.at(h.x, h.y - 1.8 * k * sc - (pose === 'sit' || pose === 'kneel' ? -0.386 * k * sc : 0), h.z); if (flat) Q.root.position.y = 0; Q.face(Math.atan2(C.eye[0] - h.x, C.eye[2] - h.z) + face); if (look) Q.look(look); settle(Q); Q.sc = sc; Q.headAt = h; things.push({ obj: Q.root, poke: () => Q.poke() }); ticks.push((t, dt) => Q.tick(t, dt)); return Q; },
    beady({ u, v0, v1, d, look, turn = 0, lean = null, stand = true }) { const B = M.beady(S.g, { stand }), a = at(u, v1, d); B.root.position.copy(a); B.root.scale.setScalar((v1 - v0) * 2 * T * d / 2.92); B.root.rotation.y = Math.atan2(C.eye[0] - a.x, C.eye[2] - a.z) + turn; if (lean !== null) upright(B.root, C, { u, v0, v1, d, tall: 2.92, lean, turn }); if (look) B.lookAt(look); for (let i = 0; i < 30; i++) B.tick(0, 0.1); ticks.push((t, dt) => B.tick(t, dt)); things.push({ obj: B.root, poke: () => B.poke() }); return B; } }; }
// a person's words: beside the head, with the tail towards it. side 'left' puts the tail on the left of the words
export function bubble(text, { left, right, top, side = 'left', width }) { const b = html(`bubble ${side}`); b.textContent = text; for (const [k, v] of Object.entries({ left, right, top })) if (v !== undefined) b.style[k] = `${v}%`; if (width) b.style.maxWidth = `${width}%`; layer.append(b); return b; }

// ---- the stage: the camera, the toys, and the clicks that meet nothing ----
const v3 = new THREE.Vector3(); export const share = (p, o) => { v3.copy(p); if (o) o.localToWorld(v3); v3.project(cam); return [(v3.x + 1) * 50, (1 - v3.y) * 50]; };
const moves = new Set(); export const onLayout = (f) => { moves.add(f); return () => moves.delete(f); }, relayout = () => { for (const f of moves) f(); };
export function stage(S, C, { ticks, things, busy = () => false, map = () => {} }) { const ray = new THREE.Raycaster(), m = new THREE.Vector2(); let A = null, miss = () => {}; Object.assign(S, { eye: C.eye, at: C.at, fov: C.fov, camera: camera(C), tick: (t, dt) => { for (const f of ticks) f(t, dt); if (A) A.tick(dt); } }); start(); setScene(S); A = alive(things, { camera: cam, canvas, busy });
  const fresh = () => { S.camera(cam); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); S.g.updateMatrixWorld(true); relayout(); }; new ResizeObserver(fresh).observe(view); fresh();
  const aim = (e) => { const r = canvas.getBoundingClientRect(); m.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(m, cam); return ray; };
  canvas.addEventListener('click', (e) => { aim(e); miss(ray.intersectObjects(things.map((t) => t.obj), true).length > 0, e); }); cornerButton({ into: view, map });
  return { toys: A, fresh, onMiss(f) { miss = f; }, onPlane(e, y) { aim(e); const o = ray.ray.origin, d = ray.ray.direction, k = (y - o.y) / d.y; return o.clone().addScaledVector(d, k); } }; }
export const frames = (n = 4) => new Promise((r) => { const f = () => (n-- > 0 ? requestAnimationFrame(f) : r()); f(); });
