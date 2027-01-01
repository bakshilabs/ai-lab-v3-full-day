// stand-in.js: for checking only, and never part of the game. play-check.mjs gives this file to the page in the place of the kit's place.js while the place
// has not been baked yet. It is a bare bank of grey blocks under an even light, with the same cameras, so that the game's own code can be tried with the mouse.
// What it shows says nothing about how the place looks.
import { THREE } from '/concepts/level-kit/stage.js';
import { setLook } from '/concepts/careers-chapter/shell/look.js';
import { Light } from '/concepts/careers-chapter/place/light.js';
import { airPicture } from '/concepts/careers-chapter/place/read.js';
import { height } from '/concepts/climate-resilience-city/town/wharf/layout.js';

const CAMERAS = { main: [[-17.6, 2.8, 0.9], [-1.5, 0.35, -3.9], 42], river: [[0, 2.1, 11.5], [0, 1.15, -5], 46] };
for (let i = 1; i <= 5; i++) {
  const x = -15.5 + (i - 1) * 6.2;
  CAMERAS[`walk${i}`] = [[x, 2.72, -7.6], [x + 7.2, 0.55, -2.4], 46];
}
const state = (level, key) => {
  const size = [2, 2, 2], air = () => airPicture(new Uint8Array(32).fill(level), size);
  return { air: [air(), air()], grid: { encode: [1, 2.2], low: [-18, 0.25, -12], high: [18, 3.25, 3], size }, key: { from: [0.66, 0.62, 0.41], colour: [1, 0.9, 0.76], power: key }, lamps: [], shineRef: 0.3 };
};

export const nextPlace = () => {};
export const showStill = () => ({ leave: async () => {} });
export async function loadPlace(stage, url, { camera = 'main' } = {}) {
  const scene = new THREE.Scene();
  const states = { sun: state(150, 3), overcast: state(130, 0.3) };
  const place = { stage, scene, states, cameras: CAMERAS, things: {}, ticks: [], row: { room: { at: [0, 2.6, -2], low: [-60, -2, -60], high: [60, 40, 60] } } };
  const light = new Light(place);
  Object.assign(place, {
    light,
    s: { scene, picks: [], plates: [], still: true, eye: [0, 1, 4], at: [0, 1, 0], fov: 40, tick(t, dt) { for (const f of place.ticks) f(t, dt); light.tick(); } },
    every(f) { place.ticks.push(f); return f; },
    async fetchState(name) { return states[name]; },
    pair(a, b, k) { light.set(a, b, k); },
    between(a, b, k) { light.mix(a, b, k); },
    camera(name) { return place.view(name, name, 0); },
    view(from, to, k) {
      const mix = (a, b) => a.map((v, i) => v + (b[i] - v) * k), eye = mix(CAMERAS[from][0], CAMERAS[to][0]), at = mix(CAMERAS[from][1], CAMERAS[to][1]);
      Object.assign(place.s, { eye, at, fov: CAMERAS[from][2] + (CAMERAS[to][2] - CAMERAS[from][2]) * k });
      place.s.camera = (cam) => {
        cam.position.fromArray(eye);
        cam.up.set(0, 1, 0);
        cam.lookAt(...at);
        cam.near = 0.05;
        cam.far = 300;
        cam.fov = place.s.fov;
      };
      return place;
    },
  });
  setLook(place.s, { ao: 0, bloom: 0.04 });
  scene.background = new THREE.Color('#9fc4e2');
  light.now = 'sun';
  light.set(states.sun, states.sun, 0);
  const grey = (c) => light.surface(new THREE.MeshStandardMaterial({ color: c, roughness: 0.85 }));
  const box = (x, y, z, w, h, d, c, parent = scene) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d).translate(0, h / 2, 0), grey(c));
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  };
  const ground = new THREE.PlaneGeometry(66, 16, 2, 160), p = ground.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const z = -(p.getY(i) + 8);
    p.setXYZ(i, p.getX(i) + 9, height(z), z);
  }
  ground.computeVertexNormals();
  scene.add(new THREE.Mesh(ground, grey('#8f8a80')));
  box(9, -1.5, -0.2, 66, 1.9, 0.4, '#77736b');
  for (let i = 0; i < 9; i++) box(-34 + i * 8, 1.2, -20, 7, 6 + (i % 3), 6, ['#e9dcc2', '#b5674c', '#dfe6ea'][i % 3]);
  const stock = (name) => {
    const g = new THREE.Group();
    scene.add(g);
    place.things[name] = g;
    return g;
  };
  ['tree-a', 'tree-b', 'tree-c'].forEach((n, i) => {
    const g = stock(n);
    box(0, 0, 0, 0.18, 1.8, 0.18, '#6d5140', g);
    const leaves = new THREE.Mesh(new THREE.IcosahedronGeometry(1.2, 1).translate(0, 2.7, 0), light.surface(new THREE.MeshStandardMaterial({ color: ['#55803a', '#6d9440', '#4c7445'][i], alphaTest: 0.5, side: THREE.DoubleSide })));
    g.add(leaves);
  });
  const bench = stock('bench');
  box(0, 0.42, 0, 1.7, 0.06, 0.45, '#b99a78', bench);
  box(0, 0.5, -0.3, 1.7, 0.5, 0.05, '#b99a78', bench);
  const lamp = stock('lamp');
  box(0, 0, 0, 0.09, 3.2, 0.09, '#31424a', lamp);
  stock('river');
  place.camera(camera);
  return place;
}
