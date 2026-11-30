// The last picture of "Build the Bus Network": the real bus, in the colour the child chose, drives along Cross Street past the clock tower.
// This is the only outdoor view of the part, so it uses the shared district (../district/district.js) and builds no town of its own.
// The camera stands on the south pavement east of the crossroads and looks west, level and steady, with the clock tower whole in the picture.
// The stops the child kept that can be seen from here (Crossroads and Cross Street) get a flag in the colour of the line.
import { THREE, B, blk, group, fig, FAMILY, NO } from '../../level-kit/blocks.js';
import { newScene, setScene, tw, wait, ease, plate, run } from '../../level-kit/stage.js';
import { buildDistrict, districtLook } from '../district/district.js';

// a boxy electric bus about 10 long, pointing along +x
function realBus(parent, colour) { const b = group(parent, 0, 0.12, 0), line = new THREE.MeshLambertMaterial({ color: colour }), glass = new THREE.MeshBasicMaterial({ color: '#bfe6f5' }), lamp = new THREE.MeshBasicMaterial({ color: '#fff3b0' });
  for (const x of [-3.3, 3.3]) for (const z of [-1.2, 1.2]) B(b, x, z, 1.1, 0.4, 0, 1.1, '#1f2a44');
  blk(b, 0, 0, 10, 2.6, 0.45, 1.3, colour, { mat: line }); B(b, 0, 0, 10.04, 2.64, 1.5, 0.25, '#fffaf0'); B(b, 0, 0, 10, 2.6, 1.75, 1.5, '#fffaf0'); blk(b, 0, 0, 9.6, 2.4, 3.25, 0.25, colour, { mat: line });
  for (let k = 0; k < 5; k++) for (const z of [-1.31, 1.31]) blk(b, -3.7 + k * 1.75, z, 1.4, 0.04, 1.95, 1.05, '#bfe6f5', { shadow: false, mat: glass });
  blk(b, 5.01, 0, 0.04, 2.2, 1.7, 1.3, '#bfe6f5', { shadow: false, mat: glass }); blk(b, 5.02, 0, 0.04, 1.8, 3.02, 0.36, colour, { shadow: false, mat: new THREE.MeshBasicMaterial({ color: colour }) });
  for (const z of [-0.9, 0.9]) blk(b, 5.02, z, 0.04, 0.4, 0.7, 0.3, '#fff3b0', { shadow: false, mat: lamp });
  // the driver and three riders, seen through the windows
  fig(b, 3.6, 1.2, 0.5, { k: 1.05, shirt: '#2b4a7a', skin: '#c98d5e', hair: '#3a2a1c', cap: '#1f2a44', turn: Math.PI / 2 }); [['#ffffff', -0.2], ['#e9ad1c', -1.9], ['#8a5fc2', -3.6]].forEach(([c, x]) => fig(b, x, 1.2, 0.6, { k: 0.95, shirt: c, turn: Math.PI }));
  return b; }
const car = (parent, x, z, c, dir) => { const g = group(parent, x, 0.12, z); g.rotation.y = dir > 0 ? 0 : Math.PI; B(g, 0, 0, 4.2, 1.9, 0.3, 0.9, c); B(g, -0.2, 0, 2.4, 1.7, 1.2, 0.8, '#cfd8e0'); for (const wx of [-1.3, 1.3]) for (const wz of [-0.85, 0.85]) B(g, wx, wz, 0.8, 0.3, 0, 0.8, '#1f2a44'); return g; };

export async function showStreet({ m, name, colour, share = () => {} }) {
  const look = districtLook({ better: 0.25, night: 0, view: 'street' }), s = newScene(50, look), town = buildDistrict(s.g, { better: 0.25, hour: 8, minute: 0, stops: false }), tower = town.places.clockTower;
  Object.assign(s, { eye: [37, 2.6, 1.4], at: [tower.x + 4, 8.9, -2.6], fov: 48, still: true, minAspect: 2.1, bloom: look.bloom });
  s.sun.position.set(8 + look.sun[0], look.sun[1], look.sun[2]); s.sun.target.position.set(8, 0, 0);
  for (const sg of town.signals) sg.set('green');
  // a flag in the colour of the line at each of the child's stops
  const line = new THREE.MeshLambertMaterial({ color: colour });
  for (const st of m.stops) { const q = town.stops.find((t) => t.c === st.at[0] && t.r === st.at[1]); if (!q) continue; const f = group(s.g, q.x, 0.25, q.z); B(f, 0, 0, 0.5, 0.5, 0, 0.2, '#b8892c'); B(f, 0, 0, 0.22, 0.22, 0, 4.6, '#d9aa3c'); blk(f, 0, 0.75, 0.14, 1.5, 3.4, 1.1, colour, { mat: line }); B(f, 0, 0, 0.4, 0.4, 4.6, 0.4, '#f0c24a'); }
  // the family on the pavement beside the camera, turned towards the street and the camera
  const fam = group(s.g, 26.6, 0.25, 4.9); const people = [fig(fam, 0, 0, 0, { ...FAMILY[0], pack: '#ffd257', turn: 1.5, arms: ['up', 'down'] }), fig(fam, -1.5, 0, 0.6, { ...FAMILY[1], turn: 1.3, arms: ['down', 'up'] }), fig(fam, 1.5, 0, 0.5, { ...FAMILY[2], turn: 1.7, arms: ['up', 'up'] })];
  // car town is still here: a few cars wait in the westbound lane
  [[-14, '#d9534f', 1.5], [-21, '#4a78b0', 1.5], [-17, '#e0a23a', 4.5], [-27, '#8a8f98', 4.5], [-33, '#d9534f', 1.5]].forEach(([x, c, z]) => car(s.g, x, z, c, -1));
  const bus = realBus(s.g, colour); bus.position.set(-46, 0.12, -1.5);
  const sign = plate(s, name, [bus.position.x, 4.6, -1.5], 'line');
  setScene(s); const me = run; share(0);
  await wait(0.6); if (me !== run) return;
  await tw(7.5, (k) => { const e = 1 - (1 - k) * (1 - k); bus.position.x = -46 + 64 * e; sign.pos.set(bus.position.x, 4.9, -1.5); people.forEach((p, i) => { p.position.y = Math.abs(Math.sin(k * 14 + i)) * 0.25 * (k > 0.4 ? 1 : 0); }); share(k); });
  share(1); }
