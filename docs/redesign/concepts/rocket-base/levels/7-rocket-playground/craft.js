// The child's foam rocket, about 4 units tall, standing on its tail (../../game/PART-2-PLAN.md, section 9.3), and the three trails it can leave.
//   const K = craft(parent); K.set(world)      world: { nose, fins, body, trim, patch }; K.root turns and moves with the flight, K.turn turns the rocket about its own length
//   const T = trails(parent); T.set(kind, trimHex); T.tick(dt, { on, x, y, z, vx, vy })     on: the rocket is puffing now; T.clear() takes everything out of the air
import { THREE } from '../../../level-kit/stage.js';
import { mat, BANDS, canvasTex } from '../../base/mats.js';
import { patchTexture, steam } from '../../base/rocket.js';

export const BODY = { white: '#fbfaf5', ...BANDS };
const foam = { rough: 0.85 }, R = 0.42, Y0 = 0.42, H = 2.4;
export function craft(parent) { const root = new THREE.Group(), turn = new THREE.Group(); parent.add(root); root.add(turn);
  const bodyM = mat('#ffffff', foam).clone(), trimM = mat('#ffffff', foam).clone(); const put = (g, geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
  put(turn, new THREE.CylinderGeometry(R, R, H, 36), bodyM, 0, Y0 + H / 2, 0); for (const y of [0.34, 1.3]) put(turn, new THREE.CylinderGeometry(R + 0.012, R + 0.012, 0.22, 36), trimM, 0, Y0 + y, 0);
  put(turn, new THREE.CylinderGeometry(0.2, 0.34, Y0, 28, 1), mat('#30343e', { rough: 0.6 }), 0, Y0 / 2, 0);
  put(turn, new THREE.CylinderGeometry(0.15, 0.15, 0.05, 28), mat('#1c2f57', { rough: 0.15, metal: 0.3 }), 0, Y0 + 2.06, R).rotation.x = Math.PI / 2; put(turn, new THREE.TorusGeometry(0.17, 0.045, 10, 28), trimM, 0, Y0 + 2.06, R + 0.01);
  const patchM = new THREE.MeshLambertMaterial({ transparent: true }), patch = put(turn, new THREE.CircleGeometry(0.26, 32), patchM, 0, Y0 + 1.72, R + 0.03); patch.castShadow = false;
  const top = Y0 + H, noses = [0, 1, 2].map(() => { const g = new THREE.Group(); g.position.y = top; turn.add(g); return g; });
  put(noses[0], new THREE.ConeGeometry(R, 1.0, 36), trimM, 0, 0.5, 0); { const d = put(noses[1], new THREE.SphereGeometry(R, 36, 16, 0, Math.PI * 2, 0, Math.PI / 2), trimM); d.scale.y = 0.7 / R; }
  put(noses[2], new THREE.ConeGeometry(R, 1.3, 36), trimM, 0, 0.65, 0); put(noses[2], new THREE.SphereGeometry(0.13, 20, 14), trimM, 0, 1.36, 0);
  const plate = (pts, d = 0.1) => { const s = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))), g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }); g.translate(0, 0, -d / 2); return g; };
  const kinds = [plate([[0, 0.45], [0.4, 0.45], [0.4, 0.72], [0, 0.95]]), plate([[0, 0.45], [0.7, -0.14], [0.7, 0.3], [0, 1.22]]), new THREE.CylinderGeometry(0.45, 0.45, 0.1, 32).rotateX(Math.PI / 2).translate(0.36, 0.72, 0)];
  // the four fins stand at the corners, so that two of them are seen whole from the front
  const fins = kinds.map((geo) => { const g = new THREE.Group(); turn.add(g); for (let i = 0; i < 4; i++) { const f = new THREE.Group(); f.rotation.y = Math.PI / 4 + i * Math.PI / 2; g.add(f); put(f, geo, trimM, R - 0.04, 0, 0); } return g; });
  const hit = new THREE.Mesh(new THREE.BoxGeometry(1.6, 4.2, 1.6), new THREE.MeshBasicMaterial({ visible: false })); hit.position.y = 2; turn.add(hit);
  return { root, turn, hit, noses, fins, set(w) { bodyM.color.set(BODY[w.body] || BODY.white); trimM.color.set(BANDS[w.trim] || BANDS.coral); patchM.map = patchTexture(w.patch); patchM.needsUpdate = true; noses.forEach((g, i) => (g.visible = i === w.nose)); fins.forEach((g, i) => (g.visible = i === w.fins)); } }; }

const bubbleT = canvasTex(96, 96, (x) => { x.clearRect(0, 0, 96, 96); const g = x.createRadialGradient(48, 48, 20, 48, 48, 44); g.addColorStop(0, 'rgba(255,255,255,0.10)'); g.addColorStop(0.8, 'rgba(225,244,255,0.35)'); g.addColorStop(1, 'rgba(255,255,255,0.95)'); x.fillStyle = g; x.beginPath(); x.arc(48, 48, 44, 0, 7); x.fill(); x.strokeStyle = '#ffffff'; x.lineWidth = 4; x.beginPath(); x.arc(48, 48, 43, 0, 7); x.stroke(); x.fillStyle = '#ffffff'; x.beginPath(); x.arc(32, 32, 7, 0, 7); x.fill(); });
export function trails(parent) { let kind = 0, due = 0, wave = 0, show = 0, dirA = 0; const puffs = steam(parent, { max: 70, wind: [-0.5, 0.1, 0], life: 1.6, op: 0.95 });
  const ribM = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide }), RN = 16, LONG = 2, holder = new THREE.Group(); parent.add(holder);
  const ribs = [-0.24, 0, 0.24].map((x0, i) => { const g = new THREE.PlaneGeometry(0.2, LONG, 1, RN), m = new THREE.Mesh(g, ribM); m.position.x = x0; m.frustumCulled = false; m.castShadow = true; holder.add(m); return { g, i }; });
  const bubs = Array.from({ length: 36 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: bubbleT, transparent: true, depthWrite: false })); s.visible = false; parent.add(s); return { s, t: 0, r: 0.3, vx: 0 }; }); let bn = 0;
  const bubble = (x, y, z) => { const b = bubs[bn++ % bubs.length]; b.t = 0; b.r = 0.24 + Math.random() * 0.3; b.vx = (Math.random() - 0.5) * 1.6; b.s.position.set(x + (Math.random() - 0.5) * 0.9, y + (Math.random() - 0.5) * 0.4, z + (Math.random() - 0.5) * 0.5); b.s.visible = true; return b; };
  return { puffs, set(k, hex) { kind = k; ribM.color.set(hex); }, clear() { for (const q of puffs.list) q.s.visible = false; for (const b of bubs) b.s.visible = false; holder.visible = false; show = 0; },
    // `stream`: the angle the ribbons stream to, from straight down; the shot of the invitation gives it, a flight takes it from the rocket's way
    tick(dt, { on = false, x = 0, y = 0, z = 0, vx = 0, vy = 0, stream = null } = {}) { wave += dt; due -= dt; puffs.tick(0, dt);
      if (on && kind === 0 && due <= 0) { due = 0.045; puffs.puff(x, y - 0.15, z, 1, 0.42, [vx * 0.2, -3.2, 0]); } if (on && kind === 2 && due <= 0) { due = 0.05; bubble(x, y - 0.3, z); }
      for (const b of bubs) if (b.s.visible) { b.t += dt; if (b.t > 1.12) { b.s.visible = false; continue; } const pop = Math.max(0, b.t - 1) / 0.12; b.s.position.x += b.vx * dt; b.s.position.y += 0.9 * dt; b.s.scale.setScalar(b.r * 2 * Math.min(1, 0.4 + b.t * 3) * (1 + pop * 0.7)); b.s.material.opacity = 1 - pop; }
      show += ((on && kind === 1 ? 1 : 0) - show) * Math.min(1, dt * 9); holder.visible = kind === 1 && show > 0.03; if (holder.visible) { const want = stream ?? Math.atan2(-vx, Math.max(2, Math.abs(vy)) * (vy < -1 ? -1 : 1)); dirA += (want - dirA) * Math.min(1, dt * 5); holder.position.set(x, y, z); holder.rotation.z = dirA;
        for (const r of ribs) { const p = r.g.attributes.position; for (let k = 0; k <= RN; k++) { const d = k / RN, a = Math.sin(wave * 11 - d * 6 + r.i * 1.9) * 0.24 * d; for (const s of [0, 1]) p.setXYZ(k * 2 + s, (s ? 0.1 : -0.1) + a + (r.i - 1) * d * 0.22, -d * LONG * show, Math.cos(wave * 9 - d * 5 + r.i) * 0.2 * d); } p.needsUpdate = true; r.g.computeVertexNormals(); } } } }; }
