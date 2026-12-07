// a still picture of one camera of the level, for checking the composition only: compose.html?shot=leaf | bench | row2
import { setPlace, says } from '../../../../level-kit/shell.js';
import { setScene, start, QS, cam } from '../../../../level-kit/stage.js';
import { THREE } from '../../../farm/mats.js';
import { buildPlace, VIEWS, LEAF_AT } from '../place.js';
setPlace({ number: 4, town: 'Robot Farm', level: 'Crop Doctor' }); says('Fern looks at leaves and says if a plant is sick. A green lamp means Fern has seen a leaf like this. Move the magnifying glass over the leaf and look for yourself. Then choose what to do.');
const P = buildPlace(), s = P.s, shot = QS.get('shot') || 'leaf'; Object.assign(s, VIEWS[shot]);
P.showLeaf(QS.get('L') || 'A');
if (shot !== 'leaf') { P.trolley.visible = false; P.stand.visible = false; P.holder.visible = false; const k = shot === 'row2' ? 'Row2' : 'Bench'; P.fern.position.set(P.SPOT['fern' + k][0], 0, P.SPOT['fern' + k][1]); P.joe.position.set(P.SPOT['joe' + k][0], 0, P.SPOT['joe' + k][1]); P.joe.pose('stand'); P.face(P.fern, s.eye[0], 1.5); P.face(P.joe, s.eye[0], 1.5); P.fern.parts.telescope(0); }
else { P.face(P.fern, LEAF_AT[0], LEAF_AT[2]); P.face(P.joe, LEAF_AT[0], LEAF_AT[2]); P.joe.joints.torso.rotation.x = 0.22; P.joe.joints.torso.rotation.z = +(QS.get('tz') || 0.22); P.joe.lookAt3(...LEAF_AT); }
s.tick = (t, dt) => { P.farm.tick(t, dt); for (const o of P.things) o.tick && o.tick(t, dt); if (s.sky) s.sky.tick(t, cam.position); };
setScene(s); start();
const v = document.getElementById('view');
const px = (o) => { const b = new THREE.Box3().setFromObject(o), r = v.getBoundingClientRect(), xs = [], ys = []; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const q = new THREE.Vector3(x, y, z).project(cam); xs.push((q.x + 1) / 2 * r.width); ys.push((1 - q.y) / 2 * r.height); } return [Math.round(Math.min(...xs)), Math.round(Math.min(...ys)), Math.round(Math.max(...xs)), Math.round(Math.max(...ys))]; };
setTimeout(() => { window.boxes = { leaf: px(P.holder), fernHead: px(P.fern.head), joeHead: P.joe.joints.head ? px(P.joe.joints.head) : null, fern: px(P.fern), joe: px(P.joe), shelf: P.shelf.map((x) => px(x.g)), pots: P.pots.map((p) => px(p.g)).filter((_, i) => i % 2) }; window.ready = true; }, 2500);
