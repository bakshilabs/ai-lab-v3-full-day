// The sea with its six moving layers (DIRECTION.md, section 5.1). makeSea(o) gives a scene that is already under water:
//   1 swaying shafts of light from the surface    2 the rippling net of light on everything that faces up (mats.js)    3 drifting specks at three depths, bright inside the lamps' light
//   4 water that thickens with distance (mats.js)    5 the lamps' cones, with specks shining in them (grebe.js)    6 the bright round window of the surface, high up
// makeSea({ renderer, window: [x, y, z] the way to the surface window, sun: how strong the light from above is, size: half the width of ground that has shadows, dense, shafts: [[x, z, width, strength], …] })
//   sea.scene, sea.tick(seconds, eye), sea.silt(0 to 1) turns the water brown and thick, sea.beams the shafts, sea.motes(lampBeams) adds the specks
import { THREE, U, WATER, NOISE } from './mats.js';
import { shafts, motes, softShadow, setLook, environment, SHARED } from '../../careers-chapter/shell/look.js';
export const CLEAR = new THREE.Color('#176f90'), BROWN = new THREE.Color('#8d7355');

const SKY = { vertexShader: 'varying vec3 vD; void main(){ vD = normalize(position); vec4 p = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0); gl_Position = p; }',
  fragmentShader: `varying vec3 vD; uniform vec3 base, wd; uniform float uT, open; ${NOISE} ${WATER}
void main(){ vec3 d = normalize(vD), c = waterAt(d, base); vec3 r = normalize(cross(vec3(0.0, 1.0, 0.0), wd)), u = cross(wd, r); float f = dot(d, wd);
  if (f > 0.0) { vec2 q = vec2(dot(d, r) / 0.150, dot(d, u) / 0.092) / f; float n = n3(vec3(q * 1.9, uT * 0.22)) - 0.5, m = n3(vec3(q * 4.3 + 7.0, uT * 0.4)) - 0.5; float a = length(q) * (1.0 + 0.16 * n) + 0.10 * m;
    /* the window: bright water with moving folds of light, a brighter rim that breaks, and a wide soft glow round it */
    float in0 = 1.0 - smoothstep(0.90, 1.04, a), rim = exp(-pow((a - 0.95) * 9.0, 2.0)) * (0.6 + 0.9 * (n + 0.5));
    vec2 w = q * 3.4; w += 0.5 * vec2(sin(w.y * 1.4 + uT * 0.7), cos(w.x * 1.6 - uT * 0.6)); float fold = pow(1.0 - abs(sin(w.x + sin(w.y * 1.2 + uT * 0.4))), 3.0) + pow(1.0 - abs(sin(w.y * 1.1 + sin(w.x * 0.9 - uT * 0.3))), 3.0);
    c += open * (in0 * (vec3(0.42, 0.86, 0.98) * 0.9 + vec3(0.85, 1.0, 1.0) * fold * 0.62) + rim * vec3(0.5, 0.95, 1.05) + vec3(0.16, 0.52, 0.60) * exp(-a * 0.85) * 0.62); }
  gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}` };

let ENV = null;
export function makeSea(o = {}) { const scene = new THREE.Scene(), wd = new THREE.Vector3(...(o.window || [0.36, 0.30, -0.88])).normalize();
  scene.fog = new THREE.FogExp2(CLEAR.clone(), o.dense ?? 0.052);
  const sky = new THREE.Mesh(new THREE.SphereGeometry(150, 48, 32), new THREE.ShaderMaterial({ ...SKY, uniforms: { base: { value: scene.fog.color }, wd: { value: wd }, uT: U.uT, open: { value: 1 } }, side: THREE.BackSide, depthWrite: false, depthTest: false })); sky.renderOrder = -10; sky.frustumCulled = false; scene.add(sky);
  // light from above: blue all round, and a soft slanting light through the surface
  const hemi = new THREE.HemisphereLight('#86d2ea', '#0f3a52', o.fill ?? 1.15); scene.add(hemi);
  const sun = new THREE.DirectionalLight('#a4e4f6', o.sun ?? 1.5), S = o.size || 12, mid = o.middle || [0, 0, 0]; sun.position.set(mid[0] + wd.x * 16 + 3, 20, mid[2] + 7); sun.target.position.set(...mid); Object.assign(sun.shadow.camera, { left: -S, right: S, top: S, bottom: -S, near: 1, far: 60 }); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03; softShadow(sun, { size: 6, map: o.map || 4096 }); scene.add(sun, sun.target);
  if (o.renderer) { ENV = ENV || environment(o.renderer, { top: '#8fdcec', side: '#1f7690', floor: '#0d3a50', lamps: [{ at: [3, 5, -3], size: [3, 2.4], colour: '#dffbff', power: 5 }, { at: [-4, 1.5, 3], size: [2, 1], colour: '#fff0d8', power: 1.4 }] }); scene.environment = ENV; scene.environmentIntensity = 0.42; }
  // the shafts: long boxes of light that lean with the window and sway slowly, each at its own pace
  const lean = new THREE.Vector3(wd.x * 6, 15, wd.z * 5 + 2.5), list = (o.shafts || [[-3.6, -5, 1.5, 0.16], [-1.2, -8, 0.9, 0.2], [1.6, -6.5, 1.9, 0.14], [4.2, -10, 1.2, 0.22]]).map(([x, z, w, k], i) => { const b = shafts(scene, { from: [x + lean.x, lean.y, z + lean.z], to: [x, -1.5, z], w, d: w * 0.7, spread: 0.035, colour: '#7fdcf2', strength: k, soft: 0.75, dust: 0.75, fall: 0.7 }); return { b, x, z, w, k, i }; });
  setLook(scene, { bloom: 0.5, threshold: 1.05, ao: 0.5, aoRadius: 0.5, shade: '#1c4a60', vignette: 0.34, contrast: 1.04, saturation: 1.06, haze: 0, ...(o.rays === false ? {} : { rays: o.rays ?? 0.32, raysAt: wd.clone().multiplyScalar(140) }) });
  let K = 0; const clear = scene.fog.density;
  const sea = { scene, sky, sun, hemi, wd, beams: list.map((l) => l.b), clear,
    // silt in the water: k is 0 for clear and 1 for blind
    silt(k) { K = k; scene.fog.color.copy(CLEAR).lerp(BROWN, Math.min(1, k * 1.5)); scene.fog.density = clear + (k ** 1.7) * 0.95; sky.material.uniforms.open.value = Math.max(0, 1 - k * 1.8); U.uCaus.value = Math.max(0, 1 - k * 1.6); for (const l of list) l.b.on = k < 0.6; },
    motes(lamps = [], p = {}) { const at = p.at || [0, 1.6, 0]; return [motes(scene, { at, box: p.box || [7, 3.6, 7], n: p.near ?? 620, size: 0.011, colour: '#d9f6ff', bright: 2.4, flow: [0.035, -0.012, 0.02], wander: 0.16, beams: lamps, outside: 0.16 }), motes(scene, { at: [at[0], at[1] + 1.5, at[2] - 5], box: [18, 8, 12], n: p.mid ?? 900, size: 0.017, colour: '#a8e4f2', bright: 0.9, flow: [0.05, -0.016, 0.01], wander: 0.2, outside: 0.5 }), motes(scene, { at: [at[0], at[1] + 2.4, at[2] - 13], box: [34, 12, 14], n: p.far ?? 700, size: 0.03, colour: '#7cc8dc', bright: 0.42, flow: [0.06, -0.01, 0], wander: 0.2, outside: 0.6 })]; },
    tick(t, eye) { U.uT.value = t; SHARED.time.value = t; if (eye) sky.position.copy(eye); for (const l of list) { const a = Math.sin(t * (0.23 + l.i * 0.05) + l.i * 1.9), c = Math.cos(t * (0.17 + l.i * 0.04) + l.i * 2.7); l.b.set({ from: [l.x + lean.x + a * 0.9, lean.y, l.z + lean.z + c * 0.6], to: [l.x + a * 0.35, -1.5, l.z + c * 0.25] }); l.b.strength = l.k * (0.62 + 0.38 * Math.sin(t * (0.5 + l.i * 0.13) + l.i * 2.1)) * (1 - K); } } };
  return sea; }
