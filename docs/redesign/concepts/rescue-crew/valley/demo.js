// The demonstration page of the shared valley. It shows how a level uses it: make a scene with the kit, build the valley into it at the level's
// hour, place the level's camera, put the people where the brief puts them, and tick the valley every picture. The people placed here stand where
// each brief's "Place, camera, time and light" puts them; a level places them itself. Nothing here belongs to the valley.
import '../../level-kit/shell.js';
import { newScene, setScene, start, QS, renderer } from '../../level-kit/stage.js';
import { THREE } from '../../level-kit/stage.js';
import { buildValley } from './valley.js';
import { STANDS, PLACES } from './layout.js';
import { alive } from './alive.js';

if (QS.get('band') === '0') document.body.classList.add('noband');
// the seven postcards (DIRECTION.md section 16), one for each level, and three more pictures of the valley
const SHOTS = {
  tower: { cam: 'tower', hour: 6.5, snowfall: 0.15 },          // level 0, The Big Snow
  call: { cam: 'call', hour: 7.5 },                            // level 1, Triage Desk
  carpark: { cam: 'carpark', hour: 10 },                       // level 2, Search Drone: the start, low at the car park
  map: { cam: 'map', hour: 12 },                               // level 3, Resource Board
  override: { cam: 'override', hour: 14.5 },                   // level 4, Override Room
  command: { cam: 'command', hour: 15.6, snowfall: 0.55, open: true }, // level 5, Crisis Command
  yard: { cam: 'yard', hour: 18 },                             // level 6, Lanterns on the Hill
  flying: { cam: 'flying', hour: 10 },                         // level 2 again: the flying camera over the wood
  valley: { cam: 'valley', hour: 9, haze: 0.45 },              // the valley map, the home of the joined game
  evening: { cam: 'valley', hour: 17, snowfall: 0.3, haze: 0.45 },         // the valley in the blue evening, every window and lamp lit
};
const name = SHOTS[QS.get('shot')] ? QS.get('shot') : 'tower', sh = SHOTS[name];
const s = newScene(60);
const V = buildValley(s, { hour: sh.hour, snowfall: sh.snowfall || 0, open: sh.open, people: true, haze: sh.haze ?? 1 });
const C = V.cameras[sh.cam]; V.setCentre([(C.eye[0] + C.at[0]) / 2, (C.eye[2] + C.at[2]) / 2], name === 'valley' || name === 'evening' ? 90 : name === 'flying' ? 45 : 26);
Object.assign(s, { eye: C.eye, at: C.at, fov: C.fov, still: true, minAspect: 1.7 });
const P = V.people, T = V.tally, st = V.st;
// put a person or a machine at [x, y, z, turn] in the station's frame, and show it
const put = (who, [x, y, z, a = 0]) => { who.at(...st(x, y, z)).face(a); who.root.visible = true; return who; };
// put a person or a machine at a world point on the snow
const putW = (who, x, z, a = 0, dy = 0) => { who.at(x, V.groundAt(x, z) + dy, z).face(a); who.root.visible = true; return who; };
const eyeW = () => C.eye;

if (name === 'tower') { const S2 = STANDS.tower; put(P.ife, S2.ife).pose('mug'); P.ife.look(eyeW()); put(T, S2.tally); T.lamps(0); put(V.maple, S2.maple).lie(true); const tl = V.station.telescope.root; tl.position.x = S2.telescope[0]; tl.position.z = S2.telescope[2]; tl.rotation.y = -0.5; }
if (name === 'call') { const S2 = STANDS.call; put(P.sam, S2.sam).pose('write'); P.sam.look(eyeW()); put(T, S2.tally); T.lamps(0); put(V.maple, S2.maple);
  // outside, the plough and the truck stand in the yard with Bo beside them, drinking tea
  put(V.plough, S2.plough); put(V.truck, S2.truck); put(P.bo, S2.bo).pose('mug'); V.station.bayDoors(1); }
if (name === 'carpark') { const cp = PLACES.carPark; putW(P.kofi, cp.x - 0.6, cp.z + 1.2, 1.2); P.kofi.look(eyeW()); putW(V.trundle, cp.x + 1.4, cp.z + 2.6, 1.6); V.trundle.cells(4); putW(V.maple, cp.x + 0.6, cp.z + 2.0, 1.9);
  putW(V.scout, cp.x - 0.2, cp.z + 2.3, 0.8, 1.1); }
if (name === 'flying') { const cp = PLACES.carPark; putW(V.scout, cp.x + 1, cp.z - 4, -1.6, 9); }
if (name === 'map') { const S2 = STANDS.map; for (const n of ['ife', 'bo', 'lin', 'kofi', 'juno']) { put(P[n], S2[n]); P[n].pose('stand'); P[n].look([C.at[0] * 0.5 + C.eye[0] * 0.5, C.at[1], C.at[2] * 0.5 + C.eye[2] * 0.5].map((v, i) => i === 1 ? v : v)); } put(T, S2.tally); T.lamps(2); }
if (name === 'override') { const S2 = STANDS.override; put(T, S2.tally); T.lamps(3); put(P.ife, S2.ife).pose('sit'); P.ife.look(eyeW()); put(V.maple, [0.85, 3.4, 0.45, -2.6]); }
if (name === 'command') { put(P.sam, [-4.4, 0, 0.6, 0.2]).pose('write'); put(P.bo, [4.2, 0, 1.6, -0.4]).pose('hold'); put(P.ife, [-4.6, 3.4, -1.6, 0.4]).pose('point');
  put(P.juno, [7.0, 3.4, 0.6, -0.5]).pose('hold'); put(V.scout, [5.8, 3.95, 0.9, 0.3]); V.scout.root.visible = true; put(T, [-2.6, 0, -1.8, 0.4]); T.lamps(2); put(V.maple, [-6.0, 0, 1.8, 0.8]).lie(true); }
if (name === 'yard') { V.station.brazierOn(true); V.station.door(1); V.lightAll(1); V.lamps(1);
  const b = [0.8, 0, 9.4], ring = STANDS.yard;
  for (const [n, [dx, dz]] of Object.entries(ring)) { const x = b[0] + dx, z = b[2] + dz; put(P[n], [x, 0, z, Math.atan2(b[0] - x, b[2] - z)]); P[n].pose(n === 'sam' ? 'mug' : 'stand'); P[n].look(st(b[0], 1.2, b[2])); }
  put(T, [-1.0, 0, 4.4, 0.1]); T.lamps(0); put(V.trundle, [5.6, 0, 4.3, -0.4]); V.trundle.cells(4); put(V.scout, [-2.6, 1.2, 7.6, 0.3]); put(V.maple, [0.9, 0, 10.6, 3.1]).lie(true); }
if (name === 'evening') { V.lightAll(1); V.lamps(1); }
if (name === 'valley') { V.lightAll(0.6); }

// every thing in the picture answers the pointer, as in a level
alive(s, V, { footprints: name === 'valley' || name === 'evening' });
let frames = 0;
s.tick = (t, dt) => { V.tick(t, dt, new THREE.Vector3(...s.eye)); if (++frames === 40) window.ready = true; };
window.V = V; setScene(s); start();
