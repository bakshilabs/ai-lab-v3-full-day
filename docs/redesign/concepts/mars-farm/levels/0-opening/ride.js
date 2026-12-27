// Before the opening's own scene (DIRECTION.md, section 6): the title over the map of Mars, the arrival with Mars Farm's sign, the briefing, and the ride of 12 seconds through the dim red tube to the bright door of the dome.
// The map is the shared one of ../../../world/mars/ (its demo.js is the pattern). Nothing of the opening's own scene is built until this is over.
import { btn, says, setTray } from '../../../level-kit/shell.js';
import { newScene, setScene, start, plate, cam, renderer, hover, view, SPEED, THREE } from '../../../level-kit/stage.js';
import { beep } from '../../../level-kit/sound.js';
import { hold } from '../../../instruct/instruct.js';
import { titleBeat } from '../../../world/title.js';
import { worldState } from '../../../world/state.js';
import { VIEW } from '../../../world/mars/layout.js';
import { buildMars, marsLook, readMarks } from '../../../world/mars/mars.js';
import { marsSigns } from '../../../world/mars/signs3.js';
import { arrive3 } from '../../../world/mars/arrive3.js';
import { titleView } from '../../../world/mars/title3.js';
import * as D from '../../dome/dome.js';
import * as L from '../../dome/layout.js';
import * as T from '../../dome/tools.js';
import { plant } from '../../dome/plants.js';
import { bestCare } from '../../dome/grow-model.js';
import { crew, settle } from '../../dome/folk.js';
import { box, beam, cyl, puff, group, glow, COL } from '../../dome/mats.js';
import { sfx } from '../../dome/dome-sound.js';
import { WD } from './words.js';
import { BRIEFING } from './briefing.js';
import * as RT from './route.js';
const [, FIRST, CLICK] = WD.W1.match(/^(.*?[.!?]) (.+)$/s) || [null, WD.W1, ''];   // W1 is two sentences: where we are, and the one that asks for the click when the sign pops
const SEEN = 'marsfarm.ride.seen', smooth = (k) => { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); };
export async function arrival({ from, name, B, counts, send }) {
  if (from !== 'ride') { const state = worldState('mfarm'), s = newScene(200); marsLook(s, renderer); Object.assign(s, { still: true, minAspect: 1.7, bloom: 0.3, ao: 0.6, eye: [...VIEW.eye], at: [...VIEW.at], fov: VIEW.fov }); cam.far = 2400; const mars = buildMars(s, { stands: [], marks: readMarks(), albatross: true }), S = marsSigns({ s, plate, mars, state, map: false, into: view }), d = S.dest; let go, told = false, landed; const pressed = new Promise((r) => { go = r; }), rose = new Promise((r) => { landed = r; });
    const a = arrive3({ s, mars, signs: S.signs, state, wait: from === 'title', title: from === 'title' ? titleView({ s, mars, state }) : null, instant: from !== 'title', note: (f) => beep(f, 0.12), done: () => says([FIRST]), popped: () => says([FIRST, CLICK]) }); d.el.dataset.tt = 'sign'; B.sign = null; d.el.onclick = () => { if (!told) return; beep(660, 0.1); counts.moveOn++; go(); };
    let size = ''; s.tick = (t, dt) => { a.tick(t, dt); if (a.over) landed(); const w = view.clientWidth, h = view.clientHeight, now = `${w}x${h}x${d.el.offsetHeight}`; if (size !== now) { size = now; mars.sky(w, h); S.place(w, h); } mars.tick(t, dt, hover); S.tick(cam, w, h); }; setTray([]); setScene(s); start(); setTimeout(() => { window.ready = true; }, 300);
    if (from === 'title') { B.step = 'title'; await new Promise((r) => { titleBeat({ name, onStart: () => { counts.moveOn++; send('start'); a.begin(); r(); } }); }); B.step = 'map'; } says([FIRST]); if (from === 'map') B.step = 'map'; await rose; await new Promise((r) => setTimeout(r, from === 'map' ? 6000 / SPEED : 700 / SPEED));
    B.step = 'briefing'; await hold([BRIEFING], { say: says, tray: setTray, button: btn }); says([FIRST, CLICK]); told = true; d.el.classList.add('tap'); B.sign = d.el; B.step = 'sign'; await pressed; B.sign = null; for (const e of view.querySelectorAll('.mars-leaders')) e.remove(); }
  // ---- the ride ----
  B.step = 'ride'; says([WD.W2]); const s = D.farmScene('opening', { half: 26, look: { low: '#d88a66', high: '#9a5a4c', sunPower: 1.5, lightPower: 0.72, skyLight: '#f0b8a0', groundLight: '#7a3f32' } }), g = s.scene, inside = group(g); Object.assign(s, { still: true, minAspect: 1, bloom: 0.6 });
  const band = '#d5d8dc'; D.outside(g, { hole: 10.6, colour: band, airlock: false }); D.glass(g, L.DOME, { dust: 0.3, skip: (b, i) => i === 0 && Math.abs(Math.atan2(Math.sin(b - Math.PI / 2), Math.cos(b - Math.PI / 2))) < 0.2 }); D.floor(g, L.DOME.r);
  // the tube: a floor, two low walls, panes the colour of the light outside, and a rib every 2.2 units, so that the speed is felt
  const x0 = 10.5, x1 = 49, tube = group(g, 0, 0, 0.9), pane = new THREE.MeshPhongMaterial({ color: '#c96a4c', transparent: true, opacity: 0.2, shininess: 80, side: THREE.DoubleSide, depthWrite: false }), len = x1 - x0, mid = (x0 + x1) / 2; box(tube, mid, 0.02, 0, len, 0.12, 2.5, '#8d7a78'); for (const z of [-0.55, 0.55]) box(tube, mid, 0.09, z, len, 0.03, 0.08, '#5b6573'); for (const z of [-1.35, 1.35]) { box(tube, mid, 0.25, z, len, 0.4, 0.12, '#c9b3ac'); const p = box(tube, mid, 1.45, z, len, 2.1, 0.03, pane, { shadow: false }); p.renderOrder = 2; } const top = box(tube, mid, 2.56, 0, len, 0.03, 2.0, pane, { shadow: false }); top.renderOrder = 2; for (let x = x0 + 0.6; x < x1; x += 2.2) { for (const z of [-1.35, 1.35]) { box(tube, x, 1.25, z, 0.15, 2.4, 0.15, '#cdb8b1'); beam(tube, [x, 2.42, z], [x, 2.72, z * 0.55], 0.14, '#cdb8b1'); } box(tube, x, 2.72, 0, 0.15, 0.14, 1.6, '#cdb8b1'); }
  // the door of the dome: a white ring, two leaves that slide apart, and the light and the green behind them
  const door = group(g, x0 + 0.25, 0, 0.9); for (const z of [-1.35, 1.35]) box(door, 0, 1.35, z, 0.34, 2.7, 0.34, COL.white); box(door, 0, 2.82, 0, 0.34, 0.34, 3.0, COL.white); const leaves = [-1, 1].map((q) => { const e = group(door, -0.05, 0, q * 0.6); box(e, 0, 1.33, 0, 0.1, 2.6, 1.2, '#e6e9ea'); box(e, 0.06, 1.5, 0, 0.02, 1.3, 0.62, '#bcdcc4'); box(e, 0.07, 1.33, -q * 0.5, 0.03, 2.5, 0.06, '#8a94a0'); return e; });
  inside.visible = true; const L1 = new THREE.PointLight('#f4fff2', 0, 16, 1.2); L1.position.set(x0 - 2.5, 2.5, 0.9); g.add(L1); const wallOf = box(inside, x0 - 5.4, 2.4, 0.9, 0.1, 5, 9, glow('#eefbe9', 1.15), { shadow: false }); void wallOf; for (let r = 0; r < 3; r++) { box(inside, x0 - 3.4 + r * 0.55, 0.45 + (2 - r) * 0.55, 0.9, 0.6, 0.08, 5, COL.white); for (let i = 0; i < 9; i++) { const p = plant(inside, 'lettuce', { care: bestCare('lettuce'), grown: 0.75, seed: r * 9 + i }); if (p.parts.roots) p.parts.roots.visible = false; p.root.position.set(x0 - 3.4 + r * 0.55, 0.5 + (2 - r) * 0.55, -1.2 + i * 0.52); p.root.scale.setScalar(1.35); } }
  // what stands outside on both sides: a dust devil far off, and low rocks near the glass that pass quickly
  const devil = group(g, 6, 0, 60); for (let i = 0; i < 14; i++) puff(devil, Math.sin(i * 1.7) * (0.6 + i * 0.12), 1 + i * 1.5, 0, 3 + i * 0.75, 3 + i * 0.5, '#c67a58', 0.5); for (let i = 0; i < 26; i++) { const q = i % 2 ? 1 : -1, z = 0.9 + q * (3.2 + (i * 7 % 5)), h = 0.35 + (i * 3 % 4) * 0.22; const b = box(g, 14 + i * 1.35, h / 2, z, 0.9 + (i % 3) * 0.4, h, 0.8, ['#a65a42', '#8f4c39', '#bd6d50'][i % 3]); b.rotation.y = i; }
  // the trolley with its four seedlings, and Yusuf, who walks beside it with a hand on it
  const go = group(g, RT.FROM, 0, 0.9), tr = T.trolley(go, 1.35, 0.62, 0.42); tr.rotation.y = Math.PI / 2; for (let i = 0; i < 4; i++) { const q = group(tr, -0.48 + i * 0.32, 0.47, 0); cyl(q, 0, 0.11, 0, 0.13, 0.1, 0.22, '#f3f4f2', { n: 20 }); const p = plant(q, 'tomato', { care: bestCare('tomato'), grown: 0.07, seed: i * 3 + 1 }); p.parts.roots.visible = false; p.root.position.y = 0.2; p.root.scale.setScalar(2); } const near = new THREE.PointLight('#ffd6c4', 6, 7, 1.5); near.position.set(1.6, 2.2, 0); go.add(near);
  const yu = crew(go, 'yusuf', { colour: band, holds: false }); yu.at(-0.9, 0.08, 0.98).pose('stand').face(-Math.PI / 2 + 0.25); yu.look([RT.FROM - 40, 1.6, 0.4]); settle(yu); { const r = yu.root; r.traverse((m) => { if (m.isMesh) m.castShadow = true; }); }
  const cover = document.createElement('div'); cover.className = 'op-cover'; view.append(cover); let seen = false, over = false; try { seen = !!localStorage.getItem(SEEN); } catch (e) { /* the device keeps nothing */ } setTray([]); if (seen) { const b = btn(WD.W3, 'ins-small', () => { over = true; }); b.dataset.ef = 'skip'; b.dataset.pressOwn = ''; b.dataset.press = 'quiet'; b.dataset.pressShine = 'no'; setTray([b]); }
  cam.near = 0.08; await new Promise((done) => { let t = 0, rolled = -9, rang = false; s.tick = (now, dt0) => { t = over ? RT.SECONDS + 0.2 : t + Math.min(0.12, dt0) * SPEED; const q = Math.min(1, t / RT.SECONDS), x = RT.FROM - path(q); B.k = q; go.position.x = x; if (t - rolled > 1.9 && q < 0.97) { rolled = t; sfx('wheels'); }
      s.camera = L.camera({ eye: [x + RT.EYE[0], RT.EYE[1], 0.9 + RT.EYE[2]], at: [x + RT.LOOK[0], RT.LOOK[1], 0.9 + RT.LOOK[2]], fov: 40 }); s.camera(cam); const w = t * 5.2; yu.L.rotation.x = Math.sin(w) * 0.5; yu.R.rotation.x = -Math.sin(w) * 0.5; yu.LA.rotation.x = -Math.sin(w) * 0.35; yu.body && (yu.body.position.y = Math.abs(Math.sin(w)) * 0.03); devil.position.x = 6 - t * 0.35; devil.rotation.y = now * 1.5;
      const o = smooth((t - 9.4) / 1.8); if (o > 0 && !rang) { rang = true; sfx('soft'); } leaves.forEach((e, i) => { e.position.z = (i ? 1 : -1) * (0.6 + 1.22 * o); }); L1.intensity = 60 * o; cover.style.opacity = 0.7 * smooth((t - RT.SECONDS + 0.15) / 0.3); if (t >= RT.SECONDS + 0.15) { s.tick = null; done(); } }; s.tick(0, 0); setScene(s); start(); setTimeout(() => { window.ready = true; }, 300); });
  try { localStorage.setItem(SEEN, '1'); } catch (e) { /* the device keeps nothing */ } setTray([]); cover.style.opacity = 0.7; return cover;   /* the glow of the door: 0.3 seconds up and 0.3 down, never a wholly plain picture (the chapter repair plan, point 9) */
  function path(q) { return RT.path.length * q; } }
