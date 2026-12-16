// The place of The Bubble (levels/3-the-bubble/BRIEF.md): among the game tents at 18:00, inside a great soap bubble over Bo.
// Everything is built from the shared ground (../../ground/): the attractions, the people, Tip and a Tip post. What this file adds is the level's own
// furniture: the soap film (pale and greyed outside, with round windows that open in it), the camera at Bo's shoulder, and the places of the seven
// attractions the camera must see. From the bubble's real cell (15, 10), looking north-west, the brief's four outside places and three game tents
// cannot all be in one picture (ground QUESTIONS.md, item 3), so this level stands those seven attractions where the brief's picture puts them,
// in this level only (QUESTIONS.md). Every other attraction stays where the ground puts it, and Bo's hour visits them there.
import { THREE } from '../../../level-kit/stage.js';
import { buildGround } from '../../ground/ground.js';
import { tipBot } from '../../ground/tipbot.js';
import { named, visitor } from '../../ground/folk.js';
import { A, cellX, cellZ } from '../../ground/layout.js';

// ---- the camera inside the bubble: at Bo's shoulder height, looking north-west, and it does not move while the child sets things ----------------
export const VFOV = 42, BASE_H = 530, BASE_W = 1280;            // the picture is 1280 by 530 above Florence's band at 1280 by 720
export const EYE = [cellX(15) + 2.4, 0.95, cellZ(10) + 2.6];   // a little south-east of the bubble's cell, so that the bubble is ahead
const F = [-Math.SQRT1_2, -Math.SQRT1_2], RT = [Math.SQRT1_2, -Math.SQRT1_2];   // forward (north-west) and right (north-east) on the ground
const HX = Math.tan(VFOV * Math.PI / 360) * (BASE_W / BASE_H); // half the picture's width, per unit of depth
// a place on the ground d units ahead at screen x sx (pixels of a 1280 wide picture)
export const spot = (d, sx) => { const nx = (sx - BASE_W / 2) / (BASE_W / 2); return [EYE[0] + F[0] * d + RT[0] * nx * HX * d, EYE[2] + F[1] * d + RT[1] * nx * HX * d]; };
const tilt = Math.tan(6.2 * Math.PI / 180) * 10;               // the camera looks a little down, so that Bo is whole from cap to shoes
export const CAM = { eye: [...EYE], at: [EYE[0] + F[0] * 10, EYE[1] - tilt, EYE[2] + F[1] * 10], fov: VFOV };
export const toEye = (x, z) => Math.atan2(EYE[0] - x, EYE[2] - z);

// where things stand, as depth ahead and screen x (QUESTIONS.md gives the reasons)
export const AT = {
  bo: [2.2, 340], tip: [3.4, 950], wren: [8.4, 100], post: [5.5, 470],
  pixelTent: [8, 340], giantChess: [5.4, 400], robotRace: [6.5, 1040],
  potteryWheel: [14, 60], littleStage: [15, 600], pizzaWheel: [12.5, 760], climbingWall: [13, 1190],
  fruitKebabBar: [13, 900],   // moved out from in front of the Little Stage; Tip hides it from the camera
};
export const INSIDE = ['pixelTent', 'giantChess', 'robotRace'];
export const OUTSIDE = ['potteryWheel', 'littleStage', 'pizzaWheel', 'climbingWall'];
export const PLACE_KIND = { potteryWheel: 'making', littleStage: 'music', pizzaWheel: 'food', climbingWall: 'sport' };
export const KIND_PLACE = Object.fromEntries(Object.entries(PLACE_KIND).map(([p, k]) => [k, p]));

// ---- the bubble: a dome of thin film with a slow rainbow sheen. Outside it everything is pale and greyed; inside it is in full colour -------------
export const BUBBLE = { c: spot(3.6, 640), r: 7.2, h: 0.72 };
const VERT = `varying vec3 vN; varying vec3 vW; varying vec3 vV;
void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }`;
const FRAG = `uniform float t; uniform float pale; uniform vec4 win[2]; uniform vec4 rip;
varying vec3 vN; varying vec3 vW; varying vec3 vV;
vec3 rainbow(float x){ return 0.55 + 0.45 * cos(6.2831 * (x + vec3(0.0, 0.33, 0.67))); }
void main(){
  float f = 1.0 - abs(dot(normalize(vN), normalize(vV)));
  vec3 sheen = rainbow(f * 1.6 + t * 0.05 + vW.y * 0.04);
  vec3 col = mix(vec3(0.905, 0.915, 0.935), sheen, 0.10 + 0.45 * f * f);
  float a = pale * (0.56 + 0.30 * pow(f, 2.0));
  // a ripple where a pale place was clicked: rings of brighter sheen that run outward and fade
  if (rip.w > 0.0) { float d = distance(vW, rip.xyz); float ring = sin(d * 5.0 - rip.w * 18.0) * exp(-d * 0.55) * clamp(1.6 - rip.w, 0.0, 1.0); col = mix(col, rainbow(d * 0.3 + t * 0.2), clamp(abs(ring), 0.0, 1.0) * 0.55); a += ring * 0.10; }
  for (int i = 0; i < 2; i++) { vec4 w = win[i]; if (w.w <= 0.0) continue; float d = distance(vW, w.xyz);
    if (d < w.w * 0.93) discard;                                   // the open window: nothing of the film is left in it
    if (d < w.w) { col = rainbow(atan(vW.z - w.z, vW.x - w.x) * 0.32 + t * 0.15) * 1.08; a = 0.9 * pale + 0.08; }   // its rim, a thin ring of rainbow
    else if (d < w.w * 1.16) { col = mix(col, vec3(1.0), 0.35); } }
  gl_FragColor = vec4(col, clamp(a, 0.0, 0.95)); }`;
export function makeFilm(R) {
  const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, vertexShader: VERT, fragmentShader: FRAG,
    uniforms: { t: { value: 0 }, pale: { value: 1 }, win: { value: [new THREE.Vector4(0, 0, 0, 0), new THREE.Vector4(0, 0, 0, 0)] }, rip: { value: new THREE.Vector4(0, 0, 0, 0) } } });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(BUBBLE.r, 96, 48), mat); mesh.position.set(BUBBLE.c[0], 0, BUBBLE.c[1]); mesh.scale.set(1, BUBBLE.h, 1); mesh.renderOrder = 5; R.add(mesh);
  return { mesh, mat }; }
// where the line from the camera to a point leaves the bubble, for its scale k (the bubble swells a little with each notch of the wheel)
export function exitPoint(target, k = 1, eye = EYE) { const c = new THREE.Vector3(BUBBLE.c[0], 0, BUBBLE.c[1]), e = new THREE.Vector3(...eye), d = new THREE.Vector3(...target).sub(e).normalize();
  const S = new THREE.Vector3(BUBBLE.r * k, BUBBLE.r * BUBBLE.h * k, BUBBLE.r * k), o = e.clone().sub(c).divide(S), v = d.clone().divide(S);
  const A2 = v.dot(v), B2 = 2 * o.dot(v), C2 = o.dot(o) - 1, disc = B2 * B2 - 4 * A2 * C2; if (disc < 0) return null; const s = (-B2 + Math.sqrt(disc)) / (2 * A2);
  return e.clone().addScaledVector(d, s); }

// ---- building the place ------------------------------------------------------------------------------------------------------------------------
export function buildPlace(s, o = {}) {
  const ground = buildGround(s, { hour: 18, emblem: o.emblem || 'kite' }), R = ground.root;
  ground.lookout.clock('18:00');
  // the seven attractions of the brief's picture, each turned to face the camera
  for (const id of [...INSIDE, ...OUTSIDE, 'fruitKebabBar']) { const a = ground.acts[id], [x, z] = spot(...AT[id]); a.g.position.set(x, 0, z); a.g.rotation.y = toEye(x, z); a.front = [x + Math.sin(a.g.rotation.y) * 2.2, z + Math.cos(a.g.rotation.y) * 2.2]; }
  // the Tip post inside the bubble: the nearest of the ground's posts is brought in (its three arms point at the game tents)
  const post = ground.posts[6]; { const [x, z] = spot(...AT.post); post.root.position.set(x, 0, z); }
  const people = {};
  const bo = named(R, 'bo'); { const [x, z] = spot(...AT.bo); bo.at(x, 0, z); bo.face(toEye(x, z) + 0.55); bo.look([EYE[0], 1.0, EYE[2]]); } people.bo = bo;
  const wren = named(R, 'wren'); { const [x, z] = spot(...AT.wren); wren.at(x, 0, z); wren.face(Math.atan2(bo.root.position.x - x, bo.root.position.z - z)); wren.look([bo.root.position.x, 0.9, bo.root.position.z]); } people.wren = wren;
  const tip = tipBot(R, { emblem: o.emblem || 'kite' }); { const [x, z] = spot(...AT.tip); tip.at(x, 0, z); tip.face(toEye(x, z) - 0.25); } tip.setJars({ games: 9, food: 1 });
  // a few visitors: two players at the game tents inside, and a few quiet figures outside the film
  const extras = []; for (const [i, d, sx, inside] of [[1, 6.2, 500, true], [2, 5, 880, true], [5, 16, 470, false], [6, 12.5, 1110, false], [8, 18, 560, false]]) {
    const v = visitor(R, i, { band: '#3fe0d0' }); const [x, z] = spot(d, sx); v.at(x, 0, z); v.face(toEye(x, z) + (inside ? 0.9 : -0.6)); extras.push(v); }
  const film = makeFilm(R);
  return { ground, R, people, tip, post, film, extras }; }

// ---- Bo's hour: where Bo stands at each visit, and the camera close to him, with the place behind him -------------------------------------------
// The attraction's front faces +z in its own space. Bo stands in front of it, turned three quarters to the camera, at the right of the picture, so that the place and its name sign are clear at the left.
export function visitView(ground, id) { const a = ground.acts[id], g = a.g, p = new THREE.Vector3(); g.getWorldPosition(p); const ry = g.rotation.y;
  const n = [Math.sin(ry), Math.cos(ry)], s = [n[1], -n[0]];                 // n: out of the front; s: to the right as one looks at the front
  const far = id === 'mainStage' ? 7.5 : id === 'littleStage' ? 3.6 : id === 'climbingWall' ? 3.0 : 2.7;
  const bo = [p.x + n[0] * far + s[0] * 0.9, p.z + n[1] * far + s[1] * 0.9];
  const eye = [bo[0] + n[0] * 2.05 - s[0] * 0.85, 0.98, bo[1] + n[1] * 2.05 - s[1] * 0.85];
  const at = [p.x + n[0] * (far * 0.45) - s[0] * 0.9, id === 'mainStage' ? 1.6 : 1.05, p.z + n[1] * (far * 0.45) - s[1] * 0.9];
  return { bo, boFace: Math.atan2(eye[0] - bo[0], eye[2] - bo[1]) - 0.55, eye, at, fov: 46, attraction: [p.x, p.z] }; }
export { A };
