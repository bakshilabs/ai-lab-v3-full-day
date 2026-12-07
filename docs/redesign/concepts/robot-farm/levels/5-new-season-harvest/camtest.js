// A test of the three cameras of New Season Harvest: camtest.html?cam=row&z=2 (or orchard, photo), &t=17.5 for the light, &v={"eye":[..],"at":[..],"fov":..}
// to try another camera. It sets window.ready when drawn and window.out with the measured sizes on screen.
import { setPlace, says } from '../../../level-kit/shell.js';
import { setScene, start, QS, cam } from '../../../level-kit/stage.js';
import { THREE } from '../../farm/mats.js';
import { makeOrchard, P } from './orchard.js';
setPlace({ number: 5, town: 'Robot Farm', level: 'New Season Harvest' }); says('A camera test.');
const O = makeOrchard({ emblem: 'apple' }), s = O.s, name = QS.get('cam') || 'orchard', z = +(QS.get('z') || 4);
O.setTime(+(QS.get('t') || 17.5)); if (QS.get('lit')) O.lanterns.forEach((l) => O.lightLantern(l, 1));
let v = name === 'row' ? O.cams.row(z) : O.cams[name]; if (QS.get('v')) v = { ...v, ...JSON.parse(QS.get('v')) };
if (name === 'row') { O.pip.position.set(43.0, O.Y(43, z), z); O.trolley.position.set(43.0, O.Y(43, z + 1.05), z + 1.05); }
if (QS.get('ideas')) for (const [k, [x, zz]] of Object.entries(P.ideas)) { O.people[k].position.set(x, O.Y(x, zz), zz); O.faceTo(O.people[k], v.eye[0], v.eye[2]); }
Object.assign(s, { eye: v.eye, at: v.at, fov: v.fov });
s.tick = (t, dt) => { O.tick(t, dt); if (s.sky) s.sky.tick(t, cam.position); };
setScene(s); start();
const view = document.getElementById('view');
const px = (o) => { const b = new THREE.Box3().setFromObject(o), r = view.getBoundingClientRect(); const xs = [], ys = []; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const zz of [b.min.z, b.max.z]) { const p = new THREE.Vector3(x, y, zz).project(cam); xs.push((p.x + 1) / 2 * r.width); ys.push((1 - p.y) / 2 * r.height); }
  return { l: Math.round(Math.min(...xs)), r: Math.round(Math.max(...xs)), t: Math.round(Math.min(...ys)), b: Math.round(Math.max(...ys)), z: new THREE.Vector3().setFromMatrixPosition(o.matrixWorld).project(cam).z }; };
setTimeout(() => { const out = { view: [view.clientWidth, view.clientHeight], figs: [], apples: [] };
  for (const [k, o] of Object.entries({ pip: O.pip, ...O.people, clover: O.clover, truck: O.truck, heap: O.farm.compost })) { const q = px(o); if (q.z < 1) out.figs.push({ who: k, ...q, tall: q.b - q.t, wide: q.r - q.l }); }
  for (const a of (name === 'photo' ? O.photos : O.row)) { const q = px(a.mesh.children[0]); out.apples.push({ id: a.thing.id, x: Math.round((q.l + q.r) / 2), y: Math.round((q.t + q.b) / 2), w: q.r - q.l }); }
  window.out = out; window.ready = true; }, 1500);
