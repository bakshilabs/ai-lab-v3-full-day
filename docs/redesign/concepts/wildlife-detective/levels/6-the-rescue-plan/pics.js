// The pictures of The Rescue Plan: the proofs on the result cards, the pictures on the plan cards, the small Day 21 pictures of earlier tries
// and the round picture of the job. Each photograph is taken from the same reserve the level shows (a second camera drawn into a corner of the
// page's own canvas and copied at once, as in levels 1 and 5); the tube and the angler's net are drawings in the block style.
// Nothing here builds land, water, an animal or a person of its own.
import { THREE, renderer, newScene } from '../../../level-kit/stage.js';
import { G } from '../../reserve/common.js';
import { buildUnderwater } from '../../reserve/water.js';

export const PW = 360, PH = 240;
const V3 = (a) => (a.isVector3 ? a.clone() : new THREE.Vector3(...a));
const cam2 = new THREE.PerspectiveCamera(40, PW / PH, 0.05, 900);
// draws the scene from a camera into a small canvas (into the given canvas when one is passed, so that a live picture can be drawn again each frame)
export function shoot(scene, eye, at, fov = 40, w = PW, h = PH, into = null) {
  const pr = renderer.getPixelRatio(), size = renderer.getDrawingBufferSize(new THREE.Vector2()), cw = Math.min(w, Math.floor(size.x / pr)), ch = Math.min(h, Math.floor(size.y / pr));
  cam2.fov = fov; cam2.aspect = w / h; cam2.position.copy(V3(eye)); cam2.lookAt(V3(at)); cam2.updateProjectionMatrix(); cam2.updateMatrixWorld();
  renderer.setRenderTarget(null); renderer.setScissorTest(true); renderer.setViewport(0, 0, cw, ch); renderer.setScissor(0, 0, cw, ch);
  renderer.render(scene, cam2);
  const c = into || document.createElement('canvas'); if (!into) { c.width = w; c.height = h; } c.getContext('2d').drawImage(renderer.domElement, 0, size.y - ch * pr, cw * pr, ch * pr, 0, 0, c.width, c.height);
  renderer.setScissorTest(false); renderer.setViewport(0, 0, size.x / pr, size.y / pr); return c; }
function rnd(seed) { let x = seed * 9301 + 49297; return () => { x = (x * 9301 + 49297) % 233280; return x / 233280; }; }
export function grain(c, seed = 5, amt = 10) { const x = c.getContext('2d'), im = x.getImageData(0, 0, c.width, c.height), d = im.data, r = rnd(seed); for (let i = 0; i < d.length; i += 4) { const n = (r() - 0.5) * amt; d[i] += n; d[i + 1] += n; d[i + 2] += n; } x.putImageData(im, 0, 0); return c; }
export const url = (c) => c.toDataURL('image/jpeg', 0.88);
const pad = (w = PW, h = PH) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
const box = (x, X, Y, w, h, col) => { x.fillStyle = col; x.fillRect(Math.round(X), Math.round(Y), Math.round(w), Math.round(h)); };
// the air of the reserve is shared by every material, so it is cleared while a picture is taken under water
function clearAir(fn) { const keep = { d: G.uFogD.value, a: G.uMistA.value, st: G.uStory.value, n: G.uNight.value }; G.uFogD.value = 0; G.uMistA.value = 0; G.uStory.value = 0; G.uNight.value = 0;
  try { return fn(); } finally { G.uFogD.value = keep.d; G.uMistA.value = keep.a; G.uStory.value = keep.st; G.uNight.value = keep.n; } }

// ---- under the water of Kingfisher Pool: the pool's own camera (C4), under the carpet and once it is clear ----------------------------------
export function underwater() { const out = {};
  clearAir(() => {
    const u4 = newScene(20), w4 = buildUnderwater(u4, 'C4', { weed: 'today' });
    out.dark = url(grain(shoot(u4.scene, w4.eye, w4.at, w4.fov + 6), 41, 20));
    const u5 = newScene(20), w5 = buildUnderwater(u5, 'C4', { weed: 'none' }); const sh = w5.fish; let e = w5.eye, a = w5.at;
    if (sh) { sh.children.forEach((q) => { if (!q.body && q.userData.tick) q.userData.tick(3.0); });
      // close to the nearest trout, with the rest of the shoal behind it (as level 1 takes the Upper Riffle's camera)
      const fish = (sh.fish || []).map((f) => f.localToWorld(new THREE.Vector3())); if (fish.length) { const mid = fish.reduce((p, q) => p.add(q), new THREE.Vector3()).multiplyScalar(1 / fish.length), E = V3(e), d = mid.clone().sub(E).normalize();
        const near = fish.sort((p, q) => p.distanceTo(E) - q.distanceTo(E))[0]; e = near.clone().addScaledVector(d, -1.6).add(new THREE.Vector3(0, 0.12, 0)).toArray(); a = mid.toArray(); } }
    out.clear = url(grain(shoot(u5.scene, e, a, 48), 43, 8));
    for (const u of [u4, u5]) { u.scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); if (u.sun.shadow.map) { u.sun.shadow.map.dispose(); u.sun.shadow.map = null; } } });
  return out; }

// ---- drawings ---------------------------------------------------------------------------------------------------------------------------------
// the oxygen tube beside its colour chart: deep violet water means plenty of oxygen, pale water means too little (as in levels 3 and 5)
export function tube(plenty) { const [c, x] = pad(); box(x, 0, 0, PW, PH, '#efe6d2'); box(x, 0, PH - 40, PW, 40, '#c7b28f'); for (let i = 0; i < 9; i++) box(x, i * 44, PH - 40, 2, 40, '#b19c78');
  const chart = ['#6a2a9a', '#8a4ab8', '#a978cf', '#c9abe2', '#e6dbf2'], fill = plenty ? chart[0] : chart[3];
  box(x, 128, 22, 60, 176, '#d9ecef'); box(x, 132, 64, 52, 130, fill); box(x, 132, 64, 52, 10, plenty ? '#5a2088' : '#b99cd6'); box(x, 120, 14, 76, 14, '#3a4a5a'); box(x, 138, 72, 7, 112, 'rgba(255,255,255,0.45)');
  chart.forEach((col, i) => { box(x, 228, 34 + i * 32, 80, 28, col); box(x, 228, 34 + i * 32, 80, 3, 'rgba(0,0,0,0.12)'); });
  const row = plenty ? 0 : 3; box(x, 212, 42 + row * 32, 10, 12, '#1f2a44'); box(x, 204, 44 + row * 32, 10, 8, '#1f2a44');
  return url(grain(c, plenty ? 9 : 10, 6)); }
// the angler's keep net, lifted out on the grass: empty
export function emptyNet() { const [c, x] = pad(), r = rnd(7); const g = x.createLinearGradient(0, 0, 0, PH); g.addColorStop(0, '#5f8a46'); g.addColorStop(1, '#3f6a32'); x.fillStyle = g; x.fillRect(0, 0, PW, PH);
  for (let i = 0; i < 90; i++) box(x, r() * PW, r() * PH, 3, 9 + r() * 8, ['#6f9a52', '#4f7a3a', '#86ad62'][i % 3]);
  box(x, 54, 150, 250, 8, '#4a3a2a');                                                       // the net's long handle
  x.fillStyle = 'rgba(30, 50, 40, 0.55)'; x.fillRect(70, 78, 200, 84);                       // the net, lying flat and empty
  x.strokeStyle = '#1f2f26'; x.lineWidth = 2; for (let i = 0; i <= 10; i++) { x.beginPath(); x.moveTo(70 + i * 20, 78); x.lineTo(70 + i * 20, 162); x.stroke(); } for (let j = 0; j <= 6; j++) { x.beginPath(); x.moveTo(70, 78 + j * 14); x.lineTo(270, 78 + j * 14); x.stroke(); }
  for (const X of [70, 135, 200, 265]) box(x, X - 3, 72, 10, 96, '#2c3a30');                 // its hoops
  box(x, 266, 112, 26, 18, '#c23e36'); box(x, 274, 104, 10, 8, '#ffffff');                     // the angler's red float, resting on the grass
  return url(grain(c, 11, 8)); }

// a photograph of the reserve from the main scene
export const photo = (scene, eye, at, fov = 38, w = PW, h = PH, seed = 21) => url(grain(shoot(scene, eye, at, fov, w, h), seed, 6));
