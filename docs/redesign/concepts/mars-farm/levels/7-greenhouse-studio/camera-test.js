// The one test picture of the floor and the camera that ../../dome/ANSWERS.md asks for before anything else of this level is built. It is not the level.
//   camera-test.html?rows=5   the horizon in row 110 and the near edge of the floor in row 500; the spacing of the rows is the one that makes the farthest tile as deep as it can be
import { part, L, D, HEX, QS, group, canvas } from '../shared/kit.js';
import { box, cyl } from '../../dome/mats.js';
import { studioPlant } from '../../dome/plants.js';
import { dibber } from '../../dome/dibber.js';
const n = Number(QS.get('rows') || 5), HOR = 110, NEAR = Number(QS.get('near') || 500) - HOR, P = part({ id: 'studio', name: 'Mars Greenhouse Studio', time: 'sunset', title: false, garden: false, glass: false, shots: { main: L.shot({ eye: [0, 3.3, 5.2], yaw: 0, hor: HOR, fov: 38 }) } }), { rig, R, s } = P;
const k = 1 / Math.sqrt(n * (n - 1)), Y = (j) => HOR + NEAR / (1 + k * j), a = R.onHeight(200, Y(0), 0), b = R.onHeight(1080, Y(0), 0), w = (b[0] - a[0]) / 8, z = (j) => R.onHeight(640, Y(j), 0)[2], gx = (i) => a[0] + (i + 0.5) * w, gz = (j) => (z(j) + z(j + 1)) / 2, S0 = L.STUDIO, mid = (z(0) + z(n)) / 2, big = 1.75;
const place = group(rig, 0, 0, mid); D.floor(place, S0.r * big, 16); D.glass(place, { ...S0, r: S0.r * big, h: S0.h * 1.5 }, { op: 0.08, dust: 0.12, t: 0.13 }); D.outside(s.scene, { hole: S0.r * big + 0.3, colour: HEX, airlock: false, plotAt: [-S0.x, -S0.z], solarAt: [-24, 0, -22], melter: false, mast: false });
for (let i = 0; i < 8; i++) for (let j = 0; j < n; j++) box(rig, gx(i), 0.02, gz(j), w * 0.95, 0.03, (z(j) - z(j + 1)) * 0.95, (i + j) % 2 ? '#e3eae6' : '#b9c8c4');
[['tomato', 1, n - 1], ['bean', 4, n - 1], ['sunflower', 6, n - 1], ['lettuce', 2, 1], ['pumpkin', 5, 0], ['strawberry', 7, 1]].forEach(([c, i, j], q) => { const g = group(rig, gx(i), 0.03, gz(j)); cyl(g, 0, 0.14, 0, 0.27, 0.19, 0.28, '#f3f4f2', { n: 26 }); cyl(g, 0, 0.3, 0, 0.24, 0.24, 0.02, '#59443d', { n: 22 }); const p = studioPlant(g, c, { grown: 1, health: 8, k: 0.5, seed: q }); (p.root || p).position.y = 0.3; });
P.person('leila', 470, 200, { pose: 'stand', turn: 0.3 }); const q = dibber(rig, { colour: HEX, score: '–' }); P.put(q.root, 850, 110, 8, { k: 0.6 }); P.live(q);
P.start(); P.step('rows'); const f = canvas.getBoundingClientRect().width / 1280; window.sizes = { rows: n, far: [((R.F / Math.hypot(1)) && (1080 - 200) / 8 / (1 + k * (n - 1))), Y(n - 1) - Y(n)], near: [110, Y(0) - Y(1)], onScreen: f, farEdge: Y(n) };
