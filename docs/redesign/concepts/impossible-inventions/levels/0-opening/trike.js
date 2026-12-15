// The Bubble Trike (DIRECTION.md section 6): Juno's three-wheeled pedal cart with a copper funnel that blows a trail of bubbles. It is this
// level's own vehicle, in the yard's block style and colours (../../yard/mats.js), with Juno from the yard's people (../../yard/folk.js).
// It is built facing +x (route.js turns it by its heading). About 2.3 units long.
//
//   const T = trike(parent, sceneRoot)   sceneRoot is where the bubbles drift (they stay behind in the world as the trike rides on)
//   T.root, T.juno (a person), T.tick(t, dt, speed), T.blow(on), T.scale(k), T.seat (the place of Juno's seat), T.popAll()
import { THREE } from '../../../level-kit/stage.js';
import { M, COL, box, cyl, ball, group } from '../../yard/mats.js';
import { person, FOLK } from '../../yard/folk.js';

export function trike(parent, world) {
  const root = group(parent), body = group(root); root.name = 'bubble-trike';
  const CU = M(COL.copper, { shine: 90, specK: 0.6 }), NAVY = M(COL.navy, { shine: 30 }), CREAM = M(COL.cream), TEAL = M(COL.teal, { shine: 40 }), TYRE = M('#1f2128'), RIM = M('#c9ced6', { shine: 100 });
  // the wheels: one in front, two behind; each has a tyre, a bright rim and spokes so that its turning shows
  const wheels = [];
  const wheel = (x, z, r) => { const w = group(body, x, r, z); const t = new THREE.Mesh(new THREE.TorusGeometry(r * 0.82, r * 0.2, 10, 28), TYRE); t.castShadow = true; w.add(t);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(r * 0.6, r * 0.06, 6, 24), RIM); w.add(rim); const sp = group(w); for (let i = 0; i < 4; i++) box(sp, 0, -r * 0.6, 0, 0.03, r * 1.2, 0.03, RIM, { rz: i * Math.PI / 4 }).position.set(0, 0, 0);
    cyl(w, 0, -0.06, 0, 0.06, 0.06, 0.12, CU, { rx: Math.PI / 2 }).position.set(0, 0, 0); wheels.push({ w, r, sp }); return w; };
  wheel(0.95, 0, 0.34); wheel(-0.7, -0.46, 0.3); wheel(-0.7, 0.46, 0.3);
  // the frame: a navy cart box behind, a copper tube forward to the front fork, the pedals and the seat
  box(body, -0.7, 0.42, 0, 0.2, 0.06, 1.0, CU);                                            // the back axle
  box(body, -0.62, 0.5, 0, 0.86, 0.46, 0.86, NAVY);                                        // the cart box
  box(body, -0.62, 0.95, 0, 0.9, 0.06, 0.9, CU);                                           // its copper rim
  for (const z of [-0.44, 0.44]) box(body, -0.62, 0.62, z, 0.7, 0.14, 0.02, TEAL);           // a teal stripe on each side
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.3, 10), CU); tube.rotation.z = Math.PI / 2 + 0.32; tube.position.set(0.32, 0.72, 0); tube.castShadow = true; body.add(tube);
  const fork = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.95, 8), CU); fork.rotation.z = -0.25; fork.position.set(0.88, 0.78, 0); fork.castShadow = true; body.add(fork);
  box(body, 0.78, 1.25, 0, 0.06, 0.06, 0.72, CU); for (const z of [-0.36, 0.36]) cyl(body, 0.78, 1.2, z, 0.05, 0.05, 0.16, M('#2a2a33'), { rx: Math.PI / 2 }).position.set(0.78, 1.25, z);
  const bell = cyl(body, 0.78, 1.28, 0.22, 0.06, 0.06, 0.05, M('#e0b04a', { shine: 110 })); bell.position.set(0.78, 1.3, 0.22);
  box(body, -0.05, 1.0, 0, 0.42, 0.1, 0.4, M('#6e4a2e'));                                   // the saddle
  const crank = group(body, 0.42, 0.48, 0); for (const s of [-1, 1]) { const arm = box(crank, 0, -0.08, s * 0.14, 0.05, 0.18, 0.04, CU); arm.position.set(0, s * 0.08, s * 0.14); box(crank, 0, s * 0.17, s * 0.2, 0.16, 0.04, 0.1, M('#2a2a33')).position.set(0, s * 0.17, s * 0.2); }
  // the copper funnel at the back that blows the bubbles, with its small teal fan
  const fun = group(body, -1.0, 1.05, 0); cyl(fun, 0, 0, 0, 0.08, 0.08, 0.5, CU); const horn = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.08, 0.36, 18, 1, true), M(COL.copper, { shine: 90, side: THREE.DoubleSide })); horn.position.y = 0.68; horn.rotation.z = 0.55; horn.castShadow = true; fun.add(horn);
  const fan = group(fun, -0.12, 0.74, 0); for (let i = 0; i < 3; i++) box(fan, 0, 0.08, 0, 0.03, 0.16, 0.06, TEAL, { rx: i * 2.1 });
  // a little name plate on the box with a bubble drawn on it (no words)
  for (const z of [-0.45, 0.45]) { const c = new THREE.Mesh(new THREE.CircleGeometry(0.12, 20), M('#cfeff0', { shine: 120 })); c.position.set(-0.62, 0.42, z * 1.01); c.rotation.y = z < 0 ? Math.PI : 0; body.add(c); }

  // Juno on the saddle, pedalling
  const juno = person(body, { ...FOLK.juno }); juno.at(-0.12, 0.86, 0).face(Math.PI / 2); juno.pose('sit');
  const seat = new THREE.Vector3(-0.12, 0.86, 0);

  // the bubbles: a pool that the funnel blows out behind; each drifts up and sideways in the world and pops
  const BUB = new THREE.MeshPhongMaterial({ color: '#e9fbff', transparent: true, opacity: 0.38, shininess: 160, specular: new THREE.Color('#ffffff'), emissive: new THREE.Color('#bfe6ff').multiplyScalar(0.12), depthWrite: false });
  const pool = []; for (let i = 0; i < 40; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 10), BUB); m.visible = false; m.castShadow = false; m.renderOrder = 3; world.add(m); pool.push({ m, life: 0, v: new THREE.Vector3() }); }
  const tip = new THREE.Vector3(); let blowing = false, acc = 0, K = 1, popped = 0;
  const api = { root, juno, seat, wheels, pops: () => popped,
    scale(k) { K = k; root.scale.setScalar(k); return api; },
    blow(on) { blowing = on; return api; },
    popAll() { for (const b of pool) { b.life = 0; b.m.visible = false; } },
    tick(t, dt, speed = 0) {
      for (const w of wheels) w.w.rotation.z -= dt * speed / w.r;
      juno.tick(t, dt); crank.rotation.z -= dt * speed * 2.2; const pk = Math.sin(crank.rotation.z); juno.L.rotation.x = -0.9 + pk * 0.45; juno.R.rotation.x = -0.9 - pk * 0.45;
      fan.rotation.x += dt * (blowing ? 18 : 2); body.position.y = speed > 0.5 ? Math.abs(Math.sin(t * 9)) * 0.015 : 0;
      if (blowing) { acc += dt * (speed > 0.5 ? 9 : 4); while (acc > 1) { acc -= 1; const b = pool.find((q) => q.life <= 0); if (!b) break; horn.getWorldPosition(tip); tip.y += 0.25 * K;
          b.m.position.copy(tip); b.life = 2.2 + Math.random() * 1.6; b.s = (0.08 + Math.random() * 0.12) * K; b.v.set((Math.random() - 0.5) * 0.8 * K, (0.5 + Math.random() * 0.6) * K, (Math.random() - 0.5) * 0.8 * K); b.m.visible = true; } }
      for (const b of pool) { if (b.life <= 0) continue; b.life -= dt; b.m.position.addScaledVector(b.v, dt); b.v.y *= 0.995; const s = b.s * (b.life < 0.15 ? 1 + (0.15 - b.life) * 6 : 1); b.m.scale.setScalar(s);
        b.m.position.x += Math.sin(t * 2 + b.s * 50) * dt * 0.2 * K; if (b.life <= 0) { b.m.visible = false; popped++; } } } };
  return api;
}
