// A still picture of the place, for judging the composition before the play is built. Not part of the level.
import { setPlace, says } from '../../../level-kit/shell.js';
import { setScene, start, cam, THREE } from '../../../level-kit/stage.js';
import { DATA } from '../../farm/brain.js';
import { robotEye } from '../../farm/eye.js';
import { buildPlace, makeTomato, TRAY_ORDER } from './scene.js';
setPlace({ number: 4, town: 'Robot Farm', level: 'Training Table' });
says(["Pip's book has eight empty pages. Each tomato you put in it becomes an example. Drag a tomato onto a heading: Ripe, Not ripe yet, or Rotten. You can also click a tomato and then click a heading."]);
const P = buildPlace(); const { s } = P;
const byId = Object.fromEntries(DATA.table.crate.map((t) => [t.id, t])); TRAY_ORDER.forEach((id, i) => { if (!byId[id]) console.log('missing', id); const m = makeTomato(P.tray, byId[id] || DATA.table.crate[i], 'tray'); m.position.set(...P.traySlots[i]); });
for (let i = 0; i < 5; i++) { const m = makeTomato(P.pockets[i], DATA.table.crate[i * 3], 'tray'); m.position.y = 0.01; }
const fill = [6, 2, 2]; let n = 0; P.crates.forEach((c, k) => { for (let j = 0; j < fill[k]; j++) { const m = makeTomato(c.group, DATA.table.belt[n++ % 12], 'crate'); m.position.set(...c.slots[j]); } }); for (let i = 0; i < 2; i++) { const m = makeTomato(P.plank, DATA.table.belt[4 + i * 6], 'crate'); m.position.set(...P.plankSlots[i]); }
const e = robotEye(document.getElementById('view'), { robot: 'pip', corner: 'top-right' }); e.show(DATA.table.belt[0], {}, { now: true });
s.tick = (t, dt) => { P.farm.tick(t, dt); P.pip.tick(t, dt); P.joe.tick(t, dt); P.nell.tick(t, dt); if (s.sky) s.sky.tick(t, cam.position); };
if (location.search.includes('zoom')) { const w = P.R.localToWorld(new THREE.Vector3(1.0, 0.85, -1.6)); s.at = [w.x, w.y, w.z]; s.fov = 14; }
else if (location.search.includes('close')) { const w = P.R.localToWorld(new THREE.Vector3(1.0, 0.9, -1.6)); s.eye = [w.x + 0.0, 1.6, w.z - 1.2]; s.at = [w.x, 0.85, w.z]; s.fov = 50; }
setScene(s); start();
const view = document.getElementById('view');
function px(o) { const b = new THREE.Box3().setFromObject(o), r = view.getBoundingClientRect(); const ys = [], xs = []; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const v = new THREE.Vector3(x, y, z).project(cam); xs.push((v.x + 1) / 2 * r.width); ys.push((1 - v.y) / 2 * r.height); } return { top: Math.round(Math.min(...ys)), bottom: Math.round(Math.max(...ys)), left: Math.round(Math.min(...xs)), right: Math.round(Math.max(...xs)) }; }
setTimeout(() => { window.sizes = { pip: px(P.pip), joe: px(P.joe), tom0: px(P.tray.children.find((c) => c.userData.kind === 'tomato')), toms: P.tray.children.filter((c) => c.userData.kind === 'tomato').map((c) => { const q = px(c); return q.right - q.left; }), crateTom: P.crates.map((c) => c.group.children.filter((x) => x.userData.kind === 'tomato').map((x) => { const w = x.getWorldPosition(new THREE.Vector3()); return [px(x), w.toArray().map((q) => +q.toFixed(2))]; })[0]), crateKids: P.crates.map((c) => c.group.children.length), view: view.clientHeight }; window.ready = true; }, 2500);
