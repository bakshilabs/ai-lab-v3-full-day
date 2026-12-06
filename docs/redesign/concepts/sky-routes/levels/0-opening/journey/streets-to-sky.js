// The journey that opens Sky Routes: from City Streets, which is finished, past the northern edge of Eco Town and up Tower Road to the foot of the Sky Tower.
// This file is the route; engine.js (a copy of the City Streets engine with shorter times) does the rest. It is used in two ways:
//   journey/index.html runs the journey by itself (alone.js), and the step `arrive` of the level (../level.js) goes on in the very same scene,
//   so that the last picture of the journey is the first picture of the level by construction.
// The town is the shared district of Sky Routes (../../../district/), unchanged, standing at its plot on the world map: its origin is at (-132, -84).
// The bus and the family on its top deck come from City Streets (../../../../city-streets/opening-and-recap/common.js), unchanged.
// EVERY WORD BELOW IS A PLACEHOLDER and is copied from levels/0-opening/BRIEF.md.
import { M, B, blk, group, texBox, tileMat, THREE } from '../../../../level-kit/blocks.js';
import { buildDistrict as buildStreets } from '../../../../city-streets/district/district.js';
import { inPlot as streetsInPlot, kindAt as streetsKind } from '../../../../city-streets/district/layout.js';
import { bus as makeBus, family } from '../../../../city-streets/opening-and-recap/common.js';
import { ecoHome, ecoTree, owner, wx, wz } from '../../../../city-streets/journey/world.js';
import { buildDistrict, districtLook } from '../../../district/district.js';
import { inPlot, COLS, ROWS } from '../../../district/layout.js';
import { makeJourney } from './engine.js';
import { makeCrossers } from './crossers.js';

export const W = {
  label: 'This is a trial of the journey into Sky Routes. Its words are placeholders.',
  done: 'Finished', next: 'Next', you: 'Your family',
  mapT: 'The world map', map: ['You have finished City Streets. Well done! Your family is going to the next town, Sky Routes.'], go: 'Set off for Sky Routes',
  // the brief gives one title and one sentence for everything after the press
  leaveT: 'On the way to Sky Routes', leave: ['Look up! The sky here is busy.'],
  rideT: 'On the way to Sky Routes', ride1: ['Look up! The sky here is busy.'], ride2: ['Look up! The sky here is busy.'], ride3: ['Look up! The sky here is busy.'],
  endT: 'On the way to Sky Routes', end: ['Look up! The sky here is busy.'], again: 'Play again',
};
export const PLACE = { number: 3, town: 'Sky Routes', level: 'Welcome to Sky Routes' };

// ---- where the town stands on the world map ---------------------------------------------------------------------------------------------------
// The brief's origin (-132, -84) is exactly the plot of 'sky' on the world map: the map's square (ix, iz) is the town's square (ix + 11, iz + 31).
export const OFF = [-132, -84];
export const toWorld = (x, y, z) => [x + OFF[0], y, z + OFF[1]];
const keepSky = (c, r) => c >= 0 && c < COLS && r >= 0 && r < ROWS && (inPlot(c, r) || (owner(c - 11 + 0.5, r - 31 + 0.5) || {}).id === 'sky');

// ---- the look: the Sky Routes day look at 9:00 for the whole ride ---------------------------------------------------------------------------------
export const LOOK = districtLook({ time: 9, view: 'street' });
const ONE = { sky: LOOK.sky, haze: LOOK.haze, sunColour: LOOK.sunColour, sunPower: LOOK.sunPower, lightPower: LOOK.lightPower, bloom: LOOK.bloom };
const LOOKS = { mapHaze: 0.00035, from: ONE, to: ONE };

// ---- the route ----------------------------------------------------------------------------------------------------------------------------------
// The bus leaves City Streets on its westbound lane just past the bridge, takes the short road to Eco Town's eastern ring road, goes round the north-east
// corner of Eco Town, west along its northern road to the road north, and then straight north into Sky Routes up Tower Road to the bus stop at (16.5, -12)
// in the town. See QUESTIONS.md: the brief's start (-115.5, -10.5) is on Eco Town's ring road, not in City Streets, so the way is longer than the brief's.
export const STOP = [-55.5, 5.4];
// The two westward stretches lean north by 0.01 so that their heading is just under +PI and never -PI: the engine averages two headings for the camera,
// and -PI beside PI / 2 would swing the camera behind the bus on the corners.
export const PATH = [[-52.5, 1.5], [-79.5, 1.49], [-79.5, -10.5], [-115.5, -10.51], [-115.5, -96]];
// the last view, in the town's positions eye (19, 6.5, 6), looking at (12, 20, -18), field of view 56
export const END_TOWN = { eye: [19, 6.5, 6], at: [12, 20, -18], fov: 56, sunAt: [14, -14] };
const END = { eye: toWorld(...END_TOWN.eye), at: toWorld(...END_TOWN.at), fov: 56, sunAt: [END_TOWN.sunAt[0] + OFF[0], END_TOWN.sunAt[1] + OFF[1]] };

// the squares of the map that the two districts draw themselves: the map lays only plain ground or water under them
const modelled = (ix, iz) => { if (keepSky(ix + 11, iz + 31)) return 'land';
  const c = ix - 12, r = iz + 17; if (!streetsInPlot(c, r)) return null; const k = streetsKind(c, r); return k === 'river' || k === 'bridge' ? 'river' : 'land'; };
// Eco Town's homes and trees keep out of the squares of the Sky Routes plot, and out of the strip beside the road north where this file puts its own
const clear = [[-129, -27, -103, -15], [-124, -19, -72, -2], [-90, -19, -70, 9]];   // the plot of Sky Routes, and either side of the bus's way through the corner of Eco Town, so that the camera of the ride never goes into a tree or a home
for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (keepSky(c, r)) { const o = owner(c - 11 + 0.5, r - 31 + 0.5); if (o && o.id === 'eco') { const x = (c - 14) * 6 + OFF[0], z = (r - 11) * 6 + OFF[1]; clear.push([x - 3, z - 3, x + 3, z + 3]); } }

export function buildJourney({ tell = () => {}, onTick = null } = {}) {
  const J = makeJourney({ from: 'roads', to: 'sky', done: ['eco', 'roads'], place: PLACE, label: W.label, words: W, tell,
    looks: LOOKS, sunDir: LOOK.sun, map: { at: [-120, 0, -80], dist: 450, el: 66, fov: 40 }, mapHalf: 340, stop: STOP, path: PATH, turn: 6, end: END,
    signs: { roads: [30, 40, -62], eco: [-150, 30, -4], power: [-330, 26, -34], sky: [-250, 30, -150], fest: [-81, 22, -40], resc: [-70, 18, 56], surp: [-215, 16, 58], inv: [-38, 18, -146], rock: [34, 30, -162], port: [52, 24, 50], wild: [-140, 24, 70], robot: [-330, 20, 50] },
    modelled, clear });
  const g = J.g, s = J.s;
  s.hemi.color.set(LOOK.skyLight); s.hemi.groundColor.set(LOOK.groundLight);

  // ---- the world map: the old picture of Sky Routes (a control tower and a pad) gives way to the town itself, and Festival Frenzy's big top moves
  // off the town's plot on to the squares that the map still gives to Festival Frenzy (see QUESTIONS.md)
  J.world.marks.sky.visible = false;
  J.world.marks.fest.position.set(-81, 0, -36);

  // ---- City Streets, finished: the shared district as the child left it ---------------------------------------------------------------------------
  const streets = buildStreets(g, { better: 1, stops: false });
  // as in the City Streets journey: the great sheets of ground, the river that runs on for ever, the far hills and the few homes west of the river are
  // put out of sight, because on the world map they would cover the other towns; and here also whatever of it lies north of its plot, under Sky Routes
  for (const m of streets.group.children) { const big = m.isMesh && (m.scale.x >= 46 || m.scale.z >= 500 || (m.geometry.parameters && m.geometry.parameters.width >= 500)), glint = m.isMesh && m.scale.x === 3.2 && m.scale.z === 0.5 && (m.position.z < -36 || m.position.z > 170);
    if (big || glint || (m.position.x < -70.6 && m.position.y < 12) || m.position.z < -66) m.visible = false; }

  // ---- Sky Routes: the shared district at 9:00, no pads, people on ------------------------------------------------------------------------------
  const sky = group(g, OFF[0], 0, OFF[1]);
  const town = buildDistrict(sky, { hour: 9, minute: 0, people: true, pads: [] });
  // its land beyond the plot (four great sheets of grass) and its far hills would cover the world map, so they are put out of sight
  for (const m of town.group.children) { const big = m.isMesh && (m.scale.x >= 300 || m.scale.z >= 300 || (m.geometry && m.geometry.parameters && (m.geometry.parameters.width >= 300 || m.geometry.parameters.depth >= 300)));
    const far = Math.hypot(m.position.x, m.position.z) > 200 && m.position.y < 20; if (big || far) m.visible = false; }
  // its ground picture covers a rectangle; the squares of that rectangle which belong to another town on the map are made clear, so the map shows through
  { const gr = town.group.children.find((m) => m.isMesh && m.geometry.type === 'PlaneGeometry' && m.geometry.parameters.width === COLS * 6 && m.material.map);
    if (gr) { const cv = gr.material.map.image, k = cv.getContext('2d'), px = cv.width / COLS; for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (!keepSky(c, r)) k.clearRect(c * px, r * px, px, px); gr.material.map.needsUpdate = true; } }

  // ---- beside the road north: open fields on both sides with a line of trees, and the last homes of Eco Town behind the bus -------------------------
  const FIELD = ['#b9dc7a', '#a6d06a'];
  const field = (x1, z1, x2, z2) => { for (let x = x1, i = 0; x < x2 - 0.01; x += 2, i++) blk(g, x + 1, (z1 + z2) / 2, 2, z2 - z1, 0.02, 0.05, FIELD[i % 2], { shadow: false, mat: M(FIELD[i % 2], { raw: true }) }); };
  // in the town's positions: west of Tower Road from x = -2 to 13 and east of it from 23 to 35, between Festival Road and the edge of the plot
  for (const [x1, z1, x2, z2] of [[-2, 41, 13, 55], [23, 41, 35, 52]]) field(x1 + OFF[0], z1 + OFF[1], x2 + OFF[0], z2 + OFF[1]);
  for (let z = 41; z <= 56; z += 3.5) { ecoTree(g, 13.6 + OFF[0], z + OFF[1], 1.0, Math.round(z)); ecoTree(g, 22.4 + OFF[0], z + OFF[1], 1.0, Math.round(z) + 3); }
  // the last homes of Eco Town, just north of its northern road, on either side of the road north
  [[-124.5, -20, 0], [-106.5, -21, 2]].forEach(([x, z, i]) => ecoHome(g, x, z, i, { turn: i ? -Math.PI / 2 : Math.PI / 2 }));
  [[-127.5, -25.5, 1.3], [-121, -25, 1.1], [-103, -26, 1.2], [-109.5, -16.5, 1.0]].forEach(([x, z, k], i) => ecoTree(g, x, z, k, i + 5));

  // ---- the bus and the family -----------------------------------------------------------------------------------------------------------------
  const theBus = makeBus(g, PATH[0][0], PATH[0][1], Math.PI);
  const POSES = {
    wait: { heads: [0, 0, 0] },
    ride1: { heads: [0.6, -0.35, -0.6], arms: [['up', 'down'], ['up', 'up'], ['down', 'up']], glad: true },        // waving goodbye to City Streets, faces to the camera
    ride2: { heads: [-0.25, 0, 0.25], arms: [['down', 'up'], ['up', 'up'], ['up', 'down']], glad: true, up: true },  // pointing up at the drones
    ride3: { heads: [0.2, 0.05, -0.2], arms: [['down', 'down'], ['down', 'up'], ['down', 'down']], glad: true, up: true },
  };
  POSES.end = POSES.ride3;
  const vehicle = { group: theBus, seats: [[3.35, 2.83, 0], [3.35, 2.83, -0.74], [3.35, 2.83, 0.74]], on: false,
    pose(name) { const p = POSES[name] || POSES.wait; family(theBus, p); for (const f of theBus.fam) { f.visible = vehicle.on; if (p.up && f.head) f.head.rotation.x = -0.4; } },
    riders(on) { vehicle.on = on; for (const f of theBus.fam) f.visible = on; } };

  // the camera of the ride: the family's faces for the first 3 seconds (u up to 0.375), then round and behind and above the bus as it drives north
  const RIG = [
    { u: 0, ang: 12, rad: 9.7, up: 2.7, at: [3.35, 3.4, 0], fov: 40 },
    { u: 0.12, ang: 20, rad: 9.4, up: 4.2, at: [3.35, 3.75, 0], fov: 36 },
    { u: 0.3, ang: 30, rad: 9.2, up: 4.6, at: [3.35, 3.75, 0], fov: 36 },
    { u: 0.375, ang: 40, rad: 9.0, up: 5.0, at: [3.35, 3.8, 0], fov: 38 },
    { u: 0.5, ang: 125, rad: 11, up: 8, at: [8, 5, 0], fov: 46 },
    { u: 0.64, ang: 165, rad: 14, up: 9, at: [26, 9, 0], fov: 52 },
    { u: 0.8, ang: 170, rad: 17, up: 8, at: [22, 14, -2], fov: 55 },
    { u: 1, ang: 172, rad: 18.2, up: 6.5, at: [6, 20, -4.5], fov: 56 },
  ];

  // the clouds of the town are kept out of the map and the dive, and come in with the ride
  const crossers = makeCrossers(sky);
  let api = null;
  api = J.run({ vehicle, rig: RIG, lookAlong: () => 0, tick: (t, dt) => { town.tick(t); const T = api ? api.T : 0, st = api ? api.stage : 'map';
    for (const c of town.clouds.list) c.p.visible = st !== 'map' && st !== 'dive'; crossers.at(T, t); if (onTick) onTick(t, dt, T, st); } });
  s.scene.fog.color.set(LOOK.hazeColour);     // the same haze colour as the town's own look, so the hand-over to the level does not change it
  return { J, api, s, g, sky, town, streets, theBus, vehicle, POSES, crossers, END, OFF };
}
