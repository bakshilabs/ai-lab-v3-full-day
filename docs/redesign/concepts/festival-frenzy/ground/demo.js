// The demonstration page of the shared ground and the maker of its eight postcards (DIRECTION.md section 15): one picture from each level's camera
// at that level's time, with the people and Tip standing where the brief puts them, and one of the home view. A level places its own people;
// what is placed here only shows that the ground meets each brief's sizes. ?shot= one of: opening, lineup, routes, bubble, viral, fake, finale, home.
import '../../level-kit/shell.js';
import { newScene, setScene, start, QS } from '../../level-kit/stage.js';
import { THREE, M, G, group, box, slab, cyl, hash } from './mats.js';
import { buildGround } from './ground.js';
import { CAMERAS, cellX, cellZ, KINDS } from './layout.js';
import { named, visitor, dog } from './folk.js';
import { tipBot } from './tipbot.js';
import { buildModel } from './model.js';
import { crowdPlan, buildCrowd } from './crowd.js';
import { performer } from './acts.js';

const SHOT = CAMERAS[QS.get('shot')] ? QS.get('shot') : 'opening', C = { ...CAMERAS[SHOT] };
const s = newScene(40, { haze: 0 });
const emblem = SHOT === 'opening' || SHOT === 'home' ? null : 'kite';
const ground = buildGround(s, { hour: C.hour, emblem, banners: SHOT === 'home' });
const R = ground.root, moving = [];
const add = (x) => { moving.push(x); return x; };
// a place on the ground in front of the camera: d units ahead (along the ground), at nx across the picture (-1 left edge, 1 right edge)
const basis = () => { const f = new THREE.Vector3(C.at[0] - C.eye[0], 0, C.at[2] - C.eye[2]).normalize(), r = new THREE.Vector3(-f.z, 0, f.x), ht = Math.tan(C.fov * Math.PI / 360) * (16 / 9); return { f, r, ht }; };
const spot = (d, nx) => { const { f, r, ht } = basis(); return [C.eye[0] + f.x * d + r.x * nx * ht * d, C.eye[2] + f.z * d + r.z * nx * ht * d]; };
const toEye = (x, z) => Math.atan2(C.eye[0] - x, C.eye[2] - z);
const put = (p, [x, z], y = 0, turn = 0, look = true) => { p.at(x, y, z); p.face(toEye(x, z) + turn); if (look && p.look) p.look([C.eye[0], C.eye[1], C.eye[2]]); return p; };
const person = (n, extra) => add(named(R, n, extra));
const tip = (o = {}) => add(tipBot(R, { emblem, jars: o.jars || {} }));
const crowd = (n, groups = [], scale = 1, skip = ['tentSpur']) => add(buildCrowd(R, crowdPlan(n, { groups, skip }), { THREE, scale, band: '#3fe0d0', clear: [C.eye[0], C.eye[2], C.eye[1] > 6 ? 0 : 9] }));

const J0 = Object.fromEntries(KINDS.map((k) => [k, 0]));
if (SHOT === 'opening') {
  // 14:30 at the gate: Marlo at the left with the clipboard, Tip in the middle with its jars empty, Crumbs at Marlo's feet; every flag plain cream
  put(person('marlo'), spot(3.7, -0.5), 0, 0.25); put(tip({ jars: J0 }), spot(3.4, 0.08), 0, 0); const cr = add(dog(R)); put(cr, spot(3.2, -0.25), 0, 0.6, false);
  crowd(70);
}
if (SHOT === 'lineup') {
  // 15:00 at the Taster Turntable, looking west: an act on the turntable, Tip at the right front, Marlo leaning on the rail at the left front
  const act = add(performer(R, 'drum')); act.g.position.set(cellX(7) + 0.6, 0.76, cellZ(14)); act.g.rotation.y = Math.PI / 2; ground.acts.drumCircle.flag && 0;
  put(tip({ jars: { music: 2, games: 1, food: 1, sport: 1, making: 0 } }), spot(3.4, 0.62), 0, -0.25); put(person('marlo').pose('stand'), spot(3.6, -0.8), 0, 0.7);
  // the acts that wait in the wings
  for (let i = 0; i < 4; i++) { const w = add(performer(R, ['pizza', 'dive', 'controller', 'pot'][i])); w.g.position.set(cellX(7) - 1.2 - i * 0.75, 0, cellZ(14) + 2.6 + i * 0.3); w.g.rotation.y = -Math.PI * 0.8; }
  crowd(60, [], 1, ['turntableSpur', 'tentSpur']);
}
let model = null;
if (SHOT === 'routes') {
  // 16:30 in the crew tent: the model on Marlo's table, Ines, Tariq and Wren along the far side, Bo on a crate, Marlo at the right end, Tip at the left
  const T0 = ground.tent.top; model = buildModel(R, { width: 2.3, tex: ground.groundTex }); model.g.position.set(T0[0], T0[1] - 0.05, T0[2]);
  const far = T0[2] - 1.6; put(person('ines'), [T0[0] - 1.1, far], 0, 0); put(person('tariq'), [T0[0] + 0.05, far + 0.05], 0, 0); put(person('wren'), [T0[0] + 1.05, far], 0, 0);
  const crate = slab(R, T0[0] + 1.9, 0, far - 0.2, 0.6, 0.5, 0.5, M('#b08a5a')); const bo = person('bo'); bo.pose('sit'); put(bo, [T0[0] + 1.9, far - 0.2], 0.55, -0.9, false); bo.look([20, 1, 6]);
  put(person('marlo'), [T0[0] + 2.0, T0[2] + 0.2], 0, -0.9); put(tip({ jars: { food: 5, music: 4 } }), [T0[0] - 2.0, T0[2] + 0.4], 0, 0.6);
  for (const [cells, col, lane] of [[[[10, 15], [10, 13], [8, 8], [6, 8], [5, 7], [7, 10]], '#7b52c9', -1], [[[10, 15], [10, 8], [15, 8], [16, 4], [17, 5], [15, 7]], '#4fae3e', 0], [[[10, 15], [10, 10], [12, 10], [15, 10], [16, 9]], '#2f5fb8', 1]]) model.ribbon(cells, col, lane);
  crowd(40, [], 1, ['tentSpur', 'turntableSpur']);
}
let film = null;
if (SHOT === 'bubble') {
  // 18:00 among the game tents: Bo at the left front with a game token, Tip at the right front (games jar full to the brim, food 1), Wren outside the film
  put(person('bo'), spot(2.2, -0.45), 0, 0.5); put(tip({ jars: { games: 9, food: 1 } }), spot(3.0, 0.5), 0, -0.3);
  const wren = person('wren'); put(wren, spot(9.0, -0.6), 0, 0.9); wren.wave(1e6);
  // the bubble: a great soap film over Bo, which pales everything outside it
  const c = [14.0, 7.0]; film = new THREE.Mesh(new THREE.SphereGeometry(7.8, 64, 32), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { t: { value: 0 } },
    vertexShader: 'varying vec3 vN; varying vec3 vV; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: 'uniform float t; varying vec3 vN; varying vec3 vV; void main(){ float f = 1.0 - abs(dot(vN, vV)); vec3 sheen = 0.5 + 0.5 * cos(6.2831 * (f * 1.6 + t * 0.05 + vec3(0.0, 0.33, 0.67))); gl_FragColor = vec4(mix(vec3(0.93, 0.95, 0.98), sheen, 0.35 + 0.4 * f), 0.42 + 0.35 * pow(f, 2.0)); }' }));
  film.position.set(c[0], 0, c[1]); film.scale.y = 0.72; film.renderOrder = 5; R.add(film);
  crowd(70);
}
if (SHOT === 'viral') {
  // 19:30 on the Lookout's platform: Marlo at the rail at the left, Tip beside Marlo with the megaphone out; 300 small figures below, the Little Stage overflowing
  const LH = 15.5; const mar = person('marlo').pose('radio'); put(mar, [13.5, -14.6], LH, 0); mar.face(-Math.PI / 2 - 0.35); mar.look([-13.5, 0, -3]); const t = tip({ jars: { music: 8 } }); put(t, [12.7, -15.9], LH, 0.5); t.megaphone(1);
  crowd(300, [{ at: [cellX(5), cellZ(7) + 1.6], face: [cellX(5), cellZ(6)], count: 150, rows: 9, gap: 0.6, tiptoe: true }], 0.9);
  ground.stage.open(0.2);
}
if (SHOT === 'fake') {
  // 21:00 on the plaza looking west at the Buzz Wall: Pia at the right front, Tip at the left front with its megaphone out, visitors lit by their wristbands
  put(person('pia'), spot(2.5, 0.55), 0, -0.4); const t = tip({ jars: { music: 3, games: 2, food: 2, sport: 2, making: 1 } }); put(t, spot(3.0, -0.55), 0, 0.4); t.megaphone(1);
  for (let i = 0; i < 6; i++) { const v = add(visitor(R, i + 3, { band: '#ff8a6a' })); put(v, spot(4.4 + (i % 3) * 1.3, [-0.18, 0.1, 0.32, -0.32, 0.0, 0.2][i]), 0, Math.PI * 0.85 + (hash(i, 2) - 0.5) * 0.8, false); v.look([cellX(6), 2.4, cellZ(3)]); }
  crowd(120);
}
if (SHOT === 'finale') {
  // 21:30 on the plaza looking north at the Main Stage: the people of the hour round the child, Tip at the right front, Crumbs at the front; drones above
  const ppl = [['marlo', 4.6, -0.72], ['pia', 4.4, -0.42], ['tariq', 3.6, -0.17], ['wren', 3.5, 0.12], ['ines', 3.6, 0.42]];
  for (const [n, d, x] of ppl) { const p = person(n); put(p, spot(d, x), 0, 0.5 * Math.sign(x || 1) * -1 + (n === 'ines' ? 0 : 0)); }
  const bo = person('bo'); const W = moving.find((p) => p.id === 'wren'); put(bo, spot(3.52, 0.12), 1.22, 0); bo.cheer(1e6);
  const ines = moving.find((p) => p.id === 'ines'); ines.pose('sit'); const chair = group(R); const [ix, iz] = spot(3.6, 0.42); chair.position.set(ix, 0, iz); slab(chair, 0, 0.45, 0, 0.7, 0.06, 0.6, M('#2f5fb8')); for (const sx of [-0.3, 0.3]) slab(chair, sx, 0, 0, 0.05, 0.45, 0.55, M('#5a6070'));
  ines.at(ix, 0.5, iz - 0.1);
  put(tip({ jars: { music: 3, games: 2, food: 2, sport: 2, making: 2 } }), spot(3.4, 0.72), 0, -0.5); put(add(dog(R)), spot(2.6, -0.05), 0, 0, false);
  ground.stage.open(1); ground.stage.beams(1); ground.drones.fly(1);
  // the Brass Badgers and Luna Loop play together on the stage
  for (let i = 0; i < 4; i++) { const b = person(`badger${i + 1}`); b.at(-3 + i * 1.4, 1.3, cellZ(1) - 0.2); b.face(0); b.clap(1e6); }
  const luna = person('luna'); luna.at(2.8, 1.3, cellZ(1) + 0.8); luna.face(0); luna.pose('up');
  crowd(90, [{ at: [0, cellZ(3) + 0.2], face: [0, cellZ(1)], count: 60, rows: 4, gap: 0.65 }]);
}
if (SHOT === 'home') {
  // the home view from the balloon's basket at the start of a new game: only the opening is open and has the turning outline; the rest is cream
  for (const [id, b] of Object.entries(ground.banners)) b.state(id === 'opening' ? 'next' : 'cream');
  const t = tip({ jars: J0 }); t.at(cellX(10) - 1.5, 0, cellZ(13)); t.face(Math.PI * 0.1);
  crowd(120);
}
ground.lookout.clock(`${String(Math.floor(C.hour)).padStart(2, '0')}:${String(Math.round((C.hour % 1) * 60)).padStart(2, '0')}`);
Object.assign(s, { eye: C.eye, at: C.at, fov: C.fov, still: true, minAspect: 1.7 });
let frames = 0;
s.tick = (t, dt) => { ground.tick(t, dt); for (const m of moving) if (m.tick) m.tick(t, dt); if (film) film.material.uniforms.t.value = t; if (++frames === 40) window.ready = true; };
window.ground = ground; setScene(s); start();
