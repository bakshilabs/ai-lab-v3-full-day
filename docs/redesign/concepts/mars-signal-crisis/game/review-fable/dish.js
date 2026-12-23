// Scratch page of the design agent: test pictures of the Big Dish at dawn. Nothing here is the game's code.
import '../../../level-kit/shell.js';
import { newScene, setScene, start, QS, view, cam } from '../../../level-kit/stage.js';
import { cornerButton } from '../../../pressable/pressable.js';
import { THREE } from '../../ridge/mats.js';
import * as sets from '../../ridge/sets.js';
import * as M from '../../ridge/machines.js';
import { beam } from '../../ridge/beads.js';
import { COLOURS } from '../../ridge/layout.js';
import { rings as ringsOf } from '../../ridge/click.js';
const num = (k, d) => (QS.get(k) || d).split(',').map(Number), [yaw, pitch] = num('aim', '3.4,1.42'), to = QS.get('to');
const s = newScene(40), S = sets.dishFoot(s, { colour: COLOURS.sky }), { V, parts: P } = S;
const F = (name, px, d, f, o) => { const p = S.person(name, { helmet: true, suit: true, holds: 'mug', ...o }); p.at(V.near(px, 365, d).x, 0, -d).face(f).pose('mug'); p.look([5, 4.5, -14]); return p; }; F('noor', 245, 4.1, 0.3); const r = F('rafi', 158, 3.5, 0.3); r.pose('kneel'); r.root.position.y = -0.42; r.look([1.6, 1.5, -2.6]); F('idris', 96, 4.3, 0.35); const m = S.add(M.mop(s.g, { asleep: false, k: 1.25 })); m.root.position.copy(V.on(350, 500)); m.root.rotation.y = 0.15;
P.dish.aim(yaw, pitch); if (QS.has('dk')) P.dish.root.scale.setScalar(+QS.get('dk'));
const R = V.v.rings, k = view.clientWidth / 1280, at = (x, y) => [x * k, (y - 265) * k + view.clientHeight / 2]; const RG = ringsOf(view); RG.step(Object.values(R).map(([x, y]) => ({ at: at(x, y), size: 56, label: '' })));
s.scene.updateMatrixWorld(true); const head = P.dish.head, hp = head.getWorldPosition(new THREE.Vector3()), ax = new THREE.Vector3(0, 0, 1).transformDirection(head.matrixWorld);
if (to) { const [x, y] = R[to], tip = hp.clone().addScaledVector(ax, +(QS.get('tip') || 3)), far = P.onSky(x, y); beam(s.g, tip, far, { weak: true, strength: +(QS.get('str') || 0.6), width: 0.16 }); }
Object.assign(s, { bloom: 0.6, ao: 0.75 }); for (const p of S.folk || []) p.still = true; if (S.settle) S.settle(); s.tick = (t, dt) => S.tick(t, Math.min(dt, 0.1)); setScene(s); start(); cornerButton({ into: view, map: () => {}, icon: 'map' });
const pix = (v) => { const q = v.clone().project(cam); return [Math.round((q.x + 1) * 640), Math.round(((1 - q.y) / 2 * view.clientHeight - view.clientHeight / 2) / k + 265)]; };
let f = 0; const ready = () => { if (++f > 6) { window.info = { head: pix(hp), axisTip: pix(hp.clone().addScaledVector(ax, 4)), ax: ax.toArray().map((v) => +v.toFixed(2)) }; window.ready = true; return; } requestAnimationFrame(ready); }; requestAnimationFrame(ready);
