// The demonstration page of the shared city. It shows how a level uses it: make a scene with the kit, build the city into it at the level's hour,
// place the level's camera, and tick the city every picture. The people placed here stand where each brief puts them in the front of the picture;
// a level places them itself. Nothing here belongs to the city.
import '../../level-kit/shell.js';
import { newScene, setScene, start, QS, renderer, cam } from '../../level-kit/stage.js';
import { THREE } from '../../level-kit/stage.js';
import { buildCity, CAMERAS, shiftLens } from './city.js';
import { M } from './mats.js';

if (QS.get('band') === '0') document.body.classList.add('noband');
// one picture for each level's camera at that level's light (DIRECTION.md section 4, "The light of each level", and each level's BRIEF.md)
const SHOTS = {
  // the opening after the child's first two switches: the homes and the trams lit, the rest still dark, the jars at 6 of 10
  opening: { cam: 'opening', hour: 18.5, lit: { homes: 1, trams: 1, square: 0.5 }, jars: 6, trams: 'still' },
  // Lantern Street leaves out every house south of the street, including the front row of the Lantern Quarter, in which the brief's eye stands
  street: { cam: 'lanternStreet', hour: 6, hide: ['lanternSouth', 'lanternQuarter'] },
  street18: { cam: 'lanternStreet', hour: 18.2, hide: ['lanternSouth', 'lanternQuarter'] },
  // Windy Ridge leaves out the Lantern Quarter, whose back row would otherwise fill the right of the picture just in front of the platform
  ridge: { cam: 'ridge', hour: 10, wind: 0.8, hide: ['lanternQuarter'] },
  jarhall: { cam: 'jarHall', hour: 15, jars: 6, shafts: 1 },
  balcony: { cam: 'balcony', hour: 18, jars: 7 },
  balcony22: { cam: 'balcony', hour: 22, jars: 4 },
  west: { cam: 'watchWest', hour: 23, storm: 1, jars: 5 },
  east: { cam: 'watchEast', hour: 23, storm: 1, jars: 5, flash: true },
  roofwest: { cam: 'roofWest', hour: 19, jars: 10 },
  roofeast: { cam: 'roofEast', hour: 19, jars: 10 },
  map: { cam: 'map', hour: 19.6, jars: 6, lit: 'patchy', engine: 0.6 },
  // the Forecaster's guess against the lit city at night: a paper-white copy of a tram and of the Big Wheel, each not sure, beside the real ones
  pale: { cam: 'balcony', hour: 22, jars: 4, trams: 'still' },
};
const name = SHOTS[QS.get('shot')] ? QS.get('shot') : 'opening', sh = SHOTS[name], C = { ...CAMERAS[sh.cam], ...(sh.camera || {}) };
const s = newScene(100);
const city = buildCity(s, { hour: sh.hour, jarHeight: sh.jarHeight, storm: sh.storm || 0, hide: sh.hide, jars: sh.jars ?? 8, trams: sh.trams || 'run', lit: typeof sh.lit === 'object' || sh.lit === 'patchy' ? 0 : 1, centre: [C.at[0] * 0.5 + C.eye[0] * 0.5, C.at[2] * 0.5 + C.eye[2] * 0.5] });
Object.assign(s, { eye: C.eye, at: C.at, fov: C.fov, still: true, minAspect: 1.7 }); if (C.shift) s.camera = shiftLens(C);
if (typeof sh.lit === 'object') for (const [k, v] of Object.entries(sh.lit)) city.light(k, v, true);
if (sh.lit === 'patchy') for (const k of city.cameras ? ['homes', 'school', 'bakery', 'shops', 'square', 'gridHall', 'jarHall', 'hospital', 'workshops'] : []) city.light(k, 0.55 + 0.4 * Math.random(), true);
if (sh.wind) city.setWind(sh.wind);
if (sh.engine) city.setEngine(sh.engine);
if (sh.shafts) city.setShafts(sh.shafts);
const P = city.people, F = city.forecaster;
// the beads on the lines: what is lit draws power
const flowAll = () => { for (const n of ['homes', 'school', 'shops', 'square', 'wheel', 'glasshouses', 'trams', 'water', 'stadium', 'hospital']) city.flow(n, city.lit(n) > 0.05 ? 2 + Math.round(city.lit(n) * 5) : 0); city.flow('ridge', 6); city.flow('terraces', sh.hour > 7 && sh.hour < 18 ? 6 : 0); city.flow('jars', 4); };
flowAll(); if (sh.engine) city.flow('engine', 4, 'engine');
const put = (p, x, y, z, turn, pose) => { if (!p) return; p.at(x, y, z).face(turn); if (pose) p.pose(pose); p.stop && p.stop(); };
const famAt = (pts) => city.family.forEach((p, i) => { if (pts[i]) put(p, ...pts[i]); });
const toEye = (x, z) => Math.atan2(C.eye[0] - x, C.eye[2] - z);
if (name === 'opening') { put(P.amara, 8.6, 0, 11.0, toEye(8.6, 11.0) + 0.2); P.amara.look([C.eye[0], C.eye[1], C.eye[2]]);
  // the family stand at the right edge, side-on, looking up at the clock, so that the middle of the square stays open
  famAt([[18.7, 0, 10.0, -2.0], [19.7, 0, 10.7, -2.1], [18.1, 0, 11.0, -1.8], [20.5, 0, 9.8, -2.2]]); city.family.forEach((p) => p.look([9, 9, -3]));
  F.root.position.set(6.2, 0, 7.4); F.root.rotation.y = 0.5; F.sheet(true); F.eyeOn(0); }
if (name.startsWith('street')) { put(P.jonas, -11.4, 0, 16.0, 0.1, 'hold'); put(P.rivera, -29.2, 0, 16.2, 0.3);
  put(P.amara, -26.8, 0, 20.8, toEye(-26.8, 20.8) + 0.2); P.amara.look([C.eye[0], C.eye[1], C.eye[2]]); F.root.position.set(-29.4, 0, 19.0); F.root.rotation.y = 0.5; F.eyeOn(1); }
if (name === 'ridge') { const deck = new THREE.Mesh(new THREE.BoxGeometry(7, 0.3, 4), M('#9a6a42')); deck.position.set(-31.5, 3.1, 49.5); s.g.add(deck); for (const [x, z] of [[-34.6, 48], [-28.4, 48], [-34.6, 51.2], [-28.4, 51.2]]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.3, 3.1, 0.3), M('#6a4a30')); l.position.set(x, 1.55, z); s.g.add(l); }
  put(P.kit, -34.4, 3.25, 49.0, toEye(-34.4, 49.0) + 0.6, 'hold'); P.kit.look([-55, 18, 10]); city.volt.root.position.set(-33.2, 3.25, 48.2); city.volt.root.rotation.y = 0.9; F.root.position.set(-27.6, 0, 43.4); F.root.rotation.y = toEye(-27.6, 43.4); }
if (name.startsWith('jarhall')) { put(P.amara, 26.8, 0.06, -9.6, toEye(26.8, -9.6) + 0.2); F.root.position.set(33.6, 0.06, -10.2); F.root.rotation.y = 0.6; F.eyeOn(1); }
if (name === 'balcony' || name === 'balcony22') { put(P.amara, 12.6, 12, -1.2, toEye(12.6, -1.2) - 0.4); F.root.position.set(5.0, 12, -1.4); F.root.rotation.y = -0.4; F.eyeOn(1); famAt([[20.2, 0, 11.4, -2.6], [21.0, 0, 12.4, -2.8], [21.8, 0, 11.6, -2.9], [22.6, 0, 12.6, -2.7]]); city.family.forEach((p) => p.wave(1e6)); }
// the Watch Room: Amara at the left edge of the west window, beside the glass; the Forecaster's cart at the right edge of the east window
if (name === 'west') { put(P.amara, 4.7, 25.4, -7.6, -2.0); P.amara.look([-30, 20, -6]); }
if (name === 'east') { F.root.position.set(13.3, 25.4, -7.2); F.root.rotation.y = toEye(13.3, -7.2) + 0.5; F.eyeOn(1); }
// the guess: paper-white copies, each not sure, on the tram line and on the square
if (name === 'pale') { const t = city.paleCopy(city.trams[0].root); t.position.set(7, 0, 18); t.rotation.set(0, 0, 0); s.g.add(t); city.notSure(t, [5, 2.2]);
  const w = city.paleCopy(city.wheel.root); w.position.set(-1, w.position.y, 9); w.rotation.y = 0.9; s.g.add(w); city.notSure(w, [6, 3]); }
if (name === 'roofwest') { put(P.amara, 6.6, 30.65, -10.2, toEye(6.6, -10.2)); P.amara.look([C.eye[0], C.eye[1], C.eye[2]]);
  famAt([[4.4, 30.65, -13.8, -1.6], [5.2, 30.65, -13.9, -1.5], [3.8, 30.65, -13.6, -1.7], [6.0, 30.65, -13.9, -1.4]]); F.root.position.set(6.0, 30.65, -12.0); F.root.rotation.y = toEye(6.0, -12.0); F.eyeOn(1); }
if (name === 'roofeast') { put(P.amara, 14.1, 30.65, -14.2, toEye(14.1, -14.2) - 0.4); famAt([[13.4, 30.65, -10.0, 1.4], [14.0, 30.65, -9.4, 1.6], [12.8, 30.65, -9.2, 1.5], [14.1, 30.65, -10.8, 1.3]]); F.root.position.set(14.0, 30.65, -12.3); F.root.rotation.y = toEye(14.0, -12.3); F.eyeOn(1); }
// the picture script calls window.flashNow() just before the picture of a storm view, so that the picture catches the lightning
window.flashNow = () => city.flash([90, -150]);

// ?stats: how fast the page draws. After the first pictures it counts the draw calls and triangles of one frame and the frames each second over three seconds
let frames = 0; const stats = QS.has('stats') ? { gaps: [], last: 0 } : null; if (stats) renderer.info.autoReset = false;
const measure = (now) => { if (!stats || window.stats) return; if (frames > 30) { if (stats.last) stats.gaps.push(now - stats.last); if (frames === 32) { const r = renderer.info.render; stats.calls = r.calls; stats.triangles = r.triangles; }
    const total = stats.gaps.reduce((a, b) => a + b, 0); if (total > 3000) { const g = stats.gaps.slice().sort((a, b) => a - b); window.stats = { calls: stats.calls, triangles: stats.triangles, fps: +(1000 * stats.gaps.length / total).toFixed(1), msMedian: +g[Math.floor(g.length / 2)].toFixed(1), msWorst: +g[g.length - 1].toFixed(1) }; } }
  stats.last = now; renderer.info.reset(); };
s.tick = (t, dt) => { measure(performance.now()); city.tick(t, dt); if (++frames === 40) window.ready = true; };
window.city = city; setScene(s); start();
