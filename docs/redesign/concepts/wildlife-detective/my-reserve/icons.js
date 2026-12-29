// One small picture of a tool button (icons.html?k=<name>). It uses the same makers as the studio, so that a picture looks like what the child then sees.
import { THREE, G, Boxes, vcMat } from '../reserve/common.js';
import { HOMES, buildHome } from './homes.js';
import { makeAnimal } from './lives.js';
import { tickLife } from '../reserve/animals.js';
const k = new URLSearchParams(location.search).get('k') || 'reeds', canvas = document.getElementById('c');
const r = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true }); r.setPixelRatio(devicePixelRatio || 1); r.setSize(innerWidth, innerHeight, false); r.outputColorSpace = THREE.SRGBColorSpace; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene(); scene.background = new THREE.Color('#fffdf6'); scene.add(new THREE.HemisphereLight('#f4f8ff', '#cdb98f', 2)); const sun = new THREE.DirectionalLight('#fff1d8', 2.6); sun.position.set(-9, 14, 3); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8 }); sun.shadow.normalBias = 0.05; scene.add(sun);
G.uFogD.value = 0; G.uMistA.value = 0; G.uMistB.value = 0; G.uNight.value = 0; G.uWind.value = 0.1;
const cam = new THREE.PerspectiveCamera(24, 1, 0.1, 400), box = new THREE.Box3();
if (HOMES[k]) { const wet = HOMES[k].on === 'W', p = new THREE.Mesh(new THREE.CylinderGeometry(4.3, 4.3, 0.5, 48), new THREE.MeshLambertMaterial({ color: wet ? '#5fa9c4' : '#86b85c' })); p.position.y = wet ? -0.33 : -0.26; p.receiveShadow = true; scene.add(p); buildHome(scene, { groundAt: () => 0, ring() {} }, k, 0, 0); box.set(new THREE.Vector3(-4.3, -0.5, -4.3), new THREE.Vector3(4.3, k === 'trees' ? 7 : 2, 4.3)); }
else { const a = makeAnimal(scene, k, [0, 0, 0]); if (k === 'trout') { a.fish.forEach((f, i) => { f.visible = i < 1; }); } tickLife(1, 0.05); if (k === 'trout') { const f = a.fish[0]; f.position.set(0, 0, 0); f.rotation.y = -2.2; } else a.rotation.y = { owl: -Math.PI / 2 + 0.3, dragonfly: -0.9, badger: -0.9 }[k] ?? -0.75; if (a.rotation && k === 'dragonfly') a.position.set(0, 0, 0);
  scene.updateMatrixWorld(true); box.setFromObject(k === 'trout' ? a.fish[0] : a); }
const c = box.getCenter(new THREE.Vector3()), R2 = box.getSize(new THREE.Vector3()).length() / 2, d = R2 / Math.sin(12 * Math.PI / 180) * ({ post: 0.55, logs: 0.66, bank: 0.72, trout: 1.15 }[k] ?? (HOMES[k] ? 0.8 : 0.9)), v = HOMES[k] ? [-0.9, 0.62, 0.12] : [-0.85, 0.34, 0.5], n = Math.hypot(...v);
cam.position.set(c.x + v[0] / n * d, c.y + v[1] / n * d, c.z + v[2] / n * d); cam.lookAt(c); r.render(scene, cam); requestAnimationFrame(() => { r.render(scene, cam); window.shotReady = true; });
