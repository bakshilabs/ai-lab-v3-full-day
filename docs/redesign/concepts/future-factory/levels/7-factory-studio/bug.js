// bug.js: the Glowbug of the Studio, and the coloured light that lit Glowbugs throw on the hall.
//
// In the Studio a Glowbug is drawn about six times its true size, so that it can be seen from the gallery: 0.62 long instead of 0.09.
import { THREE } from '../../../level-kit/stage.js';
import { COLOURS } from './line.js';

export const LONG = 0.62;
const W = 0.44;
const H = 0.3;
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

// ---- its shapes, made once ------------------------------------------------------------------------------------------------------------

/** One wing case: a quarter of an egg, a little open along the back. s is the side. */
function wing(s) {
  const points = [];
  const faces = [];
  const [n, m] = [14, 8];
  for (let i = 0; i <= n; i++) {
    const u = Math.PI * i / n;
    const r = Math.sin(u) ** 0.8;
    for (let j = 0; j <= m; j++) {
      const v = Math.PI / 2 * j / m;
      points.push(LONG / 2 * Math.cos(u) * (Math.cos(u) < 0 ? 1 : 0.92), H * r * Math.cos(v) ** 0.9 + 0.055, s * (W / 2 * r * Math.sin(v) + 0.016 + 0.02 * (1 - j / m)));
    }
  }
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      const a = i * (m + 1) + j;
      const b = a + m + 1;
      faces.push(...(s > 0 ? [a, a + 1, b, b, a + 1, b + 1] : [a, b, a + 1, b, b + 1, a + 1]));
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
  g.setIndex(faces);
  g.computeVertexNormals();
  return g;
}

/** Several shapes of one material become one. */
function join(list) {
  const points = [];
  const normals = [];
  const index = [];
  for (const g of list) {
    const first = points.length / 3;
    points.push(...g.attributes.position.array);
    normals.push(...g.attributes.normal.array);
    index.push(...Array.from(g.index ? g.index.array : g.attributes.position.array.keys(), (i) => i + first));
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
  out.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  out.setIndex(index);
  return out;
}
const round = (x, y, z, rx, ry, rz, n = 14) => new THREE.SphereGeometry(1, n, Math.max(6, n * 0.7 | 0)).scale(rx, ry, rz).translate(x, y, z);
const stick = (a, b, r) => {
  const way = V(...b).sub(V(...a));
  const g = new THREE.CylinderGeometry(r, r, way.length(), 7).translate(0, way.length() / 2, 0);
  return g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), way.normalize())).translate(...a);
};

const SHAPES = {
  shell: join([wing(-1), wing(1), round(LONG * 0.47, 0.115, 0, 0.088, 0.085, 0.115),
    ...[-1, 1].flatMap((s) => [
      stick([LONG * 0.5, 0.18, s * 0.035], [LONG * 0.62, 0.27, s * 0.08], 0.0065),
      ...[-1, 0, 1].flatMap((i) => [stick([i * 0.15, 0.075, s * 0.17], [i * 0.17, 0.085, s * 0.255], 0.014), stick([i * 0.17, 0.085, s * 0.255], [i * 0.185, 0.008, s * 0.285], 0.014)]),
    ]), round(0, 0.045, 0, LONG * 0.46, 0.035, W * 0.47)]),
  light: join([round(0, 0.1, 0, LONG * 0.43, H * 0.8, W * 0.43, 20), ...[-1, 1].map((s) => round(LONG * 0.625, 0.275, s * 0.083, 0.016, 0.016, 0.016, 8))]),
  eyes: join([-1, 1].map((s) => round(LONG * 0.47 + 0.068, 0.145, s * 0.055, 0.021, 0.024, 0.021, 10))),
};

const eyeStuff = new THREE.MeshStandardMaterial({ color: '#16181c', roughness: 0.12 });
const shellStuff = COLOURS.map((c) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.34, clearcoat: 0.6, clearcoatRoughness: 0.12, side: THREE.DoubleSide }));

/** The colour of a lamp's light: white with the colour of its shell in it. */
export const GLOW = COLOURS.map((c) => {
  const own = new THREE.Color(c);
  const most = Math.max(own.r, own.g, own.b);
  return own.multiplyScalar(1 / most).lerp(new THREE.Color(1, 0.94, 0.86), 0.26);
});

/**
 * One Glowbug. clip is a plane: what lies over it has not been printed yet.
 * lit(k) turns its lamp on, from 0 to 1; lit(1.6) is the flare when it first lights.
 */
export function makeBug(place, colour, clip) {
  const g = new THREE.Group();
  const lamp = new THREE.MeshBasicMaterial({ color: '#cfc8ba', toneMapped: false });
  const own = shellStuff[colour].clone();
  const eye = eyeStuff.clone();
  for (const m of [own, eye, lamp]) {
    m.clippingPlanes = clip ? [clip] : [];
  }
  const body = new THREE.Mesh(SHAPES.shell, own);
  g.add(body, new THREE.Mesh(SHAPES.eyes, eye));
  const light = new THREE.Mesh(SHAPES.light, lamp);
  light.userData.patch = true;            // light.live() passes it by: it has its own light
  g.add(light);
  place.light.live(g, { patch: false });
  const off = new THREE.Color('#8f8a80').multiplyScalar(0.35);
  g.userData = {
    colour,
    on: 0,
    /** It has left the printer, so the printer's next layer no longer cuts it. */
    finished() {
      if (own.clippingPlanes && own.clippingPlanes.length) {
        for (const m of [own, eye, lamp]) {
          m.clippingPlanes = [];
        }
      }
    },
    lit(k) {
      g.userData.on = k;
      // the plastic is thin, so the lamp inside shows through the whole shell
      own.emissive.copy(GLOW[colour]).multiply(shellStuff[colour].color);
      own.emissiveIntensity = k * 1.5;
      lamp.color.copy(off).lerp(GLOW[colour], Math.min(1, k)).multiplyScalar(1 + k * 1.5);
    },
  };
  g.userData.lit(0);
  return g;
}

// ---- their light on the hall ------------------------------------------------------------------------------------------------------------

/** How many lamps shine at once. The nearest to the middle of the picture come first. */
export const LAMPS = 32;

/**
 * The light of the hall is baked and a Glowbug's light is not, so it is added in one more pass over the fixed surfaces of the place: the surface's own
 * colour times the light that reaches it from each lamp. Nothing here makes a shadow.
 */
export class LampLight {
  constructor(place) {
    this.place = place;
    this.u = {
      count: { value: 0 },
      at: { value: Array.from({ length: LAMPS }, () => new THREE.Vector4()) },
      colour: { value: Array.from({ length: LAMPS }, () => new THREE.Color(0)) },
    };
    this.meshes = [];
    const live = new Set();
    Object.values(place.things).forEach((t) => t.traverse((o) => live.add(o)));
    const found = [];
    place.scene.traverse((o) => {
      if (o.isMesh && o.visible && !live.has(o) && !o.userData.patch && o.material.isMeshStandardMaterial && !o.material.transparent) {
        found.push(o);
      }
    });
    found.forEach((o) => this.add(o));
  }

  /** Adds the pass for one surface. */
  add(mesh, plain) {
    const paint = !!mesh.geometry.attributes.paint;
    const map = mesh.material.map;
    const kind = plain ? 'plain' : paint ? 'paint' : map ? 'map' : 'plain';
    const material = new THREE.ShaderMaterial({
      uniforms: { ...this.u, map: { value: map || null }, tint: { value: mesh.material.color } },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      toneMapped: false,
      side: mesh.material.side,
      defines: { [`OF_${kind.toUpperCase()}`]: 1 },
      vertexShader: `
        #ifdef OF_PAINT
          attribute vec4 paint;
        #endif
        varying vec3 vWorld, vFace, vPaint;
        varying vec2 vUv;
        void main() {
          vec4 w = modelMatrix * vec4(position, 1.0);
          vWorld = w.xyz;
          vFace = mat3(modelMatrix) * normal;
          vUv = uv;
          #ifdef OF_PAINT
            vPaint = pow(paint.rgb, vec3(2.2));
          #else
            vPaint = vec3(1.0);
          #endif
          gl_Position = projectionMatrix * viewMatrix * w;
        }`,
      fragmentShader: `
        uniform int count;
        uniform vec4 at[${LAMPS}];
        uniform vec3 colour[${LAMPS}];
        uniform sampler2D map;
        uniform vec3 tint;
        varying vec3 vWorld, vFace, vPaint;
        varying vec2 vUv;
        void main() {
          vec3 n = normalize(vFace) * (gl_FrontFacing ? 1.0 : -1.0);
          vec3 sum = vec3(0.0);
          for (int i = 0; i < ${LAMPS}; i++) {
            if (i >= count) break;
            vec3 to = at[i].xyz - vWorld;
            float far = dot(to, to);
            // the lamp is as wide as the back of the Glowbug, so its light reaches a little round an edge
            float face = clamp((dot(n, to) / sqrt(far) + 0.2) / 1.2, 0.0, 1.0);
            sum += colour[i] * at[i].w * face / (far + 0.09);
          }
          vec3 own = tint * vPaint;
          #ifdef OF_MAP
            own *= texture2D(map, vUv).rgb;
          #endif
          gl_FragColor = vec4(own * sum, 1.0);
        }`,
    });
    const over = new THREE.Mesh(mesh.geometry, material);
    over.name = `${mesh.name} by lamplight`;
    over.userData.patch = true;
    over.renderOrder = 0.5;
    over.visible = false;
    mesh.updateWorldMatrix(true, false);
    over.matrixAutoUpdate = false;
    over.matrix.copy(mesh.matrixWorld);
    this.place.scene.add(over);
    this.meshes.push(over);
  }

  /** lamps: [{ at: Vector3, colour: 0 to 5, power }], the most important first. */
  set(lamps) {
    const n = Math.min(LAMPS, lamps.length);
    this.u.count.value = n;
    for (let i = 0; i < n; i++) {
      this.u.at.value[i].set(lamps[i].at.x, lamps[i].at.y, lamps[i].at.z, lamps[i].power);
      this.u.colour.value[i].copy(GLOW[lamps[i].colour]);
    }
    for (const m of this.meshes) {
      m.visible = n > 0;
    }
  }
}
