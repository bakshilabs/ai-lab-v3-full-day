// stand.js: FOR BUILDERS ONLY. index.html?stand=1 plays the Studio before Hall 2 has been baked.
//
// It takes only the measured light of the kit's proof room, hides everything of that room, and puts a plain floor, a shelf and machines made of a
// few boxes in its place. It shows whether the activity works. It says nothing about how the hall looks.
import { THREE } from '../../../level-kit/stage.js';
import { loadPlace } from '../../../careers-chapter/place/place.js';
import { CAMERAS, FLOOR, FOLK, GALLERY, HALL, RACK } from '../../works/hall2/layout.js';

export const STAND_STATES = ['morning', 'morning', 'night'];

export async function standIn(stage) {
  const place = await loadPlace(stage, new URL('../../../careers-chapter/place/proof/lantern/web/', import.meta.url).href, { state: 'morning' });
  place.scene.traverse((o) => { if (o.isMesh) { o.visible = false; } });
  place.things = {};
  place.light.u.shine.value = 0;          // the proof room's reflections do not belong here
  place.cameras = Object.fromEntries(Object.entries(CAMERAS).map(([name, c]) => [name, { eye: c.eye, look: c.look, fov: c.fov }]));
  place.camera = (name) => {
    const c = place.cameras[name];
    Object.assign(place.s, { eye: [...c.eye], at: [...c.look], fov: c.fov, camera: null });
    return place;
  };
  const fixed = new THREE.Group();
  const box = (x, y, z, w, h, d, colour) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ color: colour, roughness: 0.6 }));
    m.position.set(x, y, z);
    fixed.add(m);
  };
  const wide = HALL.x1 - HALL.x0;
  const deep = HALL.z1 - HALL.z0;
  box(0, -0.05, (HALL.z0 + HALL.z1) / 2, wide, 0.1, deep, '#d9d6ce');
  box(0, 3, HALL.z0 - 0.1, wide, 6, 0.2, '#e2cfae');
  for (const s of [-1, 1]) {
    box(s * (HALL.x1 + 0.1), 3, (HALL.z0 + HALL.z1) / 2, 0.2, 6, deep, '#e2cfae');
  }
  for (let c = 0; c <= FLOOR.cols; c++) {
    box((c - FLOOR.cols / 2) * FLOOR.square, 0.002, 0, 0.03, 0.004, FLOOR.rows * FLOOR.square, '#8fb3b0');
  }
  for (let r = 0; r <= FLOOR.rows; r++) {
    box(0, 0.002, (r - FLOOR.rows / 2) * FLOOR.square, FLOOR.cols * FLOOR.square, 0.004, 0.03, '#8fb3b0');
  }
  box(0, RACK.y - 0.04, RACK.z, RACK.x1 - RACK.x0, 0.08, RACK.depth, '#e0bd8a');
  const p = GALLERY.landing;
  box((p.x0 + p.x1) / 2, GALLERY.y - 0.05, (p.z + HALL.z1) / 2, p.x1 - p.x0, 0.1, HALL.z1 - p.z, '#e0bd8a');
  box(FOLK.teo.at[0], GALLERY.y + 0.25, FOLK.teo.at[2], 0.36, 0.5, 0.36, '#17857f');
  place.scene.add(fixed);
  place.light.live(fixed, { patch: false });
  // materials of their own colour, which the coloured light of the lamps reads
  place.standFixed = fixed.children;

  const thing = (name, boxes) => {
    const g = new THREE.Group();
    for (const [x, y, z, w, h, d, colour] of boxes) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ color: colour, roughness: 0.4 }));
      m.position.set(x, y, z);
      g.add(m);
    }
    place.scene.add(g);
    place.light.live(g, { patch: false });
    place.things[name] = g;
  };
  const white = '#eef0ec';
  const teal = '#17857f';
  const dark = '#2b2f34';
  const wood = '#e9d2ae';
  thing('printer', [[0, 0.5, 0, 1.3, 0.78, 1, white], [0, 0.055, 0, 1.2, 0.11, 0.9, dark], [0, 0.915, 0.02, 1.36, 0.05, 1.1, wood], [0, 2.08, 0, 1.32, 0.24, 1.02, white],
    ...[-1, 1].flatMap((a) => [-1, 1].map((b) => [a * 0.615, 1.46, b * 0.465, 0.07, 1.04, 0.07, teal]))]);
  thing('printerBed', [[0, -0.02, 0, 0.92, 0.03, 0.78, dark]]);
  thing('printerBar', [[0, 0, -0.045, 1.18, 0.03, 0.06, '#c3c9cc']]);
  thing('printerHead', [[0, 0.175, 0, 0.15, 0.15, 0.13, white], [0, 0.05, 0, 0.03, 0.1, 0.03, dark]]);
  thing('belt', [[0, 0.755, 0, 1.5, 0.05, 0.6, dark], [0, 0.78, 0.31, 1.5, 0.11, 0.035, white], [0, 0.78, -0.31, 1.5, 0.11, 0.035, white],
    ...[-1, 1].flatMap((a) => [-1, 1].map((b) => [a * 0.53, 0.36, b * 0.29, 0.05, 0.72, 0.05, teal]))]);
  thing('arm', [[0, 0.37, 0, 0.4, 0.72, 0.4, white]]);
  thing('armTurn', [[0, 0.13, 0, 0.24, 0.26, 0.26, teal]]);
  thing('armUpper', [[0, 0.36, 0, 0.15, 0.72, 0.15, white], [0, 0.72, 0, 0.18, 0.18, 0.24, teal]]);
  thing('armFore', [[0, 0.31, 0, 0.12, 0.62, 0.12, white], [0, 0.62, 0, 0.14, 0.14, 0.19, teal]]);
  thing('armHand', [[0, 0.1, 0, 0.1, 0.2, 0.1, dark], [0, 0.185, 0, 0.055, 0.036, 0.3, white]]);
  thing('armFingerA', [[0, 0.29, -0.115, 0.045, 0.15, 0.022, dark]]);
  thing('armFingerB', [[0, 0.29, 0.115, 0.045, 0.15, 0.022, dark]]);
  return place;
}
