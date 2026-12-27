// The ridge map, the home screen of the joined game (PROUD-PLAN.md, part 5): the place itself from high in the south, with one sign for each part and a thin line to the spot where that part happens.
//   const M = ridgeMap({ view, names, tick, onPress, onShut, busy })
//     M.model(state)       the scene for the stage: the plot of ../ridge/ with what each finished part left there (marks.js). state = { d: the finished parts, rec: a function that gives a field of the record, waits: the part whose mark waits for its pop }
//     M.lay(d, next, open) lays the nine signs and their lines;  M.hide(on) takes them away while a mark appears;  M.pop(part) makes the mark of a part appear, with its ping
// Every figure is a pixel of a picture 1280 wide and 530 tall. The layer is as wide as the picture and stands about its middle, so that all of it grows together at a wider screen.
import { newScene, cam, canvas } from '../../level-kit/stage.js';
import { markPressable } from '../../pressable/pressable.js';
import { THREE } from '../ridge/mats.js';
import { COLOURS } from '../ridge/layout.js';
import * as sets from '../ridge/sets.js';
import { make } from '../ridge/ridge.js';
import { alive } from '../ridge/alive.js';
import { bead } from '../ridge/beads.js';
import { sfx } from '../ridge/ridge-sound.js';
import { marks } from './marks.js';
export const CAMERA = { eye: [10, 54, 92], look3: [6, 0, 4], fov: 31 }, DISH = { scale: 0.36, aim: [-0.5, 1.3] };
// the middle of each sign and the spot its line ends at (PROUD-PLAN.md, 5.2)
export const AT = { sign: [[150, 352], [400, 352]], chase: [[440, 482], [517, 356]], rover: [[1050, 290], [835, 261]], relay: [[1130, 150], [934, 212]], orders: [[650, 482], [566, 332]], night: [[240, 285], [486, 296]], rule: [[930, 470], [668, 345]], creative: [[175, 425], [335, 372]], debrief: [[600, 92], [563, 270]] };
const NS = 'http://www.w3.org/2000/svg', svg = (tag, o, into) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(o)) e.setAttribute(k, v); if (into) into.append(e); return e; };
export function ridgeMap({ view, levels, tick: TICK, onPress, onShut, busy = () => false }) {
  const layer = document.createElement('div'), pings = document.createElement('div'); layer.className = 'rm-lay'; pings.className = 'rm-lay rm-tells'; view.append(layer, pings);
  const fit = () => { const k = view.clientWidth / 1280; for (const e of [layer, pings]) { e.style.top = `${view.clientHeight / 2 - 265 * k}px`; e.style.transform = `scale(${k})`; } }; new ResizeObserver(fit).observe(view); fit();
  let now = null; const M = { layer, now: () => now, hide: (on) => layer.classList.toggle('away', on) }, F = 265 / Math.tan(CAMERA.fov * Math.PI / 360), E = new THREE.Vector3(...CAMERA.eye), DIR = new THREE.Vector3(...CAMERA.look3).sub(E).normalize();
  const px = (p, n = 1) => n * p.clone().sub(E).dot(DIR) / F, inPic = (p) => { const r = canvas.getBoundingClientRect(), l = layer.getBoundingClientRect(), k = l.width / 1280, v = p.clone().project(cam); return [((v.x + 1) / 2 * r.width + r.left - l.left) / k, ((1 - v.y) / 2 * r.height + r.top - l.top) / k]; }; M.inPic = inPic;
  // the place itself, the marks and the toys. waits: the part whose mark is not there yet, until M.pop
  M.model = ({ d, rec, waits = null }) => { if (now) now.A.stop(); const sign = rec('sign'), hex = COLOURS[sign.colour] || COLOURS.sky, s = newScene(74), S = sets.plot(s, { colour: hex, shapes: sign.shapes, dish: DISH.scale, ...CAMERA }), O = S.O, dish = S.parts.dish, yard = s.g.children.slice(-2), runs = []; dish.aim(...DISH.aim); s.g.updateMatrixWorld(true); Object.assign(s, { bloom: 0.45, ao: 0.6 });
    // the windows of the Base and the lamps of the Greenhouse, as the last night left them
    if (d.includes(5)) { const L = rec('night').last || {}, runs1 = (n) => !(L.failed || []).includes(n) && !(L.falseDone || []).includes(n); for (const [id, n] of [['base', 'heating'], ['green', 'lamps']]) if (runs1(n)) { const a = O.places[id], b = make(id, { lit: true }); b.position.copy(a.position); b.scale.copy(a.scale); b.rotation.copy(a.rotation); s.g.remove(a); s.g.add(b); O.places[id] = b; } }
    const all = marks(s, S, { d, rec, hex, px, child: { hex, shapes: sign.shapes } }), run = (sec, f) => runs.push({ t: 0, sec, f }), A = alive(S, { camera: cam, canvas, busy });
    // a place nods: it stretches a little and settles
    const nod = (o) => { if (!o || o.userData.nods) return; o.userData.nods = true; const y = o.scale.y; run(0.45, (q) => { o.scale.y = y * (1 + Math.sin(q * Math.PI) * 0.06); if (q >= 1) { o.scale.y = y; o.userData.nods = false; } }); };
    now = { s, S, A, all, nod, spot: { sign: yard, chase: ['house'], rover: all.rover ? all.rover.items : [], relay: ['canyon'], orders: ['house'], night: ['house'], rule: ['dish'], creative: [yard[1]], debrief: ['house'] } };
    if (waits && all[waits]) for (const o of all[waits].items) o.visible = false;
    M.pop = (k) => { const m = all[k]; if (!m) return; for (const o of m.items) { const c = o.scale.clone(); o.visible = true; o.scale.setScalar(1e-4); run(0.6, (q) => { const z = q < 0.65 ? 1.15 * Math.sin(q / 0.65 * Math.PI / 2) : 1.15 - 0.15 * (q - 0.65) / 0.35; o.scale.copy(c).multiplyScalar(Math.max(1e-4, z)); if (q >= 1) o.scale.copy(c); }); } const [x, y] = inPic(m.at), e = document.createElement('i'); e.className = 'rm-ping'; e.style.left = `${x}px`; e.style.top = `${y}px`; pings.append(e); run(0.6, (q) => { const w = 30 + 80 * q; e.style.width = e.style.height = `${w}px`; e.style.opacity = 1 - q; if (q >= 1) e.remove(); }); };
    // one bead along one beam every three seconds, and the slow sweep of the Big Dish
    const beams = O.beams.filter((q) => q.pair), light = bead(s.g, { colour: d.includes(3) ? hex : '#ffffff', size: 0.34 }); let next = 1, turn = 0, along = null; light.root.visible = false;
    s.tick = (t, dt) => { dt = Math.min(dt, 0.1); S.tick(t, dt); A.tick(t, dt); dish.turn.rotation.y = DISH.aim[0] + Math.sin(t * Math.PI / 8) * 0.25; light.tick(t, dt); light.face(cam); next -= dt; if (next <= 0) { next = 3; along = { b: beams[turn = (turn + 5) % beams.length], k: 0 }; light.root.visible = true; } if (along) { along.k += dt / 2; light.at(along.b.at(Math.min(1, along.k))); along.b.wake(); if (along.k >= 1) { along = null; light.root.visible = false; } } for (let i = runs.length - 1; i >= 0; i--) { const r = runs[i]; r.t += dt; r.f(Math.min(1, r.t / r.sec)); if (r.t >= r.sec) runs.splice(i, 1); } };
    return s; };
  // the pointer over the picture: a place nods, and over the Signal House the child's plate is shown large while the pointer rests there
  const ray = new THREE.Raycaster(), v2 = new THREE.Vector2(), plate = document.createElement('canvas'); let over = null; plate.width = 880; plate.height = 500; plate.className = 'rm-plate'; pings.append(plate);
  const leave = () => { over = null; plate.classList.remove('on'); }; canvas.addEventListener('pointerleave', leave); canvas.addEventListener('pointermove', (e) => { if (!now || busy()) return leave(); const r = canvas.getBoundingClientRect(); v2.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(v2, cam); ray.layers.enableAll(); let best = null, bd = 1e9; for (const [id, o] of Object.entries(now.S.O.places)) { const h = ray.intersectObject(o, true)[0]; if (h && h.distance < bd) { bd = h.distance; best = id; } } if (best === over) return; over = best; if (best) now.nod(now.S.O.places[best]); const rule = now.all.rule; if (best === 'house' && rule) { const x = plate.getContext('2d'); x.clearRect(0, 0, 880, 500); rule.draw(x, 880, 500); const house = now.S.O.places.house, top = [[-6, -4.4], [6, -4.4], [6, 3.7], [-6, 3.7]].map(([a, b]) => inPic(new THREE.Vector3(a, 8.02, b).applyMatrix4(house.matrixWorld))); plate.style.left = `${top.reduce((q, p) => q + p[0], 0) / 4 - 110}px`; plate.style.top = `${Math.min(...top.map((p) => p[1])) - 20 - 125}px`; plate.classList.add('on'); } else plate.classList.remove('on'); });
  M.under = () => ({ over, plate: plate.classList.contains('on') });
  M.lay = (d, next, open) => { layer.replaceChildren(); const pic = svg('svg', { class: 'rm-lines', viewBox: '0 0 1280 530' }, layer);
    for (const q of levels) { const on = open(q.i), [[x, y], [ax, ay]] = AT[q.key], g = svg('g', { class: `rm-line${on ? '' : ' shut'}` }, pic), ends = { x1: ax, y1: ay, x2: x, y2: y }; svg('line', { ...ends, class: 'dark' }, g); svg('line', { ...ends, class: 'pale' }, g); svg('circle', { cx: ax, cy: ay, r: 6 }, g);
      const e = document.createElement(on ? 'button' : 'span'); e.className = `rm-sign ${on ? 'btn sun' : 'shut'}`; e.style.left = `${x}px`; e.style.top = `${y}px`; e.dataset.k = `sign-${q.key}`; e.append(q.name); layer.append(e);
      if (on) { e.type = 'button'; if (d.includes(q.i)) e.insertAdjacentHTML('beforeend', TICK); e.dataset.pressOwn = ''; if (q.i === next) markPressable(e, 'next'); else { e.dataset.pressRing = 'no'; markPressable(e, 'wait'); } e.addEventListener('click', () => onPress(q.i)); e.addEventListener('pointerenter', () => { g.classList.add('over'); pic.append(g); if (q.key === 'debrief') sfx(now.S.O.places.house.userData.flag.snap()); else for (const o of now.spot[q.key]) now.nod(typeof o === 'string' ? now.S.O.places[o] : o); }); e.addEventListener('pointerleave', () => g.classList.remove('over')); }
      else e.addEventListener('click', () => { if (busy()) return; e.classList.remove('rock'); void e.offsetWidth; e.classList.add('rock'); sfx('clip'); onShut(q); }); } };
  return M; }
