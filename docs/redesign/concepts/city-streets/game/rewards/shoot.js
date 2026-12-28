// The four reward pictures of City Streets (../PART-2-PLAN.md, section 10), each built from the shared district and the street pieces of Redesign the Street.
// shoot.html?shot=postcard, cover, fact or badge opens one, and window.shotReady is true when it has been drawn. Nothing here is loaded by the game.
import '../../../level-kit/shell.js';
import { newScene, setScene, start, QS, THREE } from '../../../level-kit/stage.js';
import { B, group, fig, FAMILY } from '../../../level-kit/blocks.js';
import { buildDistrict, districtLook } from '../../district/district.js';
import { X0, TOP, laneZ, car, bus, rider, somebody, family, friend, junctions, buildStrip, buildCrossing, buildLamps } from '../../redesign-the-street/street.js';

const shot = QS.get('shot') || 'postcard', CAM = (QS.get('cam') || '').split(',').map(Number);
const camOf = (o) => (CAM.length >= 6 && CAM.every(Number.isFinite) ? { eye: CAM.slice(0, 3), at: CAM.slice(3, 6), fov: CAM[6] || o.fov } : o);
const ready = (frames = 8) => { let n = 0; const f = () => { if (++n > frames) window.shotReady = true; else requestAnimationFrame(f); }; requestAnimationFrame(f); };
const put = (s, v) => Object.assign(s, { ...v, still: true, minAspect: 0.1 });
const face = (o, dir) => { o.rotation.y = dir > 0 ? -Math.PI / 2 : Math.PI / 2; return o; };   // a vehicle of street.js is built with its front towards -z

// ---- the postcard: "the family crosses their own street", the low view of the ending of Redesign the Street -------------------------------------
function postcard() { const street = ['walking', 'trees', 'cars', 'bikes', 'bus', 'walking'], xc = -31.5, stopX = X0 + 25 + 2;
  const v = camOf({ eye: [xc - 8.3, 2.3, laneZ(3)], at: [xc + 3, 4.6, laneZ(3) - 1.9], fov: 56 }), look = districtLook({ better: 1, view: 'street' }); look.sun = [-46, 50, 9]; const s = newScene(60, look);
  const town = buildDistrict(s.g, { better: 1, hour: 8, minute: 0, stops: false, crossStreet: false }); put(s, v); s.bloom = look.bloom;
  s.sun.position.set(xc + look.sun[0], look.sun[1], look.sun[2]); s.sun.target.position.set(xc, 0, 0);
  town.group.children.forEach((m) => { if (m.isGroup && m.position.x > X0 - 1 && m.position.x < -14 && Math.abs(m.position.z) < 6.3 && m.position.y < 0.4) m.visible = false; }); for (const q of town.signals) q.set('green');
  junctions(s.g); street.forEach((k, i) => buildStrip(s.g, i, street, { stopX, roof: '#3f78b5', colour: 0 })); buildCrossing(s.g, street, xc, '#3f78b5'); void buildLamps;
  const fam = family(s.g, 'cheer'); fam.position.set(xc, 0.2, laneZ(2) - 0.5); fam.rotation.y = -Math.PI / 2 + 0.3;
  friend(s.g, xc + 3.7, 0.3, laneZ(5) - 0.7, -Math.PI / 2 - 0.45);
  const b = face(bus(), -1); b.position.set(stopX + 1.4, TOP.bus - 0.12, laneZ(4)); s.g.add(b);
  [[xc + 5.2, 0.62], [xc + 10.5, -0.5]].forEach(([x, dz], k) => { const r = face(rider(k * 2 + 1), -1); r.position.set(x, TOP.bikes - 0.12, laneZ(3) + dz); s.g.add(r); });
  const c = face(car(4), 1); c.position.set(xc + 12, 0.03, laneZ(2)); s.g.add(c);
  [[xc + 6, 0, 3], [xc + 15, 0, 8], [xc + 20, 5, 5]].forEach(([x, i, k]) => { somebody(s.g, x, TOP.walking, laneZ(i), k, { turn: k % 2 ? Math.PI / 2 : -Math.PI / 2 }); });
  setScene(s); start(); ready(); }

// ---- the cover: car town as the start screen shows it (makeHome() in ../game.js), without its words -----------------------------------------------
function cover() { const look = districtLook({ better: 0, view: 'street' }), s = newScene(50, look), town = buildDistrict(s.g, { better: 0, hour: 8, minute: 0, stops: false }), foot = town.places.bridgeFoot, tower = town.places.clockTower, cs = town.crossStreet.wide;
  put(s, camOf({ eye: [foot.x + 0.5, 3.2, 5.4], at: [tower.x + 5, 8.6, -2.2], fov: 56 })); s.bloom = look.bloom; s.sun.position.set(-26 + look.sun[0], look.sun[1], -2 + look.sun[2]); s.sun.target.position.set(-26, 0, -2); for (const g of town.signals) g.set('red');
  const COL = ['#b9483a', '#4a6f9c', '#8a8f98', '#c79a3a', '#e9e2d0', '#5d6b7a', '#a04a3a', '#3f5a78'], auto = (x, z, c, d) => { const g = group(s.g, x, 0.12, z); g.rotation.y = d > 0 ? 0 : Math.PI; B(g, 0, 0, 4.2, 1.9, 0.3, 0.9, c); B(g, -0.2, 0, 2.4, 1.7, 1.2, 0.8, '#cfd8e0'); for (const wx of [-1.3, 1.3]) for (const wz of [-0.85, 0.85]) B(g, wx, wz, 0.8, 0.3, 0, 0.8, '#1f2a44'); };
  cs.lanes.forEach((z, l) => { let x = cs.x1 + [12, 14.5, 11, 17][l], n = l * 3; while (x < cs.x2 - 4) { auto(x, z, COL[n % 8], l < 2 ? 1 : -1); x += 6 + (n % 3) * 0.6; n++; } });
  const fx = foot.x + 9.6, pz = cs.pavements[1]; fig(s.g, fx, 0.25, pz - 1.5, { ...FAMILY[0], pack: '#ffd257', turn: -1.9, arms: ['up', 'down'] }); fig(s.g, fx + 0.7, 0.25, pz - 0.3, { ...FAMILY[1], turn: -1.8 }); fig(s.g, fx + 1.4, 0.25, pz + 0.9, { ...FAMILY[2], turn: -1.7, arms: ['down', 'up'] });
  setScene(s); start(); ready(); }

// ---- the fact: the phantom traffic jam, one straight road with two lanes from above and behind at about 55 degrees -----------------------------------
function fact() { const look = districtLook({ better: 1, view: 'street' }); look.haze = 0.0008; const s = newScene(80, look), v = camOf({ eye: [0, 50, 36.6], at: [0, 0, 1.6], fov: 52 }); put(s, v); s.sun.position.set(-26, 60, 34); s.sun.target.position.set(0, 0, 0);
  B(s.g, 0, 0, 400, 300, -1, 0.98, '#86cf5e'); B(s.g, 0, -9, 400, 5, -0.02, 0.05, '#79c04f', { shadow: false }); B(s.g, 0, 9, 400, 5, -0.02, 0.05, '#79c04f', { shadow: false });
  [[-41, -24, 2.1], [-33, -17, 1.6], [-19, -26, 2.3], [-6, -31, 1.9], [9, -27, 2.2], [24, -17, 1.7], [34, -25, 2.3], [45, -15, 1.6], [-38, 15, 1.7], [-24, 21, 2], [-9, 15, 1.5], [6, 20, 1.9], [21, 15, 1.6], [36, 20, 1.9], [-14, -44, 2.2], [17, -43, 2], [38, -42, 2.3], [-43, -45, 2.2]].forEach(([x, z, k], i) => { B(s.g, x, z, 0.5 * k, 0.5 * k, 0, 1.4 * k, '#7a5230'); B(s.g, x, z, 2.5 * k, 2.4 * k, 1.2 * k, 1.6 * k, ['#58b24a', '#47a03f', '#e9a23a'][i % 5 === 4 ? 2 : i % 2], { tex: 'leaf' }); B(s.g, x, z, 1.6 * k, 1.6 * k, 2.8 * k, 0.9 * k, ['#58b24a', '#47a03f', '#e9a23a'][i % 5 === 4 ? 2 : i % 2], { tex: 'leaf' }); }); B(s.g, 0, 0, 400, 9.4, 0, 0.08, '#5a606e'); for (const z of [-4.5, 4.5]) B(s.g, 0, z, 400, 0.22, 0.08, 0.02, '#f6f2e4', { shadow: false }); for (let x = -98; x < 99; x += 5) B(s.g, x, 0, 2.4, 0.22, 0.08, 0.02, '#f6f2e4', { shadow: false });
  // fourteen cars in the near lane: four spaced, six bunched, four spaced
  const xs = []; let x = -44.5; for (let k = 0; k < 14; k++) { xs.push(x); x += k < 3 || k > 9 ? 7 : k === 3 || k === 9 ? 5.8 : 4.6; } const mid = (xs[0] + xs[13]) / 2, glow = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff2f1f').multiplyScalar(2.6) }), pale = new THREE.MeshBasicMaterial({ color: '#fffbe9' });
  xs.forEach((q, k) => { const c = face(car(k), 1), at = q - mid; c.position.set(at, 0.08, 2.3); s.g.add(c); const jam = k > 3 && k < 10;
    if (jam) for (const sx of [-1, 1]) B(c, sx * 0.6, 2.2, 0.8, 0.5, 0.55, 0.75, '#ff2f1f', { mat: glow, shadow: false }); else for (const a of [3.0, 4.2]) B(s.g, at + a, 2.3, 0.7, 0.26, 0.1, 0.03, '#fffbe9', { mat: pale, shadow: false }); });
  // three flat chevrons over the bunch, pointing to the left: the wave of slowing cars travels backwards
  const cx = (xs[4] + xs[9]) / 2 - mid, shape = new THREE.Shape(); [[-2.6, 0], [0.4, 2.9], [2.6, 2.9], [-0.4, 0], [2.6, -2.9], [0.4, -2.9]].forEach(([a, b], i) => (i ? shape.lineTo(a, b) : shape.moveTo(a, b))); const geo = new THREE.ShapeGeometry(shape);
  for (const k of [-1, 0, 1]) { const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: '#fffbe9', side: THREE.DoubleSide })); m.rotation.x = -Math.PI / 2; m.position.set(cx + k * 7, 4.6, -1.2); s.g.add(m); }
  s.bloom = 0.5; setScene(s); start(); ready(); }

// ---- the badge: the green bus at a bus stop, alone on plain paper ------------------------------------------------------------------------------------
function badge() { const c = document.createElement('canvas'); c.id = 'badge'; document.body.append(c); const r = new THREE.WebGLRenderer({ canvas: c, antialias: true, preserveDrawingBuffer: true }); r.setPixelRatio(devicePixelRatio); r.setSize(innerWidth, innerHeight, false); r.outputColorSpace = THREE.SRGBColorSpace; r.shadowMap.enabled = true;
  const s = new THREE.Scene(); s.background = new THREE.Color('#fffdf6'); s.add(new THREE.HemisphereLight('#ffffff', '#d9c5a8', 2.1)); const sun = new THREE.DirectionalLight('#fff3dd', 2.4); sun.position.set(-4, 11, -8); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.normalBias = 0.03; Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8 }); s.add(sun);
  const b = bus(); s.add(b); B(b, 0, 0, 2.3, 8.2, 3.1, 0.06, '#fffaf0', { raw: true }); const p = group(s, 2.35, 0, -4.5); B(p, 0, 0, 0.18, 0.18, 0, 3.7, '#22304d'); B(p, 0, 0, 0.6, 0.6, 0, 0.14, '#22304d'); B(p, -0.62, 0, 1.2, 0.12, 2.7, 0.95, '#2fa866'); B(p, -0.62, -0.08, 0.72, 0.06, 2.98, 0.42, '#fffdf6');
  const v = camOf({ eye: [-9.5, 6.4, -15.5], at: [0.05, 1.7, -0.9], fov: 34 }), k = new THREE.PerspectiveCamera(v.fov, innerWidth / innerHeight, 0.1, 200); k.position.set(...v.eye); k.lookAt(...v.at);
  r.render(s, k); requestAnimationFrame(() => { r.render(s, k); window.shotReady = true; }); }

({ postcard, cover, fact, badge })[shot]();
