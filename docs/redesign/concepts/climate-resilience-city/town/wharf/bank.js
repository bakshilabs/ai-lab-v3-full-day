// bank.js: what is seen on the bank: the painted ground and what grows on it, the puddles, the river, the rain, and the things the child places.
//
//   const bank = makeBank(place);
//   bank.ground(list)      shows 80 squares of ground; bank.things.set(list) shows the placed things
//   bank.tick(t, dt)       is called before every picture
// Everything here takes the light of the place (place.light.surface), so it changes with the weather like the baked bank round it.
import { THREE } from '../../../level-kit/stage.js';
import { mirror } from '../../../careers-chapter/shell/look.js';
import { BACK, COLS, EAST, LEVEL, ROWS, SQUARE, WEST, height } from './layout.js';
import { CELL, NX, NZ, Water } from './water.js';

// the numbers of the kinds of ground in the record (levels/7-my-resilient-waterfront: { ground: [80], … }). This first piece has two of them
export const GROUND = { bare: 0, meadow: 2, wetland: 3 };
const LONG = EAST - WEST, DEEP = -BACK;

const NOISE = `
float hash2(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float soft2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash2(i), hash2(i + vec2(1, 0)), f.x), mix(hash2(i + vec2(0, 1)), hash2(i + vec2(1, 1)), f.x), f.y); }`;
// rings where drops fall on water: how much the surface leans at this point
const RINGS = `
vec2 ringsAt(vec2 p, float t, float k) {
  vec2 sum = vec2(0.0);
  for (int n = 0; n < 2; n++) {
    vec2 q = p * (n == 0 ? 2.1 : 3.3) + float(n) * 5.3;
    for (int a = -1; a <= 1; a++) for (int b = -1; b <= 1; b++) {
      vec2 id = floor(q) + vec2(a, b);
      float h = hash2(id), life = t * (0.9 + h * 0.5) + h * 17.0, turn = floor(life);
      life = fract(life);
      if (hash2(id + turn * 1.7) > k) continue;
      vec2 d = q - id - vec2(hash2(id + turn), hash2(id + turn + 9.1));
      float r = length(d), w = (r - life * 0.9) * 16.0;
      sum += d / max(r, 0.02) * exp(-w * w * 0.5) * sin(w * 1.5) * (1.0 - life) * (1.0 - life);
    }
  }
  return sum;
}`;

/** A random list that is the same each time. */
function chance(seed) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function makeBank(place) {
  const { scene, light } = place;
  const shared = { time: { value: 0 }, wind: { value: 1 }, rain: { value: 0 }, wet: { value: 0 } };
  const water = new Water();

  // ---- what covers each part of the bank, as a small picture: red is meadow, green is wetland ----
  const cover = new Uint8Array(NX * NZ * 4);
  const now = new Float32Array(NX * NZ * 2);
  const want = new Float32Array(NX * NZ * 2);
  const coverT = new THREE.DataTexture(cover, NX, NZ);
  coverT.magFilter = coverT.minFilter = THREE.LinearFilter;
  coverT.needsUpdate = true;
  shared.cover = { value: coverT };
  const wetData = new Float32Array(NX * NZ * 4);
  const wetT = new THREE.DataTexture(wetData, NX, NZ, THREE.RGBAFormat, THREE.FloatType);
  wetT.magFilter = wetT.minFilter = THREE.LinearFilter;
  shared.water = { value: wetT };
  const AT = `vec2((AT_X - ${WEST.toFixed(1)}) / ${LONG.toFixed(1)}, -AT_Z / ${DEEP.toFixed(1)})`;
  const at = (x, z) => AT.replace('AT_X', x).replace('AT_Z', z);

  /** A material with a change of its own, and then the light of the place. */
  function made(material, name, change) {
    const before = material.onBeforeCompile;
    const hadOwn = Object.prototype.hasOwnProperty.call(material, 'onBeforeCompile');
    material.onBeforeCompile = (shader, renderer) => {
      if (hadOwn) before(shader, renderer);
      Object.assign(shader.uniforms, shared);
      change(shader);
    };
    material.customProgramCacheKey = () => `climatecity wharf ${name}`;
    return light.surface(material);
  }

  // ---- the painted ground -------------------------------------------------------------------------------------------------------------
  function groundSheet() {
    const g = new THREE.PlaneGeometry(LONG, DEEP, NX * 3, NZ * 3);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i) + (WEST + EAST) / 2, z = -(p.getY(i) + DEEP / 2);
      p.setXYZ(i, x, height(z), z);
    }
    g.computeVertexNormals();
    const m = made(new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.95 }), 'ground', (s) => {
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform sampler2D cover;')
        .replace('#include <begin_vertex>', `#include <begin_vertex>
          vec4 coverHere = texture2D(cover, ${at('position.x', 'position.z')});
          transformed.y += -0.05 + 0.13 * smoothstep(0.25, 0.9, coverHere.r) + 0.075 * smoothstep(0.25, 0.9, coverHere.g);`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
          uniform sampler2D cover; uniform float wet; ${NOISE}`)
        .replace('#include <color_fragment>', `
          vec2 spot = vWorld.xz;
          vec2 lean = vec2(soft2(spot * 1.9), soft2(spot * 1.9 + 31.0)) - 0.5;
          vec4 here = texture2D(cover, ${at('(spot.x + lean.x * 0.9)', '(spot.y + lean.y * 0.9)')});
          float grown = here.r + here.g, edge = 0.5 + (soft2(spot * 9.0) - 0.5) * 0.28;
          if (grown < edge) discard;
          float fine = soft2(spot * 42.0), middle = soft2(spot * 7.0), large = soft2(spot * 0.8);
          vec3 green = mix(vec3(0.070, 0.135, 0.030), vec3(0.165, 0.265, 0.062), fine * 0.6 + middle * 0.4) * (0.85 + 0.35 * large);
          vec3 marsh = mix(vec3(0.040, 0.050, 0.022), vec3(0.085, 0.125, 0.040), fine * 0.5 + middle * 0.5);
          vec3 soil = vec3(0.060, 0.042, 0.027) * (0.7 + 0.6 * fine);
          diffuseColor.rgb = mix(mix(green, marsh, smoothstep(0.35, 0.65, here.g / max(grown, 0.01))), soil, 1.0 - smoothstep(edge, edge + 0.13, grown));
          diffuseColor.rgb *= 1.0 - 0.3 * wet;`);
    });
    const mesh = new THREE.Mesh(g, m);
    mesh.name = 'painted ground';
    mesh.frustumCulled = false;
    return mesh;
  }

  // ---- what grows on it: each tuft stands in its own place from the beginning and rises when its square is painted -----------------------
  /** Blades that bend outwards, as one shape. Their light is the light of the ground, so a meadow is one soft surface and does not glitter. */
  function tuft({ blades, tall, wide, spread, low, high, lean = 0.35, steps = 2, seed = 3 }) {
    const R = chance(seed), pos = [], col = [], nor = [], idx = [];
    const a = new THREE.Color(low), b = new THREE.Color(high), c = new THREE.Color();
    for (let n = 0; n < blades; n++) {
      const turn = R() * 6.283, out = R() * spread, x0 = Math.cos(turn) * out, z0 = Math.sin(turn) * out, h = tall * (0.65 + 0.5 * R());
      const face = R() * 6.283, dx = Math.cos(face) * wide, dz = Math.sin(face) * wide, bend = lean * (0.5 + R());
      const base = pos.length / 3;
      for (let k = 0; k <= steps; k++) {
        const t = k / steps, w = 1 - t * t * 0.92, x = x0 + Math.cos(turn) * bend * t * t * h, z = z0 + Math.sin(turn) * bend * t * t * h, y = h * t;
        pos.push(x - dx * w, y, z - dz * w, x + dx * w, y, z + dz * w);
        c.copy(a).lerp(b, t);
        col.push(c.r, c.g, c.b, c.r, c.g, c.b);
        const n1 = new THREE.Vector3(Math.cos(turn) * 0.45, 1, Math.sin(turn) * 0.45).normalize();
        nor.push(n1.x, n1.y, n1.z, n1.x, n1.y, n1.z);
        if (k) idx.push(base + k * 2 - 2, base + k * 2 - 1, base + k * 2 + 1, base + k * 2 - 2, base + k * 2 + 1, base + k * 2);
      }
    }
    return shape(pos, nor, col, idx);
  }
  function shape(pos, nor, col, idx) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.setIndex(idx);
    return g;
  }
  /** The brown heads of the reeds. */
  function heads(g, tall, seed) {
    const R = chance(seed), pos = [...g.attributes.position.array], nor = [...g.attributes.normal.array], col = [...g.attributes.color.array], idx = [...g.index.array];
    const brown = new THREE.Color('#5d3a22');
    for (let n = 0; n < 2; n++) {
      const x = (R() - 0.5) * 0.24, z = (R() - 0.5) * 0.24, y = tall * (0.82 + R() * 0.25), base = pos.length / 3;
      for (const [yy, r] of [[y, 0.012], [y + 0.03, 0.024], [y + 0.15, 0.024], [y + 0.18, 0.006]]) {
        for (let k = 0; k < 5; k++) {
          const a = k / 5 * 6.283;
          pos.push(x + Math.cos(a) * r, yy, z + Math.sin(a) * r);
          nor.push(Math.cos(a) * 0.9, 0.4, Math.sin(a) * 0.9);
          col.push(brown.r, brown.g, brown.b);
        }
      }
      for (let j = 0; j < 3; j++) for (let k = 0; k < 5; k++) {
        const a = base + j * 5 + k, b = base + j * 5 + (k + 1) % 5;
        idx.push(a, a + 5, b, b, a + 5, b + 5);
      }
      // its stalk
      const s = pos.length / 3;
      pos.push(x - 0.006, 0, z, x + 0.006, 0, z, x + 0.005, y, z, x - 0.005, y, z);
      const green = new THREE.Color('#7c8a42');
      for (let k = 0; k < 4; k++) { nor.push(0, 1, 0); col.push(green.r, green.g, green.b); }
      idx.push(s, s + 1, s + 2, s, s + 2, s + 3);
    }
    return shape(pos, nor, col, idx);
  }
  /** Three open flowers on stalks, with petals in the colour of the tuft's own place. */
  function flowers(seed) {
    const R = chance(seed), pos = [], nor = [], col = [], idx = [];
    for (let n = 0; n < 3; n++) {
      const x = (R() - 0.5) * 0.3, z = (R() - 0.5) * 0.3, y = 0.3 + R() * 0.22, r = 0.034 + R() * 0.018, tipX = (R() - 0.5) * 0.5, tipZ = (R() - 0.5) * 0.5;
      const up = new THREE.Vector3(tipX, 1, tipZ).normalize(), side = new THREE.Vector3(1, 0, 0).cross(up).normalize(), other = up.clone().cross(side);
      const base = pos.length / 3;
      pos.push(x, y, z); nor.push(0, 1, 0); col.push(0.5, 0.42, 0.3);
      for (let k = 0; k < 10; k++) {
        const a = k / 10 * 6.283, rr = k % 2 ? r : r * 0.72;
        const q = side.clone().multiplyScalar(Math.cos(a) * rr).addScaledVector(other, Math.sin(a) * rr).addScaledVector(up, 0.012);
        pos.push(x + q.x, y + q.y, z + q.z); nor.push(up.x, up.y, up.z); col.push(1, 1, 1);
        idx.push(base, base + 1 + k, base + 1 + (k + 1) % 10);
      }
    }
    return shape(pos, nor, col, idx);
  }

  /** A field of one shape. channel says which picture of cover makes it rise. */
  function field(name, geometry, channel, each, { sway = 0.05, sink = 0.05, colours = null, seed = 5, size = [0.75, 1.3] } = {}) {
    const R = chance(seed), step = 1 / Math.sqrt(each), nx = Math.floor(LONG / step), nz = Math.floor(DEEP / step);
    const mesh = new THREE.InstancedMesh(geometry, made(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.72, side: THREE.DoubleSide }), name, (s) => {
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform sampler2D cover; uniform float time, wind;')
        .replace('#include <begin_vertex>', `#include <begin_vertex>
          vec3 foot = instanceMatrix[3].xyz;
          float grown = smoothstep(0.42, 0.95, texture2D(cover, ${at('foot.x', 'foot.z')}).${channel});
          // it comes up a little too far and settles, as a plant does when it is let go
          float up = grown * (1.0 + 0.5 * sin(grown * 3.1416) * (1.0 - grown));
          transformed *= up;
          float gust = sin(time * 1.4 + foot.x * 0.55 + foot.z * 0.4) + 0.5 * sin(time * 2.9 + foot.x * 1.7 - foot.z * 1.1);
          float h = position.y * up;
          transformed.xz += vec2(0.9, 0.35) * gust * wind * ${sway.toFixed(3)} * h * h / max(h + 0.3, 0.01);`);
      s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', `#include <normal_fragment_begin>
          // a blade is lit in the same way from both sides
          normal *= faceDirection;`);
    }), nx * nz);
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), c = new THREE.Color();
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const x = WEST + (i + 0.5 + (R() - 0.5) * 0.9) * step, z = -(j + 0.5 + (R() - 0.5) * 0.9) * step, s = size[0] + (size[1] - size[0]) * R();
      M.compose(new THREE.Vector3(x, height(z) + sink, z), Q.setFromAxisAngle(up, R() * 6.283), new THREE.Vector3(s, s, s));
      mesh.setMatrixAt(j * nx + i, M);
      if (colours) mesh.setColorAt(j * nx + i, c.set(colours[Math.floor(R() * colours.length)]));
      else mesh.setColorAt(j * nx + i, c.setRGB(0.82 + R() * 0.3, 0.86 + R() * 0.24, 0.8 + R() * 0.25));
    }
    mesh.name = name;
    mesh.frustumCulled = false;
    return mesh;
  }

  const fields = [
    field('grass', tuft({ blades: 7, tall: 0.24, wide: 0.011, spread: 0.13, low: '#3f5a22', high: '#9fb85a', steps: 1 }), 'r', 9, { seed: 11, sink: 0.06 }),
    field('flowers', flowers(4), 'r', 2.6, { seed: 21, sink: 0.05, colours: ['#f4f1ea', '#d9503f', '#4f74c9', '#9a63b8', '#ec94a8', '#f4f1ea'] }),
    field('reeds', heads(tuft({ blades: 9, tall: 1.15, wide: 0.014, spread: 0.16, low: '#4b5f2c', high: '#aeb866', lean: 0.2, seed: 9 }), 1.15, 6), 'g', 4.2, { seed: 31, sink: 0.0, sway: 0.11 }),
  ];
  scene.add(groundSheet(), ...fields);

  // ---- the puddles: one sheet over the bank. Where there is no water, only a little of the wet shows -------------------------------------
  const PUDDLE = 1.13;
  const puddleG = new THREE.PlaneGeometry(LONG, DEEP, NX * 2, NZ * 2);
  const puddles = new THREE.Mesh(puddleG, new THREE.MeshStandardMaterial({ color: '#141d20', roughness: 0.12, transparent: true, depthWrite: false }));
  puddles.rotation.x = -Math.PI / 2;
  puddles.position.set((WEST + EAST) / 2, PUDDLE, -DEEP / 2);
  puddles.updateMatrixWorld();
  puddles.frustumCulled = false;
  puddles.renderOrder = 2;
  puddles.name = 'puddles';
  mirror(puddles, { strength: 1, clear: 0.3, blur: 0.4, ripple: 0.006, scale: 0.6, hide: [] });
  made(puddles.material, 'puddles', (s) => {
    // the sheet lies on two levels, so its reflection is looked up where the sheet really is
    s.vertexShader = s.vertexShader.replace('vMirW = ( modelMatrix * vec4( position, 1.0 ) ).xyz;', 'vMirW = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;')
      .replace('#include <common>', '#include <common>\nuniform sampler2D water;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vec3 flatAt = (modelMatrix * vec4(position, 1.0)).xyz;
        vec4 pool = texture2D(water, ${at('flatAt.x', 'flatAt.z')});
        transformed.z += pool.g + pool.r * 0.6 - ${PUDDLE.toFixed(2)};`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        uniform sampler2D water; uniform float rain, wet; ${NOISE} ${RINGS}`)
      .replace('uv = vMir.xy / vMir.w;', 'uv = vMir.xy / vMir.w + ringsAt(vWorld.xz, time, rain) * 0.022;')
      .replace('clamp( k, 0.0, 1.0 )', 'clamp( k * mix(0.25 * wet, 1.0, stands), 0.0, 1.0 )')
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec4 pool = texture2D(water, ${at('vWorld.x', 'vWorld.z')});
        // the small stones of the bank stand out of the edge of a puddle
        float deep = pool.r + (soft2(vWorld.xz * 6.5) - 0.5) * 0.012 + (soft2(vWorld.xz * 17.0) - 0.5) * 0.005;
        float stands = smoothstep(0.009, 0.019, deep);
        float sides = smoothstep(0.0, 0.25, vWorld.x - ${WEST.toFixed(1)}) * smoothstep(0.0, 0.25, ${EAST.toFixed(1)} - vWorld.x) * smoothstep(0.0, 0.25, vWorld.z + ${DEEP.toFixed(1)});
        diffuseColor.a = mix(0.34 * wet, 0.72 + 0.2 * smoothstep(0.02, 0.08, deep), stands) * mix(1.0, sides, 0.999);`);
  });
  scene.add(puddles);

  // ---- the river: one sheet that reflects the town, the bridge and all that the child makes ---------------------------------------------
  if (place.things.river) place.things.river.visible = false;
  const river = new THREE.Mesh(new THREE.PlaneGeometry(560, 560), new THREE.MeshStandardMaterial({ color: '#173a42', roughness: 0.1 }));
  river.rotation.x = -Math.PI / 2;
  river.position.set(0, 0, 15);
  river.name = 'river water';
  mirror(river, { strength: 0.96, clear: 0.2, blur: 0.5, ripple: 0.02, scale: 0.75, hide: [puddles] });
  made(river.material, 'river', (s) => {
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        uniform float rain; ${NOISE} ${RINGS}`)
      .replace('uv = vMir.xy / vMir.w;', `uv = vMir.xy / vMir.w;
        float away = length(cameraPosition - vWorld);
        // small waves that run with the river, flatter far away so that they do not flicker
        vec2 run = vWorld.xz * vec2(1.0, 2.2) - vec2(time * 0.35, 0.0);
        uv += (vec2(soft2(run * 1.6), soft2(run * 1.6 + 17.0)) - 0.5) * 0.016 / (1.0 + away * 0.06);
        if (rain > 0.0 && away < 40.0) uv += ringsAt(vWorld.xz, time, rain) * 0.018 * (1.0 - away / 40.0);`);
  });
  scene.add(river);

  // ---- falling rain: thin streaks in a box that goes with the camera ----------------------------------------------------------------------
  const dropsG = new THREE.InstancedBufferGeometry();
  dropsG.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], 3));
  dropsG.setIndex([0, 1, 2, 0, 2, 3]);
  const R = chance(77), many = 2200, seeds = new Float32Array(many * 4);
  for (let i = 0; i < seeds.length; i++) seeds[i] = R();
  dropsG.setAttribute('seed', new THREE.InstancedBufferAttribute(seeds, 4));
  dropsG.instanceCount = many;
  const drops = new THREE.Mesh(dropsG, new THREE.ShaderMaterial({
    uniforms: shared, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    vertexShader: `attribute vec4 seed; uniform float time, rain; varying float k; varying vec2 q;
      void main() {
        vec3 box = vec3(22.0, 9.0, 22.0);
        vec3 p = vec3(seed.x, fract(seed.y - time * (1.15 + seed.w * 0.35)), seed.z) * box;
        vec3 from = cameraPosition - box * vec3(0.5, 0.45, 0.5);
        p.xz = mod(p.xz - from.xz, box.xz) + from.xz;
        p.y += from.y;
        p.x += (p.y - from.y) * 0.07;
        vec3 side = normalize(cross(vec3(0.07, 1.0, 0.0), cameraPosition - p));
        float away = length(cameraPosition - p);
        p += side * position.x * (0.0016 + away * 0.00045) + vec3(0.07, 1.0, 0.0) * position.y * 0.42;
        q = position.xy;
        k = step(seed.w, rain) * smoothstep(0.8, 2.0, away) * (1.0 - smoothstep(8.0, 11.0, away));
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }`,
    fragmentShader: `varying float k; varying vec2 q; void main() { gl_FragColor = vec4(vec3(0.82, 0.9, 0.96), k * 0.34 * (1.0 - abs(q.x)) * q.y); }`,
  }));
  drops.frustumCulled = false;
  drops.renderOrder = 5;
  drops.visible = false;
  scene.add(drops);

  // ---- the things the child places ---------------------------------------------------------------------------------------------------------
  const things = makeThings(place);

  /** Shows 80 squares of ground. at once leaves out the growing. */
  function ground(list, atOnce = false) {
    for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) {
      const g = list[Math.floor(j / 4) * COLS + Math.floor(i / 4)], k = j * NX + i;
      want[k * 2] = g === GROUND.meadow ? 1 : 0;
      want[k * 2 + 1] = g === GROUND.wetland ? 1 : 0;
    }
    if (atOnce) now.set(want);
    water.plant(list, GROUND);
  }

  const weather = { rain: 0, river: 0, dry: 0.0015 };
  let left = 0;
  function tick(t, dt) {
    shared.time.value = t;
    for (let k = 0; k < now.length; k++) now[k] += (want[k] - now[k]) * Math.min(1, dt * 4.2);
    for (let k = 0; k < NX * NZ; k++) {
      cover[k * 4] = now[k * 2] * 255;
      cover[k * 4 + 1] = now[k * 2 + 1] * 255;
    }
    coverT.needsUpdate = true;
    left = Math.min(0.2, left + dt);
    while (left > 1 / 30) {
      water.step(1 / 30, weather);
      left -= 1 / 30;
    }
    for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) {
      const k = j * NX + i, z = -(j + 0.5) * CELL, grown = now[k * 2] * 0.07 + now[k * 2 + 1] * 0.035;
      wetData[k * 4] = water.depth[k];
      // next to the step a cell would pull the sheet up through the stone, so each cell keeps the height of its own row
      wetData[k * 4 + 1] = height(z) + 0.008 + grown;
    }
    wetT.needsUpdate = true;
    shared.rain.value = weather.rain;
    drops.visible = weather.rain > 0.01;
    shared.wet.value += ((weather.rain > 0.05 ? 1 : 0) - shared.wet.value) * Math.min(1, dt * (weather.rain > 0.05 ? 0.9 : 0.12));
    river.position.y = weather.river;
    things.tick(t, dt);
  }
  return { ground, things, tick, weather, water, shared, river, puddles };
}

// ---- the stock: trees, a bench and a lamp, each drawn many times at once --------------------------------------------------------------------

export const KINDS = {
  'tree-a': { high: 4.6, round: 1.5 }, 'tree-b': { high: 5.2, round: 1.6 }, 'tree-c': { high: 3.6, round: 1.1 },
  bench: { high: 1.0, round: 0.9 },
};
const MOST = 60;

function makeThings(place) {
  const { scene } = place;
  const stock = {};
  // a bench and a lamp are placed together, as one thing
  for (const [kind, names] of Object.entries({ 'tree-a': ['tree-a'], 'tree-b': ['tree-b'], 'tree-c': ['tree-c'], bench: ['bench', 'lamp'] })) {
    const meshes = [];
    for (const name of names) {
      const first = place.things[name];
      if (!first) continue;
      first.visible = false;
      for (const part of first.children.filter((o) => o.isMesh)) {
        if (part.material.alphaTest > 0) bothSidesAlike(part.material);
        const mesh = new THREE.InstancedMesh(part.geometry, part.material, MOST);
        mesh.userData.beside = name === 'lamp' ? new THREE.Matrix4().makeTranslation(1.25, 0, 0) : null;
        mesh.count = 0;
        mesh.frustumCulled = false;
        mesh.name = `placed ${part.name}`;
        scene.add(mesh);
        meshes.push(mesh);
      }
    }
    stock[kind] = meshes;
  }
  // one soft patch under each thing, all drawn at once
  const patches = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4,
    vertexShader: 'varying vec2 q; varying float k; void main() { q = uv * 2.0 - 1.0; k = instanceMatrix[1][1]; mat4 m = instanceMatrix; m[1][1] = 1.0; gl_Position = projectionMatrix * modelViewMatrix * m * vec4(position, 1.0); }',
    fragmentShader: 'varying vec2 q; varying float k; void main() { float r = length(q); gl_FragColor = vec4(0.0, 0.0, 0.0, k * (1.0 - smoothstep(0.1, 1.0, r))); }',
  }), MOST + 4);
  patches.frustumCulled = false;
  patches.renderOrder = 1;
  patches.count = 0;
  scene.add(patches);

  let list = [];
  let held = null;
  const seen = new Map();
  const turnOf = (o) => o.turn ?? (o.kind === 'bench' ? 0 : (Math.sin(o.x * 12.9898 + o.y * 78.233) * 43758.5453 % 1) * 6.283);
  const sizeOf = (o) => o.size ?? (o.kind === 'bench' ? 1 : 0.9 + Math.abs(Math.sin(o.x * 3.7 + o.y * 9.1)) * 0.28);

  /** A list of { kind, x, y }: x from west to east and y from the river to the town, in metres from the south-west corner of the bank. */
  function set(next, atOnce = false) {
    const keys = new Set(next.map(key));
    for (const k of seen.keys()) if (!keys.has(k)) seen.delete(k);
    for (const o of next) if (!seen.has(key(o))) seen.set(key(o), atOnce ? 9 : 0);
    list = next;
  }
  const key = (o) => `${o.kind} ${o.x.toFixed(2)} ${o.y.toFixed(2)}`;
  const M = new THREE.Matrix4(), B = new THREE.Matrix4(), Q = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0), P = new THREE.Vector3(), S = new THREE.Vector3();
  function tick(t, dt) {
    const count = Object.fromEntries(Object.keys(stock).map((k) => [k, 0]));
    let p = 0;
    const draw = (o, age, lift = 0) => {
      const x = WEST + o.x, z = -o.y, floor = height(z) + 0.03, size = sizeOf(o);
      // it pops up too high, comes back and is still
      const grow = age > 1.2 ? 1 : 1 - Math.exp(-age * 7) * Math.cos(age * 13);
      const squeeze = age > 1.2 ? 1 : 1 + Math.exp(-age * 6) * Math.sin(age * 15) * 0.16;
      Q.setFromAxisAngle(UP, turnOf(o));
      M.compose(P.set(x, floor + lift, z), Q, S.set(size * grow * squeeze, size * grow / squeeze, size * grow * squeeze));
      const n = count[o.kind]++;
      if (n < MOST) for (const mesh of stock[o.kind]) mesh.setMatrixAt(n, mesh.userData.beside ? B.multiplyMatrices(M, mesh.userData.beside) : M);
      const wide = KINDS[o.kind].round * (o.kind === 'bench' ? 1.5 : 1.25) * size * grow * (1 + lift * 0.3);
      M.makeScale(wide * 2, (o.kind === 'bench' ? 0.5 : 0.42) * Math.max(0, 1 - lift * 0.6), wide * (o.kind === 'bench' ? 1 : 2)).setPosition(x, floor + 0.07, z);
      patches.setMatrixAt(p++, M);
    };
    for (const o of list) {
      const age = (seen.get(key(o)) ?? 9) + dt;
      seen.set(key(o), age);
      draw(o, age);
    }
    if (held) draw(held, 9, 0.42 + Math.sin(t * 5) * 0.03);
    for (const [k, meshes] of Object.entries(stock)) for (const mesh of meshes) {
      mesh.count = Math.min(MOST, count[k]);
      mesh.instanceMatrix.needsUpdate = true;
    }
    patches.count = Math.min(p, MOST + 4);
    patches.instanceMatrix.needsUpdate = true;
  }

  /** The placed thing that a line of sight passes, or null. */
  function hit(ray) {
    let best = null, near = Infinity;
    const a = new THREE.Vector3(), b = new THREE.Vector3(), on = new THREE.Vector3();
    for (const o of list) {
      const x = WEST + o.x, z = -o.y, y = height(z), { high, round } = KINDS[o.kind];
      const d = Math.sqrt(ray.distanceSqToSegment(a.set(x, y, z), b.set(x, y + high * 0.9, z), on));
      const across = on.y > y + high * 0.4 ? round * 0.75 : Math.min(0.5, round);
      const far = on.distanceTo(ray.origin);
      if (d < across && far < near) { near = far; best = o; }
    }
    return best;
  }
  /** A thing in the hand keeps its size and its direction while it is carried. hold(null) lets go. */
  function hold(o) {
    if (!o) held = null;
    else if (held && held.kind === o.kind) Object.assign(held, { x: o.x, y: o.y });
    else held = { ...o, turn: turnOf(o), size: sizeOf(o) };
  }
  return { set, tick, hit, hold, get held() { return held; } };
}

/** A leaf is lit in the same way from both sides. */
function bothSidesAlike(material) {
  const before = material.onBeforeCompile, key = material.customProgramCacheKey();
  if (material.userData.alike) return;
  material.userData.alike = true;
  material.onBeforeCompile = (shader, renderer) => {
    before(shader, renderer);
    shader.fragmentShader = shader.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal *= faceDirection;');
  };
  material.customProgramCacheKey = () => `${key} alike`;
  material.needsUpdate = true;
}
