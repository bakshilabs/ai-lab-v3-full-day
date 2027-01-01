// life.js: what lives and moves over the shelf: the school of fish, the bubbles and the robot's tether.
//
//   const fish = makeSchool(place, water, { paths, n });     fish.part([x, y, z], r)   the school opens round that place and closes again
//   fish.round = () => [[x, y, z, r], …]                     what the fish keep away from all the time
//   const bubbles = makeBubbles(place);                      bubbles.burst([x, y, z], { n, wide })      bubbles.stream([x, y, z], { each, wide }) gives a function that ends it
//   const line = makeTether(place, water);                   line.along(points)   line.reel(0 to 1)
import { THREE } from '../../../level-kit/stage.js';

const rnd = (seed) => {
  let s = seed * 7919 + 17;
  return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296);
};

export function makeSchool(place, water, { paths, seed = 3 }) {
  const model = place.things.fish;
  model.visible = false;
  const R = rnd(seed);
  const all = [];
  for (const { n, path, spread, size } of paths) {
    for (let i = 0; i < n; i++) {
      // places in the school, closer together in the middle
      const a = R() * Math.PI * 2, r = Math.sqrt(R());
      const start = path(0);
      const off = [Math.cos(a) * r * spread[0], (R() * 2 - 1) * spread[1], Math.sin(a) * r * spread[2]];
      const p = new THREE.Vector3(start[0] + off[0], start[1] + off[1], start[2] + off[2]);
      all.push({ path, off, p, v: new THREE.Vector3(0.2, 0, 0), yaw: 0, tilt: 0, size: size * (0.82 + R() * 0.36), phase: R() * 9, beat: 0, late: R() * 0.9 });
    }
  }
  // the whole school is one thing to draw for each material of the fish
  const meshes = [];
  const phase = new THREE.InstancedBufferAttribute(new Float32Array(all.length), 1);
  const time = { value: 0 };
  model.updateMatrixWorld(true);
  const inside = new THREE.Matrix4().copy(model.matrixWorld).invert();
  model.traverse((o) => {
    if (!o.isMesh) {
      return;
    }
    const geometry = o.geometry.clone().applyMatrix4(new THREE.Matrix4().multiplyMatrices(inside, o.matrixWorld));
    geometry.setAttribute('beat', phase);
    const material = o.material.clone();
    material.userData = { ...o.material.userData };
    const before = o.material.onBeforeCompile;
    const key = o.material.customProgramCacheKey();
    material.onBeforeCompile = (shader, renderer) => {
      before.call(material, shader, renderer);
      shader.uniforms.fishTime = time;
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nattribute float beat;')
        .replace('#include <begin_vertex>', `#include <begin_vertex>
          // a wave runs from the head to the tail, and grows on the way
          float back = clamp(0.35 - transformed.z, 0.0, 1.0);
          transformed.x += sin(beat + transformed.z * 4.5) * 0.15 * back * back;`);
    };
    material.customProgramCacheKey = () => `${key} fish`;
    const mesh = new THREE.InstancedMesh(geometry, material, all.length);
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    mesh.frustumCulled = false;
    mesh.castShadow = mesh.receiveShadow = false;
    mesh.name = 'school';
    place.scene.add(mesh);
    meshes.push(mesh);
  });

  const scares = [];
  const me = { all, meshes, round: () => [], part(at, r = 2.4) { scares.push({ at, r, t: 0 }); } };
  const to = new THREE.Vector3(), push = new THREE.Vector3(), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(0, 0, 0, 'YXZ'), S = new THREE.Vector3();
  place.every((t, dt) => {
    for (const s of scares) {
      s.t += dt;
    }
    while (scares.length && scares[0].t > 4) {
      scares.shift();
    }
    const round = me.round();
    all.forEach((f, i) => {
      const c = f.path(t - f.late);
      to.set(c[0] + f.off[0], c[1] + f.off[1] + Math.sin(t * 0.7 + f.phase) * 0.06, c[2] + f.off[2]).sub(f.p);
      let haste = 1;
      push.set(0, 0, 0);
      for (const [x, y, z, r] of round) {
        away(f.p, x, y, z, r, 2.2);
      }
      for (const s of scares) {
        // quickly apart, a moment apart, and slowly together again
        const k = Math.min(1, s.t * 5) * (1 - Math.min(1, Math.max(0, (s.t - 1.1) / 2.6)));
        if (away(f.p, s.at[0], s.at[1], s.at[2], s.r, 5 * k) && s.t < 0.9) {
          haste = 2.6;
        }
      }
      to.multiplyScalar(0.9).clampLength(0, 1.1).add(push).clampLength(0, 1.5 * haste);
      f.v.lerp(to, 1 - Math.exp(-dt * (haste > 1 ? 7 : 2.2)));
      f.p.addScaledVector(f.v, dt);
      const speed = f.v.length();
      if (speed > 0.03) {
        const turn = Math.atan2(f.v.x, f.v.z) - f.yaw;
        f.yaw += Math.atan2(Math.sin(turn), Math.cos(turn)) * (1 - Math.exp(-dt * 5));
        f.tilt += (THREE.MathUtils.clamp(-f.v.y * 0.7, -0.45, 0.45) - f.tilt) * (1 - Math.exp(-dt * 4));
      }
      f.beat += dt * (4 + speed * 11);
      phase.array[i] = f.beat + f.phase;
      M.compose(f.p, Q.setFromEuler(E.set(f.tilt, f.yaw, 0)), S.setScalar(f.size));
      for (const m of meshes) {
        m.setMatrixAt(i, M);
      }
    });
    phase.needsUpdate = true;
    for (const m of meshes) {
      m.instanceMatrix.needsUpdate = true;
    }
  });
  function away(p, x, y, z, r, k) {
    const dx = p.x - x, dy = p.y - y, dz = p.z - z, d = Math.hypot(dx, dy * 0.8, dz);
    if (d > r || k <= 0) {
      return false;
    }
    const f = (1 - d / r) * k / Math.max(d, 0.1);
    push.x += dx * f;
    push.y += (dy * 0.5 + 0.12) * f;
    push.z += dz * f;
    return true;
  }
  return me;
}

// ---- bubbles -----------------------------------------------------------------------------------------------------------------------------

export function makeBubbles(place, { max = 260, top = 6.1 } = {}) {
  const material = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    toneMapped: false,
    vertexShader: `
      varying vec3 vN, vV;
      void main() {
        vec4 v = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * mat3(instanceMatrix) * normal);
        vV = normalize(-v.xyz);
        gl_Position = projectionMatrix * v;
      }`,
    fragmentShader: `
      varying vec3 vN, vV;
      void main() {
        vec3 n = normalize(vN);
        float side = 1.0 - max(dot(n, normalize(vV)), 0.0);
        // a bright rim, a small clear shine above and a fainter one below
        float shine = smoothstep(0.93, 0.97, dot(n, normalize(vec3(-0.35, 0.7, 0.62)))) + 0.5 * smoothstep(0.95, 0.98, dot(n, normalize(vec3(0.4, -0.62, 0.65))));
        float k = 0.07 + 0.75 * pow(side, 2.6) + shine;
        gl_FragColor = vec4(mix(vec3(0.5, 0.95, 1.0), vec3(1.6), clamp(shine + side * 0.3, 0.0, 1.0)), min(k, 0.95));
      }`,
  });
  const mesh = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 14, 10), material, max);
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  mesh.frustumCulled = false;
  mesh.renderOrder = 4;
  mesh.count = 0;
  mesh.name = 'bubbles';
  place.scene.add(mesh);
  const live = [], streams = new Set();
  const add = (at, wide, r) => {
    if (live.length < max) {
      const a = Math.random() * 6.28, d = Math.sqrt(Math.random()) * wide;
      live.push({ x: at[0] + Math.cos(a) * d, y: at[1], z: at[2] + Math.sin(a) * d, r, v: 0.25, t: Math.random() * 9 });
    }
  };
  const M = new THREE.Matrix4();
  place.every((t, dt) => {
    for (const s of streams) {
      s.wait -= dt;
      if (s.wait <= 0) {
        s.wait = s.each * (0.6 + Math.random() * 0.8);
        add(typeof s.at === 'function' ? s.at() : s.at, s.wide, 0.012 + Math.random() ** 2 * 0.032);
      }
    }
    for (let i = live.length - 1; i >= 0; i--) {
      const b = live[i];
      b.t += dt;
      // a large bubble rises faster than a small one
      b.v += (0.55 + b.r * 9 - b.v) * Math.min(1, dt * 2.5);
      b.y += b.v * dt;
      b.x += Math.sin(b.t * 5.2) * 0.1 * dt;
      b.z += Math.cos(b.t * 4.3) * 0.1 * dt;
      if (b.y > top) {
        live.splice(i, 1);
      }
    }
    mesh.count = live.length;
    live.forEach((b, i) => {
      const r = b.r * (1 + b.y * 0.05), flat = 1 - Math.min(0.25, b.r * 4) * (0.6 + 0.4 * Math.sin(b.t * 9));
      M.makeScale(r / Math.sqrt(flat), r * flat, r / Math.sqrt(flat)).setPosition(b.x, b.y, b.z);
      mesh.setMatrixAt(i, M);
    });
    mesh.instanceMatrix.needsUpdate = true;
  });
  return {
    get count() { return live.length; },
    burst(at, { n = 26, wide = 0.8, big = 1 } = {}) {
      for (let i = 0; i < n; i++) {
        add([at[0], at[1] + Math.random() * 0.25, at[2]], wide, (0.012 + Math.random() ** 2.2 * 0.055) * big);
      }
    },
    stream(at, { each = 0.35, wide = 0.05 } = {}) {
      const s = { at, each, wide, wait: 0 };
      streams.add(s);
      return () => streams.delete(s);
    },
  };
}

// ---- the tether ----------------------------------------------------------------------------------------------------------------------------

export function makeTether(place, water, { r = 0.017, n = 90, colour = '#ff7a1a' } = {}) {
  const sides = 7;
  const g = new THREE.BufferGeometry();
  const P = new THREE.BufferAttribute(new Float32Array((n + 1) * sides * 3), 3).setUsage(THREE.DynamicDrawUsage);
  const N = new THREE.BufferAttribute(new Float32Array((n + 1) * sides * 3), 3).setUsage(THREE.DynamicDrawUsage);
  const index = [];
  for (let i = 0; i < n; i++) {
    for (let k = 0; k < sides; k++) {
      const a = i * sides + k, b = i * sides + (k + 1) % sides;
      index.push(a, b, a + sides, b, b + sides, a + sides);
    }
  }
  g.setAttribute('position', P);
  g.setAttribute('normal', N);
  g.setIndex(index);
  const mesh = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: colour, roughness: 0.5 }));
  mesh.frustumCulled = false;
  mesh.name = 'tether';
  place.scene.add(mesh);
  place.light.live(mesh, { patch: false });
  water.wet(mesh);
  const at = Array.from({ length: n + 1 }, () => new THREE.Vector3());
  const way = new THREE.Vector3(), side = new THREE.Vector3(), up = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);
  let gone = 0;
  const draw = () => {
    for (let i = 0; i <= n; i++) {
      way.copy(at[Math.min(n, i + 1)]).sub(at[Math.max(0, i - 1)]);
      way.lengthSq() < 1e-9 ? way.set(1, 0, 0) : way.normalize();
      side.crossVectors(way, UP);
      side.lengthSq() < 1e-6 ? side.set(1, 0, 0) : side.normalize();
      up.crossVectors(side, way);
      // while it is wound in, it vanishes from the robot's end to the drum
      const thick = i / n > 1 - gone ? 0 : r;
      for (let k = 0; k < sides; k++) {
        const a = k / sides * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), j = i * sides + k;
        const x = side.x * c + up.x * s, y = side.y * c + up.y * s, z = side.z * c + up.z * s;
        P.setXYZ(j, at[i].x + x * thick, at[i].y + y * thick, at[i].z + z * thick);
        N.setXYZ(j, x, y, z);
      }
    }
    P.needsUpdate = N.needsUpdate = true;
    mesh.visible = gone < 1;
  };
  return {
    mesh, n,
    /** f(k) gives the place on the line at the share k, from the drum (0) to the robot (1). */
    along(f) {
      for (let i = 0; i <= n; i++) {
        at[i].copy(f(i / n));
      }
      gone = 0;
      draw();
    },
    reel(k) {
      gone = k;
      draw();
    },
  };
}
