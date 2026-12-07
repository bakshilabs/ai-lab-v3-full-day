// The look sample of Riverbend Reserve: the reserve by itself, with its people, animals and machines, and no words.
// demo.html?shot=<name> shows one of the sample views that shoot.mjs saves. Other settings, for trying things by hand:
//   ?look=night  ?weed=grown  ?mist=none|all|brookLanding,C3  ?life=full  ?view=map  ?fps (shows the pictures each second)
// The sample views are not part of the reserve: each level sets its own camera. They follow the cameras in the level briefs.
import { newScene, setScene, start, cam, glide } from '../../level-kit/stage.js';
import { THREE } from './common.js';
import { buildReserve, reserveLook, applyLook } from './reserve.js';
import { buildUnderwater } from './water.js';
import { alive } from './alive.js';
import * as A from './animals.js';
import * as P from './people.js';
import * as M from './machines.js';
const QS = new URLSearchParams(location.search); window.addEventListener('error', () => { window.failed = true; });
// name: [look, view, options]
export const SHOTS = {
  'map-dawn-mist': ['dawn-mist', 'map', { mist: ['brookLanding'] }], 'map-night': ['night', 'map', { mist: ['brookLanding', 'anglersJetty', 'C1', 'C2', 'C3', 'C4', 'C5', 'C6'] }], 'map-dawn-clear': ['dawn-clear', 'map', { mist: ['brookLanding', 'anglersJetty', 'C1', 'C2', 'C3', 'C4', 'C5', 'C6'] }],
  'map-dusk': ['dusk', 'map', { k: 0.4, mist: ['brookLanding', 'anglersJetty', 'C2', 'C3', 'C4', 'C5', 'C6', 'fork', 'otterHolt'] }], 'map-rain': ['rain', 'map', { mist: ['brookLanding', 'anglersJetty', 'C2', 'C3', 'C4', 'C5', 'C6', 'S2', 'S3', 'S4', 'S5'] }],
  'map-after-rain': ['after-rain', 'map', {}], 'map-evening': ['evening-indoors', 'map', {}], 'map-sunset': ['sunset', 'map', {}], 'map-dawn-bright': ['dawn-bright', 'map', { weed: 'none', life: 'full' }],
  'map-mist-half': ['dawn-clear', 'map', { mist: ['brookLanding', 'anglersJetty', 'C3', 'C4'], half: 'kingfisherPool' }],
  // one view from each level's camera, in that level's light
  'l0-ride': ['dawn-mist', 'ride', {}], 'l0-landing': ['dawn-mist', 'landing', { people: { ranger: 'landing', family: 'landingFamily' } }], 'l0-jetty': ['dawn-mist', 'jetty', { people: { angler: 'jettyAngler', ranger: 'jettyRanger' } }],
  'l1-hide-night': ['night', 'hideIn', { people: { ranger: 'hideRanger' }, shutter: 0.9 }], 'l1-hide-dawn': ['dawn-clear', 'hideOut', { shutter: 1 }], 'l1-footbridge': ['dawn-clear', 'footbridgeLow', {}],
  'l2-canoe': ['dusk', 'canoe', { k: 0.2 }], 'l2-canoe-late': ['dusk', 'canoeLate', { k: 0.85 }],
  'l3-deck': ['rain', 'deck', { people: { scientist: 'deckScientist' } }], 'l3-bank': ['rain', 'bankS1', {}], 'l3-bench': ['rain', 'bench', { people: { scientist: 'benchScientist' } }],
  'l4-platform': ['after-rain', 'platform', { people: { ranger: 'platformRanger' } }], 'l4-high': ['after-rain', 'high', {}], 'l4-low': ['after-rain', 'lowPool', {}],
  'l5-room': ['evening-indoors', 'room', { people: { ranger: 'roomA', angler: 'roomB', scientist: 'roomC', family: 'roomD' } }],
  'l6-sunset': ['sunset', 'sunsetJetty', { people: { ranger: 'sunsetRanger', volunteers: 'sunsetVolunteers', angler: 'sunsetAngler', family: 'sunsetFamily' } }],
  'l7-dawn': ['dawn-bright', 'dawnWalk', { weed: 'none', life: 'full', people: { ranger: 'walkRanger', family: 'walkFamily' } }],
  'under-c1': ['dawn-clear', 'C1', {}], 'under-c4': ['dawn-clear', 'C4', {}], 'under-c4-clear': ['dawn-bright', 'C4', { weed: 'none' }],
  'weed-1': ['after-rain', 'weedView', { weed: 1 }], 'weed-3': ['after-rain', 'weedView', { weed: 3 }], 'weed-5': ['after-rain', 'weedView', { weed: 5 }], 'weed-grown': ['after-rain', 'weedView', { weed: 'grown' }], 'weed-patch': ['after-rain', 'weedView', { weed: 'patch' }],
  'animals': ['dawn-clear', 'zoo', { animals: false }], 'animals-2': ['dawn-clear', 'zoo2', { animals: false }], 'animals-3': ['dawn-clear', 'zoo3', { animals: false }], 'otter-mink': ['dawn-clear', 'pair1', { animals: false }], 'vole-rat': ['dawn-clear', 'pair2', { animals: false }], 'people': ['dawn-clear', 'cast', { animals: false }], 'machines': ['dawn-clear', 'kit', { animals: false }],
};
export const VIEWS = {
  map: { eye: [-80, 44, 8], at: [6, -10, 0], fov: 44, haze: 0.25 },
  ride: { eye: [-70, 0.9, 3.4], at: [-30, 0.4, 2.8], fov: 58 }, landing: { eye: [-47, 2.0, 6.5], at: [-39, 1.5, 1.4], fov: 46 }, jetty: { eye: [-19.6, 2.4, 8.3], at: [6, -0.5, 22], fov: 56 },
  hideIn: { eye: [-28.1, 0, 23.4], at: [-20, -1.6, 18.4], fov: 62, inHide: 1.5 }, hideOut: { eye: [-24.6, 0, 21], at: [6, -1, 14], fov: 58, inHide: 1.45 }, footbridgeLow: { eye: [0.8, 0.9, -19.5], at: [1.5, 1.4, -27.3], fov: 50 },
  canoe: { eye: [-4.5, 0.8, -4], at: [1.5, 0.6, -30], fov: 58 }, canoeLate: { eye: [2.2, 0.8, -11], at: [4.5, 0.6, -40], fov: 58 },
  deck: { eye: [-8.9, 2.16, -23.3], at: [-3, -0.2, 8], fov: 58 }, bankS1: { eye: [-2.4, 1.25, -48], at: [4, 0.1, -28], fov: 54 }, bench: { eye: [-9.4, 2.55, -18.4], at: [-7.0, 1.3, -22.4], fov: 50 },
  platform: { eye: [-45.7, 0, 26.6], at: [-10, 0, 17], fov: 56, onOak: 1.3 }, high: { eye: [-66, 96, 7], at: [8, 0, 7], fov: 42, haze: 0.4 }, lowPool: { eye: [16, 2.6, 22], at: [-24, 1.8, 14], fov: 52 },
  room: { eye: [-21, 2.95, -55.0], at: [-21, 2.9, -63], fov: 64 },
  sunsetJetty: { eye: [-19.6, 2.5, 8.2], at: [14, -0.2, 15], fov: 58 }, dawnWalk: { eye: [-17.5, 2.7, 3.2], at: [-6, 0.4, 18], fov: 56 },
  weedView: { eye: [-6, 34, -14], at: [3, 0, 16], fov: 48 },
  // the close-ups stand on a little plinth in the Wildflower Meadow; these eyes are given round the plinth at (0, top, -48) and moved there
  zoo: { eye: [0.1, 1.35, -52.4], at: [0.1, 0.95, -48], fov: 50 }, zoo2: { eye: [0, 1.35, -52.4], at: [0, 0.95, -48], fov: 50 }, zoo3: { eye: [0.15, 1.7, -53.2], at: [0.15, 1.25, -48], fov: 50 },
  pair1: { eye: [0, 1.2, -50.6], at: [0, 0.55, -48], fov: 34 }, pair2: { eye: [0, 0.55, -49.3], at: [0, 0.2, -48], fov: 32 },
  cast: { eye: [0.3, 2.9, -54.6], at: [0.3, 2.4, -48], fov: 50 }, kit: { eye: [0.5, 3.0, -55.2], at: [0.5, 2.0, -48], fov: 58 },
};
const shot = SHOTS[QS.get('shot')] || [QS.get('look') || 'dawn-clear', QS.get('view') || 'map', {}];
const [lookName, viewName, so] = shot;
const L = reserveLook(lookName, { k: +(QS.get('k') ?? so.k ?? 0) }), view = { ...VIEWS[viewName] };
const s = newScene(80); s.minAspect = 1.7; s.still = true; cam.near = 0.15;
const isUnder = viewName === 'C1' || viewName === 'C4';
let R = null;
if (isUnder) { const u = buildUnderwater(s, viewName, { weed: QS.get('weed') || so.weed || 'today' }); Object.assign(s, { eye: u.eye, at: u.at, fov: u.fov });  }
else {
  applyLook(s, L, { centre: view.at ? [view.at[0], view.at[2]] : [0, 0], half: viewName.startsWith('map') || viewName === 'high' ? 140 : 60, haze: view.haze });
  const mistOpt = QS.get('mist') ? (['all', 'none'].includes(QS.get('mist')) ? QS.get('mist') : QS.get('mist').split(',')) : so.cleared || so.mist || 'all';
  R = buildReserve(s, { weed: QS.get('weed') ?? so.weed ?? 'today', cleared: mistOpt, life: QS.get('life') || so.life || 'quiet', animals: so.animals !== false, large: viewName.startsWith('map'), people: so.people || {} });
  applyLook(s, L, { centre: view.at ? [view.at[0], view.at[2]] : [0, 0], half: viewName.startsWith('map') || viewName === 'high' ? 140 : 60, haze: view.haze });
  if (so.half) R.mist.clear(so.half, 0.001).then(() => {});
  if (so.shutter != null) R.buildings.hide.shutter.set(so.shutter); if (viewName === 'room') R.buildings.station.inside(true);
  const H = R.buildings.hide; if (view.inHide) { view.eye[1] = H.floor + view.inHide; view.at[1] = H.floor + view.inHide - 0.1; }
  if (view.onOak) { view.eye[1] = R.oak.platform.y + view.onOak; view.at[1] = 0; }
  const LU = { zoo: () => A.lineUp(s.g, 1), zoo2: () => A.lineUp(s.g, 2), zoo3: () => A.lineUp(s.g, 3), pair1: () => A.pair(s.g, 'otter', 'mink'), pair2: () => A.pair(s.g, 'vole', 'rat'), cast: () => P.lineUp(s.g), kit: () => M.lineUp(s.g) };
  if (LU[viewName]) { const lu = LU[viewName](), gx = -50, gz = -36, top = lu.userData.top ?? 0.6, dy = R.groundAt(gx, gz) + 0.1 - top; lu.position.set(gx, dy, gz + 48); R.clearFlora(gx, gz, 9);
    view.eye = [view.eye[0] + gx, view.eye[1] + dy, view.eye[2] + gz + 48]; view.at = [view.at[0] + gx, view.at[1] + dy, view.at[2] + gz + 48]; }
  Object.assign(s, view);
}
s.tick = (t, dt) => { if (R) R.tick(t, dt); else { A.tickLife && A.tickLife(t, dt); } };
if (R) alive(s, R);
setScene(s); start();
window.reserve = R; window.s = s;
// ready after the first pictures have been drawn; then the pictures each second are measured over three seconds
let n = 0; const t0 = performance.now(); const count = () => { n++; if (n === 30) window.ready = true; if (n < 400) requestAnimationFrame(count); }; requestAnimationFrame(count);
window.measure = () => new Promise((res) => { let f = 0; const a = performance.now(); const k = () => { f++; if (performance.now() - a < 3000) requestAnimationFrame(k); else res(Math.round(f * 1000 / (performance.now() - a))); }; requestAnimationFrame(k); });
