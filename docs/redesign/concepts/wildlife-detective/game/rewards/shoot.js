// The four reward pictures of stage 1 (PART-2-PLAN.md section 10.1), each built from the shared reserve in ../../reserve/. shoot.html?shot=... opens one, and
// window.shotReady is true when it has been drawn. Nothing here is loaded by the game.
import '../../../level-kit/shell.js';
import { setScene, start, newScene, QS, cam, THREE } from '../../../level-kit/stage.js';
import { buildReserve, applyLook, reserveLook, mixLook } from '../../reserve/reserve.js';
import { otter, trout, heron, kingfisher } from '../../reserve/animals.js';
import { trailCamera, bottle } from '../../reserve/machines.js';
import { testBench } from '../../levels/3-rain-on-the-river/props.js';
import { perchPost, book } from '../../levels/7-the-river-at-dawn/props.js';

const shot = QS.get('shot') || 'postcard', CAM = (QS.get('cam') || '').split(',').map(Number);
const camOf = (o) => (CAM.length >= 6 && CAM.every(Number.isFinite) ? { eye: CAM.slice(0, 3), at: CAM.slice(3, 6), fov: CAM[6] || o.fov } : o);
const ready = (frames = 6) => { let n = 0; const f = () => { if (++n > frames) window.shotReady = true; else requestAnimationFrame(f); }; requestAnimationFrame(f); };
const view = (s, v) => { const c = camOf(v); Object.assign(s, { eye: [...c.eye], at: [...c.at], fov: c.fov, minAspect: 0.1, still: true }); };

// ---- the postcard, "the river is alive again": from the angler's jetty, looking east over Kingfisher Pool into the low sun ------------------------
function postcard() {
  const s = newScene(60); cam.near = 0.15; cam.far = 900; s.bloom = 0.55; view(s, { eye: [-24, 2.2, 13], at: [2, 0.8, 16], fov: 46 });
  const JX = +(QS.get('jx') || -13.1), D = 0.76, R = buildReserve(s, { weed: 'none', cleared: 'all', life: 'full', people: { family: [JX, D, 9.75, Math.PI / 2 + 0.25], ranger: [JX - 0.1, D, 8.75, Math.PI / 2 - 0.05] } });
  applyLook(s, reserveLook('dawn-bright'), { centre: [-12, 14], half: 30 });
  for (const l of [...(R.machines.lanterns || []), R.machines.boat?.lamp]) { l?.setNight?.(0); l?.set?.(false); }
  const [kid, ...others] = R.people.family.members; others.forEach((m) => (m.visible = false)); kid.look(-4, 15); R.people.ranger.look(-4, 14);
  const nb = book(kid.arms[0], [0.14, -0.62, -0.1], '#1fb5a8', { band: '#2a2f3c' }); nb.rotation.z = Math.PI / 2;
  for (const a of [R.animals.oldGrey, R.animals.ripple, ...(R.animals.ripple?.cubs || [])]) if (a) a.visible = false;
  // nothing grows between the eye and the water
  for (let k = 0; k <= 12; k++) { const x = -24 + k * 1.3; R.clearFlora(x, 13 + k * 0.2, 1.6 + k * 0.25, ['reed', 'sedge', 'grass', 'flowers', 'fern', 'alder', 'willow', 'oak', 'hazel']); }
  // Ripple floats on her back, her paws up and her face to the sky, and her two cubs swim beside her
  const K = 2.1, rip = otter(R.group, [-12.4, 0.3 * K, 15.4], { turn: Math.PI + 0.9, scale: K }); rip.body.rotation.z = Math.PI; rip.head.position.y = 0.12; rip.head.rotation.z = Math.PI;
  for (const [x, z, t] of [[-11.2, 16.7, 4.3], [-12.6, 17.2, 3.9]]) { const c = otter(R.group, [x, 0, z], { turn: t, swim: true, scale: 1.25, tag: false }); c.swimming = true; }
  const P = (QS.get('post') || '-15,17.4,1.3').split(',').map(Number); perchPost(R.group, P[0], P[1], +(P[2] || 1.3)); kingfisher(R.group, [P[0], +(P[2] || 1.3) + 0.02, P[1]], { turn: Math.atan2(-24 - P[0], 13 - P[1]) + 0.5, scale: 4.4 });
  const H = (QS.get('heron') || '-10.6,22').split(',').map(Number); heron(R.group, [H[0], -0.12, H[1]], { turn: -2.3, scale: 1.7 });
  // the picture's own time runs in even steps and then stands still, so that the ring is always at the same size
  let n = 0; s.tick = () => { if (n < 12) { R.tick(++n * 0.25, 0.25); if (n === 9) R.ring(...(QS.get('ring') || '-14.4,12.8,1.8').split(',').map(Number)); } else R.tick(3, 0.0001); };
  setScene(s); start(); ready(14); }

// ---- the cover: the map's own camera on the reserve as it stands after the opening, with no plates -------------------------------------------------
function cover() {
  const s = newScene(140); cam.near = 0.5; view(s, { eye: [-58.4, 58, -122.6], at: [6, 0, 20], fov: 44 });
  const look = () => applyLook(s, mixLook(reserveLook('dawn-mist'), reserveLook('dawn-clear'), 0.45), { centre: [0, 0], half: 110, haze: 0.30 }); look();
  const R = buildReserve(s, { weed: 'today', cleared: ['rangerStation', 'northGate', 'brookLanding', 'anglersJetty'], life: 'quiet', large: true }); look();
  s.tick = (t, dt) => R.tick(t, dt); setScene(s); start(); ready(); }

// a second picture laid over the page, or on its own, for things that stand apart from the reserve
function art(bg) { const c = document.createElement('canvas'); c.className = 'art'; document.body.append(c); const r = new THREE.WebGLRenderer({ canvas: c, antialias: true, alpha: true, stencil: true, preserveDrawingBuffer: true });
  r.setPixelRatio(devicePixelRatio); r.setSize(innerWidth, innerHeight, false); r.outputColorSpace = THREE.SRGBColorSpace; r.shadowMap.enabled = true; const s = new THREE.Scene(); if (bg) s.background = new THREE.Color(bg);
  s.add(new THREE.HemisphereLight('#ffffff', '#cbb79a', 2.2)); const d = new THREE.DirectionalLight('#fff3dd', 2.6); d.position.set(-5, 9, 8); d.castShadow = true; d.shadow.mapSize.set(2048, 2048); d.shadow.normalBias = 0.03; Object.assign(d.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6 }); s.add(d);
  return { s, draw(v) { const o = camOf(v), k = new THREE.PerspectiveCamera(o.fov, innerWidth / innerHeight, 0.1, 200); k.position.set(...o.eye); k.lookAt(...o.at); r.render(s, k); return () => r.render(s, k); } }; }
const cube = (g, x, y, z, w, h, d, color, basic) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), basic ? new THREE.MeshBasicMaterial({ color }) : new THREE.MeshLambertMaterial({ color })); m.position.set(x, y, z); m.castShadow = true; g.add(m); return m; };

// ---- the fact: a bottle of river water on the lab's bench, and the twisted ladder in a round glass above it ----------------------------------------
function fact() {
  // the pool behind, out of focus
  const s = newScene(60); cam.near = 0.15; cam.far = 900; view(s, { eye: [-22, 3.2, 12], at: [2, 1.6, 17], fov: 42 }); const R = buildReserve(s, { weed: 'none', cleared: 'all', life: 'quiet' }); applyLook(s, reserveLook('dawn-clear'), { centre: [-10, 15], half: 40 });
  for (let k = 0; k <= 10; k++) R.clearFlora(-22 + k, 12 + k * 0.2, 2.5 + k * 0.3, ['reed', 'sedge', 'grass', 'flowers', 'fern', 'alder', 'willow', 'oak', 'hazel']);
  document.getElementById('c').style.filter = 'blur(7px)'; document.getElementById('c').style.setProperty('transform', 'scale(1.06)', 'important'); s.tick = (t, dt) => R.tick(t, dt); setScene(s); start();
  const A = art(null), g = A.s;
  const bench = new THREE.Group(); bench.scale.setScalar(3.4); g.add(bench); testBench(bench, { x: 0, y: -0.92, z: 0, w: 2.5, d: 0.62, top: 0 });
  const b = bottle(g, [0, 0, 0.35], { tint: '#6fae9f' }); b.scale.setScalar(3); b.traverse((m) => { if (m.isMesh) m.castShadow = true; });
  // the round glass, 3 across, with a dark rim, and the ladder in it
  const Y = 3.12, glass = new THREE.Mesh(new THREE.CircleGeometry(1.5, 64), new THREE.MeshBasicMaterial({ color: '#eef8f5' })); glass.position.set(0, Y, 0); g.add(glass);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(1.46, 0.085, 12, 72), new THREE.MeshLambertMaterial({ color: '#1f2a44' })); rim.position.set(0, Y, 0.02); g.add(rim);
  const lad = new THREE.Group(); lad.position.set(0, Y, 0.75); lad.scale.setScalar(0.93); g.add(lad);
  for (let i = 0; i < 10; i++) { const o = new THREE.Group(); o.position.y = -1.08 + i * 0.24; o.rotation.y = (i / 9) * Math.PI + 0.25; lad.add(o); cube(o, -0.52, 0, 0, 0.22, 0.2, 0.22, '#1fb5a8'); cube(o, 0.52, 0, 0, 0.22, 0.2, 0.22, '#ff6f59'); cube(o, 0, 0, 0, 0.84, 0.08, 0.08, '#c9d6d8'); }
  // five small dots from the water's surface in the bottle to the glass
  for (let i = 0; i < 5; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.055, 16, 12), new THREE.MeshBasicMaterial({ color: '#1fb5a8' })); m.position.set([0.02, -0.12, 0.1, -0.08, 0.05][i], 0.84 + i * 0.2, 0.8); g.add(m); }
  // three flat pale shapes. Each point of the picture is painted once only, so that each shape is one even tone
  const PALE = new THREE.MeshBasicMaterial({ color: '#f4f8f8', transparent: true, opacity: 0.75, depthWrite: false, stencilWrite: true, stencilFunc: THREE.NotEqualStencilFunc, stencilRef: 1, stencilZPass: THREE.ReplaceStencilOp });
  const flat = (make, x, y, k, turn) => { const o = new THREE.Group(); o.position.set(x, y, 0.3); o.scale.set(k, k, 0.02); g.add(o); const a = make(o, [0, 0, 0], { turn, tag: false }); if (make === trout) a.tail.position.z += 0.03; const list = []; a.traverse((m) => { if (m.isMesh) list.push(m); });
    for (const m of list) { m.castShadow = m.receiveShadow = false; m.material = PALE; m.renderOrder = 6; } };
  flat(otter, -2.3, 3.45, 0.95, Math.PI / 2); flat(trout, -2.35, 2.45, 2.7, Math.PI / 2); flat(heron, 2.5, 2.35, 1.3, -Math.PI / 2);
  const again = A.draw({ eye: [0, 2.5, 13], at: [0, 2.18, 0], fov: 22.5 }); let n = 0; const f = () => { again(); if (++n > 6) window.shotReady = true; else requestAnimationFrame(f); }; requestAnimationFrame(f); }

// ---- the badge: the kingfisher on a trail camera, on plain paper -----------------------------------------------------------------------------------
function badge() { const A = art('#fffdf6'); trailCamera(A.s, [0, 0, 0]); const k = kingfisher(A.s, [0, 1.64, 0.02], { turn: Math.PI / 2 - 0.35, scale: 2.3 });
  A.s.traverse((m) => { if (m.isMesh) m.castShadow = m.receiveShadow = true; }); const again = A.draw({ eye: [-2.4, 2.4, 7], at: [0.12, 1.32, 0], fov: 22 }); requestAnimationFrame(() => { again(); requestAnimationFrame(() => { again(); window.shotReady = true; }); }); void k; }

({ postcard, cover, fact, badge })[shot]();
