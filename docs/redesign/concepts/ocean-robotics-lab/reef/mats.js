// The materials of the sea, and the water itself as far as it lies between the eye and a thing (DIRECTION.md, sections 4 and 5.1).
//   wet(hex, kind, o)   a lit material for under the water. kind: 'rock' | 'ground' | 'coral' | 'plain' | 'fish'. It takes its colours from the mesh when o.vertex is true
//   dry(hex, o)         a lit material for on board: metal, plastic, cloth, skin
//   glow(hex, k)        brighter than white, so that it glows
// Far things fade into the colour of the water in the direction they are seen: lighter above, darker below, never black. When the water is full of silt the same thing happens in brown.
import { THREE } from './geo.js';
export { THREE };
const lin = (hex) => new THREE.Color(hex);

// ---- what every shader of the sea shares ----
export const NOISE = `
float h3(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y), mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }`;
export const WATER = `
vec3 waterAt(vec3 d, vec3 base){ float u = clamp(d.y * 0.5 + 0.5, 0.0, 1.0), silt = smoothstep(0.0, 0.05, base.r - base.b * 0.6);
  vec3 lo = mix(vec3(0.30, 0.42, 0.50), vec3(0.62), silt), hi = mix(vec3(2.6, 1.75, 1.5), vec3(1.28), silt);
  return base * mix(mix(lo, vec3(1.0), smoothstep(0.15, 0.5, u)), hi, smoothstep(0.48, 0.86, u)); }`;
// the two lamps, as every effect sees them: where they are, which way they point and how strong they are. Grebe sets these before every picture
export const U = { uT: { value: 0 }, uCaus: { value: 1 }, uLp: { value: [new THREE.Vector3(), new THREE.Vector3()] }, uLd: { value: [new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 0, 1)] }, uLk: { value: 0 }, uBase: { value: lin('#17708f') }, uDense: { value: 0.05 }, uPx: { value: 530 } };
export const LAMPS = `uniform vec3 uLp[2]; uniform vec3 uLd[2]; uniform float uLk;
float lampAt(vec3 p){ float s = 0.0; for (int i = 0; i < 2; i++) { vec3 v = p - uLp[i]; float d = length(v), c = dot(v / max(d, 0.001), uLd[i]); s += smoothstep(0.885, 0.965, c) * smoothstep(0.0, 0.12, d) / (0.25 + 0.2 * d * d); } return s * uLk; }`;

// ---- the water between the eye and a thing: three.js's own haze, given a direction ----
const C = THREE.ShaderChunk;
C.fog_pars_vertex = '#ifdef USE_FOG\n varying float vFogDepth; varying vec3 vFogW;\n#endif';
C.fog_vertex = '#ifdef USE_FOG\n vFogDepth = - mvPosition.z; vFogW = ( inverse( viewMatrix ) * mvPosition ).xyz;\n#endif';
C.fog_pars_fragment = `#ifdef USE_FOG\n uniform vec3 fogColor; uniform float fogDensity; varying float vFogDepth; varying vec3 vFogW;\n${WATER}\n#endif`;
C.fog_fragment = '#ifdef USE_FOG\n vec3 fogRay = vFogW - cameraPosition; float fogLen = length( fogRay ); float fogFactor = 1.0 - exp( - fogDensity * fogDensity * fogLen * fogLen );\n gl_FragColor.rgb = mix( gl_FragColor.rgb, waterAt( fogRay / max( fogLen, 0.001 ), fogColor ), fogFactor );\n#endif';

// ---- the surfaces ----
const LOOK = {
  rock: { col: 'float nA = n3(vWp * 1.7), nB = n3(vWp * 7.3), nC = n3(vWp * 23.0); diffuseColor.rgb *= 0.60 + 0.46 * nA + 0.26 * nB + 0.16 * (nC - 0.5); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.72, 0.98, 0.80), smoothstep(0.55, 0.8, nA) * 0.55);', bump: 'nB * 0.6 + nC * 0.4', k: 0.05 },
  ground: { col: 'float nA = n3(vWp * 0.9), nB = n3(vWp * 6.0), nC = n3(vWp * 31.0); float rip = 0.5 + 0.5 * sin(vWp.z * 15.0 + vWp.x * 3.0 + nA * 9.0); diffuseColor.rgb *= 0.70 + 0.30 * nA + 0.16 * rip + 0.20 * (nC - 0.5);', bump: 'rip * 0.5 + nC * 0.3 + nB * 0.4', k: 0.035 },
  coral: { col: 'float nA = n3(vWp * 4.0); vec3 pc = vWp * 26.0, pi = floor(pc), pf = fract(pc) - 0.5; float pd = length(pf - (vec3(h3(pi), h3(pi + 7.1), h3(pi + 13.7)) - 0.5) * 0.5), dot1 = smoothstep(0.38, 0.16, pd); diffuseColor.rgb *= 0.76 + 0.32 * nA; diffuseColor.rgb = mix(diffuseColor.rgb, min(diffuseColor.rgb * 1.5 + 0.10, vec3(1.0)), dot1 * 0.55);', bump: 'dot1 * 0.8 + nA * 0.4', k: 0.012 },
  plain: null, fish: null };
export function wet(hex = '#ffffff', kind = 'plain', o = {}) { const L = LOOK[kind], m = new THREE.MeshStandardMaterial({ color: hex, roughness: o.rough ?? (kind === 'coral' ? 0.62 : kind === 'plain' ? 0.45 : 0.9), metalness: o.metal ?? 0, vertexColors: !!o.vertex, side: o.side || THREE.FrontSide }); if (o.map) m.map = o.map; if (o.em) { m.emissive.set(o.em); m.emissiveIntensity = o.emk ?? 1; } m.envMapIntensity = o.env ?? 1;
  const sway = o.sway ? (kind === 'fish' ? 'transformed.x += sin(uT * 10.0 + aPhase + position.z * 9.0) * aSway;' : 'transformed += vec3(sin(uT * 0.9 + position.x * 1.3 + position.z * 1.7), 0.0, cos(uT * 0.7 + position.z * 1.1)) * aSway;') : '';
  m.onBeforeCompile = (s) => { Object.assign(s.uniforms, { uT: U.uT, uCaus: U.uCaus, uLp: U.uLp, uLd: U.uLd, uLk: U.uLk });
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nvarying vec3 vWp; uniform float uT;\n${sway ? 'attribute float aSway;' : ''}\n${sway && kind === 'fish' ? 'attribute float aPhase;' : ''}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n${sway}`)
      .replace('#include <project_vertex>', '#include <project_vertex>\nvec4 wp4 = vec4(transformed, 1.0);\n#ifdef USE_INSTANCING\nwp4 = instanceMatrix * wp4;\n#endif\nvWp = (modelMatrix * wp4).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vWp; uniform float uT; uniform float uCaus;\n${NOISE}\n${LAMPS}`);
    // colour is seen only where a lamp shines (DIRECTION.md, section 4.2): elsewhere the water has taken it away and the same thing is blue-grey. keep: how much of its own colour a thing holds while the lamps are lit
    s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>\n${L ? L.col : ''}\n{ float lk = clamp(max(smoothstep(0.02, 0.26, lampAt(vWp)), ${(o.keep ?? 0).toFixed(3)} * min(uLk * 2.0, 1.0)), 0.13, 1.0), gy = dot(diffuseColor.rgb, vec3(0.34, 0.46, 0.20)); diffuseColor.rgb = mix(gy * vec3(0.66, 0.96, 1.12), diffuseColor.rgb, lk); }`);
    if (L) s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n{ float hB = (${L.bump}) * ${L.k.toFixed(4)}; vec3 pX = dFdx(-vViewPosition), pY = dFdy(-vViewPosition), r1 = cross(pY, normal), r2 = cross(normal, pX); float dd = dot(pX, r1); normal = normalize(abs(dd) * normal - sign(dd) * (dFdx(hB) * r1 + dFdy(hB) * r2) + normal * 1e-9); }`);
    // the rippling net of light that the surface throws on everything that faces up
    s.fragmentShader = s.fragmentShader.replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
{ vec2 q = vWp.xz * 1.15 + vWp.y * 0.35; q += 0.35 * vec2(sin(q.y * 1.7 + uT), cos(q.x * 1.9 - uT * 1.1)); q += 0.22 * vec2(sin(q.y * 3.1 - uT * 1.3), cos(q.x * 2.7 + uT * 0.8));
  float na = abs(sin(q.x * 2.1 + sin(q.y * 1.3) * 1.2)), nb = abs(sin(q.y * 2.3 + sin(q.x * 1.1) * 1.3)), nc = abs(sin((q.x + q.y) * 1.5 + uT * 0.3)), web = pow(1.0 - min(min(na, nb), nc), 9.0);
  float up = clamp(inverseTransformDirection(normal, viewMatrix).y * 1.3 - 0.2, 0.0, 1.0); reflectedLight.directDiffuse += uCaus * web * up * material.diffuseColor * vec3(0.10, 0.40, 0.50); }`); };
  m.customProgramCacheKey = () => `wet-${kind}-${sway ? 1 : 0}-${o.keep ?? 0}`; return m; }

// ---- on board ----
const TEX = {}; const canvas = (w, h, f) => { if (typeof document === 'undefined') return null; const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; };
export const canvasTex = canvas;
const PIC = {
  brushed: (x, w, h) => { x.fillStyle = '#e9ebee'; x.fillRect(0, 0, w, h); let s = 9; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647); for (let i = 0; i < 1500; i++) { const g = 200 + r() * 55; x.fillStyle = `rgba(${g},${g},${g},0.35)`; x.fillRect(r() * w - 60, r() * h, 60 + r() * 220, 1); } },
  knit: (x, w, h) => { x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(0,0,0,0.42)'; x.lineWidth = 5; x.lineCap = 'round'; for (let j = 0; j < 10; j++) for (let i = 0; i < 10; i++) { const X = i * w / 10, Y = j * h / 10, a = w / 10, b = h / 10; x.beginPath(); x.moveTo(X + 3, Y + 3); x.lineTo(X + a / 2, Y + b - 3); x.lineTo(X + a - 3, Y + 3); x.stroke(); } },
  braid: (x, w, h) => { x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(70,20,0,0.5)'; x.lineWidth = 7; for (let i = -4; i < 9; i++) { x.beginPath(); x.moveTo(i * w / 4, 0); x.lineTo((i + 2) * w / 4, h); x.moveTo((i + 2) * w / 4, 0); x.lineTo(i * w / 4, h); x.stroke(); } } };
export const picture = (name) => (TEX[name] = TEX[name] || canvas(256, 256, PIC[name]));
export function dry(hex, o = {}) { const m = new THREE.MeshStandardMaterial({ color: hex, roughness: o.rough ?? 0.6, metalness: o.metal ?? 0 }); if (o.tex) { const t = picture(o.tex); if (t) { m.map = t.clone(); m.map.repeat.set(...(o.rep || [1, 1])); m.map.needsUpdate = true; } } if (o.em) { m.emissive.set(o.em); m.emissiveIntensity = o.emk ?? 1; } if (o.op !== undefined) { m.transparent = true; m.opacity = o.op; m.depthWrite = false; } m.envMapIntensity = o.env ?? 1; return m; }
export const glow = (hex, k = 1.6, op) => { const m = new THREE.MeshBasicMaterial({ color: lin(hex).multiplyScalar(k), fog: false }); if (op !== undefined) { m.transparent = true; m.opacity = op; m.depthWrite = false; } return m; };
