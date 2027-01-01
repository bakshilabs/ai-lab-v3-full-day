// False Orders: the picture. The order room of the Signal House at night, all of it from ../../ridge/ (orderRoom), with Noor, Mop and the desk lamp where the shared place's sample puts them. The cards, their routes and the results lie over it in level.js.
import { newScene, setScene, start, view, cam, canvas } from '../../../level-kit/stage.js';
import { THREE, empty, mat, glow, round } from '../../ridge/mats.js';
import * as sets from '../../ridge/sets.js';
import * as T from '../../ridge/things.js';
import * as M from '../../ridge/machines.js';
import { alive } from '../../ridge/alive.js';
import { reach } from '../../game/base.js';
import { mastsOf } from '../../ridge/tune.js';
export { view, canvas };
export function room({ hex, busy }) {
  const s = newScene(40), S = sets.orderRoom(s, { colour: hex }), { V, O, parts: P } = S, Z = { S, V, O, P, s }, ticks = new Set(); Z.ticks = ticks;
  const w = S.person('noor', { holds: 'mug' }), q = V.near(108, 331, 6.0); w.at(q.x, q.y - 1.72, q.z).face(0.7).pose('sit'); round(s.g, q.x, q.y - 1.87, q.z, 0.75, 0.62, 0.7, 0.08, '#1f9e98'); const see = V.near(560, 420, 6); w.look([see.x, see.y, see.z]); Z.noor = w;
  const m = S.add(M.mop(s.g, { asleep: true, k: 0.62 })), mq = V.near(228, 514, 6.0); m.root.position.copy(mq); m.root.rotation.set(0.25, -0.2, 0); m.root.scale.x *= -1;
  const dl = empty(P.desk, 256 - 640, 265 - 500, 40); T.strut(dl, [-14, -10, 0], [-14, 120, 0], 6, '#39404e'); T.strut(dl, [-14, 120, 0], [-34, 176, 10], 6, '#39404e'); const sh = new THREE.Mesh(new THREE.ConeGeometry(30, 34, 20, 1, true), mat('#1f9e98', { side: 'double' })); sh.position.set(-40, 166, 14); sh.rotation.z = -0.35; dl.add(sh); const bl = new THREE.Mesh(new THREE.SphereGeometry(10, 14, 10), glow('#ffe6c4', 2.2)); bl.position.set(-37, 154, 14); dl.add(bl);
  // three marks of light on the wall, the clips of the wire and the parts of the window answer too
  const A = alive(S, { camera: cam, canvas, busy }), nod = (o, k, name) => () => { const r = o.rotation.z; let t = 0; const f = (a, dt) => { t = Math.min(1, t + dt / 0.7); o.rotation.z = r + Math.sin(t * 14) * k * (1 - t); if (t >= 1) ticks.delete(f); }; ticks.add(f); return name; }; A.add(dl, nod(dl, 0.05, 'lid')); P.wall.children.forEach((c, i) => { if (c.isMesh && !c.children.length && i > 2) A.add(c, nod(c, 0.01, 'pot')); }); A.add(P.log, nod(P.log, 0.02, 'tape')); if (O.stones) A.add(O.stones, () => 'wind'); for (const c of P.desk.children.slice(0, 2)) A.add(c, () => 'pot'); Z.toys = A.toys;
  s.tick = (t, dt) => { dt = Math.min(dt, 0.1); S.tick(t, dt); for (const f of [...ticks]) f(t, dt); A.tick(t, dt); };
  Z.call = (sec = 1.6) => { w.look([V.near(980, 200, 9).x, V.near(980, 200, 9).y, V.near(980, 200, 9).z]); w.nod && w.nod(sec); setTimeout(() => w.look([see.x, see.y, see.z]), sec * 1000); };
  Z.masts = () => mastsOf(O.places, O.top);
  Z.reach = () => reach(THREE, A.toys, cam); Z.go = () => { setScene(s); start(); }; return Z; }
