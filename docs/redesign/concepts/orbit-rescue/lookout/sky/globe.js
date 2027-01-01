// globe.js: the real Earth of the Yard. NASA's pictures of the land and sea by day and of the lamps by night, lit by the live Sun, under clouds that move.
//   globe(parent, r)   { g, sun(v3), turn(angle), ready }     ready settles when both pictures have arrived
// The rim of air is the one of ../sky.js. Until the pictures arrive, and if one is missing, the Earth drawn in code in that file is shown instead.
import { THREE } from '../mats.js';
import { NOISE, TIME } from '../fx.js';
import { earth } from '../sky.js';

const TILT = 0.35;
const VERT = `varying vec3 vN, vW, vL;
void main() {
  vL = position;
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vN = mat3(modelMatrix) * position;
  gl_Position = projectionMatrix * viewMatrix * w;
}`;
const FRAG = `uniform sampler2D day, night;
uniform vec3 sun;
uniform mat3 spin;
uniform float time;
varying vec3 vN, vW, vL;
${NOISE}
float fb(vec3 p) {
  float a = 0.5, s = 0.0;
  for (int i = 0; i < 7; i++) { s += a * n3(p); p = p * 2.03 + 7.1; a *= 0.5; }
  return s;
}
float clouds(vec3 p) {
  // wide bands that are drawn out along the wind, with swirls in them
  vec3 c = p * 2.6 + vec3(time * 0.007, 0.0, time * 0.005);
  vec3 bend = vec3(n3(c * 1.3 + 4.0), n3(c * 1.3 + 11.0), n3(c * 1.3 + 23.0)) * 1.9;
  float band = 0.06 * cos(p.y * 11.0);
  return smoothstep(0.51, 0.72, fb((c + bend) * vec3(1.0, 1.8, 1.0) + 31.0) + band);
}
void main() {
  vec3 N = normalize(vN), p = spin * normalize(vL), S = normalize(sun), E = normalize(cameraPosition - vW);
  // the pictures run once round the Earth; where they meet, the sharpness is worked out without the jump
  vec2 uv = vec2(atan(p.z, -p.x) / 6.2831853, 0.5 + asin(clamp(p.y, -1.0, 1.0)) / 3.14159265);
  vec2 dx = dFdx(uv), dy = dFdy(uv);
  dx.x -= floor(dx.x + 0.5);
  dy.x -= floor(dy.x + 0.5);
  vec3 land = textureGrad(day, uv, dx, dy).rgb, lamp = textureGrad(night, uv, dx, dy).rgb;
  float wet = smoothstep(0.0, 0.03, land.b - max(land.r, land.g * 0.96));
  vec3 col = pow(max(land, 0.0), vec3(0.80)) * 1.25;
  float grey = dot(col, vec3(0.3, 0.6, 0.1));
  col = mix(vec3(grey), col, 1.35);
  col = mix(col, vec3(0.012, 0.125, 0.36) + land * 1.3, wet * 0.85);

  float d = dot(N, S), light = smoothstep(-0.07, 0.30, d), rim = 1.0 - clamp(dot(N, E), 0.0, 1.0);
  float cloud = clouds(p), shade = clouds(normalize(p + spin * S * 0.012));
  col *= 1.0 - 0.45 * shade * (1.0 - cloud);
  float glint = pow(max(dot(reflect(-S, N), E), 0.0), 46.0) * wet * (1.0 - cloud);
  col = mix(col, vec3(0.94, 0.96, 1.0), cloud * 0.86);
  vec3 lit = col * mix(vec3(1.0, 0.50, 0.44), vec3(1.10, 1.07, 1.02), smoothstep(0.02, 0.42, d)) * light;
  lit += (col * 0.8 + 0.25) * vec3(0.016, 0.030, 0.080) * 1.3 + vec3(1.0, 0.93, 0.88) * glint * 0.7 * light;
  float town = smoothstep(0.10, 0.62, max(lamp.r, lamp.g) - lamp.b * 0.55);
  lit += vec3(2.3, 1.25, 0.86) * town * (1.0 - light) * (1.0 - cloud * 0.65);
  vec3 air = mix(vec3(0.05, 0.12, 0.36), mix(vec3(1.05, 0.50, 0.48), vec3(0.30, 0.66, 1.10), smoothstep(-0.02, 0.30, d)), smoothstep(-0.22, 0.12, d));
  lit = mix(lit, air * 1.1, clamp(pow(rim, 6.5) * 0.95, 0.0, 0.8));
  gl_FragColor = vec4(lit * 0.9, 1.0);
}`;

export function globe(parent, r) {
  const E = earth(parent, r, { seg: 200 }).real(1), U = { ...E.U, spin: { value: new THREE.Matrix3() }, time: TIME, day: { value: null }, night: { value: null } };
  const load = new THREE.TextureLoader(), m = new THREE.Matrix4(), tilt = new THREE.Matrix4().makeRotationZ(TILT);
  const get = async (name) => {
    const t = await load.loadAsync(new URL(`./web/${name}.jpg`, import.meta.url).href);
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = THREE.RepeatWrapping;
    t.anisotropy = 16;
    return t;
  };
  const turn = E.turn;
  E.turn = (q) => {
    turn(q);
    U.spin.value.setFromMatrix4(m.makeRotationY(-q).multiply(tilt));
    return E;
  };
  E.ready = Promise.all([get('earth-day'), get('earth-night')]).then(([a, b]) => {
    U.day.value = a;
    U.night.value = b;
    E.globe.material = new THREE.ShaderMaterial({ uniforms: U, vertexShader: VERT, fragmentShader: FRAG });
    E.real_ = true;
  }).catch(() => {});
  return E.turn(0);
}
