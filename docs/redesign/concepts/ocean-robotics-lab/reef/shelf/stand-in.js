// stand-in.js: plain shapes in the place of the Blender shelf, for trying the mouse play before the shelf is baked (index.html?stand-in). It is never shown to a child.
// It answers as the object of careers-chapter/place/place.js does, and it uses the kit's own light and shaders with one even light instead of a baked one.
import { THREE } from '../../../level-kit/stage.js';
import { Light, fixedSurface } from '../../../careers-chapter/place/light.js';
import { CAMERAS, CORALS, DOCK, HEAD, HUB, ROCKS, SUN, height } from './layout.js';

export async function standIn(stage) {
  const scene = new THREE.Scene();
  const ticks = [], things = {};
  const place = { stage, scene, things, url: '', row: {}, ticks, every(f) { ticks.push(f); return f; } };
  const even = (r, g, b) => {
    const t = new THREE.Data3DTexture(new Uint8Array([r, g, b, 255]), 1, 1, 1);
    t.needsUpdate = true;
    return t;
  };
  const from = new THREE.Vector3(...SUN.from).normalize();
  const state = {
    air: [even(200, 225, 235), even(150, 165, 150)], shineRef: 0.4, lamps: [], key: { from: from.toArray(), colour: [1, 0.95, 0.82], power: SUN.power },
    grid: { encode: [0.6, 2], low: [-8, 0, -11], high: [8, 5, 5], size: [1, 1, 1] },
  };
  place.light = new Light(place);
  place.light.set(state, state, 0);
  place.light.now = 'day';

  const s = place.s = { scene, picks: [], plates: [], still: true, minAspect: 1.6, eye: [0, 1, 4], at: [0, 1, 0], fov: 40 };
  s.tick = (t, dt) => {
    ticks.forEach((f) => f(t, dt));
    place.light.tick();
  };
  place.camera = (name) => {
    const c = CAMERAS.find((row) => row.name === name);
    Object.assign(s, { camera: null, eye: [...c.eye], at: [...c.at], fov: c.fov });
    return place;
  };

  const room = new THREE.Scene();
  room.background = new THREE.Color(0.14, 0.42, 0.5);
  scene.environment = new THREE.PMREMGenerator(stage.renderer).fromScene(room).texture;

  // the fixed things: their light is one even number for each corner, with the sun where the surface is turned to it
  const light = { value: new THREE.Vector2(3, 1) };
  function fixed(geometry, colour, M) {
    const g = geometry.index ? geometry.toNonIndexed() : geometry;
    g.applyMatrix4(M);
    const n = g.attributes.normal, a = new Float32Array(n.count * 4);
    for (let i = 0; i < n.count; i++) {
      const sun = Math.max(0, n.getX(i) * from.x + n.getY(i) * from.y + n.getZ(i) * from.z) * SUN.power / Math.PI, soft = 0.24 + 0.12 * n.getY(i);
      a.set([(sun + soft) / 3, (sun * 0.95 + soft * 1.2) / 3, (sun * 0.82 + soft * 1.3) / 3, 1], i * 4);
    }
    g.setAttribute('lightA', new THREE.BufferAttribute(a, 4));
    g.setAttribute('lightB', g.attributes.lightA);
    const m = new THREE.MeshStandardMaterial({ color: colour, roughness: 0.75 });
    scene.add(new THREE.Mesh(g, fixedSurface(m, { ...place.light.u, openA: light, openB: light }, { corners: true })));
  }
  const ground = new THREE.PlaneGeometry(70, 70, 200, 200).rotateX(-Math.PI / 2);
  for (let i = 0, p = ground.attributes.position; i < p.count; i++) {
    p.setY(i, height(p.getX(i), p.getZ(i)));
  }
  ground.computeVertexNormals();
  fixed(ground, '#e6cfa0', new THREE.Matrix4());
  const COLOUR = { amber: '#e0a040', gold: '#e8c060', purple: '#8a60d0', rose: '#e06a90', red: '#e05a30', teal: '#3fb8a0', blue: '#5a8ae8', green: '#90b040', cream: '#e8d8b0', plum: '#b04a90', '': '#9a60c8' };
  const ball = (r, at) => [new THREE.IcosahedronGeometry(r, 3), new THREE.Matrix4().setPosition(...at)];
  for (const [, x, z, size] of ROCKS) {
    const [g, M] = ball(size * 0.6, [x, height(x, z), z]);
    fixed(g, '#9a9088', M);
  }
  for (const [, colour, x, z, wide] of CORALS) {
    const [g, M] = ball(wide * 0.45, [x, height(x, z) + wide * 0.3, z]);
    fixed(g, COLOUR[colour], M);
  }

  // the live things, with a glowing window where the real ones have one
  const live = (name, at, parts) => {
    const g = things[name] = new THREE.Group();
    g.position.set(...at);
    for (const [geometry, colour, x, y, z] of parts) {
      const glows = colour === 'glow';
      const m = glows ? new THREE.ShaderMaterial({
        uniforms: { colourA: { value: new THREE.Color(2.2, 1.5, 0.7) }, colourB: { value: new THREE.Color(2.2, 1.5, 0.7) } },
        vertexShader: 'void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: 'uniform vec3 colourA; void main() { gl_FragColor = vec4(colourA, 1.0); }',
      }) : new THREE.MeshStandardMaterial({ color: colour, roughness: 0.4 });
      const mesh = new THREE.Mesh(geometry, m);
      mesh.position.set(x, y, z);
      g.add(mesh);
    }
    scene.add(g);
    place.light.live(g, { on: at[1] });
  };
  const { CylinderGeometry: Round, SphereGeometry: Ball, BoxGeometry: Box } = THREE;
  live('hub', [HUB[0], height(...HUB), HUB[1]], [[new Round(0.95, 1, 1.15, 32), '#eceff0', 0, 0.57, 0], [new Round(0.5, 1, 0.25, 32), '#e4503a', 0, 1.27, 0], [new Round(0.25, 0.25, 0.1, 24).rotateX(Math.PI / 2), 'glow', 0, 0.7, 0.95]]);
  live('dock', [DOCK[0], height(...DOCK), DOCK[1]], [[new Box(1.25, 0.25, 1.5), '#aab6bc', 0, 0.12, 0], [new Round(0.2, 0.2, 0.5, 20).rotateZ(Math.PI / 2), '#ff6a12', 0, 0.5, -0.86]]);
  live('dome', [0, 0, 0], [[new Ball(1.2, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), '#eceff0', 0, 0.5, 0], [new Round(1.25, 1.3, 0.5, 40), '#1f9e98', 0, 0.25, 0], [new Round(0.43, 0.43, 0.1, 28).rotateX(Math.PI / 2), 'glow', 0, 0.9, 1.15]]);
  live('mast', [0, 0, 0], [[new Round(0.37, 0.4, 0.1, 28), '#2a343b', 0, 0.05, 0], [new Round(0.05, 0.06, 1.75, 16), '#eceff0', 0, 0.92, 0]]);
  live('mast-head', [0, HEAD.up, 0], [[new Round(0.16, 0.19, 0.36, 28).rotateX(-Math.PI / 2), '#e4503a', 0, 0, 0.02]]);
  live('fish', [0, 0, 0], [[new Ball(0.5, 20, 12).scale(0.28, 0.62, 1), '#3f7fd8', 0, 0, 0], [new Box(0.04, 0.5, 0.18), '#f2c230', 0, 0, -0.5]]);
  place.camera('main');
  return place;
}
