// For checking only: the ten far models of ../../mars-chapter/shell/far.js side by side, each made about the same width. ?colour= gives the child's mark; ?only=petrel shows one.
import { setPlace } from '../../level-kit/shell.js';
import { newScene, setScene, start, plate, QS, THREE, cam } from '../../level-kit/stage.js';
import { B, group } from '../../level-kit/blocks.js';
import { FAR } from '../../mars-chapter/shell/far.js';
document.querySelector('.band').style.display = 'none'; setPlace({ label: '' });
const s = newScene(70, { sun: [-26, 40, 34], haze: 0, skies: [['#b98aa0', '#d8a48f', '#e8b98a'], ['#b98aa0', '#d8a48f', '#e8b98a'], ['#b98aa0', '#d8a48f', '#e8b98a']] });
cam.far = 900; Object.assign(s, { still: true, minAspect: 1.6, eye: [0, 62, 96], at: [0, 2, 2], fov: 36 });
B(s.g, 0, 0, 400, 400, -2, 2, '#b5553a');
const o = { lantern: {}, albatross: {}, base: {}, gardenDome: { studio: true, canteen: true }, tram: { rail: true } }, only = QS.get('only');
Object.keys(FAR).filter((n) => !only || n === only).forEach((n, i, all) => { const m = FAR[n]({ colour: QS.get('colour') || undefined, ...(o[n] || {}) }), box = new THREE.Box3().setFromObject(m), size = box.getSize(new THREE.Vector3()), mid = box.getCenter(new THREE.Vector3());
  const k = (all.length === 1 ? 50 : 17) / Math.max(size.x, size.y * 1.1, size.z), g = group(s.g, all.length === 1 ? 0 : (i % 5 - 2) * 22.5, 0, all.length === 1 ? 10 : i < 5 ? -13 : 19); m.position.set(-mid.x, -box.min.y, -mid.z); g.scale.setScalar(k); g.add(m);
  plate(s, n, [g.position.x, 0, g.position.z + 14]); });
setScene(s); start(); window.ready = true;
