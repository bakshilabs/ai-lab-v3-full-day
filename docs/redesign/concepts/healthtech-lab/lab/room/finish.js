// finish.js: the surface of the Helper Hand. A colour and a wrap that spread over it from the place that was touched.
//
//   const f = finish({ colour: '#f2eee6', wrap: 'plastic' });
//   f.shell, f.joint                       two materials: the shells, and the joints in a deeper tone of the same colour
//   f.spread({ colour, wrap, from })       from is a point in the axes of the open hand. What is left out stays as it is
//   f.tick(seconds)                        once for every picture;  f.now is { colour, wrap }
//
// Every shape that uses these materials needs the attribute `rest`: where each of its points was when the hand was open. hand.js writes it. So the
// grain of the cork and the threads of the cloth stay on the finger when it bends.
//
// The surfaces are worked out and are not pictures, so they stay sharp however near the camera comes.
import { THREE } from '../../../level-kit/stage.js';

export const WRAPS = ['plastic', 'metal', 'pearl', 'cork', 'woven'];

const SURFACE = `
uniform vec3 colourA, colourB, from;
uniform int wrapA, wrapB;
uniform float reach, deeper;
varying vec3 vRest, vRestN;

float chance(vec3 p) {
  p = fract(p * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.x + p.y) * p.z);
}
float cloud(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(chance(i), chance(i + vec3(1, 0, 0)), f.x), mix(chance(i + vec3(0, 1, 0)), chance(i + vec3(1, 1, 0)), f.x), f.y),
    mix(mix(chance(i + vec3(0, 0, 1)), chance(i + vec3(1, 0, 1)), f.x), mix(chance(i + vec3(0, 1, 1)), chance(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
// the pieces of cork: x is how near the edge of a piece this point is, and y is the piece's own chance
vec2 pieces(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  float one = 9.0, two = 9.0, own = 0.0;
  for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) for (int z = -1; z <= 1; z++) {
    vec3 c = vec3(x, y, z);
    vec3 at = c + vec3(chance(i + c), chance(i + c + 17.0), chance(i + c + 41.0)) - f;
    float d = dot(at, at);
    if (d < one) { two = one; one = d; own = chance(i + c + 7.0); } else if (d < two) { two = d; }
  }
  return vec2(sqrt(two) - sqrt(one), own);
}
// the two directions that lie in the surface here
vec2 flatAt(vec3 p) {
  vec3 n = abs(vRestN);
  return n.z > n.x && n.z > n.y ? p.xy : n.x > n.y ? p.zy : p.xz;
}
// woven cloth: x is the height of the thread, y is which of the two threads is on top
vec2 threads(vec2 q) {
  vec2 i = floor(q), f = fract(q) - 0.5;
  float over = mod(i.x + i.y, 2.0);
  vec2 a = over > 0.5 ? f.xy : f.yx;
  float round_ = sqrt(max(0.0, 1.0 - a.x * a.x * 4.6));
  float bend = cos(a.y * 3.14159 * 0.92);
  return vec2(round_ * (0.45 + 0.55 * bend), over);
}
float heightOf(int wrap, vec3 p) {
  if (wrap == 3) {
    vec2 c = pieces(p * 62.0);
    return smoothstep(0.0, 0.22, c.x) * 0.0016 * (0.6 + 0.6 * c.y);
  }
  if (wrap == 4) return threads(flatAt(p) * 74.0).x * 0.0042;
  return 0.0;
}
struct Finish {
  vec3 colour;
  float rough;
  float metal;
  float coat;
};
Finish finishOf(int wrap, vec3 colour, vec3 p, float facing) {
  Finish f;
  f.colour = colour; f.rough = 0.42; f.metal = 0.0; f.coat = 0.35;
  if (wrap == 1) {
    // painted metal: a clear coat over small flakes
    float flake = chance(floor(p * 420.0));
    float seen = 1.0 - smoothstep(0.35, 1.2, length(fwidth(p)) * 420.0);
    f.colour = colour * (1.0 + (flake - 0.5) * 0.5 * seen);
    f.rough = 0.30 + flake * 0.10 * seen; f.metal = 0.72; f.coat = 1.0;
  } else if (wrap == 2) {
    // pearl: its colour turns as the surface turns away
    float turn = pow(1.0 - facing, 1.4);
    vec3 other = clamp(colour.brg * 0.55 + vec3(0.42, 0.40, 0.52), 0.0, 1.0);
    vec3 sheen = 0.5 + 0.5 * cos(6.28318 * (turn * 0.9 + cloud(p * 7.0) * 0.22) + vec3(0.0, 2.1, 4.2));
    f.colour = mix(mix(colour, vec3(0.93, 0.91, 0.90), 0.34), other, turn * 0.75) * (0.88 + 0.20 * sheen);
    f.rough = 0.24; f.metal = 0.12; f.coat = 1.0;
  } else if (wrap == 3) {
    vec2 c = pieces(p * 62.0);
    vec3 cork = mix(vec3(0.46, 0.27, 0.14), vec3(0.74, 0.50, 0.29), c.y);
    f.colour = mix(cork, colour * (0.62 + 0.62 * c.y), 0.62) * mix(0.55, 1.0, smoothstep(0.02, 0.16, c.x));
    f.rough = 0.92; f.coat = 0.0;
  } else if (wrap == 4) {
    vec2 q = flatAt(p) * 74.0;
    vec2 t = threads(q);
    float fine = 0.94 + 0.12 * cloud(vec3(q * 3.0, 1.0));
    vec3 pale = mix(colour, vec3(0.95, 0.91, 0.84), 0.42);
    f.colour = mix(colour * 0.92, pale, t.y) * (0.45 + 0.62 * t.x) * fine;
    f.rough = 0.95; f.coat = 0.0;
  }
  return f;
}
// 0 where the old finish is, 1 where the new one has come. The edge runs a little unevenly, as wet paint does
float comeTo() {
  float far = distance(vRest, from) + (cloud(vRest * 13.0) - 0.5) * 0.09 + (cloud(vRest * 47.0) - 0.5) * 0.02;
  return reach - far;
}`;

function dress(material, u, deeper) {
  const own = { ...u, deeper: { value: deeper } };
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, own);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>
        attribute vec3 rest, restN; varying vec3 vRest, vRestN;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vRest = rest; vRestN = restN;`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\n${SURFACE}`)
      .replace('#include <color_fragment>', `
        float come = comeTo();
        // light.js has names of its own in this place (soft, air, around, turned, dim), so none of them is used here
        float arrived = clamp(come / max(fwidth(come), 1e-5) + 0.5, 0.0, 1.0);
        int wrapHere = come > 0.0 ? wrapB : wrapA;
        // the joints are always painted metal, in a deeper tone
        if (deeper < 1.0) wrapHere = wrapHere == 0 ? 0 : 1;
        vec3 colourHere = mix(colourA, colourB, arrived) * deeper;
        float facing = clamp(dot(normalize(vViewPosition), normalize(vNormal) * (gl_FrontFacing ? 1.0 : -1.0)), 0.0, 1.0);
        Finish here = finishOf(wrapHere, colourHere, vRest, facing);
        // the wet edge
        float wet = exp(-pow(come * 26.0, 2.0)) * step(0.001, reach) * step(reach, 1.9);
        here.colour = mix(here.colour, colourB * deeper, wet * 0.6);
        here.rough = mix(here.rough, 0.12, wet);
        here.coat = mix(here.coat, 1.0, wet);
        diffuseColor.rgb = here.colour;`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = here.rough;')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = here.metal;')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        {
          // relief, from the height at this point and at its two neighbours
          vec3 px = dFdx(vRest), py = dFdy(vRest);
          float grain = length(px) + length(py);
          float keep = 1.0 - smoothstep(0.006, 0.016, grain);
          float bump = wet * 0.004;
          if (keep > 0.0 && wrapHere > 2) {
            float h = heightOf(wrapHere, vRest);
            vec2 dh = vec2(heightOf(wrapHere, vRest + px) - h, heightOf(wrapHere, vRest + py) - h) * keep;
            vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition);
            // the heights are in lengths of the hand, so they are made as large as the hand is here
            float size = length(sx) / max(length(px), 1e-6);
            vec3 r1 = cross(sy, normal), r2 = cross(normal, sx);
            float det = dot(sx, r1) * (gl_FrontFacing ? 1.0 : -1.0);
            normal = normalize(abs(det) * normal - sign(det) * (dh.x * r1 + dh.y * r2) * size);
          }
        }`)
      .replace('#include <lights_physical_fragment>', `#include <lights_physical_fragment>
        #ifdef USE_CLEARCOAT
          material.clearcoat *= here.coat;
        #endif`);
  };
  material.customProgramCacheKey = () => 'helper hand finish';
  return material;
}

export function finish({ colour = '#f2eee6', wrap = 'plastic' } = {}) {
  const number = (name) => Math.max(0, WRAPS.indexOf(name));
  const u = {
    colourA: { value: new THREE.Color(colour) }, colourB: { value: new THREE.Color(colour) },
    wrapA: { value: number(wrap) }, wrapB: { value: number(wrap) },
    from: { value: new THREE.Vector3() }, reach: { value: 2 },
  };
  const made = () => new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.4, clearcoat: 1, clearcoatRoughness: 0.09 });
  const f = {
    shell: dress(made(), u, 1), joint: dress(made(), u, 0.58), now: { colour, wrap }, uniforms: u, run: null,
    get spreading() { return !!f.run; },
    /** Something new comes from a point. If the last one is still on its way it is finished at once, so a quick child is never held up. */
    spread({ colour: c = f.now.colour, wrap: w = f.now.wrap, from = [0, 0.3, 0.08], seconds = 0.85 }) {
      if (c === f.now.colour && w === f.now.wrap) return false;
      u.colourA.value.copy(u.colourB.value);
      u.wrapA.value = u.wrapB.value;
      u.colourB.value.set(c);
      u.wrapB.value = number(w);
      u.from.value.set(...from);
      u.reach.value = 0.03;
      f.now = { colour: c, wrap: w };
      f.run = { t: 0, seconds };
      return true;
    },
    tick(dt) {
      if (!f.run) return;
      f.run.t += dt / f.run.seconds;
      const k = Math.min(1, f.run.t);
      // quick under the pointer at first, then it runs on to the far end
      u.reach.value = 0.03 + 1.45 * (1 - (1 - k) ** 1.7);
      if (k >= 1) { u.reach.value = 2; f.run = null; }
    },
  };
  return f;
}
