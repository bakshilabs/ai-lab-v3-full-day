// place.js: the one loader of a place made with Blender (../BLENDER-BUILD.md, section 1.3; README.md in this folder).
//
//   import * as stage from '../../level-kit/stage.js';
//   import { lookOn } from '../../careers-chapter/shell/look.js';
//   import { loadPlace } from '../../careers-chapter/place/place.js';
//   lookOn(stage);
//   const place = await loadPlace(stage, './town/lantern/web/', { state: 'morning', camera: 'main' });
//   stage.setScene(place.s);
//
//   place.s                 the scene object of the level kit's stage; place.scene is its THREE.Scene
//   place.things.stool      a live thing that was made in Blender, by its name, already with its light and its soft patch
//   place.camera('desk')    puts the stage's camera at one of the place's cameras; place.view(a, b, k) stands between two of them
//   place.light.to('night', 6)          the light changes over six seconds
//   place.light.live(thing, { on })     gives a thing that the game made itself the light of the place
//   place.states, place.cameras         the rows of place.json
//   nextPlace(url)          begins to fetch the next level's place while the child plays this one
import { THREE } from '../../level-kit/stage.js';
import { setLook } from '../shell/look.js';
import { Light, bulbsInGlass, fixedSurface, shineOfRoom } from './light.js';
import { airPicture, getJson, getLight, getPicture, getShapes } from './read.js';

const HERE = new URL('.', import.meta.url);
const waiting = new Map();
const tones = new Map();
// a sheet rougher than this shows no bulb as a point: its gloss is too wide for that
const DULL = 0.2;

/** Fetches the files of a place for later. The browser keeps them, so loadPlace() is then quick. */
export function nextPlace(url, options) {
  const key = new URL(url, location.href).href;
  if (!waiting.has(key)) {
    waiting.set(key, fetchPlace(key, options));
  }
  return waiting.get(key);
}

/** Everything of a place and its first light state. */
async function fetchPlace(url, { state } = {}) {
  const json = getJson(`${url}place.json`);
  const shapes = getShapes(`${url}place.glb`);
  const row = await json;
  const first = state || Object.keys(row.states)[0];
  if (!row.states[first]) {
    throw new Error(`place: ${row.id} has no light state "${first}"; it has ${Object.keys(row.states).join(', ')}`);
  }
  const light = fetchState(url, row, first);
  const pictures = {};
  const wanted = Object.values(row.materials).flatMap((m) => [[m.map, true, m.cut], [m.relief, false], [m.glow && m.glow[0], true]]).filter(([file]) => file);
  const surfaces = Promise.all(wanted.map(async ([file, colour]) => {
    pictures[file] = await getPicture(url + file, { colour, repeat: true, sharp: 8 });
  }));
  if (!tones.has(row.look)) {
    tones.set(row.look, getPicture(new URL(`tone/${row.look}`, HERE).href, { small: false }));
  }
  const [pieces, tone] = await Promise.all([shapes, tones.get(row.look), light, surfaces]);
  return { url, row, first, pieces, pictures, tone };
}

/** The pictures of one light state. They are kept on the state's own row, so nothing is fetched twice. */
async function fetchState(url, row, name) {
  const s = row.states[name];
  if (!s.ready) {
    s.ready = (async () => {
      const light = {};
      const jobs = Object.entries(s.light).map(async ([set, { file, flat, key }]) => {
        // many narrow shapes lie side by side in a picture of light, and smaller copies of it would mix one shape's light with the next one's
        light[set] = await getPicture(url + file, { sharp: flat ? 4 : 1, small: !!flat });
        if (key) {
          light[`${set}-key`] = await getPicture(url + key, { sharp: 4 });
        }
      });
      jobs.push(getPicture(url + s.env.file, { small: false }).then((t) => { t.wrapS = THREE.RepeatWrapping; s.envPicture = t; }));
      if (s.back) {
        jobs.push(getPicture(url + s.back.file, { small: false, sharp: 4 }).then((t) => { s.backPicture = t; }));
      }
      jobs.push(getLight(`${url}${name}.bin`).then(({ corners, grid }) => {
        s.cornerLight = corners;
        s.air = [airPicture(grid.subarray(0, grid.length / 2), s.grid.size), airPicture(grid.subarray(grid.length / 2), s.grid.size)];
        s.shineRef = usual(grid, s.grid.encode);
      }));
      await Promise.all(jobs);
      s.pictures = light;
      return s;
    })();
  }
  return s.ready;
}

/** The usual brightness of the air in a place. Where a surface has less, what shines on it is dimmed. */
function usual(grid, [top, power]) {
  let sum = 0;
  for (let i = 0; i < grid.length; i += 4) {
    sum += ((grid[i] + grid[i + 1] + grid[i + 2]) / 765) ** power * top;
  }
  return Math.max(1e-4, sum / (grid.length / 4));
}

export async function loadPlace(stage, url, options = {}) {
  const key = new URL(url, location.href).href;
  const got = await nextPlace(key, options);
  waiting.delete(key);
  const place = new Place(stage, got, options);
  await place.warm();
  return place;
}

class Place {
  constructor(stage, { url, row, first, pieces, pictures, tone }, { camera } = {}) {
    Object.assign(this, { stage, url, row, pictures, id: row.id, cameras: row.cameras, states: row.states, things: {} });
    this.scene = new THREE.Scene();
    this.light = new Light(this);
    this.light.now = first;
    this.changing = [];
    this.s = { scene: this.scene, picks: [], plates: [], still: true, minAspect: 1.6, eye: [0, 1, 4], at: [0, 1, 0], fov: 40 };
    this.s.tick = (t, dt) => this.tick(t, dt);
    this.ticks = [];
    // less glow than the shell gives: in Cycles a strip of light has almost none
    setLook(this.s, { ao: 0, bloom: 0.04, tone: { map: tone, steps: row.tone[0], low: row.tone[1], high: row.tone[2] } });
    this.makeReflections();
    for (const piece of pieces) {
      this.add(piece);
    }
    this.makeOutside();
    for (const [name, thing] of Object.entries(this.things)) {
      const lowest = thing.position.y;
      this.light.live(thing, { on: lowest < 0.15 ? 0 : lowest });
      thing.name = name;
    }
    this.pair(this.states[first], this.states[first], 0);
    this.camera(camera || row.first);
  }

  // ---- the surfaces ----

  /** One piece of the place becomes one thing that is drawn at once. */
  add(piece) {
    const { kind, set, mat, geometry, live } = piece;
    let material;
    if (kind === 'glass') {
      // a live thing is drawn once, so its coloured glass darkens what is behind it and does not colour it
      material = this.glass({ ...this.row.materials[mat], once: !!live });
    } else if (kind === 'picture' || kind === 'glow') {
      material = this.glow(set, mat, kind);
    } else {
      material = this.solid(piece);
    }
    const mesh = new THREE.Mesh(geometry, material);
    mesh.name = piece.name;
    mesh.castShadow = mesh.receiveShadow = false;
    if (live) {
      if (!this.things[live]) {
        this.things[live] = new THREE.Group();
        this.things[live].position.fromArray(piece.middle);
        this.scene.add(this.things[live]);
      }
      this.things[live].add(mesh);
      mesh.renderOrder = kind === 'glass' ? 3 : 0;
      return;
    }
    mesh.matrixAutoUpdate = false;
    const row = this.row.materials[mat] || {};
    mesh.renderOrder = kind === 'glass' || row.veil ? 3 : 0;
    this.scene.add(mesh);
    if (kind === 'picture' && row.shine) {
      // a surface that gives its own light still shines: water shows the windows
      const shine = new THREE.Mesh(geometry, this.glass({ tint: [1, 1, 1], body: 0, shine: row.shine }));
      shine.name = `${piece.name} shine`;
      shine.matrixAutoUpdate = false;
      shine.renderOrder = 1;
      this.scene.add(shine);
    }
    if (kind === 'glass') {
      const { tint, body } = this.row.materials[mat];
      if (Math.max(...tint) - Math.min(...tint) > 0.05) {
        // coloured glass is drawn twice: first it colours what is behind it, and then it shines
        const colour = new THREE.Mesh(geometry, this.stain(tint, body));
        colour.name = `${piece.name} colour`;
        colour.matrixAutoUpdate = false;
        colour.renderOrder = 2;
        this.scene.add(colour);
      }
    }
  }

  /** The colour that a sheet of coloured glass gives to what is seen through it. */
  stain(tint, body) {
    return new THREE.ShaderMaterial({
      uniforms: { tint: { value: new THREE.Vector3(...tint) } },
      transparent: true,
      depthWrite: false,
      toneMapped: false,
      blending: THREE.MultiplyBlending,
      vertexShader: `
        varying vec3 vN, vV;
        void main() {
          vec4 v = modelViewMatrix * vec4(position, 1.0);
          vN = normalMatrix * normal;
          vV = -v.xyz;
          gl_Position = projectionMatrix * v;
        }`,
      fragmentShader: `
        uniform vec3 tint;
        varying vec3 vN, vV;
        void main() {
          float side = 1.0 - abs(dot(normalize(vN), normalize(vV)));
          float back = min(1.0, (0.04 + 0.96 * pow(side, 5.0)) * 1.4 + ${body.toFixed(3)});
          gl_FragColor = vec4(tint * (1.0 - back), 1.0);
        }`,
    });
  }

  /** A surface with a photograph, or one in plain colours. */
  solid({ kind, set, mat, geometry, live }) {
    const row = this.row.materials[mat] || {};
    const paint = kind === 'flat';
    const coated = paint ? geometry.attributes.surface.array.some((v, i) => i % 4 === 2 && v > 8) : row.coat > 0.02;
    const Kind = coated ? THREE.MeshPhysicalMaterial : THREE.MeshStandardMaterial;
    const m = new Kind({ roughness: row.rough ?? 0.5, metalness: row.metal ?? 0 });
    if (coated) {
      m.clearcoat = paint ? 1 : row.coat;
      m.clearcoatRoughness = 0.08;
    }
    if (!paint) {
      m.map = this.pictures[row.map];
      // the photograph covers 1 / scale metres
      const uv = geometry.attributes.uv;
      for (let i = 0; i < uv.count; i++) {
        uv.setXY(i, (uv.getX(i) - row.low[0]) * row.scale, (uv.getY(i) - row.low[1]) * row.scale);
      }
      if (row.relief) {
        m.normalMap = this.pictures[row.relief];
      }
      if (row.glow) {
        m.emissive.set('#ffffff');
        m.emissiveMap = this.pictures[row.glow[0]];
        m.emissiveIntensity = row.glow[1];
      }
      if (row.veil) {
        // the glass of a lamp: laid over what stands behind it
        m.transparent = true;
        m.depthWrite = false;
        m.side = THREE.DoubleSide;
      } else if (row.cut) {
        m.alphaTest = 0.5;
        m.side = THREE.DoubleSide;
      }
    }
    if (live) {
      return this.light.surface(m, { paint, relief: !!row.relief });
    }
    const corners = set === 'corners';
    const u = { ...this.light.u, openA: { value: new THREE.Vector2() }, openB: { value: new THREE.Vector2() } };
    // the floor has a picture of where the sun or the moon falls, for its gloss
    const keyed = !corners && Object.values(this.states).every((s) => s.light[set].key);
    for (const wanted of corners ? [] : keyed ? ['lightA', 'lightB', 'keyA', 'keyB'] : ['lightA', 'lightB']) {
      u[wanted] = { value: null };
    }
    const name = geometryName(set, mat, kind);
    this.changing.push((a, b) => {
      u.openA.value.fromArray(corners ? a.corners : a.light[set].encode);
      u.openB.value.fromArray(corners ? b.corners : b.light[set].encode);
      if (corners) {
        geometry.setAttribute('lightA', a.cornerLight[name]);
        geometry.setAttribute('lightB', b.cornerLight[name]);
      } else {
        u.lightA.value = a.pictures[set];
        u.lightB.value = b.pictures[set];
        if (keyed) {
          u.keyA.value = a.pictures[`${set}-key`];
          u.keyB.value = b.pictures[`${set}-key`];
        }
      }
    });
    // cloth has a sheen. In plain colours it is the fourth number of each corner
    const sheen = paint ? +geometry.attributes.surface.array.some((v, i) => i % 4 === 3 && v > 2) : row.sheen || 0;
    return fixedSurface(m, u, { corners, paint, relief: !!row.relief, keyed, sheen });
  }

  /** A thing that gives its own light: a lamp's bulb in one colour, or a surface with a picture of its own light. */
  glow(set, mat, kind) {
    const u = {
      mixK: this.light.u.mixK, colourA: { value: new THREE.Color() }, colourB: { value: new THREE.Color() },
      pictureA: { value: null }, pictureB: { value: null }, openA: { value: new THREE.Vector2(1, 1) }, openB: { value: new THREE.Vector2(1, 1) },
    };
    this.changing.push((a, b) => {
      if (kind === 'picture') {
        u.pictureA.value = a.pictures[set];
        u.pictureB.value = b.pictures[set];
        u.openA.value.fromArray(a.light[set].encode);
        u.openB.value.fromArray(b.light[set].encode);
      } else {
        u.colourA.value.setRGB(...(a.glow[mat] || [0, 0, 0]));
        u.colourB.value.setRGB(...(b.glow[mat] || [0, 0, 0]));
      }
    });
    const inside = kind === 'picture'
      ? 'mix(pow(texture2D(pictureA, vUv).rgb, vec3(openA.y)) * openA.x, pow(texture2D(pictureB, vUv).rgb, vec3(openB.y)) * openB.x, mixK)'
      : 'mix(colourA, colourB, mixK)';
    return new THREE.ShaderMaterial({
      uniforms: u,
      toneMapped: false,
      vertexShader: `
        ${kind === 'picture' ? 'attribute vec2 luv;' : ''}
        varying vec2 vUv;
        void main() {
          vUv = ${kind === 'picture' ? 'luv' : 'vec2(0.0)'};
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,
      fragmentShader: `
        uniform float mixK;
        uniform vec3 colourA, colourB;
        uniform sampler2D pictureA, pictureB;
        uniform vec2 openA, openB;
        varying vec2 vUv;
        void main() {
          gl_FragColor = vec4(${inside}, 1.0);
        }`,
    });
  }

  /** A pane: clear from the front, a mirror from the side. shine is [roughness, coat] of a surface that only adds its reflections. */
  glass({ tint, body, shine, once }) {
    const m = new THREE.MeshStandardMaterial({
      color: '#ffffff', metalness: 1, roughness: shine ? shine[0] : 0.03, transparent: true, depthWrite: false, polygonOffset: !!shine, polygonOffsetFactor: -1,
    });
    m.premultipliedAlpha = true;
    // light.js leaves it as it is when it belongs to a live thing
    m.userData.glass = true;
    // stain() has already darkened what is behind coloured glass, so this pass only adds to it
    const clear = (tint[0] + tint[1] + tint[2]) / 3;
    const stained = !!shine || (!once && Math.max(...tint) - Math.min(...tint) > 0.05);
    // a pane has two faces, so it throws back more than one face does
    const faces = shine ? 1 + shine[1] : 1.4;
    const points = !shine || shine[0] < DULL;
    m.onBeforeCompile = (shader) => {
      shineOfRoom(shader, this.light.u);
      bulbsInGlass(shader, this.light.u);
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <lights_fragment_begin>', `
          vec3 geometryPosition = -vViewPosition;
          vec3 geometryNormal = normal;
          vec3 geometryViewDir = normalize(vViewPosition);
          vec3 geometryClearcoatNormal = vec3(0.0);
          vec3 iblIrradiance = vec3(0.0);
          vec3 irradiance = vec3(0.0);
          vec3 radiance = vec3(0.0);
          vec3 clearcoatRadiance = vec3(0.0);`)
        .replace('#include <opaque_fragment>', `
          float side = 1.0 - abs(dot(normal, normalize(vViewPosition)));
          float back = min(1.0, (0.04 + 0.96 * pow(side, 5.0)) * ${faces.toFixed(3)} + ${body.toFixed(3)});
          vec3 off = inverseTransformDirection(reflect(-normalize(vViewPosition), normal), viewMatrix);
          ${points ? 'outgoingLight += bulbs(cameraPosition - (vec4(vViewPosition, 0.0) * viewMatrix).xyz, off);' : ''}
          gl_FragColor = vec4(outgoingLight * back, ${stained ? '0.0' : `1.0 - (1.0 - back) * ${clear.toFixed(3)}`});`)
        .replace('#include <premultiplied_alpha_fragment>', '');
    };
    m.customProgramCacheKey = () => `place glass ${clear} ${body} ${faces} ${stained} ${points}`;
    return m;
  }

  // ---- what shines, and what stands outside ----

  /** The place all round becomes the reflections of every shiny surface. Between two states the two are mixed. */
  makeReflections() {
    const r = this.stage.renderer;
    this.round = new THREE.WebGLRenderTarget(1024, 512, { type: THREE.HalfFloatType, depthBuffer: false });
    this.round.texture.mapping = THREE.EquirectangularReflectionMapping;
    this.round.texture.wrapS = THREE.RepeatWrapping;
    this.maker = new THREE.PMREMGenerator(r);
    this.shineOut = null;
    const v = (value) => ({ value });
    this.roundPass = new THREE.ShaderMaterial({
      uniforms: { a: v(null), b: v(null), openA: v(new THREE.Vector2()), openB: v(new THREE.Vector2()), k: v(0) },
      depthTest: false,
      depthWrite: false,
      toneMapped: false,
      vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
      fragmentShader: `
        varying vec2 vUv;
        uniform sampler2D a, b;
        uniform vec2 openA, openB;
        uniform float k;
        vec3 open(vec3 c, vec2 e) {
          return pow(c, vec3(e.y)) * e.x;
        }
        void main() {
          // the middle of Blender's picture looks into the room, and the middle of three.js's picture looks to the right
          vec2 at = vec2(vUv.x + 0.25, vUv.y);
          gl_FragColor = vec4(mix(open(texture2D(a, at).rgb, openA), open(texture2D(b, at).rgb, openB), k), 1.0);
        }`,
    });
    this.roundScene = new THREE.Scene();
    this.roundScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.roundPass));
    this.roundCamera = new THREE.Camera();
  }

  reflect(a, b, k) {
    const r = this.stage.renderer;
    const u = this.roundPass.uniforms;
    u.a.value = a.envPicture;
    u.b.value = b.envPicture;
    u.openA.value.fromArray(a.env.encode);
    u.openB.value.fromArray(b.env.encode);
    u.k.value = k;
    const before = r.getRenderTarget();
    const tone = r.toneMapping;
    r.toneMapping = THREE.NoToneMapping;
    r.setRenderTarget(this.round);
    r.render(this.roundScene, this.roundCamera);
    this.shineOut = this.maker.fromEquirectangular(this.round.texture, this.shineOut);
    r.toneMapping = tone;
    r.setRenderTarget(before);
    this.scene.environment = this.shineOut.texture;
  }

  /** The view outside, as a curved picture round the point it was drawn from. */
  makeOutside() {
    if (!this.row.back) {
      return;
    }
    // far is how many metres away the nearest large thing outside stands. It sets how much the view moves when the camera moves
    const { at, lon, lat, far = 90 } = this.row.back;
    const rad = Math.PI / 180;
    const [nx, ny] = [48, 24];
    const g = new THREE.PlaneGeometry(1, 1, nx, ny);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const u = g.attributes.uv.getX(i);
      const v = g.attributes.uv.getY(i);
      const a = (lon[0] + (lon[1] - lon[0]) * u) * rad;
      const b = (lat[0] + (lat[1] - lat[0]) * v) * rad;
      p.setXYZ(i, at[0] + Math.sin(a) * Math.cos(b) * far, at[1] + Math.sin(b) * far, at[2] - Math.cos(a) * Math.cos(b) * far);
    }
    const m = this.glow('back', null, 'picture');
    this.changing.pop();
    const u = m.uniforms;
    this.changing.push((a, b) => {
      u.pictureA.value = a.backPicture;
      u.pictureB.value = b.backPicture;
      u.openA.value.fromArray(a.back.encode);
      u.openB.value.fromArray(b.back.encode);
    });
    m.side = THREE.DoubleSide;
    m.depthWrite = false;
    g.setAttribute('luv', g.attributes.uv);
    const mesh = new THREE.Mesh(g, m);
    mesh.name = 'outside';
    mesh.renderOrder = -10;
    mesh.frustumCulled = false;
    this.scene.add(mesh);
  }

  // ---- the two light states that are mixed ----

  fetchState(name) {
    if (!this.states[name]) {
      throw new Error(`place: ${this.id} has no light state "${name}"`);
    }
    return fetchState(this.url, this.row, name);
  }

  /** Puts two states in every surface. */
  pair(a, b, k) {
    for (const change of this.changing) {
      change(a, b);
    }
    this.light.set(a, b, k);
    this.reflect(a, b, k);
    this.turnN = 0;
  }

  /** Moves between the two states that pair() put in. The reflections follow at every fourth picture. */
  between(a, b, k) {
    this.light.mix(a, b, k);
    this.turnN++;
    if (this.turnN % 4 === 0) {
      this.reflect(a, b, k);
    }
  }

  // ---- the camera ----

  /** Stands at one of the place's cameras. */
  camera(name) {
    if (!this.cameras[name]) {
      throw new Error(`place: ${this.id} has no camera "${name}"; it has ${Object.keys(this.cameras).join(', ')}`);
    }
    return this.view(name, name, 0);
  }

  /** Stands between two cameras: k goes from 0 to 1. A level that moves the camera by itself sets place.s.camera = null and uses stage.glide(). */
  view(from, to, k) {
    const a = this.cameras[from];
    const b = this.cameras[to];
    const mix = (p, q) => p + (q - p) * k;
    const eye = a.eye.map((v, i) => mix(v, b.eye[i]));
    const turn = new THREE.Quaternion(...a.turn).slerp(new THREE.Quaternion(...b.turn), k);
    const fov = mix(a.fov, b.fov);
    const shift = [mix(a.shift[0], b.shift[0]), mix(a.shift[1], b.shift[1])];
    Object.assign(this.s, { eye, fov, at: new THREE.Vector3(0, 0, -3).applyQuaternion(turn).add(new THREE.Vector3(...eye)).toArray() });
    this.s.camera = (cam) => {
      cam.position.fromArray(eye);
      cam.quaternion.copy(turn);
      cam.near = 0.05;
      cam.far = 300;
      // a narrow window sees the same width of the place as a wide one
      const wide = 16 / 9;
      const half = Math.tan(fov * Math.PI / 360);
      cam.fov = Math.atan(cam.aspect >= wide ? half : half * wide / cam.aspect) * 360 / Math.PI;
      const size = this.stage.renderer.getSize(new THREE.Vector2());
      const across = cam.aspect >= wide ? size.y * wide : size.x;
      cam.setViewOffset(size.x, size.y, shift[0] * across, -shift[1] * across, size.x, size.y);
    };
    return this;
  }

  // ---- while it runs ----

  /** A function that is called before every picture: place.every((seconds, since) => …). */
  every(f) {
    this.ticks.push(f);
    return f;
  }

  tick(t, dt) {
    for (const f of this.ticks) {
      f(t, dt);
    }
    this.light.tick();
  }

  /** Lets the graphics card get everything ready, so that the first picture comes at once. */
  async warm() {
    const r = this.stage.renderer;
    for (const s of new Set([this.states[this.light.now]])) {
      const all = [...Object.values(s.pictures), s.envPicture, s.backPicture, ...Object.values(this.pictures)];
      all.filter(Boolean).forEach((t) => r.initTexture(t));
    }
    const camera = new THREE.PerspectiveCamera(40, 1.78, 0.05, 300);
    await r.compileAsync(this.scene, camera);
  }
}

/** The name that export.py gave to the piece, by which its light at the corners is found. */
function geometryName(set, mat, kind) {
  return kind === 'flat' ? set : `${set}-${mat.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;
}

/**
 * Shows the still of a place over the picture until the place is ready, and then mixes from one to the other in half a second.
 *   const still = showStill(url);   const place = await loadPlace(…);   stage.setScene(place.s);   await still.leave();
 */
export function showStill(url, parent = document.getElementById('view')) {
  const img = new Image();
  img.src = new URL('still.jpg', new URL(url, location.href)).href;
  img.alt = '';
  Object.assign(img.style, {
    position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', pointerEvents: 'none', transition: 'opacity .5s linear', zIndex: 1,
  });
  parent.append(img);
  return {
    img,
    async leave() {
      await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
      img.style.opacity = 0;
      await new Promise((done) => setTimeout(done, 520));
      img.remove();
    },
  };
}
