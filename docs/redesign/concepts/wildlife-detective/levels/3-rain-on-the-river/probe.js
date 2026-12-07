// A building tool, not part of the level: the reserve in the rain, seen from the camera given in the address, with a red marker at each
// sampling point (S1 to S6) and at Buoy 3, and window.proj() giving where each lies on the screen.
import { newScene, setScene, start, cam, project, canvas, THREE } from '../../../level-kit/stage.js';
import { buildReserve, reserveLook, applyLook } from '../../reserve/reserve.js';
const QS = new URLSearchParams(location.search), num = (k, d) => (QS.get(k) ? QS.get(k).split(',').map(Number) : d);
const eye = num('eye', [-8.9, 2.16, -23.3]), at = num('at', [-3, -0.2, 8]), fov = +(QS.get('fov') || 58);
const s = newScene(60); s.minAspect = 1.7; s.still = true; cam.near = 0.15;
const L = reserveLook(QS.get('look') || 'rain');
const R = buildReserve(s, { weed: 'today', cleared: 'all', life: 'quiet', people: { scientist: QS.get('sci') || 'deckScientist' } });
applyLook(s, L, { centre: [at[0], at[2]], half: 60 });
const pts = { ...Object.fromEntries(Object.entries(R.samples).map(([k, v]) => [k, [v.x, 0.3, v.z]])), B3: [R.buoys.B3.x, 0.8, R.buoys.B3.z] };
if (!QS.has('clean')) for (const p of Object.values(pts)) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.5, 12, 8), new THREE.MeshBasicMaterial({ color: '#ff2020' })); m.position.set(...p); R.group.add(m); }
Object.assign(s, { eye, at, fov });
s.tick = (t, dt) => R.tick(t, dt);
setScene(s); start();
window.proj = () => { const r = canvas.getBoundingClientRect(); return Object.fromEntries(Object.entries(pts).map(([k, p]) => [k, project(...p, r).map(Math.round)])); };
window.lab = R.buildings.lab; window.R = R;
let n = 0; const count = () => { n++; if (n === 20) window.ready = true; if (n < 60) requestAnimationFrame(count); }; requestAnimationFrame(count);
