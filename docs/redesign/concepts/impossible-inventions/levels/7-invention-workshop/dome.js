// The Crash Dome of the Invention Workshop (../../game/PART-2-PLAN.md, section 7.5): Tin Pickle tries whatever the child has built, as often as the child likes. The place and
// the four films are those of ../4-crash-test/scene.js, unchanged; result(), playFilm(), cues(), animateControl() and the four controls are copied from that level's level.js,
// without its plates, marks, bubbles, sentences, replay, records and discoveries. Nothing here says how a test went.
//   const D = makeDome({ paint, stamp, layer, told, life })   made once in a visit
//   D.show(inv)   puts the invention on the practice tower, shows it close for a moment with Tin Pickle in it, and rests; D.place() lays the controls over the desk;
//   D.stop()      ends a film or the close look (when the child goes back)
// The controls are never grey: they fade out while a film plays, and a machine that cannot lift Tin Pickle keeps only its weigh-in after the first film (PROUD-PLAN.md, Part 2 stage 2).
import { THREE, view, fit } from '../../../level-kit/stage.js';
import { heldBreath } from '../../yard/tune.js';   // BUILD-PLAN section 2.19: the music dips before every test
import { PARTS, facts, egg, loudParts } from '../../yard/judge.js';
import { sound, partSound } from '../../yard/yard-sound.js';
import { alive } from '../../yard/alive.js';
import { makeWorld, DUR, AUTH } from '../4-crash-test/scene.js';

export const TESTS = ['weigh', 'ride', 'wriggle', 'rain'], NAMES = { weigh: 'Weigh-in', ride: 'Ride', wriggle: 'Wriggle', rain: 'Rain' };
const SVG = {
  weigh: `<svg viewBox="0 0 100 100"><rect x="22" y="70" width="56" height="18" rx="5" fill="#3a3f4a"/><rect x="30" y="64" width="40" height="10" rx="3" fill="#5a616e"/><g class="arm"><rect x="46" y="20" width="8" height="50" rx="3" fill="#9aa4b0"/><circle cx="50" cy="20" r="14" fill="#ffd23f" stroke="#26355e" stroke-width="4"/></g></svg>`,
  ride: `<svg viewBox="0 0 100 100"><circle class="fill" cx="50" cy="50" r="44" fill="none" stroke="#1f8f8a" stroke-width="6" stroke-dasharray="276" stroke-dashoffset="276" transform="rotate(-90 50 50)"/><g class="key"><rect x="46" y="52" width="8" height="34" rx="3" fill="#9aa2ad"/><circle cx="34" cy="36" r="16" fill="none" stroke="#c0703f" stroke-width="8"/><circle cx="66" cy="36" r="16" fill="none" stroke="#c0703f" stroke-width="8"/></g></svg>`,
  wriggle: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#3a3f4a"/><g class="knob"><circle cx="50" cy="50" r="30" fill="#5a616e"/><rect x="46" y="22" width="8" height="22" rx="3" fill="#f2e6cc"/></g></svg>`,
  rain: `<svg viewBox="0 0 100 100"><g class="wheel"><circle cx="50" cy="50" r="38" fill="none" stroke="#c8343a" stroke-width="9"/>${[0, 60, 120].map((a) => `<rect x="46" y="14" width="8" height="72" rx="3" fill="#a3282e" transform="rotate(${a} 50 50)"/>`).join('')}<circle cx="50" cy="50" r="9" fill="#3a3f4a"/></g></svg>`,
};
const REST = 1500;   // the film's last moment stays this long, in milliseconds
const LOOK = 2400, LOOK_BACK = 0;   // the close look when the machine arrives, in milliseconds, and how far its camera stands further back along its own line
// the close look is fitted to the machine (PROUD-PLAN.md, "Small faults: repair plan", item 1): a mesh taller than ROPE is a rope or belt and is left out; WIDE and HIGH are the shares of
// the picture that the machine may fill; EDGE is the room kept clear round it, in pixels; the angle stays between the two of ANGLE and is opened by STEP until the machine is whole
const ROPE = 2.5, PEG = 0.2, WIDE = 0.34, HIGH = 0.80, EDGE = { side: 16, top: 50, foot: 12 }, ANGLE = [34, 56], STEP = 2;
const FILM_FOV = 48, CLOSER = 0.5, WIDER = 0.4;   // the picture closes in to this angle while a film plays; the seconds in and out
const SEATED = 0.9;   // a moment of the ride, in the film's written seconds, when Tin Pickle sits in the machine and it has not moved yet

function result(kind, inv) { const f = facts(inv); return { kind, inv: JSON.parse(JSON.stringify(inv)), weight: f.weight, carry: f.carry, lifts: f.lifts, holds: f.holds, dry: f.dry, egg: egg(inv), loud: loudParts(inv).length > 0, stairs: !PARTS[inv.wayUp].onStairs }; }

export function makeDome({ paint, stamp, layer, onFilm = () => {} }) {
  const Wd = makeWorld({ paint, stamp }); let shown = false, playing = null, looking = false, grounded = false, inv = null, turn = 0;
  const life = alive(Wd.yard, { busy: () => !shown || !!playing || looking });
  const ctl = {}, lab = {};
  for (const k of TESTS) { const b = document.createElement('button'); b.className = `ct-ctl ct-${k}`; b.innerHTML = SVG[k]; b.dataset.test = k; b.setAttribute('aria-label', NAMES[k]); b.onclick = () => run(k); layer.append(b); ctl[k] = b;
    const l = document.createElement('div'); l.className = 'ii-told ct-clab'; l.textContent = NAMES[k]; layer.append(l); lab[k] = l; }
  function playFilm(kind, out, id) { return new Promise((resolve) => { const d = DUR[kind], t0 = performance.now(), fired = new Set();
    const step = () => { if (id !== turn) { resolve(false); return; } const t = Math.min(d, (performance.now() - t0) / 1000); Wd.pose(kind, out, t); cues(kind, out, t, fired); if (t >= d) { resolve(true); return; } requestAnimationFrame(step); }; requestAnimationFrame(step); }); }
  function cues(kind, out, t0, fired) { const t = t0 * AUTH[kind] / DUR[kind], way = out.inv.wayUp, seat = out.inv.seat; const at = (name, s, fn) => { if (t >= s && !fired.has(name)) { fired.add(name); fn(); } };
    at('start', 0, () => { heldBreath(); sound('whirr', { gain: 0.5 }); });
    if (kind === 'weigh') { at('crane', 0.1, () => sound('hoist', { gain: 0.3 })); at('dial', 1.3, () => sound('tick', { gain: 1 }));
      if (out.lifts) { at('lift', 1.7, () => sound(partSound(way), { gain: 0.7 })); at('trot', 3.6, () => sound('woof', { gain: 0.6 })); at('gate', 4.3, () => sound('clank', { gain: 0.3 })); }
      else { at('strain', 1.7, () => sound(partSound(way), { gain: 0.6 })); if (way === 'balloons') at('loose', 2.5, () => sound('whistle', { gain: 0.6 })); at('sink', 2.8, () => sound('whimper', { gain: 0.35 })); } }
    if (kind === 'ride') { at('key', 0, () => sound('tick', { gain: 1.2 })); at('key2', 0.4, () => sound('tick', { gain: 1.2 })); at('key3', 0.8, () => sound('tick', { gain: 1.2 }));
      at('go', 1.0, () => sound(partSound(way), { gain: 0.8 })); for (const p of loudParts(out.inv)) at(`loud${p}`, 1.1, () => sound(partSound(p), { gain: 0.7 }));
      if (out.egg === 'smashed') { at('smash', way === 'rockets' ? 2.4 : 1.8, () => sound('whistle', { gain: 0.7 })); at('splat', way === 'rockets' ? 3.4 : 2.8, () => sound('splat', { gain: 0.6 })); }
      if (out.egg === 'cracked') at('crack', 2.6, () => sound('pock', { gain: 0.6 }));
      if (!out.stairs) at('gus', 2.5, () => sound('bonk', { gain: 0.3, toy: true }));
      at('woof', 5.8, () => sound('woof', { gain: 0.6 })); }
    if (kind === 'wriggle') { at('wr', 0.5, () => sound('rattle', { gain: 0.5 })); at('go', 0.6, () => sound(partSound(way), { gain: 0.7 })); if (!out.holds) { at('out', 2.4, () => sound('whistle', { gain: 0.6 })); at('land', 3.5, () => sound('woof', { gain: 0.7 })); } else at('woof', 4.5, () => sound('woof', { gain: 0.6 })); }
    if (kind === 'rain') { at('valve', 0.1, () => sound('rattle', { gain: 0.4 })); at('rain', 0.3, () => sound('splash', { gain: 0.4 })); at('go', 0.8, () => sound(partSound(way), { gain: 0.6 }));
      if (!out.dry) { at('wet', 2.4, () => sound('splash', { gain: 0.6 })); if (seat === 'hammock') at('drop', 3.1, () => sound('splat', { gain: 0.6 })); at('whim', 3.6, () => sound('whimper', { gain: 0.3 })); } else at('woof', 4.8, () => sound('woof', { gain: 0.6 })); } }
  function animateControl(k) { const b = ctl[k];
    if (k === 'weigh') b.querySelector('.arm').animate([{ transform: 'rotate(0)' }, { transform: 'rotate(50deg)' }, { transform: 'rotate(50deg)', offset: 0.8 }, { transform: 'rotate(0)' }], { duration: 1600 });
    if (k === 'ride') { b.querySelector('.key').animate([{ transform: 'rotate(0)' }, { transform: 'rotate(720deg)' }], { duration: 1000, easing: 'ease-in-out' }); b.querySelector('.fill').animate([{ strokeDashoffset: 276 }, { strokeDashoffset: 0 }], { duration: 1000 }); }
    if (k === 'wriggle') b.querySelector('.knob').animate([{ transform: 'rotate(0)' }, { transform: 'rotate(140deg)' }, { transform: 'rotate(0)' }], { duration: 900 });
    if (k === 'rain') b.querySelector('.wheel').animate([{ transform: 'rotate(0)' }, { transform: 'rotate(360deg)' }], { duration: 900 }); }
  // the controls and their names fade out and in; "gone" ones are not there at all
  const away = (on) => { for (const k of TESTS) for (const e of [ctl[k], lab[k]]) e.classList.toggle('away', on || (grounded && k !== 'weigh')); };
  const wide = () => Wd.rigCam().fov, mix = (a, b, q) => a + (b - a) * q * q * (3 - 2 * q);
  const over = (sec, id, fn) => new Promise((res) => { const t0 = performance.now(), step = () => { if (id !== turn) { res(false); return; } const q = Math.min(1, (performance.now() - t0) / (sec * 1000)); fn(q); if (q >= 1) res(true); else requestAnimationFrame(step); }; requestAnimationFrame(step); });
  async function run(k) { if (playing || looking || !shown || !inv) return; const id = ++turn; playing = k; D.played++; const kind = onFilm(k, inv) || k; animateControl(k); away(true); over(CLOSER, id, (q) => { Wd.s.fov = mix(wide(), D.filmFov, q); });
    const whole = await playFilm(kind, result(kind, inv), id); if (whole) await new Promise((r) => setTimeout(r, REST)); if (id !== turn) return;
    Wd.restPose(); grounded = !facts(inv).lifts; away(false); if (await over(WIDER, id, (q) => { Wd.s.fov = mix(D.filmFov, wide(), q); })) playing = null; }
  // the close look, with Tin Pickle in the seat: it looks at the middle of the machine, along the line of Crash Test's camera for changing a part, as near as the whole machine allows.
  // A click on the picture ends it. The machine and Tin Pickle must stand in their places before closeCam() is asked
  // the points of every mesh that can be seen, in the world. A rope or belt taller than ROPE is left out, and so is the peg that holds its top end
  function points() { const all = [], ropes = [], v = new THREE.Vector3(); Wd.yard.root.updateMatrixWorld(true);
    const walk = (o) => { if (!o.visible) return; if (o.isMesh && o.material.visible !== false) { const g = o.geometry.attributes.position, m = { pts: [], box: new THREE.Box3() }; for (let i = 0; i < g.count; i++) { const q = v.fromBufferAttribute(g, i).applyMatrix4(o.matrixWorld).clone(); m.pts.push(q); m.box.expandByPoint(q); } (m.box.max.y - m.box.min.y > ROPE ? ropes : all).push(m); } o.children.forEach(walk); };
    walk(Wd.invRoot); walk(Wd.tin.root); const top = Math.min(...ropes.map((m) => m.box.max.y)) - PEG; return all.filter((m) => m.box.min.y < top); }
  // the box round all of them in the picture, in pixels, for a camera
  function frame(list, c) { const w = view.clientWidth, h = view.clientHeight, e = new THREE.PerspectiveCamera(c.fov, w / h, 0.1, 400), v = new THREE.Vector3(), t = { l: 1e9, r: -1e9, t: 1e9, b: -1e9 }; e.position.set(...c.eye); e.lookAt(...c.at); e.updateMatrixWorld(); e.updateProjectionMatrix();
    for (const m of list) for (const q of m.pts) { v.copy(q).project(e); const x = (v.x + 1) / 2 * w, y = (1 - v.y) / 2 * h; t.l = Math.min(t.l, x); t.r = Math.max(t.r, x); t.t = Math.min(t.t, y); t.b = Math.max(t.b, y); }
    return t; }
  function closeCam() { const c = Wd.changeCam(), list = points(), B = list.reduce((s, m) => s.union(m.box), new THREE.Box3()), at = B.getCenter(new THREE.Vector3()).toArray(), line = c.eye.map((v, i) => v - c.at[i]), k = 1 + D.lookBack / Math.hypot(...line), w = view.clientWidth, h = view.clientHeight;
    const cam = { eye: at.map((v, i) => v + line[i] * k), at, fov: ANGLE[1] }, rad = Math.PI / 180, T = frame(list, cam), scale = Math.min(WIDE * w / (T.r - T.l), HIGH * h / (T.b - T.t));
    cam.fov = Math.min(ANGLE[1], Math.max(ANGLE[0], 2 * Math.atan(Math.tan(ANGLE[1] / 2 * rad) / scale) / rad));
    const out = (t) => t.l < EDGE.side || t.r > w - EDGE.side || t.t < EDGE.top || t.b > h - EDGE.foot;
    while (cam.fov < ANGLE[1] && out(frame(list, cam))) cam.fov = Math.min(ANGLE[1], cam.fov + STEP);
    D.close = { ...cam, box: frame(list, cam) }; return cam; }
  const seated = () => Wd.pose('ride', { ...result('ride', inv), loud: false }, SEATED * DUR.ride / AUTH.ride);
  function look() { const id = ++turn; looking = true; away(true); seated(); Object.assign(Wd.s, closeCam()); fit();
    requestAnimationFrame(() => requestAnimationFrame(() => { if (id === turn) setTimeout(() => endLook(id), LOOK); })); }   // counted from the first picture that was drawn
  function endLook(id = turn) { if (!looking || id !== turn) return; looking = false; Object.assign(Wd.s, Wd.rigCam()); Wd.restPose(); away(false); fit(); }
  view.addEventListener('pointerdown', (e) => { if (looking && e.button === 0 && !e.target.closest('.press-corner')) endLook(); });
  function place() { const Wv = view.clientWidth, Hv = view.clientHeight, sc = Hv / 520, cs = Math.round(96 * sc), cy = Hv - cs / 2 - 30 * sc, x0 = Wv * 0.37, x1 = Wv * 0.74;
    TESTS.forEach((k, i) => { const x = x0 + (x1 - x0) * i / 3, b = ctl[k], l = lab[k]; b.style.width = b.style.height = `${cs}px`; b.style.left = `${x - cs / 2}px`; b.style.top = `${cy - cs / 2}px`; l.style.left = `${x}px`; l.style.top = `${cy + cs / 2 + 2 * sc}px`; }); }
  const D = { world: Wd, ctl, played: 0, filmFov: FILM_FOV, lookBack: LOOK_BACK, result, get playing() { return playing; }, get looking() { return looking; }, place,
    show(parts) { shown = true; inv = JSON.parse(JSON.stringify(parts)); Wd.setInvention(inv); for (const p of Object.values(Wd.inv.parts)) life.part(p); playing = null; grounded = false; place(); look(); },
    stop() { shown = false; looking = false; turn++; playing = null; Object.assign(Wd.s, Wd.rigCam()); Wd.restPose(); } };
  return D; }
