// light.js: the light of a place made with Blender. place.js makes one Light for each place; a game uses only light.to(), light.live() and light.patch().
//
// The owner's change of 1 January 2027: all the light of the fixed place is baked, the sun or the moon or the main lamp included. Nothing here
// makes a shadow while the game runs. A live thing has a simple matched light (from above, from below, and one direction), which is read from the
// light that bake.py measured through the air, and a soft dark patch where it stands.
import { THREE } from '../../level-kit/stage.js';

// how many lamps of a place also shine on live things
const LAMPS = 4;
// the most light that a bulb seen in a window gives, before the glass takes all but about a twentieth of it
const BULB = 30;
// the most gloss of the sun or a lamp on a live thing that is not metal
const GLOSS = 0.2;
// how much of a lamp's gloss a fixed surface shows. Measured against Cycles in two rooms: a bulb in a shade is seen in waxed wood as the pale inside
// of its shade, which is larger and much less bright than the bulb
const LAMP_SHARE = 0.25;

/** What two baked light states and the mix between them are called in every shader of a place. */
function makeUniforms() {
  const v = (value) => ({ value });
  const V2 = () => v(new THREE.Vector2(1, 2));
  const C = () => v(new THREE.Color(0));
  return {
    mixK: v(0),
    // the light through the air, of the two states
    airUpA: v(null), airUpB: v(null), airDownA: v(null), airDownB: v(null), airA: V2(), airB: V2(),
    airLow: v(new THREE.Vector3()), airSize: v(new THREE.Vector3(1, 1, 1)), airStep: v(new THREE.Vector3()),
    // the one direction, as the key light of the bake
    keyFrom: v(new THREE.Vector3(0, 1, 0)), keyColour: C(),
    // the lamps that shine on live things: where, what colour, and for a spotlight where to and how wide
    lampAt: v(Array.from({ length: LAMPS }, () => new THREE.Vector3())),
    lampTo: v(Array.from({ length: LAMPS }, () => new THREE.Vector4(0, -1, 0, -2))),
    lampColour: v(Array.from({ length: LAMPS }, () => new THREE.Color(0))),
    // how large the bulb of each lamp is; 0 for a light that has no bulb to be seen in a window
    lampSize: v(new Array(LAMPS).fill(0)),
    // how large each lamp is, for its gloss on a fixed surface; 0 for a sheet of light, whose size place.json does not say and which gives no gloss
    lampWide: v(new Array(LAMPS).fill(0)),
    shine: v(1),
    // the room whose walls are reflected, and the point from which its reflections were drawn
    roomAt: v(new THREE.Vector3()), roomLow: v(new THREE.Vector3()), roomHigh: v(new THREE.Vector3(1, 1, 1)),
    // 0, or for a room with a round wall the distance from its middle to the wall
    roomRound: v(0),
  };
}

// ---- pieces of shader ------------------------------------------------------------------------------------------------------------------

/** Light is stored with more steps in the dark parts. e.x is the brightest value and e.y the power that undoes the steps. */
const OPEN = `
vec3 openLight(vec3 c, vec2 e) {
  return pow(c, vec3(e.y)) * e.x;
}`;

const AIR = `
uniform float mixK, shine;
uniform highp sampler3D airUpA, airUpB, airDownA, airDownB;
uniform vec2 airA, airB;
uniform vec3 airLow, airSize, airStep, keyFrom, keyColour;
uniform vec3 lampAt[${LAMPS}], lampColour[${LAMPS}];
uniform vec4 lampTo[${LAMPS}];
varying vec3 vWorld;
${OPEN}
// the light that falls on a live thing at this point
struct Air {
  vec3 up;
  vec3 down;
  float key;
};
Air airAt(vec3 at, vec3 n) {
  // the middle of a cell is half a step in from the edge of the picture; a point just outside the surface is used, not one inside the thing
  vec3 q = clamp((at + n * 0.12 - airLow) / airSize, 0.0, 1.0) * (1.0 - airStep) + airStep * 0.5;
  vec4 upA = texture(airUpA, q), upB = texture(airUpB, q);
  Air a;
  a.up = mix(openLight(upA.rgb, airA), openLight(upB.rgb, airB), mixK);
  a.down = mix(openLight(texture(airDownA, q).rgb, airA), openLight(texture(airDownB, q).rgb, airB), mixK);
  a.key = mix(upA.a, upB.a, mixK);
  return a;
}`;

/**
 * The reflections were drawn from one point in the middle of the room. Where a line of sight meets the wall of the room is worked out here, so that
 * a floor shows the window that stands beside it, and not the one that the middle of the room would see in that direction.
 */
const TURNED = /reflectVec\s*=\s*inverseTransformDirection\(\s*reflectVec\s*,\s*viewMatrix\s*\)\s*;/;
const READ = /textureCubeUV\(\s*envMap\s*,\s*envMapRotation\s*\*\s*reflectVec\s*,\s*roughness\s*\)/;
if (!TURNED.test(THREE.ShaderChunk.envmap_physical_pars_fragment) || !READ.test(THREE.ShaderChunk.envmap_physical_pars_fragment)) {
  throw new Error('place: this version of three.js reads its reflections in another way; light.js must be changed to match');
}
const ROOM_SHINE = `uniform vec3 roomAt, roomLow, roomHigh;
uniform float roomRound;
${THREE.ShaderChunk.envmap_physical_pars_fragment.replace(TURNED, (line) => `${line}
  vec3 spot = clamp(cameraPosition - (vec4(vViewPosition, 0.0) * viewMatrix).xyz, roomLow + 0.01, roomHigh - 0.01);
  vec3 wall = max((roomHigh - spot) / reflectVec, (roomLow - spot) / reflectVec);
  float toWall = min(wall.x, wall.z);
  if (roomRound > 0.0) {
    // where the line meets a round wall, seen from above
    vec2 off = spot.xz - (roomLow.xz + roomHigh.xz) * 0.5;
    off *= min(1.0, (roomRound - 0.01) / max(length(off), 1e-4));
    float a = max(dot(reflectVec.xz, reflectVec.xz), 1e-6);
    float b = dot(off, reflectVec.xz);
    toWall = (-b + sqrt(b * b - a * (dot(off, off) - roomRound * roomRound))) / a;
  }
  float toHit = min(toWall, wall.y);
  reflectVec = spot + reflectVec * toHit - roomAt;
  // a dull surface close to a wall shows a small part of it, and the picture was drawn from further away, so there it must be read less dull
  float roughHere = roughness * clamp(toHit / length(reflectVec), 0.2, 1.0);
  reflectVec = normalize(reflectVec);`).replace(READ, 'textureCubeUV(envMap, envMapRotation * reflectVec, roughHere)')}`;

/** Gives a shader the reflections of the room that stands round it. place.js uses it for glass too. */
export function shineOfRoom(shader, u) {
  for (const name of ['roomAt', 'roomLow', 'roomHigh', 'roomRound']) {
    shader.uniforms[name] = u[name];
  }
  shader.fragmentShader = shader.fragmentShader.replace('#include <envmap_physical_pars_fragment>', ROOM_SHINE);
}

/**
 * The bulbs of the lamps in a sheet of glass. They stand in the room and not on its wall, so the picture of the room cannot show them in the right
 * place. bulbs(way) is the light that comes from that direction.
 */
export function bulbsInGlass(shader, u) {
  for (const name of ['lampAt', 'lampColour', 'lampSize']) {
    shader.uniforms[name] = u[name];
  }
  shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>
    uniform vec3 lampAt[${LAMPS}], lampColour[${LAMPS}];
    uniform float lampSize[${LAMPS}];
    vec3 bulbs(vec3 from, vec3 way) {
      vec3 sum = vec3(0.0);
      for (int i = 0; i < ${LAMPS}; i++) {
        vec3 to = lampAt[i] - from;
        float along = dot(to, way);
        if (lampSize[i] > 0.0 && along > 0.0) {
          float beside = length(to - way * along) / lampSize[i];
          sum += lampColour[i] * RECIPROCAL_PI / (lampSize[i] * lampSize[i]) * (1.0 - smoothstep(0.85, 1.15, beside));
        }
      }
      // bright enough to be white in the glass, and not so bright that it glows there
      return min(sum, vec3(${BULB.toFixed(1)}));
    }`);
}

/** The matched light of a live thing. It takes the place of the lights of three.js. */
const LIVE_LIGHT = `
vec3 geometryPosition = -vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = normalize(vViewPosition);
vec3 geometryClearcoatNormal = vec3(0.0);
#ifdef USE_CLEARCOAT
  geometryClearcoatNormal = clearcoatNormal;
#endif
IncidentLight directLight;
vec3 turned = inverseTransformDirection(normal, viewMatrix);
Air air = airAt(vWorld, turned);
directLight.visible = true;
directLight.direction = normalize((viewMatrix * vec4(keyFrom, 0.0)).xyz);
directLight.color = keyColour * air.key;
RE_Direct(directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
for (int i = 0; i < ${LAMPS}; i++) {
  vec3 to = lampAt[i] - vWorld;
  float far = dot(to, to);
  vec3 way = to / sqrt(far);
  float inside = smoothstep(lampTo[i].w, lampTo[i].w + 0.25, dot(-way, lampTo[i].xyz));
  directLight.direction = normalize((viewMatrix * vec4(way, 0.0)).xyz);
  directLight.color = lampColour[i] * inside / max(far, 0.05);
  RE_Direct(directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
}
// a flat side of a block throws the whole light back at once, and a small one, such as an eye, would then be white all over. So the gloss of the
// sun and the lamps is held down softly; metal keeps its bright edge
float glossMost = mix(${GLOSS.toFixed(2)}, 2.6, metalnessFactor);
reflectedLight.directSpecular /= 1.0 + reflectedLight.directSpecular / glossMost;
#ifdef USE_CLEARCOAT
  clearcoatSpecularDirect /= 1.0 + clearcoatSpecularDirect / glossMost;
#endif
// light from above and from below
vec3 soft = mix(air.down, air.up, turned.y * 0.5 + 0.5);
float around = dot(soft, vec3(0.3333)) + air.key * dot(keyColour, vec3(0.06));
vec3 iblIrradiance = vec3(0.0);
vec3 irradiance = soft * PI;
vec3 radiance = vec3(0.0);
vec3 clearcoatRadiance = vec3(0.0);`;

/**
 * The gloss of the lamps on a fixed surface. Their light is in the bake, but the bake holds no gloss. No shadow is worked out: a lamp has no gloss
 * where the surface is baked darker than that lamp alone would make it, because something then stands between the two.
 */
const LAMP_GLOSS = `
vec3 flatHere = inverseTransformDirection(normalize(vNormal) * faceDirection, viewMatrix);
vec3 glossOfKey = reflectedLight.directSpecular;
vec3 diffuseOfAll = reflectedLight.directDiffuse;
float roughOwn = material.roughness;
reflectedLight.directSpecular = vec3(0.0);
#ifdef USE_CLEARCOAT
  vec3 coatOfKey = clearcoatSpecularDirect;
  float coatRoughOwn = material.clearcoatRoughness;
  clearcoatSpecularDirect = vec3(0.0);
#endif
for (int i = 0; i < ${LAMPS}; i++) {
  vec3 to = lampAt[i] - spotHere;
  float far = max(dot(to, to), 0.05);
  vec3 way = normalize(to);
  float facing = dot(flatHere, way);
  float inside = smoothstep(lampTo[i].w, lampTo[i].w + 0.25, dot(-way, lampTo[i].xyz));
  vec3 arrives = lampColour[i] * inside / far;
  // how bright the surface would be by this lamp alone
  float alone = dot(arrives, vec3(0.3333)) * max(facing, 0.0) * RECIPROCAL_PI;
  // from the side the shade hides the bulb
  float share = smoothstep(0.3, 0.7, way.y) * smoothstep(0.4, 0.9, dot(baked, vec3(0.3333)) / max(alone, 1e-5));
  if (alone > 1e-4 && share > 0.0 && lampWide[i] > 0.0) {
    IncidentLight lampLight;
    lampLight.visible = true;
    lampLight.direction = normalize((viewMatrix * vec4(way, 0.0)).xyz);
    lampLight.color = arrives * ${LAMP_SHARE.toFixed(2)} * share;
    // a large lamp close by gives a wide gloss
    float wide = lampWide[i] / sqrt(far);
    material.roughness = min(1.0, sqrt(length(vec2(roughOwn * roughOwn, wide))));
    #ifdef USE_CLEARCOAT
      material.clearcoatRoughness = min(1.0, sqrt(length(vec2(coatRoughOwn * coatRoughOwn, wide))));
    #endif
    RE_Direct(lampLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
  }
}
material.roughness = roughOwn;
reflectedLight.directDiffuse = diffuseOfAll;
reflectedLight.directSpecular = glossOfKey + reflectedLight.directSpecular / (1.0 + reflectedLight.directSpecular / 2.6);
#ifdef USE_CLEARCOAT
  material.clearcoatRoughness = coatRoughOwn;
  clearcoatSpecularDirect = coatOfKey + clearcoatSpecularDirect / (1.0 + clearcoatSpecularDirect / 2.6);
#endif`;

/** What shines on a thing is dimmed where the thing stands in the dark. */
const dimShine = (fixed) => `
#include <lights_fragment_maps>
// a thing in a corner still sees the bright windows, so the reflection fades less than the light does, and least on metal
float dim = shine * clamp(pow(around / shineRef, 0.75),mix(0.15, 0.35, metalnessFactor), 1.0);
radiance *= dim;
clearcoatRadiance *= dim;
iblIrradiance = vec3(0.0);
${fixed ? `
// metal has no light of its own in the bake. Half of what it throws back is taken from the reflections, which are sharp, and half from the
// light that falls on it, which holds the sun and the lamps
material.diffuseColor = mix(material.diffuseColor, diffuseColor.rgb, 0.5 * metalnessFactor);
material.specularColor = mix(material.specularColor, material.specularColor * 0.7, metalnessFactor);` : ''}`;

const WORLD_OUT = `
#include <project_vertex>
vec4 placeWorld = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
  placeWorld = instanceMatrix * placeWorld;
#endif
vWorld = (modelMatrix * placeWorld).xyz;`;

// ---- the two kinds of surface ------------------------------------------------------------------------------------------------------------

/** A fixed surface: its colour times its baked light, and the place reflected in it. */
export function fixedSurface(material, u, { corners = false, paint = false, relief = false, keyed = false, sheen = 0 }) {
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, u);
    shineOfRoom(shader, u);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>
        ${corners ? 'attribute vec4 lightA, lightB; varying vec3 vLightA, vLightB;' : 'attribute vec2 luv; varying vec2 vLuv;'}
        ${paint ? 'attribute vec4 paint, surface; varying vec3 vPaint, vSurface;' : ''}
        ${paint && sheen ? 'varying float vSheen;' : ''}`)
      .replace('#include <project_vertex>', `#include <project_vertex>
        ${corners ? 'vLightA = lightA.rgb; vLightB = lightB.rgb;' : 'vLuv = luv;'}
        ${paint ? 'vPaint = paint.rgb; vSurface = surface.rgb;' : ''}
        ${paint && sheen ? 'vSheen = surface.a;' : ''}`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
        ${paint && sheen ? 'varying float vSheen;' : ''}
        uniform float mixK, shine, shineRef; uniform vec2 openA, openB; uniform vec3 keyFrom, keyColour;
        uniform vec3 lampAt[${LAMPS}], lampColour[${LAMPS}];
        uniform vec4 lampTo[${LAMPS}];
        uniform float lampWide[${LAMPS}];
        ${corners ? 'varying vec3 vLightA, vLightB;' : 'uniform sampler2D lightA, lightB; varying vec2 vLuv;'}
        ${keyed ? 'uniform sampler2D keyA, keyB;' : 'uniform highp sampler3D airUpA, airUpB; uniform vec3 airLow, airSize, airStep;'}
        ${paint ? 'varying vec3 vPaint, vSurface;' : ''}
        ${OPEN}`)
      .replace('#include <lights_fragment_begin>', `
        vec3 geometryPosition = -vViewPosition;
        vec3 geometryNormal = normal;
        vec3 geometryViewDir = normalize(vViewPosition);
        vec3 geometryClearcoatNormal = vec3(0.0);
        #ifdef USE_CLEARCOAT
          geometryClearcoatNormal = clearcoatNormal;
        #endif
        vec3 baked = mix(openLight(${corners ? 'vLightA' : 'texture2D(lightA, vLuv).rgb'}, openA),
          openLight(${corners ? 'vLightB' : 'texture2D(lightB, vLuv).rgb'}, openB), mixK);
        // the gloss of the sun or the moon. It falls where the baked light is as strong as that light alone would make it, so a shadow has none
        vec3 keyView = normalize((viewMatrix * vec4(keyFrom, 0.0)).xyz);
        vec3 keyFull = keyColour * max(dot(normalize(vNormal) * faceDirection, keyView), 0.0) * RECIPROCAL_PI;
        vec3 spotHere = cameraPosition - (vec4(vViewPosition, 0.0) * viewMatrix).xyz;
        ${keyed ? `
        // the floor has a picture of where that light falls
        float keyShare = mix(texture2D(keyA, vLuv).r, texture2D(keyB, vLuv).r, mixK);` : `
        float keyShare = smoothstep(0.55, 0.95, dot(baked, vec3(0.3333)) / max(dot(keyFull, vec3(0.3333)), 1e-4)) * step(1e-3, dot(keyFull, vec3(1.0)));
        // in a state whose lamps are as strong as its moon or its low sun this cannot be told from the baked light. Then the share that was measured
        // through the air, for live things, is used too; outside the box of live things there is no gloss of that light
        vec3 cell = (spotHere + inverseTransformDirection(normalize(vNormal) * faceDirection, viewMatrix) * 0.12 - airLow) / airSize;
        float known = step(0.0, min(min(cell.x, cell.y), cell.z)) * step(max(max(cell.x, cell.y), cell.z), 1.0);
        cell = cell * (1.0 - airStep) + airStep * 0.5;
        float inAir = known * smoothstep(0.4, 0.9, mix(texture(airUpA, cell).a, texture(airUpB, cell).a, mixK));
        keyShare *= mix(inAir, 1.0, smoothstep(1.5, 3.0, dot(keyColour, vec3(0.3333)) * RECIPROCAL_PI / shineRef));`}
        if (keyShare > 0.0) {
          IncidentLight directLight;
          directLight.visible = true;
          directLight.direction = keyView;
          directLight.color = keyColour * keyShare;
          // measured against Cycles, whose sun has a width and whose floor has a finer grain: the gloss lies wider and is less bright in its middle
          float roughBefore = material.roughness;
          material.roughness = min(1.0, roughBefore + 0.02 * (1.0 - metalnessFactor));
          vec3 diffuseBefore = reflectedLight.directDiffuse;
          RE_Direct(directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
          reflectedLight.directDiffuse = diffuseBefore;
          // it is held down softly, so that it is white and does not glow over the shadows beside it: only lamps and screens glow
          reflectedLight.directSpecular /= 1.0 + reflectedLight.directSpecular / 2.6;
          #ifdef USE_CLEARCOAT
            clearcoatSpecularDirect /= 1.0 + clearcoatSpecularDirect / 2.6;
          #endif
          material.roughness = roughBefore;
        }
        ${LAMP_GLOSS}
        ${sheen ? `
        // the down of cloth and carpet is pale where it is seen from the side. Measured in Cycles, whose sheen has a roughness of one half
        float down = ${paint ? 'vSheen' : sheen.toFixed(3)} * 0.82 * exp(-3.4 * clamp(dot(normal, geometryViewDir), 0.0, 1.0));
        material.diffuseColor *= 1.0 - down;
        reflectedLight.directSpecular += baked * down;` : ''}
        vec3 iblIrradiance = vec3(0.0);
        vec3 irradiance = baked * PI;
        vec3 radiance = vec3(0.0);
        vec3 clearcoatRadiance = vec3(0.0);
        float around = dot(baked, vec3(0.3333));`)
      .replace('#include <lights_fragment_maps>', dimShine(true));
    paintAndRelief(shader, paint, relief);
  };
  material.customProgramCacheKey = () => `place fixed ${corners} ${paint} ${relief} ${keyed} ${paint ? !!sheen : sheen}`;
  return material;
}

/** The colour kept at the corners, and the picture that holds relief, roughness and metal together. */
function paintAndRelief(shader, paint, relief) {
  if (paint) {
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <color_fragment>', 'diffuseColor.rgb *= pow(vPaint, vec3(2.2));')
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = vSurface.r;')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vSurface.g;')
      .replace('#include <lights_physical_fragment>', `#include <lights_physical_fragment>
        #ifdef USE_CLEARCOAT
          material.clearcoat *= vSurface.b;
        #endif`);
  }
  if (relief) {
    // red and green are the slope of the surface; blue is the roughness, in the upper half of its range for metal
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <roughnessmap_fragment>', `
        float packedRough = texture2D(normalMap, vNormalMapUv).b;
        float roughnessFactor = fract(min(packedRough * 2.0, 1.998));`)
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = step(0.5, packedRough);')
      .replace('#include <normal_fragment_maps>', `
        vec2 slope = texture2D(normalMap, vNormalMapUv).xy * 2.0 - 1.0;
        normal = normalize(tbn * vec3(slope * normalScale, sqrt(max(0.0, 1.0 - dot(slope, slope)))));`);
  }
}

/** A surface of a live thing. */
function liveSurface(material, u, { paint = false, relief = false } = {}) {
  const before = material.onBeforeCompile;
  const key = material.customProgramCacheKey ? material.customProgramCacheKey() : '';
  material.onBeforeCompile = (shader, renderer) => {
    if (before) {
      before(shader, renderer);
    }
    Object.assign(shader.uniforms, u);
    shineOfRoom(shader, u);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>
        varying vec3 vWorld;
        ${paint ? 'attribute vec4 paint, surface; varying vec3 vPaint, vSurface;' : ''}`)
      .replace('#include <project_vertex>', `${WORLD_OUT}
        ${paint ? 'vPaint = paint.rgb; vSurface = surface.rgb;' : ''}`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
        ${paint ? 'varying vec3 vPaint, vSurface;' : ''}
        ${AIR}`)
      .replace('#include <lights_fragment_begin>', LIVE_LIGHT)
      .replace('#include <lights_fragment_maps>', dimShine(false))
      .replace('uniform float mixK, shine;', 'uniform float mixK, shine, shineRef;');
    paintAndRelief(shader, paint, relief);
  };
  material.customProgramCacheKey = () => `place live ${paint} ${relief} ${key}`;
  material.userData.live = true;
  material.needsUpdate = true;
  return material;
}

// ---- the soft dark patch under a live thing ------------------------------------------------------------------------------------------------

const PATCH = {
  vertexShader: `
    uniform vec2 size;
    varying vec2 vAt;
    void main() {
      vAt = position.xy * size;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,
  fragmentShader: `
    uniform vec2 size;
    uniform float edge, round, dark;
    varying vec2 vAt;
    void main() {
      // how far this point is outside the foot of the thing, with its corners rounded
      vec2 q = abs(vAt) - (size * 0.5 - edge - round);
      float far = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - round;
      float k = 1.0 - smoothstep(-edge * 0.35, edge, far);
      gl_FragColor = vec4(0.0, 0.0, 0.0, k * dark);
    }`,
};

// ---- the light of one place --------------------------------------------------------------------------------------------------------------------

export class Light {
  constructor(place) {
    this.place = place;
    this.u = makeUniforms();
    this.u.shineRef = { value: 1 };
    this.now = null;
    this.things = [];
    this.turn = 0;
  }

  /** Puts the measured light of two states in the shaders. a and b are rows of place.json with their pictures loaded. */
  set(a, b, k = 0) {
    const u = this.u;
    u.airUpA.value = a.air[0];
    u.airDownA.value = a.air[1];
    u.airUpB.value = b.air[0];
    u.airDownB.value = b.air[1];
    u.airA.value.fromArray(a.grid.encode);
    u.airB.value.fromArray(b.grid.encode);
    u.airLow.value.fromArray(a.grid.low);
    u.airSize.value.fromArray(a.grid.high).sub(u.airLow.value);
    u.airStep.value.set(...a.grid.size.map((n) => 1 / n));
    // PLACE['room'] gives the walls. A place without it takes the box of its live things, a little larger and down to the floor
    const { low, high } = a.grid;
    const room = this.place.row.room || {
      at: [(low[0] + high[0]) / 2, 1.5, (low[2] + high[2]) / 2],
      low: [low[0] - 0.3, 0, low[2] - 0.3],
      high: [high[0] + 0.3, high[1] + 1, high[2] + 0.3],
    };
    u.roomAt.value.fromArray(room.at);
    u.roomLow.value.fromArray(room.low);
    u.roomHigh.value.fromArray(room.high);
    u.roomRound.value = room.round ? (room.high[0] - room.low[0]) / 2 : 0;
    this.mix(a, b, k);
  }

  /** Moves the values that the shader does not mix by itself. */
  mix(a, b, k) {
    const u = this.u;
    u.mixK.value = k;
    const from = (s) => new THREE.Vector3(...(s.key ? s.key.from : [0, 1, 0]));
    const colour = (s) => (s.key ? new THREE.Color(...s.key.colour).multiplyScalar(s.key.power) : new THREE.Color(0));
    const one = colour(a);
    const two = colour(b);
    const weigh = (c) => c.r + c.g + c.b;
    // the direction changes over only when the stronger light has faded, so that no light sweeps across the room
    const share = (weigh(two) * k) / (weigh(one) * (1 - k) + weigh(two) * k + 1e-6);
    u.keyFrom.value.copy(from(a)).lerp(from(b), share).normalize();
    u.keyColour.value.copy(one).lerp(two, k);
    u.shineRef.value = a.shineRef + (b.shineRef - a.shineRef) * k;
    for (let i = 0; i < LAMPS; i++) {
      const la = a.lamps[i];
      const lb = b.lamps[i];
      const lamp = lb || la;
      const c = u.lampColour.value[i].setRGB(0, 0, 0);
      if (!lamp) {
        continue;
      }
      if (la) {
        c.add(new THREE.Color(...la.colour).multiplyScalar(la.power * (1 - k)));
      }
      if (lb) {
        c.add(new THREE.Color(...lb.colour).multiplyScalar(lb.power * k));
      }
      u.lampAt.value[i].fromArray(lamp.at);
      u.lampSize.value[i] = lamp.kind === 'point' ? lamp.size || 0 : 0;
      u.lampWide.value[i] = lamp.size || 0;
      if (lamp.kind === 'spot') {
        u.lampTo.value[i].set(...lamp.toward, Math.cos(lamp.angle));
      } else {
        u.lampTo.value[i].set(0, -1, 0, -2);
      }
    }
  }

  /**
   * Changes the light from the state that holds now to another, over some seconds: await light.to('night', 6).
   * The pictures of the other state are fetched first if they are not here yet.
   */
  async to(name, seconds = 2) {
    const turn = ++this.turn;
    await this.place.fetchState(name);
    if (turn !== this.turn || name === this.now) {
      return;
    }
    const a = this.place.states[this.now];
    const b = this.place.states[name];
    this.place.pair(a, b, 0);
    await new Promise((done) => {
      const began = performance.now();
      const speed = +new URLSearchParams(location.search).get('speed') || 1;
      const step = () => {
        if (turn !== this.turn) {
          done();
          return;
        }
        const t = seconds > 0 ? Math.min(1, (performance.now() - began) / 1000 / seconds * speed) : 1;
        this.place.between(a, b, t * t * (3 - 2 * t));
        if (t < 1) {
          requestAnimationFrame(step);
        } else {
          this.now = name;
          this.place.pair(b, b, 0);
          done();
        }
      };
      step();
    });
  }

  /**
   * Gives a live thing the light of the place, and a soft dark patch under it.
   *   on       the height of the surface it stands on, or a function that gives it (default 0, the floor)
   *   size     [width, depth] of its foot; left out, it is measured. false leaves the patch out
   *   round    how round the corners of the foot are, from 0 to 1;  dark: how dark the patch is
   *   lift     how high the thing can rise before its patch is gone
   * It gives back the thing. A thing that a game adds to it later needs another call.
   */
  live(thing, { on = 0, size, round = 0.3, dark = 0.55, lift = 0.5, patch = true } = {}) {
    thing.traverse((o) => {
      if (!o.isMesh || o.userData.patch) {
        return;
      }
      o.castShadow = o.receiveShadow = false;
      const own = Array.isArray(o.material) ? o.material : [o.material];
      const made = own.map((m) => this.surface(m));
      o.material = Array.isArray(o.material) ? made : made[0];
    });
    if (patch && size !== false) {
      let foot = size;
      if (!foot) {
        const turned = thing.rotation.y;
        thing.rotation.y = 0;
        thing.updateWorldMatrix(true, true);
        const box = new THREE.Box3().setFromObject(thing);
        thing.rotation.y = turned;
        foot = [box.max.x - box.min.x, box.max.z - box.min.z];
      }
      this.patch(thing, { on, size: foot, round, dark, lift });
    }
    return thing;
  }

  /** A material of a live thing. A plain material of the level kit becomes one that takes this light. */
  surface(m, options) {
    // the kit's own glass only throws back what stands round it, and the light of a solid surface cannot be added to it
    if (m.userData.live || m.userData.glass || m.visible === false) {
      return m;
    }
    if (m.isMeshStandardMaterial) {
      return liveSurface(m, this.u, options);
    }
    if (m.isMeshLambertMaterial || m.isMeshPhongMaterial) {
      const made = new THREE.MeshStandardMaterial({
        color: m.color, map: m.map, roughness: 0.55, transparent: m.transparent, opacity: m.opacity,
        side: m.side, emissive: m.emissive, emissiveIntensity: m.emissiveIntensity, vertexColors: m.vertexColors,
      });
      return liveSurface(made, this.u, options);
    }
    return m;
  }

  /** The soft patch alone: for a door, a robot arm, or a foot of a person. It follows the thing. */
  patch(thing, { on = 0, size = [0.3, 0.3], round = 0.3, dark = 0.55, lift = 0.5, at = [0, 0] } = {}) {
    const edge = Math.min(0.14, Math.min(...size) * 0.45);
    const whole = [size[0] + edge * 2, size[1] + edge * 2];
    const uniforms = {
      size: { value: new THREE.Vector2(...whole) },
      edge: { value: edge },
      round: { value: Math.min(...size) * 0.5 * round },
      dark: { value: dark },
    };
    const material = new THREE.ShaderMaterial({ ...PATCH, uniforms, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), material);
    mesh.userData.patch = true;
    mesh.renderOrder = 1;
    mesh.frustumCulled = false;
    this.place.scene.add(mesh);
    const own = { thing, mesh, on, whole, dark, lift, at, uniforms };
    this.things.push(own);
    return {
      mesh,
      remove: () => {
        mesh.removeFromParent();
        this.things = this.things.filter((p) => p !== own);
      },
    };
  }

  /** Moves every patch to the foot of its thing. place.js calls it before each picture. */
  tick() {
    const at = new THREE.Vector3();
    const turn = new THREE.Quaternion();
    const scale = new THREE.Vector3();
    const way = new THREE.Vector3();
    for (const p of this.things) {
      p.thing.updateWorldMatrix(true, false);
      at.set(p.at[0], 0, p.at[1]).applyMatrix4(p.thing.matrixWorld);
      p.thing.matrixWorld.decompose(way, turn, scale);
      const floor = typeof p.on === 'function' ? p.on(at) : p.on;
      const high = Math.max(0, at.y - floor);
      const k = Math.max(0, 1 - high / p.lift);
      let shown = k > 0.01;
      for (let o = p.thing; o; o = o.parent) {
        shown = shown && o.visible;
      }
      p.mesh.visible = shown;
      p.uniforms.dark.value = p.dark * k * k;
      way.set(0, 0, 1).applyQuaternion(turn);
      p.mesh.rotation.set(-Math.PI / 2, 0, Math.atan2(way.x, way.z));
      p.mesh.position.set(at.x, floor + 0.004, at.z);
      const wide = 1 + high * 0.8;
      p.mesh.scale.set(p.whole[0] * scale.x * wide, p.whole[1] * scale.z * wide, 1);
    }
  }
}
