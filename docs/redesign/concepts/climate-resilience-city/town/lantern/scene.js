// scene.js: the live things of the Lantern Room: three block people and the Twin on its table.
// The kit's view.html loads it with scene=…, and a level can call the same function. ?people=none leaves the room empty, for the measurement against the Cycles still.
import { THREE } from '../../../level-kit/stage.js';
import { person } from '../../../careers-chapter/place/folk.js';
import { BRIDGE, H, HOUSE, OFFICE, W, at, cover, ground, isWater } from '../layout.js';
import { LOOKS } from '../looks.js';

// the table of the room (blender/room.py): squares of 12 centimetres, and how high a step of half a metre is
const PITCH = 0.1215, Y0 = 0.668, UP = 0.036;
const gx = (x) => (x - (W - 1) / 2) * PITCH, gz = (y) => (y - (H - 1) / 2) * PITCH;
// what covers a square, by the letters of ../layout.js
const TONE = { R: '#e4e2dc', p: '#d6d1c8', r: '#c4bcb1', g: '#dde2d0', t: '#d0dcc6', m: '#dfe5da', b: '#dfe8e8' };
const ROOFS = { bakery: '#d8643c', health: '#3f7fc2', school: '#8361b0', heron: '#c4455a', pump: '#4f8a4b' };
const FIRS = ['#5f9058', '#4d8050', '#78a064'];

/** Many boxes or cones of one colour each, drawn at once. rows: [x, y, z, width, height, depth, colour]. y is the foot. */
function many(place, geometry, rows, { rough = 0.55, turn } = {}) {
  const material = place.light.surface(new THREE.MeshStandardMaterial({ roughness: rough }));
  const mesh = new THREE.InstancedMesh(geometry, material, rows.length);
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), c = new THREE.Color();
  rows.forEach(([x, y, z, w, h, d, colour], i) => {
    Q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), turn ? turn(i) : 0);
    mesh.setMatrixAt(i, M.compose(new THREE.Vector3(x, y, z), Q, new THREE.Vector3(w, h, d)));
    mesh.setColorAt(i, c.set(colour));
  });
  mesh.frustumCulled = false;
  return mesh;
}

/** The Twin: the model town of wooden pins. It is made by the game, because its pins move and carry water. */
export function twin(place) {
  const box = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0);
  const g = new THREE.Group();
  const pins = [], houses = [], roofs = [], firs = [], trunks = [];
  const top = (x, y) => Y0 + Math.max(0, ground[at(x, y)] / 0.5) * UP;
  const special = new Map(Object.entries(HOUSE).map(([name, [x, y]]) => [at(x, y), name]));
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = at(x, y);
    if (isWater[i]) continue;
    const t = top(x, y), low = Y0 - 0.012;
    pins.push([gx(x), low, gz(y), PITCH - 0.004, t - low, PITCH - 0.004, TONE[cover[i]] || TONE.g]);
    const name = special.get(i);
    if (name || cover[i] === 'r' || cover[i] === 'R') {
      const high = name ? 0.075 : 0.045 + ((x * 7 + y * 13) % 5) * 0.006, wide = PITCH * (name ? 0.74 : 0.6);
      houses.push([gx(x), t, gz(y), wide, high, wide * 0.8, '#f2eee6']);
      roofs.push([gx(x), t + high, gz(y), wide * 1.08, 0.038, wide * 0.92, name ? ROOFS[name] : '#a99c8e']);
    } else if (cover[i] === 't') {
      for (const [dx, dz, s] of [[-0.028, -0.02, 1], [0.03, 0.012, 0.8], [-0.006, 0.036, 0.9]]) {
        trunks.push([gx(x) + dx, t, gz(y) + dz, 0.007, 0.022, 0.007, '#8a6a4c']);
        firs.push([gx(x) + dx, t + 0.016, gz(y) + dz, 0.042 * s, 0.085 * s, 0.042 * s, FIRS[(x + y) % 3]]);
      }
    }
  }
  // the flood office, and Town Bridge over the river
  houses.push([gx(OFFICE[0]), top(...OFFICE), gz(OFFICE[1]), PITCH * 0.5, 0.15, PITCH * 0.5, '#e9e4da']);
  for (let y = 0; y < H; y++) if (isWater[at(BRIDGE, y)]) pins.push([gx(BRIDGE), Y0 + 0.028, gz(y), PITCH * 0.62, 0.014, PITCH + 0.002, '#d6d1c8']);
  const roof = new THREE.CylinderGeometry(0.01, 0.707, 1, 4, 1).rotateY(Math.PI / 4).translate(0, 0.5, 0);
  g.add(many(place, box, pins, { rough: 0.62 }), many(place, box, houses), many(place, roof, roofs), many(place, new THREE.ConeGeometry(0.5, 1, 9).translate(0, 0.5, 0), firs), many(place, box, trunks));
  // the river: one clear blue sheet that shows the window
  const water = new THREE.Mesh(new THREE.PlaneGeometry(W * PITCH, H * PITCH).rotateX(-Math.PI / 2), place.light.surface(new THREE.MeshStandardMaterial({ color: '#4f9dae', roughness: 0.08 })));
  water.position.y = Y0 - 0.006;
  g.add(water);
  g.name = 'twin';
  place.scene.add(g);
  return g;
}

export async function scene(place, stage, words) {
  if (words.get('people') === 'none') {
    Object.values(place.things).forEach((thing) => { thing.visible = false; });
    return {};
  }
  twin(place);
  const kwesi = person(place, LOOKS.kwesi, { at: [-0.25, 0, -1.42], turn: 0.08 });
  kwesi.lean(0.34).look([0.3, 0.7, 0.3]).reach('L', [-0.66, 0.7, -0.98]).reach('R', [0.2, 0.7, -0.98]);

  const marisol = person(place, LOOKS.marisol, { at: [-1.98, 0, -0.55], turn: 1.15 });
  marisol.look([-0.4, 0.72, 0.1]).reach('R', [-1.48, 1.02, -0.5]);

  const cedric = person(place, LOOKS.cedric, { at: [2.12, 0, -0.9], turn: -0.9 });
  cedric.look([-0.2, 1.4, -1.3]).mood('calm');
  return { kwesi, marisol, cedric };
}
