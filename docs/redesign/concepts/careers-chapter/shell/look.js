// look.js: the renderer at the full level, for games 19 to 24 (../AGREEMENT.md, section 7). README.md in this folder says how to call each part.
// The shell decides how a shaft of light or a reflection is made. The game decides what is lit, in what colour and from where. Nothing here knows a place.
//
//   lookOn(stage, o)       takes over the drawing of the level kit's stage: soft darkening in corners, haze with height, beams of light, depth of field, glow, streaks from a light, the grade
//   makeLook(renderer, o)  the same for a page without the stage, or for a second picture drawn into a target
//   setLook(s, o)          the settings of one scene (SETTINGS below names them all); look.to(o, seconds) changes them over time
//   softShadow(light, o)   shadows that are sharp where a thing touches and soft further away
//   shafts(s, o)           a beam of light with dust in it, through a window or from a lamp, broken by whatever stands in it
//   motes(s, o)            drifting specks: dust, sea snow, flakes in the air; they can be bright only inside beams
//   mirror(mesh, o)        a floor, a table or a window that reflects the place
//   onGlass(o)             rain or snow on a pane, and its moving shadow on a floor or a wall
//   environment(r, o)      what metal and glass reflect: a plain room of light made from a few colours
//   glass(o), hot(hex, k)  a glass material, and a colour brighter than white, which glows
//
// "?plain" or "?plain=1" turns every costly pass off, for the cloud machine's plays (the level kit's own effects go off with the same word). Nothing else holds the look back.
import * as THREE from '../../../animation/three.module.min.js';
import { TONE } from '../../level-kit/fx.js';
export { THREE };
const QS = new URLSearchParams(typeof location === 'undefined' ? '' : location.search);
export const PLAIN = QS.has('plain');
// one clock and one picture height for every moving material of the shell. Without lookOn(), call tickLook(seconds, heightInPixels) once for each picture
export const SHARED = { time: { value: 0 }, high: { value: 720 }, frame: 0 };
export const tickLook = (t, high) => { SHARED.time.value = t; if (high) SHARED.high.value = high; SHARED.frame++; };
export const hot = (hex, k = 2) => new THREE.Color(hex).multiplyScalar(k);
const sceneOf = (s) => (s && s.isScene ? s : s.scene);
const V3 = (a) => (a && a.isVector3 ? a : new THREE.Vector3(...a));

// ---- shadows: sharp at the foot of a thing, softer the further the shadow falls -----------------------------------------------------------
// It is used by a light only when its shadow.radius is over 2, so every scene made before it stays as it was
const NOISE = 'fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))))';
{ const K = 'shadowmap_pars_fragment', C = THREE.ShaderChunk; if (!C[K].includes('careersSoft')) C[K] = C[K]
  .replace('float getShadow( sampler2D', `float careersSoft( sampler2D m, vec2 size, float radius, vec3 c ) {
    float a = 6.2832 * ${NOISE}, sum = 0.0, n = 0.0; vec2 px = 1.0 / size;
    for ( int i = 0; i < 14; i ++ ) { float r = sqrt( ( float( i ) + 0.5 ) / 14.0 ) * radius * 1.5, t = a + float( i ) * 2.39996; float d = unpackRGBAToDepth( texture2D( m, c.xy + vec2( cos( t ), sin( t ) ) * r * px ) ); if ( d < c.z - r * 0.00004 ) { sum += d; n += 1.0; } }
    if ( n < 0.5 ) return 1.0;
    float pen = clamp( ( c.z - sum / n ) * radius * 90.0, 1.3, radius * 2.2 ), lit = 0.0;
    for ( int i = 0; i < 22; i ++ ) { float r = sqrt( ( float( i ) + 0.5 ) / 22.0 ) * pen, t = a + float( i ) * 2.39996; lit += step( c.z - r * 0.00004, unpackRGBAToDepth( texture2D( m, c.xy + vec2( cos( t ), sin( t ) ) * r * px ) ) ); }
    return lit / 22.0; }
  float getShadow( sampler2D`)
  .replace('#if defined( SHADOWMAP_TYPE_PCF )', 'if ( shadowRadius > 2.0 ) return mix( 1.0, careersSoft( shadowMap, shadowMapSize, shadowRadius, shadowCoord.xyz ), shadowIntensity );\n\t\t#if defined( SHADOWMAP_TYPE_PCF )'); }
// size is how big the light looks (3 is a hard bright sun, 8 a hazy one, 14 a window). It works for a sun (DirectionalLight) and a lamp (SpotLight)
export function softShadow(light, { size = 7, map = 4096 } = {}) { light.castShadow = true; light.shadow.radius = Math.max(2.1, size); light.shadow.mapSize.set(map, map); if (light.shadow.map) { light.shadow.map.dispose(); light.shadow.map = null; } return light; }

// ---- the settings of a scene -------------------------------------------------------------------------------------------------------------
// The picture is crisp unless a scene asks for something else (BLENDER-BUILD.md, section 4.4; changed on 1 January 2027): no haze, no softening by distance, and a glow that only
// the brightest lamps have
export const SETTINGS = {
  bloom: 0.1, threshold: 1.6,                      // the glow round everything much brighter than white, and where it begins
  tone: null,                                      // the finished colours as Blender makes them: { map, steps, low, high }. place.js sets it for a place made with Blender; null keeps the shell's own colours
  ao: 0.85, aoRadius: 0.75, shade: '#59557b',      // the soft darkening where things meet, how far it reaches, and its colour
  focus: null, range: 1.5, blur: 0, maxBlur: 22,   // depth of field. focus: a point [x, y, z], a thing of the scene, or a distance; range: how far before and behind it stays sharp;
                                                   // blur: 0 is off, 10 is gentle, 24 is a close view of a small thing (pixels at 720 high); maxBlur: the most any place is softened
  haze: 0, hazeColour: '#cfdcea', hazeFall: 0, hazeBase: 0, hazeSky: 0,   // haze: how thick for each unit of distance (0.01 to 0.06); hazeFall: how fast it thins with height above hazeBase; hazeSky: how much it covers the sky (a distance)
  sunAt: null, sunColour: '#ffd9b0', sunGlow: 0,   // the haze is lighter towards a light that is far away in the direction sunAt
  rays: 0, raysAt: null,                           // streaks that spread over the picture from a bright thing at the point raysAt (the sun through leaves, the round window of the sea's surface)
  volume: 1,                                       // the strength of all the beams together
  vignette: 0.1, contrast: 1, saturation: 1, tint: '#ffffff', dim: 1,    // the grade. dim: 0.35 is the room with its lamps turned down
};
// the settings live on the scene itself, so that a scene change brings its own look with it. s is a stage scene or a THREE.Scene
export function setLook(s, o = {}) { const u = sceneOf(s).userData; u.look = Object.assign(u.look || {}, o); return u.look; }

// ---- beams of light ------------------------------------------------------------------------------------------------------------------------
// One beam is a volume of light in the haze. It is worked out for every point of the picture up to the thing seen there, so things stand in it and in front of it properly.
//   shafts(s, { from: [x, y, z], to: [x, y, z], w: 2, d: 1.2, spread: 0.02, colour: '#ffe2c4', strength: 0.5, soft: 0.35, dust: 0.5, fall: 0.6, sun: light })
//   shafts(s, { kind: 'cone', from, to, r: 0.1, spread: 0.45, … })
// from is where the light comes in and to is where it ends. w and d are the size of the opening (kind 'box'), r its radius (kind 'cone'), and spread how much wider it gets for each unit of length.
// soft is the width of the soft edge, dust how uneven the light is, fall how much weaker it is at the far end. sun: a light with castShadow; its shadows then cut through the beam.
// Give a list for several at once. Each beam can be changed at any time: beam.strength, beam.colour, beam.set({ from, to }), beam.remove(). At most eight in a scene; the first eight are drawn
export function shafts(s, o) { if (Array.isArray(o)) return o.map((x) => shafts(s, x)); const sc = sceneOf(s), list = sc.userData.volumes = sc.userData.volumes || [];
  const b = { kind: o.kind || 'box', w: o.w ?? 1, d: o.d ?? 1, r: o.r ?? 0.1, spread: o.spread ?? (o.kind === 'cone' ? 0.4 : 0.02), colour: new THREE.Color(o.colour || '#ffe2c4'), strength: o.strength ?? 0.4, soft: o.soft ?? 0.35, dust: o.dust ?? 0.45, fall: o.fall ?? 0.6, sun: o.sun || null, inv: new THREE.Matrix4(), length: 1, on: true,
    set({ from = b.from, to = b.to, turn = b.turn } = {}) { b.from = V3(from); b.to = V3(to); b.turn = turn; const y = b.to.clone().sub(b.from); b.length = y.length() || 1; y.normalize();
      const ref = Math.abs(y.x) > 0.92 ? new THREE.Vector3(0, 0, 1) : new THREE.Vector3(1, 0, 0), x = ref.sub(y.clone().multiplyScalar(ref.dot(y))).normalize(); if (turn) x.applyAxisAngle(y, turn); const z = new THREE.Vector3().crossVectors(x, y);
      b.inv.makeBasis(x, y, z).setPosition(b.from).invert(); return b; },
    remove() { const i = list.indexOf(b); if (i >= 0) list.splice(i, 1); } };
  b.turn = o.turn || 0; b.set({ from: o.from, to: o.to }); list.push(b); return b; }
// the same shape test for the specks: how far inside a beam a point is, from 0 to 1
const INSIDE = `float inBeam(vec3 q, vec4 a, vec4 b) { if (q.y < 0.0 || q.y > a.z) return 0.0; float e;
  if (b.x < 0.5) { vec2 s = max(abs(q.xz) / (a.xy + a.w * q.y), 0.0); e = (1.0 - smoothstep(1.0 - b.y, 1.0, s.x)) * (1.0 - smoothstep(1.0 - b.y, 1.0, s.y)); }
  else e = 1.0 - smoothstep(1.0 - b.y, 1.0, length(q.xz) / (a.x + a.w * q.y));
  return e * mix(1.0, 1.0 - q.y / a.z, b.w) * smoothstep(0.0, 0.04, q.y / a.z) * (1.0 - smoothstep(0.92, 1.0, q.y / a.z)); }`;
const beamA = (b, v) => v.set(b.kind === 'cone' ? b.r : b.w / 2, b.d / 2, b.length, b.spread), beamB = (b, v) => v.set(b.kind === 'cone' ? 1 : 0, b.soft, b.dust, b.fall);

// ---- the shaders of the passes -------------------------------------------------------------------------------------------------------------
const VERT = 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
const VPOS = 'uniform mat4 projInv; vec3 vpos(vec2 uv, float d) { vec4 v = projInv * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); return v.xyz / v.w; }';
const AO = `varying vec2 vUv; uniform sampler2D tDepth; uniform mat4 proj; uniform vec2 px; uniform float radius; ${VPOS}
vec3 at(vec2 uv) { return vpos(uv, texture2D(tDepth, uv).x); }
void main() { float d = texture2D(tDepth, vUv).x; if (d >= 0.99999) { gl_FragColor = vec4(1.0); return; }
  vec3 p = at(vUv), pr = at(vUv + vec2(px.x, 0.0)), pl = at(vUv - vec2(px.x, 0.0)), pu = at(vUv + vec2(0.0, px.y)), pd = at(vUv - vec2(0.0, px.y));
  vec3 dx = abs(pr.z - p.z) < abs(p.z - pl.z) ? pr - p : p - pl, dy = abs(pu.z - p.z) < abs(p.z - pd.z) ? pu - p : p - pd;
  vec3 n = normalize(cross(dx, dy)), t = normalize(abs(n.y) < 0.9 ? cross(n, vec3(0.0, 1.0, 0.0)) : cross(n, vec3(1.0, 0.0, 0.0))), b = cross(n, t);
  float ang = 6.2832 * ${NOISE}, occ = 0.0, rad = radius * clamp(-p.z / 14.0, 0.3, 2.2);
  for (int i = 0; i < 20; i++) { float f = (float(i) + 0.5) / 20.0, a = ang + float(i) * 2.39996, r = sqrt(f) * rad, h = 0.08 + 0.92 * fract(float(i) * 0.618);
    vec3 s = p + n * (0.04 * min(1.0, rad) + h * r * 0.9) + (t * cos(a) + b * sin(a)) * r * sqrt(1.0 - h * h * 0.6);
    vec4 c = proj * vec4(s, 1.0); vec2 uv = c.xy / c.w * 0.5 + 0.5; float sz = at(uv).z;
    occ += step(0.03 * min(1.0, rad), sz - s.z) * smoothstep(0.0, 1.0, rad / max(abs(p.z - sz), 0.0001)); }
  gl_FragColor = vec4(mix(1.0 - occ / 20.0, 1.0, smoothstep(55.0, 110.0, -p.z)), -p.z / 400.0, 0.0, 1.0); }`;
const AOBLUR = `varying vec2 vUv; uniform sampler2D tMap; uniform vec2 px;
void main() { vec2 c = texture2D(tMap, vUv).xy; float sum = 0.0, w = 0.0;
  for (int i = -2; i <= 2; i++) for (int j = -2; j <= 2; j++) { vec2 s = texture2D(tMap, vUv + vec2(float(i), float(j)) * px).xy; float k = 1.0 / (1.0 + abs(s.y - c.y) * 4000.0 / max(c.y * 100.0, 0.4)); sum += s.x * k; w += k; }
  gl_FragColor = vec4(sum / w, c.y, 0.0, 1.0); }`;
const MAXV = 8, VOLUME = `varying vec2 vUv; uniform sampler2D tDepth, tSun; uniform mat4 camW, inv[${MAXV}], sunM; uniform vec3 camP, col[${MAXV}]; uniform vec4 vA[${MAXV}], vB[${MAXV}]; uniform float cut[${MAXV}], time; uniform int n; ${VPOS}
#include <packing>
${INSIDE}
float h3(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float noise(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
void main() { float d = texture2D(tDepth, vUv).x; vec3 v = vpos(vUv, d), dir = normalize((camW * vec4(v, 0.0)).xyz), sum = vec3(0.0); float far = d >= 0.99999 ? 400.0 : length(v), j = ${NOISE};
  for (int k = 0; k < ${MAXV}; k++) { if (k >= n) break; vec4 A = vA[k], B = vB[k];
    vec3 o = (inv[k] * vec4(camP, 1.0)).xyz, r = (inv[k] * vec4(dir, 0.0)).xyz; r += vec3(1e-5); vec2 e = (B.x < 0.5 ? A.xy : A.xx) + max(A.w, 0.0) * A.z;
    vec3 lo = (vec3(-e.x, 0.0, -e.y) - o) / r, hi = (vec3(e.x, A.z, e.y) - o) / r, a = min(lo, hi), b = max(lo, hi); float t0 = max(max(a.x, a.y), max(a.z, 0.0)), t1 = min(min(b.x, b.y), min(b.z, far)); if (t1 <= t0) continue;
    float dt = (t1 - t0) / 22.0, s = 0.0; for (int i = 0; i < 22; i++) { float t = t0 + (float(i) + j) * dt; vec3 q = o + r * t; float m = inBeam(q, A, B); if (m <= 0.0) continue; vec3 w = camP + dir * t;
      if (B.z > 0.0) m *= mix(1.0, 0.35 + 1.3 * noise(w * 1.7 + vec3(time * 0.05, -time * 0.035, time * 0.03)), B.z);
      if (cut[k] > 0.5) { vec4 c = sunM * vec4(w, 1.0); c.xyz /= c.w; if (all(greaterThan(c.xy, vec2(0.0))) && all(lessThan(c.xy, vec2(1.0))) && c.z < 1.0) m *= step(c.z - 0.002, unpackRGBAToDepth(texture2D(tSun, c.xy))); }
      s += m; }
    sum += col[k] * s * dt; }
  gl_FragColor = vec4(sum, 1.0); }`;
const LIT = `varying vec2 vUv; uniform sampler2D tScene, tDepth, tAO, tVol; uniform mat4 camW; uniform vec3 camP, hazeCol, sunDir, sunCol, shade; uniform vec2 volPx; uniform float useAO, ao, haze, hazeFall, hazeBase, hazeSky, sunGlow, useVol, volume; ${VPOS}
void main() { float d = texture2D(tDepth, vUv).x; vec3 v = vpos(vUv, d), dir = normalize((camW * vec4(v, 0.0)).xyz); bool sky = d >= 0.99999; vec3 c = max(texture2D(tScene, vUv).rgb, 0.0); float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  if (useAO > 0.5 && !sky) c *= mix(shade, vec3(1.0), 1.0 - (1.0 - texture2D(tAO, vUv).x) * ao * (1.0 - smoothstep(0.9, 1.8, l)));
  if (haze > 0.0) { float L = sky ? hazeSky : length(v), k = L; if (hazeFall > 0.0) { float y = hazeFall * dir.y; if (abs(y) < 0.0001) y = 0.0001; k = exp(-hazeFall * max(camP.y - hazeBase, -4.0)) * (1.0 - exp(-clamp(L * y, -12.0, 40.0))) / y; }
    vec3 hc = mix(hazeCol, sunCol, pow(max(dot(dir, sunDir), 0.0), 6.0) * sunGlow); c = mix(c, hc, 1.0 - exp(-haze * max(k, 0.0))); }
  if (useVol > 0.5) { vec3 s = vec3(0.0); for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) s += texture2D(tVol, vUv + vec2(float(i), float(j)) * volPx).rgb; c += s / 9.0 * volume; }
  gl_FragColor = vec4(min(c, vec3(60.0)), 1.0); }`;
// depth of field: every point gathers the light of its neighbours in a disc, as a lens does, so that small bright things turn into round spots and near things spill softly over what is behind them
const DOF = `varying vec2 vUv; uniform sampler2D tMap, tDepth; uniform vec2 px; uniform float focus, range, blur, most; ${VPOS}
float dist(vec2 uv) { return -vpos(vec2(0.5), texture2D(tDepth, uv).x).z; }
float coc(float z) { return min(max(abs(z - focus) - range, 0.0) / max(z, 0.05) * blur, most); }
void main() { float cz = dist(vUv), cs = coc(cz), tot = 1.0, spill = cs, start = ${NOISE} * 6.2832; vec3 cc = texture2D(tMap, vUv).rgb, col = cc; float k = most * most / 128.0, r = max(sqrt(k), 0.7);
  for (int i = 0; i < 72; i++) { if (r > most) break; float a = start + float(i) * 2.39996; vec2 uv = vUv + vec2(cos(a), sin(a)) * px * r; float z = dist(uv), s = coc(z); if (z > cz) s = min(s, cs * 2.0);
    float m = smoothstep(r - 0.6, r + 0.6, s); col += mix(col / tot, texture2D(tMap, uv).rgb, m); tot += 1.0; if (z < cz) spill = max(spill, m * s); r += k / r; }
  gl_FragColor = vec4(col / tot, spill); }`;
const BRIGHT = `varying vec2 vUv; uniform sampler2D tMap; uniform vec2 px; uniform float threshold;
void main() { vec3 c = vec3(0.0); for (int i = 0; i < 4; i++) { vec2 o = vec2(i == 0 || i == 2 ? -0.5 : 0.5, i < 2 ? -0.5 : 0.5); c += min(texture2D(tMap, vUv + o * px).rgb, vec3(24.0)); } c *= 0.25;
  float l = max(c.r, max(c.g, c.b)), knee = 0.45, s = clamp(l - threshold + knee, 0.0, 2.0 * knee); s = s * s / (4.0 * knee); gl_FragColor = vec4(c * max(s, l - threshold) / max(l, 0.0001) + c * 0.016, 1.0); }`;
const DOWN = `varying vec2 vUv; uniform sampler2D tMap; uniform vec2 px;
void main() { vec3 c = texture2D(tMap, vUv).rgb * 4.0; for (int i = 0; i < 4; i++) c += texture2D(tMap, vUv + px * vec2(i == 0 || i == 2 ? -1.0 : 1.0, i < 2 ? -1.0 : 1.0)).rgb; gl_FragColor = vec4(c / 8.0, 1.0); }`;
const UP = `varying vec2 vUv; uniform sampler2D tMap, tAdd; uniform vec2 px;
void main() { vec3 c = texture2D(tMap, vUv).rgb * 4.0; for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) { if (i == 0 && j == 0) continue; c += texture2D(tMap, vUv + px * vec2(float(i), float(j))).rgb * (i == 0 || j == 0 ? 2.0 : 1.0); }
  gl_FragColor = vec4(texture2D(tAdd, vUv).rgb + c / 16.0, 1.0); }`;
const RAYS = `varying vec2 vUv; uniform sampler2D tMap; uniform vec2 at; uniform float fade;
void main() { vec2 st = (at - vUv) / 40.0 * 0.92, uv = vUv + st * ${NOISE}; vec3 c = vec3(0.0); float w = 1.0; for (int i = 0; i < 40; i++) { if (uv.x >= 0.0 && uv.x <= 1.0 && uv.y >= 0.0 && uv.y <= 1.0) c += texture2D(tMap, uv).rgb * w; w *= 0.965; uv += st; } gl_FragColor = vec4(c / 26.0 * fade, 1.0); }`;
const FINAL = `varying vec2 vUv; uniform sampler2D tLit, tDof, tBloom, tRays; uniform float useDof, bloom, rays, vignette, contrast, saturation, dim, dofPx, kind, pass, time, aspect; uniform vec3 tint, passCol;
uniform sampler2D tTone; uniform vec4 toneSize;
vec3 toneAt(vec3 c) {
  // the table is one long picture: a square of red by green for every step of blue
  float n = toneSize.x;
  vec3 p = clamp((log2(max(c, 1e-6)) - toneSize.y) / (toneSize.z - toneSize.y), 0.0, 1.0) * (n - 1.0);
  float b = min(floor(p.b), n - 2.0);
  vec2 at = vec2((p.r + 0.5) / (n * n), (p.g + 0.5) / n);
  vec3 one = texture2D(tTone, at + vec2(b / n, 0.0)).rgb;
  vec3 two = texture2D(tTone, at + vec2((b + 1.0) / n, 0.0)).rgb;
  return mix(one, two, p.b - b);
}
${TONE}
vec3 hueTone(vec3 c) { float p = max(c.r, max(c.g, c.b)); vec3 a = trialTone(c); if (p <= 0.5) return a; vec3 b = c / p * trialTone(vec3(p)).r; b = mix(b, vec3(1.0), smoothstep(1.6, 14.0, p) * 0.75); return mix(a, b, smoothstep(0.5, 1.1, p) * 0.75); }   /* a hot orange or pink keeps its own colour and never turns the yellow of a button */
void main() { vec2 uv = vUv; vec3 add = vec3(0.0), mul = vec3(1.0);
  if (kind > 0.5 && kind < 1.5) { float y = mix(-0.14, 1.14, pass) + sin(vUv.x * 9.0 + time * 2.3) * 0.018 + sin(vUv.x * 23.0 - time * 3.7) * 0.007, k = y - vUv.y;   /* the surface of water crosses the picture */
    float u = smoothstep(0.0, 0.012, k); uv += vec2(sin(vUv.y * 34.0 + time * 4.0) * 0.004, 0.0) * u * smoothstep(1.2, 0.5, pass); float m = exp(-abs(k) * 52.0); uv.y += m * 0.05 * sign(k); mul = mix(vec3(1.0), passCol, u * (1.0 - smoothstep(0.86, 1.0, pass) * 0.999)); add = vec3(0.75, 0.9, 1.0) * (exp(-abs(k) * 220.0) * 0.9 + m * 0.12); }
  else if (kind > 1.5) { float k = (vUv.x - 0.5) * aspect + (vUv.y - 0.5) * 0.7 - mix(-2.0, 2.0, pass), b = exp(-k * k * 9.0); uv += vec2(0.045, 0.02) * b * sin(k * 7.0); add = passCol * (b * 0.1 + exp(-pow(k - 0.34, 2.0) * 900.0) * 0.5 + exp(-pow(k + 0.22, 2.0) * 2600.0) * 0.32 + exp(-pow(k + 0.42, 2.0) * 300.0) * 0.14); }   /* a sheet of glass goes past */
  uv = clamp(uv, 0.001, 0.999); vec3 c = texture2D(tLit, uv).rgb; if (useDof > 0.5) { vec4 d = texture2D(tDof, uv); c = mix(c, d.rgb, smoothstep(0.35, 1.5, d.a)); }
  c += texture2D(tBloom, uv).rgb * bloom; if (rays > 0.0) c += texture2D(tRays, uv).rgb * rays; c = (c * mul + add) * tint * dim;
  vec2 q = vUv - 0.5; c *= 1.0 - vignette * smoothstep(0.25, 0.95, dot(q, q) * 2.0); c = toneSize.x > 0.5 ? toneAt(c) : pow(hueTone(max(c, 0.0)), vec3(1.0 / 2.2));
  c = (c - 0.5) * contrast + 0.5; c = mix(vec3(dot(c, vec3(0.299, 0.587, 0.114))), c, saturation); c += (${NOISE} - 0.5) / 255.0; gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0); }`;

// ---- the drawing itself -------------------------------------------------------------------------------------------------------------------
// makeLook(renderer).draw(scene, camera, target): target null is the page. It follows the size of the page or of the target by itself
export function makeLook(renderer, base = {}) {
  const HF = { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }, N = 6, rt = (o = HF) => new THREE.WebGLRenderTarget(2, 2, o);
  const full = rt({ type: THREE.HalfFloatType, samples: 4, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }); full.depthTexture = new THREE.DepthTexture(2, 2); full.depthTexture.type = THREE.UnsignedIntType; full.depthTexture.minFilter = full.depthTexture.magFilter = THREE.NearestFilter;
  const aoA = rt({ ...HF, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }), aoB = rt(), vol = rt(), lit = rt(), dof = rt(), rayT = rt(), down = Array.from({ length: N }, () => rt()), up = Array.from({ length: N - 1 }, () => rt());
  const tri = new THREE.BufferGeometry(); tri.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)); tri.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([0, 0, 2, 0, 0, 2]), 2));
  const quad = new THREE.Mesh(tri), qs = new THREE.Scene(), qc = new THREE.Camera(); quad.frustumCulled = false; qs.add(quad);
  const val = (v) => ({ value: v }), M4 = () => val(new THREE.Matrix4()), P = () => val(new THREE.Vector2()), C3 = () => val(new THREE.Color()), W3 = () => val(new THREE.Vector3()), many = (f) => val(Array.from({ length: MAXV }, f));
  const mk = (fragmentShader, uniforms) => new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader, uniforms, depthTest: false, depthWrite: false, toneMapped: false });
  const depth = val(full.depthTexture), projInv = M4(), camW = M4(), camP = W3(), blank = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); blank.needsUpdate = true;
  const mAO = mk(AO, { tDepth: depth, proj: M4(), projInv, px: P(), radius: val(0.75) }), mBlur = mk(AOBLUR, { tMap: val(aoA.texture), px: P() });
  const mVol = mk(VOLUME, { tDepth: depth, tSun: val(blank), projInv, camW, camP, sunM: M4(), inv: many(() => new THREE.Matrix4()), col: many(() => new THREE.Color()), vA: many(() => new THREE.Vector4()), vB: many(() => new THREE.Vector4()), cut: many(() => 0), n: val(0), time: SHARED.time });
  const mLit = mk(LIT, { tScene: val(full.texture), tDepth: depth, tAO: val(aoB.texture), tVol: val(vol.texture), projInv, camW, camP, hazeCol: C3(), sunDir: W3(), sunCol: C3(), shade: C3(), volPx: P(), useAO: val(1), ao: val(1), haze: val(0), hazeFall: val(0), hazeBase: val(0), hazeSky: val(0), sunGlow: val(0), useVol: val(0), volume: val(1) });
  const mDof = mk(DOF, { tMap: val(lit.texture), tDepth: depth, projInv, px: P(), focus: val(10), range: val(1), blur: val(0), most: val(8) }), mBright = mk(BRIGHT, { tMap: val(lit.texture), px: P(), threshold: val(1.1) });
  const mDown = mk(DOWN, { tMap: val(null), px: P() }), mUp = mk(UP, { tMap: val(null), tAdd: val(null), px: P() }), mRays = mk(RAYS, { tMap: val(down[1].texture), at: P(), fade: val(1) });
  const mFinal = mk(FINAL, { tLit: val(lit.texture), tDof: val(dof.texture), tBloom: val(up[0].texture), tRays: val(rayT.texture), useDof: val(0), bloom: val(0.5), rays: val(0), vignette: val(0.3), contrast: val(1), saturation: val(1), dim: val(1), dofPx: val(1), kind: val(0), pass: val(0), time: SHARED.time, aspect: val(1.78), tint: C3(), passCol: C3(), tTone: val(blank), toneSize: val(new THREE.Vector4()) });
  const raw = renderer.render.bind(renderer), size = new THREE.Vector2(), v = new THREE.Vector3(), f = new THREE.Vector3(); let W = 0, H = 0, focus = null, focusOf = null, last = 0;
  const pass = (m, t) => { quad.material = m; renderer.setRenderTarget(t); raw(qs, qc); }, inverse = (m, t) => m.uniforms.px.value.set(1 / t.width, 1 / t.height);
  const setSize = (w, h) => { w = Math.max(4, Math.floor(w)); h = Math.max(4, Math.floor(h)); if (w === W && h === H) return; W = w; H = h; for (const t of [full, aoA, aoB, lit]) t.setSize(w, h); for (const t of [vol, dof, rayT]) t.setSize(w >> 1, h >> 1); let a = w, b = h; down.forEach((t, i) => { a = Math.max(2, a >> 1); b = Math.max(2, b >> 1); t.setSize(a, b); if (i < N - 1) up[i].setSize(a, b); }); };
  const at = (p) => (p.isObject3D ? p.getWorldPosition(v) : p.isVector3 ? v.copy(p) : v.set(p[0], p[1], p[2]));
  const look = { base, passing: { kind: 0, k: 0, colour: '#8ec4e6' }, raw,
    // the settings that hold now for a scene: the shell's, then the game's own for all its scenes, then the scene's
    settings: (scene, cur) => { const own = scene.userData.look || {}, all = { ...SETTINGS, ...base, ...own }; if (cur) { if (cur.bloom != null && own.bloom == null) all.bloom = cur.bloom; if (cur.ao != null && own.ao == null) all.ao = cur.ao; } return all; },
    draw(scene, cam, target = null, cur = null) { const S = look.settings(scene, cur), old = renderer.toneMapping, sa = renderer.shadowMap.autoUpdate, now = performance.now() / 1000, dt = Math.min(0.2, now - last); last = now;
      if (target) setSize(target.width, target.height); else { renderer.getDrawingBufferSize(size); setSize(size.x, size.y); }
      renderer.toneMapping = THREE.NoToneMapping; renderer.setRenderTarget(full); raw(scene, cam); renderer.shadowMap.autoUpdate = false;
      projInv.value.copy(cam.projectionMatrixInverse); camW.value.copy(cam.matrixWorld); camP.value.setFromMatrixPosition(cam.matrixWorld);
      if (S.ao > 0) { mAO.uniforms.proj.value.copy(cam.projectionMatrix); mAO.uniforms.radius.value = S.aoRadius; inverse(mAO, full); pass(mAO, aoA); inverse(mBlur, aoA); pass(mBlur, aoB); }
      const beams = (scene.userData.volumes || []).filter((b) => b.on && b.strength > 0.001).slice(0, MAXV), u = mVol.uniforms; let sun = null;
      if (beams.length) { beams.forEach((b, i) => { u.inv.value[i].copy(b.inv); u.col.value[i].copy(b.colour).multiplyScalar(b.strength); beamA(b, u.vA.value[i]); beamB(b, u.vB.value[i]); if (b.sun && b.sun.shadow.map) sun = sun || b.sun; u.cut.value[i] = b.sun && b.sun === sun ? 1 : 0; });
        u.n.value = beams.length; u.tSun.value = sun ? sun.shadow.map.texture : blank; if (sun) u.sunM.value.copy(sun.shadow.matrix); pass(mVol, vol); }
      const l = mLit.uniforms; l.useVol.value = beams.length ? 1 : 0; l.volume.value = S.volume; l.volPx.value.set(1 / vol.width, 1 / vol.height); l.useAO.value = S.ao > 0 ? 1 : 0; l.ao.value = S.ao; l.shade.value.set(S.shade); l.haze.value = S.haze; l.hazeCol.value.set(S.hazeColour); l.hazeFall.value = S.hazeFall; l.hazeBase.value = S.hazeBase; l.hazeSky.value = S.hazeSky; l.sunGlow.value = S.sunAt ? S.sunGlow : 0; if (S.sunAt) l.sunDir.value.copy(at(S.sunAt)).normalize(); l.sunCol.value.set(S.sunColour); pass(mLit, lit);
      const soft = S.blur > 0.05 && S.focus != null; if (soft) { let z = S.focus; if (typeof z !== 'number') { cam.getWorldDirection(f); z = at(z).sub(camP.value).dot(f); } z = Math.max(0.1, z);
        focus = focus === null || focusOf !== scene ? z : focus + (z - focus) * (1 - Math.exp(-dt * 7)); focusOf = scene;   // the focus is pulled from one thing to the next in about a third of a second, never jumped
        const k = dof.height / 720, d = mDof.uniforms; d.focus.value = focus; d.range.value = S.range; d.blur.value = S.blur * k; d.most.value = Math.max(2, S.maxBlur * k); inverse(mDof, dof); pass(mDof, dof); } else focus = null;
      mBright.uniforms.threshold.value = S.threshold; inverse(mBright, lit); pass(mBright, down[0]); for (let i = 1; i < N; i++) { mDown.uniforms.tMap.value = down[i - 1].texture; inverse(mDown, down[i - 1]); pass(mDown, down[i]); }
      for (let i = N - 2; i >= 0; i--) { const src = i === N - 2 ? down[N - 1] : up[i + 1]; mUp.uniforms.tMap.value = src.texture; mUp.uniforms.tAdd.value = down[i].texture; inverse(mUp, src); pass(mUp, up[i]); }
      let rays = 0; if (S.rays > 0 && S.raysAt) { at(S.raysAt).project(cam); if (v.z < 1 && v.z > -1) { const x = v.x * 0.5 + 0.5, y = v.y * 0.5 + 0.5, off = Math.max(0, Math.abs(x - 0.5) - 0.5, Math.abs(y - 0.5) - 0.5); rays = S.rays * Math.max(0, 1 - off * 1.6); if (rays > 0) { mRays.uniforms.at.value.set(x, y); pass(mRays, rayT); } } }
      const o = mFinal.uniforms, pg = look.passing; o.useDof.value = soft ? 1 : 0; o.bloom.value = S.bloom; o.rays.value = rays; o.vignette.value = S.vignette; o.contrast.value = S.contrast; o.saturation.value = S.saturation; o.dim.value = S.dim; o.tint.value.set(S.tint); o.kind.value = pg.kind; o.pass.value = pg.k; o.passCol.value.set(pg.colour); o.aspect.value = W / H;
      o.tTone.value = S.tone ? S.tone.map : blank; if (S.tone) o.toneSize.value.set(S.tone.steps, S.tone.low, S.tone.high, 0); else o.toneSize.value.set(0, 0, 0, 0); pass(mFinal, target);
      renderer.shadowMap.autoUpdate = sa; renderer.toneMapping = old; },
    // the settings of a scene change over time: look.to(s, { dim: 0.3, blur: 14 }, 2). Numbers and colours glide; anything else changes at once. It gives back a promise
    to(s, o, sec = 1) { const sc = sceneOf(s), own = setLook(sc), from = look.settings(sc), a = {}, t0 = performance.now(), ms = Math.max(1, sec * 1000 / (+QS.get('speed') || 1)), id = Symbol('to'); own.moving = own.moving || {};
      for (const k of Object.keys(o)) { own.moving[k] = id; a[k] = typeof o[k] === 'number' && typeof from[k] === 'number' ? (e) => { own[k] = from[k] + (o[k] - from[k]) * e; } : typeof o[k] === 'string' && typeof from[k] === 'string' ? ((p, q) => (e) => { own[k] = `#${p.clone().lerp(q, e).getHexString()}`; })(new THREE.Color(from[k]), new THREE.Color(o[k])) : () => { own[k] = o[k]; }; }
      return new Promise((done) => { const step = () => { const t = Math.min(1, (performance.now() - t0) / ms), e = t * t * (3 - 2 * t); for (const k of Object.keys(a)) if (own.moving[k] === id) a[k](e); if (t < 1) requestAnimationFrame(step); else done(); }; step(); }); },
    // the surface that a camera passes: 'water', 'glass' or null, and how far through it is, from 0 to 1 (travel.js calls this)
    surface(kind, k = 0, colour) { look.passing.kind = kind === 'water' ? 1 : kind === 'glass' ? 2 : 0; look.passing.k = k; if (colour) look.passing.colour = colour; },
    dispose() { for (const t of [full, aoA, aoB, vol, lit, dof, rayT, ...down, ...up]) t.dispose(); } };
  return look; }

// takes over the level kit's stage. Call it once, after `import * as stage from '../../level-kit/stage.js'` and before the first scene:
//   const look = lookOn(stage, { vignette: 0.3 });
// The stage goes on calling its own effects; the scene is drawn here instead, and the stage's own passes for that picture are left out. A picture that a game draws into a target of its own
// (a robot's camera, a screen on a wall) is drawn plainly, as before; look2 = makeLook(stage.renderer) and look2.draw(scene, camera, target) gives such a picture the full look too
export function lookOn(stage, base = {}) { const r = stage.renderer, look = PLAIN ? { base, raw: r.render.bind(r), passing: {}, settings: (sc) => ({ ...SETTINGS, ...base, ...(sc.userData.look || {}) }), draw() {}, to: async (s, o) => { setLook(s, o); }, surface() {}, dispose() {} } : makeLook(r, base), raw = look.raw; let mine = false; const size = new THREE.Vector2();
  if (typeof document !== 'undefined') { const c = document.createElement('style'); c.textContent = '#label, .trial { display: none !important; }'; document.head.append(c); }   // the level kit's own note about placeholder words is shown in no game (owner, 8 Dec 2026)
  look.on = !PLAIN; look.stage = stage;
  r.render = function (scene, cam) { if (stage.cur && scene === stage.cur.scene && cam === stage.cam) { r.getDrawingBufferSize(size); tickLook(performance.now() / 1000, size.y); if (!look.on) return raw(scene, cam);
      const t = r.getRenderTarget(); look.draw(scene, cam, null, stage.cur); r.setRenderTarget(t); mine = true; queueMicrotask(() => { mine = false; }); return undefined; }
    if (mine && cam.type === 'Camera') return undefined; return raw(scene, cam); };
  return look; }

// ---- drifting specks ----------------------------------------------------------------------------------------------------------------------
// motes(s, { at: [x, y, z], box: [w, h, d], n: 500, size: 0.02, colour: '#fff1dc', bright: 1.6, flow: [0.02, 0.01, 0], wander: 0.12, beams: [beam, …], outside: 0.1, solid: false })
// at is the middle of the box they drift in; what leaves one side comes in at the other. flow is their way in units a second and wander how much each strays.
// beams: up to four from shafts(); the specks are then bright inside them, and only `outside` as bright elsewhere. solid: true for flakes and silt, which cover what is behind them, and false for dust, which adds light
export function motes(s, o = {}) { const n = o.n ?? 400, g = new THREE.BufferGeometry(), p = new Float32Array(n * 3), q = new Float32Array(n * 4); for (let i = 0; i < n * 3; i++) p[i] = Math.random(); for (let i = 0; i < n * 4; i++) q[i] = Math.random(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('rnd', new THREE.BufferAttribute(q, 4));
  const box = o.box || [10, 5, 10], beams = (o.beams || []).slice(0, 4), u = { time: SHARED.time, high: SHARED.high, box: { value: new THREE.Vector3(...box) }, flow: { value: new THREE.Vector3(...(o.flow || [0.03, 0.012, 0.02])) }, wander: { value: o.wander ?? 0.14 }, size: { value: o.size ?? 0.018 }, col: { value: new THREE.Color(o.colour || '#fff1dc').multiplyScalar(o.bright ?? 1.5) }, amount: { value: o.amount ?? 1 }, outside: { value: beams.length ? o.outside ?? 0.1 : 1 }, nb: { value: beams.length },
    inv: { value: Array.from({ length: 4 }, (_, i) => (beams[i] ? beams[i].inv : new THREE.Matrix4())) }, bA: { value: Array.from({ length: 4 }, () => new THREE.Vector4(1, 1, 1, 0)) }, bB: { value: Array.from({ length: 4 }, () => new THREE.Vector4()) } };
  const m = new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, blending: o.solid ? THREE.NormalBlending : THREE.AdditiveBlending, toneMapped: false,
    vertexShader: `attribute vec4 rnd; uniform float time, high, wander, size, outside, amount; uniform vec3 box, flow; uniform int nb; uniform mat4 inv[4]; uniform vec4 bA[4], bB[4]; varying float vL; ${INSIDE}
      void main() { vec3 p = position * box + flow * time * (0.55 + 0.9 * rnd.x) + wander * vec3(sin(time * (0.21 + rnd.y * 0.3) + rnd.z * 40.0), sin(time * (0.17 + rnd.z * 0.25) + rnd.x * 50.0) * 0.7, cos(time * (0.19 + rnd.x * 0.28) + rnd.y * 45.0)); p = mod(p, box);
        vec3 e = min(p, box - p) / box; float edge = smoothstep(0.0, 0.08, min(e.x, min(e.y, e.z))); vec4 w = modelMatrix * vec4(p - box * 0.5, 1.0), v = viewMatrix * w; float l = outside; for (int i = 0; i < 4; i++) { if (i >= nb) break; l += inBeam((inv[i] * w).xyz, bA[i], bB[i]); }
        vL = l * edge * (0.55 + 0.45 * sin(time * (0.7 + rnd.w) + rnd.w * 30.0)) * step(rnd.w, amount); gl_Position = projectionMatrix * v; float s = size * (0.5 + rnd.y) * projectionMatrix[1][1] * high / max(-v.z, 0.2); vL *= min(1.0, s * s * 0.5); gl_PointSize = clamp(s, 1.4, high * 0.05); }`,
    fragmentShader: `uniform vec3 col; varying float vL; void main() { float r = length(gl_PointCoord - 0.5) * 2.0, a = 1.0 - smoothstep(0.25, 1.0, r); if (a * vL < 0.004) discard; gl_FragColor = ${o.solid ? 'vec4(col, min(1.0, a * vL))' : 'vec4(col * a * vL, 1.0)'}; }` });
  const pts = new THREE.Points(g, m); pts.position.set(...(o.at || [0, box[1] / 2, 0])); pts.frustumCulled = false; pts.renderOrder = 5; pts.onBeforeRender = () => beams.forEach((b, i) => { beamA(b, u.bA.value[i]); beamB(b, u.bB.value[i]); if (!b.on) u.bA.value[i].z = 0; }); (o.parent || sceneOf(s)).add(pts);
  return { points: pts, set(v) { for (const k of ['amount', 'wander', 'size', 'outside']) if (v[k] != null) u[k].value = v[k]; if (v.flow) u.flow.value.set(...v.flow); if (v.colour) u.col.value.set(v.colour).multiplyScalar(v.bright ?? 1.5); }, remove() { pts.removeFromParent(); g.dispose(); m.dispose(); } }; }

// ---- reflections --------------------------------------------------------------------------------------------------------------------------
// mirror(mesh, { strength: 0.6, clear: 0.12, blur: 1.5, ripple: 0, patches: 0, colour: '#ffffff', scale: 1, hide: [things] })
// mesh is flat (a PlaneGeometry; its own front, +z, is the side that reflects) with a MeshStandardMaterial or MeshPhysicalMaterial. The place is drawn again as the surface sees it.
// strength is the reflection at a low angle and clear the share of it seen straight on; blur is 0 for a mirror, 1 to 2 for polish, 3 to 4 for wax or a damp stone; ripple bends it, as water does (0.01 to 0.05);
// patches: 0 is wet all over, 0.6 leaves only pools; scale is the sharpness of the drawing (1 is the page's own)
export function mirror(mesh, o = {}) { const mat = mesh.material, u = { tMir: { value: null }, mirM: { value: new THREE.Matrix4() }, mirN: { value: new THREE.Vector3(0, 1, 0) }, mirCol: { value: new THREE.Color(o.colour || '#ffffff') }, mirS: { value: o.strength ?? 0.6 }, mirC: { value: o.clear ?? 0.14 }, mirB: { value: o.blur ?? 1.5 }, mirR: { value: o.ripple ?? 0 }, mirP: { value: o.patches ?? 0 }, time: SHARED.time };
  const api = { mesh, on: !PLAIN, set(v) { const k = { strength: 'mirS', clear: 'mirC', blur: 'mirB', ripple: 'mirR', patches: 'mirP' }; for (const a of Object.keys(v)) if (k[a]) u[k[a]].value = v[a]; } }; if (PLAIN) return api;
  const rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: true }); u.tMir.value = rt.texture;
  mat.onBeforeCompile = (s) => { Object.assign(s.uniforms, u); s.vertexShader = `uniform mat4 mirM; varying vec4 vMir; varying vec3 vMirW;\n${s.vertexShader}`.replace('#include <begin_vertex>', '#include <begin_vertex>\nvMirW = ( modelMatrix * vec4( position, 1.0 ) ).xyz; vMir = mirM * vec4( vMirW, 1.0 );');
    s.fragmentShader = `uniform sampler2D tMir; uniform vec3 mirN, mirCol; uniform float mirS, mirC, mirB, mirR, mirP, time; varying vec4 vMir; varying vec3 vMirW;
      float mh( vec2 p ) { return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); } float mn( vec2 p ) { vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f ); return mix( mix( mh( i ), mh( i + vec2( 1, 0 ) ), f.x ), mix( mh( i + vec2( 0, 1 ) ), mh( i + vec2( 1, 1 ) ), f.x ), f.y ); }\n${s.fragmentShader}`
      .replace('#include <opaque_fragment>', `#include <opaque_fragment>
      { vec2 g = vMirW.xz + vMirW.y * vec2( 0.7, 0.3 ), uv = vMir.xy / vMir.w; if ( mirR > 0.0 ) uv += ( vec2( mn( g * 2.1 + time * 0.35 ), mn( g * 2.3 - time * 0.3 + 7.0 ) ) - 0.5 + ( vec2( mn( g * 6.0 - time * 0.5 ), mn( g * 5.6 + time * 0.55 ) ) - 0.5 ) * 0.4 ) * mirR;
        vec2 st = vec2( exp2( mirB ) ) / vec2( textureSize( tMir, 0 ) ) * 0.75; vec3 m = textureLod( tMir, uv, mirB ).rgb * 2.0; m += textureLod( tMir, uv + st * vec2( 1, 0.4 ), mirB ).rgb + textureLod( tMir, uv + st * vec2( -0.4, 1 ), mirB ).rgb + textureLod( tMir, uv + st * vec2( -1, -0.4 ), mirB ).rgb + textureLod( tMir, uv + st * vec2( 0.4, -1 ), mirB ).rgb;
        float f = pow( 1.0 - abs( dot( normalize( cameraPosition - vMirW ), mirN ) ), 3.0 ), k = mirS * mix( mirC, 1.0, f ); if ( mirP > 0.0 ) k *= smoothstep( mirP - 0.12, mirP + 0.12, mn( g * 0.55 ) * 0.7 + mn( g * 1.7 ) * 0.3 );
        gl_FragColor.rgb = mix( gl_FragColor.rgb, min( m / 6.0, vec3( 12.0 ) ) * mirCol, clamp( k, 0.0, 1.0 ) ); }`); }; mat.customProgramCacheKey = () => 'careers-mirror'; mat.needsUpdate = true;
  const vc = new THREE.PerspectiveCamera(), plane = new THREE.Plane(), clip = new THREE.Vector4(), pos = new THREE.Vector3(), eye = new THREE.Vector3(), n = new THREE.Vector3(), rot = new THREE.Matrix4(), look = new THREE.Vector3(), aim = new THREE.Vector3(), q = new THREE.Vector4(), size = new THREE.Vector2(); let busy = false, drawn = -1, by = null;
  mesh.onBeforeRender = (renderer, scene, cam) => { if (busy || !api.on || !cam.isPerspectiveCamera || MIRRORS.size) return; if (drawn === SHARED.frame && by === cam && SHARED.frame) return; drawn = SHARED.frame; by = cam;
    pos.setFromMatrixPosition(mesh.matrixWorld); eye.setFromMatrixPosition(cam.matrixWorld); rot.extractRotation(mesh.matrixWorld); n.set(0, 0, 1).applyMatrix4(rot); u.mirN.value.copy(n); const view = pos.clone().sub(eye); if (view.dot(n) > 0) return; view.reflect(n).negate().add(pos);
    rot.extractRotation(cam.matrixWorld); look.set(0, 0, -1).applyMatrix4(rot).add(eye); aim.copy(pos).sub(look).reflect(n).negate().add(pos); vc.position.copy(view); vc.up.set(0, 1, 0).applyMatrix4(rot).reflect(n); vc.lookAt(aim); vc.near = cam.near; vc.far = cam.far; vc.updateMatrixWorld(); vc.projectionMatrix.copy(cam.projectionMatrix);
    u.mirM.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(vc.projectionMatrix).multiply(vc.matrixWorldInverse);
    plane.setFromNormalAndCoplanarPoint(n, pos).applyMatrix4(vc.matrixWorldInverse); clip.set(plane.normal.x, plane.normal.y, plane.normal.z, plane.constant); const pm = vc.projectionMatrix; q.set((Math.sign(clip.x) + pm.elements[8]) / pm.elements[0], (Math.sign(clip.y) + pm.elements[9]) / pm.elements[5], -1, (1 + pm.elements[10]) / pm.elements[14]); clip.multiplyScalar(2 / clip.dot(q)); pm.elements[2] = clip.x; pm.elements[6] = clip.y; pm.elements[10] = clip.z + 1 - 0.003; pm.elements[14] = clip.w; vc.projectionMatrixInverse.copy(pm).invert();
    renderer.getDrawingBufferSize(size); const w = Math.max(4, Math.floor(size.x * (o.scale ?? 0.75))), h = Math.max(4, Math.floor(size.y * (o.scale ?? 0.75))); if (rt.width !== w || rt.height !== h) rt.setSize(w, h);
    const t = renderer.getRenderTarget(), sa = renderer.shadowMap.autoUpdate, tm = renderer.toneMapping, hide = [mesh, ...(o.hide || [])], was = hide.map((x) => x.visible); hide.forEach((x) => { x.visible = false; }); busy = true; MIRRORS.add(api); renderer.shadowMap.autoUpdate = false; renderer.toneMapping = THREE.NoToneMapping;
    renderer.setRenderTarget(rt); renderer.state.buffers.depth.setMask(true); if (renderer.autoClear === false) renderer.clear(); renderer.render(scene, vc); renderer.shadowMap.autoUpdate = sa; renderer.toneMapping = tm; renderer.setRenderTarget(t); hide.forEach((x, i) => { x.visible = was[i]; }); busy = false; MIRRORS.delete(api); if (cam.viewport) renderer.state.viewport(cam.viewport); };
  return api; }
const MIRRORS = new Set();   // while one mirror is being drawn no other mirror draws, so two that face each other do not go on for ever

// what metal and glass reflect when nothing else tells them: a plain room of light. environment(renderer, { top, side, floor, lamps: [{ at: [x, y, z], size: [w, h], colour, power }] }) gives a texture; scene.environment = it
export function environment(renderer, { top = '#e8eef6', side = '#b9c2cc', floor = '#6d6257', lamps = [{ at: [-6, 4, 2], size: [4, 5], colour: '#fff3e2', power: 7 }], soft = 0.03 } = {}) { const sc = new THREE.Scene(), m = (c, k = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.BackSide, toneMapped: false });
  sc.add(new THREE.Mesh(new THREE.BoxGeometry(20, 12, 20), [m(side), m(side), m(top), m(floor), m(side, 0.8), m(side, 1.1)])); for (const l of lamps) { const q = new THREE.Mesh(new THREE.PlaneGeometry(...l.size), new THREE.MeshBasicMaterial({ color: new THREE.Color(l.colour || '#ffffff').multiplyScalar(l.power ?? 6), side: THREE.DoubleSide, toneMapped: false })); q.position.set(...l.at); q.lookAt(0, 0, 0); sc.add(q); }
  const g = new THREE.PMREMGenerator(renderer), tm = renderer.toneMapping; renderer.toneMapping = THREE.NoToneMapping; const t = g.fromScene(sc, soft).texture; renderer.toneMapping = tm; g.dispose(); sc.traverse((x) => { if (x.geometry) x.geometry.dispose(); }); return t; }
// a pane or a jar. bend: true bends what is behind it (for a few near things; it draws the place once more), and false is a clear pane that only shines
export function glass({ colour = '#eaf6fa', see = 0.16, rough = 0.04, bend = false, thick = 0.25 } = {}) { return bend ? new THREE.MeshPhysicalMaterial({ color: colour, transmission: 1, thickness: thick, ior: 1.42, roughness: rough, metalness: 0, envMapIntensity: 1.4 }) : new THREE.MeshPhysicalMaterial({ color: colour, transparent: true, opacity: see, roughness: rough, metalness: 0, clearcoat: 1, clearcoatRoughness: rough, envMapIntensity: 1.8, depthWrite: false }); }

// ---- rain and snow on glass ----------------------------------------------------------------------------------------------------------------
// const pane = onGlass({ kind: 'rain', w: 3, h: 2, amount: 0.7, sky: '#cfe0ee', ground: '#3d4a55', drop: 1 }); pane.mesh is a flat thing w by h, facing +z, to be put a little in front of the window's glass.
// In every drop the view stands on its head, as it does in a real one: the ground's colour at its top and the sky's at its foot.
// kind 'snow': flakes that settle along the foot of the pane; pane.set({ settle: 0.5 }) is how deep, and pane.slide(seconds) lets the sheet slip off. pane.set({ amount }) is how much is falling.
// pane.shadow({ w, d }) gives a second flat thing for the floor or a wall: the moving shadow of the same drops or flakes. Lay it a hair above the surface, where the light from the window falls
const DROPS = `uniform float time, amount, drop, slide; uniform vec2 size; varying vec2 vUv;
float h1(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float n1(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h1(i), h1(i + vec2(1, 0)), f.x), mix(h1(i + vec2(0, 1)), h1(i + vec2(1, 1)), f.x), f.y); }
float beads(vec2 p, float cell, float t) { vec2 q = p / cell, id = floor(q), f = fract(q) - 0.5; float a = h1(id), b = h1(id + 17.3), life = fract(t * (0.03 + 0.05 * b) + a); vec2 c = (vec2(h1(id + 5.1), h1(id + 9.7)) - 0.5) * 0.55; float r = (0.12 + 0.2 * b) * step(a, amount) * smoothstep(0.0, 0.12, life) * (1.0 - smoothstep(0.8, 1.0, life)); return r < 0.02 ? 0.0 : max(0.0, 1.0 - dot(f - c, f - c) / (r * r)); }
float runs(vec2 p, vec2 cell, float t, float seed) { float col = floor(p.x / cell.x), s = h1(vec2(col, seed)); vec2 q = vec2(p.x / cell.x - col, p.y / cell.y + t * (0.1 + 0.12 * s) + s * 7.0), id = vec2(col, floor(q.y)); q.y = fract(q.y); float a = h1(id + seed), T = t * 0.8 + a * 6.2832; if (a > amount) return 0.0;
  float x = 0.5 + (a - 0.5) * 0.5 + sin(p.y * 9.0 + a * 20.0) * 0.07, y = 0.5 - sin(T + sin(T + sin(T) * 0.5)) * 0.36; vec2 d = (q - vec2(x, y)) * cell; float r = cell.x * (0.17 + 0.1 * a); d.y *= d.y > 0.0 ? 0.62 : 1.0; float head = max(0.0, 1.0 - dot(d, d) / (r * r));
  float up = step(y, q.y) * (1.0 - smoothstep(y, y + 0.5, q.y)), tr = smoothstep(r * 0.5, r * 0.1, abs(d.x)) * up * 0.35; vec2 e = vec2(d.x, (fract(p.y / (r * 2.6)) - 0.5) * r * 2.6); float dots = max(0.0, 1.0 - dot(e, e) / (r * r * 0.2)) * up; return max(head, max(tr, dots * 0.8)); }
float rain(vec2 p) { p /= drop; return max(max(beads(p, 0.07, time), beads(p + 3.7, 0.12, time * 0.8)), max(runs(p, vec2(0.17, 1.1), time, 1.0), runs(p * 1.35 + 2.0, vec2(0.17, 1.1), time * 1.2, 7.0))); }
float flakes(vec2 p, float cell, float v) { vec2 q = p / cell; q.y += time * v / cell; q.x += sin(time * 0.6 + floor(q.y) * 2.0) * 0.12; vec2 id = floor(q), f = fract(q) - 0.5, c = (vec2(h1(id + 5.1), h1(id + 9.7)) - 0.5) * 0.6; float r = 0.1 + 0.13 * h1(id + 2.0); return step(h1(id), amount) * (1.0 - smoothstep(r * 0.3, r, length(f - c))); }`;
export function onGlass(o = {}) { const snow = o.kind === 'snow', w = o.w ?? 2, h = o.h ?? 1.5, u = { time: SHARED.time, amount: { value: o.amount ?? 0.6 }, drop: { value: o.drop ?? 1 }, size: { value: new THREE.Vector2(w, h) }, slide: { value: 0 }, settle: { value: o.settle ?? 0.35 }, sky: { value: new THREE.Color(o.sky || '#d6e4f0') }, ground: { value: new THREE.Color(o.ground || '#46525e') } };
  const V = 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', put = (frag, x) => new THREE.ShaderMaterial({ uniforms: u, vertexShader: V, fragmentShader: `${DROPS}\nuniform vec3 sky, ground; uniform float settle;\n${frag}`, transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, ...x });
  const m = put(snow ? `void main() { vec2 p = (vUv - 0.5) * size; float top = settle * size.y * (0.55 + 0.45 * n1(vec2(vUv.x * size.x * 1.6, 3.0))) * (0.8 + 0.2 * n1(vec2(vUv.x * size.x * 9.0, 1.0))), y = vUv.y * size.y + slide * size.y * (1.15 + 0.12 * n1(vec2(vUv.x * size.x * 3.0, 8.0))), gone = step(slide * size.y * 1.4 - 0.0001, 0.0);
      float lie = (1.0 - smoothstep(top - 0.05, top + 0.02, y)), tear = slide > 0.0 ? smoothstep(-0.02, 0.05, y - 0.0) : 1.0; lie *= tear; float shade = 0.72 + 0.28 * smoothstep(top - 0.28, top, y) + (n1(p * 14.0) - 0.5) * 0.09;
      float f = max(flakes(p, 0.16, 0.5), flakes(p + 4.0, 0.09, 0.32) * 0.7), stuck = step(h1(floor(p / 0.045)), settle * 0.16) * (1.0 - smoothstep(0.1, 0.42, length(fract(p / 0.045) - 0.5))) * (1.0 - smoothstep(0.0, 1.0, vUv.y - settle * 1.6)); float a = max(lie, max(f * 0.85, stuck * 0.8 * (1.0 - slide)));
      if (a < 0.01) discard; gl_FragColor = vec4(mix(ground, sky, 0.75) * mix(1.0, shade * 1.25, lie) + 0.15 * f, a); }`
    : `void main() { vec2 p = (vUv - 0.5) * size, e = vec2(0.004 * drop, 0.0); float a = rain(p); if (a < 0.02) discard; vec2 n = vec2(rain(p + e.xy) - rain(p - e.xy), rain(p + e.yx) - rain(p - e.yx)); n = clamp(n * 1.4, -1.0, 1.0); float up = clamp(0.5 + n.y * 0.62, 0.0, 1.0);
      vec3 c = mix(ground, sky, up) * (0.72 + 0.5 * up); c += sky * smoothstep(0.55, 0.95, dot(normalize(vec3(-n, 0.55)), normalize(vec3(-0.45, 0.6, 0.62)))) * 0.9; gl_FragColor = vec4(c, smoothstep(0.02, 0.3, a) * 0.86); }`);
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); mesh.renderOrder = 4; let n = 0;
  return { mesh, set(v) { for (const k of ['amount', 'settle', 'drop', 'slide']) if (v[k] != null) u[k].value = v[k]; if (v.sky) u.sky.value.set(v.sky); if (v.ground) u.ground.value.set(v.ground); },
    // the sheet of snow slips off the pane; afterwards nothing lies there until settle is set again
    slide(sec = 1.6) { const id = ++n, t0 = performance.now(), ms = sec * 1000 / (+QS.get('speed') || 1); return new Promise((done) => { const f = () => { if (id !== n) return done(); const t = Math.min(1, (performance.now() - t0) / ms); u.slide.value = t * t; if (t < 1) return requestAnimationFrame(f); u.settle.value = 0; u.slide.value = 0; done(); }; f(); }); },
    shadow({ w: a = w, d = h * 1.4, dark = 0.34 } = {}) { const s = put(snow ? `void main() { vec2 p = (vUv - 0.5) * size; float f = 0.0; for (int i = 0; i < 4; i++) f += flakes(p + vec2(i == 0 || i == 2 ? 0.02 : -0.02, i < 2 ? 0.02 : -0.02), 0.26, 0.42); vec2 g = min(vUv, 1.0 - vUv); float e = smoothstep(0.0, 0.12, min(g.x, g.y)); gl_FragColor = vec4(vec3(1.0 - f * 0.25 * ${dark.toFixed(3)} * e), 1.0); }`
        : `void main() { vec2 p = (vUv - 0.5) * size; float f = 0.0, c = rain(p); for (int i = 0; i < 6; i++) { float a = float(i) * 1.0472; f += rain(p + vec2(cos(a), sin(a)) * 0.018 * drop); } f /= 6.0; vec2 g = min(vUv, 1.0 - vUv); float e = smoothstep(0.0, 0.12, min(g.x, g.y)); gl_FragColor = vec4(vec3(1.0 + (c * 0.35 - f * ${dark.toFixed(3)} * 2.0) * e), 1.0); }`, { blending: THREE.MultiplyBlending, premultipliedAlpha: false });
      const q = new THREE.Mesh(new THREE.PlaneGeometry(a, d), s); q.renderOrder = 3; return q; }, remove() { mesh.removeFromParent(); m.dispose(); } }; }
