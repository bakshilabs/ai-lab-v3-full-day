// The level's own things in the picture: the pole with three lanterns, the six switch signs, the ring of colour on the canal, the flat cloud of
// pollution, the glow of the new beacon on the Grid Hall, and the light of the resting tram behind the camera. None of these is in the shared city.
// EVERY WORD IS A PLACEHOLDER; the words themselves are in level.js.
import { THREE } from '../../../level-kit/stage.js';

export const YELLOW = '#ffdf3d', INK = '#1f2a44';
const M = (hex, o = {}) => { const m = new THREE.MeshLambertMaterial({ color: hex }); if (o.side) m.side = THREE.DoubleSide; return m; };
const box = (p, x, y, z, w, h, d, mat, shadow = true) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.castShadow = shadow; m.receiveShadow = true; p.add(m); return m; };
let dotTex = null; const dot = () => { if (dotTex) return dotTex; const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.3, 'rgba(255,255,255,0.5)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); dotTex = new THREE.CanvasTexture(c); dotTex.colorSpace = THREE.SRGBColorSpace; return dotTex; };
export const glowSprite = (hex, size, op = 0.6) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: dot(), color: hex, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending })); s.scale.set(size, size, 1); return s; };

// ---- the pole with three lanterns (BRIEF.md step 1) ---------------------------------------------------------------------------------------
// A copper pole on an iron foot with a crossbar; a lantern hangs from each end of the crossbar and one from the middle. Each lantern glows in its
// own colour and sits inside a yellow ring that faces the camera. The ring loses its yellow when the colour can no longer be changed.
export function lanternPole(parent, colours) {
  const root = new THREE.Group(); parent.add(root); const copper = M('#b8683a'), iron = M('#2a2a33');
  box(root, 0, 0.08, 0, 0.7, 0.16, 0.7, iron); const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 2.75, 10), copper); pole.position.y = 1.4; pole.castShadow = true; root.add(pole);
  box(root, 0, 2.72, 0, 3.0, 0.08, 0.08, copper); box(root, 0, 2.86, 0, 0.16, 0.2, 0.16, copper);
  const hangs = colours.map((c, i) => { const x = (i - 1) * 1.36, h = new THREE.Group(); h.position.set(x, 2.68, 0); root.add(h);
    box(h, 0, -0.16, 0, 0.03, 0.32, 0.03, iron, false);
    const L = new THREE.Group(); L.position.y = -0.58; h.add(L);
    box(L, 0, 0.27, 0, 0.32, 0.06, 0.32, copper); box(L, 0, -0.27, 0, 0.34, 0.07, 0.34, copper); box(L, 0, 0.34, 0, 0.12, 0.08, 0.12, copper);
    for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) box(L, a * 0.14, 0, b * 0.14, 0.035, 0.5, 0.035, copper, false);
    const core = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.42, 0.24), new THREE.MeshBasicMaterial({ color: new THREE.Color(c.hex).multiplyScalar(2.2) })); L.add(core);
    const halo = glowSprite(c.hex, 1.5, 0.55); L.add(halo);
    // the yellow ring round the lantern, a little in front of it
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.075, 10, 40), new THREE.MeshBasicMaterial({ color: new THREE.Color(YELLOW).multiplyScalar(1.3) })); ring.position.y = -0.58; h.add(ring);
    return { ...c, h, L, core, halo, ring, swing: 0, lift: 0, x }; });
  return { root, hangs };
}

// ---- the six switch signs (BRIEF.md step 3) ---------------------------------------------------------------------------------------------------
// A board on a black iron post that leans into the picture from the side of its district. The board carries a picture of the district, drawn in ink;
// its name stands beside it as a plate in level.js. States: 'off' (grey, cannot be clicked yet), 'ready' (yellow, can be clicked), 'on' (lit by the jars:
// cream with a border in the child's colour) and 'dim' (lit by the Old Engine: dull grey-brown, flickering).
const PICS = {
  homes(x) { x.beginPath(); x.moveTo(40, 92); x.lineTo(100, 40); x.lineTo(160, 92); x.lineTo(160, 160); x.lineTo(40, 160); x.closePath(); x.stroke(); x.strokeRect(64, 104, 26, 24); x.strokeRect(112, 104, 26, 24); x.strokeRect(88, 132, 24, 28);
    x.beginPath(); x.moveTo(150, 160); x.lineTo(150, 70); x.lineTo(210, 70); x.lineTo(210, 160); x.stroke(); for (const y of [86, 112, 136]) { x.strokeRect(162, y, 14, 14); x.strokeRect(186, y, 14, 14); } },
  trams(x) { x.strokeRect(36, 66, 184, 74); x.beginPath(); x.moveTo(36, 96); x.lineTo(220, 96); x.stroke(); for (let i = 0; i < 4; i++) x.strokeRect(50 + i * 42, 74, 30, 16); x.beginPath(); x.arc(76, 150, 10, 0, 7); x.stroke(); x.beginPath(); x.arc(180, 150, 10, 0, 7); x.stroke();
    x.beginPath(); x.moveTo(128, 66); x.lineTo(110, 36); x.lineTo(146, 36); x.closePath(); x.stroke(); x.beginPath(); x.moveTo(20, 166); x.lineTo(236, 166); x.stroke(); },
  shops(x) { x.strokeRect(46, 92, 164, 70); x.beginPath(); x.moveTo(36, 92); for (let i = 0; i < 6; i++) { x.lineTo(36 + i * 31 + 15, 70); x.lineTo(36 + (i + 1) * 31, 92); } x.stroke(); x.beginPath(); x.moveTo(36, 70); x.lineTo(222, 70); x.stroke();
    x.strokeRect(62, 108, 58, 36); x.strokeRect(140, 108, 50, 54); x.beginPath(); x.moveTo(70, 50); x.lineTo(186, 50); x.stroke(); },
  glasshouses(x) { x.beginPath(); x.moveTo(30, 160); x.lineTo(30, 100); x.arc(128, 100, 98, Math.PI, 0); x.lineTo(226, 160); x.closePath(); x.stroke(); for (const xx of [62, 94, 128, 162, 194]) { x.beginPath(); x.moveTo(xx, 160); x.lineTo(xx, 100 - Math.sqrt(Math.max(0, 98 * 98 - (xx - 128) ** 2)) + 4); x.stroke(); }
    x.beginPath(); x.moveTo(128, 160); x.lineTo(128, 118); x.stroke(); x.beginPath(); x.ellipse(114, 120, 14, 7, -0.5, 0, 7); x.stroke(); x.beginPath(); x.ellipse(142, 112, 14, 7, 0.5, 0, 7); x.stroke(); },
  stadium(x) { x.beginPath(); x.ellipse(128, 132, 92, 30, 0, 0, 7); x.stroke(); x.beginPath(); x.ellipse(128, 132, 56, 15, 0, 0, 7); x.stroke(); for (const xx of [44, 212]) { x.beginPath(); x.moveTo(xx, 130); x.lineTo(xx, 40); x.stroke(); x.strokeRect(xx - 16, 28, 32, 14); }
    for (const xx of [44, 212]) { x.beginPath(); x.moveTo(xx - 10, 46); x.lineTo(xx - 26, 74); x.moveTo(xx + 10, 46); x.lineTo(xx + 26, 74); x.stroke(); } },
  wheel(x) { x.beginPath(); x.arc(128, 92, 64, 0, 7); x.stroke(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; x.beginPath(); x.moveTo(128, 92); x.lineTo(128 + Math.cos(a) * 64, 92 + Math.sin(a) * 64); x.stroke(); x.strokeRect(128 + Math.cos(a) * 64 - 9, 92 + Math.sin(a) * 64 - 4, 18, 16); }
    x.beginPath(); x.moveTo(128, 92); x.lineTo(92, 168); x.moveTo(128, 92); x.lineTo(164, 168); x.moveTo(76, 168); x.lineTo(180, 168); x.stroke(); },
};
export function switchSign(parent, kind) {
  const root = new THREE.Group(); parent.add(root);
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 192; const x = cv.getContext('2d'); const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const face = new THREE.MeshBasicMaterial({ map: tex }); const frameMat = new THREE.MeshLambertMaterial({ color: INK });
  const board = new THREE.Group(); root.add(board);
  box(board, 0, 0, -0.06, 1.2, 0.93, 0.1, frameMat);
  const glowEdge = new THREE.Mesh(new THREE.BoxGeometry(1.34, 1.07, 0.04), new THREE.MeshBasicMaterial({ color: '#000000' })); glowEdge.position.z = -0.12; board.add(glowEdge);
  const plane = new THREE.Mesh(new THREE.PlaneGeometry(1.07, 0.8), face); plane.position.z = 0.0; board.add(plane);
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 1, 8), M('#24242c')); post.castShadow = true; root.add(post);
  let state = '', child = new THREE.Color('#ffffff'), flick = 0;
  function draw() { const bg = { off: '#a9a49a', ready: '#ffdf3d', on: '#fff6e2', dim: '#8e8474' }[state];
    x.fillStyle = bg; x.fillRect(0, 0, 256, 192); x.strokeStyle = state === 'off' ? '#4a4f5e' : INK; x.lineWidth = 9; x.lineJoin = 'round'; x.lineCap = 'round'; PICS[kind](x); tex.needsUpdate = true;
    face.color.setScalar(state === 'ready' ? 1.18 : state === 'on' ? 0.9 : state === 'dim' ? 0.7 : 0.62);
    glowEdge.material.color.copy(state === 'on' ? child.clone().multiplyScalar(2.2) : state === 'dim' ? new THREE.Color('#5a5044') : new THREE.Color('#000000')); }
  const api = { root, board, post, kind, get state() { return state; },
    set(st, colour) { if (colour) child.set(colour); if (st !== state) { state = st; draw(); } return api; },
    // the post runs from the board out towards `from`, a point outside the picture, so that the sign leans in from its own side
    place(at, from, camAt, tilt = 0) { root.position.set(...at); board.lookAt(camAt[0], camAt[1], camAt[2]); board.rotateZ(tilt); const a = new THREE.Vector3(...at), b = new THREE.Vector3(...from), d = b.clone().sub(a), len = d.length();
      post.scale.y = len; post.position.copy(d.clone().multiplyScalar(0.5)); post.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return api; },
    tick(t, dt, hot) { const k = hot && state === 'ready' ? 1.09 : 1; board.scale.lerp(new THREE.Vector3(k, k, k), Math.min(1, dt * 12)); if (state === 'dim') face.color.setScalar(0.55 + 0.2 * Math.abs(Math.sin(t * 9) * Math.sin(t * 2.3))); } };
  return api;
}

// ---- the ring of colour that spreads across the canal when the colour is chosen ------------------------------------------------------------------
export function canalRing(parent) {
  const mat = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
  const m = new THREE.Mesh(new THREE.RingGeometry(0.86, 1, 96), mat); m.rotation.x = -Math.PI / 2; m.visible = false; parent.add(m);
  return { mesh: m, go(x, z, hex) { m.position.set(x, -0.26, z); mat.color.set(hex).multiplyScalar(2); m.visible = true; return m; }, at(k) { const r = 1 + k * 46; m.scale.set(r, r, 1); mat.opacity = Math.max(0, 1 - k) * 0.9; if (k >= 1) m.visible = false; } };
}

// ---- the Old Engine's pollution: a flat grey-brown cloud bank low in the sky ------------------------------------------------------------------
// It is dull on purpose (DIRECTION.md section 4: "it must always look worse than everything else"): flat-shaded, unlit grey-brown with no glow and no
// rim of sunset, and it covers the orange band of the sky as it drifts across from the right.
export function pollutionBank(parent) {
  const root = new THREE.Group(); parent.add(root); root.visible = false; const geo = new THREE.IcosahedronGeometry(1, 1), puffs = [];
  const mat = new THREE.MeshBasicMaterial({ color: '#5d5448', transparent: true, opacity: 0, depthWrite: false, fog: false });
  const mat2 = new THREE.MeshBasicMaterial({ color: '#4c443a', transparent: true, opacity: 0, depthWrite: false, fog: false });
  for (let i = 0; i < 44; i++) { const m = new THREE.Mesh(geo, i % 3 ? mat : mat2); const s = 12 + ((i * 37) % 11); m.scale.set(s * 2.0, s * 0.62, s); m.position.set((i % 22) * 18 - 200 + ((i * 53) % 9), (i < 22 ? 0 : 13) + ((i * 29) % 7) * 1.4, ((i * 71) % 13) - 6 + (i < 22 ? 0 : 14)); m.rotation.y = (i * 0.7) % 3; root.add(m); puffs.push(m); }
  return { root, puffs, set(k, slide) { root.visible = k > 0.01; mat.opacity = 0.94 * k; mat2.opacity = 0.97 * k; root.position.x = slide; } };
}
