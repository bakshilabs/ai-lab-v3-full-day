// water.js: what the water does to a place made with Blender while the game runs. The bake holds the sun and its shadows; this file adds what moves.
//
//   const water = await makeWater(place, stage, { deep, level, top, glow, from, range }, { net: 2.7, surface: 6.2 });
//   water.wet(thing)                                    a live thing that the game made itself, after place.light.live(thing)
//   water.lamp(0, { at, to, colour, power, spread })    one of four lamps that shine on everything, fixed and live; power 0 is off
//
//   1. The net of sunlight runs over every surface that the baked sun reaches, and over live things. Where the bake has a shadow there is no net.
//   2. The water takes the red out of the light. A lamp near a coral gives it back, so the true colours come out where its light falls.
//   3. Things take the colour of the water only from `from` metres on, so that what the child works with stays crisp.
//   4. Behind everything stands the open water, with the moving surface above it.
import { THREE } from '../../../level-kit/stage.js';

export const SLOTS = 4;

const SHARED = `
uniform sampler2D seaNet;
uniform float seaTime, seaGain, seaNetK, seaWide, seaTop, seaFrom, seaRange;
uniform vec3 seaSun, seaTint, seaDeep, seaLevel, seaHigh;
uniform vec3 seaLampAt[${SLOTS}], seaLampColour[${SLOTS}];
uniform vec4 seaLampTo[${SLOTS}];
// the net of light: 1 on the average, 0 between its lines and up to 4 on them
vec3 netOfLight(vec3 p) {
  vec2 a = (p.xz + seaSun.xz * (seaTop - p.y) / seaSun.y) / seaWide;
  a += 0.014 * vec2(sin(seaTime * 0.9 + a.y * 9.0), cos(seaTime * 0.8 + a.x * 8.0)) + vec2(0.006, 0.004) * seaTime;
  return min(texture2D(seaNet, a).rgb * seaGain, vec3(4.0));
}
// the colour of open water in a direction
vec3 openWater(vec3 way) {
  vec3 c = mix(seaDeep, seaLevel, smoothstep(-0.35, 0.06, way.y));
  return mix(c, seaHigh, smoothstep(0.0, 0.42, way.y));
}
vec3 lampsInWater(vec3 p, vec3 n) {
  vec3 sum = vec3(0.0);
  for (int i = 0; i < ${SLOTS}; i++) {
    vec3 to = seaLampAt[i] - p;
    float far = dot(to, to);
    vec3 way = to / sqrt(far);
    float inside = smoothstep(seaLampTo[i].w, seaLampTo[i].w + 0.06, dot(-way, seaLampTo[i].xyz));
    sum += seaLampColour[i] * inside * max(dot(n, way) * 0.88 + 0.12, 0.0) / max(far, 0.2);
  }
  return sum * 0.31831;
}`;

function picture(url) {
  return new Promise((done, fail) => {
    new THREE.TextureLoader().load(url, (t) => {
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.colorSpace = THREE.NoColorSpace;
      t.anisotropy = 8;
      done(t);
    }, undefined, () => fail(new Error(`water: ${url} did not load`)));
  });
}

/** How bright a picture is on the average, from 0 to 1. */
function average(image) {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const x = c.getContext('2d');
  x.drawImage(image, 0, 0, 64, 64);
  const d = x.getImageData(0, 0, 64, 64).data;
  let sum = 0;
  for (let i = 0; i < d.length; i += 4) {
    sum += d[i] + d[i + 1] + d[i + 2];
  }
  return sum / (64 * 64 * 3 * 255);
}

export async function makeWater(place, stage, colours, { net = 2.7, surface = 6.2, tint = [0.52, 0.9, 0.97], strength = 0.85 } = {}) {
  const map = await picture(new URL('./net.png', import.meta.url).href);
  const v = (value) => ({ value });
  const vec = (a) => v(new THREE.Vector3(...a));
  const U = {
    seaNet: v(map), seaTime: v(0), seaGain: v(1 / Math.max(0.01, average(map.image))), seaNetK: v(strength), seaWide: v(net), seaTop: v(surface),
    seaFrom: v(colours.from), seaRange: v(colours.range), seaSun: v(place.light.u.keyFrom.value), seaTint: vec(tint),
    seaDeep: vec(colours.deep), seaLevel: vec(colours.level), seaHigh: vec(colours.top),
    seaLampAt: v(Array.from({ length: SLOTS }, () => new THREE.Vector3(0, -99, 0))),
    seaLampColour: v(Array.from({ length: SLOTS }, () => new THREE.Color(0))),
    seaLampTo: v(Array.from({ length: SLOTS }, () => new THREE.Vector4(0, -1, 0, 1))),
  };

  /** Adds the water to one material that already has the light of the place. */
  function soak(material, live) {
    if (material.userData.wet || !material.isMeshStandardMaterial) {
      return;
    }
    material.userData.wet = true;
    const before = material.onBeforeCompile;
    const key = material.customProgramCacheKey();
    material.onBeforeCompile = (shader, renderer) => {
      before.call(material, shader, renderer);
      Object.assign(shader.uniforms, U);
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vSeaAt;')
        .replace('#include <project_vertex>', `#include <project_vertex>
          vec4 seaWorld = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            seaWorld = instanceMatrix * seaWorld;
          #endif
          vSeaAt = (modelMatrix * seaWorld).xyz;`);
      let f = shader.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vSeaAt;\n${SHARED}`);
      if (live) {
        f = swap(f, 'directLight.color = keyColour * air.key;', 'directLight.color = keyColour * air.key * mix(vec3(1.0), netOfLight(vSeaAt), seaNetK) * seaTint;');
        f = swap(f, 'vec3 irradiance = soft * PI;', 'vec3 irradiance = soft * seaTint * PI;');
      } else {
        // the floor has a picture of where the sun falls. Elsewhere the baked light is compared with what the sun alone would give
        const share = f.includes('texture2D(keyA') ? 'keyShare'
          : 'smoothstep(0.3, 0.8, dot(baked, vec3(0.3333)) / max(dot(keyFull, vec3(0.3333)), 1e-4)) * step(1e-3, dot(keyFull, vec3(1.0)))';
        f = swap(f, 'vec3 irradiance = baked * PI;', `
          float sunHere = ${share};
          baked = max(baked + keyFull * sunHere * (netOfLight(vSeaAt) - 1.0) * seaNetK, vec3(0.0)) * seaTint;
          baked += lampsInWater(vSeaAt, inverseTransformDirection(normal, viewMatrix));
          vec3 irradiance = baked * PI;`);
      }
      shader.fragmentShader = swap(f, '#include <opaque_fragment>', `
        vec3 seaWay = vSeaAt - cameraPosition;
        float seaFar = max(length(seaWay) - seaFrom, 0.0) / seaRange;
        outgoingLight = mix(outgoingLight, openWater(normalize(seaWay)), 1.0 - exp(-seaFar * seaFar));
        #include <opaque_fragment>`);
    };
    material.customProgramCacheKey = () => `${key} in water ${live}`;
    material.needsUpdate = true;
  }

  function wet(thing, live = true) {
    thing.traverse((o) => {
      if (o.isMesh) {
        for (const m of [].concat(o.material)) {
          soak(m, live);
        }
      }
    });
    return thing;
  }

  const things = new Set(Object.values(place.things));
  for (const o of place.scene.children) {
    // glass and glowing things keep their own light
    if (o.isMesh && !o.material.userData.live && !o.material.transparent) {
      wet(o, false);
    }
  }
  for (const thing of things) {
    thing.traverse((o) => {
      if (o.isMesh && o.material.userData.live) {
        soak(o.material, true);
      }
    });
  }

  // ---- the open water behind everything ----
  const dome = new THREE.Mesh(new THREE.SphereGeometry(60, 48, 32), new THREE.ShaderMaterial({
    uniforms: { ...U, seaGlow: vec(colours.glow) },
    side: THREE.BackSide,
    depthTest: false,
    depthWrite: false,
    toneMapped: false,
    vertexShader: `
      varying vec3 vWay;
      void main() {
        vWay = position;
        gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
      }`,
    fragmentShader: `
      varying vec3 vWay;
      uniform vec3 seaGlow;
      ${SHARED}
      void main() {
        vec3 way = normalize(vWay);
        vec3 c = openWater(way);
        float sun = max(dot(way, seaSun), 0.0);
        c += seaGlow * (0.12 * pow(sun, 9.0) + 0.22 * pow(sun, 90.0));
        if (way.y > 0.01) {
          // the surface from below: bright creases that run over it and grow faint with the distance
          float far = (seaTop - cameraPosition.y) / way.y;
          vec2 p = cameraPosition.xz + way.xz * far;
          vec2 q = p / 7.0 + 0.02 * vec2(sin(seaTime * 0.7 + p.y * 0.8), cos(seaTime * 0.6 + p.x * 0.7));
          float one = texture2D(seaNet, q + seaTime * vec2(0.011, 0.007)).g * seaGain;
          float two = texture2D(seaNet, q.yx * 0.61 - seaTime * vec2(0.008, 0.012)).g * seaGain;
          float crease = min(one * 0.6 + two * 0.5, 4.0);
          float near = exp(-far * far / 620.0);
          c += seaGlow * (crease * 0.17 + 0.05) * near;
        }
        gl_FragColor = vec4(c, 1.0);
      }`,
  }));
  dome.name = 'open water';
  dome.frustumCulled = false;
  dome.renderOrder = -20;
  place.scene.add(dome);

  place.every((t) => {
    U.seaTime.value = t % 3000;
  });

  const way = new THREE.Vector3();
  /** Sets one of the four lamps. It also lights the live things, through the lamps of light.js. */
  function lamp(i, { at, to, colour = '#ffe6bf', power = 0, spread = 0.42 }) {
    const own = place.light.u;
    U.seaLampColour.value[i].set(colour).multiplyScalar(power);
    own.lampColour.value[i].copy(U.seaLampColour.value[i]);
    if (!at) {
      return;
    }
    way.copy(to).sub(at).normalize();
    U.seaLampAt.value[i].copy(at);
    U.seaLampTo.value[i].set(way.x, way.y, way.z, Math.cos(spread));
    own.lampAt.value[i].copy(at);
    // a live thing's light fades in over a wider edge, so its cone begins a little further out
    own.lampTo.value[i].set(way.x, way.y, way.z, Math.cos(spread * 1.25));
  }
  return { U, wet, soak, lamp, dome };
}

/** Changes one piece of a shader, and says so if the kit's shader no longer has that piece. */
function swap(text, old, next) {
  if (!text.includes(old)) {
    throw new Error(`water: the kit's shader no longer holds "${old.slice(0, 60)}"; water.js must be changed to match light.js`);
  }
  return text.replace(old, next);
}
